import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SksKubeconfigRequestSchema } from '../components'

export const sksClusterKubeconfigHandler = new Hono().post(
  '/sks-cluster-kubeconfig/:id',
  describeRoute({
    tags: ['cluster'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(v.partial(v.object({ kubeconfig: v.string() }))) },
        },
      },
    },
    description: 'This operation returns a Kubeconfig file encoded in base64.',
    summary: 'Generate a new Kubeconfig file for a SKS cluster',
    operationId: 'generate-sks-cluster-kubeconfig',
  }),
  validator(
    'param',
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  validator('json', SksKubeconfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
