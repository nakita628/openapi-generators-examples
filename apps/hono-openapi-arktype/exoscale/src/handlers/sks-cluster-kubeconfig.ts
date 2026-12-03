import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SksKubeconfigRequestSchema } from '../components'

export const sksClusterKubeconfigHandler = new Hono().post(
  '/sks-cluster-kubeconfig/:id',
  describeRoute({
    tags: ['cluster'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(type({ 'kubeconfig?': 'string' })) } },
      },
    },
    description: 'This operation returns a Kubeconfig file encoded in base64.',
    summary: 'Generate a new Kubeconfig file for a SKS cluster',
    operationId: 'generate-sks-cluster-kubeconfig',
  }),
  validator('param', type({ id: 'string.uuid' })),
  validator('json', SksKubeconfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
