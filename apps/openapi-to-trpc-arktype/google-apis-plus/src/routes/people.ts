import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActivityFeedSchema, PeopleFeedSchema, PersonSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        query: 'string',
        'language?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'pageToken?': 'string',
      }),
    )
    .output(PeopleFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleUserId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        userId: 'string',
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleUserIdActivitiesCollection: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        userId: 'string',
        collection: "'public'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'pageToken?': 'string',
      }),
    )
    .output(ActivityFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleUserIdPeopleCollection: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        userId: 'string',
        collection: "'connected' | 'visible'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'orderBy?': "'alphabetical' | 'best'",
        'pageToken?': 'string',
      }),
    )
    .output(PeopleFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
