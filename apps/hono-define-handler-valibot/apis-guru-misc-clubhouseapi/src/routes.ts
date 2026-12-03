import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postCallPhoneNumberAuthHandler = defineHandler({ json: v.object({}) })

export const getCheckForUpdateHandler = defineHandler({
  query: v.partial(
    v.object({
      is_testflight: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postCheckWaitlistStatusHandler = defineHandler({})

export const postCompletePhoneNumberAuthHandler = defineHandler({ json: v.object({}) })

export const postCreateChannelHandler = defineHandler({ json: v.object({}) })

export const postFollowHandler = defineHandler({ json: v.object({}) })

export const getGetActionableNotificationsHandler = defineHandler({})

export const getGetAllTopicsHandler = defineHandler({})

export const getGetChannelsHandler = defineHandler({})

export const postGetClubHandler = defineHandler({ json: v.object({}) })

export const postGetClubsForTopicHandler = defineHandler({ json: v.object({}) })

export const postGetCreateChannelTargetsHandler = defineHandler({ json: v.object({}) })

export const getGetEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      is_filtered: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postGetFollowingHandler = defineHandler({ json: v.object({}) })

export const getGetNotificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postGetOnlineFriendsHandler = defineHandler({ json: v.object({}) })

export const postGetProfileHandler = defineHandler({ json: v.object({}) })

export const postGetReleaseNotesHandler = defineHandler({})

export const getGetSettingsHandler = defineHandler({})

export const postGetSuggestedClubInvitesHandler = defineHandler({ json: v.object({}) })

export const getGetSuggestedFollowsAllHandler = defineHandler({
  query: v.partial(
    v.object({
      in_onboarding: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postGetSuggestedFollowsFriendsOnlyHandler = defineHandler({ json: v.object({}) })

export const postGetSuggestedFollowsSimilarHandler = defineHandler({ json: v.object({}) })

export const postGetSuggestedInvitesHandler = defineHandler({ json: v.object({}) })

export const postGetSuggestedSpeakersHandler = defineHandler({ json: v.object({}) })

export const postGetTopicHandler = defineHandler({ json: v.object({}) })

export const getGetUsersForTopicHandler = defineHandler({
  query: v.partial(
    v.object({
      topic_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getGetWelcomeChannelHandler = defineHandler({})

export const postInviteFromWaitlistHandler = defineHandler({ json: v.object({}) })

export const postInviteToAppHandler = defineHandler({ json: v.object({}) })

export const postJoinChannelHandler = defineHandler({ json: v.object({}) })

export const postLeaveChannelHandler = defineHandler({ json: v.object({}) })

export const postMeHandler = defineHandler({ json: v.object({}) })

export const postRecordActionTrailsHandler = defineHandler({ json: v.object({}) })

export const postRefreshTokenHandler = defineHandler({ json: v.object({}) })

export const postResendPhoneNumberAuthHandler = defineHandler({ json: v.object({}) })

export const postSearchClubsHandler = defineHandler({ json: v.object({}) })

export const postSearchUsersHandler = defineHandler({ json: v.object({}) })

export const postStartPhoneNumberAuthHandler = defineHandler({ json: v.object({}) })

export const postUpdateNotificationsHandler = defineHandler({ json: v.object({}) })

export const postUpdateUsernameHandler = defineHandler({ json: v.object({}) })
