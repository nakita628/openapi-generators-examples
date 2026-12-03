import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const getglobalnumberinfoHandler = new Hono().get(
  '/getglobalnumberinfo',
  describeRoute({
    description:
      'Get demographic information for a global telephone number, including city and country information, primary languages spoken, and mobile device identification.',
    operationId: 'getglobalnumberinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Code: Type.Optional(Type.String()),
                  Country: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  Language2: Type.Optional(Type.String()),
                  Language3: Type.Optional(Type.String()),
                  Mobile: Type.Optional(Type.String()),
                  PrimaryCity: Type.Optional(Type.String()),
                  PrimaryLanguage: Type.Optional(Type.String()),
                  Region: Type.Optional(Type.String()),
                  Wealth: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Global telephone demographic information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'telephone number not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Get demographic information for a global telephone number',
    tags: ['Global Phone Number Information'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ license: Type.String(), intlnumber: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
