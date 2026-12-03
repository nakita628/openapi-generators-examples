import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApplyYaraRuleSchema, ErrorSchema } from '../components'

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
              toStandardSchemaV1(Type.Object({ result: Type.Optional(ApplyYaraRuleSchema) })),
            ),
          },
        },
        description: 'Yara rules',
      },
      '400': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'request error',
      },
      '500': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'server error',
      },
    },
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        file: Type.String({ description: 'file' }),
        is_unpacking_required: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')]),
        ),
        rules: Type.Array(Type.String({ description: 'Rule as BASE-64 encoded string' }), {
          minItems: 1,
          maxItems: 10,
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
