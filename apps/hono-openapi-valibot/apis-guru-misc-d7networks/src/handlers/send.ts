import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SendSMSRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  describeRoute({
    deprecated: false,
    description: 'Send SMS  to recipients using D7 SMS Gateway',
    operationId: 'SendPost',
    responses: {
      '200': { description: '', headers: {} },
      '500': {
        content: { 'application/json': { schema: {} } },
        description: 'Internal Server Error',
      },
    },
    summary: 'SendSMS',
  }),
  validator('header', v.object({ 'content-type': v.string(), accept: v.string() })),
  validator('json', SendSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
