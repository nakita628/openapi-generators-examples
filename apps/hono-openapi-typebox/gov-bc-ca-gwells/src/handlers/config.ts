import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    description: 'serves general configuration',
    operationId: 'config_list',
    responses: { '200': { description: '' } },
    tags: ['config'],
  }),
  (c) => { throw new Error('Not implemented') },
)
