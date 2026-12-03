import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetAdScheduleResponseSchema,
  GetChannelEditorsResponseSchema,
  GetChannelFollowersResponseSchema,
  GetChannelInformationResponseSchema,
  GetFollowedChannelsResponseSchema,
  GetVIPsResponseSchema,
  SnoozeNextAdResponseSchema,
  StartCommercialBodySchema,
  StartCommercialResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  postChannelsCommercial: t.procedure
    .input(StartCommercialBodySchema)
    .output(StartCommercialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsAds: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(GetAdScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsAdsScheduleSnooze: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(SnoozeNextAdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannels: t.procedure
    .input(type({ broadcaster_id: 'string[]' }))
    .output(GetChannelInformationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannels: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        'game_id?': type('string').describe(
          'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
        ),
        'broadcaster_language?': type('string').describe(
          'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
        ),
        'title?': type('string').describe(
          'The title of the user’s stream. You may not set this field to an empty string.',
        ),
        'delay?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
        ),
        'tags?': type('string[]').describe(
          'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
        ),
        'content_classification_labels?': type(
          type({
            id: type(
              "'DebatedSocialIssuesAndPolitics' | 'DrugsIntoxication' | 'SexualThemes' | 'ViolentGraphic' | 'Gambling' | 'ProfanityVulgarity'",
            ).describe(
              'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
            ),
            is_enabled: type('boolean').describe(
              'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
            ),
          }),
        )
          .array()
          .describe(
            'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
          ),
        'is_branded_content?': type('boolean').describe(
          'Boolean flag indicating if the channel has branded content.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsEditors: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(GetChannelEditorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFollowed: t.procedure
    .input(
      type({
        user_id: 'string',
        'broadcaster_id?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetFollowedChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFollowers: t.procedure
    .input(
      type({
        'user_id?': 'string',
        broadcaster_id: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetChannelFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsVips: t.procedure
    .input(
      type({
        'user_id?': 'string[]',
        broadcaster_id: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetVIPsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsVips: t.procedure
    .input(type({ user_id: 'string', broadcaster_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsVips: t.procedure
    .input(type({ user_id: 'string', broadcaster_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
