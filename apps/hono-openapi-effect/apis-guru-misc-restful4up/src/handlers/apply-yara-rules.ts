import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ApplyYaraRuleSchema, ErrorSchema } from '../components'

export const applyYaraRulesHandler = new Hono().post(
  '/apply-yara-rules',
  describeRoute({
    description: 'apply given YARA rules to the given executable. (upto 10 rules)',
    operationId: 'applyYaraRules',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ result: Schema.optionalKey(ApplyYaraRuleSchema) }),
              ),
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
        rules: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.annotate({ description: 'Rule as BASE-64 encoded string' }),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
