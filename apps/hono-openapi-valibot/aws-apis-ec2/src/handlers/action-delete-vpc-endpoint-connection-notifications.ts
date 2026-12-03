import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeleteVpcEndpointConnectionNotificationsResultSchema,
  ConnectionNotificationIdSchema,
} from '../components'

export const actionDeleteVpcEndpointConnectionNotificationsHandler = new Hono()
  .get(
    '/#Action=DeleteVpcEndpointConnectionNotifications',
    describeRoute({
      operationId: 'GET_DeleteVpcEndpointConnectionNotifications',
      description: 'Deletes the specified VPC endpoint connection notifications.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteVpcEndpointConnectionNotificationsResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ConnectionNotificationId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ConnectionNotificationIdSchema, v.any()])),
        ),
        Action: v.literal('DeleteVpcEndpointConnectionNotifications'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteVpcEndpointConnectionNotifications',
    describeRoute({
      operationId: 'POST_DeleteVpcEndpointConnectionNotifications',
      description: 'Deletes the specified VPC endpoint connection notifications.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteVpcEndpointConnectionNotificationsResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DeleteVpcEndpointConnectionNotifications'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
