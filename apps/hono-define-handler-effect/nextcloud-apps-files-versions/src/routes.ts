import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  files: Schema.Struct({
    versioning: Schema.Boolean,
    version_labeling: Schema.Boolean,
    version_deletion: Schema.Boolean,
  }),
})

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsFilesVersionsPreviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      x: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(44n))),
      y: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(44n))),
      version: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      mimeFallback: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})
