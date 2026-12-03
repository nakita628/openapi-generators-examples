import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postCallPhoneNumberAuthHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const getCheckForUpdateHandler = defineHandler({
  query: {
    '~standard': type({
      'is_testflight?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postCheckWaitlistStatusHandler = defineHandler({})

export const postCompletePhoneNumberAuthHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postCreateChannelHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postFollowHandler = defineHandler({ json: { '~standard': type({})['~standard'] } })

export const getGetActionableNotificationsHandler = defineHandler({})

export const getGetAllTopicsHandler = defineHandler({})

export const getGetChannelsHandler = defineHandler({})

export const postGetClubHandler = defineHandler({ json: { '~standard': type({})['~standard'] } })

export const postGetClubsForTopicHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postGetCreateChannelTargetsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const getGetEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'is_filtered?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postGetFollowingHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const getGetNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postGetOnlineFriendsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postGetProfileHandler = defineHandler({ json: { '~standard': type({})['~standard'] } })

export const postGetReleaseNotesHandler = defineHandler({})

export const getGetSettingsHandler = defineHandler({})

export const postGetSuggestedClubInvitesHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const getGetSuggestedFollowsAllHandler = defineHandler({
  query: {
    '~standard': type({
      'in_onboarding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postGetSuggestedFollowsFriendsOnlyHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postGetSuggestedFollowsSimilarHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postGetSuggestedInvitesHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postGetSuggestedSpeakersHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postGetTopicHandler = defineHandler({ json: { '~standard': type({})['~standard'] } })

export const getGetUsersForTopicHandler = defineHandler({
  query: {
    '~standard': type({
      'topic_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getGetWelcomeChannelHandler = defineHandler({})

export const postInviteFromWaitlistHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postInviteToAppHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postJoinChannelHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postLeaveChannelHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postMeHandler = defineHandler({ json: { '~standard': type({})['~standard'] } })

export const postRecordActionTrailsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postRefreshTokenHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postResendPhoneNumberAuthHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postSearchClubsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postSearchUsersHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postStartPhoneNumberAuthHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postUpdateNotificationsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})

export const postUpdateUsernameHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
})
