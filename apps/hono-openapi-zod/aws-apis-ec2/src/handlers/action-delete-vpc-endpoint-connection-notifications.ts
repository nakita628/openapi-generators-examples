import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        DryRun: z.stringbool().exactOptional(),
        ConnectionNotificationId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ConnectionNotificationIdSchema, z.any())),
        ),
        Action: z.literal('DeleteVpcEndpointConnectionNotifications'),
        Version: z.literal('2016-11-15'),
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
      z.object({
        Action: z.literal('DeleteVpcEndpointConnectionNotifications'),
        Version: z.literal('2016-11-15'),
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
