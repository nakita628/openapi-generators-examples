import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const apiHandler = new Hono()
  .get(
    '/api/v1/cloud-plugin',
    describeRoute({
      externalDocs: { url: 'https://reference.wolfram.com/language/' },
      operationId: 'getWolframCloudResults',
      responses: {
        '200': {
          content: { 'text/plain': {} },
          description: 'The result of the Wolfram Language evaluation',
        },
        '400': { description: "The request is missing the 'input' parameter" },
        '403': { description: 'Unauthorized' },
        '500': { description: 'Wolfram Cloud was unable to generate a result' },
        '503': {
          description:
            'Service temporarily unavailable. This may be the result of too many requests.',
        },
      },
      summary: 'Evaluate Wolfram Language code',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ input: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/llm-api',
    describeRoute({
      externalDocs: { url: 'https://products.wolframalpha.com/api' },
      operationId: 'getWolframAlphaResults',
      responses: {
        '200': {
          content: { 'text/plain': {} },
          description: 'The result of the Wolfram|Alpha query',
        },
        '400': { description: "The request is missing the 'input' parameter" },
        '403': { description: 'Unauthorized' },
        '500': { description: 'Wolfram|Alpha was unable to generate a result' },
        '501': { description: 'Wolfram|Alpha was unable to generate a result' },
        '503': {
          description:
            'Service temporarily unavailable. This may be the result of too many requests.',
        },
      },
      summary: 'Get Wolfram|Alpha results',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ input: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
