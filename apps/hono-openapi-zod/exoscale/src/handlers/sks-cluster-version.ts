import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  describeRoute({
    tags: ['cluster'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              z.object({ 'sks-cluster-versions': z.array(z.string()).exactOptional() }),
            ),
          },
        },
      },
    },
    description: '',
    summary: 'List available versions for SKS clusters',
    operationId: 'list-sks-cluster-versions',
  }),
  validator('query', z.object({ 'include-deprecated': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
