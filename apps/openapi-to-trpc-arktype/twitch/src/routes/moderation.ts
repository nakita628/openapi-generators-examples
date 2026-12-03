import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddBlockedTermResponseSchema,
  AddSuspiciousStatusToChatUserResponseSchema,
  BanUserResponseSchema,
  CheckAutoModStatusResponseSchema,
  GetAutoModSettingsResponseSchema,
  GetBannedUsersResponseSchema,
  GetBlockedTermsResponseSchema,
  GetModeratedChannelsResponseSchema,
  GetModeratorsResponseSchema,
  GetShieldModeStatusResponseSchema,
  GetUnbanRequestsResponseSchema,
  ManageHeldAutoModMessagesBodySchema,
  RemoveSuspiciousStatusFromChatUserResponseSchema,
  ResolveUnbanRequestsResponseSchema,
  UpdateAutoModSettingsResponseSchema,
  UpdateShieldModeStatusResponseSchema,
  WarnChatUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const moderationRouter = t.router({
  postModerationEnforcementsStatus: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        data: type(
          type({
            msg_id: type('string').describe(
              'A caller-defined ID used to correlate this message with the same message in the response.',
            ),
            msg_text: type('string').describe('The message to check.'),
          }),
        )
          .array()
          .describe(
            'The list of messages to check. The list must contain at least one message and may contain up to a maximum of 100 messages.',
          ),
      }),
    )
    .output(CheckAutoModStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationAutomodMessage: t.procedure
    .input(ManageHeldAutoModMessagesBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationAutomodSettings: t.procedure
    .input(type({ broadcaster_id: 'string', moderator_id: 'string' }))
    .output(GetAutoModSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModerationAutomodSettings: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        'aggression?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The Automod level for hostility involving aggression.'),
        'bullying?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The Automod level for hostility involving name calling or insults.',
        ),
        'disability?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The Automod level for discrimination against disability.'),
        'misogyny?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The Automod level for discrimination against women.',
        ),
        'overall_level?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The default AutoMod level for the broadcaster.'),
        'race_ethnicity_or_religion?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The Automod level for racial discrimination.'),
        'sex_based_terms?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The Automod level for sexual content.'),
        'sexuality_sex_or_gender?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The AutoMod level for discrimination based on sexuality, sex, or gender.'),
        'swearing?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The Automod level for profanity.',
        ),
      }),
    )
    .output(UpdateAutoModSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationBanned: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        'user_id?': 'string[]',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(GetBannedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationBans: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        data: type({
          user_id: type('string').describe('The ID of the user to ban or put in a timeout.'),
          'duration?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
          ),
          'reason?': type('string').describe(
            'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
          ),
        }).describe('Identifies the user and type of ban.'),
      }),
    )
    .output(BanUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBans: t.procedure
    .input(type({ broadcaster_id: 'string', moderator_id: 'string', user_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationUnbanRequests: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        status: 'string',
        'user_id?': 'string',
        'after?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(GetUnbanRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModerationUnbanRequests: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        unban_request_id: 'string',
        status: 'string',
        'resolution_text?': 'string',
      }),
    )
    .output(ResolveUnbanRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationBlockedTerms: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetBlockedTermsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationBlockedTerms: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        text: type('string').describe(
          'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
        ),
      }),
    )
    .output(AddBlockedTermResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBlockedTerms: t.procedure
    .input(type({ broadcaster_id: 'string', moderator_id: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationChat: t.procedure
    .input(type({ broadcaster_id: 'string', moderator_id: 'string', 'message_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationChannels: t.procedure
    .input(
      type({
        user_id: 'string',
        'after?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(GetModeratedChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationModerators: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        'user_id?': 'string[]',
        'first?': 'string',
        'after?': 'string',
      }),
    )
    .output(GetModeratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationModerators: t.procedure
    .input(type({ broadcaster_id: 'string', user_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationModerators: t.procedure
    .input(type({ broadcaster_id: 'string', user_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationShieldMode: t.procedure
    .input(type({ broadcaster_id: 'string', moderator_id: 'string' }))
    .output(GetShieldModeStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModerationShieldMode: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        is_active: type('boolean').describe(
          'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
        ),
      }),
    )
    .output(UpdateShieldModeStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationWarnings: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        data: type({
          user_id: type('string').describe('The ID of the twitch user to be warned.'),
          reason: type('string').describe('A custom reason for the warning. **Max 500 chars.**'),
        }).describe('A list that contains information about the warning.'),
      }),
    )
    .output(WarnChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationSuspiciousUsers: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        user_id: type('string').describe('The ID of the user being given the suspicious status.'),
        status: type("'ACTIVE_MONITORING' | 'RESTRICTED'").describe(
          'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
        ),
      }),
    )
    .output(AddSuspiciousStatusToChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationSuspiciousUsers: t.procedure
    .input(type({ broadcaster_id: 'string', moderator_id: 'string', user_id: 'string' }))
    .output(RemoveSuspiciousStatusFromChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
