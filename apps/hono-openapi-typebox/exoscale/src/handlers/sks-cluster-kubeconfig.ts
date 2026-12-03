import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SksKubeconfigRequestSchema } from '../components'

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

export const sksClusterKubeconfigHandler = new Hono().post(
  '/sks-cluster-kubeconfig/:id',
  describeRoute({
    tags: ['cluster'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ kubeconfig: Type.Optional(Type.String()) })),
            ),
          },
        },
      },
    },
    description: 'This operation returns a Kubeconfig file encoded in base64.',
    summary: 'Generate a new Kubeconfig file for a SKS cluster',
    operationId: 'generate-sks-cluster-kubeconfig',
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
  validator('json', toStandardSchemaV1(SksKubeconfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
