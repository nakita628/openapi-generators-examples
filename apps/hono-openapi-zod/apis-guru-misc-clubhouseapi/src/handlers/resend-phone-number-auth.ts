import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
  validator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
