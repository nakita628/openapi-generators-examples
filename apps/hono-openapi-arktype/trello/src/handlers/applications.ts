import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const applicationsHandler = new Hono().get(
  '/applications/:key/compliance',
  describeRoute({
    tags: [],
    summary: "Get Application's compliance data",
    description: '',
    operationId: 'applications-key-compliance',
    deprecated: false,
    responses: { '200': { description: 'Success' } },
  }),
  validator('param', type({ key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
