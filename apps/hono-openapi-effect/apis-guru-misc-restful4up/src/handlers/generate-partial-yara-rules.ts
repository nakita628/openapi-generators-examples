import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, YaraSchema } from '../components'

export const generatePartialYaraRulesHandler = new Hono().post(
  '/generate-partial-yara-rules',
  describeRoute({
    description:
      'generate partial YARA rules for give executable. (Rule without the condition section)',
    operationId: 'generatePartialYaraRule',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Struct({ rule: Schema.optionalKey(YaraSchema) })),
            ),
          },
        },
        description: 'Yara rules',
      },
      '400': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
        description: 'request error',
      },
      '500': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
        description: 'server error',
      },
    },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.instanceOf(File).annotate({ description: 'file' }),
        is_unpacking_required: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        minimum_string_length: Schema.optionalKey(Schema.String),
        strings_to_ignore: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String).check(Schema.isMinLength(0), Schema.isMaxLength(1000)),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
