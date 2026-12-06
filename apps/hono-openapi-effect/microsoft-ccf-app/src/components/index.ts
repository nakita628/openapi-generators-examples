import { resolver } from 'hono-openapi'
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
}).annotate({ identifier: 'CCFError' })

export type CCFError = Schema.Schema.Type<typeof CCFErrorSchema>

export const CoseSchema = Schema.instanceOf(File).annotate({ identifier: 'Cose' })

export type Cose = Schema.Schema.Type<typeof CoseSchema>

export const TransactionIdSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]+\.[0-9]+$/),
).annotate({ identifier: 'TransactionId' })

export type TransactionId = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Schema.Array(TransactionIdSchema).annotate({
  identifier: 'TransactionId_array',
})

export type TransactionIdArray = Schema.Schema.Type<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Schema.Struct({
  transaction_id: TransactionIdSchema,
  view_history: Schema.optionalKey(TransactionIdArraySchema),
}).annotate({ identifier: 'GetCommit__Out' })

export type GetCommitOut = Schema.Schema.Type<typeof GetCommitOutSchema>

export const TxStatusSchema = Schema.Literals([
  'Unknown',
  'Pending',
  'Committed',
  'Invalid',
]).annotate({ identifier: 'TxStatus' })

export type TxStatus = Schema.Schema.Type<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Schema.Struct({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
}).annotate({ identifier: 'GetTxStatus__Out' })

export type GetTxStatusOut = Schema.Schema.Type<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = Schema.Literals(['CLASSICAL', 'PQ']).annotate({
  identifier: 'IdentityType',
})

export type IdentityType = Schema.Schema.Type<typeof IdentityTypeSchema>

export const Base64stringSchema = Schema.String.check(Schema.isBase64()).annotate({
  identifier: 'base64string',
})

export type Base64string = Schema.Schema.Type<typeof Base64stringSchema>

export const Base64stringArraySchema = Schema.Array(Base64stringSchema).annotate({
  identifier: 'base64string_array',
})

export type Base64stringArray = Schema.Schema.Type<typeof Base64stringArraySchema>

export const LoggingGetCoseEndorsementsOutSchema = Schema.Struct({
  endorsements: Schema.Union([Base64stringArraySchema, Schema.NullOr(Schema.Null)]),
}).annotate({ identifier: 'LoggingGetCoseEndorsements__Out' })

export type LoggingGetCoseEndorsementsOut = Schema.Schema.Type<
  typeof LoggingGetCoseEndorsementsOutSchema
>

export const LoggingGetCoseSignatureOutSchema = Schema.Struct({
  cose_signature: Base64stringSchema,
}).annotate({ identifier: 'LoggingGetCoseSignature__Out' })

export type LoggingGetCoseSignatureOut = Schema.Schema.Type<typeof LoggingGetCoseSignatureOutSchema>

export const Uint64Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(18446744073709552000),
).annotate({ identifier: 'uint64' })

export type Uint64 = Schema.Schema.Type<typeof Uint64Schema>

export const StringSchema = Schema.String.annotate({ identifier: 'string' })

export type String = Schema.Schema.Type<typeof StringSchema>

export const LoggingGetHistoricalRangeEntrySchema = Schema.Struct({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
}).annotate({ identifier: 'LoggingGetHistoricalRange__Entry' })

export type LoggingGetHistoricalRangeEntry = Schema.Schema.Type<
  typeof LoggingGetHistoricalRangeEntrySchema
>

export const LoggingGetHistoricalRangeEntryArraySchema = Schema.Array(
  LoggingGetHistoricalRangeEntrySchema,
).annotate({ identifier: 'LoggingGetHistoricalRange__Entry_array' })

export type LoggingGetHistoricalRangeEntryArray = Schema.Schema.Type<
  typeof LoggingGetHistoricalRangeEntryArraySchema
>

export const LoggingGetHistoricalRangeOutSchema = Schema.Struct({
  '@nextLink': Schema.optionalKey(StringSchema),
  entries: LoggingGetHistoricalRangeEntryArraySchema,
}).annotate({ identifier: 'LoggingGetHistoricalRange__Out' })

export type LoggingGetHistoricalRangeOut = Schema.Schema.Type<
  typeof LoggingGetHistoricalRangeOutSchema
>

export const JsonSchema = Schema.Unknown.annotate({ identifier: 'json' })

export type Json = Schema.Schema.Type<typeof JsonSchema>

export const LoggingGetReceiptOutSchema = Schema.Struct({
  msg: StringSchema,
  receipt: JsonSchema,
}).annotate({ identifier: 'LoggingGetReceipt__Out' })

export type LoggingGetReceiptOut = Schema.Schema.Type<typeof LoggingGetReceiptOutSchema>

export const LoggingGetOutSchema = Schema.Struct({ msg: StringSchema }).annotate({
  identifier: 'LoggingGet__Out',
})

export type LoggingGetOut = Schema.Schema.Type<typeof LoggingGetOutSchema>

export const BooleanSchema = Schema.Boolean.annotate({ identifier: 'boolean' })

export type Boolean = Schema.Schema.Type<typeof BooleanSchema>

export const LoggingPutOutSchema = Schema.Struct({
  success: BooleanSchema,
  tx_id: StringSchema,
}).annotate({ identifier: 'LoggingPut__Out' })

export type LoggingPutOut = Schema.Schema.Type<typeof LoggingPutOutSchema>

export const LoggingRecordInSchema = Schema.Struct({
  id: Uint64Schema,
  msg: StringSchema,
  record_claim: Schema.optionalKey(BooleanSchema),
}).annotate({ identifier: 'LoggingRecord__In' })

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
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(CCFErrorSchema)) } },
  description: 'An error occurred',
}
