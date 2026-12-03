import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        InstanceTagAttribute: v.optional(
          v.pipe(
            v.partial(
              v.object({
                IncludeAllTagsOfInstance: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether to deregister all tag keys in the current Region. Specify <code>false</code> to deregister all tag keys.',
                    ),
                  ),
                ]),
                InstanceTagKeys: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('Information about the tag keys to deregister.')),
                ]),
              }),
            ),
            v.description(
              'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
            ),
          ),
        ),
        Action: v.literal('DeregisterInstanceEventNotificationAttributes'),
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
      v.object({
        Action: v.literal('DeregisterInstanceEventNotificationAttributes'),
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
