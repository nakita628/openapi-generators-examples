import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const callPhoneNumberAuthHandler = new Hono().post(
  '/call_phone_number_auth',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { examples: { jsonObject: {} } } },
        description: 'success',
      },
    },
    summary: 'Call phone number auth.',
  }),
  validator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
