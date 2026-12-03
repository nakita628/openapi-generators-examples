import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StringSchema, ModifyVpcEndpointConnectionNotificationResultSchema } from '../components'

export const actionModifyVpcEndpointConnectionNotificationHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpointConnectionNotification',
    describeRoute({
      operationId: 'GET_ModifyVpcEndpointConnectionNotification',
      description:
        'Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVpcEndpointConnectionNotificationResultSchema) },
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
        ConnectionNotificationId: v.string(),
        ConnectionNotificationArn: v.optional(v.string()),
        ConnectionEvents: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Action: v.literal('ModifyVpcEndpointConnectionNotification'),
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
    '/#Action=ModifyVpcEndpointConnectionNotification',
    describeRoute({
      operationId: 'POST_ModifyVpcEndpointConnectionNotification',
      description:
        'Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVpcEndpointConnectionNotificationResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ModifyVpcEndpointConnectionNotification'),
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
