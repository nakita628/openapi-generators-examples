import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PublishUrlNotificationResponseSchema,
  UrlNotificationSchema,
  UrlNotificationMetadataSchema,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/urlNotifications/metadata',
    describeRoute({
      description:
        'Gets metadata about a Web Document. This method can _only_ be used to query URLs that were previously seen in successful Indexing API notifications. Includes the latest `UrlNotification` received via this API.',
      operationId: 'indexing.urlNotifications.getMetadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UrlNotificationMetadataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/indexing'],
        },
      ],
      tags: ['urlNotifications'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          url: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/urlNotifications:publish',
    describeRoute({
      description: 'Notifies that a URL has been updated or deleted.',
      operationId: 'indexing.urlNotifications.publish',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PublishUrlNotificationResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/indexing'],
        },
      ],
      tags: ['urlNotifications'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UrlNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
