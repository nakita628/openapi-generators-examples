import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SksKubeconfigRequestSchema } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({ kubeconfig: Schema.optionalKey(Schema.String) }),
              ),
            ),
          },
        },
      },
    },
    description: 'This operation returns a Kubeconfig file encoded in base64.',
    summary: 'Generate a new Kubeconfig file for a SKS cluster',
    operationId: 'generate-sks-cluster-kubeconfig',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  ),
  validator('json', Schema.toStandardSchemaV1(SksKubeconfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
