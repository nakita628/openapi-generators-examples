import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('MTurkRequesterServiceV20170117.SendTestEventNotification'),
      }),
    ),
    validator('json', SendTestEventNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
