import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  describeRoute({
    tags: ['nodepool-template'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(type({ 'active-template?': 'string.uuid' })) },
        },
      },
    },
    description: 'Get the active template for a given kube version and variant (standard | nvidia)',
    summary: '',
    operationId: 'get-active-nodepool-template',
  }),
  validator('param', type({ 'kube-version': 'string', variant: "'standard' | 'nvidia'" })),
  (c) => { throw new Error('Not implemented') },
)
