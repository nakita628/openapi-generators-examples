import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CCFErrorSchema = z
  .object({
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
  .meta({ ref: 'CCFError' })

export type CCFError = z.infer<typeof CCFErrorSchema>

export const CoseSchema = z.file().meta({ ref: 'Cose' })

export type Cose = z.infer<typeof CoseSchema>

export const TransactionIdSchema = z
  .string()
  .regex(/^[0-9]+\.[0-9]+$/)
  .meta({ ref: 'TransactionId' })

export type TransactionId = z.infer<typeof TransactionIdSchema>

export const TransactionIdArraySchema = z
  .array(TransactionIdSchema)
  .meta({ ref: 'TransactionId_array' })

export type TransactionIdArray = z.infer<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = z
  .object({
    transaction_id: TransactionIdSchema,
    view_history: TransactionIdArraySchema.exactOptional(),
  })
  .meta({ ref: 'GetCommit__Out' })

export type GetCommitOut = z.infer<typeof GetCommitOutSchema>

export const TxStatusSchema = z
  .enum(['Unknown', 'Pending', 'Committed', 'Invalid'])
  .meta({ ref: 'TxStatus' })

export type TxStatus = z.infer<typeof TxStatusSchema>

export const GetTxStatusOutSchema = z
  .object({ status: TxStatusSchema, transaction_id: TransactionIdSchema })
  .meta({ ref: 'GetTxStatus__Out' })

export type GetTxStatusOut = z.infer<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = z.enum(['CLASSICAL', 'PQ']).meta({ ref: 'IdentityType' })

export type IdentityType = z.infer<typeof IdentityTypeSchema>

export const Base64stringSchema = z.base64().meta({ ref: 'base64string' })

export type Base64string = z.infer<typeof Base64stringSchema>

export const Base64stringArraySchema = z
  .array(Base64stringSchema)
  .meta({ ref: 'base64string_array' })

export type Base64stringArray = z.infer<typeof Base64stringArraySchema>

export const LoggingGetCoseEndorsementsOutSchema = z
  .object({ endorsements: z.union([Base64stringArraySchema, z.literal(null).nullable()]) })
  .meta({ ref: 'LoggingGetCoseEndorsements__Out' })

export type LoggingGetCoseEndorsementsOut = z.infer<typeof LoggingGetCoseEndorsementsOutSchema>

export const LoggingGetCoseSignatureOutSchema = z
  .object({ cose_signature: Base64stringSchema })
  .meta({ ref: 'LoggingGetCoseSignature__Out' })

export type LoggingGetCoseSignatureOut = z.infer<typeof LoggingGetCoseSignatureOutSchema>

export const Uint64Schema = z.int().min(0).max(18446744073709552000).meta({ ref: 'uint64' })

export type Uint64 = z.infer<typeof Uint64Schema>

export const StringSchema = z.string().meta({ ref: 'string' })

export type String = z.infer<typeof StringSchema>

export const LoggingGetHistoricalRangeEntrySchema = z
  .object({ id: Uint64Schema, msg: StringSchema, seqno: Uint64Schema })
  .meta({ ref: 'LoggingGetHistoricalRange__Entry' })

export type LoggingGetHistoricalRangeEntry = z.infer<typeof LoggingGetHistoricalRangeEntrySchema>

export const LoggingGetHistoricalRangeEntryArraySchema = z
  .array(LoggingGetHistoricalRangeEntrySchema)
  .meta({ ref: 'LoggingGetHistoricalRange__Entry_array' })

export type LoggingGetHistoricalRangeEntryArray = z.infer<
  typeof LoggingGetHistoricalRangeEntryArraySchema
>

export const LoggingGetHistoricalRangeOutSchema = z
  .object({
    '@nextLink': StringSchema.exactOptional(),
    entries: LoggingGetHistoricalRangeEntryArraySchema,
  })
  .meta({ ref: 'LoggingGetHistoricalRange__Out' })

export type LoggingGetHistoricalRangeOut = z.infer<typeof LoggingGetHistoricalRangeOutSchema>

export const JsonSchema = z.any().meta({ ref: 'json' })

export type Json = z.infer<typeof JsonSchema>

export const LoggingGetReceiptOutSchema = z
  .object({ msg: StringSchema, receipt: JsonSchema })
  .meta({ ref: 'LoggingGetReceipt__Out' })

export type LoggingGetReceiptOut = z.infer<typeof LoggingGetReceiptOutSchema>

export const LoggingGetOutSchema = z.object({ msg: StringSchema }).meta({ ref: 'LoggingGet__Out' })

export type LoggingGetOut = z.infer<typeof LoggingGetOutSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const LoggingPutOutSchema = z
  .object({ success: BooleanSchema, tx_id: StringSchema })
  .meta({ ref: 'LoggingPut__Out' })

export type LoggingPutOut = z.infer<typeof LoggingPutOutSchema>

export const LoggingRecordInSchema = z
  .object({ id: Uint64Schema, msg: StringSchema, record_claim: BooleanSchema.exactOptional() })
  .meta({ ref: 'LoggingRecord__In' })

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
  content: { 'application/json': { schema: resolver(CCFErrorSchema) } },
  description: 'An error occurred',
}
