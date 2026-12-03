import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityFeedSchema,
  ActivitySchema,
  CommentFeedSchema,
  PeopleFeedSchema,
} from '../components'

const t = initTRPC.create()

export const activitiesRouter = t.router({
  getActivities: t.procedure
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
        'maxResults?': 'number.integer >= 1 & number.integer <= 20',
        'orderBy?': "'best' | 'recent'",
        'pageToken?': 'string',
      }),
    )
    .output(ActivityFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivitiesActivityId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        activityId: 'string',
      }),
    )
    .output(ActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivitiesActivityIdComments: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        activityId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 500',
        'pageToken?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
      }),
    )
    .output(CommentFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivitiesActivityIdPeopleCollection: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        activityId: 'string',
        collection: "'plusoners' | 'resharers'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'pageToken?': 'string',
      }),
    )
    .output(PeopleFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
