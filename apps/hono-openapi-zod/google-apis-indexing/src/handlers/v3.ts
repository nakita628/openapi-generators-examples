import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UrlNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
