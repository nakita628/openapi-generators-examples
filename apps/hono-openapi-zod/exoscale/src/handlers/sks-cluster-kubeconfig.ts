import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.object({ kubeconfig: z.string().exactOptional() })),
          },
        },
      },
    },
    description: 'This operation returns a Kubeconfig file encoded in base64.',
    summary: 'Generate a new Kubeconfig file for a SKS cluster',
    operationId: 'generate-sks-cluster-kubeconfig',
  }),
  validator('param', z.object({ id: z.uuid() })),
  validator('json', SksKubeconfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
