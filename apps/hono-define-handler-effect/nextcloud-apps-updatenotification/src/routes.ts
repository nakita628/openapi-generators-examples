import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AppSchema = Schema.Struct({ appId: Schema.String, appName: Schema.String })

export type App = Schema.Schema.Type<typeof AppSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
})

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
        newVersion: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocs-apirequest': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        ocs: Schema.Struct({
          meta: OCSMetaSchema,
          data: Schema.Struct({
            missing: Schema.Array(AppSchema),
            available: Schema.Array(AppSchema),
          }),
        }),
      }),
    ),
  },
)

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefaultType(Effect.succeed('v1'))),
      appId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.NullOr(Schema.String).pipe(
        Schema.withDecodingDefaultType(Effect.succeed(null)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({
          appName: Schema.String,
          content: Schema.String,
          version: Schema.String,
        }),
      }),
    }),
  ),
})
