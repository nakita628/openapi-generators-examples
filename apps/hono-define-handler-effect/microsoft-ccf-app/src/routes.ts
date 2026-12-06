import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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

export const getAppApiHandler = defineHandler({ response: Schema.toStandardSchemaV1(JsonSchema) })

export const getAppCommitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      view_history: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      view_history_since: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(18446744073709552000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCommitOutSchema),
})

export const getAppCoseSignaturesConfigHandler = defineHandler({})

export const getAppCustomAuthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(JsonSchema),
})

export const getAppLogBlockingPrivateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetOutSchema),
})

export const postAppLogBlockingPrivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoggingRecordInSchema),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const postAppLogBlockingPrivateReceiptHandler = defineHandler({})

export const postAppLogCoseSignedContentHandler = defineHandler({})

export const getAppLogPrivateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetOutSchema),
})

export const postAppLogPrivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoggingRecordInSchema),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const deleteAppLogPrivateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const postAppLogPrivateAdminOnlyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoggingRecordInSchema),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const deleteAppLogPrivateAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const postAppLogPrivateAnonymousHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoggingRecordInSchema),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const postAppLogPrivateAnonymousV2Handler = defineHandler({
  json: Schema.toStandardSchemaV1(LoggingRecordInSchema),
  response: Schema.toStandardSchemaV1(LoggingPutOutSchema),
})

export const getAppLogPrivateBackupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetOutSchema),
})

export const getAppLogPrivateCommittedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetOutSchema),
})

export const getAppLogPrivateCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Uint64Schema),
})

export const getAppLogPrivateHistoricalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetOutSchema),
})

export const getAppLogPrivateHistoricalHandleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      handle: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
      seqno: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JsonSchema),
})

export const getAppLogPrivateHistoricalSparseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      seqnos: StringSchema,
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetHistoricalRangeOutSchema),
})

export const getAppLogPrivateHistoricalReceiptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetReceiptOutSchema),
})

export const postAppLogPrivateInstallCommittedIndexHandler = defineHandler({})

export const postAppLogPrivateOptionalCommitHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      wait_for_commit: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LoggingRecordInSchema),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const postAppLogPrivatePrefixCertHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoggingRecordInSchema),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const postAppLogPrivateRawTextIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postAppLogPrivateUninstallCommittedIndexHandler = defineHandler({})

export const getAppLogPublicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetOutSchema),
})

export const postAppLogPublicHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoggingRecordInSchema),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const deleteAppLogPublicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const deleteAppLogPublicAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(BooleanSchema),
})

export const getAppLogPublicBackupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetOutSchema),
})

export const getAppLogPublicCoseEndorsementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ identity_type: Schema.optionalKey(IdentityTypeSchema) }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetCoseEndorsementsOutSchema),
})

export const getAppLogPublicCoseReceiptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ identity_type: Schema.optionalKey(IdentityTypeSchema) }),
  ),
})

export const getAppLogPublicCoseSignatureHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ identity_type: Schema.optionalKey(IdentityTypeSchema) }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetCoseSignatureOutSchema),
})

export const getAppLogPublicCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Uint64Schema),
})

export const getAppLogPublicHistoricalRangeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_seqno: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(18446744073709552000),
          ),
      ),
      to_seqno: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(18446744073709552000),
          ),
      ),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetHistoricalRangeOutSchema),
})

export const getAppLogPublicHistoricalReceiptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(18446744073709552000),
        ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoggingGetReceiptOutSchema),
})

export const getAppLogPublicTrustedKeysHandler = defineHandler({})

export const getAppLogPublicVerifyCoseReceiptHandler = defineHandler({})

export const getAppLogRequestQueryHandler = defineHandler({})

export const postAppLogSignedStatementHandler = defineHandler({})

export const getAppLogTransparentStatementHandler = defineHandler({})

export const postAppMultiAuthHandler = defineHandler({})

export const getAppReceiptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })),
  response: Schema.toStandardSchemaV1(JsonSchema),
})

export const getAppReceiptCoseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      transaction_id: TransactionIdSchema,
      identity_type: Schema.optionalKey(IdentityTypeSchema),
    }),
  ),
})

export const getAppTxHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })),
  response: Schema.toStandardSchemaV1(GetTxStatusOutSchema),
})
