import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EnumExternalEndpointTypesSchema } from '../components'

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

export const dbaasExternalEndpointTypesHandler = new Hono().get(
  '/dbaas-external-endpoint-types',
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
                  'endpoint-types': Type.Optional(
                    Type.Array(
                      Type.Object({
                        type: Type.Optional(EnumExternalEndpointTypesSchema),
                        'service-types': Type.Optional(Type.Array(Type.String())),
                        title: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description:
      '[BETA] List available external endpoint types and their schemas for DBaaS external integrations',
    summary: '',
    operationId: 'list-dbaas-external-endpoint-types',
  }),
  (c) => { throw new Error('Not implemented') },
)
