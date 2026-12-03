import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GenericErrorResponseResponse, MessagingHostedNumberResponseResponse } from '../components'

export const messagingHostedNumbersHandler = new Hono().delete(
  '/messaging_hosted_numbers/:id',
  describeRoute({
    operationId: 'deleteMessagingHostedNumber',
    responses: {
      '200': MessagingHostedNumberResponseResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'Delete a messaging hosted number',
    tags: ['Messaging Hosted Number'],
  }),
  validator('param', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
