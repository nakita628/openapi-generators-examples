import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('header', type({ 'content-type': 'string', accept: 'string' })),
  validator('json', SendSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
