import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AcceptanceRequestedSchema } from '../components'

export const acceptanceRequestedHandler = new Hono().post(
  '/acceptance-requested',
  describeRoute({
    description:
      'This webhook will be invoked whenever acceptance has been requested for the order.',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Acceptance requested',
    tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
  }),
  validator('json', Schema.toStandardSchemaV1(AcceptanceRequestedSchema)),
  (c) => { throw new Error('Not implemented') },
)
