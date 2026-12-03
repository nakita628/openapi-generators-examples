import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postCallPhoneNumberAuthHandler = defineHandler({ json: z.object({}) })

export const getCheckForUpdateHandler = defineHandler({
  query: z.object({
    is_testflight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postCheckWaitlistStatusHandler = defineHandler({})

export const postCompletePhoneNumberAuthHandler = defineHandler({ json: z.object({}) })

export const postCreateChannelHandler = defineHandler({ json: z.object({}) })

export const postFollowHandler = defineHandler({ json: z.object({}) })

export const getGetActionableNotificationsHandler = defineHandler({})

export const getGetAllTopicsHandler = defineHandler({})

export const getGetChannelsHandler = defineHandler({})

export const postGetClubHandler = defineHandler({ json: z.object({}) })

export const postGetClubsForTopicHandler = defineHandler({ json: z.object({}) })

export const postGetCreateChannelTargetsHandler = defineHandler({ json: z.object({}) })

export const getGetEventsHandler = defineHandler({
  query: z.object({
    is_filtered: z.stringbool().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postGetFollowingHandler = defineHandler({ json: z.object({}) })

export const getGetNotificationsHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postGetOnlineFriendsHandler = defineHandler({ json: z.object({}) })

export const postGetProfileHandler = defineHandler({ json: z.object({}) })

export const postGetReleaseNotesHandler = defineHandler({})

export const getGetSettingsHandler = defineHandler({})

export const postGetSuggestedClubInvitesHandler = defineHandler({ json: z.object({}) })

export const getGetSuggestedFollowsAllHandler = defineHandler({
  query: z.object({
    in_onboarding: z.stringbool().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postGetSuggestedFollowsFriendsOnlyHandler = defineHandler({ json: z.object({}) })

export const postGetSuggestedFollowsSimilarHandler = defineHandler({ json: z.object({}) })

export const postGetSuggestedInvitesHandler = defineHandler({ json: z.object({}) })

export const postGetSuggestedSpeakersHandler = defineHandler({ json: z.object({}) })

export const postGetTopicHandler = defineHandler({ json: z.object({}) })

export const getGetUsersForTopicHandler = defineHandler({
  query: z.object({
    topic_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getGetWelcomeChannelHandler = defineHandler({})

export const postInviteFromWaitlistHandler = defineHandler({ json: z.object({}) })

export const postInviteToAppHandler = defineHandler({ json: z.object({}) })

export const postJoinChannelHandler = defineHandler({ json: z.object({}) })

export const postLeaveChannelHandler = defineHandler({ json: z.object({}) })

export const postMeHandler = defineHandler({ json: z.object({}) })

export const postRecordActionTrailsHandler = defineHandler({ json: z.object({}) })

export const postRefreshTokenHandler = defineHandler({ json: z.object({}) })

export const postResendPhoneNumberAuthHandler = defineHandler({ json: z.object({}) })

export const postSearchClubsHandler = defineHandler({ json: z.object({}) })

export const postSearchUsersHandler = defineHandler({ json: z.object({}) })

export const postStartPhoneNumberAuthHandler = defineHandler({ json: z.object({}) })

export const postUpdateNotificationsHandler = defineHandler({ json: z.object({}) })

export const postUpdateUsernameHandler = defineHandler({ json: z.object({}) })
