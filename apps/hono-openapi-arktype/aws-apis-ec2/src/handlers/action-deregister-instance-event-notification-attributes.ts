import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  DeregisterInstanceEventNotificationAttributesResultSchema,
} from '../components'

export const actionDeregisterInstanceEventNotificationAttributesHandler = new Hono()
  .get(
    '/#Action=DeregisterInstanceEventNotificationAttributes',
    describeRoute({
      operationId: 'GET_DeregisterInstanceEventNotificationAttributes',
      description:
        'Deregisters tag keys to prevent tags that have the specified tag keys from being included in scheduled event notifications for resources in the Region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeregisterInstanceEventNotificationAttributesResultSchema),
            },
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
        'InstanceTagAttribute?': type({
          'IncludeAllTagsOfInstance?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Indicates whether to deregister all tag keys in the current Region. Specify <code>false</code> to deregister all tag keys.',
            ),
          ),
          'InstanceTagKeys?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(StringSchema).and('unknown')).array(),
            ),
          ).and(type('unknown').describe('Information about the tag keys to deregister.')),
        }).describe(
          'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
        ),
        Action: "'DeregisterInstanceEventNotificationAttributes'",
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
    '/#Action=DeregisterInstanceEventNotificationAttributes',
    describeRoute({
      operationId: 'POST_DeregisterInstanceEventNotificationAttributes',
      description:
        'Deregisters tag keys to prevent tags that have the specified tag keys from being included in scheduled event notifications for resources in the Region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeregisterInstanceEventNotificationAttributesResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeregisterInstanceEventNotificationAttributes'", Version: "'2016-11-15'" }),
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
