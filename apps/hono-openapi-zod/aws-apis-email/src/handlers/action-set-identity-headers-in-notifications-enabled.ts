import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SetIdentityHeadersInNotificationsEnabledResponseSchema } from '../components'

export const actionSetIdentityHeadersInNotificationsEnabledHandler = new Hono()
  .get(
    '/#Action=SetIdentityHeadersInNotificationsEnabled',
    describeRoute({
      operationId: 'GET_SetIdentityHeadersInNotificationsEnabled',
      description:
        '<p>Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(SetIdentityHeadersInNotificationsEnabledResponseSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Identity: z.string(),
        NotificationType: z.enum(['Bounce', 'Complaint', 'Delivery']),
        Enabled: z.stringbool(),
        Action: z.literal('SetIdentityHeadersInNotificationsEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetIdentityHeadersInNotificationsEnabled',
    describeRoute({
      operationId: 'POST_SetIdentityHeadersInNotificationsEnabled',
      description:
        '<p>Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(SetIdentityHeadersInNotificationsEnabledResponseSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('SetIdentityHeadersInNotificationsEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
