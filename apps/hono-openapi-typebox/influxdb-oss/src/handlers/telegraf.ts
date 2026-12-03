import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, TelegrafPluginsSchema } from '../components'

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

export const telegrafHandler = new Hono().get(
  '/telegraf/plugins',
  describeRoute({
    operationId: 'GetTelegrafPlugins',
    tags: ['Telegraf Plugins'],
    summary: 'List all Telegraf plugins',
    responses: {
      '200': {
        description: 'A list of Telegraf plugins.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TelegrafPluginsSchema)) },
        },
      },
      default: {
        description: 'Unexpected error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ type: Type.Optional(Type.String()) }))),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
