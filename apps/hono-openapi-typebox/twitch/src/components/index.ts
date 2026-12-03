import { Type, type Static } from 'typebox'

export const StartCommercialBodySchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description:
        'The ID of the partner or affiliate broadcaster that wants to run the commercial. This ID must match the user ID found in the OAuth token.',
    }),
    length: Type.Integer({
      description:
        'The length of the commercial to run, in seconds. Twitch tries to serve a commercial that’s the requested length, but it may be shorter or longer. The maximum length you should request is 180 seconds.',
    }),
  },
  { ref: 'StartCommercialBody' },
)

export type StartCommercialBody = Static<typeof StartCommercialBodySchema>

export const StartCommercialResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        length: Type.Integer({
          description:
            'The length of the commercial you requested. If you request a commercial that’s longer than 180 seconds, the API uses 180 seconds.',
        }),
        message: Type.String({
          description: 'A message that indicates whether Twitch was able to serve an ad.',
        }),
        retry_after: Type.Integer({
          description: 'The number of seconds you must wait before running another commercial.',
        }),
      }),
      {
        description:
          'An array that contains a single object with the status of your start commercial request.',
      },
    ),
  },
  { ref: 'StartCommercialResponse' },
)

export type StartCommercialResponse = Static<typeof StartCommercialResponseSchema>

export const GetAdScheduleResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        snooze_count: Type.Integer({
          description: 'The number of snoozes available for the broadcaster.',
        }),
        snooze_refresh_at: Type.Integer({
          description:
            'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
        }),
        next_ad_at: Type.Integer({
          description:
            'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
        }),
        duration: Type.Integer({
          description: 'The length in seconds of the scheduled upcoming ad break.',
        }),
        last_ad_at: Type.Integer({
          description:
            'The UTC timestamp of the broadcaster’s last ad-break, in RFC3339 format. Empty if the channel has not run an ad or is not live.',
        }),
        preroll_free_time: Type.Integer({
          description:
            'The amount of pre-roll free time remaining for the channel in seconds. Returns 0 if they are currently not pre-roll free.',
        }),
      }),
      { description: 'A list that contains information related to the channel’s ad schedule.' },
    ),
  },
  { ref: 'GetAdScheduleResponse' },
)

export type GetAdScheduleResponse = Static<typeof GetAdScheduleResponseSchema>

export const SnoozeNextAdResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        snooze_count: Type.Integer({
          description: 'The number of snoozes available for the broadcaster.',
        }),
        snooze_refresh_at: Type.Integer({
          description:
            'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
        }),
        next_ad_at: Type.Integer({
          description:
            'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
        }),
      }),
      {
        description:
          'A list that contains information about the channel’s snoozes and next upcoming ad after successfully snoozing.',
      },
    ),
  },
  { ref: 'SnoozeNextAdResponse' },
)

export type SnoozeNextAdResponse = Static<typeof SnoozeNextAdResponseSchema>

export const ExtensionAnalyticsSchema = Type.Object(
  {
    extension_id: Type.String({
      description: 'An ID that identifies the extension that the report was generated for.',
    }),
    URL: Type.String({
      description: 'The URL that you use to download the report. The URL is valid for 5 minutes.',
    }),
    type: Type.String({ description: 'The type of report.' }),
    date_range: Type.Object(
      {
        started_at: Type.String({
          format: 'date-time',
          description: 'The reporting window’s start date.',
        }),
        ended_at: Type.String({
          format: 'date-time',
          description: 'The reporting window’s end date.',
        }),
      },
      { description: 'The reporting window’s start and end dates, in RFC3339 format.' },
    ),
  },
  { ref: 'ExtensionAnalytics' },
)

export type ExtensionAnalytics = Static<typeof ExtensionAnalyticsSchema>

export const GetExtensionAnalyticsResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionAnalyticsSchema, {
      description:
        'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the extension was used. The array is empty if there are no reports.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetExtensionAnalyticsResponse' },
)

export type GetExtensionAnalyticsResponse = Static<typeof GetExtensionAnalyticsResponseSchema>

export const GameAnalyticsSchema = Type.Object(
  {
    game_id: Type.String({
      description: 'An ID that identifies the game that the report was generated for.',
    }),
    URL: Type.String({
      description: 'The URL that you use to download the report. The URL is valid for 5 minutes.',
    }),
    type: Type.String({ description: 'The type of report.' }),
    date_range: Type.Object(
      {
        started_at: Type.String({
          format: 'date-time',
          description: 'The reporting window’s start date.',
        }),
        ended_at: Type.String({
          format: 'date-time',
          description: 'The reporting window’s end date.',
        }),
      },
      { description: 'The reporting window’s start and end dates, in RFC3339 format.' },
    ),
  },
  { ref: 'GameAnalytics' },
)

export type GameAnalytics = Static<typeof GameAnalyticsSchema>

export const GetGameAnalyticsResponseSchema = Type.Object(
  {
    data: Type.Array(GameAnalyticsSchema, {
      description:
        'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the game was used. A report is available only if the game was broadcast for at least 5 hours over the reporting period. The array is empty if there are no reports.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetGameAnalyticsResponse' },
)

export type GetGameAnalyticsResponse = Static<typeof GetGameAnalyticsResponseSchema>

export const BitsLeaderboardSchema = Type.Object(
  {
    user_id: Type.String({ description: 'An ID that identifies a user on the leaderboard.' }),
    user_login: Type.String({ description: 'The user’s login name.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    rank: Type.Integer({ description: 'The user’s position on the leaderboard.' }),
    score: Type.Integer({ description: 'The number of Bits the user has cheered.' }),
  },
  { ref: 'BitsLeaderboard' },
)

export type BitsLeaderboard = Static<typeof BitsLeaderboardSchema>

export const GetBitsLeaderboardResponseSchema = Type.Object(
  {
    data: Type.Array(BitsLeaderboardSchema, {
      description:
        'A list of leaderboard leaders. The leaders are returned in rank order by how much they’ve cheered. The array is empty if nobody has cheered bits.',
    }),
    date_range: Type.Object(
      {
        started_at: Type.String({
          format: 'date-time',
          description: 'The reporting window’s start date.',
        }),
        ended_at: Type.String({
          format: 'date-time',
          description: 'The reporting window’s end date.',
        }),
      },
      {
        description:
          'The reporting window’s start and end dates, in RFC3339 format. The dates are calculated by using the _started\\_at_ and _period_ query parameters. If you don’t specify the _started\\_at_ query parameter, the fields contain empty strings.',
      },
    ),
    total: Type.Integer({
      description:
        'The number of ranked users in `data`. This is the value in the _count_ query parameter or the total number of entries on the leaderboard, whichever is less.',
    }),
  },
  { ref: 'GetBitsLeaderboardResponse' },
)

export type GetBitsLeaderboardResponse = Static<typeof GetBitsLeaderboardResponseSchema>

export const CheermoteImageFormatSchema = Type.Object(
  {
    '1': Type.Optional(Type.String()),
    '2': Type.Optional(Type.String()),
    '3': Type.Optional(Type.String()),
    '4': Type.Optional(Type.String()),
    '1.5': Type.Optional(Type.String()),
  },
  { ref: 'CheermoteImageFormat' },
)

export type CheermoteImageFormat = Static<typeof CheermoteImageFormatSchema>

export const CheermoteImageThemeSchema = Type.Object(
  {
    animated: Type.Optional(CheermoteImageFormatSchema),
    static: Type.Optional(CheermoteImageFormatSchema),
  },
  { ref: 'CheermoteImageTheme' },
)

export type CheermoteImageTheme = Static<typeof CheermoteImageThemeSchema>

export const CheermoteImagesSchema = Type.Object(
  {
    light: Type.Optional(CheermoteImageThemeSchema),
    dark: Type.Optional(CheermoteImageThemeSchema),
  },
  { ref: 'CheermoteImages' },
)

export type CheermoteImages = Static<typeof CheermoteImagesSchema>

export const CheermoteSchema = Type.Object(
  {
    prefix: Type.String({
      description:
        'The name portion of the Cheermote string that you use in chat to cheer Bits. The full Cheermote string is the concatenation of {prefix} + {number of Bits}. For example, if the prefix is “Cheer” and you want to cheer 100 Bits, the full Cheermote string is Cheer100\\. When the Cheermote string is entered in chat, Twitch converts it to the image associated with the Bits tier that was cheered.',
    }),
    tiers: Type.Array(
      Type.Object({
        min_bits: Type.Integer({
          description:
            'The minimum number of Bits that you must cheer at this tier level. The maximum number of Bits that you can cheer at this level is determined by the required minimum Bits of the next tier level minus 1\\. For example, if `min_bits` is 1 and `min_bits` for the next tier is 100, the Bits range for this tier level is 1 through 99\\. The minimum Bits value of the last tier is the maximum number of Bits you can cheer using this Cheermote. For example, 10000.',
        }),
        id: Type.Union(
          [
            Type.Literal('1'),
            Type.Literal('100'),
            Type.Literal('500'),
            Type.Literal('1000'),
            Type.Literal('5000'),
            Type.Literal('10000'),
            Type.Literal('100000'),
          ],
          {
            description:
              'The tier level. Possible tiers are:  \n  \n* 1\n* 100\n* 500\n* 1000\n* 5000\n* 10000\n* 100000',
          },
        ),
        color: Type.String({
          description:
            'The hex code of the color associated with this tier level (for example, #979797).',
        }),
        images: CheermoteImagesSchema,
        can_cheer: Type.Boolean({
          description:
            'A Boolean value that determines whether users can cheer at this tier level.',
        }),
        show_in_bits_card: Type.Boolean({
          description:
            'A Boolean value that determines whether this tier level is shown in the Bits card. Is **true** if this tier level is shown in the Bits card.',
        }),
      }),
      {
        description:
          'A list of tier levels that the Cheermote supports. Each tier identifies the range of Bits that you can cheer at that tier level and an image that graphically identifies the tier level.',
      },
    ),
    type: Type.Union(
      [
        Type.Literal('global_first_party'),
        Type.Literal('global_third_party'),
        Type.Literal('channel_custom'),
        Type.Literal('display_only'),
        Type.Literal('sponsored'),
      ],
      {
        description:
          "The type of Cheermote. Possible values are:  \n  \n* global\\_first\\_party — A Twitch-defined Cheermote that is shown in the Bits card.\n* global\\_third\\_party — A Twitch-defined Cheermote that is not shown in the Bits card.\n* channel\\_custom — A broadcaster-defined Cheermote.\n* display\\_only — Do not use; for internal use only.\n* sponsored — A sponsor-defined Cheermote. When used, the sponsor adds additional Bits to the amount that the user cheered. For example, if the user cheered Terminator100, the broadcaster might receive 110 Bits, which includes the sponsor's 10 Bits contribution.",
      },
    ),
    order: Type.Integer({
      description:
        'The order that the Cheermotes are shown in the Bits card. The numbers may not be consecutive. For example, the numbers may jump from 1 to 7 to 13\\. The order numbers are unique within a Cheermote type (for example, global\\_first\\_party) but may not be unique amongst all Cheermotes in the response.',
    }),
    last_updated: Type.String({
      format: 'date-time',
      description: 'The date and time, in RFC3339 format, when this Cheermote was last updated.',
    }),
    is_charitable: Type.Boolean({
      description:
        'A Boolean value that indicates whether this Cheermote provides a charitable contribution match during charity campaigns.',
    }),
  },
  { ref: 'Cheermote' },
)

export type Cheermote = Static<typeof CheermoteSchema>

export const GetCheermotesResponseSchema = Type.Object(
  {
    data: Type.Array(CheermoteSchema, {
      description:
        'The list of Cheermotes. The list is in ascending order by the `order` field’s value.',
    }),
  },
  { ref: 'GetCheermotesResponse' },
)

export type GetCheermotesResponse = Static<typeof GetCheermotesResponseSchema>

export const GetCustomPowerUpResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        broadcaster_id: Type.String({
          description: 'The ID that uniquely identifies the broadcaster.',
        }),
        broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
        broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
        id: Type.String({ description: 'The ID that uniquely identifies this custom Power-up.' }),
        title: Type.String({ description: 'The title of the custom Power-up.' }),
        prompt: Type.String({
          description:
            'The prompt shown to the viewer when they redeem the custom Power-up if user input is required (see the `is_user_input_required` field).',
        }),
        bits: Type.Integer({ description: 'The amount of Bits for the custom Power-up.' }),
        image: Type.Object(
          {
            url_1x: Type.String({ description: 'The URL to a small version of the image.' }),
            url_2x: Type.String({ description: 'The URL to a medium version of the image.' }),
            url_4x: Type.String({ description: 'The URL to a large version of the image.' }),
          },
          {
            description:
              'A set of custom images for the custom Power-up. This field is **null** if the broadcaster didn’t upload images.',
          },
        ),
        default_image: Type.Object(
          {
            url_1x: Type.String({ description: 'The URL to a small version of the image.' }),
            url_2x: Type.String({ description: 'The URL to a medium version of the image.' }),
            url_4x: Type.String({ description: 'The URL to a large version of the image.' }),
          },
          { description: 'A set of default images for the custom Power-up.' },
        ),
        background_color: Type.String({
          description:
            'The background color to use for the custom Power-up. The color is in Hex format (for example, #00E5CB).',
        }),
        is_enabled: Type.Boolean({
          description:
            'A Boolean value that determines whether the custom Power-up is enabled. Is **true** if enabled; otherwise, **false**. Disabled custom Power-ups aren’t shown to the user.',
        }),
        is_user_input_required: Type.Boolean({
          description:
            'A Boolean value that determines whether the user must enter information when redeeming the custom Power-up. Is **true** if the user is prompted.',
        }),
        max_per_stream_setting: Type.Object(
          {
            is_enabled: Type.Boolean({
              description:
                'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per live stream. Is **true** if the custom Power-up applies a limit.',
            }),
            max_per_stream: Type.Integer({
              description: 'The maximum number of redemptions allowed per live stream.',
            }),
          },
          {
            description:
              'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
          },
        ),
        max_per_user_per_stream_setting: Type.Object(
          {
            is_enabled: Type.Boolean({
              description:
                'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the custom Power-up applies a limit.',
            }),
            max_per_user_per_stream: Type.Integer({
              description: 'The maximum number of redemptions allowed per user per live stream.',
            }),
          },
          {
            description:
              'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
          },
        ),
        global_cooldown_setting: Type.Object(
          {
            is_enabled: Type.Boolean({
              description:
                'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
            }),
            global_cooldown_seconds: Type.Integer({
              description: 'The cooldown period, in seconds.',
            }),
          },
          {
            description:
              'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
          },
        ),
        is_paused: Type.Boolean({
          description:
            'A Boolean value that determines whether the custom Power-up is currently paused. Is **true** if the custom Power-up is paused. Viewers can’t redeem paused custom Power-ups.',
        }),
        is_in_stock: Type.Boolean({
          description:
            'A Boolean value that determines whether the custom Power-up is currently in stock. Is **true** if the custom Power-up is in stock. Viewers can’t redeem out of stock custom Power-ups.',
        }),
        redemptions_redeemed_current_stream: Type.Union([
          Type.Integer({
            description:
              'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
          }),
          Type.Null(),
        ]),
        cooldown_expires_at: Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The timestamp of when the cooldown period expires. Is **null** if the custom Power-up isn’t in a cooldown state. See the `global_cooldown_setting` field.',
          }),
          Type.Null(),
        ]),
      }),
      {
        description:
          'A list of custom Power-ups. The list is in ascending order by `id`. If the broadcaster hasn’t created custom Power-ups, the list is empty.',
      },
    ),
  },
  { ref: 'GetCustomPowerUpResponse' },
)

export type GetCustomPowerUpResponse = Static<typeof GetCustomPowerUpResponseSchema>

export const ExtensionTransactionSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies the transaction.' }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of the transaction.',
    }),
    broadcaster_id: Type.String({
      description:
        'The ID of the broadcaster that owns the channel where the transaction occurred.',
    }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    user_id: Type.String({ description: 'The ID of the user that purchased the digital product.' }),
    user_login: Type.String({ description: 'The user’s login name.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    product_type: Type.Literal('BITS_IN_EXTENSION', {
      description: 'The type of transaction. Possible values are:  \n  \n* BITS\\_IN\\_EXTENSION',
    }),
    product_data: Type.Object(
      {
        sku: Type.String({ description: 'An ID that identifies the digital product.' }),
        domain: Type.String({ description: "Set to `twitch.ext.` \\+ `<the extension's ID>`." }),
        cost: Type.Object(
          {
            amount: Type.Integer({ description: 'The amount exchanged for the digital product.' }),
            type: Type.Literal('bits', {
              description: 'The type of currency exchanged. Possible values are:  \n  \n* bits',
            }),
          },
          { description: 'Contains details about the digital product’s cost.' },
        ),
        inDevelopment: Type.Boolean({
          description:
            'A Boolean value that determines whether the product is in development. Is **true** if the digital product is in development and cannot be exchanged.',
        }),
        displayName: Type.String({ description: 'The name of the digital product.' }),
        expiration: Type.String({
          description: 'This field is always empty since you may purchase only unexpired products.',
        }),
        broadcast: Type.Boolean({
          description:
            'A Boolean value that determines whether the data was broadcast to all instances of the extension. Is **true** if the data was broadcast to all instances.',
        }),
      },
      { description: 'Contains details about the digital product.' },
    ),
  },
  { ref: 'ExtensionTransaction' },
)

export type ExtensionTransaction = Static<typeof ExtensionTransactionSchema>

export const GetExtensionTransactionsResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionTransactionSchema, { description: 'The list of transactions.' }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetExtensionTransactionsResponse' },
)

export type GetExtensionTransactionsResponse = Static<typeof GetExtensionTransactionsResponseSchema>

export const ChannelInformationSchema = Type.Object(
  {
    broadcaster_id: Type.String({ description: 'An ID that uniquely identifies the broadcaster.' }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    broadcaster_language: Type.String({
      description:
        'The broadcaster’s preferred language. The value is an ISO 639-1 two-letter language code (for example, _en_ for English). The value is set to “other” if the language is not a Twitch supported language.',
    }),
    game_name: Type.String({
      description:
        'The name of the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
    }),
    game_id: Type.String({
      description:
        'An ID that uniquely identifies the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
    }),
    title: Type.String({
      description:
        'The title of the stream that the broadcaster is currently streaming or last streamed. The value is an empty string if the broadcaster has never streamed.',
    }),
    delay: Type.Integer({
      description:
        'The value of the broadcaster’s stream delay setting, in seconds. This field’s value defaults to zero unless 1) the request specifies a user access token, 2) the ID in the _broadcaster\\_id_ query parameter matches the user ID in the access token, and 3) the broadcaster has partner status and they set a non-zero stream delay value.',
    }),
    tags: Type.Array(Type.String(), { description: 'The tags applied to the channel.' }),
    content_classification_labels: Type.Array(Type.String(), {
      description: 'The CCLs applied to the channel.',
    }),
    is_branded_content: Type.Boolean({
      description: 'Boolean flag indicating if the channel has branded content.',
    }),
  },
  { ref: 'ChannelInformation' },
)

export type ChannelInformation = Static<typeof ChannelInformationSchema>

export const GetChannelInformationResponseSchema = Type.Object(
  {
    data: Type.Array(ChannelInformationSchema, {
      description:
        'A list that contains information about the specified channels. The list is empty if the specified channels weren’t found.',
    }),
  },
  { ref: 'GetChannelInformationResponse' },
)

export type GetChannelInformationResponse = Static<typeof GetChannelInformationResponseSchema>

export const ModifyChannelInformationBodySchema = Type.Object(
  {
    game_id: Type.Optional(
      Type.String({
        description:
          'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
      }),
    ),
    broadcaster_language: Type.Optional(
      Type.String({
        description:
          'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the user’s stream. You may not set this field to an empty string.',
      }),
    ),
    delay: Type.Optional(
      Type.Integer({
        description:
          'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
      }),
    ),
    content_classification_labels: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Union(
            [
              Type.Literal('DebatedSocialIssuesAndPolitics'),
              Type.Literal('DrugsIntoxication'),
              Type.Literal('SexualThemes'),
              Type.Literal('ViolentGraphic'),
              Type.Literal('Gambling'),
              Type.Literal('ProfanityVulgarity'),
            ],
            {
              description:
                'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
            },
          ),
          is_enabled: Type.Boolean({
            description:
              'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
          }),
        }),
        {
          description:
            'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
        },
      ),
    ),
    is_branded_content: Type.Optional(
      Type.Boolean({ description: 'Boolean flag indicating if the channel has branded content.' }),
    ),
  },
  { ref: 'ModifyChannelInformationBody' },
)

export type ModifyChannelInformationBody = Static<typeof ModifyChannelInformationBodySchema>

export const ChannelEditorSchema = Type.Object(
  {
    user_id: Type.String({
      description: 'An ID that uniquely identifies a user with editor permissions.',
    }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time, in RFC3339 format, when the user became one of the broadcaster’s editors.',
    }),
  },
  { ref: 'ChannelEditor' },
)

export type ChannelEditor = Static<typeof ChannelEditorSchema>

export const GetChannelEditorsResponseSchema = Type.Object(
  {
    data: Type.Array(ChannelEditorSchema, {
      description:
        'A list of users that are editors for the specified broadcaster. The list is empty if the broadcaster doesn’t have editors.',
    }),
  },
  { ref: 'GetChannelEditorsResponse' },
)

export type GetChannelEditorsResponse = Static<typeof GetChannelEditorsResponseSchema>

export const GetFollowedChannelsResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        broadcaster_id: Type.String({
          description:
            'An ID that uniquely identifies the broadcaster that this user is following.',
        }),
        broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
        broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
        followed_at: Type.String({
          format: 'date-time',
          description: 'The UTC timestamp when the user started following the broadcaster.',
        }),
      }),
      {
        description:
          'The list of broadcasters that the user follows. The list is in descending order by `followed_at` (with the most recently followed broadcaster first). The list is empty if the user doesn’t follow anyone.',
      },
    ),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
        },
      ),
    ),
    total: Type.Integer({
      description:
        'The total number of broadcasters that the user follows. As someone pages through the list, the number may change as the user follows or unfollows broadcasters.',
    }),
  },
  { ref: 'GetFollowedChannelsResponse' },
)

export type GetFollowedChannelsResponse = Static<typeof GetFollowedChannelsResponseSchema>

export const GetChannelFollowersResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        followed_at: Type.String({
          format: 'date-time',
          description: 'The UTC timestamp when the user started following the broadcaster.',
        }),
        user_id: Type.String({
          description: 'An ID that uniquely identifies the user that’s following the broadcaster.',
        }),
        user_login: Type.String({ description: 'The user’s login name.' }),
        user_name: Type.String({ description: 'The user’s display name.' }),
      }),
      {
        description:
          'The list of users that follow the specified broadcaster. The list is in descending order by `followed_at` (with the most recent follower first). The list is empty if nobody follows the broadcaster, the specified `user_id` isn’t in the follower list, the user access token is missing the **moderator:read:followers** scope, or the user isn’t the broadcaster or moderator for the channel.',
      },
    ),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
        },
      ),
    ),
    total: Type.Integer({
      description:
        'The total number of users that follow this broadcaster. As someone pages through the list, the number of users may change as users follow or unfollow the broadcaster.',
    }),
  },
  { ref: 'GetChannelFollowersResponse' },
)

export type GetChannelFollowersResponse = Static<typeof GetChannelFollowersResponseSchema>

export const CreateCustomRewardsBodySchema = Type.Object(
  {
    title: Type.String({
      description:
        'The custom reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
    }),
    cost: Type.Integer({
      description: 'The cost of the reward, in Channel Points. The minimum is 1 point.',
    }),
    prompt: Type.Optional(
      Type.String({
        description:
          'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
      }),
    ),
    is_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether the reward is enabled. Viewers see only enabled rewards. The default is **true**.',
      }),
    ),
    background_color: Type.Optional(
      Type.String({
        description:
          'The background color to use for the reward. Specify the color using Hex format (for example, #9147FF).',
      }),
    ),
    is_user_input_required: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether the user needs to enter information when redeeming the reward. See the `prompt` field. The default is **false**.',
      }),
    ),
    is_max_per_stream_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). The default is **false**.',
      }),
    ),
    max_per_stream: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
      }),
    ),
    is_max_per_user_per_stream_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see the `max_per_user_per_stream` field). The default is **false**.',
      }),
    ),
    max_per_user_per_stream: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. The minimum value is 1.',
      }),
    ),
    is_global_cooldown_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether to apply a cooldown period between redemptions (see the `global_cooldown_seconds` field for the duration of the cooldown period). The default is **false**.',
      }),
    ),
    global_cooldown_seconds: Type.Optional(
      Type.Integer({
        description:
          'The cooldown period, in seconds. Applied only if the `is_global_cooldown_enabled` field is **true**. The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX.',
      }),
    ),
    should_redemptions_skip_request_queue: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. The default is **false**.',
      }),
    ),
  },
  { ref: 'CreateCustomRewardsBody' },
)

export type CreateCustomRewardsBody = Static<typeof CreateCustomRewardsBodySchema>

export const CustomRewardSchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description: 'The ID that uniquely identifies the broadcaster.',
    }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    id: Type.String({ description: 'The ID that uniquely identifies this custom reward.' }),
    title: Type.String({ description: 'The title of the reward.' }),
    prompt: Type.String({
      description:
        'The prompt shown to the viewer when they redeem the reward if user input is required. See the `is_user_input_required` field.',
    }),
    cost: Type.Integer({ description: 'The cost of the reward in Channel Points.' }),
    image: Type.Object(
      {
        url_1x: Type.String({ description: 'The URL to a small version of the image.' }),
        url_2x: Type.String({ description: 'The URL to a medium version of the image.' }),
        url_4x: Type.String({ description: 'The URL to a large version of the image.' }),
      },
      {
        description:
          'A set of custom images for the reward. This field is **null** if the broadcaster didn’t upload images.',
      },
    ),
    default_image: Type.Object(
      {
        url_1x: Type.String({ description: 'The URL to a small version of the image.' }),
        url_2x: Type.String({ description: 'The URL to a medium version of the image.' }),
        url_4x: Type.String({ description: 'The URL to a large version of the image.' }),
      },
      { description: 'A set of default images for the reward.' },
    ),
    background_color: Type.String({
      description:
        'The background color to use for the reward. The color is in Hex format (for example, #00E5CB).',
    }),
    is_enabled: Type.Boolean({
      description:
        'A Boolean value that determines whether the reward is enabled. Is **true** if enabled; otherwise, **false**. Disabled rewards aren’t shown to the user.',
    }),
    is_user_input_required: Type.Boolean({
      description:
        'A Boolean value that determines whether the user must enter information when they redeem the reward. Is **true** if the user is prompted.',
    }),
    max_per_stream_setting: Type.Object(
      {
        is_enabled: Type.Boolean({
          description:
            'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per live stream. Is **true** if the reward applies a limit.',
        }),
        max_per_stream: Type.Integer({
          description: 'The maximum number of redemptions allowed per live stream.',
        }),
      },
      {
        description:
          'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
      },
    ),
    max_per_user_per_stream_setting: Type.Object(
      {
        is_enabled: Type.Boolean({
          description:
            'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the reward applies a limit.',
        }),
        max_per_user_per_stream: Type.Integer({
          description: 'The maximum number of redemptions allowed per user per live stream.',
        }),
      },
      {
        description:
          'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
      },
    ),
    global_cooldown_setting: Type.Object(
      {
        is_enabled: Type.Boolean({
          description:
            'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
        }),
        global_cooldown_seconds: Type.Integer({ description: 'The cooldown period, in seconds.' }),
      },
      {
        description:
          'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
      },
    ),
    is_paused: Type.Boolean({
      description:
        'A Boolean value that determines whether the reward is currently paused. Is **true** if the reward is paused. Viewers can’t redeem paused rewards.',
    }),
    is_in_stock: Type.Boolean({
      description:
        'A Boolean value that determines whether the reward is currently in stock. Is **true** if the reward is in stock. Viewers can’t redeem out of stock rewards.',
    }),
    should_redemptions_skip_request_queue: Type.Boolean({
      description:
        'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
    }),
    redemptions_redeemed_current_stream: Type.Union([
      Type.Integer({
        description:
          'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
      }),
      Type.Null(),
    ]),
    cooldown_expires_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The timestamp of when the cooldown period expires. Is **null** if the reward isn’t in a cooldown state. See the `global_cooldown_setting` field.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'CustomReward' },
)

export type CustomReward = Static<typeof CustomRewardSchema>

export const CreateCustomRewardsResponseSchema = Type.Object(
  {
    data: Type.Array(CustomRewardSchema, {
      description: 'A list that contains the single custom reward you created.',
    }),
  },
  { ref: 'CreateCustomRewardsResponse' },
)

export type CreateCustomRewardsResponse = Static<typeof CreateCustomRewardsResponseSchema>

export const GetCustomRewardResponseSchema = Type.Object(
  {
    data: Type.Array(CustomRewardSchema, {
      description:
        'A list of custom rewards. The list is in ascending order by `id`. If the broadcaster hasn’t created custom rewards, the list is empty.',
    }),
  },
  { ref: 'GetCustomRewardResponse' },
)

export type GetCustomRewardResponse = Static<typeof GetCustomRewardResponseSchema>

export const CustomRewardRedemptionSchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description: 'The ID that uniquely identifies the broadcaster.',
    }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    id: Type.String({ description: 'The ID that uniquely identifies this redemption..' }),
    user_id: Type.String({ description: 'The ID of the user that redeemed the reward.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    user_login: Type.String({ description: 'The user’s login name.' }),
    reward: Type.Object(
      {
        id: Type.String({ description: 'The ID that uniquely identifies the reward.' }),
        title: Type.String({ description: 'The reward’s title.' }),
        prompt: Type.String({
          description: 'The prompt displayed to the viewer if user input is required.',
        }),
        cost: Type.Integer({ description: 'The reward’s cost, in Channel Points.' }),
      },
      { description: 'An object that describes the reward that the user redeemed.' },
    ),
    user_input: Type.String({
      description:
        'The text that the user entered at the prompt when they redeemed the reward; otherwise, an empty string if user input was not required.',
    }),
    status: Type.Union(
      [Type.Literal('CANCELED'), Type.Literal('FULFILLED'), Type.Literal('UNFULFILLED')],
      {
        description:
          'The state of the redemption. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n* UNFULFILLED',
      },
    ),
    redeemed_at: Type.String({
      format: 'date-time',
      description: 'The date and time of when the reward was redeemed, in RFC3339 format.',
    }),
  },
  { ref: 'CustomRewardRedemption' },
)

export type CustomRewardRedemption = Static<typeof CustomRewardRedemptionSchema>

export const GetCustomRewardRedemptionResponseSchema = Type.Object(
  {
    data: Type.Array(CustomRewardRedemptionSchema, {
      description:
        'The list of redemptions for the specified reward. The list is empty if there are no redemptions that match the redemption criteria.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetCustomRewardRedemptionResponse' },
)

export type GetCustomRewardRedemptionResponse = Static<
  typeof GetCustomRewardRedemptionResponseSchema
>

export const UpdateCustomRewardBodySchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        description:
          'The reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
      }),
    ),
    prompt: Type.Optional(
      Type.String({
        description:
          'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
      }),
    ),
    cost: Type.Optional(
      Type.Integer({
        description: 'The cost of the reward, in channel points. The minimum is 1 point.',
      }),
    ),
    background_color: Type.Optional(
      Type.String({
        description:
          'The background color to use for the reward. Specify the color using Hex format (for example, \\\\#00E5CB).',
      }),
    ),
    is_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that indicates whether the reward is enabled. Set to **true** to enable the reward. Viewers see only enabled rewards.',
      }),
    ),
    is_user_input_required: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether users must enter information to redeem the reward. Set to **true** if user input is required. See the `prompt` field.',
      }),
    ),
    is_max_per_stream_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). Set to **true** to limit redemptions.',
      }),
    ),
    max_per_stream: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
      }),
    ),
    is_max_per_user_per_stream_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see `max_per_user_per_stream`). The minimum value is 1\\. Set to **true** to limit redemptions.',
      }),
    ),
    max_per_user_per_stream: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**.',
      }),
    ),
    is_global_cooldown_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether to apply a cooldown period between redemptions. Set to **true** to apply a cooldown period. For the duration of the cooldown period, see `global_cooldown_seconds`.',
      }),
    ),
    global_cooldown_seconds: Type.Optional(
      Type.Integer({
        description:
          'The cooldown period, in seconds. Applied only if `is_global_cooldown_enabled` is **true**. The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60.',
      }),
    ),
    is_paused: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether to pause the reward. Set to **true** to pause the reward. Viewers can’t redeem paused rewards..',
      }),
    ),
    should_redemptions_skip_request_queue: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
      }),
    ),
  },
  { ref: 'UpdateCustomRewardBody' },
)

export type UpdateCustomRewardBody = Static<typeof UpdateCustomRewardBodySchema>

export const UpdateCustomRewardResponseSchema = Type.Object(
  {
    data: Type.Array(CustomRewardSchema, {
      description: 'The list contains the single reward that you updated.',
    }),
  },
  { ref: 'UpdateCustomRewardResponse' },
)

export type UpdateCustomRewardResponse = Static<typeof UpdateCustomRewardResponseSchema>

export const UpdateRedemptionStatusBodySchema = Type.Object(
  {
    status: Type.Union([Type.Literal('CANCELED'), Type.Literal('FULFILLED')], {
      description:
        'The status to set the redemption to. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n  \nSetting the status to CANCELED refunds the user’s channel points.',
    }),
  },
  { ref: 'UpdateRedemptionStatusBody' },
)

export type UpdateRedemptionStatusBody = Static<typeof UpdateRedemptionStatusBodySchema>

export const UpdateRedemptionStatusResponseSchema = Type.Object(
  {
    data: Type.Array(CustomRewardRedemptionSchema, {
      description: 'The list contains the single redemption that you updated.',
    }),
  },
  { ref: 'UpdateRedemptionStatusResponse' },
)

export type UpdateRedemptionStatusResponse = Static<typeof UpdateRedemptionStatusResponseSchema>

export const CharityCampaignSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies the charity campaign.' }),
    broadcaster_id: Type.String({
      description: 'An ID that identifies the broadcaster that’s running the campaign.',
    }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    charity_name: Type.String({ description: 'The charity’s name.' }),
    charity_description: Type.String({ description: 'A description of the charity.' }),
    charity_logo: Type.String({
      description:
        'A URL to an image of the charity’s logo. The image’s type is PNG and its size is 100px X 100px.',
    }),
    charity_website: Type.String({ description: 'A URL to the charity’s website.' }),
    current_amount: Type.Object(
      {
        value: Type.Integer({
          description:
            'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
        }),
        decimal_places: Type.Integer({
          description:
            'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
        }),
        currency: Type.String({
          description:
            'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
        }),
      },
      { description: 'The current amount of donations that the campaign has received.' },
    ),
    target_amount: Type.Object(
      {
        value: Type.Integer({
          description:
            'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
        }),
        decimal_places: Type.Integer({
          description:
            'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
        }),
        currency: Type.String({
          description:
            'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
        }),
      },
      {
        description:
          'The campaign’s fundraising goal. This field is **null** if the broadcaster has not defined a fundraising goal.',
      },
    ),
  },
  { ref: 'CharityCampaign' },
)

export type CharityCampaign = Static<typeof CharityCampaignSchema>

export const GetCharityCampaignResponseSchema = Type.Object(
  {
    data: Type.Array(CharityCampaignSchema, {
      description:
        'A list that contains the charity campaign that the broadcaster is currently running. The list is empty if the broadcaster is not running a charity campaign; the campaign information is not available after the campaign ends.',
    }),
  },
  { ref: 'GetCharityCampaignResponse' },
)

export type GetCharityCampaignResponse = Static<typeof GetCharityCampaignResponseSchema>

export const CharityCampaignDonationSchema = Type.Object(
  {
    id: Type.String({
      description: 'An ID that identifies the donation. The ID is unique across campaigns.',
    }),
    campaign_id: Type.String({
      description: 'An ID that identifies the charity campaign that the donation applies to.',
    }),
    user_id: Type.String({
      description: 'An ID that identifies a user that donated money to the campaign.',
    }),
    user_login: Type.String({ description: 'The user’s login name.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    amount: Type.Object(
      {
        value: Type.Integer({
          description:
            'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
        }),
        decimal_places: Type.Integer({
          description:
            'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
        }),
        currency: Type.String({
          description:
            'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
        }),
      },
      { description: 'An object that contains the amount of money that the user donated.' },
    ),
  },
  { ref: 'CharityCampaignDonation' },
)

export type CharityCampaignDonation = Static<typeof CharityCampaignDonationSchema>

export const GetCharityCampaignDonationsResponseSchema = Type.Object(
  {
    data: Type.Array(CharityCampaignDonationSchema, {
      description:
        'A list that contains the donations that users have made to the broadcaster’s charity campaign. The list is empty if the broadcaster is not currently running a charity campaign; the donation information is not available after the campaign ends.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'An object that contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetCharityCampaignDonationsResponse' },
)

export type GetCharityCampaignDonationsResponse = Static<
  typeof GetCharityCampaignDonationsResponseSchema
>

export const ChatterSchema = Type.Object(
  {
    user_id: Type.String({
      description: 'The ID of a user that’s connected to the broadcaster’s chat room.',
    }),
    user_login: Type.String({ description: 'The user’s login name.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
  },
  { ref: 'Chatter' },
)

export type Chatter = Static<typeof ChatterSchema>

export const GetChattersResponseSchema = Type.Object(
  {
    data: Type.Array(ChatterSchema, {
      description:
        'The list of users that are connected to the broadcaster’s chat room. The list is empty if no users are connected to the chat room.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
    total: Type.Integer({
      description:
        'The total number of users that are connected to the broadcaster’s chat room. As you page through the list, the number of users may change as users join and leave the chat room.',
    }),
  },
  { ref: 'GetChattersResponse' },
)

export type GetChattersResponse = Static<typeof GetChattersResponseSchema>

export const ChannelEmoteSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies this emote.' }),
    name: Type.String({
      description:
        'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
    }),
    images: Type.Object(
      {
        url_1x: Type.String({
          description: 'A URL to the small version (28px x 28px) of the emote.',
        }),
        url_2x: Type.String({
          description: 'A URL to the medium version (56px x 56px) of the emote.',
        }),
        url_4x: Type.String({
          description: 'A URL to the large version (112px x 112px) of the emote.',
        }),
      },
      {
        description:
          'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
      },
    ),
    tier: Type.String({
      description:
        "The subscriber tier at which the emote is unlocked. This field contains the tier information only if `emote_type` is set to `subscriptions`, otherwise, it's an empty string.",
    }),
    emote_type: Type.Union(
      [Type.Literal('bitstier'), Type.Literal('follower'), Type.Literal('subscriptions')],
      {
        description:
          'The type of emote. The possible values are:  \n  \n* bitstier — A custom Bits tier emote.\n* follower — A custom follower emote.\n* subscriptions — A custom subscriber emote.',
      },
    ),
    emote_set_id: Type.String({
      description: 'An ID that identifies the emote set that the emote belongs to.',
    }),
    format: Type.Array(Type.Union([Type.Literal('animated'), Type.Literal('static')]), {
      description:
        'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    }),
    scale: Type.Array(Type.Union([Type.Literal('1.0'), Type.Literal('2.0'), Type.Literal('3.0')]), {
      description:
        'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    }),
    theme_mode: Type.Array(Type.Union([Type.Literal('dark'), Type.Literal('light')]), {
      description:
        'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
    }),
  },
  { ref: 'ChannelEmote' },
)

export type ChannelEmote = Static<typeof ChannelEmoteSchema>

export const GetChannelEmotesResponseSchema = Type.Object(
  {
    data: Type.Array(ChannelEmoteSchema, {
      description:
        "The list of emotes that the specified broadcaster created. If the broadcaster hasn't created custom emotes, the list is empty.",
    }),
    template: Type.String({
      description:
        'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
    }),
  },
  { ref: 'GetChannelEmotesResponse' },
)

export type GetChannelEmotesResponse = Static<typeof GetChannelEmotesResponseSchema>

export const GlobalEmoteSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies this emote.' }),
    name: Type.String({
      description:
        'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
    }),
    images: Type.Object(
      {
        url_1x: Type.String({
          description: 'A URL to the small version (28px x 28px) of the emote.',
        }),
        url_2x: Type.String({
          description: 'A URL to the medium version (56px x 56px) of the emote.',
        }),
        url_4x: Type.String({
          description: 'A URL to the large version (112px x 112px) of the emote.',
        }),
      },
      {
        description:
          'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
      },
    ),
    format: Type.Array(Type.Union([Type.Literal('animated'), Type.Literal('static')]), {
      description:
        'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    }),
    scale: Type.Array(Type.Union([Type.Literal('1.0'), Type.Literal('2.0'), Type.Literal('3.0')]), {
      description:
        'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    }),
    theme_mode: Type.Array(Type.Union([Type.Literal('dark'), Type.Literal('light')]), {
      description:
        'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
    }),
  },
  { ref: 'GlobalEmote' },
)

export type GlobalEmote = Static<typeof GlobalEmoteSchema>

export const GetGlobalEmotesResponseSchema = Type.Object(
  {
    data: Type.Array(GlobalEmoteSchema, { description: 'The list of global emotes.' }),
    template: Type.String({
      description:
        'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
    }),
  },
  { ref: 'GetGlobalEmotesResponse' },
)

export type GetGlobalEmotesResponse = Static<typeof GetGlobalEmotesResponseSchema>

export const EmoteSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that uniquely identifies this emote.' }),
    name: Type.String({
      description:
        'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
    }),
    images: Type.Object(
      {
        url_1x: Type.String({
          description: 'A URL to the small version (28px x 28px) of the emote.',
        }),
        url_2x: Type.String({
          description: 'A URL to the medium version (56px x 56px) of the emote.',
        }),
        url_4x: Type.String({
          description: 'A URL to the large version (112px x 112px) of the emote.',
        }),
      },
      {
        description:
          'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
      },
    ),
    emote_type: Type.Union(
      [Type.Literal('bitstier'), Type.Literal('follower'), Type.Literal('subscriptions')],
      {
        description:
          'The type of emote. The possible values are:   \n  \n* bitstier — A Bits tier emote.\n* follower — A follower emote.\n* subscriptions — A subscriber emote.',
      },
    ),
    emote_set_id: Type.String({
      description: 'An ID that identifies the emote set that the emote belongs to.',
    }),
    owner_id: Type.String({ description: 'The ID of the broadcaster who owns the emote.' }),
    format: Type.Array(Type.Union([Type.Literal('animated'), Type.Literal('static')]), {
      description:
        'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:   \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    }),
    scale: Type.Array(Type.Union([Type.Literal('1.0'), Type.Literal('2.0'), Type.Literal('3.0')]), {
      description:
        'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:   \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    }),
    theme_mode: Type.Array(Type.Union([Type.Literal('dark'), Type.Literal('light')]), {
      description:
        'The background themes that the emote is available in. Possible themes are:   \n  \n* dark\n* light',
    }),
  },
  { ref: 'Emote' },
)

export type Emote = Static<typeof EmoteSchema>

export const GetEmoteSetsResponseSchema = Type.Object(
  {
    data: Type.Array(EmoteSchema, {
      description:
        'The list of emotes found in the specified emote sets. The list is empty if none of the IDs were found. The list is in the same order as the set IDs specified in the request. Each set contains one or more emoticons.',
    }),
    template: Type.String({
      description:
        'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
    }),
  },
  { ref: 'GetEmoteSetsResponse' },
)

export type GetEmoteSetsResponse = Static<typeof GetEmoteSetsResponseSchema>

export const ChatBadgeSchema = Type.Object(
  {
    set_id: Type.String({
      description:
        'An ID that identifies this set of chat badges. For example, Bits or Subscriber.',
    }),
    versions: Type.Array(
      Type.Object({
        id: Type.String({
          description:
            'An ID that identifies this version of the badge. The ID can be any value. For example, for Bits, the ID is the Bits tier level, but for World of Warcraft, it could be Alliance or Horde.',
        }),
        image_url_1x: Type.String({
          description: 'A URL to the small version (18px x 18px) of the badge.',
        }),
        image_url_2x: Type.String({
          description: 'A URL to the medium version (36px x 36px) of the badge.',
        }),
        image_url_4x: Type.String({
          description: 'A URL to the large version (72px x 72px) of the badge.',
        }),
        title: Type.String({ description: 'The title of the badge.' }),
        description: Type.String({ description: 'The description of the badge.' }),
        click_action: Type.String({
          description:
            'The action to take when clicking on the badge. Set to `null` if no action is specified.',
        }),
        click_url: Type.String({
          description:
            'The URL to navigate to when clicking on the badge. Set to `null` if no URL is specified.',
        }),
      }),
      { description: 'The list of chat badges in this set.' },
    ),
  },
  { ref: 'ChatBadge' },
)

export type ChatBadge = Static<typeof ChatBadgeSchema>

export const GetChannelChatBadgesResponseSchema = Type.Object(
  {
    data: Type.Array(ChatBadgeSchema, {
      description:
        'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
    }),
  },
  { ref: 'GetChannelChatBadgesResponse' },
)

export type GetChannelChatBadgesResponse = Static<typeof GetChannelChatBadgesResponseSchema>

export const GetGlobalChatBadgesResponseSchema = Type.Object(
  {
    data: Type.Array(ChatBadgeSchema, {
      description:
        'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
    }),
  },
  { ref: 'GetGlobalChatBadgesResponse' },
)

export type GetGlobalChatBadgesResponse = Static<typeof GetGlobalChatBadgesResponseSchema>

export const ChatSettingsSchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description: 'The ID of the broadcaster specified in the request.',
    }),
    emote_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
    }),
    follower_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
    }),
    follower_mode_duration: Type.Union([
      Type.Integer({
        description:
          'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
      }),
      Type.Null(),
    ]),
    moderator_id: Type.Optional(
      Type.String({
        description:
          'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
      }),
    ),
    non_moderator_chat_delay: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
      }),
    ),
    non_moderator_chat_delay_duration: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
        }),
        Type.Null(),
      ]),
    ),
    slow_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
    }),
    slow_mode_wait_time: Type.Union([
      Type.Integer({
        description:
          'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
      }),
      Type.Null(),
    ]),
    subscriber_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
    }),
    unique_chat_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
    }),
  },
  { ref: 'ChatSettings' },
)

export type ChatSettings = Static<typeof ChatSettingsSchema>

export const GetChatSettingsResponseSchema = Type.Object(
  {
    data: Type.Array(ChatSettingsSchema, {
      description:
        'The list of chat settings. The list contains a single object with all the settings.',
    }),
  },
  { ref: 'GetChatSettingsResponse' },
)

export type GetChatSettingsResponse = Static<typeof GetChatSettingsResponseSchema>

export const GetSharedChatSessionResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        session_id: Type.String({
          description: 'The unique identifier for the shared chat session.',
        }),
        host_broadcaster_id: Type.String({ description: 'The User ID of the host channel.' }),
        participants: Type.Array(
          Type.Object({
            broadcaster_id: Type.String({ description: 'The User ID of the participant channel.' }),
          }),
          { description: 'The list of participants in the session.' },
        ),
        created_at: Type.String({
          format: 'date-time',
          description:
            'The UTC date and time (in RFC3339 format) for when the session was created.',
        }),
        updated_at: Type.String({
          format: 'date-time',
          description:
            'The UTC date and time (in RFC3339 format) for when the session was last updated.',
        }),
      }),
      { description: '' },
    ),
  },
  { ref: 'GetSharedChatSessionResponse' },
)

export type GetSharedChatSessionResponse = Static<typeof GetSharedChatSessionResponseSchema>

export const GetUserEmotesResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'An ID that uniquely identifies this emote.' }),
        name: Type.String({
          description:
            'The case-sensitive name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
        }),
        emote_type: Type.Union(
          [
            Type.Literal('none'),
            Type.Literal('bitstier'),
            Type.Literal('follower'),
            Type.Literal('subscriptions'),
            Type.Literal('channelpoints'),
            Type.Literal('rewards'),
            Type.Literal('hypetrain'),
            Type.Literal('prime'),
            Type.Literal('turbo'),
            Type.Literal('smilies'),
            Type.Literal('globals'),
            Type.Literal('owl2019'),
            Type.Literal('twofactor'),
            Type.Literal('limitedtime'),
          ],
          {
            description:
              'The type of emote. The possible values are:   \n  \n* **none** — No emote type was assigned to this emote.\n* **bitstier** — A Bits tier emote.\n* **follower** — A follower emote.\n* **subscriptions** — A subscriber emote.\n* **channelpoints** — An emote granted by using channel points.\n* **rewards** — An emote granted to the user through a special event.\n* **hypetrain** — An emote granted for participation in a Hype Train.\n* **prime** — An emote granted for linking an Amazon Prime account.\n* **turbo** — An emote granted for having Twitch Turbo.\n* **smilies** — Emoticons supported by Twitch.\n* **globals** — An emote accessible by everyone.\n* **owl2019** — Emotes related to Overwatch League 2019.\n* **twofactor** — Emotes granted by enabling two-factor authentication on an account.\n* **limitedtime** — Emotes that were granted for only a limited time.',
          },
        ),
        emote_set_id: Type.String({
          description:
            'An ID that identifies the emote set that the emote belongs to. If the emote does not belong to a set, this field will be an empty string.',
        }),
        owner_id: Type.String({
          description:
            'The ID of the broadcaster who owns the emote. If this emote does not have an owner, this field will be an empty string.',
        }),
        format: Type.Array(Type.String(), {
          description:
            'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only static. But if the emote is available as a static PNG and an animated GIF, the array contains static and animated.   \n  \n* **animated** — An animated GIF is available for this emote.\n* **static** — A static PNG file is available for this emote.',
        }),
        scale: Type.Array(Type.String(), {
          description:
            'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\.   \n  \n* **1.0** — A small version (28px x 28px) is available.\n* **2.0** — A medium version (56px x 56px) is available.\n* **3.0** — A large version (112px x 112px) is available.',
        }),
        theme_mode: Type.Array(Type.String(), {
          description:
            'The background themes that the emote is available in.   \n  \n* **dark**\n* **light**',
        }),
      }),
      { description: '' },
    ),
    template: Type.String({
      description:
        'A templated URL. Uses the values from the _id_, _format_, _scale_, and _theme\\_mode_ fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote.   \n  \n For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL](https://dev.twitch.tv/docs/irc/emotes#cdn-template) format.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.   \n  \n For more information about pagination support, see [Twitch API Guide - Pagination](https://dev.twitch.tv/docs/api/guide#pagination).',
        },
      ),
    ),
  },
  { ref: 'GetUserEmotesResponse' },
)

export type GetUserEmotesResponse = Static<typeof GetUserEmotesResponseSchema>

export const UpdateChatSettingsBodySchema = Type.Object(
  {
    emote_mode: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether chat messages must contain only emotes.  \n  \nSet to **true** if only emotes are allowed; otherwise, **false**. The default is **false**.',
      }),
    ),
    follower_mode: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nSet to **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**. The default is **true**.  \n  \nTo specify how long users must follow the broadcaster before being able to participate in the chat room, see the `follower_mode_duration` field.',
      }),
    ),
    follower_mode_duration: Type.Optional(
      Type.Integer({
        description:
          'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Set only if `follower_mode` is **true**. Possible values are: 0 (no restriction) through 129600 (3 months). The default is 0.',
      }),
    ),
    non_moderator_chat_delay: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message.  \n  \nSet to **true** if the broadcaster applies a delay; otherwise, **false**. The default is **false**.  \n  \nTo specify the length of the delay, see the `non_moderator_chat_delay_duration` field.',
      }),
    ),
    non_moderator_chat_delay_duration: Type.Optional(
      Type.Union([Type.Literal(2), Type.Literal(4), Type.Literal(6)], {
        description:
          'The amount of time, in seconds, that messages are delayed before appearing in chat. Set only if `non_moderator_chat_delay` is **true**. Possible values are:  \n  \n* 2 — 2 second delay (recommended)\n* 4 — 4 second delay\n* 6 — 6 second delay',
      }),
    ),
    slow_mode: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages. Set to **true** if the broadcaster applies a wait period between messages; otherwise, **false**. The default is **false**.  \n  \nTo specify the delay, see the `slow_mode_wait_time` field.',
      }),
    ),
    slow_mode_wait_time: Type.Optional(
      Type.Integer({
        description:
          'The amount of time, in seconds, that users must wait between sending messages. Set only if `slow_mode` is **true**.  \n  \nPossible values are: 3 (3 second delay) through 120 (2 minute delay). The default is 30 seconds.',
      }),
    ),
    subscriber_mode: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nSet to **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**. The default is **false**.',
      }),
    ),
    unique_chat_mode: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nSet to **true** if the broadcaster allows only unique messages; otherwise, **false**. The default is **false**.',
      }),
    ),
  },
  { ref: 'UpdateChatSettingsBody' },
)

export type UpdateChatSettingsBody = Static<typeof UpdateChatSettingsBodySchema>

export const ChatSettingsUpdatedSchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description: 'The ID of the broadcaster specified in the request.',
    }),
    emote_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
    }),
    follower_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
    }),
    follower_mode_duration: Type.Union([
      Type.Integer({
        description:
          'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
      }),
      Type.Null(),
    ]),
    moderator_id: Type.Optional(
      Type.String({
        description:
          'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
      }),
    ),
    non_moderator_chat_delay: Type.Boolean({
      description:
        'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.',
    }),
    non_moderator_chat_delay_duration: Type.Union([
      Type.Integer({
        description:
          'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.',
      }),
      Type.Null(),
    ]),
    slow_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
    }),
    slow_mode_wait_time: Type.Union([
      Type.Integer({
        description:
          'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
      }),
      Type.Null(),
    ]),
    subscriber_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
    }),
    unique_chat_mode: Type.Boolean({
      description:
        'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
    }),
  },
  { ref: 'ChatSettingsUpdated' },
)

export type ChatSettingsUpdated = Static<typeof ChatSettingsUpdatedSchema>

export const UpdateChatSettingsResponseSchema = Type.Object(
  {
    data: Type.Array(ChatSettingsUpdatedSchema, {
      description:
        'The list of chat settings. The list contains a single object with all the settings.',
    }),
  },
  { ref: 'UpdateChatSettingsResponse' },
)

export type UpdateChatSettingsResponse = Static<typeof UpdateChatSettingsResponseSchema>

export const SendChatAnnouncementBodySchema = Type.Object(
  {
    message: Type.String({
      description:
        'The announcement to make in the broadcaster’s chat room. Announcements are limited to a maximum of 500 characters; announcements longer than 500 characters are truncated.',
    }),
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('blue'),
          Type.Literal('green'),
          Type.Literal('orange'),
          Type.Literal('purple'),
          Type.Literal('primary'),
        ],
        {
          description:
            'The color used to highlight the announcement. Possible case-sensitive values are:  \n  \n* blue\n* green\n* orange\n* purple\n* primary (default)\n  \nIf `color` is set to _primary_ or is not set, the channel’s accent color is used to highlight the announcement (see **Profile Accent Color** under [profile settings](https://www.twitch.tv/settings/profile), **Channel and Videos**, and **Brand**).',
          default: 'primary',
        },
      ),
    ),
    for_source_only: Type.Optional(
      Type.Boolean({
        description:
          '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat announcement is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the announcement is not sent during a shared chat session.  \n  \nThe default value when using an App Access Token is `true`. If you prefer to send an announcement to all channels in a shared chat session, set this parameter to `false`.',
      }),
    ),
  },
  { ref: 'SendChatAnnouncementBody' },
)

export type SendChatAnnouncementBody = Static<typeof SendChatAnnouncementBodySchema>

export const SendChatMessageBodySchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description: 'The ID of the broadcaster whose chat room the message will be sent to.',
    }),
    sender_id: Type.String({
      description:
        'The ID of the user sending the message. This ID must match the user ID in the user access token.',
    }),
    message: Type.String({
      description:
        'The message to send. The message is limited to a maximum of 500 characters. Chat messages can also include emoticons. To include emoticons, use the name of the emote. The names are case sensitive. Don’t include colons around the name (e.g., :bleedPurple:). If Twitch recognizes the name, Twitch converts the name to the emote before writing the chat message to the chat room',
    }),
    reply_parent_message_id: Type.Optional(
      Type.String({ description: 'The ID of the chat message being replied to.' }),
    ),
    for_source_only: Type.Optional(
      Type.Boolean({
        description:
          '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat message is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the message is not sent during a shared chat session.  \n  \nIf this parameter is not set, the default value when using an App Access Token is `false`. On May 19, 2025 the default value for this parameter will be updated to `true`, and chat messages sent using an App Access Token will only be shared with the source channel by default. If you prefer to send a chat message to both channels in a shared chat session, make sure this parameter is explicitly set to `false` in your API request before May 19.',
      }),
    ),
    pin: Type.Optional(
      Type.Boolean({
        description:
          'NEW If true, the message will be sent and immediately pinned. Default: false. Cannot be combined with `reply_parent_message_id` or `for_source_only`. When `pin` is true, additionally requires the `moderator:manage:chat_messages` scope and the sender must be the broadcaster or a moderator. Messages pinned via this endpoint are always pinned for 20 minutes. If the pin fails, the message is not sent.',
      }),
    ),
  },
  { ref: 'SendChatMessageBody' },
)

export type SendChatMessageBody = Static<typeof SendChatMessageBodySchema>

export const SendChatMessageResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        message_id: Type.String({ description: 'The message id for the message that was sent.' }),
        is_sent: Type.Boolean({ description: 'If the message passed all checks and was sent.' }),
        drop_reason: Type.Optional(
          Type.Object(
            {
              code: Type.String({ description: 'Code for why the message was dropped.' }),
              message: Type.String({ description: 'Message for why the message was dropped.' }),
            },
            { description: 'The reason the message was dropped, if any.' },
          ),
        ),
      }),
      { description: '' },
    ),
  },
  { ref: 'SendChatMessageResponse' },
)

export type SendChatMessageResponse = Static<typeof SendChatMessageResponseSchema>

export const GetPinnedChatMessageResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        message_id: Type.String({ description: 'The ID of the pinned chat message.' }),
        broadcaster_id: Type.String({ description: 'The ID of the broadcaster.' }),
        sender_user_id: Type.String({
          description: 'The ID of the user who sent the pinned message.',
        }),
        sender_user_login: Type.String({
          description: 'The login of the user who sent the pinned message.',
        }),
        sender_user_name: Type.String({
          description: 'The display name of the user who sent the pinned message.',
        }),
        pinned_by_user_id: Type.String({
          description: 'The ID of the user who pinned the message.',
        }),
        pinned_by_user_login: Type.String({
          description: 'The login of the user who pinned the message.',
        }),
        pinned_by_user_name: Type.String({
          description: 'The display name of the user who pinned the message.',
        }),
        message: Type.Object(
          {
            text: Type.String({ description: 'Plain text of the message.' }),
            fragments: Type.Array(
              Type.Object({
                type: Type.String({
                  description:
                    'The fragment type. Possible values:   \n  \n* text\n* emote\n* cheermote\n* mention',
                }),
                text: Type.String({ description: 'Fragment text.' }),
                cheermote: Type.Object(
                  {},
                  { description: 'Cheermote metadata. Null if not a cheermote fragment.' },
                ),
                prefix: Type.String({ description: 'The cheermote prefix.' }),
                bits: Type.Integer({ description: 'The number of bits cheered.' }),
                tier: Type.Integer({ description: 'The cheermote tier.' }),
                emote: Type.Object(
                  {},
                  { description: 'Emote metadata. Null if not an emote fragment.' },
                ),
                id: Type.String({ description: 'The emote ID.' }),
                emote_set_id: Type.String({ description: 'The emote set ID.' }),
                owner_id: Type.String({ description: 'The ID of the emote owner.' }),
                format: Type.Array(Type.String(), { description: 'The emote formats available.' }),
                mention: Type.Object(
                  {},
                  { description: 'Mention metadata. Null if not a mention fragment.' },
                ),
                user_id: Type.String({ description: 'The mentioned user’s ID.' }),
                user_login: Type.String({ description: 'The mentioned user’s login.' }),
                user_name: Type.String({ description: 'The mentioned user’s display name.' }),
              }),
              { description: 'Ordered list of message fragments.' },
            ),
          },
          { description: 'The pinned message content.' },
        ),
        starts_at: Type.String({
          format: 'date-time',
          description: 'RFC3339 timestamp of when the message was pinned.',
        }),
        ends_at: Type.String({
          format: 'date-time',
          description: 'RFC3339 expiry timestamp. Null if pinned until stream ends.',
        }),
        updated_at: Type.String({
          format: 'date-time',
          description: 'RFC3339 timestamp of last update.',
        }),
      }),
      { description: 'Pinned messages. Empty if none pinned.' },
    ),
  },
  { ref: 'GetPinnedChatMessageResponse' },
)

export type GetPinnedChatMessageResponse = Static<typeof GetPinnedChatMessageResponseSchema>

export const UserChatColorSchema = Type.Object(
  {
    user_id: Type.String({ description: 'An ID that uniquely identifies the user.' }),
    user_login: Type.String({ description: 'The user’s login name.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    color: Type.String({
      description:
        'The Hex color code that the user uses in chat for their name. If the user hasn’t specified a color in their settings, the string is empty.',
    }),
  },
  { ref: 'UserChatColor' },
)

export type UserChatColor = Static<typeof UserChatColorSchema>

export const GetUserChatColorResponseSchema = Type.Object(
  {
    data: Type.Array(UserChatColorSchema, {
      description: 'The list of users and the color code they use for their name.',
    }),
  },
  { ref: 'GetUserChatColorResponse' },
)

export type GetUserChatColorResponse = Static<typeof GetUserChatColorResponseSchema>

export const CreateClipResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'An ID that uniquely identifies the clip.' }),
        edit_url: Type.String({
          description:
            'A URL that you can use to edit the clip’s title, identify the part of the clip to publish, and publish the clip. [Learn More](https://help.twitch.tv/s/article/how-to-use-clips)  \n  \nThe URL is valid for up to 24 hours or until the clip is published, whichever comes first.',
        }),
      }),
      { description: 'A list containing the created clip.' },
    ),
  },
  { ref: 'CreateClipResponse' },
)

export type CreateClipResponse = Static<typeof CreateClipResponseSchema>

export const CreateClipFromVODResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'An ID that uniquely identifies the clip.' }),
        edit_url: Type.String({
          description:
            'A URL you can use to edit the clip’s title, feature the clip, create a portrait version of the clip, download the clip media, and share the clip directly to third-party platforms.',
        }),
      }),
      { description: 'A list containing the created clip.' },
    ),
  },
  { ref: 'CreateClipFromVODResponse' },
)

export type CreateClipFromVODResponse = Static<typeof CreateClipFromVODResponseSchema>

export const ClipSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that uniquely identifies the clip.' }),
    url: Type.String({ description: 'A URL to the clip.' }),
    embed_url: Type.String({
      description:
        'A URL that you can use in an iframe to embed the clip (see [Embedding Video and Clips](https://dev.twitch.tv/docs/embed/video-and-clips/)).',
    }),
    broadcaster_id: Type.String({
      description: 'An ID that identifies the broadcaster that the video was clipped from.',
    }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    creator_id: Type.String({
      description: 'An ID that identifies the user that created the clip.',
    }),
    creator_name: Type.String({ description: 'The user’s display name.' }),
    video_id: Type.String({
      description:
        'An ID that identifies the video that the clip came from. This field contains an empty string if the video is not available.',
    }),
    game_id: Type.String({
      description: 'The ID of the game that was being played when the clip was created.',
    }),
    language: Type.String({
      description:
        'The ISO 639-1 two-letter language code that the broadcaster broadcasts in. For example, _en_ for English. The value is _other_ if the broadcaster uses a language that Twitch doesn’t support.',
    }),
    title: Type.String({ description: 'The title of the clip.' }),
    view_count: Type.Integer({ description: 'The number of times the clip has been viewed.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time of when the clip was created. The date and time is in RFC3339 format.',
    }),
    thumbnail_url: Type.String({ description: 'A URL to a thumbnail image of the clip.' }),
    duration: Type.Number({ description: 'The length of the clip, in seconds. Precision is 0.1.' }),
    vod_offset: Type.Union([
      Type.Integer({
        description:
          'The zero-based offset, in seconds, to where the clip starts in the video (VOD). Is **null** if the video is not available or hasn’t been created yet from the live stream (see `video_id`).  \n  \nNote that there’s a delay between when a clip is created during a broadcast and when the offset is set. During the delay period, `vod_offset` is **null**. The delay is indeterminant but is typically minutes long.',
      }),
      Type.Null(),
    ]),
    is_featured: Type.Boolean({
      description: 'A Boolean value that indicates if the clip is featured or not.',
    }),
  },
  { ref: 'Clip' },
)

export type Clip = Static<typeof ClipSchema>

export const GetClipsResponseSchema = Type.Object(
  {
    data: Type.Array(ClipSchema, {
      description:
        'The list of video clips. For clips returned by _game\\_id_ or _broadcaster\\_id_, the list is in descending order by view count. For lists returned by _id_, the list is in the same order as the input IDs.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
            }),
          ),
        },
        {
          description:
            'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetClipsResponse' },
)

export type GetClipsResponse = Static<typeof GetClipsResponseSchema>

export const GetClipsDownloadResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        clip_id: Type.String({ description: 'An ID that uniquely identifies the clip.' }),
        landscape_download_url: Type.String({
          description:
            'The landscape URL to download the clip. This field is `null` if the URL is not available.',
        }),
        portrait_download_url: Type.String({
          description:
            'The portrait URL to download the clip. This field is `null` if the URL is not available.',
        }),
      }),
      { description: 'List of clips and their download URLs.' },
    ),
  },
  { ref: 'GetClipsDownloadResponse' },
)

export type GetClipsDownloadResponse = Static<typeof GetClipsDownloadResponseSchema>

export const GetConduitsResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Conduit ID.' }),
        shard_count: Type.Integer({
          description: 'Number of shards associated with this conduit.',
        }),
      }),
      { description: 'List of information about the client’s conduits.' },
    ),
  },
  { ref: 'GetConduitsResponse' },
)

export type GetConduitsResponse = Static<typeof GetConduitsResponseSchema>

export const CreateConduitsBodySchema = Type.Object(
  {
    shard_count: Type.Integer({ description: 'The number of shards to create for this conduit.' }),
  },
  { ref: 'CreateConduitsBody' },
)

export type CreateConduitsBody = Static<typeof CreateConduitsBodySchema>

export const CreateConduitsResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Conduit ID.' }),
        shard_count: Type.Integer({ description: 'Number of shards created for this conduit.' }),
      }),
      { description: 'List of information about the client’s conduits.' },
    ),
  },
  { ref: 'CreateConduitsResponse' },
)

export type CreateConduitsResponse = Static<typeof CreateConduitsResponseSchema>

export const UpdateConduitsBodySchema = Type.Object(
  {
    id: Type.String({ description: 'Conduit ID.' }),
    shard_count: Type.Integer({ description: 'The new number of shards for this conduit.' }),
  },
  { ref: 'UpdateConduitsBody' },
)

export type UpdateConduitsBody = Static<typeof UpdateConduitsBodySchema>

export const UpdateConduitsResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Conduit ID.' }),
        shard_count: Type.Integer({
          description: 'Number of shards associated with this conduit after the update.',
        }),
      }),
      { description: 'List of information about the client’s conduits.' },
    ),
  },
  { ref: 'UpdateConduitsResponse' },
)

export type UpdateConduitsResponse = Static<typeof UpdateConduitsResponseSchema>

export const GetConduitShardsResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Shard ID.' }),
        status: Type.Union(
          [
            Type.Literal('enabled'),
            Type.Literal('webhook_callback_verification_pending'),
            Type.Literal('webhook_callback_verification_failed'),
            Type.Literal('notification_failures_exceeded'),
            Type.Literal('websocket_disconnected'),
            Type.Literal('websocket_failed_ping_pong'),
            Type.Literal('websocket_received_inbound_traffic'),
            Type.Literal('websocket_internal_error'),
            Type.Literal('websocket_network_timeout'),
            Type.Literal('websocket_network_error'),
            Type.Literal('websocket_failed_to_reconnect'),
          ],
          {
            description:
              'The shard status. The subscriber receives events only for enabled shards. Possible values are:  \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect - The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
          },
        ),
        transport: Type.Object(
          {
            method: Type.Union([Type.Literal('webhook'), Type.Literal('websocket')], {
              description:
                'The transport method. Possible values are:  \n  \n* webhook\n* websocket',
            }),
            callback: Type.Optional(
              Type.String({
                description:
                  'The callback URL where the notifications are sent. Included only if method is set to webhook.',
              }),
            ),
            session_id: Type.Optional(
              Type.String({
                description:
                  'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
              }),
            ),
            connected_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
              }),
            ),
            disconnected_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
              }),
            ),
          },
          { description: 'The transport details used to send the notifications.' },
        ),
      }),
      { description: "List of information about a conduit's shards." },
    ),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
        },
      ),
    ),
  },
  { ref: 'GetConduitShardsResponse' },
)

export type GetConduitShardsResponse = Static<typeof GetConduitShardsResponseSchema>

export const UpdateConduitShardsBodySchema = Type.Object(
  {
    conduit_id: Type.String({ description: 'Conduit ID.' }),
    shards: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Shard ID.' }),
        transport: Type.Object(
          {
            method: Type.Optional(
              Type.Union([Type.Literal('webhook'), Type.Literal('websocket')], {
                description:
                  'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
              }),
            ),
            callback: Type.Optional(
              Type.String({
                description:
                  'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See Processing an event. Specify this field only if method is set to webhook. **NOTE:** Redirects are not followed.',
              }),
            ),
            secret: Type.Optional(
              Type.String({
                description:
                  'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see Verifying the event message. Specify this field only if method is set to webhook.',
              }),
            ),
            session_id: Type.Optional(
              Type.String({
                description:
                  'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if method is set to websocket.',
              }),
            ),
          },
          {
            description:
              'The transport details that you want Twitch to use when sending you notifications.',
          },
        ),
      }),
      { description: 'List of shards to update.' },
    ),
  },
  { ref: 'UpdateConduitShardsBody' },
)

export type UpdateConduitShardsBody = Static<typeof UpdateConduitShardsBodySchema>

export const UpdateConduitShardsResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Shard ID.' }),
        status: Type.Union(
          [
            Type.Literal('enabled'),
            Type.Literal('webhook_callback_verification_pending'),
            Type.Literal('webhook_callback_verification_failed'),
            Type.Literal('notification_failures_exceeded'),
            Type.Literal('websocket_disconnected'),
            Type.Literal('websocket_failed_ping_pong'),
            Type.Literal('websocket_received_inbound_traffic'),
            Type.Literal('websocket_internal_error'),
            Type.Literal('websocket_network_timeout'),
            Type.Literal('websocket_network_error'),
            Type.Literal('websocket_failed_to_reconnect'),
          ],
          {
            description:
              'The shard status. The subscriber receives events only for enabled shards. Possible values are:   \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect — The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
          },
        ),
        transport: Type.Object(
          {
            method: Type.Union([Type.Literal('webhook'), Type.Literal('websocket')], {
              description:
                'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
            }),
            callback: Type.Optional(
              Type.String({
                description:
                  'The callback URL where the notifications are sent. Included only if method is set to webhook.',
              }),
            ),
            session_id: Type.Optional(
              Type.String({
                description:
                  'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
              }),
            ),
            connected_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
              }),
            ),
            disconnected_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
              }),
            ),
          },
          { description: 'The transport details used to send the notifications.' },
        ),
      }),
      { description: 'List of successful shard updates.' },
    ),
    errors: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Shard ID.' }),
        message: Type.String({
          description:
            "The error that occurred while updating the shard. Possible errors:   \n  \n* The length of the string in the secret field is not valid.\n* The URL in the transport's callback field is not valid. The URL must use the HTTPS protocol and the 443 port number.\n* The value specified in the method field is not valid.\n* The callback field is required if you specify the webhook transport method.\n* The session\\_id field is required if you specify the WebSocket transport method.\n* The websocket session is not connected.\n* The shard id is outside of the conduit's range.",
        }),
        code: Type.String({
          description:
            'Error codes used to represent a specific error condition while attempting to update shards.',
        }),
      }),
      { description: 'List of unsuccessful updates.' },
    ),
  },
  { ref: 'UpdateConduitShardsResponse' },
)

export type UpdateConduitShardsResponse = Static<typeof UpdateConduitShardsResponseSchema>

export const ContentClassificationLabelSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the CCL.' }),
    description: Type.String({ description: 'Localized description of the CCL.' }),
    name: Type.String({ description: 'Localized name of the CCL.' }),
  },
  { ref: 'ContentClassificationLabel' },
)

export type ContentClassificationLabel = Static<typeof ContentClassificationLabelSchema>

export const GetContentClassificationLabelsResponseSchema = Type.Object(
  {
    data: Type.Array(ContentClassificationLabelSchema, {
      description:
        'A list that contains information about the available content classification labels.',
    }),
  },
  { ref: 'GetContentClassificationLabelsResponse' },
)

export type GetContentClassificationLabelsResponse = Static<
  typeof GetContentClassificationLabelsResponseSchema
>

export const DropsEntitlementSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies the entitlement.' }),
    benefit_id: Type.String({ description: 'An ID that identifies the benefit (reward).' }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of when the entitlement was granted.',
    }),
    user_id: Type.String({
      description: 'An ID that identifies the user who was granted the entitlement.',
    }),
    game_id: Type.String({
      description:
        'An ID that identifies the game the user was playing when the reward was entitled.',
    }),
    fulfillment_status: Type.Union([Type.Literal('CLAIMED'), Type.Literal('FULFILLED')], {
      description:
        'The entitlement’s fulfillment status. Possible values are:   \n  \n* CLAIMED\n* FULFILLED',
    }),
    last_updated: Type.String({
      format: 'date-time',
      description:
        'The UTC date and time (in RFC3339 format) of when the entitlement was last updated.',
    }),
  },
  { ref: 'DropsEntitlement' },
)

export type DropsEntitlement = Static<typeof DropsEntitlementSchema>

export const GetDropsEntitlementsResponseSchema = Type.Object(
  {
    data: Type.Array(DropsEntitlementSchema, { description: 'The list of entitlements.' }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forward through the results.',
            }),
          ),
        },
        {
          description:
            'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetDropsEntitlementsResponse' },
)

export type GetDropsEntitlementsResponse = Static<typeof GetDropsEntitlementsResponseSchema>

export const UpdateDropsEntitlementsBodySchema = Type.Object(
  {
    entitlement_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of IDs that identify the entitlements to update. You may specify a maximum of 100 IDs.',
      }),
    ),
    fulfillment_status: Type.Optional(
      Type.Union([Type.Literal('CLAIMED'), Type.Literal('FULFILLED')], {
        description:
          'The fulfillment status to set the entitlements to. Possible values are:  \n  \n* CLAIMED — The user claimed the benefit.\n* FULFILLED — The developer granted the benefit that the user claimed.',
      }),
    ),
  },
  { ref: 'UpdateDropsEntitlementsBody' },
)

export type UpdateDropsEntitlementsBody = Static<typeof UpdateDropsEntitlementsBodySchema>

export const DropsEntitlementUpdatedSchema = Type.Object(
  {
    status: Type.Union(
      [
        Type.Literal('INVALID_ID'),
        Type.Literal('NOT_FOUND'),
        Type.Literal('SUCCESS'),
        Type.Literal('UNAUTHORIZED'),
        Type.Literal('UPDATE_FAILED'),
      ],
      {
        description:
          'A string that indicates whether the status of the entitlements in the `ids` field were successfully updated. Possible values are:  \n  \n* INVALID\\_ID — The entitlement IDs in the `ids` field are not valid.\n* NOT\\_FOUND — The entitlement IDs in the `ids` field were not found.\n* SUCCESS — The status of the entitlements in the `ids` field were successfully updated.\n* UNAUTHORIZED — The user or organization identified by the user access token is not authorized to update the entitlements.\n* UPDATE\\_FAILED — The update failed. These are considered transient errors and the request should be retried later.',
      },
    ),
    ids: Type.Array(Type.String(), {
      description: 'The list of entitlements that the status in the `status` field applies to.',
    }),
  },
  { ref: 'DropsEntitlementUpdated' },
)

export type DropsEntitlementUpdated = Static<typeof DropsEntitlementUpdatedSchema>

export const UpdateDropsEntitlementsResponseSchema = Type.Object(
  {
    data: Type.Array(DropsEntitlementUpdatedSchema, {
      description:
        'A list that indicates which entitlements were successfully updated and those that weren’t.',
    }),
  },
  { ref: 'UpdateDropsEntitlementsResponse' },
)

export type UpdateDropsEntitlementsResponse = Static<typeof UpdateDropsEntitlementsResponseSchema>

export const ExtensionConfigurationSegmentSchema = Type.Object(
  {
    segment: Type.Union(
      [Type.Literal('broadcaster'), Type.Literal('developer'), Type.Literal('global')],
      {
        description:
          'The type of segment. Possible values are:   \n  \n* broadcaster\n* developer\n* global',
      },
    ),
    broadcaster_id: Type.Optional(
      Type.String({
        description:
          'The ID of the broadcaster that installed the extension. The object includes this field only if the `segment` query parameter is set to developer or broadcaster.',
      }),
    ),
    content: Type.String({
      description:
        'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
    }),
    version: Type.String({
      description: 'The version number that identifies this definition of the segment’s data.',
    }),
  },
  { ref: 'ExtensionConfigurationSegment' },
)

export type ExtensionConfigurationSegment = Static<typeof ExtensionConfigurationSegmentSchema>

export const GetExtensionConfigurationSegmentResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionConfigurationSegmentSchema, {
      description:
        'The list of requested configuration segments. The list is returned in the same order that you specified the list of segments in the request.',
    }),
  },
  { ref: 'GetExtensionConfigurationSegmentResponse' },
)

export type GetExtensionConfigurationSegmentResponse = Static<
  typeof GetExtensionConfigurationSegmentResponseSchema
>

export const SetExtensionConfigurationSegmentBodySchema = Type.Object(
  {
    extension_id: Type.String({ description: 'The ID of the extension to update.' }),
    segment: Type.Union(
      [Type.Literal('broadcaster'), Type.Literal('developer'), Type.Literal('global')],
      {
        description:
          'The configuration segment to update. Possible case-sensitive values are:  \n  \n* broadcaster\n* developer\n* global',
      },
    ),
    broadcaster_id: Type.Optional(
      Type.String({
        description:
          'The ID of the broadcaster that installed the extension. Include this field only if the `segment` is set to developer or broadcaster.',
      }),
    ),
    content: Type.Optional(
      Type.String({
        description:
          'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'The version number that identifies this definition of the segment’s data. If not specified, the latest definition is updated.',
      }),
    ),
  },
  { ref: 'SetExtensionConfigurationSegmentBody' },
)

export type SetExtensionConfigurationSegmentBody = Static<
  typeof SetExtensionConfigurationSegmentBodySchema
>

export const SetExtensionRequiredConfigurationBodySchema = Type.Object(
  {
    extension_id: Type.String({ description: 'The ID of the extension to update.' }),
    extension_version: Type.String({ description: 'The version of the extension to update.' }),
    required_configuration: Type.String({
      description: 'The required\\_configuration string to use with the extension.',
    }),
  },
  { ref: 'SetExtensionRequiredConfigurationBody' },
)

export type SetExtensionRequiredConfigurationBody = Static<
  typeof SetExtensionRequiredConfigurationBodySchema
>

export const SendExtensionPubSubMessageBodySchema = Type.Object(
  {
    target: Type.Array(
      Type.Union([
        Type.Literal('broadcast'),
        Type.Literal('global'),
        Type.Literal('whisper-<user-id>'),
      ]),
      {
        description:
          'The target of the message. Possible values are:  \n  \n* broadcast\n* global\n* whisper-<user-id>\n  \nIf `is_global_broadcast` is **true**, you must set this field to global. The broadcast and global values are mutually exclusive; specify only one of them.',
      },
    ),
    broadcaster_id: Type.String({
      description:
        'The ID of the broadcaster to send the message to. Don’t include this field if `is_global_broadcast` is set to **true**.',
    }),
    is_global_broadcast: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether the message should be sent to all channels where your extension is active. Set to **true** if the message should be sent to all channels. The default is **false**.',
      }),
    ),
    message: Type.String({
      description:
        'The message to send. The message can be a plain-text string or a string-encoded JSON object. The message is limited to a maximum of 5 KB.',
    }),
  },
  { ref: 'SendExtensionPubSubMessageBody' },
)

export type SendExtensionPubSubMessageBody = Static<typeof SendExtensionPubSubMessageBodySchema>

export const ExtensionLiveChannelSchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description:
        'The ID of the broadcaster that is streaming live and has installed or activated the extension.',
    }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    game_name: Type.String({ description: 'The name of the category or game being streamed.' }),
    game_id: Type.String({ description: 'The ID of the category or game being streamed.' }),
    title: Type.String({
      description:
        'The title of the broadcaster’s stream. May be an empty string if not specified.',
    }),
  },
  { ref: 'ExtensionLiveChannel' },
)

export type ExtensionLiveChannel = Static<typeof ExtensionLiveChannelSchema>

export const GetExtensionLiveChannelsResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionLiveChannelSchema, {
      description:
        'The list of broadcasters that are streaming live and that have installed or activated the extension.',
    }),
    pagination: Type.Optional(
      Type.String({
        description:
          'This field contains the cursor used to page through the results. The field is empty if there are no more pages left to page through. Note that this field is a string compared to other endpoints that use a **Pagination** object. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      }),
    ),
  },
  { ref: 'GetExtensionLiveChannelsResponse' },
)

export type GetExtensionLiveChannelsResponse = Static<typeof GetExtensionLiveChannelsResponseSchema>

export const ExtensionSecretSchema = Type.Object(
  {
    format_version: Type.Integer({
      description: 'The version number that identifies this definition of the secret’s data.',
    }),
    secrets: Type.Array(
      Type.Object({
        content: Type.String({ description: 'The raw secret that you use with JWT encoding.' }),
        active_at: Type.String({
          format: 'date-time',
          description:
            'The UTC date and time (in RFC3339 format) that you may begin using this secret to sign a JWT.',
        }),
        expires_at: Type.String({
          format: 'date-time',
          description:
            'The UTC date and time (in RFC3339 format) that you must stop using this secret to decode a JWT.',
        }),
      }),
      { description: 'The list of secrets.' },
    ),
  },
  { ref: 'ExtensionSecret' },
)

export type ExtensionSecret = Static<typeof ExtensionSecretSchema>

export const GetExtensionSecretsResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionSecretSchema, {
      description: 'The list of shared secrets that the extension created.',
    }),
  },
  { ref: 'GetExtensionSecretsResponse' },
)

export type GetExtensionSecretsResponse = Static<typeof GetExtensionSecretsResponseSchema>

export const CreateExtensionSecretResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionSecretSchema, {
      description: 'A list that contains the newly added secrets.',
    }),
  },
  { ref: 'CreateExtensionSecretResponse' },
)

export type CreateExtensionSecretResponse = Static<typeof CreateExtensionSecretResponseSchema>

export const SendExtensionChatMessageBodySchema = Type.Object(
  {
    text: Type.String({
      description: 'The message. The message may contain a maximum of 280 characters.',
    }),
    extension_id: Type.String({
      description: 'The ID of the extension that’s sending the chat message.',
    }),
    extension_version: Type.String({ description: 'The extension’s version number.' }),
  },
  { ref: 'SendExtensionChatMessageBody' },
)

export type SendExtensionChatMessageBody = Static<typeof SendExtensionChatMessageBodySchema>

export const ExtensionIconUrlsSchema = Type.Object(
  {
    '100x100': Type.Optional(Type.String()),
    '24x24': Type.Optional(Type.String()),
    '300x200': Type.Optional(Type.String()),
  },
  {
    ref: 'ExtensionIconUrls',
    description:
      'A dictionary that contains URLs to different sizes of the default icon. The dictionary’s key identifies the icon’s size (for example, 24x24), and the dictionary’s value contains the URL to the icon.',
  },
)

export type ExtensionIconUrls = Static<typeof ExtensionIconUrlsSchema>

export const ExtensionSchema = Type.Object(
  {
    author_name: Type.String({
      description: 'The name of the user or organization that owns the extension.',
    }),
    bits_enabled: Type.Boolean({
      description:
        'A Boolean value that determines whether the extension has features that use Bits. Is **true** if the extension has features that use Bits.',
    }),
    can_install: Type.Boolean({
      description:
        'A Boolean value that determines whether a user can install the extension on their channel. Is **true** if a user can install the extension.  \n  \nTypically, this is set to **false** if the extension is currently in testing mode and requires users to be allowlisted (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Access**).',
    }),
    configuration_location: Type.Union(
      [Type.Literal('hosted'), Type.Literal('custom'), Type.Literal('none')],
      {
        description:
          "The location of where the extension’s configuration is stored. Possible values are:  \n  \n* hosted — The Extensions Configuration Service hosts the configuration.\n* custom — The Extension Backend Service (EBS) hosts the configuration.\n* none — The extension doesn't require configuration.",
      },
    ),
    description: Type.String({
      description: 'A longer description of the extension. It appears on the details page.',
    }),
    eula_tos_url: Type.String({ description: 'A URL to the extension’s Terms of Service.' }),
    has_chat_support: Type.Boolean({
      description:
        'A Boolean value that determines whether the extension can communicate with the installed channel’s chat. Is **true** if the extension can communicate with the channel’s chat room.',
    }),
    icon_url: Type.String({
      description: 'A URL to the default icon that’s displayed in the Extensions directory.',
    }),
    icon_urls: ExtensionIconUrlsSchema,
    id: Type.String({ description: 'The extension’s ID.' }),
    name: Type.String({ description: 'The extension’s name.' }),
    privacy_policy_url: Type.String({ description: 'A URL to the extension’s privacy policy.' }),
    request_identity_link: Type.Boolean({
      description:
        'A Boolean value that determines whether the extension wants to explicitly ask viewers to link their Twitch identity.',
    }),
    screenshot_urls: Type.Array(Type.String(), {
      description: 'A list of URLs to screenshots that are shown in the Extensions marketplace.',
    }),
    state: Type.Union(
      [
        Type.Literal('Approved'),
        Type.Literal('AssetsUploaded'),
        Type.Literal('Deleted'),
        Type.Literal('Deprecated'),
        Type.Literal('InReview'),
        Type.Literal('InTest'),
        Type.Literal('PendingAction'),
        Type.Literal('Rejected'),
        Type.Literal('Released'),
      ],
      {
        description:
          'The extension’s state. Possible values are:  \n  \n* Approved\n* AssetsUploaded\n* Deleted\n* Deprecated\n* InReview\n* InTest\n* PendingAction\n* Rejected\n* Released',
      },
    ),
    subscriptions_support_level: Type.Union([Type.Literal('none'), Type.Literal('optional')], {
      description:
        "Indicates whether the extension can view the user’s subscription level on the channel that the extension is installed on. Possible values are:  \n  \n* none — The extension can't view the user’s subscription level.\n* optional — The extension can view the user’s subscription level.",
    }),
    summary: Type.String({
      description:
        'A short description of the extension that streamers see when hovering over the discovery splash screen in the Extensions manager.',
    }),
    support_email: Type.String({
      description: 'The email address that users use to get support for the extension.',
    }),
    version: Type.String({ description: 'The extension’s version number.' }),
    viewer_summary: Type.String({
      description:
        'A brief description displayed on the channel to explain how the extension works.',
    }),
    views: Type.Object(
      {
        mobile: Type.Object(
          {
            viewer_url: Type.String({
              description:
                'The HTML file that is shown to viewers on mobile devices. This page is presented to viewers as a panel behind the chat area of the mobile app.',
            }),
          },
          { description: 'Describes how the extension is displayed on mobile devices.' },
        ),
        panel: Type.Object(
          {
            viewer_url: Type.String({
              description:
                'The HTML file that is shown to viewers on the channel page when the extension is activated in a Panel slot.',
            }),
            height: Type.Integer({
              description:
                'The height, in pixels, of the panel component that the extension is rendered in.',
            }),
            can_link_external_content: Type.Boolean({
              description:
                'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            }),
          },
          {
            description:
              'Describes how the extension is rendered if the extension may be activated as a panel extension.',
          },
        ),
        video_overlay: Type.Object(
          {
            viewer_url: Type.String({
              description:
                'The HTML file that is shown to viewers on the channel page when the extension is activated on the Video - Overlay slot.',
            }),
            can_link_external_content: Type.Boolean({
              description:
                'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            }),
          },
          {
            description:
              'Describes how the extension is rendered if the extension may be activated as a video-overlay extension.',
          },
        ),
        component: Type.Object(
          {
            viewer_url: Type.String({
              description:
                'The HTML file that is shown to viewers on the channel page when the extension is activated in a Video - Component slot.',
            }),
            aspect_ratio_x: Type.Integer({
              description:
                'The width value of the ratio (width : height) which determines the extension’s width, and how the extension’s iframe will resize in different video player environments.',
            }),
            aspect_ratio_y: Type.Integer({
              description:
                'The height value of the ratio (width : height) which determines the extension’s height, and how the extension’s iframe will resize in different video player environments.',
            }),
            autoscale: Type.Boolean({
              description:
                'A Boolean value that determines whether to apply CSS zoom. If **true**, a CSS zoom is applied such that the size of the extension is variable but the inner dimensions are fixed based on Scale Pixels. This allows your extension to render as if it is of fixed width and height. If **false**, the inner dimensions of the extension iframe are variable, meaning your extension must implement responsiveness.',
            }),
            scale_pixels: Type.Integer({
              description:
                'The base width, in pixels, of the extension to use when scaling (see `autoscale`). This value is ignored if `autoscale` is **false**.',
            }),
            target_height: Type.Integer({
              description:
                'The height as a percent of the maximum height of a video component extension. Values are between 1% - 100%.',
            }),
            can_link_external_content: Type.Boolean({
              description:
                'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            }),
          },
          {
            description:
              'Describes how the extension is rendered if the extension may be activated as a video-component extension.',
          },
        ),
        config: Type.Object(
          {
            viewer_url: Type.String({
              description:
                'The HTML file shown to broadcasters while they are configuring your extension within the Extension Manager.',
            }),
            can_link_external_content: Type.Boolean({
              description:
                'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            }),
          },
          {
            description:
              'Describes the view that is shown to broadcasters while they are configuring your extension within the Extension Manager.',
          },
        ),
      },
      {
        description:
          'Describes all views-related information such as how the extension is displayed on mobile devices.',
      },
    ),
    allowlisted_config_urls: Type.Array(Type.String(), {
      description:
        'Allowlisted configuration URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
    }),
    allowlisted_panel_urls: Type.Array(Type.String(), {
      description:
        'Allowlisted panel URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
    }),
  },
  { ref: 'Extension' },
)

export type Extension = Static<typeof ExtensionSchema>

export const GetExtensionsResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionSchema, {
      description: 'A list that contains the specified extension.',
    }),
  },
  { ref: 'GetExtensionsResponse' },
)

export type GetExtensionsResponse = Static<typeof GetExtensionsResponseSchema>

export const GetReleasedExtensionsResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionSchema, {
      description: 'A list that contains the specified extension.',
    }),
  },
  { ref: 'GetReleasedExtensionsResponse' },
)

export type GetReleasedExtensionsResponse = Static<typeof GetReleasedExtensionsResponseSchema>

export const ExtensionBitsProductSchema = Type.Object(
  {
    sku: Type.String({
      description: "The product's SKU. The SKU is unique across an extension's products.",
    }),
    cost: Type.Object(
      {
        amount: Type.Integer({ description: "The product's price." }),
        type: Type.Literal('bits', {
          description: 'The type of currency. Possible values are:  \n  \n* bits',
        }),
      },
      { description: "An object that contains the product's cost information." },
    ),
    in_development: Type.Boolean({
      description:
        'A Boolean value that indicates whether the product is in development. If **true**, the product is not available for public use.',
    }),
    display_name: Type.String({ description: "The product's name as displayed in the extension." }),
    expiration: Type.String({
      format: 'date-time',
      description: 'The date and time, in RFC3339 format, when the product expires.',
    }),
    is_broadcast: Type.Boolean({
      description:
        'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of an extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. Is **true** if the event is broadcast to all instances.',
    }),
  },
  { ref: 'ExtensionBitsProduct' },
)

export type ExtensionBitsProduct = Static<typeof ExtensionBitsProductSchema>

export const GetExtensionBitsProductsResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionBitsProductSchema, {
      description:
        'A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn’t created any products or they’re all expired or disabled.',
    }),
  },
  { ref: 'GetExtensionBitsProductsResponse' },
)

export type GetExtensionBitsProductsResponse = Static<typeof GetExtensionBitsProductsResponseSchema>

export const UpdateExtensionBitsProductBodySchema = Type.Object(
  {
    sku: Type.String({
      description:
        "The product's SKU. The SKU must be unique within an extension. The product's SKU cannot be changed. The SKU may contain only alphanumeric characters, dashes (-), underscores (\\_), and periods (.) and is limited to a maximum of 255 characters. No spaces.",
    }),
    cost: Type.Object(
      {
        amount: Type.Integer({ description: "The product's price." }),
        type: Type.Literal('bits', {
          description:
            'The type of currency. Possible values are:  \n  \n* bits — The minimum price is 1 and the maximum is 10000.',
        }),
      },
      { description: "An object that contains the product's cost information." },
    ),
    display_name: Type.String({
      description:
        "The product's name as displayed in the extension. The maximum length is 255 characters.",
    }),
    in_development: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that indicates whether the product is in development. Set to **true** if the product is in development and not available for public use. The default is **false**.',
      }),
    ),
    expiration: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time, in RFC3339 format, when the product expires. If not set, the product does not expire. To disable the product, set the expiration date to a date in the past.',
      }),
    ),
    is_broadcast: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of the extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. The default is **false**.',
      }),
    ),
  },
  { ref: 'UpdateExtensionBitsProductBody' },
)

export type UpdateExtensionBitsProductBody = Static<typeof UpdateExtensionBitsProductBodySchema>

export const UpdateExtensionBitsProductResponseSchema = Type.Object(
  {
    data: Type.Array(ExtensionBitsProductSchema, {
      description:
        "A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn't created any products or they're all expired or disabled.",
    }),
  },
  { ref: 'UpdateExtensionBitsProductResponse' },
)

export type UpdateExtensionBitsProductResponse = Static<
  typeof UpdateExtensionBitsProductResponseSchema
>

export const CreateEventSubSubscriptionBodySchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('automod.message.hold'),
        Type.Literal('automod.message.update'),
        Type.Literal('automod.settings.update'),
        Type.Literal('automod.terms.update'),
        Type.Literal('channel.bits.use'),
        Type.Literal('channel.update'),
        Type.Literal('channel.follow'),
        Type.Literal('channel.ad_break.begin'),
        Type.Literal('channel.chat.clear'),
        Type.Literal('channel.chat.clear_user_messages'),
        Type.Literal('channel.chat.message'),
        Type.Literal('channel.chat.message_delete'),
        Type.Literal('channel.chat.notification'),
        Type.Literal('channel.chat_settings.update'),
        Type.Literal('channel.chat.user_message_hold'),
        Type.Literal('channel.chat.user_message_update'),
        Type.Literal('channel.shared_chat.begin'),
        Type.Literal('channel.shared_chat.update'),
        Type.Literal('channel.shared_chat.end'),
        Type.Literal('channel.subscribe'),
        Type.Literal('channel.subscription.end'),
        Type.Literal('channel.subscription.gift'),
        Type.Literal('channel.subscription.message'),
        Type.Literal('channel.cheer'),
        Type.Literal('channel.raid'),
        Type.Literal('channel.ban'),
        Type.Literal('channel.unban'),
        Type.Literal('channel.unban_request.create'),
        Type.Literal('channel.unban_request.resolve'),
        Type.Literal('channel.moderate'),
        Type.Literal('channel.moderator.add'),
        Type.Literal('channel.moderator.remove'),
        Type.Literal('channel.guest_star_session.begin'),
        Type.Literal('channel.guest_star_session.end'),
        Type.Literal('channel.guest_star_guest.update'),
        Type.Literal('channel.guest_star_settings.update'),
        Type.Literal('channel.channel_points_automatic_reward_redemption.add'),
        Type.Literal('channel.channel_points_custom_reward.add'),
        Type.Literal('channel.channel_points_custom_reward.update'),
        Type.Literal('channel.channel_points_custom_reward.remove'),
        Type.Literal('channel.channel_points_custom_reward_redemption.add'),
        Type.Literal('channel.channel_points_custom_reward_redemption.update'),
        Type.Literal('channel.custom_power_up_redemption.add'),
        Type.Literal('channel.poll.begin'),
        Type.Literal('channel.poll.progress'),
        Type.Literal('channel.poll.end'),
        Type.Literal('channel.prediction.begin'),
        Type.Literal('channel.prediction.progress'),
        Type.Literal('channel.prediction.lock'),
        Type.Literal('channel.prediction.end'),
        Type.Literal('channel.suspicious_user.message'),
        Type.Literal('channel.suspicious_user.update'),
        Type.Literal('channel.vip.add'),
        Type.Literal('channel.vip.remove'),
        Type.Literal('channel.warning.acknowledge'),
        Type.Literal('channel.warning.send'),
        Type.Literal('channel.charity_campaign.donate'),
        Type.Literal('channel.charity_campaign.start'),
        Type.Literal('channel.charity_campaign.progress'),
        Type.Literal('channel.charity_campaign.stop'),
        Type.Literal('conduit.shard.disabled'),
        Type.Literal('drop.entitlement.grant'),
        Type.Literal('extension.bits_transaction.create'),
        Type.Literal('channel.goal.begin'),
        Type.Literal('channel.goal.progress'),
        Type.Literal('channel.goal.end'),
        Type.Literal('channel.hype_train.begin'),
        Type.Literal('channel.hype_train.progress'),
        Type.Literal('channel.hype_train.end'),
        Type.Literal('channel.shield_mode.begin'),
        Type.Literal('channel.shield_mode.end'),
        Type.Literal('channel.shoutout.create'),
        Type.Literal('channel.shoutout.receive'),
        Type.Literal('stream.online'),
        Type.Literal('stream.offline'),
        Type.Literal('user.authorization.grant'),
        Type.Literal('user.authorization.revoke'),
        Type.Literal('user.update'),
        Type.Literal('user.whisper.message'),
      ],
      {
        description:
          'The type of subscription to create. For a list of subscriptions that you can create, see [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types). Set this field to the value in the **Name** column of the Subscription Types table.',
      },
    ),
    version: Type.String({
      description:
        'The version number that identifies the definition of the subscription type that you want the response to use.',
    }),
    condition: Type.Object(
      {},
      {
        description:
          'A JSON object that contains the parameter values that are specific to the specified subscription type. For the object’s required and optional fields, see the subscription type’s documentation.',
      },
    ),
    transport: Type.Object(
      {
        method: Type.Union(
          [Type.Literal('webhook'), Type.Literal('websocket'), Type.Literal('conduit')],
          {
            description:
              'The transport method. Possible values are:  \n  \n* webhook\n* websocket\n* conduit',
          },
        ),
        callback: Type.Optional(
          Type.String({
            description:
              'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See [Processing an event](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#processing-an-event). Specify this field only if `method` is set to **webhook**.\n\n**NOTE**: Redirects are not followed.',
          }),
        ),
        secret: Type.Optional(
          Type.String({
            description:
              'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see [Verifying the event message](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#verifying-the-event-message). Specify this field only if `method` is set to **webhook**.',
          }),
        ),
        session_id: Type.Optional(
          Type.String({
            description:
              'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if `method` is set to **websocket**.',
          }),
        ),
        conduit_id: Type.Optional(
          Type.String({
            description:
              'An ID that identifies the conduit to send notifications to. When you create a conduit, the server returns the conduit ID. Specify this field only if `method` is set to **conduit**.',
          }),
        ),
      },
      {
        description:
          'The transport details that you want Twitch to use when sending you notifications.',
      },
    ),
  },
  { ref: 'CreateEventSubSubscriptionBody' },
)

export type CreateEventSubSubscriptionBody = Static<typeof CreateEventSubSubscriptionBodySchema>

export const EventSubSubscriptionSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies the subscription.' }),
    status: Type.Union(
      [
        Type.Literal('enabled'),
        Type.Literal('webhook_callback_verification_pending'),
        Type.Literal('webhook_callback_verification_failed'),
        Type.Literal('notification_failures_exceeded'),
        Type.Literal('authorization_revoked'),
        Type.Literal('moderator_removed'),
        Type.Literal('user_removed'),
        Type.Literal('version_removed'),
        Type.Literal('beta_maintenance'),
        Type.Literal('websocket_disconnected'),
        Type.Literal('websocket_failed_ping_pong'),
        Type.Literal('websocket_received_inbound_traffic'),
        Type.Literal('websocket_connection_unused'),
        Type.Literal('websocket_internal_error'),
        Type.Literal('websocket_network_timeout'),
        Type.Literal('websocket_network_error'),
      ],
      {
        description:
          "The subscription's status. The subscriber receives events only for **enabled** subscriptions. Possible values are:  \n  \n* enabled — The subscription is enabled.\n* webhook\\_callback\\_verification\\_pending — The subscription is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* authorization\\_revoked — The authorization was revoked for one or more users specified in the **Condition** object.\n* moderator\\_removed — The moderator that authorized the subscription is no longer one of the broadcaster's moderators.\n* user\\_removed — One of the users specified in the **Condition** object was removed.\n* version\\_removed — The subscription to subscription type and version is no longer supported.\n* beta\\_maintenance — The subscription to the beta subscription type was removed due to maintenance.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_connection\\_unused — The client failed to subscribe to events within the required time.\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.",
      },
    ),
    type: Type.Union(
      [
        Type.Literal('automod.message.hold'),
        Type.Literal('automod.message.update'),
        Type.Literal('automod.settings.update'),
        Type.Literal('automod.terms.update'),
        Type.Literal('channel.bits.use'),
        Type.Literal('channel.update'),
        Type.Literal('channel.follow'),
        Type.Literal('channel.ad_break.begin'),
        Type.Literal('channel.chat.clear'),
        Type.Literal('channel.chat.clear_user_messages'),
        Type.Literal('channel.chat.message'),
        Type.Literal('channel.chat.message_delete'),
        Type.Literal('channel.chat.notification'),
        Type.Literal('channel.chat_settings.update'),
        Type.Literal('channel.chat.user_message_hold'),
        Type.Literal('channel.chat.user_message_update'),
        Type.Literal('channel.shared_chat.begin'),
        Type.Literal('channel.shared_chat.update'),
        Type.Literal('channel.shared_chat.end'),
        Type.Literal('channel.subscribe'),
        Type.Literal('channel.subscription.end'),
        Type.Literal('channel.subscription.gift'),
        Type.Literal('channel.subscription.message'),
        Type.Literal('channel.cheer'),
        Type.Literal('channel.raid'),
        Type.Literal('channel.ban'),
        Type.Literal('channel.unban'),
        Type.Literal('channel.unban_request.create'),
        Type.Literal('channel.unban_request.resolve'),
        Type.Literal('channel.moderate'),
        Type.Literal('channel.moderator.add'),
        Type.Literal('channel.moderator.remove'),
        Type.Literal('channel.guest_star_session.begin'),
        Type.Literal('channel.guest_star_session.end'),
        Type.Literal('channel.guest_star_guest.update'),
        Type.Literal('channel.guest_star_settings.update'),
        Type.Literal('channel.channel_points_automatic_reward_redemption.add'),
        Type.Literal('channel.channel_points_custom_reward.add'),
        Type.Literal('channel.channel_points_custom_reward.update'),
        Type.Literal('channel.channel_points_custom_reward.remove'),
        Type.Literal('channel.channel_points_custom_reward_redemption.add'),
        Type.Literal('channel.channel_points_custom_reward_redemption.update'),
        Type.Literal('channel.custom_power_up_redemption.add'),
        Type.Literal('channel.poll.begin'),
        Type.Literal('channel.poll.progress'),
        Type.Literal('channel.poll.end'),
        Type.Literal('channel.prediction.begin'),
        Type.Literal('channel.prediction.progress'),
        Type.Literal('channel.prediction.lock'),
        Type.Literal('channel.prediction.end'),
        Type.Literal('channel.suspicious_user.message'),
        Type.Literal('channel.suspicious_user.update'),
        Type.Literal('channel.vip.add'),
        Type.Literal('channel.vip.remove'),
        Type.Literal('channel.warning.acknowledge'),
        Type.Literal('channel.warning.send'),
        Type.Literal('channel.charity_campaign.donate'),
        Type.Literal('channel.charity_campaign.start'),
        Type.Literal('channel.charity_campaign.progress'),
        Type.Literal('channel.charity_campaign.stop'),
        Type.Literal('conduit.shard.disabled'),
        Type.Literal('drop.entitlement.grant'),
        Type.Literal('extension.bits_transaction.create'),
        Type.Literal('channel.goal.begin'),
        Type.Literal('channel.goal.progress'),
        Type.Literal('channel.goal.end'),
        Type.Literal('channel.hype_train.begin'),
        Type.Literal('channel.hype_train.progress'),
        Type.Literal('channel.hype_train.end'),
        Type.Literal('channel.shield_mode.begin'),
        Type.Literal('channel.shield_mode.end'),
        Type.Literal('channel.shoutout.create'),
        Type.Literal('channel.shoutout.receive'),
        Type.Literal('stream.online'),
        Type.Literal('stream.offline'),
        Type.Literal('user.authorization.grant'),
        Type.Literal('user.authorization.revoke'),
        Type.Literal('user.update'),
        Type.Literal('user.whisper.message'),
      ],
      {
        description:
          "The subscription's type. See [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types).",
      },
    ),
    version: Type.String({
      description: "The version number that identifies this definition of the subscription's data.",
    }),
    condition: Type.Object(
      {},
      {
        description:
          "The subscription's parameter values. This is a string-encoded JSON object whose contents are determined by the subscription type.",
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time (in RFC3339 format) of when the subscription was created.',
    }),
    transport: Type.Object(
      {
        method: Type.Union([Type.Literal('webhook'), Type.Literal('websocket')], {
          description: 'The transport method. Possible values are:  \n  \n* webhook\n* websocket',
        }),
        callback: Type.Optional(
          Type.String({
            description:
              'The callback URL where the notifications are sent. Included only if `method` is set to **webhook**.',
          }),
        ),
        session_id: Type.Optional(
          Type.String({
            description:
              'An ID that identifies the WebSocket that notifications are sent to. Included only if `method` is set to **websocket**.',
          }),
        ),
        connected_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The UTC date and time that the WebSocket connection was established. Included only if `method` is set to **websocket**.',
          }),
        ),
        disconnected_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The UTC date and time that the WebSocket connection was lost. Included only if `method` is set to **websocket**.',
          }),
        ),
      },
      { description: 'The transport details used to send the notifications.' },
    ),
    cost: Type.Integer({
      description:
        'The amount that the subscription counts against your limit. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
    }),
  },
  { ref: 'EventSubSubscription' },
)

export type EventSubSubscription = Static<typeof EventSubSubscriptionSchema>

export const CreateEventSubSubscriptionResponseSchema = Type.Object(
  {
    data: Type.Array(EventSubSubscriptionSchema, {
      description: 'A list that contains the single subscription that you created.',
    }),
    total: Type.Integer({ description: 'The total number of subscriptions you’ve created.' }),
    total_cost: Type.Integer({
      description:
        'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
    }),
    max_total_cost: Type.Integer({
      description:
        'The maximum total cost that you’re allowed to incur for all subscriptions you create.',
    }),
  },
  { ref: 'CreateEventSubSubscriptionResponse' },
)

export type CreateEventSubSubscriptionResponse = Static<
  typeof CreateEventSubSubscriptionResponseSchema
>

export const GetEventSubSubscriptionsResponseSchema = Type.Object(
  {
    data: Type.Array(EventSubSubscriptionSchema, {
      description:
        "The list of subscriptions. The list is ordered by the oldest subscription first. The list is empty if the client hasn't created subscriptions or there are no subscriptions that match the specified filter criteria.",
    }),
    total: Type.Integer({ description: "The total number of subscriptions that you've created." }),
    total_cost: Type.Integer({
      description:
        'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
    }),
    max_total_cost: Type.Integer({
      description:
        "The maximum total cost that you're allowed to incur for all subscriptions that you create.",
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description: 'The cursor value that you set the _after_ query parameter to.',
            }),
          ),
        },
        {
          description:
            'An object that contains the cursor used to get the next page of subscriptions. The object is empty if there are no more pages to get. The number of subscriptions returned per page is undertermined.',
        },
      ),
    ),
  },
  { ref: 'GetEventSubSubscriptionsResponse' },
)

export type GetEventSubSubscriptionsResponse = Static<typeof GetEventSubSubscriptionsResponseSchema>

export const GameSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies the category or game.' }),
    name: Type.String({ description: 'The category’s or game’s name.' }),
    box_art_url: Type.String({
      description:
        'A URL to the category’s or game’s box art. You must replace the `{width}x{height}` placeholder with the size of image you want.',
    }),
    igdb_id: Type.String({
      description:
        'The ID that [IGDB](https://www.igdb.com/) uses to identify this game. If the IGDB ID is not available to Twitch, this field is set to an empty string.',
    }),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const GetTopGamesResponseSchema = Type.Object(
  {
    data: Type.Array(GameSchema, {
      description:
        'The list of broadcasts. The broadcasts are sorted by the number of viewers, with the most popular first.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ or _before_ query parameter to get the next or previous page of results.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetTopGamesResponse' },
)

export type GetTopGamesResponse = Static<typeof GetTopGamesResponseSchema>

export const GetGamesResponseSchema = Type.Object(
  {
    data: Type.Array(GameSchema, {
      description:
        'The list of categories and games. The list is empty if the specified categories and games weren’t found.',
    }),
  },
  { ref: 'GetGamesResponse' },
)

export type GetGamesResponse = Static<typeof GetGamesResponseSchema>

export const CreatorGoalSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies this goal.' }),
    broadcaster_id: Type.String({
      description: 'An ID that identifies the broadcaster that created the goal.',
    }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    type: Type.Union(
      [
        Type.Literal('follower'),
        Type.Literal('subscription'),
        Type.Literal('subscription_count'),
        Type.Literal('new_subscription'),
        Type.Literal('new_subscription_count'),
        Type.Literal('new_bit'),
        Type.Literal('new_cheerer'),
      ],
      {
        description:
          'The type of goal. Possible values are:   \n  \n* follower — The goal is to increase followers.\n* subscription — The goal is to increase subscriptions. This type shows the net increase or decrease in tier points associated with the subscriptions.\n* subscription\\_count — The goal is to increase subscriptions. This type shows the net increase or decrease in the number of subscriptions.\n* new\\_subscription — The goal is to increase subscriptions. This type shows only the net increase in tier points associated with the subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_subscription\\_count — The goal is to increase subscriptions. This type shows only the net increase in the number of subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_bit — The goal is to increase the amount of Bits used on the channel.\n* new\\_cheerer — The goal is to increase the amount of unique Cheerers on to Cheer on the channel.',
      },
    ),
    description: Type.String({
      description: 'A description of the goal. Is an empty string if not specified.',
    }),
    current_amount: Type.Integer({
      description:
        "The goal’s current value.  \n  \nThe goal’s `type` determines how this value is increased or decreased.   \n  \n* If `type` is follower, this field is set to the broadcaster's current number of followers. This number increases with new followers and decreases when users unfollow the broadcaster.\n* If `type` is subscription, this field is increased and decreased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased or decreased by 2, not 1.\n* If `type` is subscription\\_count, this field is increased by 1 for each new subscription and decreased by 1 for each user that unsubscribes.\n* If `type` is new\\_subscription, this field is increased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased by 2, not 1.\n* If `type` is new\\_subscription\\_count, this field is increased by 1 for each new subscription.",
    }),
    target_amount: Type.Integer({
      description:
        'The goal’s target value. For example, if the broadcaster has 200 followers before creating the goal, and their goal is to double that number, this field is set to 400.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The UTC date and time (in RFC3339 format) that the broadcaster created the goal.',
    }),
  },
  { ref: 'CreatorGoal' },
)

export type CreatorGoal = Static<typeof CreatorGoalSchema>

export const GetCreatorGoalsResponseSchema = Type.Object(
  {
    data: Type.Array(CreatorGoalSchema, {
      description: 'The list of goals. The list is empty if the broadcaster hasn’t created goals.',
    }),
  },
  { ref: 'GetCreatorGoalsResponse' },
)

export type GetCreatorGoalsResponse = Static<typeof GetCreatorGoalsResponseSchema>

export const GetChannelGuestStarSettingsResponseSchema = Type.Object(
  {
    is_moderator_send_live_enabled: Type.Boolean({
      description:
        'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
    }),
    slot_count: Type.Integer({
      description:
        'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
    }),
    is_browser_source_audio_enabled: Type.Boolean({
      description:
        'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
    }),
    group_layout: Type.Union([Type.Literal('TILED_LAYOUT'), Type.Literal('SCREENSHARE_LAYOUT')], {
      description:
        'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.',
    }),
    browser_source_token: Type.String({
      description: 'View only token to generate browser source URLs',
    }),
  },
  { ref: 'GetChannelGuestStarSettingsResponse' },
)

export type GetChannelGuestStarSettingsResponse = Static<
  typeof GetChannelGuestStarSettingsResponseSchema
>

export const UpdateChannelGuestStarSettingsBodySchema = Type.Object(
  {
    is_moderator_send_live_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
      }),
    ),
    slot_count: Type.Optional(
      Type.Integer({
        description:
          'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
      }),
    ),
    is_browser_source_audio_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
      }),
    ),
    group_layout: Type.Optional(
      Type.Union(
        [
          Type.Literal('TILED_LAYOUT'),
          Type.Literal('SCREENSHARE_LAYOUT'),
          Type.Literal('HORIZONTAL_LAYOUT'),
          Type.Literal('VERTICAL_LAYOUT'),
        ],
        {
          description:
            'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
        },
      ),
    ),
    regenerate_browser_sources: Type.Optional(
      Type.Boolean({
        description:
          'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
      }),
    ),
  },
  { ref: 'UpdateChannelGuestStarSettingsBody' },
)

export type UpdateChannelGuestStarSettingsBody = Static<
  typeof UpdateChannelGuestStarSettingsBodySchema
>

export const GuestSchema = Type.Object(
  {
    slot_id: Type.String({
      description:
        'ID representing this guest’s slot assignment.   \n  \n* Host is always in slot "0"\n* Guests are assigned the following consecutive IDs (e.g, "1", "2", "3", etc)\n* Screen Share is represented as a special guest with the ID "SCREENSHARE"\n* The identifier here matches the ID referenced in browser source links used in broadcasting software.',
    }),
    is_live: Type.Boolean({
      description:
        'Flag determining whether or not the guest is visible in the browser source in the host’s streaming software.',
    }),
    user_id: Type.String({ description: 'User ID of the guest assigned to this slot.' }),
    user_display_name: Type.String({
      description: 'Display name of the guest assigned to this slot.',
    }),
    user_login: Type.String({ description: 'Login of the guest assigned to this slot.' }),
    volume: Type.Integer({
      description: 'Value from 0 to 100 representing the host’s volume setting for this guest.',
    }),
    assigned_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when this guest was assigned a slot in the session.',
    }),
    audio_settings: Type.Object(
      {
        is_host_enabled: Type.Boolean({
          description:
            'Flag determining whether the host is allowing the guest’s audio to be seen or heard within the session.',
        }),
        is_guest_enabled: Type.Boolean({
          description:
            'Flag determining whether the guest is allowing their audio to be transmitted to the session.',
        }),
        is_available: Type.Boolean({
          description:
            'Flag determining whether the guest has an appropriate audio device available to be transmitted to the session.',
        }),
      },
      { description: 'Information about the guest’s audio settings' },
    ),
    video_settings: Type.Object(
      {
        is_host_enabled: Type.Boolean({
          description:
            'Flag determining whether the host is allowing the guest’s video to be seen or heard within the session.',
        }),
        is_guest_enabled: Type.Boolean({
          description:
            'Flag determining whether the guest is allowing their video to be transmitted to the session.',
        }),
        is_available: Type.Boolean({
          description:
            'Flag determining whether the guest has an appropriate video device available to be transmitted to the session.',
        }),
      },
      { description: 'Information about the guest’s video settings' },
    ),
  },
  { ref: 'Guest' },
)

export type Guest = Static<typeof GuestSchema>

export const GuestStarSessionSchema = Type.Object(
  {
    id: Type.String({ description: 'ID uniquely representing the Guest Star session.' }),
    guests: Type.Array(GuestSchema, {
      description: 'List of guests currently interacting with the Guest Star session.',
    }),
  },
  { ref: 'GuestStarSession' },
)

export type GuestStarSession = Static<typeof GuestStarSessionSchema>

export const GetGuestStarSessionResponseSchema = Type.Object(
  { data: Type.Array(GuestStarSessionSchema, { description: 'Summary of the session details' }) },
  { ref: 'GetGuestStarSessionResponse' },
)

export type GetGuestStarSessionResponse = Static<typeof GetGuestStarSessionResponseSchema>

export const CreateGuestStarSessionResponseSchema = Type.Object(
  { data: Type.Array(GuestStarSessionSchema, { description: 'Summary of the session details.' }) },
  { ref: 'CreateGuestStarSessionResponse' },
)

export type CreateGuestStarSessionResponse = Static<typeof CreateGuestStarSessionResponseSchema>

export const EndGuestStarSessionResponseSchema = Type.Object(
  {
    data: Type.Array(GuestStarSessionSchema, {
      description: 'Summary of the session details when the session was ended.',
    }),
  },
  { ref: 'EndGuestStarSessionResponse' },
)

export type EndGuestStarSessionResponse = Static<typeof EndGuestStarSessionResponseSchema>

export const GuestStarInviteSchema = Type.Object(
  {
    user_id: Type.String({ description: 'Twitch User ID corresponding to the invited guest' }),
    invited_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when this user was invited to the session.',
    }),
    status: Type.String({
      description:
        'Status representing the invited user’s join state. Can be one of the following:   \n  \n* `INVITED`: The user has been invited to the session but has not acknowledged it.\n* `ACCEPTED`: The invited user has acknowledged the invite and joined the waiting room, but may still be setting up their media devices or otherwise preparing to join the call.\n* `READY`: The invited user has signaled they are ready to join the call from the waiting room.',
    }),
    is_video_enabled: Type.Boolean({
      description:
        'Flag signaling that the invited user has chosen to disable their local video device. The user has hidden themselves, but they may choose to reveal their video feed upon joining the session.',
    }),
    is_audio_enabled: Type.Boolean({
      description:
        'Flag signaling that the invited user has chosen to disable their local audio device. The user has muted themselves, but they may choose to unmute their audio feed upon joining the session.',
    }),
    is_video_available: Type.Boolean({
      description: 'Flag signaling that the invited user has a video device available for sharing.',
    }),
    is_audio_available: Type.Boolean({
      description:
        'Flag signaling that the invited user has an audio device available for sharing.',
    }),
  },
  { ref: 'GuestStarInvite' },
)

export type GuestStarInvite = Static<typeof GuestStarInviteSchema>

export const GetGuestStarInvitesResponseSchema = Type.Object(
  {
    data: Type.Array(GuestStarInviteSchema, {
      description:
        'A list of invite objects describing the invited user as well as their ready status.',
    }),
  },
  { ref: 'GetGuestStarInvitesResponse' },
)

export type GetGuestStarInvitesResponse = Static<typeof GetGuestStarInvitesResponseSchema>

export const GetHypeTrainStatusResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        current: Type.Object(
          {
            id: Type.String({ description: 'The Hype Train ID.' }),
            broadcaster_user_id: Type.String({ description: 'The broadcaster ID.' }),
            broadcaster_user_login: Type.String({ description: 'The broadcaster login.' }),
            broadcaster_user_name: Type.String({ description: 'The broadcaster display name.' }),
            level: Type.Integer({ description: 'The current level of the Hype Train.' }),
            total: Type.Integer({ description: 'Total points contributed to the Hype Train.' }),
            progress: Type.Integer({
              description:
                'The number of points contributed to the Hype Train at the current level.',
            }),
            goal: Type.Integer({
              description: 'The number of points required to reach the next level.',
            }),
            top_contributions: Type.Array(
              Type.Object({
                user_id: Type.String({
                  description: 'The ID of the user that made the contribution.',
                }),
                user_login: Type.String({ description: 'The user’s login name.' }),
                user_name: Type.String({ description: 'The user’s display name.' }),
                type: Type.Union(
                  [Type.Literal('treasure'), Type.Literal('golden_kappa'), Type.Literal('regular')],
                  {
                    description:
                      'The type of the Hype Train. Possible values are:   \n  \n* **treasure**\n* **golden\\_kappa**\n* **regular**\n  \n[Learn More](https://help.twitch.tv/s/article/hype-train-guide#special)',
                  },
                ),
                total: Type.Integer({
                  description: 'The total number of points contributed for the type.',
                }),
                shared_train_participants: Type.Array(
                  Type.Object({
                    broadcaster_user_id: Type.String({ description: 'The broadcaster ID.' }),
                    broadcaster_user_login: Type.String({ description: 'The broadcaster login.' }),
                    broadcaster_user_name: Type.String({
                      description: 'The broadcaster display name.',
                    }),
                  }),
                  {
                    description:
                      'A list containing the broadcasters participating in the shared Hype Train. Null if the Hype Train is not shared.',
                  },
                ),
                started_at: Type.String({
                  format: 'date-time',
                  description: 'The time when the Hype Train started.',
                }),
                expires_at: Type.String({
                  format: 'date-time',
                  description:
                    'The time when the Hype Train expires. The expiration is extended when the Hype Train reaches a new level.',
                }),
                is_shared_train: Type.Boolean({
                  description:
                    'Indicates if the Hype Train is shared. When true, shared\\_train\\_participants will contain the list of broadcasters the train is shared with.',
                }),
              }),
              { description: 'The contributors with the most points contributed.' },
            ),
          },
          {
            description:
              'An object describing the current Hype Train. Null if a Hype Train is not active.',
          },
        ),
      }),
      { description: 'A list that contains information related to the channel’s Hype Train.' },
    ),
    all_time_high: Type.Object(
      {
        level: Type.Integer({ description: 'The level of the record Hype Train.' }),
        total: Type.Integer({ description: 'Total points contributed to the record Hype Train.' }),
        achieved_at: Type.String({
          format: 'date-time',
          description: 'The time when the record was achieved.',
        }),
      },
      {
        description:
          'An object with information about the channel’s Hype Train records. Null if a Hype Train has not occurred.',
      },
    ),
    shared_all_time_high: Type.Object(
      {
        level: Type.Integer({ description: 'The level of the record Hype Train.' }),
        total: Type.Integer({ description: 'Total points contributed to the record Hype Train.' }),
        achieved_at: Type.String({
          format: 'date-time',
          description: 'The time when the record was achieved.',
        }),
      },
      {
        description:
          'An object with information about the channel’s shared Hype Train records. Null if a Hype Train has not occurred.',
      },
    ),
  },
  { ref: 'GetHypeTrainStatusResponse' },
)

export type GetHypeTrainStatusResponse = Static<typeof GetHypeTrainStatusResponseSchema>

export const CheckAutoModStatusBodySchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        msg_id: Type.String({
          description:
            'A caller-defined ID used to correlate this message with the same message in the response.',
        }),
        msg_text: Type.String({ description: 'The message to check.' }),
      }),
      {
        description:
          'The list of messages to check. The list must contain at least one message and may contain up to a maximum of 100 messages.',
      },
    ),
  },
  { ref: 'CheckAutoModStatusBody' },
)

export type CheckAutoModStatusBody = Static<typeof CheckAutoModStatusBodySchema>

export const AutoModStatusSchema = Type.Object(
  {
    msg_id: Type.String({ description: 'The caller-defined ID passed in the request.' }),
    is_permitted: Type.Boolean({
      description:
        'A Boolean value that indicates whether Twitch would approve the message for chat or hold it for moderator review or block it from chat. Is **true** if Twitch would approve the message; otherwise, **false** if Twitch would hold the message for moderator review or block it from chat.',
    }),
  },
  { ref: 'AutoModStatus' },
)

export type AutoModStatus = Static<typeof AutoModStatusSchema>

export const CheckAutoModStatusResponseSchema = Type.Object(
  {
    data: Type.Array(AutoModStatusSchema, {
      description: 'The list of messages and whether Twitch would approve them for chat.',
    }),
  },
  { ref: 'CheckAutoModStatusResponse' },
)

export type CheckAutoModStatusResponse = Static<typeof CheckAutoModStatusResponseSchema>

export const ManageHeldAutoModMessagesBodySchema = Type.Object(
  {
    user_id: Type.String({
      description:
        'The moderator who is approving or denying the held message. This ID must match the user ID in the access token.',
    }),
    msg_id: Type.String({ description: 'The ID of the message to allow or deny.' }),
    action: Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
      description:
        'The action to take for the message. Possible values are:  \n  \n* ALLOW\n* DENY',
    }),
  },
  { ref: 'ManageHeldAutoModMessagesBody' },
)

export type ManageHeldAutoModMessagesBody = Static<typeof ManageHeldAutoModMessagesBodySchema>

export const AutoModSettingsSchema = Type.Object(
  {
    broadcaster_id: Type.String({ description: 'The broadcaster’s ID.' }),
    moderator_id: Type.String({ description: 'The moderator’s ID.' }),
    overall_level: Type.Union([
      Type.Integer({
        description:
          'The default AutoMod level for the broadcaster. This field is **null** if the broadcaster has set one or more of the individual settings.',
      }),
      Type.Null(),
    ]),
    disability: Type.Integer({
      description: 'The Automod level for discrimination against disability.',
    }),
    aggression: Type.Integer({
      description: 'The Automod level for hostility involving aggression.',
    }),
    sexuality_sex_or_gender: Type.Integer({
      description: 'The AutoMod level for discrimination based on sexuality, sex, or gender.',
    }),
    misogyny: Type.Integer({ description: 'The Automod level for discrimination against women.' }),
    bullying: Type.Integer({
      description: 'The Automod level for hostility involving name calling or insults.',
    }),
    swearing: Type.Integer({ description: 'The Automod level for profanity.' }),
    race_ethnicity_or_religion: Type.Integer({
      description: 'The Automod level for racial discrimination.',
    }),
    sex_based_terms: Type.Integer({ description: 'The Automod level for sexual content.' }),
  },
  { ref: 'AutoModSettings' },
)

export type AutoModSettings = Static<typeof AutoModSettingsSchema>

export const GetAutoModSettingsResponseSchema = Type.Object(
  {
    data: Type.Array(AutoModSettingsSchema, {
      description:
        'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
    }),
  },
  { ref: 'GetAutoModSettingsResponse' },
)

export type GetAutoModSettingsResponse = Static<typeof GetAutoModSettingsResponseSchema>

export const UpdateAutoModSettingsBodySchema = Type.Object(
  {
    aggression: Type.Optional(
      Type.Integer({ description: 'The Automod level for hostility involving aggression.' }),
    ),
    bullying: Type.Optional(
      Type.Integer({
        description: 'The Automod level for hostility involving name calling or insults.',
      }),
    ),
    disability: Type.Optional(
      Type.Integer({ description: 'The Automod level for discrimination against disability.' }),
    ),
    misogyny: Type.Optional(
      Type.Integer({ description: 'The Automod level for discrimination against women.' }),
    ),
    overall_level: Type.Optional(
      Type.Integer({ description: 'The default AutoMod level for the broadcaster.' }),
    ),
    race_ethnicity_or_religion: Type.Optional(
      Type.Integer({ description: 'The Automod level for racial discrimination.' }),
    ),
    sex_based_terms: Type.Optional(
      Type.Integer({ description: 'The Automod level for sexual content.' }),
    ),
    sexuality_sex_or_gender: Type.Optional(
      Type.Integer({
        description: 'The AutoMod level for discrimination based on sexuality, sex, or gender.',
      }),
    ),
    swearing: Type.Optional(Type.Integer({ description: 'The Automod level for profanity.' })),
  },
  { ref: 'UpdateAutoModSettingsBody' },
)

export type UpdateAutoModSettingsBody = Static<typeof UpdateAutoModSettingsBodySchema>

export const UpdateAutoModSettingsResponseSchema = Type.Object(
  {
    data: Type.Array(AutoModSettingsSchema, {
      description:
        'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
    }),
  },
  { ref: 'UpdateAutoModSettingsResponse' },
)

export type UpdateAutoModSettingsResponse = Static<typeof UpdateAutoModSettingsResponseSchema>

export const BannedUserSchema = Type.Object(
  {
    user_id: Type.String({ description: 'The ID of the banned user.' }),
    user_login: Type.String({ description: 'The banned user’s login name.' }),
    user_name: Type.String({ description: 'The banned user’s display name.' }),
    expires_at: Type.String({
      format: 'date-time',
      description:
        'The UTC date and time (in RFC3339 format) of when the timeout expires, or an empty string if the user is permanently banned.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of when the user was banned.',
    }),
    reason: Type.String({
      description:
        'The reason the user was banned or put in a timeout if the moderator provided one.',
    }),
    moderator_id: Type.String({
      description: 'The ID of the moderator that banned the user or put them in a timeout.',
    }),
    moderator_login: Type.String({ description: 'The moderator’s login name.' }),
    moderator_name: Type.String({ description: 'The moderator’s display name.' }),
  },
  { ref: 'BannedUser' },
)

export type BannedUser = Static<typeof BannedUserSchema>

export const GetBannedUsersResponseSchema = Type.Object(
  {
    data: Type.Array(BannedUserSchema, {
      description: 'The list of users that were banned or put in a timeout.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetBannedUsersResponse' },
)

export type GetBannedUsersResponse = Static<typeof GetBannedUsersResponseSchema>

export const BanUserBodySchema = Type.Object(
  {
    data: Type.Object(
      {
        user_id: Type.String({ description: 'The ID of the user to ban or put in a timeout.' }),
        duration: Type.Optional(
          Type.Integer({
            description:
              'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
          }),
        ),
        reason: Type.Optional(
          Type.String({
            description:
              'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
          }),
        ),
      },
      { description: 'Identifies the user and type of ban.' },
    ),
  },
  { ref: 'BanUserBody' },
)

export type BanUserBody = Static<typeof BanUserBodySchema>

export const BanUserResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        broadcaster_id: Type.String({
          description: 'The broadcaster whose chat room the user was banned from chatting in.',
        }),
        moderator_id: Type.String({
          description: 'The moderator that banned or put the user in the timeout.',
        }),
        user_id: Type.String({ description: 'The user that was banned or put in a timeout.' }),
        created_at: Type.String({
          format: 'date-time',
          description:
            'The UTC date and time (in RFC3339 format) that the ban or timeout was placed.',
        }),
        end_time: Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The UTC date and time (in RFC3339 format) that the timeout will end. Is **null** if the user was banned instead of being put in a timeout.',
          }),
          Type.Null(),
        ]),
      }),
      { description: 'A list that contains the user you successfully banned or put in a timeout.' },
    ),
  },
  { ref: 'BanUserResponse' },
)

export type BanUserResponse = Static<typeof BanUserResponseSchema>

export const GetUnbanRequestsResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Unban request ID.' }),
        broadcaster_id: Type.String({
          description: 'User ID of broadcaster whose channel is receiving the unban request.',
        }),
        broadcaster_name: Type.String({ description: "The broadcaster's display name." }),
        broadcaster_login: Type.String({ description: "The broadcaster's login name." }),
        moderator_id: Type.String({
          description: 'User ID of moderator who approved/denied the request.',
        }),
        moderator_login: Type.String({ description: "The moderator's login name." }),
        moderator_name: Type.String({ description: "The moderator's display name." }),
        user_id: Type.String({
          description: 'User ID of the requestor who is asking for an unban.',
        }),
        user_login: Type.String({ description: "The user's login name." }),
        user_name: Type.String({ description: "The user's display name." }),
        text: Type.String({ description: 'Text of the request from the requesting user.' }),
        status: Type.String({
          description:
            'Status of the request. One of:  \n  \n* pending\n* approved\n* denied\n* acknowledged\n* canceled',
        }),
        created_at: Type.String({
          format: 'date-time',
          description: 'Timestamp of when the unban request was created.',
        }),
        resolved_at: Type.String({
          format: 'date-time',
          description: 'Timestamp of when moderator/broadcaster approved or denied the request.',
        }),
        resolution_text: Type.String({
          description: 'Text input by the resolver (moderator) of the unban. request',
        }),
      }),
      { description: "A list that contains information about the channel's unban requests." },
    ),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
        },
      ),
    ),
  },
  { ref: 'GetUnbanRequestsResponse' },
)

export type GetUnbanRequestsResponse = Static<typeof GetUnbanRequestsResponseSchema>

export const ResolveUnbanRequestsResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Unban request ID.' }),
        broadcaster_id: Type.String({
          description: 'User ID of broadcaster whose channel is receiving the unban request.',
        }),
        broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
        broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
        moderator_id: Type.String({
          description: 'User ID of moderator who approved/denied the request.',
        }),
        moderator_login: Type.String({ description: 'The moderator’s login name.' }),
        moderator_name: Type.String({ description: 'The moderator’s display name.' }),
        user_id: Type.String({
          description: 'User ID of the requestor who is asking for an unban.',
        }),
        user_login: Type.String({ description: 'The user’s login name.' }),
        user_name: Type.String({ description: 'The user’s display name.' }),
        text: Type.String({ description: 'Text of the request from the requesting user.' }),
        status: Type.String({
          description: 'Status of the request. One of:   \n  \n* approved\n* denied',
        }),
        created_at: Type.String({
          format: 'date-time',
          description: 'Timestamp of when the unban request was created.',
        }),
        resolved_at: Type.String({
          format: 'date-time',
          description: 'Timestamp of when moderator/broadcaster approved or denied the request.',
        }),
        resolution_text: Type.String({
          description: 'Text input by the resolver (moderator) of the unban request.',
        }),
      }),
      { description: '' },
    ),
  },
  { ref: 'ResolveUnbanRequestsResponse' },
)

export type ResolveUnbanRequestsResponse = Static<typeof ResolveUnbanRequestsResponseSchema>

export const BlockedTermSchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description: 'The broadcaster that owns the list of blocked terms.',
    }),
    moderator_id: Type.String({
      description:
        'The moderator that blocked the word or phrase from being used in the broadcaster’s chat room.',
    }),
    id: Type.String({ description: 'An ID that identifies this blocked term.' }),
    text: Type.String({ description: 'The blocked word or phrase.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) that the term was blocked.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The UTC date and time (in RFC3339 format) that the term was updated.  \n  \nWhen the term is added, this timestamp is the same as `created_at`. The timestamp changes as AutoMod continues to deny the term.',
    }),
    expires_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The UTC date and time (in RFC3339 format) that the blocked term is set to expire. After the block expires, users may use the term in the broadcaster’s chat room.  \n  \nThis field is **null** if the term was added manually or was permanently blocked by AutoMod.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'BlockedTerm' },
)

export type BlockedTerm = Static<typeof BlockedTermSchema>

export const GetBlockedTermsResponseSchema = Type.Object(
  {
    data: Type.Array(BlockedTermSchema, {
      description:
        'The list of blocked terms. The list is in descending order of when they were created (see the `created_at` timestamp).',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetBlockedTermsResponse' },
)

export type GetBlockedTermsResponse = Static<typeof GetBlockedTermsResponseSchema>

export const AddBlockedTermBodySchema = Type.Object(
  {
    text: Type.String({
      description:
        'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
    }),
  },
  { ref: 'AddBlockedTermBody' },
)

export type AddBlockedTermBody = Static<typeof AddBlockedTermBodySchema>

export const AddBlockedTermResponseSchema = Type.Object(
  {
    data: Type.Array(BlockedTermSchema, {
      description: 'A list that contains the single blocked term that the broadcaster added.',
    }),
  },
  { ref: 'AddBlockedTermResponse' },
)

export type AddBlockedTermResponse = Static<typeof AddBlockedTermResponseSchema>

export const GetModeratedChannelsResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        broadcaster_id: Type.String({
          description: 'An ID that uniquely identifies the channel this user can moderate.',
        }),
        broadcaster_login: Type.String({ description: 'The channel’s login name.' }),
        broadcaster_name: Type.String({ description: 'The channels’ display name.' }),
      }),
      { description: 'The list of channels that the user has moderator privileges in.' },
    ),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.',
        },
      ),
    ),
  },
  { ref: 'GetModeratedChannelsResponse' },
)

export type GetModeratedChannelsResponse = Static<typeof GetModeratedChannelsResponseSchema>

export const UserModeratorSchema = Type.Object(
  {
    user_id: Type.String({
      description: 'The ID of the user that has permission to moderate the broadcaster’s channel.',
    }),
    user_login: Type.String({ description: 'The user’s login name.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
  },
  { ref: 'UserModerator' },
)

export type UserModerator = Static<typeof UserModeratorSchema>

export const GetModeratorsResponseSchema = Type.Object(
  {
    data: Type.Array(UserModeratorSchema, { description: 'The list of moderators.' }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetModeratorsResponse' },
)

export type GetModeratorsResponse = Static<typeof GetModeratorsResponseSchema>

export const UserVipSchema = Type.Object(
  {
    user_id: Type.String({ description: 'An ID that uniquely identifies the VIP user.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    user_login: Type.String({ description: 'The user’s login name.' }),
  },
  { ref: 'UserVip' },
)

export type UserVip = Static<typeof UserVipSchema>

export const GetVIPsResponseSchema = Type.Object(
  {
    data: Type.Array(UserVipSchema, {
      description: 'The list of VIPs. The list is empty if the broadcaster doesn’t have VIP users.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetVIPsResponse' },
)

export type GetVIPsResponse = Static<typeof GetVIPsResponseSchema>

export const UpdateShieldModeStatusBodySchema = Type.Object(
  {
    is_active: Type.Boolean({
      description:
        'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
    }),
  },
  { ref: 'UpdateShieldModeStatusBody' },
)

export type UpdateShieldModeStatusBody = Static<typeof UpdateShieldModeStatusBodySchema>

export const UpdateShieldModeStatusResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        is_active: Type.Boolean({
          description:
            'A Boolean value that determines whether Shield Mode is active. Is **true** if Shield Mode is active; otherwise, **false**.',
        }),
        moderator_id: Type.String({
          description: 'An ID that identifies the moderator that last activated Shield Mode.',
        }),
        moderator_login: Type.String({ description: 'The moderator’s login name.' }),
        moderator_name: Type.String({ description: 'The moderator’s display name.' }),
        last_activated_at: Type.String({
          format: 'date-time',
          description:
            'The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated.',
        }),
      }),
      {
        description:
          'A list that contains a single object with the broadcaster’s updated Shield Mode status.',
      },
    ),
  },
  { ref: 'UpdateShieldModeStatusResponse' },
)

export type UpdateShieldModeStatusResponse = Static<typeof UpdateShieldModeStatusResponseSchema>

export const GetShieldModeStatusResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        is_active: Type.Boolean({
          description:
            'A Boolean value that determines whether Shield Mode is active. Is **true** if the broadcaster activated Shield Mode; otherwise, **false**.',
        }),
        moderator_id: Type.String({
          description:
            'An ID that identifies the moderator that last activated Shield Mode. Is an empty string if Shield Mode hasn’t been previously activated.',
        }),
        moderator_login: Type.String({
          description:
            'The moderator’s login name. Is an empty string if Shield Mode hasn’t been previously activated.',
        }),
        moderator_name: Type.String({
          description:
            'The moderator’s display name. Is an empty string if Shield Mode hasn’t been previously activated.',
        }),
        last_activated_at: Type.String({
          format: 'date-time',
          description:
            'The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated. Is an empty string if Shield Mode hasn’t been previously activated.',
        }),
      }),
      {
        description:
          'A list that contains a single object with the broadcaster’s Shield Mode status.',
      },
    ),
  },
  { ref: 'GetShieldModeStatusResponse' },
)

export type GetShieldModeStatusResponse = Static<typeof GetShieldModeStatusResponseSchema>

export const WarnChatUserBodySchema = Type.Object(
  {
    data: Type.Object(
      {
        user_id: Type.String({ description: 'The ID of the twitch user to be warned.' }),
        reason: Type.String({ description: 'A custom reason for the warning. **Max 500 chars.**' }),
      },
      { description: 'A list that contains information about the warning.' },
    ),
  },
  { ref: 'WarnChatUserBody' },
)

export type WarnChatUserBody = Static<typeof WarnChatUserBodySchema>

export const WarnChatUserResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        broadcaster_id: Type.String({
          description: 'The ID of the channel in which the warning will take effect.',
        }),
        user_id: Type.String({ description: 'The ID of the warned user.' }),
        moderator_id: Type.String({ description: 'The ID of the user who applied the warning.' }),
        reason: Type.String({ description: 'The reason provided for warning.' }),
      }),
      { description: 'A list that contains information about the warning.' },
    ),
  },
  { ref: 'WarnChatUserResponse' },
)

export type WarnChatUserResponse = Static<typeof WarnChatUserResponseSchema>

export const AddSuspiciousStatusToChatUserBodySchema = Type.Object(
  {
    user_id: Type.String({ description: 'The ID of the user being given the suspicious status.' }),
    status: Type.Union([Type.Literal('ACTIVE_MONITORING'), Type.Literal('RESTRICTED')], {
      description:
        'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
    }),
  },
  { ref: 'AddSuspiciousStatusToChatUserBody' },
)

export type AddSuspiciousStatusToChatUserBody = Static<
  typeof AddSuspiciousStatusToChatUserBodySchema
>

export const AddSuspiciousStatusToChatUserResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        user_id: Type.String({
          description: 'The ID of the user being given the suspicious status.',
        }),
        broadcaster_id: Type.String({
          description:
            'The user ID of the broadcaster indicating in which channel the status is being applied.',
        }),
        moderator_id: Type.String({
          description: 'The user ID of the moderator who applied the last status.',
        }),
        updated_at: Type.String({
          format: 'date-time',
          description: 'The timestamp of the last time this user’s status was updated.',
        }),
        status: Type.Union([Type.Literal('ACTIVE_MONITORING'), Type.Literal('RESTRICTED')], {
          description:
            'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
        }),
        types: Type.Array(
          Type.Union([
            Type.Literal('MANUALLY_ADDED'),
            Type.Literal('DETECTED_BAN_EVADER'),
            Type.Literal('DETECTED_SUS_CHATTER'),
            Type.Literal('BANNED_IN_SHARED_CHANNEL'),
          ]),
          {
            description:
              'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
          },
        ),
      }),
      {
        description:
          'An array with one object containing information about the suspicious user action.',
      },
    ),
  },
  { ref: 'AddSuspiciousStatusToChatUserResponse' },
)

export type AddSuspiciousStatusToChatUserResponse = Static<
  typeof AddSuspiciousStatusToChatUserResponseSchema
>

export const RemoveSuspiciousStatusFromChatUserResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        user_id: Type.String({
          description: 'The ID of the user having the suspicious status removed.',
        }),
        broadcaster_id: Type.String({
          description:
            'The user ID of the broadcaster indicating in which channel the status is being removed.',
        }),
        moderator_id: Type.String({
          description: 'The user ID of the moderator who modified the last status.',
        }),
        updated_at: Type.String({
          format: 'date-time',
          description: 'The timestamp of the last time this user’s status was updated.',
        }),
        status: Type.Literal('NO_TREATMENT', {
          description: 'The type of suspicious status. Possible values are: NO\\_TREATMENT',
        }),
        types: Type.Array(
          Type.Union([
            Type.Literal('MANUALLY_ADDED'),
            Type.Literal('DETECTED_BAN_EVADER'),
            Type.Literal('DETECTED_SUS_CHATTER'),
            Type.Literal('BANNED_IN_SHARED_CHANNEL'),
          ]),
          {
            description:
              'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
          },
        ),
      }),
      {
        description:
          'An array with one object containing information about the suspicious user action.',
      },
    ),
  },
  { ref: 'RemoveSuspiciousStatusFromChatUserResponse' },
)

export type RemoveSuspiciousStatusFromChatUserResponse = Static<
  typeof RemoveSuspiciousStatusFromChatUserResponseSchema
>

export const PollSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies the poll.' }),
    broadcaster_id: Type.String({
      description: 'An ID that identifies the broadcaster that created the poll.',
    }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    title: Type.String({
      description:
        'The question that viewers are voting on. For example, _What game should I play next?_ The title may contain a maximum of 60 characters.',
    }),
    choices: Type.Array(
      Type.Object({
        id: Type.String({ description: 'An ID that identifies this choice.' }),
        title: Type.String({
          description: 'The choice’s title. The title may contain a maximum of 25 characters.',
        }),
        votes: Type.Integer({ description: 'The total number of votes cast for this choice.' }),
        channel_points_votes: Type.Integer({
          description: 'The number of votes cast using Channel Points.',
        }),
        bits_votes: Type.Integer({ description: 'Not used; will be set to 0.' }),
      }),
      {
        description:
          'A list of choices that viewers can choose from. The list will contain a minimum of two choices and up to a maximum of five choices.',
      },
    ),
    bits_voting_enabled: Type.Boolean({ description: 'Not used; will be set to **false**.' }),
    bits_per_vote: Type.Integer({ description: 'Not used; will be set to 0.' }),
    channel_points_voting_enabled: Type.Boolean({
      description:
        'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
    }),
    channel_points_per_vote: Type.Integer({
      description: 'The number of points the viewer must spend to cast one additional vote.',
    }),
    status: Type.Union(
      [
        Type.Literal('ACTIVE'),
        Type.Literal('COMPLETED'),
        Type.Literal('TERMINATED'),
        Type.Literal('ARCHIVED'),
        Type.Literal('MODERATED'),
        Type.Literal('INVALID'),
      ],
      {
        description:
          'The poll’s status. Valid values are:  \n  \n* ACTIVE — The poll is running.\n* COMPLETED — The poll ended on schedule (see the `duration` field).\n* TERMINATED — The poll was terminated before its scheduled end.\n* ARCHIVED — The poll has been archived and is no longer visible on the channel.\n* MODERATED — The poll was deleted.\n* INVALID — Something went wrong while determining the state.',
      },
    ),
    duration: Type.Integer({
      description: 'The length of time (in seconds) that the poll will run for.',
    }),
    started_at: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of when the poll began.',
    }),
    ended_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The UTC date and time (in RFC3339 format) of when the poll ended. If `status` is ACTIVE, this field is set to **null**.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Poll' },
)

export type Poll = Static<typeof PollSchema>

export const GetPollsResponseSchema = Type.Object(
  {
    data: Type.Array(PollSchema, {
      description:
        "A list of polls. The polls are returned in descending order of start time unless you specify IDs in the request, in which case they're returned in the same order as you passed them in the request. The list is empty if the broadcaster hasn't created polls.",
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                "The cursor used to get the next page of results. Use the cursor to set the request's _after_ query parameter.",
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetPollsResponse' },
)

export type GetPollsResponse = Static<typeof GetPollsResponseSchema>

export const CreatePollBodySchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description:
        'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
    }),
    title: Type.String({
      description:
        'The question that viewers will vote on. For example, _What game should I play next?_ The question may contain a maximum of 60 characters.',
    }),
    choices: Type.Array(
      Type.Object({
        title: Type.String({
          description:
            'One of the choices the viewer may select. The choice may contain a maximum of 25 characters.',
        }),
      }),
      {
        description:
          'A list of choices that viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 5 choices.',
      },
    ),
    duration: Type.Integer({
      description:
        'The length of time (in seconds) that the poll will run for. The minimum is 15 seconds and the maximum is 1800 seconds (30 minutes).',
    }),
    channel_points_voting_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. If **true**, the viewer may cast more than one vote but each additional vote costs the number of Channel Points specified in `channel_points_per_vote`. The default is **false** (viewers may cast only one vote). For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
      }),
    ),
    channel_points_per_vote: Type.Optional(
      Type.Integer({
        description:
          'The number of points that the viewer must spend to cast one additional vote. The minimum is 1 and the maximum is 1000000\\. Set only if `ChannelPointsVotingEnabled` is **true**.',
      }),
    ),
  },
  { ref: 'CreatePollBody' },
)

export type CreatePollBody = Static<typeof CreatePollBodySchema>

export const CreatePollResponseSchema = Type.Object(
  {
    data: Type.Array(PollSchema, {
      description: 'A list that contains the single poll that you created.',
    }),
  },
  { ref: 'CreatePollResponse' },
)

export type CreatePollResponse = Static<typeof CreatePollResponseSchema>

export const EndPollBodySchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description:
        'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
    }),
    id: Type.String({ description: 'The ID of the poll to update.' }),
    status: Type.Union([Type.Literal('TERMINATED'), Type.Literal('ARCHIVED')], {
      description:
        "The status to set the poll to. Possible case-sensitive values are:  \n  \n* TERMINATED — Ends the poll before the poll is scheduled to end. The poll remains publicly visible.\n* ARCHIVED — Ends the poll before the poll is scheduled to end, and then archives it so it's no longer publicly visible.",
    }),
  },
  { ref: 'EndPollBody' },
)

export type EndPollBody = Static<typeof EndPollBodySchema>

export const EndPollResponseSchema = Type.Object(
  {
    data: Type.Array(PollSchema, { description: 'A list that contains the poll that you ended.' }),
  },
  { ref: 'EndPollResponse' },
)

export type EndPollResponse = Static<typeof EndPollResponseSchema>

export const PredictionOutcomeSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies this outcome.' }),
    title: Type.String({ description: 'The outcome’s text.' }),
    users: Type.Integer({ description: 'The number of unique viewers that chose this outcome.' }),
    channel_points: Type.Integer({
      description: 'The number of Channel Points spent by viewers on this outcome.',
    }),
    top_predictors: Type.Union([
      Type.Array(
        Type.Object({
          user_id: Type.String({ description: 'An ID that identifies the viewer.' }),
          user_name: Type.String({ description: 'The viewer’s display name.' }),
          user_login: Type.String({ description: 'The viewer’s login name.' }),
          channel_points_used: Type.Integer({
            description: 'The number of Channel Points the viewer spent.',
          }),
          channel_points_won: Type.Integer({
            description: 'The number of Channel Points distributed to the viewer.',
          }),
        }),
        {
          description:
            'A list of viewers who were the top predictors; otherwise, **null** if none.',
        },
      ),
      Type.Null(),
    ]),
    color: Type.Union([Type.Literal('BLUE'), Type.Literal('PINK')], {
      description:
        'The color that visually identifies this outcome in the UX. Possible values are:  \n  \n* BLUE\n* PINK\n  \nIf the number of outcomes is two, the color is BLUE for the first outcome and PINK for the second outcome. If there are more than two outcomes, the color is BLUE for all outcomes.',
    }),
  },
  { ref: 'PredictionOutcome' },
)

export type PredictionOutcome = Static<typeof PredictionOutcomeSchema>

export const PredictionSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies this prediction.' }),
    broadcaster_id: Type.String({
      description: 'An ID that identifies the broadcaster that created the prediction.',
    }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    title: Type.String({
      description:
        'The question that the prediction asks. For example, _Will I finish this entire pizza?_',
    }),
    winning_outcome_id: Type.Union([
      Type.String({
        description: 'The ID of the winning outcome. Is **null** unless `status` is RESOLVED.',
      }),
      Type.Null(),
    ]),
    outcomes: Type.Array(PredictionOutcomeSchema, {
      description: 'The list of possible outcomes for the prediction.',
    }),
    prediction_window: Type.Integer({
      description: 'The length of time (in seconds) that the prediction will run for.',
    }),
    status: Type.Union(
      [
        Type.Literal('ACTIVE'),
        Type.Literal('CANCELED'),
        Type.Literal('LOCKED'),
        Type.Literal('RESOLVED'),
      ],
      {
        description:
          'The prediction’s status. Valid values are:  \n  \n* ACTIVE — The Prediction is running and viewers can make predictions.\n* CANCELED — The broadcaster canceled the Prediction and refunded the Channel Points to the participants.\n* LOCKED — The broadcaster locked the Prediction, which means viewers can no longer make predictions.\n* RESOLVED — The winning outcome was determined and the Channel Points were distributed to the viewers who predicted the correct outcome.',
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC date and time of when the Prediction began.',
    }),
    ended_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The UTC date and time of when the Prediction ended. If `status` is ACTIVE, this is set to **null**.',
      }),
      Type.Null(),
    ]),
    locked_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The UTC date and time of when the Prediction was locked. If `status` is not LOCKED, this is set to **null**.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Prediction' },
)

export type Prediction = Static<typeof PredictionSchema>

export const GetPredictionsResponseSchema = Type.Object(
  {
    data: Type.Array(PredictionSchema, {
      description:
        'The broadcaster’s list of Channel Points Predictions. The list is sorted in descending ordered by when the prediction began (the most recent prediction is first). The list is empty if the broadcaster hasn’t created predictions.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetPredictionsResponse' },
)

export type GetPredictionsResponse = Static<typeof GetPredictionsResponseSchema>

export const CreatePredictionBodySchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description:
        'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
    }),
    title: Type.String({
      description:
        'The question that the broadcaster is asking. For example, _Will I finish this entire pizza?_ The title is limited to a maximum of 45 characters.',
    }),
    outcomes: Type.Array(
      Type.Object({
        title: Type.String({
          description:
            'The text of one of the outcomes that the viewer may select. The title is limited to a maximum of 25 characters.',
        }),
      }),
      {
        description:
          'The list of possible outcomes that the viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 10 choices.',
      },
    ),
    prediction_window: Type.Integer({
      description:
        'The length of time (in seconds) that the prediction will run for. The minimum is 30 seconds and the maximum is 1800 seconds (30 minutes).',
    }),
  },
  { ref: 'CreatePredictionBody' },
)

export type CreatePredictionBody = Static<typeof CreatePredictionBodySchema>

export const CreatePredictionResponseSchema = Type.Object(
  {
    data: Type.Array(PredictionSchema, {
      description: 'A list that contains the single prediction that you created.',
    }),
  },
  { ref: 'CreatePredictionResponse' },
)

export type CreatePredictionResponse = Static<typeof CreatePredictionResponseSchema>

export const EndPredictionBodySchema = Type.Object(
  {
    broadcaster_id: Type.String({
      description:
        'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
    }),
    id: Type.String({ description: 'The ID of the prediction to update.' }),
    status: Type.Union(
      [Type.Literal('RESOLVED'), Type.Literal('CANCELED'), Type.Literal('LOCKED')],
      {
        description:
          'The status to set the prediction to. Possible case-sensitive values are:  \n  \n* RESOLVED — The winning outcome is determined and the Channel Points are distributed to the viewers who predicted the correct outcome.\n* CANCELED — The broadcaster is canceling the prediction and sending refunds to the participants.\n* LOCKED — The broadcaster is locking the prediction, which means viewers may no longer make predictions.\n  \nThe broadcaster can update an active prediction to LOCKED, RESOLVED, or CANCELED; and update a locked prediction to RESOLVED or CANCELED.  \n  \nThe broadcaster has up to 24 hours after the prediction window closes to resolve the prediction. If not, Twitch sets the status to CANCELED and returns the points.',
      },
    ),
    winning_outcome_id: Type.Optional(
      Type.String({
        description:
          'The ID of the winning outcome. You must set this parameter if you set `status` to RESOLVED.',
      }),
    ),
  },
  { ref: 'EndPredictionBody' },
)

export type EndPredictionBody = Static<typeof EndPredictionBodySchema>

export const EndPredictionResponseSchema = Type.Object(
  {
    data: Type.Array(PredictionSchema, {
      description: 'A list that contains the single prediction that you updated.',
    }),
  },
  { ref: 'EndPredictionResponse' },
)

export type EndPredictionResponse = Static<typeof EndPredictionResponseSchema>

export const StartARaidResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        created_at: Type.String({
          format: 'date-time',
          description: 'The UTC date and time, in RFC3339 format, of when the raid was requested.',
        }),
        is_mature: Type.Boolean({
          description:
            '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the channel being raided contains mature content.',
        }),
      }),
      {
        description:
          'A list that contains a single object with information about the pending raid.',
      },
    ),
  },
  { ref: 'StartARaidResponse' },
)

export type StartARaidResponse = Static<typeof StartARaidResponseSchema>

export const ChannelStreamScheduleSegmentSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies this broadcast segment.' }),
    start_time: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of when the broadcast starts.',
    }),
    end_time: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of when the broadcast ends.',
    }),
    title: Type.String({ description: 'The broadcast segment’s title.' }),
    canceled_until: Type.Union([
      Type.String({
        description:
          'Indicates whether the broadcaster canceled this segment of a recurring broadcast. If the broadcaster canceled this segment, this field is set to the same value that’s in the `end_time` field; otherwise, it’s set to **null**.',
      }),
      Type.Null(),
    ]),
    category: Type.Object(
      {
        id: Type.String({
          description:
            'An ID that identifies the category that best represents the content that the broadcaster plans to stream. For example, the game’s ID if the broadcaster will play a game or the Just Chatting ID if the broadcaster will host a talk show.',
        }),
        name: Type.String({
          description:
            'The name of the category. For example, the game’s title if the broadcaster will play a game or Just Chatting if the broadcaster will host a talk show.',
        }),
      },
      {
        description:
          'The type of content that the broadcaster plans to stream or **null** if not specified.',
      },
    ),
    is_recurring: Type.Boolean({
      description:
        'A Boolean value that determines whether the broadcast is part of a recurring series that streams at the same time each week or is a one-time broadcast. Is **true** if the broadcast is part of a recurring series.',
    }),
  },
  { ref: 'ChannelStreamScheduleSegment' },
)

export type ChannelStreamScheduleSegment = Static<typeof ChannelStreamScheduleSegmentSchema>

export const GetChannelStreamScheduleResponseSchema = Type.Object(
  {
    data: Type.Object(
      {
        segments: Type.Array(ChannelStreamScheduleSegmentSchema, {
          description: 'The list of broadcasts in the broadcaster’s streaming schedule.',
        }),
        broadcaster_id: Type.String({
          description: 'The ID of the broadcaster that owns the broadcast schedule.',
        }),
        broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
        broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
        vacation: Type.Object(
          {
            start_time: Type.String({
              format: 'date-time',
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
            }),
            end_time: Type.String({
              format: 'date-time',
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
            }),
          },
          {
            description:
              'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
          },
        ),
        pagination: Type.Optional(
          Type.Object(
            {
              cursor: Type.Optional(
                Type.String({
                  description:
                    'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
                }),
              ),
            },
            {
              description:
                'The information used to page through a list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
            },
          ),
        ),
      },
      { description: 'The broadcaster’s streaming schedule.' },
    ),
  },
  { ref: 'GetChannelStreamScheduleResponse' },
)

export type GetChannelStreamScheduleResponse = Static<typeof GetChannelStreamScheduleResponseSchema>

export const CreateChannelStreamScheduleSegmentBodySchema = Type.Object(
  {
    start_time: Type.String({
      format: 'date-time',
      description:
        'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2021-07-01T18:00:00Z).',
    }),
    timezone: Type.String({
      description:
        'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
    }),
    duration: Type.String({
      description:
        'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
    }),
    is_recurring: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that determines whether the broadcast recurs weekly. Is **true** if the broadcast recurs weekly. Only partners and affiliates may add non-recurring broadcasts.',
      }),
    ),
    category_id: Type.Optional(
      Type.String({
        description:
          'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The broadcast’s title. The title may contain a maximum of 140 characters.',
      }),
    ),
  },
  { ref: 'CreateChannelStreamScheduleSegmentBody' },
)

export type CreateChannelStreamScheduleSegmentBody = Static<
  typeof CreateChannelStreamScheduleSegmentBodySchema
>

export const CreateChannelStreamScheduleSegmentResponseSchema = Type.Object(
  {
    data: Type.Object(
      {
        segments: Type.Array(ChannelStreamScheduleSegmentSchema, {
          description: 'A list that contains the single broadcast segment that you added.',
        }),
        broadcaster_id: Type.String({
          description: 'The ID of the broadcaster that owns the broadcast schedule.',
        }),
        broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
        broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
        vacation: Type.Object(
          {
            start_time: Type.String({
              format: 'date-time',
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
            }),
            end_time: Type.String({
              format: 'date-time',
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
            }),
          },
          {
            description:
              'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
          },
        ),
      },
      { description: 'The broadcaster’s streaming scheduled.' },
    ),
  },
  { ref: 'CreateChannelStreamScheduleSegmentResponse' },
)

export type CreateChannelStreamScheduleSegmentResponse = Static<
  typeof CreateChannelStreamScheduleSegmentResponseSchema
>

export const UpdateChannelStreamScheduleSegmentBodySchema = Type.Object(
  {
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2022-08-02T06:00:00Z).  \n  \n**NOTE**: Only partners and affiliates may update a broadcast’s start time and only for non-recurring segments.',
      }),
    ),
    duration: Type.Optional(
      Type.String({
        description:
          'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
      }),
    ),
    category_id: Type.Optional(
      Type.String({
        description:
          'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The broadcast’s title. The title may contain a maximum of 140 characters.',
      }),
    ),
    is_canceled: Type.Optional(
      Type.Boolean({
        description:
          'A Boolean value that indicates whether the broadcast is canceled. Set to **true** to cancel the segment.  \n  \n**NOTE**: For recurring segments, the API cancels the first segment after the current UTC date and time and not the specified segment (unless the specified segment is the next segment after the current UTC date and time).',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
      }),
    ),
  },
  { ref: 'UpdateChannelStreamScheduleSegmentBody' },
)

export type UpdateChannelStreamScheduleSegmentBody = Static<
  typeof UpdateChannelStreamScheduleSegmentBodySchema
>

export const UpdateChannelStreamScheduleSegmentResponseSchema = Type.Object(
  {
    data: Type.Object(
      {
        segments: Type.Array(ChannelStreamScheduleSegmentSchema, {
          description: 'A list that contains the single broadcast segment that you updated.',
        }),
        broadcaster_id: Type.String({
          description: 'The ID of the broadcaster that owns the broadcast schedule.',
        }),
        broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
        broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
        vacation: Type.Object(
          {
            start_time: Type.String({
              format: 'date-time',
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
            }),
            end_time: Type.String({
              format: 'date-time',
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
            }),
          },
          {
            description:
              'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
          },
        ),
      },
      { description: 'The broadcaster’s streaming scheduled.' },
    ),
  },
  { ref: 'UpdateChannelStreamScheduleSegmentResponse' },
)

export type UpdateChannelStreamScheduleSegmentResponse = Static<
  typeof UpdateChannelStreamScheduleSegmentResponseSchema
>

export const CategorySchema = Type.Object(
  {
    box_art_url: Type.String({
      description: 'A URL to an image of the game’s box art or streaming category.',
    }),
    name: Type.String({ description: 'The name of the game or category.' }),
    id: Type.String({ description: 'An ID that uniquely identifies the game or category.' }),
  },
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const SearchCategoriesResponseSchema = Type.Object(
  {
    data: Type.Array(CategorySchema, {
      description:
        'The list of games or categories that match the query. The list is empty if there are no matches.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'SearchCategoriesResponse' },
)

export type SearchCategoriesResponse = Static<typeof SearchCategoriesResponseSchema>

export const ChannelSchema = Type.Object(
  {
    broadcaster_language: Type.String({
      description:
        'The ISO 639-1 two-letter language code of the language used by the broadcaster. For example, _en_ for English. If the broadcaster uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang), the value is _other_.',
    }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    display_name: Type.String({ description: 'The broadcaster’s display name.' }),
    game_id: Type.String({
      description: 'The ID of the game that the broadcaster is playing or last played.',
    }),
    game_name: Type.String({
      description: 'The name of the game that the broadcaster is playing or last played.',
    }),
    id: Type.String({
      description: 'An ID that uniquely identifies the channel (this is the broadcaster’s ID).',
    }),
    is_live: Type.Boolean({
      description:
        'A Boolean value that determines whether the broadcaster is streaming live. Is **true** if the broadcaster is streaming live; otherwise, **false**.',
    }),
    tag_ids: Type.Array(Type.String(), {
      description:
        '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
      deprecated: true,
    }),
    tags: Type.Array(Type.String(), { description: 'The tags applied to the channel.' }),
    thumbnail_url: Type.String({
      description: 'A URL to a thumbnail of the broadcaster’s profile image.',
    }),
    title: Type.String({
      description: 'The stream’s title. Is an empty string if the broadcaster didn’t set it.',
    }),
    started_at: Type.String({
      format: 'date-time',
      description:
        'The UTC date and time (in RFC3339 format) of when the broadcaster started streaming. The string is empty if the broadcaster is not streaming live.',
    }),
  },
  { ref: 'Channel' },
)

export type Channel = Static<typeof ChannelSchema>

export const SearchChannelsResponseSchema = Type.Object(
  {
    data: Type.Array(ChannelSchema, {
      description:
        'The list of channels that match the query. The list is empty if there are no matches.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'SearchChannelsResponse' },
)

export type SearchChannelsResponse = Static<typeof SearchChannelsResponseSchema>

export const GetStreamKeyResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({ stream_key: Type.String({ description: 'The channel’s stream key.' }) }),
      { description: 'A list that contains the channel’s stream key.' },
    ),
  },
  { ref: 'GetStreamKeyResponse' },
)

export type GetStreamKeyResponse = Static<typeof GetStreamKeyResponseSchema>

export const StreamSchema = Type.Object(
  {
    id: Type.String({
      description:
        'An ID that identifies the stream. You can use this ID later to look up the video on demand (VOD).',
    }),
    user_id: Type.String({ description: 'The ID of the user that’s broadcasting the stream.' }),
    user_login: Type.String({ description: 'The user’s login name.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    game_id: Type.String({ description: 'The ID of the category or game being played.' }),
    game_name: Type.String({ description: 'The ID of the category or game being played.' }),
    type: Type.Literal('live', {
      description:
        'The type of stream. Possible values are:  \n  \n* live\n  \nIf an error occurs, this field is set to an empty string.',
    }),
    title: Type.String({ description: 'The stream’s title. Is an empty string if not set.' }),
    viewer_count: Type.Integer({ description: 'The number of users watching the stream.' }),
    started_at: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of when the broadcast began.',
    }),
    language: Type.String({
      description:
        'The language that the stream uses. This is an ISO 639-1 two-letter language code or _other_ if the stream uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang).',
    }),
    thumbnail_url: Type.String({
      description:
        'A URL to an image of a frame from the last 5 minutes of the stream. Replace the width and height placeholders in the URL (`{width}x{height}`) with the size of the image you want, in pixels.',
    }),
    tag_ids: Type.Array(Type.String(), {
      description:
        '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
      deprecated: true,
    }),
    tags: Type.Array(Type.String(), { description: 'The tags applied to the stream.' }),
    is_mature: Type.Boolean({
      description:
        '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the stream is meant for mature audiences.',
    }),
  },
  { ref: 'Stream' },
)

export type Stream = Static<typeof StreamSchema>

export const GetStreamsResponseSchema = Type.Object(
  {
    data: Type.Array(StreamSchema, { description: 'The list of streams.' }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
            }),
          ),
        },
        {
          description:
            'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetStreamsResponse' },
)

export type GetStreamsResponse = Static<typeof GetStreamsResponseSchema>

export const GetFollowedStreamsResponseSchema = Type.Object(
  {
    data: Type.Array(StreamSchema, {
      description:
        'The list of live streams of broadcasters that the specified user follows. The list is in descending order by the number of viewers watching the stream. Because viewers come and go during a stream, it’s possible to find duplicate or missing streams in the list as you page through the results. The list is empty if none of the followed broadcasters are streaming live.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
            }),
          ),
        },
        {
          description:
            'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetFollowedStreamsResponse' },
)

export type GetFollowedStreamsResponse = Static<typeof GetFollowedStreamsResponseSchema>

export const CreateStreamMarkerBodySchema = Type.Object(
  {
    user_id: Type.String({
      description:
        'The ID of the broadcaster that’s streaming content. This ID must match the user ID in the access token or the user in the access token must be one of the broadcaster’s editors.',
    }),
    description: Type.Optional(
      Type.String({
        description:
          'A short description of the marker to help the user remember why they marked the location. The maximum length of the description is 140 characters.',
      }),
    ),
  },
  { ref: 'CreateStreamMarkerBody' },
)

export type CreateStreamMarkerBody = Static<typeof CreateStreamMarkerBodySchema>

export const StreamMarkerCreatedSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies this marker.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of when the user created the marker.',
    }),
    position_seconds: Type.Integer({
      description:
        'The relative offset (in seconds) of the marker from the beginning of the stream.',
    }),
    description: Type.String({
      description:
        'A description that the user gave the marker to help them remember why they marked the location.',
    }),
  },
  { ref: 'StreamMarkerCreated' },
)

export type StreamMarkerCreated = Static<typeof StreamMarkerCreatedSchema>

export const CreateStreamMarkerResponseSchema = Type.Object(
  {
    data: Type.Array(StreamMarkerCreatedSchema, {
      description: 'A list that contains the single marker that you added.',
    }),
  },
  { ref: 'CreateStreamMarkerResponse' },
)

export type CreateStreamMarkerResponse = Static<typeof CreateStreamMarkerResponseSchema>

export const StreamMarkersSchema = Type.Object(
  {
    user_id: Type.String({ description: 'The ID of the user that created the marker.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    user_login: Type.String({ description: 'The user’s login name.' }),
    videos: Type.Array(
      Type.Object({
        video_id: Type.String({ description: 'An ID that identifies this video.' }),
        markers: Type.Array(
          Type.Object({
            id: Type.String({ description: 'An ID that identifies this marker.' }),
            created_at: Type.String({
              format: 'date-time',
              description:
                'The UTC date and time (in RFC3339 format) of when the user created the marker.',
            }),
            description: Type.String({
              description:
                'The description that the user gave the marker to help them remember why they marked the location. Is an empty string if the user didn’t provide one.',
            }),
            position_seconds: Type.Integer({
              description:
                'The relative offset (in seconds) of the marker from the beginning of the stream.',
            }),
            url: Type.String({ description: 'A URL that opens the video in Twitch Highlighter.' }),
          }),
          {
            description:
              'The list of markers in this video. The list in ascending order by when the marker was created.',
          },
        ),
      }),
      { description: 'A list of videos that contain markers. The list contains a single video.' },
    ),
  },
  { ref: 'StreamMarkers' },
)

export type StreamMarkers = Static<typeof StreamMarkersSchema>

export const GetStreamMarkersResponseSchema = Type.Object(
  {
    data: Type.Array(StreamMarkersSchema, {
      description: 'The list of markers grouped by the user that created the marks.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
            }),
          ),
        },
        {
          description:
            'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetStreamMarkersResponse' },
)

export type GetStreamMarkersResponse = Static<typeof GetStreamMarkersResponseSchema>

export const BroadcasterSubscriptionSchema = Type.Object(
  {
    broadcaster_id: Type.String({ description: 'An ID that identifies the broadcaster.' }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    gifter_id: Type.String({
      description:
        'The ID of the user that gifted the subscription to the user. Is an empty string if `is_gift` is **false**.',
    }),
    gifter_login: Type.String({
      description: 'The gifter’s login name. Is an empty string if `is_gift` is **false**.',
    }),
    gifter_name: Type.String({
      description: 'The gifter’s display name. Is an empty string if `is_gift` is **false**.',
    }),
    is_gift: Type.Boolean({
      description:
        'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
    }),
    plan_name: Type.String({ description: 'The name of the subscription.' }),
    tier: Type.Union([Type.Literal('1000'), Type.Literal('2000'), Type.Literal('3000')], {
      description:
        'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
    }),
    user_id: Type.String({ description: 'An ID that identifies the subscribing user.' }),
    user_name: Type.String({ description: 'The user’s display name.' }),
    user_login: Type.String({ description: 'The user’s login name.' }),
  },
  { ref: 'BroadcasterSubscription' },
)

export type BroadcasterSubscription = Static<typeof BroadcasterSubscriptionSchema>

export const GetBroadcasterSubscriptionsResponseSchema = Type.Object(
  {
    data: Type.Array(BroadcasterSubscriptionSchema, {
      description:
        'The list of users that subscribe to the broadcaster. The list is empty if the broadcaster has no subscribers.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next or previous page of results. Use the cursor to set the request’s _after_ or _before_ query parameter depending on whether you’re paging forwards or backwards.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
    points: Type.Integer({
      description:
        'The current number of subscriber points earned by this broadcaster. Points are based on the subscription tier of each user that subscribes to this broadcaster. For example, a Tier 1 subscription is worth 1 point, Tier 2 is worth 2 points, and Tier 3 is worth 6 points. The number of points determines the number of emote slots that are unlocked for the broadcaster (see [Subscriber Emote Slots](https://help.twitch.tv/s/article/subscriber-emote-guide#emoteslots)).  \n  \nIf the `user_id` query parameter is used, this field will be null.',
    }),
    total: Type.Integer({
      description:
        'The total number of users that subscribe to this broadcaster.  \n  \nIf the `user_id` query parameter is used, this field will be null.',
    }),
  },
  { ref: 'GetBroadcasterSubscriptionsResponse' },
)

export type GetBroadcasterSubscriptionsResponse = Static<
  typeof GetBroadcasterSubscriptionsResponseSchema
>

export const UserSubscriptionSchema = Type.Object(
  {
    broadcaster_id: Type.String({ description: 'An ID that identifies the broadcaster.' }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    gifter_id: Type.Optional(
      Type.String({
        description:
          'The ID of the user that gifted the subscription. The object includes this field only if `is_gift` is **true**.',
      }),
    ),
    gifter_login: Type.Optional(
      Type.String({
        description:
          'The gifter’s login name. The object includes this field only if `is_gift` is **true**.',
      }),
    ),
    gifter_name: Type.Optional(
      Type.String({
        description:
          'The gifter’s display name. The object includes this field only if `is_gift` is **true**.',
      }),
    ),
    is_gift: Type.Boolean({
      description:
        'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
    }),
    tier: Type.Union([Type.Literal('1000'), Type.Literal('2000'), Type.Literal('3000')], {
      description:
        'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
    }),
  },
  { ref: 'UserSubscription' },
)

export type UserSubscription = Static<typeof UserSubscriptionSchema>

export const CheckUserSubscriptionResponseSchema = Type.Object(
  {
    data: Type.Array(UserSubscriptionSchema, {
      description:
        'A list that contains a single object with information about the user’s subscription.',
    }),
  },
  { ref: 'CheckUserSubscriptionResponse' },
)

export type CheckUserSubscriptionResponse = Static<typeof CheckUserSubscriptionResponseSchema>

export const StreamTagSchema = Type.Object(
  {
    tag_id: Type.String({ description: 'An ID that identifies this tag.' }),
    is_auto: Type.Boolean({
      description:
        'A Boolean value that determines whether the tag is an automatic tag. An automatic tag is one that Twitch adds to the stream. Broadcasters may not add automatic tags to their channel. The value is **true** if the tag is an automatic tag; otherwise, **false**.',
    }),
    localization_names: Type.Record(Type.String(), Type.String(), {
      description:
        'A dictionary that contains the localized names of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized name.',
    }),
    localization_descriptions: Type.Record(Type.String(), Type.String(), {
      description:
        'A dictionary that contains the localized descriptions of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized description.',
    }),
  },
  { ref: 'StreamTag' },
)

export type StreamTag = Static<typeof StreamTagSchema>

export const GetAllStreamTagsResponseSchema = Type.Object(
  {
    data: Type.Array(StreamTagSchema, {
      description: 'The list of stream tags that the broadcaster can apply to their channel.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forwards through the results.',
            }),
          ),
        },
        {
          description:
            'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetAllStreamTagsResponse', deprecated: true },
)

export type GetAllStreamTagsResponse = Static<typeof GetAllStreamTagsResponseSchema>

export const GetStreamTagsResponseSchema = Type.Object(
  {
    data: Type.Array(StreamTagSchema, {
      description:
        'The list of stream tags. The list is empty if the broadcaster or Twitch hasn’t added tags to the broadcaster’s channel.',
    }),
  },
  { ref: 'GetStreamTagsResponse', deprecated: true },
)

export type GetStreamTagsResponse = Static<typeof GetStreamTagsResponseSchema>

export const ChannelTeamSchema = Type.Object(
  {
    broadcaster_id: Type.String({ description: 'An ID that identifies the broadcaster.' }),
    broadcaster_login: Type.String({ description: 'The broadcaster’s login name.' }),
    broadcaster_name: Type.String({ description: 'The broadcaster’s display name.' }),
    background_image_url: Type.Union([
      Type.String({
        description:
          'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
      }),
      Type.Null(),
    ]),
    banner: Type.Union([
      Type.String({
        description:
          'A URL to the team’s banner. This field is **null** if the team does not have a banner set.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of when the team was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The UTC date and time (in RFC3339 format) of the last time the team was updated.',
    }),
    info: Type.String({
      description:
        'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
    }),
    thumbnail_url: Type.String({ description: 'A URL to a thumbnail image of the team’s logo.' }),
    team_name: Type.String({ description: 'The team’s name.' }),
    team_display_name: Type.String({ description: 'The team’s display name.' }),
    id: Type.String({ description: 'An ID that identifies the team.' }),
  },
  { ref: 'ChannelTeam' },
)

export type ChannelTeam = Static<typeof ChannelTeamSchema>

export const GetChannelTeamsResponseSchema = Type.Object(
  {
    data: Type.Array(ChannelTeamSchema, {
      description:
        'The list of teams that the broadcaster is a member of. Returns an empty array if the broadcaster is not a member of a team.',
    }),
  },
  { ref: 'GetChannelTeamsResponse' },
)

export type GetChannelTeamsResponse = Static<typeof GetChannelTeamsResponseSchema>

export const TeamSchema = Type.Object(
  {
    users: Type.Array(
      Type.Object({
        user_id: Type.String({ description: 'An ID that identifies the team member.' }),
        user_login: Type.String({ description: 'The team member’s login name.' }),
        user_name: Type.String({ description: 'The team member’s display name.' }),
      }),
      { description: 'The list of team members.' },
    ),
    background_image_url: Type.Union([
      Type.String({
        description:
          'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
      }),
      Type.Null(),
    ]),
    banner: Type.Union([
      Type.String({
        description:
          'A URL to the team’s banner. This field is **null** if the team does not have a banner image set.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'The UTC date and time (in RFC3339 format) of when the team was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The UTC date and time (in RFC3339 format) of the last time the team was updated.',
    }),
    info: Type.String({
      description:
        'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
    }),
    thumbnail_url: Type.String({ description: 'A URL to a thumbnail image of the team’s logo.' }),
    team_name: Type.String({ description: 'The team’s name.' }),
    team_display_name: Type.String({ description: 'The team’s display name.' }),
    id: Type.String({ description: 'An ID that identifies the team.' }),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const GetTeamsResponseSchema = Type.Object(
  {
    data: Type.Array(TeamSchema, {
      description: 'A list that contains the single team that you requested.',
    }),
  },
  { ref: 'GetTeamsResponse' },
)

export type GetTeamsResponse = Static<typeof GetTeamsResponseSchema>

export const UserSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies the user.' }),
    login: Type.String({ description: "The user's login name." }),
    display_name: Type.String({ description: "The user's display name." }),
    type: Type.Union(
      [Type.Literal('admin'), Type.Literal('global_mod'), Type.Literal('staff'), Type.Literal('')],
      {
        description:
          'The type of user. Possible values are:  \n  \n* admin — Twitch administrator\n* global\\_mod\n* staff — Twitch staff\n* "" — Normal user',
      },
    ),
    broadcaster_type: Type.Union(
      [Type.Literal('affiliate'), Type.Literal('partner'), Type.Literal('')],
      {
        description:
          'The type of broadcaster. Possible values are:  \n  \n* affiliate — An [affiliate broadcaster](https://help.twitch.tv/s/article/joining-the-affiliate-program)\n* partner — A [partner broadcaster](https://help.twitch.tv/s/article/partner-program-overview)\n* "" — A normal broadcaster',
      },
    ),
    description: Type.String({ description: "The user's description of their channel." }),
    profile_image_url: Type.String({ description: "A URL to the user's profile image." }),
    offline_image_url: Type.String({ description: "A URL to the user's offline image." }),
    view_count: Type.Integer({
      description:
        'The number of times the user\'s channel has been viewed.  \n  \n**NOTE**: This field has been deprecated (see [Get Users API endpoint – "view\\_count" deprecation](https://discuss.dev.twitch.tv/t/get-users-api-endpoint-view-count-deprecation/37777)). Any data in this field is not valid and should not be used.',
      deprecated: true,
    }),
    email: Type.Optional(
      Type.String({
        description:
          "The user's verified email address. The object includes this field only if the user access token includes the **user:read:email** scope.  \n  \nIf the request contains more than one user, only the user associated with the access token that provided consent will include an email address — the email address for all other users will be empty.",
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        "The UTC date and time that the user's account was created. The timestamp is in RFC3339 format.",
    }),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const GetUsersResponseSchema = Type.Object(
  { data: Type.Array(UserSchema, { description: 'The list of users.' }) },
  { ref: 'GetUsersResponse' },
)

export type GetUsersResponse = Static<typeof GetUsersResponseSchema>

export const UpdateUserResponseSchema = Type.Object(
  {
    data: Type.Array(UserSchema, {
      description: 'A list contains the single user that you updated.',
    }),
  },
  { ref: 'UpdateUserResponse' },
)

export type UpdateUserResponse = Static<typeof UpdateUserResponseSchema>

export const GetAuthorizationByUserResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        user_id: Type.String({ description: 'The user’s ID.' }),
        user_name: Type.String({ description: 'The user’s display name.' }),
        user_login: Type.String({ description: 'The user’s login name.' }),
        scopes: Type.Array(
          Type.Union([
            Type.Literal('analytics:read:extensions'),
            Type.Literal('analytics:read:games'),
            Type.Literal('bits:read'),
            Type.Literal('channel:bot'),
            Type.Literal('channel:manage:ads'),
            Type.Literal('channel:read:ads'),
            Type.Literal('channel:manage:broadcast'),
            Type.Literal('channel:read:charity'),
            Type.Literal('channel:manage:clips'),
            Type.Literal('channel:edit:commercial'),
            Type.Literal('channel:read:editors'),
            Type.Literal('channel:manage:extensions'),
            Type.Literal('channel:read:goals'),
            Type.Literal('channel:read:guest_star'),
            Type.Literal('channel:manage:guest_star'),
            Type.Literal('channel:read:hype_train'),
            Type.Literal('channel:manage:moderators'),
            Type.Literal('channel:read:polls'),
            Type.Literal('channel:manage:polls'),
            Type.Literal('channel:read:predictions'),
            Type.Literal('channel:manage:predictions'),
            Type.Literal('channel:manage:raids'),
            Type.Literal('channel:read:redemptions'),
            Type.Literal('channel:manage:redemptions'),
            Type.Literal('channel:manage:schedule'),
            Type.Literal('channel:read:stream_key'),
            Type.Literal('channel:read:subscriptions'),
            Type.Literal('channel:manage:videos'),
            Type.Literal('channel:read:vips'),
            Type.Literal('channel:manage:vips'),
            Type.Literal('channel:moderate'),
            Type.Literal('clips:edit'),
            Type.Literal('editor:manage:clips'),
            Type.Literal('moderation:read'),
            Type.Literal('moderator:manage:announcements'),
            Type.Literal('moderator:manage:automod'),
            Type.Literal('moderator:read:automod_settings'),
            Type.Literal('moderator:manage:automod_settings'),
            Type.Literal('moderator:read:banned_users'),
            Type.Literal('moderator:manage:banned_users'),
            Type.Literal('moderator:read:blocked_terms'),
            Type.Literal('moderator:manage:blocked_terms'),
            Type.Literal('moderator:read:chat_messages'),
            Type.Literal('moderator:manage:chat_messages'),
            Type.Literal('moderator:read:chat_settings'),
            Type.Literal('moderator:manage:chat_settings'),
            Type.Literal('moderator:read:chatters'),
            Type.Literal('moderator:read:followers'),
            Type.Literal('moderator:read:guest_star'),
            Type.Literal('moderator:manage:guest_star'),
            Type.Literal('moderator:read:moderators'),
            Type.Literal('moderator:read:shield_mode'),
            Type.Literal('moderator:manage:shield_mode'),
            Type.Literal('moderator:read:shoutouts'),
            Type.Literal('moderator:manage:shoutouts'),
            Type.Literal('moderator:read:suspicious_users'),
            Type.Literal('moderator:manage:suspicious_users'),
            Type.Literal('moderator:read:unban_requests'),
            Type.Literal('moderator:manage:unban_requests'),
            Type.Literal('moderator:read:vips'),
            Type.Literal('moderator:read:warnings'),
            Type.Literal('moderator:manage:warnings'),
            Type.Literal('user:bot'),
            Type.Literal('user:edit'),
            Type.Literal('user:edit:broadcast'),
            Type.Literal('user:read:blocked_users'),
            Type.Literal('user:manage:blocked_users'),
            Type.Literal('user:read:broadcast'),
            Type.Literal('user:read:chat'),
            Type.Literal('user:manage:chat_color'),
            Type.Literal('user:read:email'),
            Type.Literal('user:read:emotes'),
            Type.Literal('user:read:follows'),
            Type.Literal('user:read:moderated_channels'),
            Type.Literal('user:read:subscriptions'),
            Type.Literal('user:read:whispers'),
            Type.Literal('user:manage:whispers'),
            Type.Literal('user:write:chat'),
            Type.Literal('chat:edit'),
            Type.Literal('chat:read'),
            Type.Literal('whispers:read'),
          ]),
          { description: 'An array of all the scopes the user has granted to the client ID.' },
        ),
        has_authorized: Type.Boolean({
          description:
            'A boolean indicating whether or not the specified user has authorized this application.',
        }),
      }),
      { description: 'List of users and their authorized scopes.' },
    ),
  },
  { ref: 'GetAuthorizationByUserResponse' },
)

export type GetAuthorizationByUserResponse = Static<typeof GetAuthorizationByUserResponseSchema>

export const UserBlockListSchema = Type.Object(
  {
    user_id: Type.String({ description: 'An ID that identifies the blocked user.' }),
    user_login: Type.String({ description: 'The blocked user’s login name.' }),
    display_name: Type.String({ description: 'The blocked user’s display name.' }),
  },
  { ref: 'UserBlockList' },
)

export type UserBlockList = Static<typeof UserBlockListSchema>

export const GetUserBlockListResponseSchema = Type.Object(
  {
    data: Type.Array(UserBlockListSchema, {
      description:
        'The list of blocked users. The list is in descending order by when the user was blocked.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetUserBlockListResponse' },
)

export type GetUserBlockListResponse = Static<typeof GetUserBlockListResponseSchema>

export const UserExtensionSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies the extension.' }),
    version: Type.String({ description: "The extension's version." }),
    name: Type.String({ description: "The extension's name." }),
    can_activate: Type.Boolean({
      description:
        'A Boolean value that determines whether the extension is configured and can be activated. Is **true** if the extension is configured and can be activated.',
    }),
    type: Type.Array(
      Type.Union([
        Type.Literal('component'),
        Type.Literal('mobile'),
        Type.Literal('overlay'),
        Type.Literal('panel'),
      ]),
      {
        description:
          'The extension types that you can activate for this extension. Possible values are:  \n  \n* component\n* mobile\n* overlay\n* panel',
      },
    ),
  },
  { ref: 'UserExtension' },
)

export type UserExtension = Static<typeof UserExtensionSchema>

export const GetUserExtensionsResponseSchema = Type.Object(
  {
    data: Type.Array(UserExtensionSchema, {
      description: 'The list of extensions that the user has installed.',
    }),
  },
  { ref: 'GetUserExtensionsResponse' },
)

export type GetUserExtensionsResponse = Static<typeof GetUserExtensionsResponseSchema>

export const UserExtensionPanelSchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
    }),
    id: Type.Optional(Type.String({ description: 'An ID that identifies the extension.' })),
    version: Type.Optional(Type.String({ description: 'The extension’s version.' })),
    name: Type.Optional(Type.String({ description: 'The extension’s name.' })),
  },
  { ref: 'UserExtensionPanel' },
)

export type UserExtensionPanel = Static<typeof UserExtensionPanelSchema>

export const UserExtensionPanelUpdateSchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
    }),
    id: Type.Optional(Type.String({ description: 'An ID that identifies the extension.' })),
    version: Type.Optional(Type.String({ description: 'The extension’s version.' })),
  },
  { ref: 'UserExtensionPanelUpdate' },
)

export type UserExtensionPanelUpdate = Static<typeof UserExtensionPanelUpdateSchema>

export const UserExtensionOverlaySchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
    }),
    id: Type.Optional(Type.String({ description: 'An ID that identifies the extension.' })),
    version: Type.Optional(Type.String({ description: 'The extension’s version.' })),
    name: Type.Optional(Type.String({ description: 'The extension’s name.' })),
  },
  { ref: 'UserExtensionOverlay' },
)

export type UserExtensionOverlay = Static<typeof UserExtensionOverlaySchema>

export const UserExtensionOverlayUpdateSchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
    }),
    id: Type.Optional(Type.String({ description: 'An ID that identifies the extension.' })),
    version: Type.Optional(Type.String({ description: 'The extension’s version.' })),
  },
  { ref: 'UserExtensionOverlayUpdate' },
)

export type UserExtensionOverlayUpdate = Static<typeof UserExtensionOverlayUpdateSchema>

export const UserExtensionComponentSchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
    }),
    id: Type.Optional(Type.String({ description: 'An ID that identifies the extension.' })),
    version: Type.Optional(Type.String({ description: 'The extension’s version.' })),
    name: Type.Optional(Type.String({ description: 'The extension’s name.' })),
    x: Type.Optional(
      Type.Integer({ description: 'The x-coordinate where the extension is placed.' }),
    ),
    y: Type.Optional(
      Type.Integer({ description: 'The y-coordinate where the extension is placed.' }),
    ),
  },
  { ref: 'UserExtensionComponent' },
)

export type UserExtensionComponent = Static<typeof UserExtensionComponentSchema>

export const UserExtensionComponentUpdateSchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
    }),
    id: Type.Optional(Type.String({ description: 'An ID that identifies the extension.' })),
    version: Type.Optional(Type.String({ description: 'The extension’s version.' })),
    x: Type.Optional(
      Type.Integer({ description: 'The x-coordinate where the extension is placed.' }),
    ),
    y: Type.Optional(
      Type.Integer({ description: 'The y-coordinate where the extension is placed.' }),
    ),
  },
  { ref: 'UserExtensionComponentUpdate' },
)

export type UserExtensionComponentUpdate = Static<typeof UserExtensionComponentUpdateSchema>

export const GetUserActiveExtensionsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        {
          panel: Type.Optional(
            Type.Record(Type.String(), UserExtensionPanelSchema, {
              description:
                'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
            }),
          ),
          overlay: Type.Optional(
            Type.Record(Type.String(), UserExtensionOverlaySchema, {
              description:
                'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
            }),
          ),
          component: Type.Optional(
            Type.Record(Type.String(), UserExtensionComponentSchema, {
              description:
                'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
            }),
          ),
        },
        { description: 'The active extensions that the broadcaster has installed.' },
      ),
    ),
  },
  { ref: 'GetUserActiveExtensionsResponse' },
)

export type GetUserActiveExtensionsResponse = Static<typeof GetUserActiveExtensionsResponseSchema>

export const UpdateUserExtensionsBodySchema = Type.Object(
  {
    data: Type.Object(
      {
        panel: Type.Optional(Type.Record(Type.String(), UserExtensionPanelUpdateSchema)),
        overlay: Type.Optional(Type.Record(Type.String(), UserExtensionOverlayUpdateSchema)),
        component: Type.Optional(Type.Record(Type.String(), UserExtensionComponentUpdateSchema)),
      },
      {
        description:
          'The extensions to update. The `data` field is a dictionary of extension types. The dictionary’s possible keys are: panel, overlay, or component. The key’s value is a dictionary of extensions.  \n  \nFor the extension’s dictionary, the key is a sequential number beginning with 1\\. For panel and overlay extensions, the key’s value is an object that contains the following fields: `active` (true/false), `id` (the extension’s ID), and `version` (the extension’s version).  \n  \nFor component extensions, the key’s value includes the above fields plus the `x` and `y` fields, which identify the coordinate where the extension is placed.',
      },
    ),
  },
  { ref: 'UpdateUserExtensionsBody' },
)

export type UpdateUserExtensionsBody = Static<typeof UpdateUserExtensionsBodySchema>

export const UpdateUserExtensionsResponseSchema = Type.Object(
  {
    data: Type.Object(
      {
        panel: Type.Record(Type.String(), UserExtensionPanelSchema, {
          description:
            'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
        }),
        overlay: Type.Record(Type.String(), UserExtensionOverlaySchema, {
          description:
            'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
        }),
        component: Type.Record(Type.String(), UserExtensionComponentSchema, {
          description:
            'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
        }),
      },
      { description: 'The extensions that the broadcaster updated.' },
    ),
  },
  { ref: 'UpdateUserExtensionsResponse' },
)

export type UpdateUserExtensionsResponse = Static<typeof UpdateUserExtensionsResponseSchema>

export const VideoSchema = Type.Object(
  {
    id: Type.String({ description: 'An ID that identifies the video.' }),
    stream_id: Type.Union([
      Type.String({
        description:
          'The ID of the stream that the video originated from if the video\'s type is "archive;" otherwise, **null**.',
      }),
      Type.Null(),
    ]),
    user_id: Type.String({ description: 'The ID of the broadcaster that owns the video.' }),
    user_login: Type.String({ description: "The broadcaster's login name." }),
    user_name: Type.String({ description: "The broadcaster's display name." }),
    title: Type.String({ description: "The video's title." }),
    description: Type.String({ description: "The video's description." }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time, in UTC, of when the video was created. The timestamp is in RFC3339 format.',
    }),
    published_at: Type.String({
      format: 'date-time',
      description:
        'The date and time, in UTC, of when the video was published. The timestamp is in RFC3339 format.',
    }),
    url: Type.String({ description: "The video's URL." }),
    thumbnail_url: Type.String({
      description:
        'A URL to a thumbnail image of the video. Before using the URL, you must replace the `%{width}` and `%{height}` placeholders with the width and height of the thumbnail you want returned. Due to current limitations, `${width}` must be 320 and `${height}` must be 180.',
    }),
    viewable: Type.String({ description: "The video's viewable state. Always set to **public**." }),
    view_count: Type.Integer({
      description: 'The number of times that users have watched the video.',
    }),
    language: Type.String({
      description:
        'The ISO 639-1 two-letter language code that the video was broadcast in. For example, the language code is DE if the video was broadcast in German. For a list of supported languages, see [Supported Stream Language](https://help.twitch.tv/s/article/languages-on-twitch#streamlang). The language value is "other" if the video was broadcast in a language not in the list of supported languages.',
    }),
    type: Type.Union([Type.Literal('archive'), Type.Literal('highlight'), Type.Literal('upload')], {
      description:
        "The video's type. Possible values are:  \n  \n* archive — An on-demand video (VOD) of one of the broadcaster's past streams.\n* highlight — A highlight reel of one of the broadcaster's past streams. See [Creating Highlights](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n* upload — A video that the broadcaster uploaded to their video library. See Upload under [Video Producer](https://help.twitch.tv/s/article/video-on-demand?language=en%5FUS#videoproducer).",
    }),
    duration: Type.String({
      description:
        "The video's length in ISO 8601 duration format. For example, 3m21s represents 3 minutes, 21 seconds.",
    }),
    muted_segments: Type.Union([
      Type.Array(
        Type.Object({
          duration: Type.Integer({ description: 'The duration of the muted segment, in seconds.' }),
          offset: Type.Integer({
            description:
              'The offset, in seconds, from the beginning of the video to where the muted segment begins.',
          }),
        }),
        { description: 'The segments that Twitch Audio Recognition muted; otherwise, **null**.' },
      ),
      Type.Null(),
    ]),
  },
  { ref: 'Video' },
)

export type Video = Static<typeof VideoSchema>

export const GetVideosResponseSchema = Type.Object(
  {
    data: Type.Array(VideoSchema, {
      description: 'The list of published videos that match the filter criteria.',
    }),
    pagination: Type.Optional(
      Type.Object(
        {
          cursor: Type.Optional(
            Type.String({
              description:
                "The cursor used to get the next page of results. Use the cursor to set the request's _after_ or _before_ query parameter depending on whether you're paging forwards or backwards through the results.",
            }),
          ),
        },
        {
          description:
            'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        },
      ),
    ),
  },
  { ref: 'GetVideosResponse' },
)

export type GetVideosResponse = Static<typeof GetVideosResponseSchema>

export const DeleteVideosResponseSchema = Type.Object(
  {
    data: Type.Array(Type.String(), {
      description: 'The list of IDs of the videos that were deleted.',
    }),
  },
  { ref: 'DeleteVideosResponse' },
)

export type DeleteVideosResponse = Static<typeof DeleteVideosResponseSchema>

export const SendWhisperBodySchema = Type.Object(
  {
    message: Type.String({
      description:
        "The whisper message to send. The message must not be empty.  \n  \nThe maximum message lengths are:  \n  \n* 500 characters if the user you're sending the message to hasn't whispered you before.\n* 10,000 characters if the user you're sending the message to has whispered you before.\n  \nMessages that exceed the maximum length are truncated.",
    }),
  },
  { ref: 'SendWhisperBody' },
)

export type SendWhisperBody = Static<typeof SendWhisperBodySchema>

export const TwitchAuthSecurityScheme = {
  type: 'oauth2',
  flows: {
    implicit: {
      authorizationUrl: 'https://id.twitch.tv/oauth2/authorize',
      refreshUrl: 'https://id.twitch.tv/oauth2/token',
      scopes: {
        'analytics:read:extensions':
          'View analytics data for the Twitch Extensions owned by the authenticated account.',
        'analytics:read:games':
          'View analytics data for the games owned by the authenticated account.',
        'bits:read': 'View Bits-related products and redemptions for a channel.',
        'channel:bot':
          'Joins your channel’s chatroom as a bot user, and perform chat-related actions as that user.',
        'channel:manage:ads': 'Manage ads schedule on a channel.',
        'channel:read:ads': 'Read the ads schedule and details on your channel.',
        'channel:manage:broadcast':
          'Manage a channel’s broadcast configuration, including updating channel configuration and managing stream markers and stream tags.',
        'channel:read:charity': 'Read charity campaign details and user donations on your channel.',
        'channel:manage:clips': 'Manage Clips for a channel.',
        'channel:edit:commercial': 'Run commercials on a channel.',
        'channel:read:editors': 'View a list of users with the editor role for a channel.',
        'channel:manage:extensions':
          'Manage a channel’s Extension configuration, including activating Extensions.',
        'channel:read:goals': 'View Creator Goals for a channel.',
        'channel:read:guest_star': 'Read Guest Star details for your channel.',
        'channel:manage:guest_star': 'Manage Guest Star for your channel.',
        'channel:read:hype_train': 'View Hype Train information for a channel.',
        'channel:manage:moderators': 'Add or remove the moderator role from users in your channel.',
        'channel:read:polls': 'View a channel’s polls.',
        'channel:manage:polls': 'Manage a channel’s polls.',
        'channel:read:predictions': 'View a channel’s Channel Points Predictions.',
        'channel:manage:predictions': 'Manage of channel’s Channel Points Predictions',
        'channel:manage:raids': 'Manage a channel raiding another channel.',
        'channel:read:redemptions':
          'View Channel Points custom rewards and their redemptions on a channel.',
        'channel:manage:redemptions':
          'Manage Channel Points custom rewards and their redemptions on a channel.',
        'channel:manage:schedule': 'Manage a channel’s stream schedule.',
        'channel:read:stream_key': 'View an authorized user’s stream key.',
        'channel:read:subscriptions':
          'View a list of all subscribers to a channel and check if a user is subscribed to a channel.',
        'channel:manage:videos': 'Manage a channel’s videos, including deleting videos.',
        'channel:read:vips': 'Read the list of VIPs in your channel.',
        'channel:manage:vips': 'Add or remove the VIP role from users in your channel.',
        'channel:moderate': 'Perform moderation actions in a channel.',
        'clips:edit': 'Manage Clips for a channel.',
        'editor:manage:clips': 'Manage Clips as an editor.',
        'moderation:read':
          'View a channel’s moderation data including Moderators, Bans, Timeouts, and Automod settings.',
        'moderator:manage:announcements':
          'Send announcements in channels where you have the moderator role.',
        'moderator:manage:automod':
          'Manage messages held for review by AutoMod in channels where you are a moderator.',
        'moderator:read:automod_settings': 'View a broadcaster’s AutoMod settings.',
        'moderator:manage:automod_settings': 'Manage a broadcaster’s AutoMod settings.',
        'moderator:read:banned_users':
          'Read the list of bans or unbans in channels where you have the moderator role.',
        'moderator:manage:banned_users': 'Ban and unban users.',
        'moderator:read:blocked_terms': 'View a broadcaster’s list of blocked terms.',
        'moderator:manage:blocked_terms': 'Manage a broadcaster’s list of blocked terms.',
        'moderator:read:chat_messages':
          'Read deleted chat messages in channels where you have the moderator role and get pinned chat messages.',
        'moderator:manage:chat_messages':
          'Delete chat messages in channels where you have the moderator role and manage pinned chat messages.',
        'moderator:read:chat_settings': 'View a broadcaster’s chat room settings.',
        'moderator:manage:chat_settings': 'Manage a broadcaster’s chat room settings.',
        'moderator:read:chatters': 'View the chatters in a broadcaster’s chat room.',
        'moderator:read:followers': 'Read the followers of a broadcaster.',
        'moderator:read:guest_star':
          'Read Guest Star details for channels where you are a Guest Star moderator.',
        'moderator:manage:guest_star':
          'Manage Guest Star for channels where you are a Guest Star moderator.',
        'moderator:read:moderators':
          'Read the list of moderators in channels where you have the moderator role.',
        'moderator:read:shield_mode': 'View a broadcaster’s Shield Mode status.',
        'moderator:manage:shield_mode': 'Manage a broadcaster’s Shield Mode status.',
        'moderator:read:shoutouts': 'View a broadcaster’s shoutouts.',
        'moderator:manage:shoutouts': 'Manage a broadcaster’s shoutouts.',
        'moderator:read:suspicious_users':
          'Read chat messages from suspicious users and see users flagged as suspicious in channels where the user has the moderator role.',
        'moderator:manage:suspicious_users':
          'Manage suspicious user statuses in channels where the user has the moderator role.',
        'moderator:read:unban_requests': 'View a broadcaster’s unban requests.',
        'moderator:manage:unban_requests': 'Manage a broadcaster’s unban requests.',
        'moderator:read:vips':
          'Read the list of VIPs in channels where you have the moderator role.',
        'moderator:read:warnings': 'Read warnings in channels where you have the moderator role.',
        'moderator:manage:warnings': 'Warn users in channels where you have the moderator role.',
        'user:bot':
          'Join a specified chat channel as your user and appear as a bot, and perform chat-related actions as your user.',
        'user:edit': 'Manage a user object.',
        'user:edit:broadcast':
          'View and edit a user’s broadcasting configuration, including Extension configurations.',
        'user:read:blocked_users': 'View the block list of a user.',
        'user:manage:blocked_users': 'Manage the block list of a user.',
        'user:read:broadcast':
          'View a user’s broadcasting configuration, including Extension configurations.',
        'user:read:chat':
          'Receive chatroom messages and informational notifications relating to a channel’s chatroom.',
        'user:manage:chat_color': 'Update the color used for the user’s name in chat.',
        'user:read:email': 'View a user’s email address.',
        'user:read:emotes': 'View emotes available to a user',
        'user:read:follows': 'View the list of channels a user follows.',
        'user:read:moderated_channels':
          'Read the list of channels you have moderator privileges in.',
        'user:read:subscriptions': 'View if an authorized user is subscribed to specific channels.',
        'user:read:whispers': 'Receive whispers sent to your user.',
        'user:manage:whispers':
          'Receive whispers sent to your user, and send whispers on your user’s behalf.',
        'user:write:chat': 'Send chat messages to a chatroom.',
        'chat:edit': 'Send chat messages to a chatroom using an IRC connection.',
        'chat:read': 'View chat messages sent in a chatroom using an IRC connection.',
        'whispers:read': 'Receive whisper messages for your user using PubSub.',
      },
    },
  },
}
