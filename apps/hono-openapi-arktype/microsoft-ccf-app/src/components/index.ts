import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CCFErrorSchema = type({
  'error?': type({
    'code?': type('string').describe(
      'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
    ),
    'message?': type('string').describe('Response error message'),
  }),
}).configure({ ref: 'CCFError' })

export type CCFError = typeof CCFErrorSchema.infer

export const CoseSchema = type('File').configure({ ref: 'Cose' })

export type Cose = typeof CoseSchema.infer

export const TransactionIdSchema = type('string')
  .and(/^[0-9]+\.[0-9]+$/)
  .configure({ ref: 'TransactionId' })

export type TransactionId = typeof TransactionIdSchema.infer

export const TransactionIdArraySchema = type(TransactionIdSchema)
  .array()
  .configure({ ref: 'TransactionId_array' })

export type TransactionIdArray = typeof TransactionIdArraySchema.infer

export const GetCommitOutSchema = type({
  transaction_id: TransactionIdSchema,
  'view_history?': TransactionIdArraySchema,
}).configure({ ref: 'GetCommit__Out' })

export type GetCommitOut = typeof GetCommitOutSchema.infer

export const TxStatusSchema = type("'Unknown' | 'Pending' | 'Committed' | 'Invalid'").configure({
  ref: 'TxStatus',
})

export type TxStatus = typeof TxStatusSchema.infer

export const GetTxStatusOutSchema = type({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
}).configure({ ref: 'GetTxStatus__Out' })

export type GetTxStatusOut = typeof GetTxStatusOutSchema.infer

export const IdentityTypeSchema = type("'CLASSICAL' | 'PQ'").configure({ ref: 'IdentityType' })

export type IdentityType = typeof IdentityTypeSchema.infer

export const Base64stringSchema = type('string.base64').configure({ ref: 'base64string' })

export type Base64string = typeof Base64stringSchema.infer

export const Base64stringArraySchema = type(Base64stringSchema)
  .array()
  .configure({ ref: 'base64string_array' })

export type Base64stringArray = typeof Base64stringArraySchema.infer

export const LoggingGetCoseEndorsementsOutSchema = type({
  endorsements: type(Base64stringArraySchema).or('null | null'),
}).configure({ ref: 'LoggingGetCoseEndorsements__Out' })

export type LoggingGetCoseEndorsementsOut = typeof LoggingGetCoseEndorsementsOutSchema.infer

export const LoggingGetCoseSignatureOutSchema = type({
  cose_signature: Base64stringSchema,
}).configure({ ref: 'LoggingGetCoseSignature__Out' })

export type LoggingGetCoseSignatureOut = typeof LoggingGetCoseSignatureOutSchema.infer

export const Uint64Schema = type(
  'number.integer >= 0 & number.integer <= 18446744073709552000',
).configure({ ref: 'uint64' })

export type Uint64 = typeof Uint64Schema.infer

export const StringSchema = type('string').configure({ ref: 'string' })

export type String = typeof StringSchema.infer

export const LoggingGetHistoricalRangeEntrySchema = type({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
}).configure({ ref: 'LoggingGetHistoricalRange__Entry' })

export type LoggingGetHistoricalRangeEntry = typeof LoggingGetHistoricalRangeEntrySchema.infer

export const LoggingGetHistoricalRangeEntryArraySchema = type(LoggingGetHistoricalRangeEntrySchema)
  .array()
  .configure({ ref: 'LoggingGetHistoricalRange__Entry_array' })

export type LoggingGetHistoricalRangeEntryArray =
  typeof LoggingGetHistoricalRangeEntryArraySchema.infer

export const LoggingGetHistoricalRangeOutSchema = type({
  '@nextLink?': StringSchema,
  entries: LoggingGetHistoricalRangeEntryArraySchema,
}).configure({ ref: 'LoggingGetHistoricalRange__Out' })

export type LoggingGetHistoricalRangeOut = typeof LoggingGetHistoricalRangeOutSchema.infer

export const JsonSchema = type('unknown').configure({ ref: 'json' })

export type Json = typeof JsonSchema.infer

export const LoggingGetReceiptOutSchema = type({
  msg: StringSchema,
  receipt: JsonSchema,
}).configure({ ref: 'LoggingGetReceipt__Out' })

export type LoggingGetReceiptOut = typeof LoggingGetReceiptOutSchema.infer

export const LoggingGetOutSchema = type({ msg: StringSchema }).configure({ ref: 'LoggingGet__Out' })

export type LoggingGetOut = typeof LoggingGetOutSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'boolean' })

export type Boolean = typeof BooleanSchema.infer

export const LoggingPutOutSchema = type({ success: BooleanSchema, tx_id: StringSchema }).configure({
  ref: 'LoggingPut__Out',
})

export type LoggingPutOut = typeof LoggingPutOutSchema.infer

export const LoggingRecordInSchema = type({
  id: Uint64Schema,
  msg: StringSchema,
  'record_claim?': BooleanSchema,
}).configure({ ref: 'LoggingRecord__In' })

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
  content: { 'application/json': { schema: resolver(CCFErrorSchema) } },
  description: 'An error occurred',
}
