import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  SendTestEventNotificationResponseSchema,
  SendTestEventNotificationRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
    describeRoute({
      operationId: 'SendTestEventNotification',
      description:
        ' The <code>SendTestEventNotification</code> operation causes Amazon Mechanical Turk to send a notification message as if a HIT event occurred, according to the provided notification specification. This allows you to test notifications without setting up notifications for a real HIT type and trying to trigger them using the website. When you call this operation, the service attempts to send the test notification immediately. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SendTestEventNotificationResponseSchema) },
          },
        },
        '480': {
          description: 'ServiceFault',
          content: { 'application/json': { schema: resolver(ServiceFaultSchema) } },
        },
        '481': {
          description: 'RequestError',
          content: { 'application/json': { schema: resolver(RequestErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.SendTestEventNotification'",
      }),
    ),
    validator('json', SendTestEventNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
