import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const resendPhoneNumberAuthHandler = new Hono().post(
  '/resend_phone_number_auth',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { examples: { jsonObject: {} } } },
        description: 'success',
      },
    },
    summary: 'Resend phone number auth.',
  }),
  validator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
