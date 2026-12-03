import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('header', v.object({ 'content-type': v.string(), accept: v.string() })),
  validator('json', BulkSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
