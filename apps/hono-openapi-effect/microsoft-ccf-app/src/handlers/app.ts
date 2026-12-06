import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CoseSchema,
  GetCommitOutSchema,
  GetTxStatusOutSchema,
  IdentityTypeSchema,
  LoggingGetCoseEndorsementsOutSchema,
  LoggingGetCoseSignatureOutSchema,
  LoggingGetHistoricalRangeOutSchema,
  LoggingGetReceiptOutSchema,
  LoggingGetOutSchema,
  LoggingPutOutSchema,
  LoggingRecordInSchema,
  TransactionIdSchema,
  BooleanSchema,
  JsonSchema,
  StringSchema,
  Uint64Schema,
  DefaultResponse,
} from '../components'

export const appHandler = new Hono()
  .get(
    '/app/api',
    describeRoute({
      operationId: 'GetAppApi',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JsonSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'OpenAPI schema',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/commit',
    describeRoute({
      description: 'Latest transaction ID that has been committed on the service',
      operationId: 'GetAppCommit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GetCommitOutSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Current commit level',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/cose_signatures_config',
    describeRoute({
      operationId: 'GetAppCoseSignaturesConfig',
      responses: {
        '204': { description: 'Default response description' },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/custom_auth',
    describeRoute({
      operationId: 'GetAppCustomAuth',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JsonSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/blocking/private',
    describeRoute({
      operationId: 'GetAppLogBlockingPrivate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/blocking/private',
    describeRoute({
      operationId: 'PostAppLogBlockingPrivate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(LoggingRecordInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/blocking/private/receipt',
    describeRoute({
      operationId: 'PostAppLogBlockingPrivateReceipt',
      responses: {
        '200': { description: 'Default response description' },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/cose_signed_content',
    describeRoute({
      operationId: 'PostAppLogCoseSignedContent',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ member_cose_sign1: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private',
    describeRoute({
      operationId: 'GetAppLogPrivate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/private',
    describeRoute({
      operationId: 'PostAppLogPrivate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(LoggingRecordInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app/log/private',
    describeRoute({
      operationId: 'DeleteAppLogPrivate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/private/admin_only',
    describeRoute({
      operationId: 'PostAppLogPrivateAdminOnly',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LoggingRecordInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app/log/private/all',
    describeRoute({
      operationId: 'DeleteAppLogPrivateAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/private/anonymous',
    describeRoute({
      operationId: 'PostAppLogPrivateAnonymous',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LoggingRecordInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/private/anonymous/v2',
    describeRoute({
      operationId: 'PostAppLogPrivateAnonymousV2',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingPutOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LoggingRecordInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/backup',
    describeRoute({
      operationId: 'GetAppLogPrivateBackup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/committed',
    describeRoute({
      operationId: 'GetAppLogPrivateCommitted',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/count',
    describeRoute({
      operationId: 'GetAppLogPrivateCount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Uint64Schema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical',
    describeRoute({
      operationId: 'GetAppLogPrivateHistorical',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/handle',
    describeRoute({
      operationId: 'GetAppLogPrivateHistoricalHandle',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JsonSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical/sparse',
    describeRoute({
      operationId: 'GetAppLogPrivateHistoricalSparse',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetHistoricalRangeOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/private/historical_receipt',
    describeRoute({
      operationId: 'GetAppLogPrivateHistoricalReceipt',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetReceiptOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/private/install_committed_index',
    describeRoute({
      operationId: 'PostAppLogPrivateInstallCommittedIndex',
      responses: {
        '204': { description: 'Default response description' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/private/optional_commit',
    describeRoute({
      operationId: 'PostAppLogPrivateOptionalCommit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(LoggingRecordInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/private/prefix_cert',
    describeRoute({
      operationId: 'PostAppLogPrivatePrefixCert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LoggingRecordInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/private/raw_text/:id',
    describeRoute({
      operationId: 'PostAppLogPrivateRawTextId',
      responses: {
        '200': { description: 'Default response description' },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/private/uninstall_committed_index',
    describeRoute({
      operationId: 'PostAppLogPrivateUninstallCommittedIndex',
      responses: {
        '204': { description: 'Default response description' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public',
    describeRoute({
      operationId: 'GetAppLogPublic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/public',
    describeRoute({
      operationId: 'PostAppLogPublic',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(LoggingRecordInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app/log/public',
    describeRoute({
      operationId: 'DeleteAppLogPublic',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app/log/public/all',
    describeRoute({
      operationId: 'DeleteAppLogPublicAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BooleanSchema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/backup',
    describeRoute({
      operationId: 'GetAppLogPublicBackup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_endorsements',
    describeRoute({
      operationId: 'GetAppLogPublicCoseEndorsements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetCoseEndorsementsOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identity_type: Schema.optionalKey(IdentityTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_receipt',
    describeRoute({
      operationId: 'GetAppLogPublicCoseReceipt',
      responses: {
        '204': { description: 'Default response description' },
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identity_type: Schema.optionalKey(IdentityTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/cose_signature',
    describeRoute({
      operationId: 'GetAppLogPublicCoseSignature',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetCoseSignatureOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ identity_type: Schema.optionalKey(IdentityTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/count',
    describeRoute({
      operationId: 'GetAppLogPublicCount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Uint64Schema)) },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/historical/range',
    describeRoute({
      operationId: 'GetAppLogPublicHistoricalRange',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetHistoricalRangeOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/historical_receipt',
    describeRoute({
      operationId: 'GetAppLogPublicHistoricalReceipt',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoggingGetReceiptOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/trusted_keys',
    describeRoute({
      operationId: 'GetAppLogPublicTrustedKeys',
      responses: {
        '204': { description: 'Default response description' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/public/verify_cose_receipt',
    describeRoute({
      operationId: 'GetAppLogPublicVerifyCoseReceipt',
      responses: {
        '204': { description: 'Default response description' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/request_query',
    describeRoute({
      operationId: 'GetAppLogRequestQuery',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/log/signed_statement',
    describeRoute({
      operationId: 'PostAppLogSignedStatement',
      responses: {
        '204': { description: 'Default response description' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/log/transparent_statement',
    describeRoute({
      operationId: 'GetAppLogTransparentStatement',
      responses: {
        '204': { description: 'Default response description' },
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app/multi_auth',
    describeRoute({
      operationId: 'PostAppMultiAuth',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringSchema)) } },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      security: [{ jwt: [] }, { user_cose_sign1: [] }, {}],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/receipt',
    describeRoute({
      description: 'A signed statement from the service over a transaction entry in the ledger',
      operationId: 'GetAppReceipt',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JsonSchema)) },
          },
          description: 'Default response description',
        },
        '202': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringSchema)) } },
          description:
            'The transaction is not yet available. The response describes why and the Retry-After header indicates when to retry.',
        },
        default: DefaultResponse,
      },
      summary: 'Receipt for a transaction',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/receipt/cose',
    describeRoute({
      description:
        'A COSE Sign1 envelope containing a signed statement from the service over a transaction entry in the ledger, with a Merkle proof in the unprotected header. See https://datatracker.ietf.org/doc/draft-ietf-scitt-receipts-ccf-profile/ for a complete description. The statement is signed by the CLASSICAL service identity, or by the PQ service identity if identity_type is PQ, in which case only transactions signed by a service with a PQ identity have a receipt.',
      operationId: 'GetAppReceiptCose',
      responses: {
        '200': {
          content: {
            'application/cose': { schema: resolver(Schema.toStandardSchemaV1(CoseSchema)) },
          },
          description: 'Default response description',
        },
        '202': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringSchema)) } },
          description:
            'The transaction is not yet available. The response describes why and the Retry-After header indicates when to retry.',
        },
        default: DefaultResponse,
      },
      summary: 'COSE receipt for a transaction',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: TransactionIdSchema,
          identity_type: Schema.optionalKey(IdentityTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app/tx',
    describeRoute({
      description: 'Possible statuses returned are Unknown, Pending, Committed or Invalid.',
      operationId: 'GetAppTx',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTxStatusOutSchema)),
            },
          },
          description: 'Default response description',
        },
        default: DefaultResponse,
      },
      summary: 'Current status of a transaction',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: TransactionIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
