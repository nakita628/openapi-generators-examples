import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema, GetAllIntegrationsResponseSchema } from '../components'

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

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    describeRoute({
      operationId: 'getAllIntegrations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAllIntegrationsResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
      },
      summary: 'Get all integrations for the user',
      tags: ['integrations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:integration',
    describeRoute({
      operationId: 'deleteIntegration',
      responses: {
        '204': { description: 'Successful delete operation' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Key not found',
        },
      },
      summary: 'Delete an integration',
      tags: ['integrations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ integration: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
