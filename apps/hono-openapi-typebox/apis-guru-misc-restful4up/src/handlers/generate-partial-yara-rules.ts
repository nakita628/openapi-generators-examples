import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, YaraSchema } from '../components'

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
            schema: resolver(toStandardSchemaV1(Type.Object({ rule: Type.Optional(YaraSchema) }))),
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
        minimum_string_length: Type.Optional(Type.String()),
        strings_to_ignore: Type.Optional(
          Type.Array(Type.String(), { minItems: 0, maxItems: 1000 }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
