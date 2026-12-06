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
