import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  UpdateNotificationSettingsResponseSchema,
  UpdateNotificationSettingsRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings',
    describeRoute({
      operationId: 'UpdateNotificationSettings',
      description:
        " The <code>UpdateNotificationSettings</code> operation creates, updates, disables or re-enables notifications for a HIT type. If you call the UpdateNotificationSettings operation for a HIT type that already has a notification specification, the operation replaces the old specification with a new one. You can call the UpdateNotificationSettings operation to enable or disable notifications for the HIT type, without having to modify the notification specification itself by providing updates to the Active status without specifying a new notification specification. To change the Active status of a HIT type's notifications, the HIT type must already have a notification specification, or one must be provided in the same call to <code>UpdateNotificationSettings</code>. ",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateNotificationSettingsResponseSchema) },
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
        'x-amz-target': "'MTurkRequesterServiceV20170117.UpdateNotificationSettings'",
      }),
    ),
    validator('json', UpdateNotificationSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
