import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EnvironmentSchema, ServiceSchema } from '../components'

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

export const linesHandler = new Hono()
  .get(
    '/lines',
    describeRoute({
      deprecated: false,
      description: 'Get all environments provided by the current Otoroshi instance',
      operationId: 'allLines',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EnvironmentSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all environments',
      tags: ['environments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lines/:line/services',
    describeRoute({
      deprecated: false,
      description: 'Get all services for an environment provided by the current Otoroshi instance',
      operationId: 'servicesForALine',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ServiceSchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all services for an environment',
      tags: ['environments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ line: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
