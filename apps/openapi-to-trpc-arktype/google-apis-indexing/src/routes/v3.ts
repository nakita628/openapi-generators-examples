import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PublishUrlNotificationResponseSchema, UrlNotificationMetadataSchema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3UrlNotificationsMetadata: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'url?': 'string',
      }),
    )
    .output(UrlNotificationMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3UrlNotificationsPublish: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'notifyTime?': type('string').describe(
          'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
        ),
        'type?': type(
          "'URL_NOTIFICATION_TYPE_UNSPECIFIED' | 'URL_UPDATED' | 'URL_DELETED'",
        ).describe('The URL life cycle event that Google is being notified about.'),
        'url?': type('string').describe(
          'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
        ),
      }),
    )
    .output(PublishUrlNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
