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

export const dbaasCaCertificateHandler = new Hono().get(
  '/dbaas-ca-certificate',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ certificate: Type.Optional(Type.String()) })),
            ),
          },
        },
      },
    },
    description:
      'Returns a CA Certificate required to reach a DBaaS service through a TLS-protected connection.',
    summary: 'Get DBaaS CA Certificate',
    operationId: 'get-dbaas-ca-certificate',
  }),
  (c) => { throw new Error('Not implemented') },
)
