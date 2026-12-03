import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const dumpsHandler = new Hono().post(
  '/dumps',
  describeRoute({
    description: 'Create a dump',
    operationId: 'createADump',
    responses: { '200': { description: '' } },
    summary: 'Create a dump',
    tags: ['Dumps'],
  }),
  (c) => { throw new Error('Not implemented') },
)
