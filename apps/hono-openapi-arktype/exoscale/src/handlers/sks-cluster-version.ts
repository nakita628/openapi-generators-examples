import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  describeRoute({
    tags: ['cluster'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(type({ 'sks-cluster-versions?': 'string[]' })) },
        },
      },
    },
    description: '',
    summary: 'List available versions for SKS clusters',
    operationId: 'list-sks-cluster-versions',
  }),
  validator('query', type({ 'include-deprecated?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
