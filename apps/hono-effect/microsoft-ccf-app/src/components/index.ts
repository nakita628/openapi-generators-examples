import { Schema } from 'effect'

export const CCFErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'Response error message' }),
      ),
    }),
  ),
})

export type CCFError = Schema.Schema.Type<typeof CCFErrorSchema>

export const CoseSchema = Schema.instanceOf(File)

export type Cose = Schema.Schema.Type<typeof CoseSchema>

export const TransactionIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+$/))

export type TransactionId = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Schema.Array(TransactionIdSchema)

export type TransactionIdArray = Schema.Schema.Type<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Schema.Struct({
  transaction_id: TransactionIdSchema,
  view_history: Schema.optionalKey(TransactionIdArraySchema),
})

export type GetCommitOut = Schema.Schema.Type<typeof GetCommitOutSchema>

export const TxStatusSchema = Schema.Literals(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatus = Schema.Schema.Type<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Schema.Struct({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = Schema.Schema.Type<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = Schema.Literals(['CLASSICAL', 'PQ'])

export type IdentityType = Schema.Schema.Type<typeof IdentityTypeSchema>

export const Base64stringSchema = Schema.String.check(Schema.isBase64())

export type Base64string = Schema.Schema.Type<typeof Base64stringSchema>

export const Base64stringArraySchema = Schema.Array(Base64stringSchema)

export type Base64stringArray = Schema.Schema.Type<typeof Base64stringArraySchema>

export const LoggingGetCoseEndorsementsOutSchema = Schema.Struct({
  endorsements: Schema.Union([Base64stringArraySchema, Schema.NullOr(Schema.Null)]),
})

export type LoggingGetCoseEndorsementsOut = Schema.Schema.Type<
  typeof LoggingGetCoseEndorsementsOutSchema
>

export const LoggingGetCoseSignatureOutSchema = Schema.Struct({
  cose_signature: Base64stringSchema,
})

export type LoggingGetCoseSignatureOut = Schema.Schema.Type<typeof LoggingGetCoseSignatureOutSchema>

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
)

export type Uint64 = Schema.Schema.Type<typeof Uint64Schema>

export const StringSchema = Schema.String

export type String = Schema.Schema.Type<typeof StringSchema>

export const LoggingGetHistoricalRangeEntrySchema = Schema.Struct({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
})

export type LoggingGetHistoricalRangeEntry = Schema.Schema.Type<
  typeof LoggingGetHistoricalRangeEntrySchema
>

export const LoggingGetHistoricalRangeEntryArraySchema = Schema.Array(
  LoggingGetHistoricalRangeEntrySchema,
)

export type LoggingGetHistoricalRangeEntryArray = Schema.Schema.Type<
  typeof LoggingGetHistoricalRangeEntryArraySchema
>

export const LoggingGetHistoricalRangeOutSchema = Schema.Struct({
  '@nextLink': Schema.optionalKey(StringSchema),
  entries: LoggingGetHistoricalRangeEntryArraySchema,
})

export type LoggingGetHistoricalRangeOut = Schema.Schema.Type<
  typeof LoggingGetHistoricalRangeOutSchema
>

export const JsonSchema = Schema.Unknown

export type Json = Schema.Schema.Type<typeof JsonSchema>

export const LoggingGetReceiptOutSchema = Schema.Struct({ msg: StringSchema, receipt: JsonSchema })

export type LoggingGetReceiptOut = Schema.Schema.Type<typeof LoggingGetReceiptOutSchema>

export const LoggingGetOutSchema = Schema.Struct({ msg: StringSchema })

export type LoggingGetOut = Schema.Schema.Type<typeof LoggingGetOutSchema>

export const BooleanSchema = Schema.Boolean

export type Boolean = Schema.Schema.Type<typeof BooleanSchema>

export const LoggingPutOutSchema = Schema.Struct({ success: BooleanSchema, tx_id: StringSchema })

export type LoggingPutOut = Schema.Schema.Type<typeof LoggingPutOutSchema>

export const LoggingRecordInSchema = Schema.Struct({
  id: Uint64Schema,
  msg: StringSchema,
  record_claim: Schema.optionalKey(BooleanSchema),
})

export type LoggingRecordIn = Schema.Schema.Type<typeof LoggingRecordInSchema>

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
