import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BulkSMSRequestSchema } from '../components'

export const sendbatchHandler = new Hono().post(
  '/sendbatch',
  describeRoute({
    deprecated: false,
    description: 'Send Bulk SMS  to multiple recipients using D7 SMS Gateway',
    operationId: 'SendbatchPost',
    responses: { '200': { description: '', headers: {} } },
    summary: 'Bulk SMS',
  }),
  validator('header', type({ 'content-type': 'string', accept: 'string' })),
  validator('json', BulkSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
