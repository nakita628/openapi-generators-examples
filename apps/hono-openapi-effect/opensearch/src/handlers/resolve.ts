import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CommonExpandWildcardSchema,
  CommonNameSchema,
  IndicesResolveIndex200Response,
} from '../components'

export const resolveHandler = new Hono().get(
  '/_resolve/index/:name',
  describeRoute({
    operationId: 'indices.resolve_index.0',
    description: 'Returns information about any matching indexes, aliases, and data streams.',
    externalDocs: { url: 'https://opensearch.org/docs/latest' },
    responses: { '200': IndicesResolveIndex200Response },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.Union([
          CommonNameSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(CommonNameSchema)),
          ),
        ]).annotate({
          description:
            'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
        }),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        expand_wildcards: Schema.optionalKey(
          Schema.Union([
            CommonExpandWildcardSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CommonExpandWildcardSchema)),
            ),
          ]).annotate({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          }),
        ),
        pretty: Schema.String.check(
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
        human: Schema.String.check(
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
        error_trace: Schema.String.check(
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
        source: Schema.optionalKey(Schema.String),
        filter_path: Schema.optionalKey(
          Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
