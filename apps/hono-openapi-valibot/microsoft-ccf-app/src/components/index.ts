import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CCFErrorSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CCFError' }),
)

export type CCFError = v.InferOutput<typeof CCFErrorSchema>

export const CoseSchema = v.pipe(v.file(), v.metadata({ ref: 'Cose' }))

export type Cose = v.InferOutput<typeof CoseSchema>

export const TransactionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+$/)),
  v.metadata({ ref: 'TransactionId' }),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const TransactionIdArraySchema = v.pipe(
  v.array(TransactionIdSchema),
  v.metadata({ ref: 'TransactionId_array' }),
)

export type TransactionIdArray = v.InferOutput<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = v.pipe(
  v.object({
    transaction_id: TransactionIdSchema,
    view_history: v.optional(TransactionIdArraySchema),
  }),
  v.metadata({ ref: 'GetCommit__Out' }),
)

export type GetCommitOut = v.InferOutput<typeof GetCommitOutSchema>

export const TxStatusSchema = v.pipe(
  v.picklist(['Unknown', 'Pending', 'Committed', 'Invalid']),
  v.metadata({ ref: 'TxStatus' }),
)

export type TxStatus = v.InferOutput<typeof TxStatusSchema>

export const GetTxStatusOutSchema = v.pipe(
  v.object({ status: TxStatusSchema, transaction_id: TransactionIdSchema }),
  v.metadata({ ref: 'GetTxStatus__Out' }),
)

export type GetTxStatusOut = v.InferOutput<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = v.pipe(
  v.picklist(['CLASSICAL', 'PQ']),
  v.metadata({ ref: 'IdentityType' }),
)

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const Base64stringSchema = v.pipe(
  v.pipe(v.string(), v.base64()),
  v.metadata({ ref: 'base64string' }),
)

export type Base64string = v.InferOutput<typeof Base64stringSchema>

export const Base64stringArraySchema = v.pipe(
  v.array(Base64stringSchema),
  v.metadata({ ref: 'base64string_array' }),
)

export type Base64stringArray = v.InferOutput<typeof Base64stringArraySchema>

export const LoggingGetCoseEndorsementsOutSchema = v.pipe(
  v.object({ endorsements: v.union([Base64stringArraySchema, v.nullable(v.null())]) }),
  v.metadata({ ref: 'LoggingGetCoseEndorsements__Out' }),
)

export type LoggingGetCoseEndorsementsOut = v.InferOutput<
  typeof LoggingGetCoseEndorsementsOutSchema
>

export const LoggingGetCoseSignatureOutSchema = v.pipe(
  v.object({ cose_signature: Base64stringSchema }),
  v.metadata({ ref: 'LoggingGetCoseSignature__Out' }),
)

export type LoggingGetCoseSignatureOut = v.InferOutput<typeof LoggingGetCoseSignatureOutSchema>

export const Uint64Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
  v.metadata({ ref: 'uint64' }),
)

export type Uint64 = v.InferOutput<typeof Uint64Schema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'string' }))

export type String = v.InferOutput<typeof StringSchema>

export const LoggingGetHistoricalRangeEntrySchema = v.pipe(
  v.object({ id: Uint64Schema, msg: StringSchema, seqno: Uint64Schema }),
  v.metadata({ ref: 'LoggingGetHistoricalRange__Entry' }),
)

export type LoggingGetHistoricalRangeEntry = v.InferOutput<
  typeof LoggingGetHistoricalRangeEntrySchema
>

export const LoggingGetHistoricalRangeEntryArraySchema = v.pipe(
  v.array(LoggingGetHistoricalRangeEntrySchema),
  v.metadata({ ref: 'LoggingGetHistoricalRange__Entry_array' }),
)

export type LoggingGetHistoricalRangeEntryArray = v.InferOutput<
  typeof LoggingGetHistoricalRangeEntryArraySchema
>

export const LoggingGetHistoricalRangeOutSchema = v.pipe(
  v.object({
    '@nextLink': v.optional(StringSchema),
    entries: LoggingGetHistoricalRangeEntryArraySchema,
  }),
  v.metadata({ ref: 'LoggingGetHistoricalRange__Out' }),
)

export type LoggingGetHistoricalRangeOut = v.InferOutput<typeof LoggingGetHistoricalRangeOutSchema>

export const JsonSchema = v.pipe(v.any(), v.metadata({ ref: 'json' }))

export type Json = v.InferOutput<typeof JsonSchema>

export const LoggingGetReceiptOutSchema = v.pipe(
  v.object({ msg: StringSchema, receipt: JsonSchema }),
  v.metadata({ ref: 'LoggingGetReceipt__Out' }),
)

export type LoggingGetReceiptOut = v.InferOutput<typeof LoggingGetReceiptOutSchema>

export const LoggingGetOutSchema = v.pipe(
  v.object({ msg: StringSchema }),
  v.metadata({ ref: 'LoggingGet__Out' }),
)

export type LoggingGetOut = v.InferOutput<typeof LoggingGetOutSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const LoggingPutOutSchema = v.pipe(
  v.object({ success: BooleanSchema, tx_id: StringSchema }),
  v.metadata({ ref: 'LoggingPut__Out' }),
)

export type LoggingPutOut = v.InferOutput<typeof LoggingPutOutSchema>

export const LoggingRecordInSchema = v.pipe(
  v.object({ id: Uint64Schema, msg: StringSchema, record_claim: v.optional(BooleanSchema) }),
  v.metadata({ ref: 'LoggingRecord__In' }),
)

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
  content: { 'application/json': { schema: resolver(CCFErrorSchema) } },
  description: 'An error occurred',
}
