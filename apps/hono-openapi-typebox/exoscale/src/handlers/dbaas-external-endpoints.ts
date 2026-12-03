import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DbaasExternalEndpointSchema } from '../components'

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

export const dbaasExternalEndpointsHandler = new Hono().get(
  '/dbaas-external-endpoints',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  'dbaas-endpoints': Type.Optional(Type.Array(DbaasExternalEndpointSchema)),
                }),
              ),
            ),
          },
        },
      },
    },
    description: '[BETA] List available external endpoints for integrations',
    summary: '',
    operationId: 'list-dbaas-external-endpoints',
  }),
  (c) => { throw new Error('Not implemented') },
)
