import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChangeListSchema, ChannelSchema, StartPageTokenSchema } from '../components'

const t = initTRPC.create()

export const changesRouter = t.router({
  getChanges: t.procedure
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
        pageToken: 'string',
        'driveId?': 'string',
        'includeCorpusRemovals?': 'boolean',
        'includeItemsFromAllDrives?': 'boolean',
        'includeLabels?': 'string',
        'includePermissionsForView?': 'string',
        'includeRemoved?': 'boolean',
        'includeTeamDriveItems?': 'boolean',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'restrictToMyDrive?': 'boolean',
        'spaces?': 'string',
        'supportsAllDrives?': 'boolean',
        'supportsTeamDrives?': 'boolean',
        'teamDriveId?': 'string',
      }),
    )
    .output(ChangeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChangesStartPageToken: t.procedure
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
        'driveId?': 'string',
        'supportsAllDrives?': 'boolean',
        'supportsTeamDrives?': 'boolean',
        'teamDriveId?': 'string',
      }),
    )
    .output(StartPageTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangesWatch: t.procedure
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
        pageToken: 'string',
        'driveId?': 'string',
        'includeCorpusRemovals?': 'boolean',
        'includeItemsFromAllDrives?': 'boolean',
        'includeLabels?': 'string',
        'includePermissionsForView?': 'string',
        'includeRemoved?': 'boolean',
        'includeTeamDriveItems?': 'boolean',
        'pageSize?': 'number.integer >= 1 & number.integer <= 1000',
        'restrictToMyDrive?': 'boolean',
        'spaces?': 'string',
        'supportsAllDrives?': 'boolean',
        'supportsTeamDrives?': 'boolean',
        'teamDriveId?': 'string',
        'address?': type('string').describe(
          'The address where notifications are delivered for this channel.',
        ),
        'expiration?': type('string').describe(
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
        ),
        'id?': type('string').describe(
          'A UUID or similar unique string that identifies this channel.',
        ),
        'kind?': type('string').describe(
          'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
        ),
        'params?': type({ '[string]': 'string' }).describe(
          'Additional parameters controlling delivery channel behavior. Optional.',
        ),
        'payload?': type('boolean').describe(
          'A Boolean value to indicate whether payload is wanted. Optional.',
        ),
        'resourceId?': type('string').describe(
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
        ),
        'resourceUri?': type('string').describe(
          'A version-specific identifier for the watched resource.',
        ),
        'token?': type('string').describe(
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
        ),
        'type?': type('string').describe(
          'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
