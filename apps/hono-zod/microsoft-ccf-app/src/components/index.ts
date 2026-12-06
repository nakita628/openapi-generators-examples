import * as z from 'zod'

export const CCFErrorSchema = z.object({
  error: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
        })
        .exactOptional(),
      message: z.string().meta({ description: 'Response error message' }).exactOptional(),
    })
    .exactOptional(),
})

export type CCFError = z.infer<typeof CCFErrorSchema>

export const CoseSchema = z.file()

export type Cose = z.infer<typeof CoseSchema>

export const TransactionIdSchema = z.string().regex(/^[0-9]+\.[0-9]+$/)

export type TransactionId = z.infer<typeof TransactionIdSchema>

export const TransactionIdArraySchema = z.array(TransactionIdSchema)

export type TransactionIdArray = z.infer<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = z.object({
  transaction_id: TransactionIdSchema,
  view_history: TransactionIdArraySchema.exactOptional(),
})

export type GetCommitOut = z.infer<typeof GetCommitOutSchema>

export const TxStatusSchema = z.enum(['Unknown', 'Pending', 'Committed', 'Invalid'])

export type TxStatus = z.infer<typeof TxStatusSchema>

export const GetTxStatusOutSchema = z.object({
  status: TxStatusSchema,
  transaction_id: TransactionIdSchema,
})

export type GetTxStatusOut = z.infer<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = z.enum(['CLASSICAL', 'PQ'])

export type IdentityType = z.infer<typeof IdentityTypeSchema>

export const Base64stringSchema = z.base64()

export type Base64string = z.infer<typeof Base64stringSchema>

export const Base64stringArraySchema = z.array(Base64stringSchema)

export type Base64stringArray = z.infer<typeof Base64stringArraySchema>

export const LoggingGetCoseEndorsementsOutSchema = z.object({
  endorsements: z.union([Base64stringArraySchema, z.literal(null).nullable()]),
})

export type LoggingGetCoseEndorsementsOut = z.infer<typeof LoggingGetCoseEndorsementsOutSchema>

export const LoggingGetCoseSignatureOutSchema = z.object({ cose_signature: Base64stringSchema })

export type LoggingGetCoseSignatureOut = z.infer<typeof LoggingGetCoseSignatureOutSchema>

export const Uint64Schema = z.int().min(0).max(18446744073709552000)

export type Uint64 = z.infer<typeof Uint64Schema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const LoggingGetHistoricalRangeEntrySchema = z.object({
  id: Uint64Schema,
  msg: StringSchema,
  seqno: Uint64Schema,
})

export type LoggingGetHistoricalRangeEntry = z.infer<typeof LoggingGetHistoricalRangeEntrySchema>

export const LoggingGetHistoricalRangeEntryArraySchema = z.array(
  LoggingGetHistoricalRangeEntrySchema,
)

export type LoggingGetHistoricalRangeEntryArray = z.infer<
  typeof LoggingGetHistoricalRangeEntryArraySchema
>

export const LoggingGetHistoricalRangeOutSchema = z.object({
  '@nextLink': StringSchema.exactOptional(),
  entries: LoggingGetHistoricalRangeEntryArraySchema,
})

export type LoggingGetHistoricalRangeOut = z.infer<typeof LoggingGetHistoricalRangeOutSchema>

export const JsonSchema = z.any()

export type Json = z.infer<typeof JsonSchema>

export const LoggingGetReceiptOutSchema = z.object({ msg: StringSchema, receipt: JsonSchema })

export type LoggingGetReceiptOut = z.infer<typeof LoggingGetReceiptOutSchema>

export const LoggingGetOutSchema = z.object({ msg: StringSchema })

export type LoggingGetOut = z.infer<typeof LoggingGetOutSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const LoggingPutOutSchema = z.object({ success: BooleanSchema, tx_id: StringSchema })

export type LoggingPutOut = z.infer<typeof LoggingPutOutSchema>

export const LoggingRecordInSchema = z.object({
  id: Uint64Schema,
  msg: StringSchema,
  record_claim: BooleanSchema.exactOptional(),
})

export type LoggingRecordIn = z.infer<typeof LoggingRecordInSchema>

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
