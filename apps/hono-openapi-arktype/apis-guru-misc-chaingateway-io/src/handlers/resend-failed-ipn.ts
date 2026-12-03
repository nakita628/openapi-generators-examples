import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResendFailedIPNSchema, ResendFailedIPNRequestSchema } from '../components'

export const resendFailedIpnHandler = new Hono().post(
  '/resendFailedIPN',
  describeRoute({
    deprecated: false,
    description: 'Returns all subscriptions/IPNs created with an account.',
    operationId: 'resendFailedIPN',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { id: 17766, ok: true },
            schema: resolver(ResendFailedIPNSchema),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'resendFailedIPN',
    tags: ['Subscription/IPN Requests'],
  }),
  validator('header', type({ authorization: 'string' })),
  validator('json', ResendFailedIPNRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
