import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const cookiesFormNonExplodedHandler = new Hono().get(
  '/cookies#formNonExploded',
  describeRoute({
    operationId: 'cookies_form_nonExploded',
    summary: 'Form (non-exploded)',
    description:
      'Support and handling of cookie parameters with `style: form` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)\n\n> Please note that due to browser security restrictions surrounding cookies, cookies only will be sent if the API server URL is the same as where this guide is being served from.',
    tags: ['Cookie'],
  }),
  validator(
    'cookie',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        primitive: Schema.optionalKey(Schema.String),
        array: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        object: Schema.optionalKey(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
