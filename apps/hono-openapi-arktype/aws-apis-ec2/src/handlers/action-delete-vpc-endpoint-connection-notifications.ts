import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        ConnectionNotificationId: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConnectionNotificationIdSchema).and('unknown')).array(),
        ),
        Action: "'DeleteVpcEndpointConnectionNotifications'",
        Version: "'2016-11-15'",
      }),
    ),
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
      type({ Action: "'DeleteVpcEndpointConnectionNotifications'", Version: "'2016-11-15'" }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
