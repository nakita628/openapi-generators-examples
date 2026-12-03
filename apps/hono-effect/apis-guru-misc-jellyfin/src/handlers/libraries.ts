import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const librariesHandler = new Hono().get(
  '/Libraries/AvailableOptions',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        libraryContentType: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Library content type.' }),
        ),
        isNewLibrary: Schema.optionalKey(
          Schema.String.check(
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
            .annotate({ description: 'Whether this is a new library.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
