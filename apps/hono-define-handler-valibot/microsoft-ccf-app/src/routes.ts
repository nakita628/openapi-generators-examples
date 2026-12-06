import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CCFErrorSchema = v.partial(
  v.object({
    error: v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description(
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
          ),
        ),
        message: v.pipe(v.string(), v.description('Response error message')),
      }),
    ),
  }),
)

export type CCFError = v.InferOutput<typeof CCFErrorSchema>

export const CoseSchema = v.file()

export type Cose = v.InferOutput<typeof CoseSchema>

export const TransactionIdSchema = v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/))

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const TransactionIdArraySchema = v.array(TransactionIdSchema)

export type TransactionIdArray = v.InferOutput<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = v.object({
  transaction_id: TransactionIdSchema,
  view_history: v.optional(TransactionIdArraySchema),
})

export type GetCommitOut = v.InferOutput<typeof GetCommitOutSchema>

export const TxStatusSchema = v.picklist(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatus = v.InferOutput<typeof TxStatusSchema>

export const GetTxStatusOutSchema = v.object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = v.InferOutput<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = v.picklist(['CLASSICAL', 'PQ'])

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const Base64stringSchema = v.pipe(v.string(), v.base64())

export type Base64string = v.InferOutput<typeof Base64stringSchema>

export const Base64stringArraySchema = v.array(Base64stringSchema)

export type Base64stringArray = v.InferOutput<typeof Base64stringArraySchema>

export const LoggingGetCoseEndorsementsOutSchema = v.object({
  endorsements: v.union([Base64stringArraySchema, v.nullable(v.null())]),
})

export type LoggingGetCoseEndorsementsOut = v.InferOutput<
  typeof LoggingGetCoseEndorsementsOutSchema
>

export const LoggingGetCoseSignatureOutSchema = v.object({ cose_signature: Base64stringSchema })

export type LoggingGetCoseSignatureOut = v.InferOutput<typeof LoggingGetCoseSignatureOutSchema>

export const Uint64Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(18446744073709552000),
)

export type Uint64 = v.InferOutput<typeof Uint64Schema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const LoggingGetHistoricalRangeEntrySchema = v.object({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
})

export type LoggingGetHistoricalRangeEntry = v.InferOutput<
  typeof LoggingGetHistoricalRangeEntrySchema
>

export const LoggingGetHistoricalRangeEntryArraySchema = v.array(
  LoggingGetHistoricalRangeEntrySchema,
)

export type LoggingGetHistoricalRangeEntryArray = v.InferOutput<
  typeof LoggingGetHistoricalRangeEntryArraySchema
>

export const LoggingGetHistoricalRangeOutSchema = v.object({
  '@nextLink': v.optional(StringSchema),
  entries: LoggingGetHistoricalRangeEntryArraySchema,
})

export type LoggingGetHistoricalRangeOut = v.InferOutput<typeof LoggingGetHistoricalRangeOutSchema>

export const JsonSchema = v.any()

export type Json = v.InferOutput<typeof JsonSchema>

export const LoggingGetReceiptOutSchema = v.object({ msg: StringSchema, receipt: JsonSchema })

export type LoggingGetReceiptOut = v.InferOutput<typeof LoggingGetReceiptOutSchema>

export const LoggingGetOutSchema = v.object({ msg: StringSchema })

export type LoggingGetOut = v.InferOutput<typeof LoggingGetOutSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const LoggingPutOutSchema = v.object({ success: BooleanSchema, tx_id: StringSchema })

export type LoggingPutOut = v.InferOutput<typeof LoggingPutOutSchema>

export const LoggingRecordInSchema = v.object({
  id: Uint64Schema,
  msg: StringSchema,
  record_claim: v.optional(BooleanSchema),
})

export type LoggingRecordIn = v.InferOutput<typeof LoggingRecordInSchema>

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

export const getAppApiHandler = defineHandler({ response: JsonSchema })

export const getAppCommitHandler = defineHandler({
  query: v.partial(
    v.object({
      view_history: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      view_history_since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
    }),
  ),
  response: GetCommitOutSchema,
})

export const getAppCoseSignaturesConfigHandler = defineHandler({})

export const getAppCustomAuthHandler = defineHandler({ response: JsonSchema })

export const getAppLogBlockingPrivateHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetOutSchema,
})

export const postAppLogBlockingPrivateHandler = defineHandler({
  json: LoggingRecordInSchema,
  response: BooleanSchema,
})

export const postAppLogBlockingPrivateReceiptHandler = defineHandler({})

export const postAppLogCoseSignedContentHandler = defineHandler({})

export const getAppLogPrivateHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetOutSchema,
})

export const postAppLogPrivateHandler = defineHandler({
  json: LoggingRecordInSchema,
  response: BooleanSchema,
})

export const deleteAppLogPrivateHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: BooleanSchema,
})

export const postAppLogPrivateAdminOnlyHandler = defineHandler({
  json: LoggingRecordInSchema,
  response: BooleanSchema,
})

export const deleteAppLogPrivateAllHandler = defineHandler({ response: BooleanSchema })

export const postAppLogPrivateAnonymousHandler = defineHandler({
  json: LoggingRecordInSchema,
  response: BooleanSchema,
})

export const postAppLogPrivateAnonymousV2Handler = defineHandler({
  json: LoggingRecordInSchema,
  response: LoggingPutOutSchema,
})

export const getAppLogPrivateBackupHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetOutSchema,
})

export const getAppLogPrivateCommittedHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetOutSchema,
})

export const getAppLogPrivateCountHandler = defineHandler({ response: Uint64Schema })

export const getAppLogPrivateHistoricalHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetOutSchema,
})

export const getAppLogPrivateHistoricalHandleHandler = defineHandler({
  query: v.object({
    handle: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
    seqno: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: JsonSchema,
})

export const getAppLogPrivateHistoricalSparseHandler = defineHandler({
  query: v.object({
    seqnos: StringSchema,
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetHistoricalRangeOutSchema,
})

export const getAppLogPrivateHistoricalReceiptHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetReceiptOutSchema,
})

export const postAppLogPrivateInstallCommittedIndexHandler = defineHandler({})

export const postAppLogPrivateOptionalCommitHandler = defineHandler({
  query: v.partial(
    v.object({
      wait_for_commit: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  json: LoggingRecordInSchema,
  response: BooleanSchema,
})

export const postAppLogPrivatePrefixCertHandler = defineHandler({
  json: LoggingRecordInSchema,
  response: BooleanSchema,
})

export const postAppLogPrivateRawTextIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postAppLogPrivateUninstallCommittedIndexHandler = defineHandler({})

export const getAppLogPublicHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetOutSchema,
})

export const postAppLogPublicHandler = defineHandler({
  json: LoggingRecordInSchema,
  response: BooleanSchema,
})

export const deleteAppLogPublicHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: BooleanSchema,
})

export const deleteAppLogPublicAllHandler = defineHandler({ response: BooleanSchema })

export const getAppLogPublicBackupHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetOutSchema,
})

export const getAppLogPublicCoseEndorsementsHandler = defineHandler({
  query: v.partial(v.object({ identity_type: IdentityTypeSchema })),
  response: LoggingGetCoseEndorsementsOutSchema,
})

export const getAppLogPublicCoseReceiptHandler = defineHandler({
  query: v.partial(v.object({ identity_type: IdentityTypeSchema })),
})

export const getAppLogPublicCoseSignatureHandler = defineHandler({
  query: v.partial(v.object({ identity_type: IdentityTypeSchema })),
  response: LoggingGetCoseSignatureOutSchema,
})

export const getAppLogPublicCountHandler = defineHandler({ response: Uint64Schema })

export const getAppLogPublicHistoricalRangeHandler = defineHandler({
  query: v.object({
    from_seqno: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
    ),
    to_seqno: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(18446744073709552000),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetHistoricalRangeOutSchema,
})

export const getAppLogPublicHistoricalReceiptHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 18446744073709552000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(18446744073709552000),
    ),
  }),
  response: LoggingGetReceiptOutSchema,
})

export const getAppLogPublicTrustedKeysHandler = defineHandler({})

export const getAppLogPublicVerifyCoseReceiptHandler = defineHandler({})

export const getAppLogRequestQueryHandler = defineHandler({})

export const postAppLogSignedStatementHandler = defineHandler({})

export const getAppLogTransparentStatementHandler = defineHandler({})

export const postAppMultiAuthHandler = defineHandler({})

export const getAppReceiptHandler = defineHandler({
  query: v.object({ transaction_id: TransactionIdSchema }),
  response: JsonSchema,
})

export const getAppReceiptCoseHandler = defineHandler({
  query: v.object({
    transaction_id: TransactionIdSchema,
    identity_type: v.optional(IdentityTypeSchema),
  }),
})

export const getAppTxHandler = defineHandler({
  query: v.object({ transaction_id: TransactionIdSchema }),
  response: GetTxStatusOutSchema,
})
