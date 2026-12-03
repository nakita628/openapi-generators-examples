import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const sksClusterVersionHandler = new Hono().get(
  '/sks-cluster-version',
  describeRoute({
    tags: ['cluster'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ 'sks-cluster-versions': v.array(v.string()) }))),
          },
        },
      },
    },
    description: '',
    summary: 'List available versions for SKS clusters',
    operationId: 'list-sks-cluster-versions',
  }),
  validator('query', v.partial(v.object({ 'include-deprecated': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
