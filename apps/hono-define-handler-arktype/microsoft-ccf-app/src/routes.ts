import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CCFErrorSchema = type({
  'error?': type({
    'code?': type('string').describe(
      'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
    ),
    'message?': type('string').describe('Response error message'),
  }),
})

export type CCFError = typeof CCFErrorSchema.infer

export const CoseSchema = type('File')

export type Cose = typeof CoseSchema.infer

export const TransactionIdSchema = type('string').and(/^[0-9]+\.[0-9]+$/)

export type TransactionId = typeof TransactionIdSchema.infer

export const TransactionIdArraySchema = type(TransactionIdSchema).array()

export type TransactionIdArray = typeof TransactionIdArraySchema.infer

export const GetCommitOutSchema = type({
  transaction_id: TransactionIdSchema,
  'view_history?': TransactionIdArraySchema,
})

export type GetCommitOut = typeof GetCommitOutSchema.infer

export const TxStatusSchema = type("'Unknown' | 'Pending' | 'Committed' | 'Invalid'")

export type TxStatus = typeof TxStatusSchema.infer

export const GetTxStatusOutSchema = type({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = typeof GetTxStatusOutSchema.infer

export const IdentityTypeSchema = type("'CLASSICAL' | 'PQ'")

export type IdentityType = typeof IdentityTypeSchema.infer

export const Base64stringSchema = type('string.base64')

export type Base64string = typeof Base64stringSchema.infer

export const Base64stringArraySchema = type(Base64stringSchema).array()

export type Base64stringArray = typeof Base64stringArraySchema.infer

export const LoggingGetCoseEndorsementsOutSchema = type({
  endorsements: type(Base64stringArraySchema).or('null | null'),
})

export type LoggingGetCoseEndorsementsOut = typeof LoggingGetCoseEndorsementsOutSchema.infer

export const LoggingGetCoseSignatureOutSchema = type({ cose_signature: Base64stringSchema })

export type LoggingGetCoseSignatureOut = typeof LoggingGetCoseSignatureOutSchema.infer

export const Uint64Schema = type('number.integer >= 0 & number.integer <= 18446744073709552000')

export type Uint64 = typeof Uint64Schema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const LoggingGetHistoricalRangeEntrySchema = type({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
})

export type LoggingGetHistoricalRangeEntry = typeof LoggingGetHistoricalRangeEntrySchema.infer

export const LoggingGetHistoricalRangeEntryArraySchema = type(
  LoggingGetHistoricalRangeEntrySchema,
).array()

export type LoggingGetHistoricalRangeEntryArray =
  typeof LoggingGetHistoricalRangeEntryArraySchema.infer

export const LoggingGetHistoricalRangeOutSchema = type({
  '@nextLink?': StringSchema,
  entries: LoggingGetHistoricalRangeEntryArraySchema,
})

export type LoggingGetHistoricalRangeOut = typeof LoggingGetHistoricalRangeOutSchema.infer

export const JsonSchema = type('unknown')

export type Json = typeof JsonSchema.infer

export const LoggingGetReceiptOutSchema = type({ msg: StringSchema, receipt: JsonSchema })

export type LoggingGetReceiptOut = typeof LoggingGetReceiptOutSchema.infer

export const LoggingGetOutSchema = type({ msg: StringSchema })

export type LoggingGetOut = typeof LoggingGetOutSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const LoggingPutOutSchema = type({ success: BooleanSchema, tx_id: StringSchema })

export type LoggingPutOut = typeof LoggingPutOutSchema.infer

export const LoggingRecordInSchema = type({
  id: Uint64Schema,
  msg: StringSchema,
  'record_claim?': BooleanSchema,
})

export type LoggingRecordIn = typeof LoggingRecordInSchema.infer

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const MemberCoseSign1SecurityScheme = {
  description:
    'Request payload must be a COSE Sign1 document, with expected protected headers. Signer must be a member identity registered with this service.',
  scheme: 'cose_sign1',
  type: 'http',
}
export const UserCoseSign1SecurityScheme = {
  description:
    'Request payload must be a COSE Sign1 document, with expected protected headers. Signer must be a user identity registered with this service.',
  scheme: 'cose_sign1',
  type: 'http',
}

export const DefaultResponse = {
  content: { 'application/json': { schema: CCFErrorSchema } },
  description: 'An error occurred',
}

export const getAppApiHandler = defineHandler({
  response: { '~standard': JsonSchema['~standard'] },
})

export const getAppCommitHandler = defineHandler({
  query: {
    '~standard': type({
      'view_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view_history_since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': GetCommitOutSchema['~standard'] },
})

export const getAppCoseSignaturesConfigHandler = defineHandler({})

export const getAppCustomAuthHandler = defineHandler({
  response: { '~standard': JsonSchema['~standard'] },
})

export const getAppLogBlockingPrivateHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetOutSchema['~standard'] },
})

export const postAppLogBlockingPrivateHandler = defineHandler({
  json: { '~standard': LoggingRecordInSchema['~standard'] },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const postAppLogBlockingPrivateReceiptHandler = defineHandler({})

export const postAppLogCoseSignedContentHandler = defineHandler({})

export const getAppLogPrivateHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetOutSchema['~standard'] },
})

export const postAppLogPrivateHandler = defineHandler({
  json: { '~standard': LoggingRecordInSchema['~standard'] },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const deleteAppLogPrivateHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const postAppLogPrivateAdminOnlyHandler = defineHandler({
  json: { '~standard': LoggingRecordInSchema['~standard'] },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const deleteAppLogPrivateAllHandler = defineHandler({
  response: { '~standard': BooleanSchema['~standard'] },
})

export const postAppLogPrivateAnonymousHandler = defineHandler({
  json: { '~standard': LoggingRecordInSchema['~standard'] },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const postAppLogPrivateAnonymousV2Handler = defineHandler({
  json: { '~standard': LoggingRecordInSchema['~standard'] },
  response: { '~standard': LoggingPutOutSchema['~standard'] },
})

export const getAppLogPrivateBackupHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetOutSchema['~standard'] },
})

export const getAppLogPrivateCommittedHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetOutSchema['~standard'] },
})

export const getAppLogPrivateCountHandler = defineHandler({
  response: { '~standard': Uint64Schema['~standard'] },
})

export const getAppLogPrivateHistoricalHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetOutSchema['~standard'] },
})

export const getAppLogPrivateHistoricalHandleHandler = defineHandler({
  query: {
    '~standard': type({
      handle: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      seqno: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': JsonSchema['~standard'] },
})

export const getAppLogPrivateHistoricalSparseHandler = defineHandler({
  query: {
    '~standard': type({
      seqnos: StringSchema,
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetHistoricalRangeOutSchema['~standard'] },
})

export const getAppLogPrivateHistoricalReceiptHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetReceiptOutSchema['~standard'] },
})

export const postAppLogPrivateInstallCommittedIndexHandler = defineHandler({})

export const postAppLogPrivateOptionalCommitHandler = defineHandler({
  query: {
    '~standard': type({
      'wait_for_commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': LoggingRecordInSchema['~standard'] },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const postAppLogPrivatePrefixCertHandler = defineHandler({
  json: { '~standard': LoggingRecordInSchema['~standard'] },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const postAppLogPrivateRawTextIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postAppLogPrivateUninstallCommittedIndexHandler = defineHandler({})

export const getAppLogPublicHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetOutSchema['~standard'] },
})

export const postAppLogPublicHandler = defineHandler({
  json: { '~standard': LoggingRecordInSchema['~standard'] },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const deleteAppLogPublicHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': BooleanSchema['~standard'] },
})

export const deleteAppLogPublicAllHandler = defineHandler({
  response: { '~standard': BooleanSchema['~standard'] },
})

export const getAppLogPublicBackupHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetOutSchema['~standard'] },
})

export const getAppLogPublicCoseEndorsementsHandler = defineHandler({
  query: { '~standard': type({ 'identity_type?': IdentityTypeSchema })['~standard'] },
  response: { '~standard': LoggingGetCoseEndorsementsOutSchema['~standard'] },
})

export const getAppLogPublicCoseReceiptHandler = defineHandler({
  query: { '~standard': type({ 'identity_type?': IdentityTypeSchema })['~standard'] },
})

export const getAppLogPublicCoseSignatureHandler = defineHandler({
  query: { '~standard': type({ 'identity_type?': IdentityTypeSchema })['~standard'] },
  response: { '~standard': LoggingGetCoseSignatureOutSchema['~standard'] },
})

export const getAppLogPublicCountHandler = defineHandler({
  response: { '~standard': Uint64Schema['~standard'] },
})

export const getAppLogPublicHistoricalRangeHandler = defineHandler({
  query: {
    '~standard': type({
      'from_seqno?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'to_seqno?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetHistoricalRangeOutSchema['~standard'] },
})

export const getAppLogPublicHistoricalReceiptHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 18446744073709552000'),
    })['~standard'],
  },
  response: { '~standard': LoggingGetReceiptOutSchema['~standard'] },
})

export const getAppLogPublicTrustedKeysHandler = defineHandler({})

export const getAppLogPublicVerifyCoseReceiptHandler = defineHandler({})

export const getAppLogRequestQueryHandler = defineHandler({})

export const postAppLogSignedStatementHandler = defineHandler({})

export const getAppLogTransparentStatementHandler = defineHandler({})

export const postAppMultiAuthHandler = defineHandler({})

export const getAppReceiptHandler = defineHandler({
  query: { '~standard': type({ transaction_id: TransactionIdSchema })['~standard'] },
  response: { '~standard': JsonSchema['~standard'] },
})

export const getAppReceiptCoseHandler = defineHandler({
  query: {
    '~standard': type({
      transaction_id: TransactionIdSchema,
      'identity_type?': IdentityTypeSchema,
    })['~standard'],
  },
})

export const getAppTxHandler = defineHandler({
  query: { '~standard': type({ transaction_id: TransactionIdSchema })['~standard'] },
  response: { '~standard': GetTxStatusOutSchema['~standard'] },
})
