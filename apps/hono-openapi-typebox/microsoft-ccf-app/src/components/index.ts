import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CCFErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(
          Type.String({
            description:
              'Response error code. CCF error codes: https://microsoft.github.io/CCF/main/operations/troubleshooting.html#error-codes',
          }),
        ),
        message: Type.Optional(Type.String({ description: 'Response error message' })),
      }),
    ),
  },
  { ref: 'CCFError' },
)

export type CCFError = Static<typeof CCFErrorSchema>

export const CoseSchema = Type.String({ ref: 'Cose' })

export type Cose = Static<typeof CoseSchema>

export const TransactionIdSchema = Type.String({
  ref: 'TransactionId',
  pattern: '^[0-9]+\\.[0-9]+$',
})

export type TransactionId = Static<typeof TransactionIdSchema>

export const TransactionIdArraySchema = Type.Array(TransactionIdSchema, {
  ref: 'TransactionId_array',
})

export type TransactionIdArray = Static<typeof TransactionIdArraySchema>

export const GetCommitOutSchema = Type.Object(
  { transaction_id: TransactionIdSchema, view_history: Type.Optional(TransactionIdArraySchema) },
  { ref: 'GetCommit__Out' },
)

export type GetCommitOut = Static<typeof GetCommitOutSchema>

export const TxStatusSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Pending'),
    Type.Literal('Committed'),
    Type.Literal('Invalid'),
  ],
  { ref: 'TxStatus' },
)

export type TxStatus = Static<typeof TxStatusSchema>

export const GetTxStatusOutSchema = Type.Object(
  { status: TxStatusSchema, transaction_id: TransactionIdSchema },
  { ref: 'GetTxStatus__Out' },
)

export type GetTxStatusOut = Static<typeof GetTxStatusOutSchema>

export const IdentityTypeSchema = Type.Union([Type.Literal('CLASSICAL'), Type.Literal('PQ')], {
  ref: 'IdentityType',
})

export type IdentityType = Static<typeof IdentityTypeSchema>

export const Base64stringSchema = Type.String({ ref: 'base64string' })

export type Base64string = Static<typeof Base64stringSchema>

export const Base64stringArraySchema = Type.Array(Base64stringSchema, { ref: 'base64string_array' })

export type Base64stringArray = Static<typeof Base64stringArraySchema>

export const LoggingGetCoseEndorsementsOutSchema = Type.Object(
  { endorsements: Type.Union([Base64stringArraySchema, Type.Union([Type.Null(), Type.Null()])]) },
  { ref: 'LoggingGetCoseEndorsements__Out' },
)

export type LoggingGetCoseEndorsementsOut = Static<typeof LoggingGetCoseEndorsementsOutSchema>

export const LoggingGetCoseSignatureOutSchema = Type.Object(
  { cose_signature: Base64stringSchema },
  { ref: 'LoggingGetCoseSignature__Out' },
)

export type LoggingGetCoseSignatureOut = Static<typeof LoggingGetCoseSignatureOutSchema>

export const Uint64Schema = Type.Integer({
  ref: 'uint64',
  minimum: 0,
  maximum: 18446744073709552000,
})

export type Uint64 = Static<typeof Uint64Schema>

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const LoggingGetHistoricalRangeEntrySchema = Type.Object(
  { id: Uint64Schema, msg: StringSchema, seqno: Uint64Schema },
  { ref: 'LoggingGetHistoricalRange__Entry' },
)

export type LoggingGetHistoricalRangeEntry = Static<typeof LoggingGetHistoricalRangeEntrySchema>

export const LoggingGetHistoricalRangeEntryArraySchema = Type.Array(
  LoggingGetHistoricalRangeEntrySchema,
  { ref: 'LoggingGetHistoricalRange__Entry_array' },
)

export type LoggingGetHistoricalRangeEntryArray = Static<
  typeof LoggingGetHistoricalRangeEntryArraySchema
>

export const LoggingGetHistoricalRangeOutSchema = Type.Object(
  { '@nextLink': Type.Optional(StringSchema), entries: LoggingGetHistoricalRangeEntryArraySchema },
  { ref: 'LoggingGetHistoricalRange__Out' },
)

export type LoggingGetHistoricalRangeOut = Static<typeof LoggingGetHistoricalRangeOutSchema>

export const JsonSchema = Type.Any({ ref: 'json' })

export type Json = Static<typeof JsonSchema>

export const LoggingGetReceiptOutSchema = Type.Object(
  { msg: StringSchema, receipt: JsonSchema },
  { ref: 'LoggingGetReceipt__Out' },
)

export type LoggingGetReceiptOut = Static<typeof LoggingGetReceiptOutSchema>

export const LoggingGetOutSchema = Type.Object({ msg: StringSchema }, { ref: 'LoggingGet__Out' })

export type LoggingGetOut = Static<typeof LoggingGetOutSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const LoggingPutOutSchema = Type.Object(
  { success: BooleanSchema, tx_id: StringSchema },
  { ref: 'LoggingPut__Out' },
)

export type LoggingPutOut = Static<typeof LoggingPutOutSchema>

export const LoggingRecordInSchema = Type.Object(
  { id: Uint64Schema, msg: StringSchema, record_claim: Type.Optional(BooleanSchema) },
  { ref: 'LoggingRecord__In' },
)

export type LoggingRecordIn = Static<typeof LoggingRecordInSchema>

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CCFErrorSchema)) } },
  description: 'An error occurred',
}
