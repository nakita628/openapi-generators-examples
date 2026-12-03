import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StartCommercialBodySchema = z.object({
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the partner or affiliate broadcaster that wants to run the commercial. This ID must match the user ID found in the OAuth token.',
    }),
  length: z
    .int32()
    .meta({
      description:
        'The length of the commercial to run, in seconds. Twitch tries to serve a commercial that’s the requested length, but it may be shorter or longer. The maximum length you should request is 180 seconds.',
    }),
})

export type StartCommercialBody = z.infer<typeof StartCommercialBodySchema>

export const StartCommercialResponseSchema = z.object({
  data: z
    .array(
      z.object({
        length: z
          .int32()
          .meta({
            description:
              'The length of the commercial you requested. If you request a commercial that’s longer than 180 seconds, the API uses 180 seconds.',
          }),
        message: z
          .string()
          .meta({
            description: 'A message that indicates whether Twitch was able to serve an ad.',
          }),
        retry_after: z
          .int32()
          .meta({
            description: 'The number of seconds you must wait before running another commercial.',
          }),
      }),
    )
    .meta({
      description:
        'An array that contains a single object with the status of your start commercial request.',
    }),
})

export type StartCommercialResponse = z.infer<typeof StartCommercialResponseSchema>

export const GetAdScheduleResponseSchema = z.object({
  data: z
    .array(
      z.object({
        snooze_count: z
          .int32()
          .meta({ description: 'The number of snoozes available for the broadcaster.' }),
        snooze_refresh_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
          }),
        next_ad_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
          }),
        duration: z
          .int32()
          .meta({ description: 'The length in seconds of the scheduled upcoming ad break.' }),
        last_ad_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The UTC timestamp of the broadcaster’s last ad-break, in RFC3339 format. Empty if the channel has not run an ad or is not live.',
          }),
        preroll_free_time: z
          .int32()
          .meta({
            description:
              'The amount of pre-roll free time remaining for the channel in seconds. Returns 0 if they are currently not pre-roll free.',
          }),
      }),
    )
    .meta({
      description: 'A list that contains information related to the channel’s ad schedule.',
    }),
})

export type GetAdScheduleResponse = z.infer<typeof GetAdScheduleResponseSchema>

export const SnoozeNextAdResponseSchema = z.object({
  data: z
    .array(
      z.object({
        snooze_count: z
          .int32()
          .meta({ description: 'The number of snoozes available for the broadcaster.' }),
        snooze_refresh_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
          }),
        next_ad_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
          }),
      }),
    )
    .meta({
      description:
        'A list that contains information about the channel’s snoozes and next upcoming ad after successfully snoozing.',
    }),
})

export type SnoozeNextAdResponse = z.infer<typeof SnoozeNextAdResponseSchema>

export const ExtensionAnalyticsSchema = z.object({
  extension_id: z
    .string()
    .meta({
      description: 'An ID that identifies the extension that the report was generated for.',
    }),
  URL: z
    .string()
    .meta({
      description: 'The URL that you use to download the report. The URL is valid for 5 minutes.',
    }),
  type: z.string().meta({ description: 'The type of report.' }),
  date_range: z
    .object({
      started_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The reporting window’s start date.' }),
      ended_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The reporting window’s end date.' }),
    })
    .meta({ description: 'The reporting window’s start and end dates, in RFC3339 format.' }),
})

export type ExtensionAnalytics = z.infer<typeof ExtensionAnalyticsSchema>

export const GetExtensionAnalyticsResponseSchema = z.object({
  data: z
    .array(ExtensionAnalyticsSchema)
    .meta({
      description:
        'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the extension was used. The array is empty if there are no reports.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetExtensionAnalyticsResponse = z.infer<typeof GetExtensionAnalyticsResponseSchema>

export const GameAnalyticsSchema = z.object({
  game_id: z
    .string()
    .meta({ description: 'An ID that identifies the game that the report was generated for.' }),
  URL: z
    .string()
    .meta({
      description: 'The URL that you use to download the report. The URL is valid for 5 minutes.',
    }),
  type: z.string().meta({ description: 'The type of report.' }),
  date_range: z
    .object({
      started_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The reporting window’s start date.' }),
      ended_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The reporting window’s end date.' }),
    })
    .meta({ description: 'The reporting window’s start and end dates, in RFC3339 format.' }),
})

export type GameAnalytics = z.infer<typeof GameAnalyticsSchema>

export const GetGameAnalyticsResponseSchema = z.object({
  data: z
    .array(GameAnalyticsSchema)
    .meta({
      description:
        'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the game was used. A report is available only if the game was broadcast for at least 5 hours over the reporting period. The array is empty if there are no reports.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetGameAnalyticsResponse = z.infer<typeof GetGameAnalyticsResponseSchema>

export const BitsLeaderboardSchema = z.object({
  user_id: z.string().meta({ description: 'An ID that identifies a user on the leaderboard.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  rank: z.int32().meta({ description: 'The user’s position on the leaderboard.' }),
  score: z.int32().meta({ description: 'The number of Bits the user has cheered.' }),
})

export type BitsLeaderboard = z.infer<typeof BitsLeaderboardSchema>

export const GetBitsLeaderboardResponseSchema = z.object({
  data: z
    .array(BitsLeaderboardSchema)
    .meta({
      description:
        'A list of leaderboard leaders. The leaders are returned in rank order by how much they’ve cheered. The array is empty if nobody has cheered bits.',
    }),
  date_range: z
    .object({
      started_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The reporting window’s start date.' }),
      ended_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The reporting window’s end date.' }),
    })
    .meta({
      description:
        'The reporting window’s start and end dates, in RFC3339 format. The dates are calculated by using the _started\\_at_ and _period_ query parameters. If you don’t specify the _started\\_at_ query parameter, the fields contain empty strings.',
    }),
  total: z
    .int32()
    .meta({
      description:
        'The number of ranked users in `data`. This is the value in the _count_ query parameter or the total number of entries on the leaderboard, whichever is less.',
    }),
})

export type GetBitsLeaderboardResponse = z.infer<typeof GetBitsLeaderboardResponseSchema>

export const CheermoteImageFormatSchema = z.object({
  '1': z.string().exactOptional(),
  '2': z.string().exactOptional(),
  '3': z.string().exactOptional(),
  '4': z.string().exactOptional(),
  '1.5': z.string().exactOptional(),
})

export type CheermoteImageFormat = z.infer<typeof CheermoteImageFormatSchema>

export const CheermoteImageThemeSchema = z.object({
  animated: CheermoteImageFormatSchema.exactOptional(),
  static: CheermoteImageFormatSchema.exactOptional(),
})

export type CheermoteImageTheme = z.infer<typeof CheermoteImageThemeSchema>

export const CheermoteImagesSchema = z.object({
  light: CheermoteImageThemeSchema.exactOptional(),
  dark: CheermoteImageThemeSchema.exactOptional(),
})

export type CheermoteImages = z.infer<typeof CheermoteImagesSchema>

export const CheermoteSchema = z.object({
  prefix: z
    .string()
    .meta({
      description:
        'The name portion of the Cheermote string that you use in chat to cheer Bits. The full Cheermote string is the concatenation of {prefix} + {number of Bits}. For example, if the prefix is “Cheer” and you want to cheer 100 Bits, the full Cheermote string is Cheer100\\. When the Cheermote string is entered in chat, Twitch converts it to the image associated with the Bits tier that was cheered.',
    }),
  tiers: z
    .array(
      z.object({
        min_bits: z
          .int32()
          .meta({
            description:
              'The minimum number of Bits that you must cheer at this tier level. The maximum number of Bits that you can cheer at this level is determined by the required minimum Bits of the next tier level minus 1\\. For example, if `min_bits` is 1 and `min_bits` for the next tier is 100, the Bits range for this tier level is 1 through 99\\. The minimum Bits value of the last tier is the maximum number of Bits you can cheer using this Cheermote. For example, 10000.',
          }),
        id: z
          .enum(['1', '100', '500', '1000', '5000', '10000', '100000'])
          .meta({
            description:
              'The tier level. Possible tiers are:  \n  \n* 1\n* 100\n* 500\n* 1000\n* 5000\n* 10000\n* 100000',
          }),
        color: z
          .string()
          .meta({
            description:
              'The hex code of the color associated with this tier level (for example, #979797).',
          }),
        images: CheermoteImagesSchema,
        can_cheer: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether users can cheer at this tier level.',
          }),
        show_in_bits_card: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether this tier level is shown in the Bits card. Is **true** if this tier level is shown in the Bits card.',
          }),
      }),
    )
    .meta({
      description:
        'A list of tier levels that the Cheermote supports. Each tier identifies the range of Bits that you can cheer at that tier level and an image that graphically identifies the tier level.',
    }),
  type: z
    .enum([
      'global_first_party',
      'global_third_party',
      'channel_custom',
      'display_only',
      'sponsored',
    ])
    .meta({
      description:
        "The type of Cheermote. Possible values are:  \n  \n* global\\_first\\_party — A Twitch-defined Cheermote that is shown in the Bits card.\n* global\\_third\\_party — A Twitch-defined Cheermote that is not shown in the Bits card.\n* channel\\_custom — A broadcaster-defined Cheermote.\n* display\\_only — Do not use; for internal use only.\n* sponsored — A sponsor-defined Cheermote. When used, the sponsor adds additional Bits to the amount that the user cheered. For example, if the user cheered Terminator100, the broadcaster might receive 110 Bits, which includes the sponsor's 10 Bits contribution.",
    }),
  order: z
    .int32()
    .meta({
      description:
        'The order that the Cheermotes are shown in the Bits card. The numbers may not be consecutive. For example, the numbers may jump from 1 to 7 to 13\\. The order numbers are unique within a Cheermote type (for example, global\\_first\\_party) but may not be unique amongst all Cheermotes in the response.',
    }),
  last_updated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time, in RFC3339 format, when this Cheermote was last updated.',
    }),
  is_charitable: z
    .boolean()
    .meta({
      description:
        'A Boolean value that indicates whether this Cheermote provides a charitable contribution match during charity campaigns.',
    }),
})

export type Cheermote = z.infer<typeof CheermoteSchema>

export const GetCheermotesResponseSchema = z.object({
  data: z
    .array(CheermoteSchema)
    .meta({
      description:
        'The list of Cheermotes. The list is in ascending order by the `order` field’s value.',
    }),
})

export type GetCheermotesResponse = z.infer<typeof GetCheermotesResponseSchema>

export const GetCustomPowerUpResponseSchema = z.object({
  data: z
    .array(
      z.object({
        broadcaster_id: z
          .string()
          .meta({ description: 'The ID that uniquely identifies the broadcaster.' }),
        broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
        broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
        id: z
          .string()
          .meta({ description: 'The ID that uniquely identifies this custom Power-up.' }),
        title: z.string().meta({ description: 'The title of the custom Power-up.' }),
        prompt: z
          .string()
          .meta({
            description:
              'The prompt shown to the viewer when they redeem the custom Power-up if user input is required (see the `is_user_input_required` field).',
          }),
        bits: z.int32().meta({ description: 'The amount of Bits for the custom Power-up.' }),
        image: z
          .object({
            url_1x: z.string().meta({ description: 'The URL to a small version of the image.' }),
            url_2x: z.string().meta({ description: 'The URL to a medium version of the image.' }),
            url_4x: z.string().meta({ description: 'The URL to a large version of the image.' }),
          })
          .meta({
            description:
              'A set of custom images for the custom Power-up. This field is **null** if the broadcaster didn’t upload images.',
          }),
        default_image: z
          .object({
            url_1x: z.string().meta({ description: 'The URL to a small version of the image.' }),
            url_2x: z.string().meta({ description: 'The URL to a medium version of the image.' }),
            url_4x: z.string().meta({ description: 'The URL to a large version of the image.' }),
          })
          .meta({ description: 'A set of default images for the custom Power-up.' }),
        background_color: z
          .string()
          .meta({
            description:
              'The background color to use for the custom Power-up. The color is in Hex format (for example, #00E5CB).',
          }),
        is_enabled: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether the custom Power-up is enabled. Is **true** if enabled; otherwise, **false**. Disabled custom Power-ups aren’t shown to the user.',
          }),
        is_user_input_required: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether the user must enter information when redeeming the custom Power-up. Is **true** if the user is prompted.',
          }),
        max_per_stream_setting: z
          .object({
            is_enabled: z
              .boolean()
              .meta({
                description:
                  'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per live stream. Is **true** if the custom Power-up applies a limit.',
              }),
            max_per_stream: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The maximum number of redemptions allowed per live stream.' }),
          })
          .meta({
            description:
              'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
          }),
        max_per_user_per_stream_setting: z
          .object({
            is_enabled: z
              .boolean()
              .meta({
                description:
                  'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the custom Power-up applies a limit.',
              }),
            max_per_user_per_stream: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'The maximum number of redemptions allowed per user per live stream.',
              }),
          })
          .meta({
            description:
              'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
          }),
        global_cooldown_setting: z
          .object({
            is_enabled: z
              .boolean()
              .meta({
                description:
                  'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
              }),
            global_cooldown_seconds: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The cooldown period, in seconds.' }),
          })
          .meta({
            description:
              'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
          }),
        is_paused: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether the custom Power-up is currently paused. Is **true** if the custom Power-up is paused. Viewers can’t redeem paused custom Power-ups.',
          }),
        is_in_stock: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether the custom Power-up is currently in stock. Is **true** if the custom Power-up is in stock. Viewers can’t redeem out of stock custom Power-ups.',
          }),
        redemptions_redeemed_current_stream: z
          .int32()
          .nullable()
          .meta({
            description:
              'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
          }),
        cooldown_expires_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The timestamp of when the cooldown period expires. Is **null** if the custom Power-up isn’t in a cooldown state. See the `global_cooldown_setting` field.',
          }),
      }),
    )
    .meta({
      description:
        'A list of custom Power-ups. The list is in ascending order by `id`. If the broadcaster hasn’t created custom Power-ups, the list is empty.',
    }),
})

export type GetCustomPowerUpResponse = z.infer<typeof GetCustomPowerUpResponseSchema>

export const ExtensionTransactionSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies the transaction.' }),
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The UTC date and time (in RFC3339 format) of the transaction.' }),
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster that owns the channel where the transaction occurred.',
    }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  user_id: z
    .string()
    .meta({ description: 'The ID of the user that purchased the digital product.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  product_type: z
    .literal('BITS_IN_EXTENSION')
    .meta({
      description: 'The type of transaction. Possible values are:  \n  \n* BITS\\_IN\\_EXTENSION',
    }),
  product_data: z
    .object({
      sku: z.string().meta({ description: 'An ID that identifies the digital product.' }),
      domain: z.string().meta({ description: "Set to `twitch.ext.` \\+ `<the extension's ID>`." }),
      cost: z
        .object({
          amount: z.int32().meta({ description: 'The amount exchanged for the digital product.' }),
          type: z
            .literal('bits')
            .meta({
              description: 'The type of currency exchanged. Possible values are:  \n  \n* bits',
            }),
        })
        .meta({ description: 'Contains details about the digital product’s cost.' }),
      inDevelopment: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether the product is in development. Is **true** if the digital product is in development and cannot be exchanged.',
        }),
      displayName: z.string().meta({ description: 'The name of the digital product.' }),
      expiration: z
        .string()
        .meta({
          description: 'This field is always empty since you may purchase only unexpired products.',
        }),
      broadcast: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether the data was broadcast to all instances of the extension. Is **true** if the data was broadcast to all instances.',
        }),
    })
    .meta({ description: 'Contains details about the digital product.' }),
})

export type ExtensionTransaction = z.infer<typeof ExtensionTransactionSchema>

export const GetExtensionTransactionsResponseSchema = z.object({
  data: z.array(ExtensionTransactionSchema).meta({ description: 'The list of transactions.' }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetExtensionTransactionsResponse = z.infer<
  typeof GetExtensionTransactionsResponseSchema
>

export const ChannelInformationSchema = z.object({
  broadcaster_id: z
    .string()
    .meta({ description: 'An ID that uniquely identifies the broadcaster.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  broadcaster_language: z
    .string()
    .meta({
      description:
        'The broadcaster’s preferred language. The value is an ISO 639-1 two-letter language code (for example, _en_ for English). The value is set to “other” if the language is not a Twitch supported language.',
    }),
  game_name: z
    .string()
    .meta({
      description:
        'The name of the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
    }),
  game_id: z
    .string()
    .meta({
      description:
        'An ID that uniquely identifies the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
    }),
  title: z
    .string()
    .meta({
      description:
        'The title of the stream that the broadcaster is currently streaming or last streamed. The value is an empty string if the broadcaster has never streamed.',
    }),
  delay: z
    .int32()
    .meta({
      description:
        'The value of the broadcaster’s stream delay setting, in seconds. This field’s value defaults to zero unless 1) the request specifies a user access token, 2) the ID in the _broadcaster\\_id_ query parameter matches the user ID in the access token, and 3) the broadcaster has partner status and they set a non-zero stream delay value.',
    }),
  tags: z.array(z.string()).meta({ description: 'The tags applied to the channel.' }),
  content_classification_labels: z
    .array(z.string())
    .meta({ description: 'The CCLs applied to the channel.' }),
  is_branded_content: z
    .boolean()
    .meta({ description: 'Boolean flag indicating if the channel has branded content.' }),
})

export type ChannelInformation = z.infer<typeof ChannelInformationSchema>

export const GetChannelInformationResponseSchema = z.object({
  data: z
    .array(ChannelInformationSchema)
    .meta({
      description:
        'A list that contains information about the specified channels. The list is empty if the specified channels weren’t found.',
    }),
})

export type GetChannelInformationResponse = z.infer<typeof GetChannelInformationResponseSchema>

export const ModifyChannelInformationBodySchema = z.object({
  game_id: z
    .string()
    .meta({
      description:
        'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
    })
    .exactOptional(),
  broadcaster_language: z
    .string()
    .meta({
      description:
        'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description: 'The title of the user’s stream. You may not set this field to an empty string.',
    })
    .exactOptional(),
  delay: z
    .int32()
    .meta({
      description:
        'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description:
        'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
    })
    .exactOptional(),
  content_classification_labels: z
    .array(
      z.object({
        id: z
          .enum([
            'DebatedSocialIssuesAndPolitics',
            'DrugsIntoxication',
            'SexualThemes',
            'ViolentGraphic',
            'Gambling',
            'ProfanityVulgarity',
          ])
          .meta({
            description:
              'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
          }),
        is_enabled: z
          .boolean()
          .meta({
            description:
              'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
          }),
      }),
    )
    .meta({
      description:
        'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
    })
    .exactOptional(),
  is_branded_content: z
    .boolean()
    .meta({ description: 'Boolean flag indicating if the channel has branded content.' })
    .exactOptional(),
})

export type ModifyChannelInformationBody = z.infer<typeof ModifyChannelInformationBodySchema>

export const ChannelEditorSchema = z.object({
  user_id: z
    .string()
    .meta({ description: 'An ID that uniquely identifies a user with editor permissions.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time, in RFC3339 format, when the user became one of the broadcaster’s editors.',
    }),
})

export type ChannelEditor = z.infer<typeof ChannelEditorSchema>

export const GetChannelEditorsResponseSchema = z.object({
  data: z
    .array(ChannelEditorSchema)
    .meta({
      description:
        'A list of users that are editors for the specified broadcaster. The list is empty if the broadcaster doesn’t have editors.',
    }),
})

export type GetChannelEditorsResponse = z.infer<typeof GetChannelEditorsResponseSchema>

export const GetFollowedChannelsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        broadcaster_id: z
          .string()
          .meta({
            description:
              'An ID that uniquely identifies the broadcaster that this user is following.',
          }),
        broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
        broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
        followed_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC timestamp when the user started following the broadcaster.',
          }),
      }),
    )
    .meta({
      description:
        'The list of broadcasters that the user follows. The list is in descending order by `followed_at` (with the most recently followed broadcaster first). The list is empty if the user doesn’t follow anyone.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
    })
    .exactOptional(),
  total: z
    .int32()
    .meta({
      description:
        'The total number of broadcasters that the user follows. As someone pages through the list, the number may change as the user follows or unfollows broadcasters.',
    }),
})

export type GetFollowedChannelsResponse = z.infer<typeof GetFollowedChannelsResponseSchema>

export const GetChannelFollowersResponseSchema = z.object({
  data: z
    .array(
      z.object({
        followed_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The UTC timestamp when the user started following the broadcaster.',
          }),
        user_id: z
          .string()
          .meta({
            description:
              'An ID that uniquely identifies the user that’s following the broadcaster.',
          }),
        user_login: z.string().meta({ description: 'The user’s login name.' }),
        user_name: z.string().meta({ description: 'The user’s display name.' }),
      }),
    )
    .meta({
      description:
        'The list of users that follow the specified broadcaster. The list is in descending order by `followed_at` (with the most recent follower first). The list is empty if nobody follows the broadcaster, the specified `user_id` isn’t in the follower list, the user access token is missing the **moderator:read:followers** scope, or the user isn’t the broadcaster or moderator for the channel.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
    })
    .exactOptional(),
  total: z
    .int32()
    .meta({
      description:
        'The total number of users that follow this broadcaster. As someone pages through the list, the number of users may change as users follow or unfollow the broadcaster.',
    }),
})

export type GetChannelFollowersResponse = z.infer<typeof GetChannelFollowersResponseSchema>

export const CreateCustomRewardsBodySchema = z.object({
  title: z
    .string()
    .meta({
      description:
        'The custom reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
    }),
  cost: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The cost of the reward, in Channel Points. The minimum is 1 point.' }),
  prompt: z
    .string()
    .meta({
      description:
        'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
    })
    .exactOptional(),
  is_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the reward is enabled. Viewers see only enabled rewards. The default is **true**.',
    })
    .exactOptional(),
  background_color: z
    .string()
    .meta({
      description:
        'The background color to use for the reward. Specify the color using Hex format (for example, #9147FF).',
    })
    .exactOptional(),
  is_user_input_required: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the user needs to enter information when redeeming the reward. See the `prompt` field. The default is **false**.',
    })
    .exactOptional(),
  is_max_per_stream_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). The default is **false**.',
    })
    .exactOptional(),
  max_per_stream: z
    .int32()
    .meta({
      description:
        'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
    })
    .exactOptional(),
  is_max_per_user_per_stream_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see the `max_per_user_per_stream` field). The default is **false**.',
    })
    .exactOptional(),
  max_per_user_per_stream: z
    .int32()
    .meta({
      description:
        'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. The minimum value is 1.',
    })
    .exactOptional(),
  is_global_cooldown_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether to apply a cooldown period between redemptions (see the `global_cooldown_seconds` field for the duration of the cooldown period). The default is **false**.',
    })
    .exactOptional(),
  global_cooldown_seconds: z
    .int32()
    .meta({
      description:
        'The cooldown period, in seconds. Applied only if the `is_global_cooldown_enabled` field is **true**. The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX.',
    })
    .exactOptional(),
  should_redemptions_skip_request_queue: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. The default is **false**.',
    })
    .exactOptional(),
})

export type CreateCustomRewardsBody = z.infer<typeof CreateCustomRewardsBodySchema>

export const CustomRewardSchema = z.object({
  broadcaster_id: z
    .string()
    .meta({ description: 'The ID that uniquely identifies the broadcaster.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  id: z.string().meta({ description: 'The ID that uniquely identifies this custom reward.' }),
  title: z.string().meta({ description: 'The title of the reward.' }),
  prompt: z
    .string()
    .meta({
      description:
        'The prompt shown to the viewer when they redeem the reward if user input is required. See the `is_user_input_required` field.',
    }),
  cost: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The cost of the reward in Channel Points.' }),
  image: z
    .object({
      url_1x: z.string().meta({ description: 'The URL to a small version of the image.' }),
      url_2x: z.string().meta({ description: 'The URL to a medium version of the image.' }),
      url_4x: z.string().meta({ description: 'The URL to a large version of the image.' }),
    })
    .meta({
      description:
        'A set of custom images for the reward. This field is **null** if the broadcaster didn’t upload images.',
    }),
  default_image: z
    .object({
      url_1x: z.string().meta({ description: 'The URL to a small version of the image.' }),
      url_2x: z.string().meta({ description: 'The URL to a medium version of the image.' }),
      url_4x: z.string().meta({ description: 'The URL to a large version of the image.' }),
    })
    .meta({ description: 'A set of default images for the reward.' }),
  background_color: z
    .string()
    .meta({
      description:
        'The background color to use for the reward. The color is in Hex format (for example, #00E5CB).',
    }),
  is_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the reward is enabled. Is **true** if enabled; otherwise, **false**. Disabled rewards aren’t shown to the user.',
    }),
  is_user_input_required: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the user must enter information when they redeem the reward. Is **true** if the user is prompted.',
    }),
  max_per_stream_setting: z
    .object({
      is_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per live stream. Is **true** if the reward applies a limit.',
        }),
      max_per_stream: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The maximum number of redemptions allowed per live stream.' }),
    })
    .meta({
      description:
        'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
    }),
  max_per_user_per_stream_setting: z
    .object({
      is_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the reward applies a limit.',
        }),
      max_per_user_per_stream: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The maximum number of redemptions allowed per user per live stream.',
        }),
    })
    .meta({
      description:
        'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
    }),
  global_cooldown_setting: z
    .object({
      is_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
        }),
      global_cooldown_seconds: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The cooldown period, in seconds.' }),
    })
    .meta({
      description:
        'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
    }),
  is_paused: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the reward is currently paused. Is **true** if the reward is paused. Viewers can’t redeem paused rewards.',
    }),
  is_in_stock: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the reward is currently in stock. Is **true** if the reward is in stock. Viewers can’t redeem out of stock rewards.',
    }),
  should_redemptions_skip_request_queue: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
    }),
  redemptions_redeemed_current_stream: z
    .int32()
    .nullable()
    .meta({
      description:
        'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
    }),
  cooldown_expires_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The timestamp of when the cooldown period expires. Is **null** if the reward isn’t in a cooldown state. See the `global_cooldown_setting` field.',
    }),
})

export type CustomReward = z.infer<typeof CustomRewardSchema>

export const CreateCustomRewardsResponseSchema = z.object({
  data: z
    .array(CustomRewardSchema)
    .meta({ description: 'A list that contains the single custom reward you created.' }),
})

export type CreateCustomRewardsResponse = z.infer<typeof CreateCustomRewardsResponseSchema>

export const GetCustomRewardResponseSchema = z.object({
  data: z
    .array(CustomRewardSchema)
    .meta({
      description:
        'A list of custom rewards. The list is in ascending order by `id`. If the broadcaster hasn’t created custom rewards, the list is empty.',
    }),
})

export type GetCustomRewardResponse = z.infer<typeof GetCustomRewardResponseSchema>

export const CustomRewardRedemptionSchema = z.object({
  broadcaster_id: z
    .string()
    .meta({ description: 'The ID that uniquely identifies the broadcaster.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  id: z.string().meta({ description: 'The ID that uniquely identifies this redemption..' }),
  user_id: z.string().meta({ description: 'The ID of the user that redeemed the reward.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
  reward: z
    .object({
      id: z.string().meta({ description: 'The ID that uniquely identifies the reward.' }),
      title: z.string().meta({ description: 'The reward’s title.' }),
      prompt: z
        .string()
        .meta({ description: 'The prompt displayed to the viewer if user input is required.' }),
      cost: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The reward’s cost, in Channel Points.' }),
    })
    .meta({ description: 'An object that describes the reward that the user redeemed.' }),
  user_input: z
    .string()
    .meta({
      description:
        'The text that the user entered at the prompt when they redeemed the reward; otherwise, an empty string if user input was not required.',
    }),
  status: z
    .enum(['CANCELED', 'FULFILLED', 'UNFULFILLED'])
    .meta({
      description:
        'The state of the redemption. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n* UNFULFILLED',
    }),
  redeemed_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time of when the reward was redeemed, in RFC3339 format.' }),
})

export type CustomRewardRedemption = z.infer<typeof CustomRewardRedemptionSchema>

export const GetCustomRewardRedemptionResponseSchema = z.object({
  data: z
    .array(CustomRewardRedemptionSchema)
    .meta({
      description:
        'The list of redemptions for the specified reward. The list is empty if there are no redemptions that match the redemption criteria.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetCustomRewardRedemptionResponse = z.infer<
  typeof GetCustomRewardRedemptionResponseSchema
>

export const UpdateCustomRewardBodySchema = z.object({
  title: z
    .string()
    .meta({
      description:
        'The reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
    })
    .exactOptional(),
  prompt: z
    .string()
    .meta({
      description:
        'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
    })
    .exactOptional(),
  cost: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The cost of the reward, in channel points. The minimum is 1 point.' })
    .exactOptional(),
  background_color: z
    .string()
    .meta({
      description:
        'The background color to use for the reward. Specify the color using Hex format (for example, \\\\#00E5CB).',
    })
    .exactOptional(),
  is_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that indicates whether the reward is enabled. Set to **true** to enable the reward. Viewers see only enabled rewards.',
    })
    .exactOptional(),
  is_user_input_required: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether users must enter information to redeem the reward. Set to **true** if user input is required. See the `prompt` field.',
    })
    .exactOptional(),
  is_max_per_stream_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). Set to **true** to limit redemptions.',
    })
    .exactOptional(),
  max_per_stream: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
    })
    .exactOptional(),
  is_max_per_user_per_stream_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see `max_per_user_per_stream`). The minimum value is 1\\. Set to **true** to limit redemptions.',
    })
    .exactOptional(),
  max_per_user_per_stream: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**.',
    })
    .exactOptional(),
  is_global_cooldown_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether to apply a cooldown period between redemptions. Set to **true** to apply a cooldown period. For the duration of the cooldown period, see `global_cooldown_seconds`.',
    })
    .exactOptional(),
  global_cooldown_seconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The cooldown period, in seconds. Applied only if `is_global_cooldown_enabled` is **true**. The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60.',
    })
    .exactOptional(),
  is_paused: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether to pause the reward. Set to **true** to pause the reward. Viewers can’t redeem paused rewards..',
    })
    .exactOptional(),
  should_redemptions_skip_request_queue: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
    })
    .exactOptional(),
})

export type UpdateCustomRewardBody = z.infer<typeof UpdateCustomRewardBodySchema>

export const UpdateCustomRewardResponseSchema = z.object({
  data: z
    .array(CustomRewardSchema)
    .meta({ description: 'The list contains the single reward that you updated.' }),
})

export type UpdateCustomRewardResponse = z.infer<typeof UpdateCustomRewardResponseSchema>

export const UpdateRedemptionStatusBodySchema = z.object({
  status: z
    .enum(['CANCELED', 'FULFILLED'])
    .meta({
      description:
        'The status to set the redemption to. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n  \nSetting the status to CANCELED refunds the user’s channel points.',
    }),
})

export type UpdateRedemptionStatusBody = z.infer<typeof UpdateRedemptionStatusBodySchema>

export const UpdateRedemptionStatusResponseSchema = z.object({
  data: z
    .array(CustomRewardRedemptionSchema)
    .meta({ description: 'The list contains the single redemption that you updated.' }),
})

export type UpdateRedemptionStatusResponse = z.infer<typeof UpdateRedemptionStatusResponseSchema>

export const CharityCampaignSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies the charity campaign.' }),
  broadcaster_id: z
    .string()
    .meta({ description: 'An ID that identifies the broadcaster that’s running the campaign.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  charity_name: z.string().meta({ description: 'The charity’s name.' }),
  charity_description: z.string().meta({ description: 'A description of the charity.' }),
  charity_logo: z
    .string()
    .meta({
      description:
        'A URL to an image of the charity’s logo. The image’s type is PNG and its size is 100px X 100px.',
    }),
  charity_website: z.string().meta({ description: 'A URL to the charity’s website.' }),
  current_amount: z
    .object({
      value: z
        .int32()
        .meta({
          description:
            'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
        }),
      decimal_places: z
        .int32()
        .meta({
          description:
            'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
        }),
      currency: z
        .string()
        .meta({
          description:
            'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
        }),
    })
    .meta({ description: 'The current amount of donations that the campaign has received.' }),
  target_amount: z
    .object({
      value: z
        .int32()
        .meta({
          description:
            'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
        }),
      decimal_places: z
        .int32()
        .meta({
          description:
            'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
        }),
      currency: z
        .string()
        .meta({
          description:
            'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
        }),
    })
    .meta({
      description:
        'The campaign’s fundraising goal. This field is **null** if the broadcaster has not defined a fundraising goal.',
    }),
})

export type CharityCampaign = z.infer<typeof CharityCampaignSchema>

export const GetCharityCampaignResponseSchema = z.object({
  data: z
    .array(CharityCampaignSchema)
    .meta({
      description:
        'A list that contains the charity campaign that the broadcaster is currently running. The list is empty if the broadcaster is not running a charity campaign; the campaign information is not available after the campaign ends.',
    }),
})

export type GetCharityCampaignResponse = z.infer<typeof GetCharityCampaignResponseSchema>

export const CharityCampaignDonationSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'An ID that identifies the donation. The ID is unique across campaigns.',
    }),
  campaign_id: z
    .string()
    .meta({
      description: 'An ID that identifies the charity campaign that the donation applies to.',
    }),
  user_id: z
    .string()
    .meta({ description: 'An ID that identifies a user that donated money to the campaign.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  amount: z
    .object({
      value: z
        .int32()
        .meta({
          description:
            'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
        }),
      decimal_places: z
        .int32()
        .meta({
          description:
            'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
        }),
      currency: z
        .string()
        .meta({
          description:
            'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
        }),
    })
    .meta({ description: 'An object that contains the amount of money that the user donated.' }),
})

export type CharityCampaignDonation = z.infer<typeof CharityCampaignDonationSchema>

export const GetCharityCampaignDonationsResponseSchema = z.object({
  data: z
    .array(CharityCampaignDonationSchema)
    .meta({
      description:
        'A list that contains the donations that users have made to the broadcaster’s charity campaign. The list is empty if the broadcaster is not currently running a charity campaign; the donation information is not available after the campaign ends.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'An object that contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetCharityCampaignDonationsResponse = z.infer<
  typeof GetCharityCampaignDonationsResponseSchema
>

export const ChatterSchema = z.object({
  user_id: z
    .string()
    .meta({ description: 'The ID of a user that’s connected to the broadcaster’s chat room.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
})

export type Chatter = z.infer<typeof ChatterSchema>

export const GetChattersResponseSchema = z.object({
  data: z
    .array(ChatterSchema)
    .meta({
      description:
        'The list of users that are connected to the broadcaster’s chat room. The list is empty if no users are connected to the chat room.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
  total: z
    .int32()
    .meta({
      description:
        'The total number of users that are connected to the broadcaster’s chat room. As you page through the list, the number of users may change as users join and leave the chat room.',
    }),
})

export type GetChattersResponse = z.infer<typeof GetChattersResponseSchema>

export const ChannelEmoteSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies this emote.' }),
  name: z
    .string()
    .meta({
      description:
        'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
    }),
  images: z
    .object({
      url_1x: z
        .string()
        .meta({ description: 'A URL to the small version (28px x 28px) of the emote.' }),
      url_2x: z
        .string()
        .meta({ description: 'A URL to the medium version (56px x 56px) of the emote.' }),
      url_4x: z
        .string()
        .meta({ description: 'A URL to the large version (112px x 112px) of the emote.' }),
    })
    .meta({
      description:
        'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
    }),
  tier: z
    .string()
    .meta({
      description:
        "The subscriber tier at which the emote is unlocked. This field contains the tier information only if `emote_type` is set to `subscriptions`, otherwise, it's an empty string.",
    }),
  emote_type: z
    .enum(['bitstier', 'follower', 'subscriptions'])
    .meta({
      description:
        'The type of emote. The possible values are:  \n  \n* bitstier — A custom Bits tier emote.\n* follower — A custom follower emote.\n* subscriptions — A custom subscriber emote.',
    }),
  emote_set_id: z
    .string()
    .meta({ description: 'An ID that identifies the emote set that the emote belongs to.' }),
  format: z
    .array(z.enum(['animated', 'static']))
    .meta({
      description:
        'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    }),
  scale: z
    .array(z.enum(['1.0', '2.0', '3.0']))
    .meta({
      description:
        'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    }),
  theme_mode: z
    .array(z.enum(['dark', 'light']))
    .meta({
      description:
        'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
    }),
})

export type ChannelEmote = z.infer<typeof ChannelEmoteSchema>

export const GetChannelEmotesResponseSchema = z.object({
  data: z
    .array(ChannelEmoteSchema)
    .meta({
      description:
        "The list of emotes that the specified broadcaster created. If the broadcaster hasn't created custom emotes, the list is empty.",
    }),
  template: z
    .string()
    .meta({
      description:
        'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
    }),
})

export type GetChannelEmotesResponse = z.infer<typeof GetChannelEmotesResponseSchema>

export const GlobalEmoteSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies this emote.' }),
  name: z
    .string()
    .meta({
      description:
        'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
    }),
  images: z
    .object({
      url_1x: z
        .string()
        .meta({ description: 'A URL to the small version (28px x 28px) of the emote.' }),
      url_2x: z
        .string()
        .meta({ description: 'A URL to the medium version (56px x 56px) of the emote.' }),
      url_4x: z
        .string()
        .meta({ description: 'A URL to the large version (112px x 112px) of the emote.' }),
    })
    .meta({
      description:
        'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
    }),
  format: z
    .array(z.enum(['animated', 'static']))
    .meta({
      description:
        'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    }),
  scale: z
    .array(z.enum(['1.0', '2.0', '3.0']))
    .meta({
      description:
        'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    }),
  theme_mode: z
    .array(z.enum(['dark', 'light']))
    .meta({
      description:
        'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
    }),
})

export type GlobalEmote = z.infer<typeof GlobalEmoteSchema>

export const GetGlobalEmotesResponseSchema = z.object({
  data: z.array(GlobalEmoteSchema).meta({ description: 'The list of global emotes.' }),
  template: z
    .string()
    .meta({
      description:
        'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
    }),
})

export type GetGlobalEmotesResponse = z.infer<typeof GetGlobalEmotesResponseSchema>

export const EmoteSchema = z.object({
  id: z.string().meta({ description: 'An ID that uniquely identifies this emote.' }),
  name: z
    .string()
    .meta({
      description:
        'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
    }),
  images: z
    .object({
      url_1x: z
        .string()
        .meta({ description: 'A URL to the small version (28px x 28px) of the emote.' }),
      url_2x: z
        .string()
        .meta({ description: 'A URL to the medium version (56px x 56px) of the emote.' }),
      url_4x: z
        .string()
        .meta({ description: 'A URL to the large version (112px x 112px) of the emote.' }),
    })
    .meta({
      description:
        'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
    }),
  emote_type: z
    .enum(['bitstier', 'follower', 'subscriptions'])
    .meta({
      description:
        'The type of emote. The possible values are:   \n  \n* bitstier — A Bits tier emote.\n* follower — A follower emote.\n* subscriptions — A subscriber emote.',
    }),
  emote_set_id: z
    .string()
    .meta({ description: 'An ID that identifies the emote set that the emote belongs to.' }),
  owner_id: z.string().meta({ description: 'The ID of the broadcaster who owns the emote.' }),
  format: z
    .array(z.enum(['animated', 'static']))
    .meta({
      description:
        'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:   \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    }),
  scale: z
    .array(z.enum(['1.0', '2.0', '3.0']))
    .meta({
      description:
        'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:   \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    }),
  theme_mode: z
    .array(z.enum(['dark', 'light']))
    .meta({
      description:
        'The background themes that the emote is available in. Possible themes are:   \n  \n* dark\n* light',
    }),
})

export type Emote = z.infer<typeof EmoteSchema>

export const GetEmoteSetsResponseSchema = z.object({
  data: z
    .array(EmoteSchema)
    .meta({
      description:
        'The list of emotes found in the specified emote sets. The list is empty if none of the IDs were found. The list is in the same order as the set IDs specified in the request. Each set contains one or more emoticons.',
    }),
  template: z
    .string()
    .meta({
      description:
        'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
    }),
})

export type GetEmoteSetsResponse = z.infer<typeof GetEmoteSetsResponseSchema>

export const ChatBadgeSchema = z.object({
  set_id: z
    .string()
    .meta({
      description:
        'An ID that identifies this set of chat badges. For example, Bits or Subscriber.',
    }),
  versions: z
    .array(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'An ID that identifies this version of the badge. The ID can be any value. For example, for Bits, the ID is the Bits tier level, but for World of Warcraft, it could be Alliance or Horde.',
          }),
        image_url_1x: z
          .string()
          .meta({ description: 'A URL to the small version (18px x 18px) of the badge.' }),
        image_url_2x: z
          .string()
          .meta({ description: 'A URL to the medium version (36px x 36px) of the badge.' }),
        image_url_4x: z
          .string()
          .meta({ description: 'A URL to the large version (72px x 72px) of the badge.' }),
        title: z.string().meta({ description: 'The title of the badge.' }),
        description: z.string().meta({ description: 'The description of the badge.' }),
        click_action: z
          .string()
          .meta({
            description:
              'The action to take when clicking on the badge. Set to `null` if no action is specified.',
          }),
        click_url: z
          .string()
          .meta({
            description:
              'The URL to navigate to when clicking on the badge. Set to `null` if no URL is specified.',
          }),
      }),
    )
    .meta({ description: 'The list of chat badges in this set.' }),
})

export type ChatBadge = z.infer<typeof ChatBadgeSchema>

export const GetChannelChatBadgesResponseSchema = z.object({
  data: z
    .array(ChatBadgeSchema)
    .meta({
      description:
        'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
    }),
})

export type GetChannelChatBadgesResponse = z.infer<typeof GetChannelChatBadgesResponseSchema>

export const GetGlobalChatBadgesResponseSchema = z.object({
  data: z
    .array(ChatBadgeSchema)
    .meta({
      description:
        'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
    }),
})

export type GetGlobalChatBadgesResponse = z.infer<typeof GetGlobalChatBadgesResponseSchema>

export const ChatSettingsSchema = z.object({
  broadcaster_id: z
    .string()
    .meta({ description: 'The ID of the broadcaster specified in the request.' }),
  emote_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
    }),
  follower_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
    }),
  follower_mode_duration: z
    .int32()
    .nullable()
    .meta({
      description:
        'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
    }),
  moderator_id: z
    .string()
    .meta({
      description:
        'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
    })
    .exactOptional(),
  non_moderator_chat_delay: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
    })
    .exactOptional(),
  non_moderator_chat_delay_duration: z
    .int32()
    .nullable()
    .meta({
      description:
        'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
    })
    .exactOptional(),
  slow_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
    }),
  slow_mode_wait_time: z
    .int32()
    .nullable()
    .meta({
      description:
        'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
    }),
  subscriber_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
    }),
  unique_chat_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
    }),
})

export type ChatSettings = z.infer<typeof ChatSettingsSchema>

export const GetChatSettingsResponseSchema = z.object({
  data: z
    .array(ChatSettingsSchema)
    .meta({
      description:
        'The list of chat settings. The list contains a single object with all the settings.',
    }),
})

export type GetChatSettingsResponse = z.infer<typeof GetChatSettingsResponseSchema>

export const GetSharedChatSessionResponseSchema = z.object({
  data: z
    .array(
      z.object({
        session_id: z
          .string()
          .meta({ description: 'The unique identifier for the shared chat session.' }),
        host_broadcaster_id: z.string().meta({ description: 'The User ID of the host channel.' }),
        participants: z
          .array(
            z.object({
              broadcaster_id: z
                .string()
                .meta({ description: 'The User ID of the participant channel.' }),
            }),
          )
          .meta({ description: 'The list of participants in the session.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC date and time (in RFC3339 format) for when the session was created.',
          }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC date and time (in RFC3339 format) for when the session was last updated.',
          }),
      }),
    )
    .meta({ description: '' }),
})

export type GetSharedChatSessionResponse = z.infer<typeof GetSharedChatSessionResponseSchema>

export const GetUserEmotesResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'An ID that uniquely identifies this emote.' }),
        name: z
          .string()
          .meta({
            description:
              'The case-sensitive name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
          }),
        emote_type: z
          .enum([
            'none',
            'bitstier',
            'follower',
            'subscriptions',
            'channelpoints',
            'rewards',
            'hypetrain',
            'prime',
            'turbo',
            'smilies',
            'globals',
            'owl2019',
            'twofactor',
            'limitedtime',
          ])
          .meta({
            description:
              'The type of emote. The possible values are:   \n  \n* **none** — No emote type was assigned to this emote.\n* **bitstier** — A Bits tier emote.\n* **follower** — A follower emote.\n* **subscriptions** — A subscriber emote.\n* **channelpoints** — An emote granted by using channel points.\n* **rewards** — An emote granted to the user through a special event.\n* **hypetrain** — An emote granted for participation in a Hype Train.\n* **prime** — An emote granted for linking an Amazon Prime account.\n* **turbo** — An emote granted for having Twitch Turbo.\n* **smilies** — Emoticons supported by Twitch.\n* **globals** — An emote accessible by everyone.\n* **owl2019** — Emotes related to Overwatch League 2019.\n* **twofactor** — Emotes granted by enabling two-factor authentication on an account.\n* **limitedtime** — Emotes that were granted for only a limited time.',
          }),
        emote_set_id: z
          .string()
          .meta({
            description:
              'An ID that identifies the emote set that the emote belongs to. If the emote does not belong to a set, this field will be an empty string.',
          }),
        owner_id: z
          .string()
          .meta({
            description:
              'The ID of the broadcaster who owns the emote. If this emote does not have an owner, this field will be an empty string.',
          }),
        format: z
          .array(z.string())
          .meta({
            description:
              'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only static. But if the emote is available as a static PNG and an animated GIF, the array contains static and animated.   \n  \n* **animated** — An animated GIF is available for this emote.\n* **static** — A static PNG file is available for this emote.',
          }),
        scale: z
          .array(z.string())
          .meta({
            description:
              'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\.   \n  \n* **1.0** — A small version (28px x 28px) is available.\n* **2.0** — A medium version (56px x 56px) is available.\n* **3.0** — A large version (112px x 112px) is available.',
          }),
        theme_mode: z
          .array(z.string())
          .meta({
            description:
              'The background themes that the emote is available in.   \n  \n* **dark**\n* **light**',
          }),
      }),
    )
    .meta({ description: '' }),
  template: z
    .string()
    .meta({
      description:
        'A templated URL. Uses the values from the _id_, _format_, _scale_, and _theme\\_mode_ fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote.   \n  \n For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL](https://dev.twitch.tv/docs/irc/emotes#cdn-template) format.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.   \n  \n For more information about pagination support, see [Twitch API Guide - Pagination](https://dev.twitch.tv/docs/api/guide#pagination).',
    })
    .exactOptional(),
})

export type GetUserEmotesResponse = z.infer<typeof GetUserEmotesResponseSchema>

export const UpdateChatSettingsBodySchema = z.object({
  emote_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether chat messages must contain only emotes.  \n  \nSet to **true** if only emotes are allowed; otherwise, **false**. The default is **false**.',
    })
    .exactOptional(),
  follower_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nSet to **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**. The default is **true**.  \n  \nTo specify how long users must follow the broadcaster before being able to participate in the chat room, see the `follower_mode_duration` field.',
    })
    .exactOptional(),
  follower_mode_duration: z
    .int32()
    .meta({
      description:
        'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Set only if `follower_mode` is **true**. Possible values are: 0 (no restriction) through 129600 (3 months). The default is 0.',
    })
    .exactOptional(),
  non_moderator_chat_delay: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message.  \n  \nSet to **true** if the broadcaster applies a delay; otherwise, **false**. The default is **false**.  \n  \nTo specify the length of the delay, see the `non_moderator_chat_delay_duration` field.',
    })
    .exactOptional(),
  non_moderator_chat_delay_duration: z
    .union([z.literal(2), z.literal(4), z.literal(6)])
    .meta({
      description:
        'The amount of time, in seconds, that messages are delayed before appearing in chat. Set only if `non_moderator_chat_delay` is **true**. Possible values are:  \n  \n* 2 — 2 second delay (recommended)\n* 4 — 4 second delay\n* 6 — 6 second delay',
    })
    .exactOptional(),
  slow_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages. Set to **true** if the broadcaster applies a wait period between messages; otherwise, **false**. The default is **false**.  \n  \nTo specify the delay, see the `slow_mode_wait_time` field.',
    })
    .exactOptional(),
  slow_mode_wait_time: z
    .int32()
    .meta({
      description:
        'The amount of time, in seconds, that users must wait between sending messages. Set only if `slow_mode` is **true**.  \n  \nPossible values are: 3 (3 second delay) through 120 (2 minute delay). The default is 30 seconds.',
    })
    .exactOptional(),
  subscriber_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nSet to **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**. The default is **false**.',
    })
    .exactOptional(),
  unique_chat_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nSet to **true** if the broadcaster allows only unique messages; otherwise, **false**. The default is **false**.',
    })
    .exactOptional(),
})

export type UpdateChatSettingsBody = z.infer<typeof UpdateChatSettingsBodySchema>

export const ChatSettingsUpdatedSchema = z.object({
  broadcaster_id: z
    .string()
    .meta({ description: 'The ID of the broadcaster specified in the request.' }),
  emote_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
    }),
  follower_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
    }),
  follower_mode_duration: z
    .int32()
    .nullable()
    .meta({
      description:
        'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
    }),
  moderator_id: z
    .string()
    .meta({
      description:
        'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
    })
    .exactOptional(),
  non_moderator_chat_delay: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.',
    }),
  non_moderator_chat_delay_duration: z
    .int32()
    .nullable()
    .meta({
      description:
        'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.',
    }),
  slow_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
    }),
  slow_mode_wait_time: z
    .int32()
    .nullable()
    .meta({
      description:
        'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
    }),
  subscriber_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
    }),
  unique_chat_mode: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
    }),
})

export type ChatSettingsUpdated = z.infer<typeof ChatSettingsUpdatedSchema>

export const UpdateChatSettingsResponseSchema = z.object({
  data: z
    .array(ChatSettingsUpdatedSchema)
    .meta({
      description:
        'The list of chat settings. The list contains a single object with all the settings.',
    }),
})

export type UpdateChatSettingsResponse = z.infer<typeof UpdateChatSettingsResponseSchema>

export const SendChatAnnouncementBodySchema = z.object({
  message: z
    .string()
    .meta({
      description:
        'The announcement to make in the broadcaster’s chat room. Announcements are limited to a maximum of 500 characters; announcements longer than 500 characters are truncated.',
    }),
  color: z
    .enum(['blue', 'green', 'orange', 'purple', 'primary'])
    .default('primary')
    .meta({
      description:
        'The color used to highlight the announcement. Possible case-sensitive values are:  \n  \n* blue\n* green\n* orange\n* purple\n* primary (default)\n  \nIf `color` is set to _primary_ or is not set, the channel’s accent color is used to highlight the announcement (see **Profile Accent Color** under [profile settings](https://www.twitch.tv/settings/profile), **Channel and Videos**, and **Brand**).',
    })
    .exactOptional(),
  for_source_only: z
    .boolean()
    .meta({
      description:
        '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat announcement is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the announcement is not sent during a shared chat session.  \n  \nThe default value when using an App Access Token is `true`. If you prefer to send an announcement to all channels in a shared chat session, set this parameter to `false`.',
    })
    .exactOptional(),
})

export type SendChatAnnouncementBody = z.infer<typeof SendChatAnnouncementBodySchema>

export const SendChatMessageBodySchema = z.object({
  broadcaster_id: z
    .string()
    .meta({
      description: 'The ID of the broadcaster whose chat room the message will be sent to.',
    }),
  sender_id: z
    .string()
    .meta({
      description:
        'The ID of the user sending the message. This ID must match the user ID in the user access token.',
    }),
  message: z
    .string()
    .meta({
      description:
        'The message to send. The message is limited to a maximum of 500 characters. Chat messages can also include emoticons. To include emoticons, use the name of the emote. The names are case sensitive. Don’t include colons around the name (e.g., :bleedPurple:). If Twitch recognizes the name, Twitch converts the name to the emote before writing the chat message to the chat room',
    }),
  reply_parent_message_id: z
    .string()
    .meta({ description: 'The ID of the chat message being replied to.' })
    .exactOptional(),
  for_source_only: z
    .boolean()
    .meta({
      description:
        '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat message is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the message is not sent during a shared chat session.  \n  \nIf this parameter is not set, the default value when using an App Access Token is `false`. On May 19, 2025 the default value for this parameter will be updated to `true`, and chat messages sent using an App Access Token will only be shared with the source channel by default. If you prefer to send a chat message to both channels in a shared chat session, make sure this parameter is explicitly set to `false` in your API request before May 19.',
    })
    .exactOptional(),
  pin: z
    .boolean()
    .meta({
      description:
        'NEW If true, the message will be sent and immediately pinned. Default: false. Cannot be combined with `reply_parent_message_id` or `for_source_only`. When `pin` is true, additionally requires the `moderator:manage:chat_messages` scope and the sender must be the broadcaster or a moderator. Messages pinned via this endpoint are always pinned for 20 minutes. If the pin fails, the message is not sent.',
    })
    .exactOptional(),
})

export type SendChatMessageBody = z.infer<typeof SendChatMessageBodySchema>

export const SendChatMessageResponseSchema = z.object({
  data: z
    .array(
      z.object({
        message_id: z
          .string()
          .meta({ description: 'The message id for the message that was sent.' }),
        is_sent: z
          .boolean()
          .meta({ description: 'If the message passed all checks and was sent.' }),
        drop_reason: z
          .object({
            code: z.string().meta({ description: 'Code for why the message was dropped.' }),
            message: z.string().meta({ description: 'Message for why the message was dropped.' }),
          })
          .meta({ description: 'The reason the message was dropped, if any.' })
          .exactOptional(),
      }),
    )
    .meta({ description: '' }),
})

export type SendChatMessageResponse = z.infer<typeof SendChatMessageResponseSchema>

export const GetPinnedChatMessageResponseSchema = z.object({
  data: z
    .array(
      z.object({
        message_id: z.string().meta({ description: 'The ID of the pinned chat message.' }),
        broadcaster_id: z.string().meta({ description: 'The ID of the broadcaster.' }),
        sender_user_id: z
          .string()
          .meta({ description: 'The ID of the user who sent the pinned message.' }),
        sender_user_login: z
          .string()
          .meta({ description: 'The login of the user who sent the pinned message.' }),
        sender_user_name: z
          .string()
          .meta({ description: 'The display name of the user who sent the pinned message.' }),
        pinned_by_user_id: z
          .string()
          .meta({ description: 'The ID of the user who pinned the message.' }),
        pinned_by_user_login: z
          .string()
          .meta({ description: 'The login of the user who pinned the message.' }),
        pinned_by_user_name: z
          .string()
          .meta({ description: 'The display name of the user who pinned the message.' }),
        message: z
          .object({
            text: z.string().meta({ description: 'Plain text of the message.' }),
            fragments: z
              .array(
                z.object({
                  type: z
                    .string()
                    .meta({
                      description:
                        'The fragment type. Possible values:   \n  \n* text\n* emote\n* cheermote\n* mention',
                    }),
                  text: z.string().meta({ description: 'Fragment text.' }),
                  cheermote: z
                    .object({})
                    .meta({ description: 'Cheermote metadata. Null if not a cheermote fragment.' }),
                  prefix: z.string().meta({ description: 'The cheermote prefix.' }),
                  bits: z.int32().meta({ description: 'The number of bits cheered.' }),
                  tier: z.int32().meta({ description: 'The cheermote tier.' }),
                  emote: z
                    .object({})
                    .meta({ description: 'Emote metadata. Null if not an emote fragment.' }),
                  id: z.string().meta({ description: 'The emote ID.' }),
                  emote_set_id: z.string().meta({ description: 'The emote set ID.' }),
                  owner_id: z.string().meta({ description: 'The ID of the emote owner.' }),
                  format: z.array(z.string()).meta({ description: 'The emote formats available.' }),
                  mention: z
                    .object({})
                    .meta({ description: 'Mention metadata. Null if not a mention fragment.' }),
                  user_id: z.string().meta({ description: 'The mentioned user’s ID.' }),
                  user_login: z.string().meta({ description: 'The mentioned user’s login.' }),
                  user_name: z.string().meta({ description: 'The mentioned user’s display name.' }),
                }),
              )
              .meta({ description: 'Ordered list of message fragments.' }),
          })
          .meta({ description: 'The pinned message content.' }),
        starts_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'RFC3339 timestamp of when the message was pinned.' }),
        ends_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'RFC3339 expiry timestamp. Null if pinned until stream ends.' }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'RFC3339 timestamp of last update.' }),
      }),
    )
    .meta({ description: 'Pinned messages. Empty if none pinned.' }),
})

export type GetPinnedChatMessageResponse = z.infer<typeof GetPinnedChatMessageResponseSchema>

export const UserChatColorSchema = z.object({
  user_id: z.string().meta({ description: 'An ID that uniquely identifies the user.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  color: z
    .string()
    .meta({
      description:
        'The Hex color code that the user uses in chat for their name. If the user hasn’t specified a color in their settings, the string is empty.',
    }),
})

export type UserChatColor = z.infer<typeof UserChatColorSchema>

export const GetUserChatColorResponseSchema = z.object({
  data: z
    .array(UserChatColorSchema)
    .meta({ description: 'The list of users and the color code they use for their name.' }),
})

export type GetUserChatColorResponse = z.infer<typeof GetUserChatColorResponseSchema>

export const CreateClipResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'An ID that uniquely identifies the clip.' }),
        edit_url: z
          .string()
          .meta({
            description:
              'A URL that you can use to edit the clip’s title, identify the part of the clip to publish, and publish the clip. [Learn More](https://help.twitch.tv/s/article/how-to-use-clips)  \n  \nThe URL is valid for up to 24 hours or until the clip is published, whichever comes first.',
          }),
      }),
    )
    .meta({ description: 'A list containing the created clip.' }),
})

export type CreateClipResponse = z.infer<typeof CreateClipResponseSchema>

export const CreateClipFromVODResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'An ID that uniquely identifies the clip.' }),
        edit_url: z
          .string()
          .meta({
            description:
              'A URL you can use to edit the clip’s title, feature the clip, create a portrait version of the clip, download the clip media, and share the clip directly to third-party platforms.',
          }),
      }),
    )
    .meta({ description: 'A list containing the created clip.' }),
})

export type CreateClipFromVODResponse = z.infer<typeof CreateClipFromVODResponseSchema>

export const ClipSchema = z.object({
  id: z.string().meta({ description: 'An ID that uniquely identifies the clip.' }),
  url: z.string().meta({ description: 'A URL to the clip.' }),
  embed_url: z
    .string()
    .meta({
      description:
        'A URL that you can use in an iframe to embed the clip (see [Embedding Video and Clips](https://dev.twitch.tv/docs/embed/video-and-clips/)).',
    }),
  broadcaster_id: z
    .string()
    .meta({
      description: 'An ID that identifies the broadcaster that the video was clipped from.',
    }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  creator_id: z
    .string()
    .meta({ description: 'An ID that identifies the user that created the clip.' }),
  creator_name: z.string().meta({ description: 'The user’s display name.' }),
  video_id: z
    .string()
    .meta({
      description:
        'An ID that identifies the video that the clip came from. This field contains an empty string if the video is not available.',
    }),
  game_id: z
    .string()
    .meta({ description: 'The ID of the game that was being played when the clip was created.' }),
  language: z
    .string()
    .meta({
      description:
        'The ISO 639-1 two-letter language code that the broadcaster broadcasts in. For example, _en_ for English. The value is _other_ if the broadcaster uses a language that Twitch doesn’t support.',
    }),
  title: z.string().meta({ description: 'The title of the clip.' }),
  view_count: z.int32().meta({ description: 'The number of times the clip has been viewed.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time of when the clip was created. The date and time is in RFC3339 format.',
    }),
  thumbnail_url: z.string().meta({ description: 'A URL to a thumbnail image of the clip.' }),
  duration: z
    .float32()
    .meta({ description: 'The length of the clip, in seconds. Precision is 0.1.' }),
  vod_offset: z
    .int32()
    .nullable()
    .meta({
      description:
        'The zero-based offset, in seconds, to where the clip starts in the video (VOD). Is **null** if the video is not available or hasn’t been created yet from the live stream (see `video_id`).  \n  \nNote that there’s a delay between when a clip is created during a broadcast and when the offset is set. During the delay period, `vod_offset` is **null**. The delay is indeterminant but is typically minutes long.',
    }),
  is_featured: z
    .boolean()
    .meta({ description: 'A Boolean value that indicates if the clip is featured or not.' }),
})

export type Clip = z.infer<typeof ClipSchema>

export const GetClipsResponseSchema = z.object({
  data: z
    .array(ClipSchema)
    .meta({
      description:
        'The list of video clips. For clips returned by _game\\_id_ or _broadcaster\\_id_, the list is in descending order by view count. For lists returned by _id_, the list is in the same order as the input IDs.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetClipsResponse = z.infer<typeof GetClipsResponseSchema>

export const GetClipsDownloadResponseSchema = z.object({
  data: z
    .array(
      z.object({
        clip_id: z.string().meta({ description: 'An ID that uniquely identifies the clip.' }),
        landscape_download_url: z
          .string()
          .meta({
            description:
              'The landscape URL to download the clip. This field is `null` if the URL is not available.',
          }),
        portrait_download_url: z
          .string()
          .meta({
            description:
              'The portrait URL to download the clip. This field is `null` if the URL is not available.',
          }),
      }),
    )
    .meta({ description: 'List of clips and their download URLs.' }),
})

export type GetClipsDownloadResponse = z.infer<typeof GetClipsDownloadResponseSchema>

export const GetConduitsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Conduit ID.' }),
        shard_count: z
          .int32()
          .meta({ description: 'Number of shards associated with this conduit.' }),
      }),
    )
    .meta({ description: 'List of information about the client’s conduits.' }),
})

export type GetConduitsResponse = z.infer<typeof GetConduitsResponseSchema>

export const CreateConduitsBodySchema = z.object({
  shard_count: z.int32().meta({ description: 'The number of shards to create for this conduit.' }),
})

export type CreateConduitsBody = z.infer<typeof CreateConduitsBodySchema>

export const CreateConduitsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Conduit ID.' }),
        shard_count: z.int32().meta({ description: 'Number of shards created for this conduit.' }),
      }),
    )
    .meta({ description: 'List of information about the client’s conduits.' }),
})

export type CreateConduitsResponse = z.infer<typeof CreateConduitsResponseSchema>

export const UpdateConduitsBodySchema = z.object({
  id: z.string().meta({ description: 'Conduit ID.' }),
  shard_count: z.int32().meta({ description: 'The new number of shards for this conduit.' }),
})

export type UpdateConduitsBody = z.infer<typeof UpdateConduitsBodySchema>

export const UpdateConduitsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Conduit ID.' }),
        shard_count: z
          .int32()
          .meta({ description: 'Number of shards associated with this conduit after the update.' }),
      }),
    )
    .meta({ description: 'List of information about the client’s conduits.' }),
})

export type UpdateConduitsResponse = z.infer<typeof UpdateConduitsResponseSchema>

export const GetConduitShardsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Shard ID.' }),
        status: z
          .enum([
            'enabled',
            'webhook_callback_verification_pending',
            'webhook_callback_verification_failed',
            'notification_failures_exceeded',
            'websocket_disconnected',
            'websocket_failed_ping_pong',
            'websocket_received_inbound_traffic',
            'websocket_internal_error',
            'websocket_network_timeout',
            'websocket_network_error',
            'websocket_failed_to_reconnect',
          ])
          .meta({
            description:
              'The shard status. The subscriber receives events only for enabled shards. Possible values are:  \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect - The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
          }),
        transport: z
          .object({
            method: z
              .enum(['webhook', 'websocket'])
              .meta({
                description:
                  'The transport method. Possible values are:  \n  \n* webhook\n* websocket',
              }),
            callback: z
              .string()
              .meta({
                description:
                  'The callback URL where the notifications are sent. Included only if method is set to webhook.',
              })
              .exactOptional(),
            session_id: z
              .string()
              .meta({
                description:
                  'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
              })
              .exactOptional(),
            connected_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
              })
              .exactOptional(),
            disconnected_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The transport details used to send the notifications.' }),
      }),
    )
    .meta({ description: "List of information about a conduit's shards." }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
    })
    .exactOptional(),
})

export type GetConduitShardsResponse = z.infer<typeof GetConduitShardsResponseSchema>

export const UpdateConduitShardsBodySchema = z.object({
  conduit_id: z.string().meta({ description: 'Conduit ID.' }),
  shards: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Shard ID.' }),
        transport: z
          .object({
            method: z
              .enum(['webhook', 'websocket'])
              .meta({
                description:
                  'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
              })
              .exactOptional(),
            callback: z
              .string()
              .meta({
                description:
                  'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See Processing an event. Specify this field only if method is set to webhook. **NOTE:** Redirects are not followed.',
              })
              .exactOptional(),
            secret: z
              .string()
              .meta({
                description:
                  'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see Verifying the event message. Specify this field only if method is set to webhook.',
              })
              .exactOptional(),
            session_id: z
              .string()
              .meta({
                description:
                  'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if method is set to websocket.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The transport details that you want Twitch to use when sending you notifications.',
          }),
      }),
    )
    .meta({ description: 'List of shards to update.' }),
})

export type UpdateConduitShardsBody = z.infer<typeof UpdateConduitShardsBodySchema>

export const UpdateConduitShardsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Shard ID.' }),
        status: z
          .enum([
            'enabled',
            'webhook_callback_verification_pending',
            'webhook_callback_verification_failed',
            'notification_failures_exceeded',
            'websocket_disconnected',
            'websocket_failed_ping_pong',
            'websocket_received_inbound_traffic',
            'websocket_internal_error',
            'websocket_network_timeout',
            'websocket_network_error',
            'websocket_failed_to_reconnect',
          ])
          .meta({
            description:
              'The shard status. The subscriber receives events only for enabled shards. Possible values are:   \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect — The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
          }),
        transport: z
          .object({
            method: z
              .enum(['webhook', 'websocket'])
              .meta({
                description:
                  'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
              }),
            callback: z
              .string()
              .meta({
                description:
                  'The callback URL where the notifications are sent. Included only if method is set to webhook.',
              })
              .exactOptional(),
            session_id: z
              .string()
              .meta({
                description:
                  'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
              })
              .exactOptional(),
            connected_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
              })
              .exactOptional(),
            disconnected_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The transport details used to send the notifications.' }),
      }),
    )
    .meta({ description: 'List of successful shard updates.' }),
  errors: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Shard ID.' }),
        message: z
          .string()
          .meta({
            description:
              "The error that occurred while updating the shard. Possible errors:   \n  \n* The length of the string in the secret field is not valid.\n* The URL in the transport's callback field is not valid. The URL must use the HTTPS protocol and the 443 port number.\n* The value specified in the method field is not valid.\n* The callback field is required if you specify the webhook transport method.\n* The session\\_id field is required if you specify the WebSocket transport method.\n* The websocket session is not connected.\n* The shard id is outside of the conduit's range.",
          }),
        code: z
          .string()
          .meta({
            description:
              'Error codes used to represent a specific error condition while attempting to update shards.',
          }),
      }),
    )
    .meta({ description: 'List of unsuccessful updates.' }),
})

export type UpdateConduitShardsResponse = z.infer<typeof UpdateConduitShardsResponseSchema>

export const ContentClassificationLabelSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for the CCL.' }),
  description: z.string().meta({ description: 'Localized description of the CCL.' }),
  name: z.string().meta({ description: 'Localized name of the CCL.' }),
})

export type ContentClassificationLabel = z.infer<typeof ContentClassificationLabelSchema>

export const GetContentClassificationLabelsResponseSchema = z.object({
  data: z
    .array(ContentClassificationLabelSchema)
    .meta({
      description:
        'A list that contains information about the available content classification labels.',
    }),
})

export type GetContentClassificationLabelsResponse = z.infer<
  typeof GetContentClassificationLabelsResponseSchema
>

export const DropsEntitlementSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies the entitlement.' }),
  benefit_id: z.string().meta({ description: 'An ID that identifies the benefit (reward).' }),
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC date and time (in RFC3339 format) of when the entitlement was granted.',
    }),
  user_id: z
    .string()
    .meta({ description: 'An ID that identifies the user who was granted the entitlement.' }),
  game_id: z
    .string()
    .meta({
      description:
        'An ID that identifies the game the user was playing when the reward was entitled.',
    }),
  fulfillment_status: z
    .enum(['CLAIMED', 'FULFILLED'])
    .meta({
      description:
        'The entitlement’s fulfillment status. Possible values are:   \n  \n* CLAIMED\n* FULFILLED',
    }),
  last_updated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC date and time (in RFC3339 format) of when the entitlement was last updated.',
    }),
})

export type DropsEntitlement = z.infer<typeof DropsEntitlementSchema>

export const GetDropsEntitlementsResponseSchema = z.object({
  data: z.array(DropsEntitlementSchema).meta({ description: 'The list of entitlements.' }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forward through the results.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetDropsEntitlementsResponse = z.infer<typeof GetDropsEntitlementsResponseSchema>

export const UpdateDropsEntitlementsBodySchema = z.object({
  entitlement_ids: z
    .array(z.string())
    .meta({
      description:
        'A list of IDs that identify the entitlements to update. You may specify a maximum of 100 IDs.',
    })
    .exactOptional(),
  fulfillment_status: z
    .enum(['CLAIMED', 'FULFILLED'])
    .meta({
      description:
        'The fulfillment status to set the entitlements to. Possible values are:  \n  \n* CLAIMED — The user claimed the benefit.\n* FULFILLED — The developer granted the benefit that the user claimed.',
    })
    .exactOptional(),
})

export type UpdateDropsEntitlementsBody = z.infer<typeof UpdateDropsEntitlementsBodySchema>

export const DropsEntitlementUpdatedSchema = z.object({
  status: z
    .enum(['INVALID_ID', 'NOT_FOUND', 'SUCCESS', 'UNAUTHORIZED', 'UPDATE_FAILED'])
    .meta({
      description:
        'A string that indicates whether the status of the entitlements in the `ids` field were successfully updated. Possible values are:  \n  \n* INVALID\\_ID — The entitlement IDs in the `ids` field are not valid.\n* NOT\\_FOUND — The entitlement IDs in the `ids` field were not found.\n* SUCCESS — The status of the entitlements in the `ids` field were successfully updated.\n* UNAUTHORIZED — The user or organization identified by the user access token is not authorized to update the entitlements.\n* UPDATE\\_FAILED — The update failed. These are considered transient errors and the request should be retried later.',
    }),
  ids: z
    .array(z.string())
    .meta({
      description: 'The list of entitlements that the status in the `status` field applies to.',
    }),
})

export type DropsEntitlementUpdated = z.infer<typeof DropsEntitlementUpdatedSchema>

export const UpdateDropsEntitlementsResponseSchema = z.object({
  data: z
    .array(DropsEntitlementUpdatedSchema)
    .meta({
      description:
        'A list that indicates which entitlements were successfully updated and those that weren’t.',
    }),
})

export type UpdateDropsEntitlementsResponse = z.infer<typeof UpdateDropsEntitlementsResponseSchema>

export const ExtensionConfigurationSegmentSchema = z.object({
  segment: z
    .enum(['broadcaster', 'developer', 'global'])
    .meta({
      description:
        'The type of segment. Possible values are:   \n  \n* broadcaster\n* developer\n* global',
    }),
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster that installed the extension. The object includes this field only if the `segment` query parameter is set to developer or broadcaster.',
    })
    .exactOptional(),
  content: z
    .string()
    .meta({
      description:
        'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
    }),
  version: z
    .string()
    .meta({
      description: 'The version number that identifies this definition of the segment’s data.',
    }),
})

export type ExtensionConfigurationSegment = z.infer<typeof ExtensionConfigurationSegmentSchema>

export const GetExtensionConfigurationSegmentResponseSchema = z.object({
  data: z
    .array(ExtensionConfigurationSegmentSchema)
    .meta({
      description:
        'The list of requested configuration segments. The list is returned in the same order that you specified the list of segments in the request.',
    }),
})

export type GetExtensionConfigurationSegmentResponse = z.infer<
  typeof GetExtensionConfigurationSegmentResponseSchema
>

export const SetExtensionConfigurationSegmentBodySchema = z.object({
  extension_id: z.string().meta({ description: 'The ID of the extension to update.' }),
  segment: z
    .enum(['broadcaster', 'developer', 'global'])
    .meta({
      description:
        'The configuration segment to update. Possible case-sensitive values are:  \n  \n* broadcaster\n* developer\n* global',
    }),
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster that installed the extension. Include this field only if the `segment` is set to developer or broadcaster.',
    })
    .exactOptional(),
  content: z
    .string()
    .meta({
      description:
        'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
    })
    .exactOptional(),
  version: z
    .string()
    .meta({
      description:
        'The version number that identifies this definition of the segment’s data. If not specified, the latest definition is updated.',
    })
    .exactOptional(),
})

export type SetExtensionConfigurationSegmentBody = z.infer<
  typeof SetExtensionConfigurationSegmentBodySchema
>

export const SetExtensionRequiredConfigurationBodySchema = z.object({
  extension_id: z.string().meta({ description: 'The ID of the extension to update.' }),
  extension_version: z.string().meta({ description: 'The version of the extension to update.' }),
  required_configuration: z
    .string()
    .meta({ description: 'The required\\_configuration string to use with the extension.' }),
})

export type SetExtensionRequiredConfigurationBody = z.infer<
  typeof SetExtensionRequiredConfigurationBodySchema
>

export const SendExtensionPubSubMessageBodySchema = z.object({
  target: z
    .array(z.enum(['broadcast', 'global', 'whisper-<user-id>']))
    .meta({
      description:
        'The target of the message. Possible values are:  \n  \n* broadcast\n* global\n* whisper-<user-id>\n  \nIf `is_global_broadcast` is **true**, you must set this field to global. The broadcast and global values are mutually exclusive; specify only one of them.',
    }),
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster to send the message to. Don’t include this field if `is_global_broadcast` is set to **true**.',
    }),
  is_global_broadcast: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the message should be sent to all channels where your extension is active. Set to **true** if the message should be sent to all channels. The default is **false**.',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description:
        'The message to send. The message can be a plain-text string or a string-encoded JSON object. The message is limited to a maximum of 5 KB.',
    }),
})

export type SendExtensionPubSubMessageBody = z.infer<typeof SendExtensionPubSubMessageBodySchema>

export const ExtensionLiveChannelSchema = z.object({
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster that is streaming live and has installed or activated the extension.',
    }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  game_name: z.string().meta({ description: 'The name of the category or game being streamed.' }),
  game_id: z.string().meta({ description: 'The ID of the category or game being streamed.' }),
  title: z
    .string()
    .meta({
      description:
        'The title of the broadcaster’s stream. May be an empty string if not specified.',
    }),
})

export type ExtensionLiveChannel = z.infer<typeof ExtensionLiveChannelSchema>

export const GetExtensionLiveChannelsResponseSchema = z.object({
  data: z
    .array(ExtensionLiveChannelSchema)
    .meta({
      description:
        'The list of broadcasters that are streaming live and that have installed or activated the extension.',
    }),
  pagination: z
    .string()
    .meta({
      description:
        'This field contains the cursor used to page through the results. The field is empty if there are no more pages left to page through. Note that this field is a string compared to other endpoints that use a **Pagination** object. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetExtensionLiveChannelsResponse = z.infer<
  typeof GetExtensionLiveChannelsResponseSchema
>

export const ExtensionSecretSchema = z.object({
  format_version: z
    .int32()
    .meta({
      description: 'The version number that identifies this definition of the secret’s data.',
    }),
  secrets: z
    .array(
      z.object({
        content: z.string().meta({ description: 'The raw secret that you use with JWT encoding.' }),
        active_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC date and time (in RFC3339 format) that you may begin using this secret to sign a JWT.',
          }),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC date and time (in RFC3339 format) that you must stop using this secret to decode a JWT.',
          }),
      }),
    )
    .meta({ description: 'The list of secrets.' }),
})

export type ExtensionSecret = z.infer<typeof ExtensionSecretSchema>

export const GetExtensionSecretsResponseSchema = z.object({
  data: z
    .array(ExtensionSecretSchema)
    .meta({ description: 'The list of shared secrets that the extension created.' }),
})

export type GetExtensionSecretsResponse = z.infer<typeof GetExtensionSecretsResponseSchema>

export const CreateExtensionSecretResponseSchema = z.object({
  data: z
    .array(ExtensionSecretSchema)
    .meta({ description: 'A list that contains the newly added secrets.' }),
})

export type CreateExtensionSecretResponse = z.infer<typeof CreateExtensionSecretResponseSchema>

export const SendExtensionChatMessageBodySchema = z.object({
  text: z
    .string()
    .meta({ description: 'The message. The message may contain a maximum of 280 characters.' }),
  extension_id: z
    .string()
    .meta({ description: 'The ID of the extension that’s sending the chat message.' }),
  extension_version: z.string().meta({ description: 'The extension’s version number.' }),
})

export type SendExtensionChatMessageBody = z.infer<typeof SendExtensionChatMessageBodySchema>

export const ExtensionIconUrlsSchema = z
  .object({
    '100x100': z.string().exactOptional(),
    '24x24': z.string().exactOptional(),
    '300x200': z.string().exactOptional(),
  })
  .meta({
    description:
      'A dictionary that contains URLs to different sizes of the default icon. The dictionary’s key identifies the icon’s size (for example, 24x24), and the dictionary’s value contains the URL to the icon.',
  })

export type ExtensionIconUrls = z.infer<typeof ExtensionIconUrlsSchema>

export const ExtensionSchema = z.object({
  author_name: z
    .string()
    .meta({ description: 'The name of the user or organization that owns the extension.' }),
  bits_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the extension has features that use Bits. Is **true** if the extension has features that use Bits.',
    }),
  can_install: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether a user can install the extension on their channel. Is **true** if a user can install the extension.  \n  \nTypically, this is set to **false** if the extension is currently in testing mode and requires users to be allowlisted (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Access**).',
    }),
  configuration_location: z
    .enum(['hosted', 'custom', 'none'])
    .meta({
      description:
        "The location of where the extension’s configuration is stored. Possible values are:  \n  \n* hosted — The Extensions Configuration Service hosts the configuration.\n* custom — The Extension Backend Service (EBS) hosts the configuration.\n* none — The extension doesn't require configuration.",
    }),
  description: z
    .string()
    .meta({
      description: 'A longer description of the extension. It appears on the details page.',
    }),
  eula_tos_url: z.string().meta({ description: 'A URL to the extension’s Terms of Service.' }),
  has_chat_support: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the extension can communicate with the installed channel’s chat. Is **true** if the extension can communicate with the channel’s chat room.',
    }),
  icon_url: z
    .string()
    .meta({
      description: 'A URL to the default icon that’s displayed in the Extensions directory.',
    }),
  icon_urls: ExtensionIconUrlsSchema,
  id: z.string().meta({ description: 'The extension’s ID.' }),
  name: z.string().meta({ description: 'The extension’s name.' }),
  privacy_policy_url: z.string().meta({ description: 'A URL to the extension’s privacy policy.' }),
  request_identity_link: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the extension wants to explicitly ask viewers to link their Twitch identity.',
    }),
  screenshot_urls: z
    .array(z.string())
    .meta({
      description: 'A list of URLs to screenshots that are shown in the Extensions marketplace.',
    }),
  state: z
    .enum([
      'Approved',
      'AssetsUploaded',
      'Deleted',
      'Deprecated',
      'InReview',
      'InTest',
      'PendingAction',
      'Rejected',
      'Released',
    ])
    .meta({
      description:
        'The extension’s state. Possible values are:  \n  \n* Approved\n* AssetsUploaded\n* Deleted\n* Deprecated\n* InReview\n* InTest\n* PendingAction\n* Rejected\n* Released',
    }),
  subscriptions_support_level: z
    .enum(['none', 'optional'])
    .meta({
      description:
        "Indicates whether the extension can view the user’s subscription level on the channel that the extension is installed on. Possible values are:  \n  \n* none — The extension can't view the user’s subscription level.\n* optional — The extension can view the user’s subscription level.",
    }),
  summary: z
    .string()
    .meta({
      description:
        'A short description of the extension that streamers see when hovering over the discovery splash screen in the Extensions manager.',
    }),
  support_email: z
    .string()
    .meta({ description: 'The email address that users use to get support for the extension.' }),
  version: z.string().meta({ description: 'The extension’s version number.' }),
  viewer_summary: z
    .string()
    .meta({
      description:
        'A brief description displayed on the channel to explain how the extension works.',
    }),
  views: z
    .object({
      mobile: z
        .object({
          viewer_url: z
            .string()
            .meta({
              description:
                'The HTML file that is shown to viewers on mobile devices. This page is presented to viewers as a panel behind the chat area of the mobile app.',
            }),
        })
        .meta({ description: 'Describes how the extension is displayed on mobile devices.' }),
      panel: z
        .object({
          viewer_url: z
            .string()
            .meta({
              description:
                'The HTML file that is shown to viewers on the channel page when the extension is activated in a Panel slot.',
            }),
          height: z
            .int32()
            .meta({
              description:
                'The height, in pixels, of the panel component that the extension is rendered in.',
            }),
          can_link_external_content: z
            .boolean()
            .meta({
              description:
                'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            }),
        })
        .meta({
          description:
            'Describes how the extension is rendered if the extension may be activated as a panel extension.',
        }),
      video_overlay: z
        .object({
          viewer_url: z
            .string()
            .meta({
              description:
                'The HTML file that is shown to viewers on the channel page when the extension is activated on the Video - Overlay slot.',
            }),
          can_link_external_content: z
            .boolean()
            .meta({
              description:
                'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            }),
        })
        .meta({
          description:
            'Describes how the extension is rendered if the extension may be activated as a video-overlay extension.',
        }),
      component: z
        .object({
          viewer_url: z
            .string()
            .meta({
              description:
                'The HTML file that is shown to viewers on the channel page when the extension is activated in a Video - Component slot.',
            }),
          aspect_ratio_x: z
            .int32()
            .meta({
              description:
                'The width value of the ratio (width : height) which determines the extension’s width, and how the extension’s iframe will resize in different video player environments.',
            }),
          aspect_ratio_y: z
            .int32()
            .meta({
              description:
                'The height value of the ratio (width : height) which determines the extension’s height, and how the extension’s iframe will resize in different video player environments.',
            }),
          autoscale: z
            .boolean()
            .meta({
              description:
                'A Boolean value that determines whether to apply CSS zoom. If **true**, a CSS zoom is applied such that the size of the extension is variable but the inner dimensions are fixed based on Scale Pixels. This allows your extension to render as if it is of fixed width and height. If **false**, the inner dimensions of the extension iframe are variable, meaning your extension must implement responsiveness.',
            }),
          scale_pixels: z
            .int32()
            .meta({
              description:
                'The base width, in pixels, of the extension to use when scaling (see `autoscale`). This value is ignored if `autoscale` is **false**.',
            }),
          target_height: z
            .int32()
            .meta({
              description:
                'The height as a percent of the maximum height of a video component extension. Values are between 1% - 100%.',
            }),
          can_link_external_content: z
            .boolean()
            .meta({
              description:
                'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            }),
        })
        .meta({
          description:
            'Describes how the extension is rendered if the extension may be activated as a video-component extension.',
        }),
      config: z
        .object({
          viewer_url: z
            .string()
            .meta({
              description:
                'The HTML file shown to broadcasters while they are configuring your extension within the Extension Manager.',
            }),
          can_link_external_content: z
            .boolean()
            .meta({
              description:
                'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            }),
        })
        .meta({
          description:
            'Describes the view that is shown to broadcasters while they are configuring your extension within the Extension Manager.',
        }),
    })
    .meta({
      description:
        'Describes all views-related information such as how the extension is displayed on mobile devices.',
    }),
  allowlisted_config_urls: z
    .array(z.string())
    .meta({
      description:
        'Allowlisted configuration URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
    }),
  allowlisted_panel_urls: z
    .array(z.string())
    .meta({
      description:
        'Allowlisted panel URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
    }),
})

export type Extension = z.infer<typeof ExtensionSchema>

export const GetExtensionsResponseSchema = z.object({
  data: z
    .array(ExtensionSchema)
    .meta({ description: 'A list that contains the specified extension.' }),
})

export type GetExtensionsResponse = z.infer<typeof GetExtensionsResponseSchema>

export const GetReleasedExtensionsResponseSchema = z.object({
  data: z
    .array(ExtensionSchema)
    .meta({ description: 'A list that contains the specified extension.' }),
})

export type GetReleasedExtensionsResponse = z.infer<typeof GetReleasedExtensionsResponseSchema>

export const ExtensionBitsProductSchema = z.object({
  sku: z
    .string()
    .meta({ description: "The product's SKU. The SKU is unique across an extension's products." }),
  cost: z
    .object({
      amount: z.int32().meta({ description: "The product's price." }),
      type: z
        .literal('bits')
        .meta({ description: 'The type of currency. Possible values are:  \n  \n* bits' }),
    })
    .meta({ description: "An object that contains the product's cost information." }),
  in_development: z
    .boolean()
    .meta({
      description:
        'A Boolean value that indicates whether the product is in development. If **true**, the product is not available for public use.',
    }),
  display_name: z
    .string()
    .meta({ description: "The product's name as displayed in the extension." }),
  expiration: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time, in RFC3339 format, when the product expires.' }),
  is_broadcast: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of an extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. Is **true** if the event is broadcast to all instances.',
    }),
})

export type ExtensionBitsProduct = z.infer<typeof ExtensionBitsProductSchema>

export const GetExtensionBitsProductsResponseSchema = z.object({
  data: z
    .array(ExtensionBitsProductSchema)
    .meta({
      description:
        'A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn’t created any products or they’re all expired or disabled.',
    }),
})

export type GetExtensionBitsProductsResponse = z.infer<
  typeof GetExtensionBitsProductsResponseSchema
>

export const UpdateExtensionBitsProductBodySchema = z.object({
  sku: z
    .string()
    .meta({
      description:
        "The product's SKU. The SKU must be unique within an extension. The product's SKU cannot be changed. The SKU may contain only alphanumeric characters, dashes (-), underscores (\\_), and periods (.) and is limited to a maximum of 255 characters. No spaces.",
    }),
  cost: z
    .object({
      amount: z.int32().meta({ description: "The product's price." }),
      type: z
        .literal('bits')
        .meta({
          description:
            'The type of currency. Possible values are:  \n  \n* bits — The minimum price is 1 and the maximum is 10000.',
        }),
    })
    .meta({ description: "An object that contains the product's cost information." }),
  display_name: z
    .string()
    .meta({
      description:
        "The product's name as displayed in the extension. The maximum length is 255 characters.",
    }),
  in_development: z
    .boolean()
    .meta({
      description:
        'A Boolean value that indicates whether the product is in development. Set to **true** if the product is in development and not available for public use. The default is **false**.',
    })
    .exactOptional(),
  expiration: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time, in RFC3339 format, when the product expires. If not set, the product does not expire. To disable the product, set the expiration date to a date in the past.',
    })
    .exactOptional(),
  is_broadcast: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of the extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. The default is **false**.',
    })
    .exactOptional(),
})

export type UpdateExtensionBitsProductBody = z.infer<typeof UpdateExtensionBitsProductBodySchema>

export const UpdateExtensionBitsProductResponseSchema = z.object({
  data: z
    .array(ExtensionBitsProductSchema)
    .meta({
      description:
        "A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn't created any products or they're all expired or disabled.",
    }),
})

export type UpdateExtensionBitsProductResponse = z.infer<
  typeof UpdateExtensionBitsProductResponseSchema
>

export const CreateEventSubSubscriptionBodySchema = z.object({
  type: z
    .enum([
      'automod.message.hold',
      'automod.message.update',
      'automod.settings.update',
      'automod.terms.update',
      'channel.bits.use',
      'channel.update',
      'channel.follow',
      'channel.ad_break.begin',
      'channel.chat.clear',
      'channel.chat.clear_user_messages',
      'channel.chat.message',
      'channel.chat.message_delete',
      'channel.chat.notification',
      'channel.chat_settings.update',
      'channel.chat.user_message_hold',
      'channel.chat.user_message_update',
      'channel.shared_chat.begin',
      'channel.shared_chat.update',
      'channel.shared_chat.end',
      'channel.subscribe',
      'channel.subscription.end',
      'channel.subscription.gift',
      'channel.subscription.message',
      'channel.cheer',
      'channel.raid',
      'channel.ban',
      'channel.unban',
      'channel.unban_request.create',
      'channel.unban_request.resolve',
      'channel.moderate',
      'channel.moderator.add',
      'channel.moderator.remove',
      'channel.guest_star_session.begin',
      'channel.guest_star_session.end',
      'channel.guest_star_guest.update',
      'channel.guest_star_settings.update',
      'channel.channel_points_automatic_reward_redemption.add',
      'channel.channel_points_custom_reward.add',
      'channel.channel_points_custom_reward.update',
      'channel.channel_points_custom_reward.remove',
      'channel.channel_points_custom_reward_redemption.add',
      'channel.channel_points_custom_reward_redemption.update',
      'channel.custom_power_up_redemption.add',
      'channel.poll.begin',
      'channel.poll.progress',
      'channel.poll.end',
      'channel.prediction.begin',
      'channel.prediction.progress',
      'channel.prediction.lock',
      'channel.prediction.end',
      'channel.suspicious_user.message',
      'channel.suspicious_user.update',
      'channel.vip.add',
      'channel.vip.remove',
      'channel.warning.acknowledge',
      'channel.warning.send',
      'channel.charity_campaign.donate',
      'channel.charity_campaign.start',
      'channel.charity_campaign.progress',
      'channel.charity_campaign.stop',
      'conduit.shard.disabled',
      'drop.entitlement.grant',
      'extension.bits_transaction.create',
      'channel.goal.begin',
      'channel.goal.progress',
      'channel.goal.end',
      'channel.hype_train.begin',
      'channel.hype_train.progress',
      'channel.hype_train.end',
      'channel.shield_mode.begin',
      'channel.shield_mode.end',
      'channel.shoutout.create',
      'channel.shoutout.receive',
      'stream.online',
      'stream.offline',
      'user.authorization.grant',
      'user.authorization.revoke',
      'user.update',
      'user.whisper.message',
    ])
    .meta({
      description:
        'The type of subscription to create. For a list of subscriptions that you can create, see [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types). Set this field to the value in the **Name** column of the Subscription Types table.',
    }),
  version: z
    .string()
    .meta({
      description:
        'The version number that identifies the definition of the subscription type that you want the response to use.',
    }),
  condition: z
    .object({})
    .meta({
      description:
        'A JSON object that contains the parameter values that are specific to the specified subscription type. For the object’s required and optional fields, see the subscription type’s documentation.',
    }),
  transport: z
    .object({
      method: z
        .enum(['webhook', 'websocket', 'conduit'])
        .meta({
          description:
            'The transport method. Possible values are:  \n  \n* webhook\n* websocket\n* conduit',
        }),
      callback: z
        .string()
        .meta({
          description:
            'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See [Processing an event](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#processing-an-event). Specify this field only if `method` is set to **webhook**.\n\n**NOTE**: Redirects are not followed.',
        })
        .exactOptional(),
      secret: z
        .string()
        .meta({
          description:
            'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see [Verifying the event message](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#verifying-the-event-message). Specify this field only if `method` is set to **webhook**.',
        })
        .exactOptional(),
      session_id: z
        .string()
        .meta({
          description:
            'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if `method` is set to **websocket**.',
        })
        .exactOptional(),
      conduit_id: z
        .string()
        .meta({
          description:
            'An ID that identifies the conduit to send notifications to. When you create a conduit, the server returns the conduit ID. Specify this field only if `method` is set to **conduit**.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The transport details that you want Twitch to use when sending you notifications.',
    }),
})

export type CreateEventSubSubscriptionBody = z.infer<typeof CreateEventSubSubscriptionBodySchema>

export const EventSubSubscriptionSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies the subscription.' }),
  status: z
    .enum([
      'enabled',
      'webhook_callback_verification_pending',
      'webhook_callback_verification_failed',
      'notification_failures_exceeded',
      'authorization_revoked',
      'moderator_removed',
      'user_removed',
      'version_removed',
      'beta_maintenance',
      'websocket_disconnected',
      'websocket_failed_ping_pong',
      'websocket_received_inbound_traffic',
      'websocket_connection_unused',
      'websocket_internal_error',
      'websocket_network_timeout',
      'websocket_network_error',
    ])
    .meta({
      description:
        "The subscription's status. The subscriber receives events only for **enabled** subscriptions. Possible values are:  \n  \n* enabled — The subscription is enabled.\n* webhook\\_callback\\_verification\\_pending — The subscription is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* authorization\\_revoked — The authorization was revoked for one or more users specified in the **Condition** object.\n* moderator\\_removed — The moderator that authorized the subscription is no longer one of the broadcaster's moderators.\n* user\\_removed — One of the users specified in the **Condition** object was removed.\n* version\\_removed — The subscription to subscription type and version is no longer supported.\n* beta\\_maintenance — The subscription to the beta subscription type was removed due to maintenance.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_connection\\_unused — The client failed to subscribe to events within the required time.\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.",
    }),
  type: z
    .enum([
      'automod.message.hold',
      'automod.message.update',
      'automod.settings.update',
      'automod.terms.update',
      'channel.bits.use',
      'channel.update',
      'channel.follow',
      'channel.ad_break.begin',
      'channel.chat.clear',
      'channel.chat.clear_user_messages',
      'channel.chat.message',
      'channel.chat.message_delete',
      'channel.chat.notification',
      'channel.chat_settings.update',
      'channel.chat.user_message_hold',
      'channel.chat.user_message_update',
      'channel.shared_chat.begin',
      'channel.shared_chat.update',
      'channel.shared_chat.end',
      'channel.subscribe',
      'channel.subscription.end',
      'channel.subscription.gift',
      'channel.subscription.message',
      'channel.cheer',
      'channel.raid',
      'channel.ban',
      'channel.unban',
      'channel.unban_request.create',
      'channel.unban_request.resolve',
      'channel.moderate',
      'channel.moderator.add',
      'channel.moderator.remove',
      'channel.guest_star_session.begin',
      'channel.guest_star_session.end',
      'channel.guest_star_guest.update',
      'channel.guest_star_settings.update',
      'channel.channel_points_automatic_reward_redemption.add',
      'channel.channel_points_custom_reward.add',
      'channel.channel_points_custom_reward.update',
      'channel.channel_points_custom_reward.remove',
      'channel.channel_points_custom_reward_redemption.add',
      'channel.channel_points_custom_reward_redemption.update',
      'channel.custom_power_up_redemption.add',
      'channel.poll.begin',
      'channel.poll.progress',
      'channel.poll.end',
      'channel.prediction.begin',
      'channel.prediction.progress',
      'channel.prediction.lock',
      'channel.prediction.end',
      'channel.suspicious_user.message',
      'channel.suspicious_user.update',
      'channel.vip.add',
      'channel.vip.remove',
      'channel.warning.acknowledge',
      'channel.warning.send',
      'channel.charity_campaign.donate',
      'channel.charity_campaign.start',
      'channel.charity_campaign.progress',
      'channel.charity_campaign.stop',
      'conduit.shard.disabled',
      'drop.entitlement.grant',
      'extension.bits_transaction.create',
      'channel.goal.begin',
      'channel.goal.progress',
      'channel.goal.end',
      'channel.hype_train.begin',
      'channel.hype_train.progress',
      'channel.hype_train.end',
      'channel.shield_mode.begin',
      'channel.shield_mode.end',
      'channel.shoutout.create',
      'channel.shoutout.receive',
      'stream.online',
      'stream.offline',
      'user.authorization.grant',
      'user.authorization.revoke',
      'user.update',
      'user.whisper.message',
    ])
    .meta({
      description:
        "The subscription's type. See [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types).",
    }),
  version: z
    .string()
    .meta({
      description: "The version number that identifies this definition of the subscription's data.",
    }),
  condition: z
    .object({})
    .meta({
      description:
        "The subscription's parameter values. This is a string-encoded JSON object whose contents are determined by the subscription type.",
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time (in RFC3339 format) of when the subscription was created.',
    }),
  transport: z
    .object({
      method: z
        .enum(['webhook', 'websocket'])
        .meta({
          description: 'The transport method. Possible values are:  \n  \n* webhook\n* websocket',
        }),
      callback: z
        .string()
        .meta({
          description:
            'The callback URL where the notifications are sent. Included only if `method` is set to **webhook**.',
        })
        .exactOptional(),
      session_id: z
        .string()
        .meta({
          description:
            'An ID that identifies the WebSocket that notifications are sent to. Included only if `method` is set to **websocket**.',
        })
        .exactOptional(),
      connected_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The UTC date and time that the WebSocket connection was established. Included only if `method` is set to **websocket**.',
        })
        .exactOptional(),
      disconnected_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The UTC date and time that the WebSocket connection was lost. Included only if `method` is set to **websocket**.',
        })
        .exactOptional(),
    })
    .meta({ description: 'The transport details used to send the notifications.' }),
  cost: z
    .int32()
    .meta({
      description:
        'The amount that the subscription counts against your limit. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
    }),
})

export type EventSubSubscription = z.infer<typeof EventSubSubscriptionSchema>

export const CreateEventSubSubscriptionResponseSchema = z.object({
  data: z
    .array(EventSubSubscriptionSchema)
    .meta({ description: 'A list that contains the single subscription that you created.' }),
  total: z.int32().meta({ description: 'The total number of subscriptions you’ve created.' }),
  total_cost: z
    .int32()
    .meta({
      description:
        'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
    }),
  max_total_cost: z
    .int32()
    .meta({
      description:
        'The maximum total cost that you’re allowed to incur for all subscriptions you create.',
    }),
})

export type CreateEventSubSubscriptionResponse = z.infer<
  typeof CreateEventSubSubscriptionResponseSchema
>

export const GetEventSubSubscriptionsResponseSchema = z.object({
  data: z
    .array(EventSubSubscriptionSchema)
    .meta({
      description:
        "The list of subscriptions. The list is ordered by the oldest subscription first. The list is empty if the client hasn't created subscriptions or there are no subscriptions that match the specified filter criteria.",
    }),
  total: z.int32().meta({ description: "The total number of subscriptions that you've created." }),
  total_cost: z
    .int32()
    .meta({
      description:
        'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
    }),
  max_total_cost: z
    .int32()
    .meta({
      description:
        "The maximum total cost that you're allowed to incur for all subscriptions that you create.",
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({ description: 'The cursor value that you set the _after_ query parameter to.' })
        .exactOptional(),
    })
    .meta({
      description:
        'An object that contains the cursor used to get the next page of subscriptions. The object is empty if there are no more pages to get. The number of subscriptions returned per page is undertermined.',
    })
    .exactOptional(),
})

export type GetEventSubSubscriptionsResponse = z.infer<
  typeof GetEventSubSubscriptionsResponseSchema
>

export const GameSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies the category or game.' }),
  name: z.string().meta({ description: 'The category’s or game’s name.' }),
  box_art_url: z
    .string()
    .meta({
      description:
        'A URL to the category’s or game’s box art. You must replace the `{width}x{height}` placeholder with the size of image you want.',
    }),
  igdb_id: z
    .string()
    .meta({
      description:
        'The ID that [IGDB](https://www.igdb.com/) uses to identify this game. If the IGDB ID is not available to Twitch, this field is set to an empty string.',
    }),
})

export type Game = z.infer<typeof GameSchema>

export const GetTopGamesResponseSchema = z.object({
  data: z
    .array(GameSchema)
    .meta({
      description:
        'The list of broadcasts. The broadcasts are sorted by the number of viewers, with the most popular first.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ or _before_ query parameter to get the next or previous page of results.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetTopGamesResponse = z.infer<typeof GetTopGamesResponseSchema>

export const GetGamesResponseSchema = z.object({
  data: z
    .array(GameSchema)
    .meta({
      description:
        'The list of categories and games. The list is empty if the specified categories and games weren’t found.',
    }),
})

export type GetGamesResponse = z.infer<typeof GetGamesResponseSchema>

export const CreatorGoalSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies this goal.' }),
  broadcaster_id: z
    .string()
    .meta({ description: 'An ID that identifies the broadcaster that created the goal.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  type: z
    .enum([
      'follower',
      'subscription',
      'subscription_count',
      'new_subscription',
      'new_subscription_count',
      'new_bit',
      'new_cheerer',
    ])
    .meta({
      description:
        'The type of goal. Possible values are:   \n  \n* follower — The goal is to increase followers.\n* subscription — The goal is to increase subscriptions. This type shows the net increase or decrease in tier points associated with the subscriptions.\n* subscription\\_count — The goal is to increase subscriptions. This type shows the net increase or decrease in the number of subscriptions.\n* new\\_subscription — The goal is to increase subscriptions. This type shows only the net increase in tier points associated with the subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_subscription\\_count — The goal is to increase subscriptions. This type shows only the net increase in the number of subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_bit — The goal is to increase the amount of Bits used on the channel.\n* new\\_cheerer — The goal is to increase the amount of unique Cheerers on to Cheer on the channel.',
    }),
  description: z
    .string()
    .meta({ description: 'A description of the goal. Is an empty string if not specified.' }),
  current_amount: z
    .int32()
    .meta({
      description:
        "The goal’s current value.  \n  \nThe goal’s `type` determines how this value is increased or decreased.   \n  \n* If `type` is follower, this field is set to the broadcaster's current number of followers. This number increases with new followers and decreases when users unfollow the broadcaster.\n* If `type` is subscription, this field is increased and decreased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased or decreased by 2, not 1.\n* If `type` is subscription\\_count, this field is increased by 1 for each new subscription and decreased by 1 for each user that unsubscribes.\n* If `type` is new\\_subscription, this field is increased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased by 2, not 1.\n* If `type` is new\\_subscription\\_count, this field is increased by 1 for each new subscription.",
    }),
  target_amount: z
    .int32()
    .meta({
      description:
        'The goal’s target value. For example, if the broadcaster has 200 followers before creating the goal, and their goal is to double that number, this field is set to 400.',
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC date and time (in RFC3339 format) that the broadcaster created the goal.',
    }),
})

export type CreatorGoal = z.infer<typeof CreatorGoalSchema>

export const GetCreatorGoalsResponseSchema = z.object({
  data: z
    .array(CreatorGoalSchema)
    .meta({
      description: 'The list of goals. The list is empty if the broadcaster hasn’t created goals.',
    }),
})

export type GetCreatorGoalsResponse = z.infer<typeof GetCreatorGoalsResponseSchema>

export const GetChannelGuestStarSettingsResponseSchema = z.object({
  is_moderator_send_live_enabled: z
    .boolean()
    .meta({
      description:
        'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
    }),
  slot_count: z
    .int32()
    .meta({
      description:
        'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
    }),
  is_browser_source_audio_enabled: z
    .boolean()
    .meta({
      description:
        'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
    }),
  group_layout: z
    .enum(['TILED_LAYOUT', 'SCREENSHARE_LAYOUT'])
    .meta({
      description:
        'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.',
    }),
  browser_source_token: z
    .string()
    .meta({ description: 'View only token to generate browser source URLs' }),
})

export type GetChannelGuestStarSettingsResponse = z.infer<
  typeof GetChannelGuestStarSettingsResponseSchema
>

export const UpdateChannelGuestStarSettingsBodySchema = z.object({
  is_moderator_send_live_enabled: z
    .boolean()
    .meta({
      description:
        'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
    })
    .exactOptional(),
  slot_count: z
    .int32()
    .meta({
      description:
        'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
    })
    .exactOptional(),
  is_browser_source_audio_enabled: z
    .boolean()
    .meta({
      description:
        'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
    })
    .exactOptional(),
  group_layout: z
    .enum(['TILED_LAYOUT', 'SCREENSHARE_LAYOUT', 'HORIZONTAL_LAYOUT', 'VERTICAL_LAYOUT'])
    .meta({
      description:
        'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
    })
    .exactOptional(),
  regenerate_browser_sources: z
    .boolean()
    .meta({
      description:
        'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
    })
    .exactOptional(),
})

export type UpdateChannelGuestStarSettingsBody = z.infer<
  typeof UpdateChannelGuestStarSettingsBodySchema
>

export const GuestSchema = z.object({
  slot_id: z
    .string()
    .meta({
      description:
        'ID representing this guest’s slot assignment.   \n  \n* Host is always in slot "0"\n* Guests are assigned the following consecutive IDs (e.g, "1", "2", "3", etc)\n* Screen Share is represented as a special guest with the ID "SCREENSHARE"\n* The identifier here matches the ID referenced in browser source links used in broadcasting software.',
    }),
  is_live: z
    .boolean()
    .meta({
      description:
        'Flag determining whether or not the guest is visible in the browser source in the host’s streaming software.',
    }),
  user_id: z.string().meta({ description: 'User ID of the guest assigned to this slot.' }),
  user_display_name: z
    .string()
    .meta({ description: 'Display name of the guest assigned to this slot.' }),
  user_login: z.string().meta({ description: 'Login of the guest assigned to this slot.' }),
  volume: z
    .int32()
    .meta({
      description: 'Value from 0 to 100 representing the host’s volume setting for this guest.',
    }),
  assigned_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when this guest was assigned a slot in the session.' }),
  audio_settings: z
    .object({
      is_host_enabled: z
        .boolean()
        .meta({
          description:
            'Flag determining whether the host is allowing the guest’s audio to be seen or heard within the session.',
        }),
      is_guest_enabled: z
        .boolean()
        .meta({
          description:
            'Flag determining whether the guest is allowing their audio to be transmitted to the session.',
        }),
      is_available: z
        .boolean()
        .meta({
          description:
            'Flag determining whether the guest has an appropriate audio device available to be transmitted to the session.',
        }),
    })
    .meta({ description: 'Information about the guest’s audio settings' }),
  video_settings: z
    .object({
      is_host_enabled: z
        .boolean()
        .meta({
          description:
            'Flag determining whether the host is allowing the guest’s video to be seen or heard within the session.',
        }),
      is_guest_enabled: z
        .boolean()
        .meta({
          description:
            'Flag determining whether the guest is allowing their video to be transmitted to the session.',
        }),
      is_available: z
        .boolean()
        .meta({
          description:
            'Flag determining whether the guest has an appropriate video device available to be transmitted to the session.',
        }),
    })
    .meta({ description: 'Information about the guest’s video settings' }),
})

export type Guest = z.infer<typeof GuestSchema>

export const GuestStarSessionSchema = z.object({
  id: z.string().meta({ description: 'ID uniquely representing the Guest Star session.' }),
  guests: z
    .array(GuestSchema)
    .meta({ description: 'List of guests currently interacting with the Guest Star session.' }),
})

export type GuestStarSession = z.infer<typeof GuestStarSessionSchema>

export const GetGuestStarSessionResponseSchema = z.object({
  data: z.array(GuestStarSessionSchema).meta({ description: 'Summary of the session details' }),
})

export type GetGuestStarSessionResponse = z.infer<typeof GetGuestStarSessionResponseSchema>

export const CreateGuestStarSessionResponseSchema = z.object({
  data: z.array(GuestStarSessionSchema).meta({ description: 'Summary of the session details.' }),
})

export type CreateGuestStarSessionResponse = z.infer<typeof CreateGuestStarSessionResponseSchema>

export const EndGuestStarSessionResponseSchema = z.object({
  data: z
    .array(GuestStarSessionSchema)
    .meta({ description: 'Summary of the session details when the session was ended.' }),
})

export type EndGuestStarSessionResponse = z.infer<typeof EndGuestStarSessionResponseSchema>

export const GuestStarInviteSchema = z.object({
  user_id: z.string().meta({ description: 'Twitch User ID corresponding to the invited guest' }),
  invited_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when this user was invited to the session.' }),
  status: z
    .string()
    .meta({
      description:
        'Status representing the invited user’s join state. Can be one of the following:   \n  \n* `INVITED`: The user has been invited to the session but has not acknowledged it.\n* `ACCEPTED`: The invited user has acknowledged the invite and joined the waiting room, but may still be setting up their media devices or otherwise preparing to join the call.\n* `READY`: The invited user has signaled they are ready to join the call from the waiting room.',
    }),
  is_video_enabled: z
    .boolean()
    .meta({
      description:
        'Flag signaling that the invited user has chosen to disable their local video device. The user has hidden themselves, but they may choose to reveal their video feed upon joining the session.',
    }),
  is_audio_enabled: z
    .boolean()
    .meta({
      description:
        'Flag signaling that the invited user has chosen to disable their local audio device. The user has muted themselves, but they may choose to unmute their audio feed upon joining the session.',
    }),
  is_video_available: z
    .boolean()
    .meta({
      description: 'Flag signaling that the invited user has a video device available for sharing.',
    }),
  is_audio_available: z
    .boolean()
    .meta({
      description:
        'Flag signaling that the invited user has an audio device available for sharing.',
    }),
})

export type GuestStarInvite = z.infer<typeof GuestStarInviteSchema>

export const GetGuestStarInvitesResponseSchema = z.object({
  data: z
    .array(GuestStarInviteSchema)
    .meta({
      description:
        'A list of invite objects describing the invited user as well as their ready status.',
    }),
})

export type GetGuestStarInvitesResponse = z.infer<typeof GetGuestStarInvitesResponseSchema>

export const GetHypeTrainStatusResponseSchema = z.object({
  data: z
    .array(
      z.object({
        current: z
          .object({
            id: z.string().meta({ description: 'The Hype Train ID.' }),
            broadcaster_user_id: z.string().meta({ description: 'The broadcaster ID.' }),
            broadcaster_user_login: z.string().meta({ description: 'The broadcaster login.' }),
            broadcaster_user_name: z
              .string()
              .meta({ description: 'The broadcaster display name.' }),
            level: z.int32().meta({ description: 'The current level of the Hype Train.' }),
            total: z.int32().meta({ description: 'Total points contributed to the Hype Train.' }),
            progress: z
              .int32()
              .meta({
                description:
                  'The number of points contributed to the Hype Train at the current level.',
              }),
            goal: z
              .int32()
              .meta({ description: 'The number of points required to reach the next level.' }),
            top_contributions: z
              .array(
                z.object({
                  user_id: z
                    .string()
                    .meta({ description: 'The ID of the user that made the contribution.' }),
                  user_login: z.string().meta({ description: 'The user’s login name.' }),
                  user_name: z.string().meta({ description: 'The user’s display name.' }),
                  type: z
                    .enum(['treasure', 'golden_kappa', 'regular'])
                    .meta({
                      description:
                        'The type of the Hype Train. Possible values are:   \n  \n* **treasure**\n* **golden\\_kappa**\n* **regular**\n  \n[Learn More](https://help.twitch.tv/s/article/hype-train-guide#special)',
                    }),
                  total: z
                    .int32()
                    .meta({ description: 'The total number of points contributed for the type.' }),
                  shared_train_participants: z
                    .array(
                      z.object({
                        broadcaster_user_id: z
                          .string()
                          .meta({ description: 'The broadcaster ID.' }),
                        broadcaster_user_login: z
                          .string()
                          .meta({ description: 'The broadcaster login.' }),
                        broadcaster_user_name: z
                          .string()
                          .meta({ description: 'The broadcaster display name.' }),
                      }),
                    )
                    .meta({
                      description:
                        'A list containing the broadcasters participating in the shared Hype Train. Null if the Hype Train is not shared.',
                    }),
                  started_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The time when the Hype Train started.' }),
                  expires_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The time when the Hype Train expires. The expiration is extended when the Hype Train reaches a new level.',
                    }),
                  is_shared_train: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates if the Hype Train is shared. When true, shared\\_train\\_participants will contain the list of broadcasters the train is shared with.',
                    }),
                }),
              )
              .meta({ description: 'The contributors with the most points contributed.' }),
          })
          .meta({
            description:
              'An object describing the current Hype Train. Null if a Hype Train is not active.',
          }),
      }),
    )
    .meta({ description: 'A list that contains information related to the channel’s Hype Train.' }),
  all_time_high: z
    .object({
      level: z.int32().meta({ description: 'The level of the record Hype Train.' }),
      total: z.int32().meta({ description: 'Total points contributed to the record Hype Train.' }),
      achieved_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time when the record was achieved.' }),
    })
    .meta({
      description:
        'An object with information about the channel’s Hype Train records. Null if a Hype Train has not occurred.',
    }),
  shared_all_time_high: z
    .object({
      level: z.int32().meta({ description: 'The level of the record Hype Train.' }),
      total: z.int32().meta({ description: 'Total points contributed to the record Hype Train.' }),
      achieved_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time when the record was achieved.' }),
    })
    .meta({
      description:
        'An object with information about the channel’s shared Hype Train records. Null if a Hype Train has not occurred.',
    }),
})

export type GetHypeTrainStatusResponse = z.infer<typeof GetHypeTrainStatusResponseSchema>

export const CheckAutoModStatusBodySchema = z.object({
  data: z
    .array(
      z.object({
        msg_id: z
          .string()
          .meta({
            description:
              'A caller-defined ID used to correlate this message with the same message in the response.',
          }),
        msg_text: z.string().meta({ description: 'The message to check.' }),
      }),
    )
    .meta({
      description:
        'The list of messages to check. The list must contain at least one message and may contain up to a maximum of 100 messages.',
    }),
})

export type CheckAutoModStatusBody = z.infer<typeof CheckAutoModStatusBodySchema>

export const AutoModStatusSchema = z.object({
  msg_id: z.string().meta({ description: 'The caller-defined ID passed in the request.' }),
  is_permitted: z
    .boolean()
    .meta({
      description:
        'A Boolean value that indicates whether Twitch would approve the message for chat or hold it for moderator review or block it from chat. Is **true** if Twitch would approve the message; otherwise, **false** if Twitch would hold the message for moderator review or block it from chat.',
    }),
})

export type AutoModStatus = z.infer<typeof AutoModStatusSchema>

export const CheckAutoModStatusResponseSchema = z.object({
  data: z
    .array(AutoModStatusSchema)
    .meta({ description: 'The list of messages and whether Twitch would approve them for chat.' }),
})

export type CheckAutoModStatusResponse = z.infer<typeof CheckAutoModStatusResponseSchema>

export const ManageHeldAutoModMessagesBodySchema = z.object({
  user_id: z
    .string()
    .meta({
      description:
        'The moderator who is approving or denying the held message. This ID must match the user ID in the access token.',
    }),
  msg_id: z.string().meta({ description: 'The ID of the message to allow or deny.' }),
  action: z
    .enum(['ALLOW', 'DENY'])
    .meta({
      description:
        'The action to take for the message. Possible values are:  \n  \n* ALLOW\n* DENY',
    }),
})

export type ManageHeldAutoModMessagesBody = z.infer<typeof ManageHeldAutoModMessagesBodySchema>

export const AutoModSettingsSchema = z.object({
  broadcaster_id: z.string().meta({ description: 'The broadcaster’s ID.' }),
  moderator_id: z.string().meta({ description: 'The moderator’s ID.' }),
  overall_level: z
    .int32()
    .nullable()
    .meta({
      description:
        'The default AutoMod level for the broadcaster. This field is **null** if the broadcaster has set one or more of the individual settings.',
    }),
  disability: z
    .int32()
    .meta({ description: 'The Automod level for discrimination against disability.' }),
  aggression: z
    .int32()
    .meta({ description: 'The Automod level for hostility involving aggression.' }),
  sexuality_sex_or_gender: z
    .int32()
    .meta({
      description: 'The AutoMod level for discrimination based on sexuality, sex, or gender.',
    }),
  misogyny: z.int32().meta({ description: 'The Automod level for discrimination against women.' }),
  bullying: z
    .int32()
    .meta({ description: 'The Automod level for hostility involving name calling or insults.' }),
  swearing: z.int32().meta({ description: 'The Automod level for profanity.' }),
  race_ethnicity_or_religion: z
    .int32()
    .meta({ description: 'The Automod level for racial discrimination.' }),
  sex_based_terms: z.int32().meta({ description: 'The Automod level for sexual content.' }),
})

export type AutoModSettings = z.infer<typeof AutoModSettingsSchema>

export const GetAutoModSettingsResponseSchema = z.object({
  data: z
    .array(AutoModSettingsSchema)
    .meta({
      description:
        'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
    }),
})

export type GetAutoModSettingsResponse = z.infer<typeof GetAutoModSettingsResponseSchema>

export const UpdateAutoModSettingsBodySchema = z.object({
  aggression: z
    .int32()
    .meta({ description: 'The Automod level for hostility involving aggression.' })
    .exactOptional(),
  bullying: z
    .int32()
    .meta({ description: 'The Automod level for hostility involving name calling or insults.' })
    .exactOptional(),
  disability: z
    .int32()
    .meta({ description: 'The Automod level for discrimination against disability.' })
    .exactOptional(),
  misogyny: z
    .int32()
    .meta({ description: 'The Automod level for discrimination against women.' })
    .exactOptional(),
  overall_level: z
    .int32()
    .meta({ description: 'The default AutoMod level for the broadcaster.' })
    .exactOptional(),
  race_ethnicity_or_religion: z
    .int32()
    .meta({ description: 'The Automod level for racial discrimination.' })
    .exactOptional(),
  sex_based_terms: z
    .int32()
    .meta({ description: 'The Automod level for sexual content.' })
    .exactOptional(),
  sexuality_sex_or_gender: z
    .int32()
    .meta({
      description: 'The AutoMod level for discrimination based on sexuality, sex, or gender.',
    })
    .exactOptional(),
  swearing: z.int32().meta({ description: 'The Automod level for profanity.' }).exactOptional(),
})

export type UpdateAutoModSettingsBody = z.infer<typeof UpdateAutoModSettingsBodySchema>

export const UpdateAutoModSettingsResponseSchema = z.object({
  data: z
    .array(AutoModSettingsSchema)
    .meta({
      description:
        'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
    }),
})

export type UpdateAutoModSettingsResponse = z.infer<typeof UpdateAutoModSettingsResponseSchema>

export const BannedUserSchema = z.object({
  user_id: z.string().meta({ description: 'The ID of the banned user.' }),
  user_login: z.string().meta({ description: 'The banned user’s login name.' }),
  user_name: z.string().meta({ description: 'The banned user’s display name.' }),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC date and time (in RFC3339 format) of when the timeout expires, or an empty string if the user is permanently banned.',
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC date and time (in RFC3339 format) of when the user was banned.',
    }),
  reason: z
    .string()
    .meta({
      description:
        'The reason the user was banned or put in a timeout if the moderator provided one.',
    }),
  moderator_id: z
    .string()
    .meta({
      description: 'The ID of the moderator that banned the user or put them in a timeout.',
    }),
  moderator_login: z.string().meta({ description: 'The moderator’s login name.' }),
  moderator_name: z.string().meta({ description: 'The moderator’s display name.' }),
})

export type BannedUser = z.infer<typeof BannedUserSchema>

export const GetBannedUsersResponseSchema = z.object({
  data: z
    .array(BannedUserSchema)
    .meta({ description: 'The list of users that were banned or put in a timeout.' }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetBannedUsersResponse = z.infer<typeof GetBannedUsersResponseSchema>

export const BanUserBodySchema = z.object({
  data: z
    .object({
      user_id: z.string().meta({ description: 'The ID of the user to ban or put in a timeout.' }),
      duration: z
        .int32()
        .meta({
          description:
            'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Identifies the user and type of ban.' }),
})

export type BanUserBody = z.infer<typeof BanUserBodySchema>

export const BanUserResponseSchema = z.object({
  data: z
    .array(
      z.object({
        broadcaster_id: z
          .string()
          .meta({
            description: 'The broadcaster whose chat room the user was banned from chatting in.',
          }),
        moderator_id: z
          .string()
          .meta({ description: 'The moderator that banned or put the user in the timeout.' }),
        user_id: z.string().meta({ description: 'The user that was banned or put in a timeout.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC date and time (in RFC3339 format) that the ban or timeout was placed.',
          }),
        end_time: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC date and time (in RFC3339 format) that the timeout will end. Is **null** if the user was banned instead of being put in a timeout.',
          }),
      }),
    )
    .meta({
      description: 'A list that contains the user you successfully banned or put in a timeout.',
    }),
})

export type BanUserResponse = z.infer<typeof BanUserResponseSchema>

export const GetUnbanRequestsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Unban request ID.' }),
        broadcaster_id: z
          .string()
          .meta({
            description: 'User ID of broadcaster whose channel is receiving the unban request.',
          }),
        broadcaster_name: z.string().meta({ description: "The broadcaster's display name." }),
        broadcaster_login: z.string().meta({ description: "The broadcaster's login name." }),
        moderator_id: z
          .string()
          .meta({ description: 'User ID of moderator who approved/denied the request.' }),
        moderator_login: z.string().meta({ description: "The moderator's login name." }),
        moderator_name: z.string().meta({ description: "The moderator's display name." }),
        user_id: z
          .string()
          .meta({ description: 'User ID of the requestor who is asking for an unban.' }),
        user_login: z.string().meta({ description: "The user's login name." }),
        user_name: z.string().meta({ description: "The user's display name." }),
        text: z.string().meta({ description: 'Text of the request from the requesting user.' }),
        status: z
          .string()
          .meta({
            description:
              'Status of the request. One of:  \n  \n* pending\n* approved\n* denied\n* acknowledged\n* canceled',
          }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp of when the unban request was created.' }),
        resolved_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Timestamp of when moderator/broadcaster approved or denied the request.',
          }),
        resolution_text: z
          .string()
          .meta({ description: 'Text input by the resolver (moderator) of the unban. request' }),
      }),
    )
    .meta({ description: "A list that contains information about the channel's unban requests." }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
    })
    .exactOptional(),
})

export type GetUnbanRequestsResponse = z.infer<typeof GetUnbanRequestsResponseSchema>

export const ResolveUnbanRequestsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        id: z.string().meta({ description: 'Unban request ID.' }),
        broadcaster_id: z
          .string()
          .meta({
            description: 'User ID of broadcaster whose channel is receiving the unban request.',
          }),
        broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
        broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
        moderator_id: z
          .string()
          .meta({ description: 'User ID of moderator who approved/denied the request.' }),
        moderator_login: z.string().meta({ description: 'The moderator’s login name.' }),
        moderator_name: z.string().meta({ description: 'The moderator’s display name.' }),
        user_id: z
          .string()
          .meta({ description: 'User ID of the requestor who is asking for an unban.' }),
        user_login: z.string().meta({ description: 'The user’s login name.' }),
        user_name: z.string().meta({ description: 'The user’s display name.' }),
        text: z.string().meta({ description: 'Text of the request from the requesting user.' }),
        status: z
          .string()
          .meta({ description: 'Status of the request. One of:   \n  \n* approved\n* denied' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp of when the unban request was created.' }),
        resolved_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Timestamp of when moderator/broadcaster approved or denied the request.',
          }),
        resolution_text: z
          .string()
          .meta({ description: 'Text input by the resolver (moderator) of the unban request.' }),
      }),
    )
    .meta({ description: '' }),
})

export type ResolveUnbanRequestsResponse = z.infer<typeof ResolveUnbanRequestsResponseSchema>

export const BlockedTermSchema = z.object({
  broadcaster_id: z
    .string()
    .meta({ description: 'The broadcaster that owns the list of blocked terms.' }),
  moderator_id: z
    .string()
    .meta({
      description:
        'The moderator that blocked the word or phrase from being used in the broadcaster’s chat room.',
    }),
  id: z.string().meta({ description: 'An ID that identifies this blocked term.' }),
  text: z.string().meta({ description: 'The blocked word or phrase.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The UTC date and time (in RFC3339 format) that the term was blocked.' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC date and time (in RFC3339 format) that the term was updated.  \n  \nWhen the term is added, this timestamp is the same as `created_at`. The timestamp changes as AutoMod continues to deny the term.',
    }),
  expires_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The UTC date and time (in RFC3339 format) that the blocked term is set to expire. After the block expires, users may use the term in the broadcaster’s chat room.  \n  \nThis field is **null** if the term was added manually or was permanently blocked by AutoMod.',
    }),
})

export type BlockedTerm = z.infer<typeof BlockedTermSchema>

export const GetBlockedTermsResponseSchema = z.object({
  data: z
    .array(BlockedTermSchema)
    .meta({
      description:
        'The list of blocked terms. The list is in descending order of when they were created (see the `created_at` timestamp).',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetBlockedTermsResponse = z.infer<typeof GetBlockedTermsResponseSchema>

export const AddBlockedTermBodySchema = z.object({
  text: z
    .string()
    .meta({
      description:
        'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
    }),
})

export type AddBlockedTermBody = z.infer<typeof AddBlockedTermBodySchema>

export const AddBlockedTermResponseSchema = z.object({
  data: z
    .array(BlockedTermSchema)
    .meta({
      description: 'A list that contains the single blocked term that the broadcaster added.',
    }),
})

export type AddBlockedTermResponse = z.infer<typeof AddBlockedTermResponseSchema>

export const GetModeratedChannelsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        broadcaster_id: z
          .string()
          .meta({
            description: 'An ID that uniquely identifies the channel this user can moderate.',
          }),
        broadcaster_login: z.string().meta({ description: 'The channel’s login name.' }),
        broadcaster_name: z.string().meta({ description: 'The channels’ display name.' }),
      }),
    )
    .meta({ description: 'The list of channels that the user has moderator privileges in.' }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.',
    })
    .exactOptional(),
})

export type GetModeratedChannelsResponse = z.infer<typeof GetModeratedChannelsResponseSchema>

export const UserModeratorSchema = z.object({
  user_id: z
    .string()
    .meta({
      description: 'The ID of the user that has permission to moderate the broadcaster’s channel.',
    }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
})

export type UserModerator = z.infer<typeof UserModeratorSchema>

export const GetModeratorsResponseSchema = z.object({
  data: z.array(UserModeratorSchema).meta({ description: 'The list of moderators.' }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetModeratorsResponse = z.infer<typeof GetModeratorsResponseSchema>

export const UserVipSchema = z.object({
  user_id: z.string().meta({ description: 'An ID that uniquely identifies the VIP user.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
})

export type UserVip = z.infer<typeof UserVipSchema>

export const GetVIPsResponseSchema = z.object({
  data: z
    .array(UserVipSchema)
    .meta({
      description: 'The list of VIPs. The list is empty if the broadcaster doesn’t have VIP users.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetVIPsResponse = z.infer<typeof GetVIPsResponseSchema>

export const UpdateShieldModeStatusBodySchema = z.object({
  is_active: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
    }),
})

export type UpdateShieldModeStatusBody = z.infer<typeof UpdateShieldModeStatusBodySchema>

export const UpdateShieldModeStatusResponseSchema = z.object({
  data: z
    .array(
      z.object({
        is_active: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether Shield Mode is active. Is **true** if Shield Mode is active; otherwise, **false**.',
          }),
        moderator_id: z
          .string()
          .meta({
            description: 'An ID that identifies the moderator that last activated Shield Mode.',
          }),
        moderator_login: z.string().meta({ description: 'The moderator’s login name.' }),
        moderator_name: z.string().meta({ description: 'The moderator’s display name.' }),
        last_activated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated.',
          }),
      }),
    )
    .meta({
      description:
        'A list that contains a single object with the broadcaster’s updated Shield Mode status.',
    }),
})

export type UpdateShieldModeStatusResponse = z.infer<typeof UpdateShieldModeStatusResponseSchema>

export const GetShieldModeStatusResponseSchema = z.object({
  data: z
    .array(
      z.object({
        is_active: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether Shield Mode is active. Is **true** if the broadcaster activated Shield Mode; otherwise, **false**.',
          }),
        moderator_id: z
          .string()
          .meta({
            description:
              'An ID that identifies the moderator that last activated Shield Mode. Is an empty string if Shield Mode hasn’t been previously activated.',
          }),
        moderator_login: z
          .string()
          .meta({
            description:
              'The moderator’s login name. Is an empty string if Shield Mode hasn’t been previously activated.',
          }),
        moderator_name: z
          .string()
          .meta({
            description:
              'The moderator’s display name. Is an empty string if Shield Mode hasn’t been previously activated.',
          }),
        last_activated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated. Is an empty string if Shield Mode hasn’t been previously activated.',
          }),
      }),
    )
    .meta({
      description:
        'A list that contains a single object with the broadcaster’s Shield Mode status.',
    }),
})

export type GetShieldModeStatusResponse = z.infer<typeof GetShieldModeStatusResponseSchema>

export const WarnChatUserBodySchema = z.object({
  data: z
    .object({
      user_id: z.string().meta({ description: 'The ID of the twitch user to be warned.' }),
      reason: z
        .string()
        .meta({ description: 'A custom reason for the warning. **Max 500 chars.**' }),
    })
    .meta({ description: 'A list that contains information about the warning.' }),
})

export type WarnChatUserBody = z.infer<typeof WarnChatUserBodySchema>

export const WarnChatUserResponseSchema = z.object({
  data: z
    .array(
      z.object({
        broadcaster_id: z
          .string()
          .meta({ description: 'The ID of the channel in which the warning will take effect.' }),
        user_id: z.string().meta({ description: 'The ID of the warned user.' }),
        moderator_id: z
          .string()
          .meta({ description: 'The ID of the user who applied the warning.' }),
        reason: z.string().meta({ description: 'The reason provided for warning.' }),
      }),
    )
    .meta({ description: 'A list that contains information about the warning.' }),
})

export type WarnChatUserResponse = z.infer<typeof WarnChatUserResponseSchema>

export const AddSuspiciousStatusToChatUserBodySchema = z.object({
  user_id: z
    .string()
    .meta({ description: 'The ID of the user being given the suspicious status.' }),
  status: z
    .enum(['ACTIVE_MONITORING', 'RESTRICTED'])
    .meta({
      description:
        'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
    }),
})

export type AddSuspiciousStatusToChatUserBody = z.infer<
  typeof AddSuspiciousStatusToChatUserBodySchema
>

export const AddSuspiciousStatusToChatUserResponseSchema = z.object({
  data: z
    .array(
      z.object({
        user_id: z
          .string()
          .meta({ description: 'The ID of the user being given the suspicious status.' }),
        broadcaster_id: z
          .string()
          .meta({
            description:
              'The user ID of the broadcaster indicating in which channel the status is being applied.',
          }),
        moderator_id: z
          .string()
          .meta({ description: 'The user ID of the moderator who applied the last status.' }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp of the last time this user’s status was updated.' }),
        status: z
          .enum(['ACTIVE_MONITORING', 'RESTRICTED'])
          .meta({
            description:
              'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
          }),
        types: z
          .array(
            z.enum([
              'MANUALLY_ADDED',
              'DETECTED_BAN_EVADER',
              'DETECTED_SUS_CHATTER',
              'BANNED_IN_SHARED_CHANNEL',
            ]),
          )
          .meta({
            description:
              'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
          }),
      }),
    )
    .meta({
      description:
        'An array with one object containing information about the suspicious user action.',
    }),
})

export type AddSuspiciousStatusToChatUserResponse = z.infer<
  typeof AddSuspiciousStatusToChatUserResponseSchema
>

export const RemoveSuspiciousStatusFromChatUserResponseSchema = z.object({
  data: z
    .array(
      z.object({
        user_id: z
          .string()
          .meta({ description: 'The ID of the user having the suspicious status removed.' }),
        broadcaster_id: z
          .string()
          .meta({
            description:
              'The user ID of the broadcaster indicating in which channel the status is being removed.',
          }),
        moderator_id: z
          .string()
          .meta({ description: 'The user ID of the moderator who modified the last status.' }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp of the last time this user’s status was updated.' }),
        status: z
          .literal('NO_TREATMENT')
          .meta({
            description: 'The type of suspicious status. Possible values are: NO\\_TREATMENT',
          }),
        types: z
          .array(
            z.enum([
              'MANUALLY_ADDED',
              'DETECTED_BAN_EVADER',
              'DETECTED_SUS_CHATTER',
              'BANNED_IN_SHARED_CHANNEL',
            ]),
          )
          .meta({
            description:
              'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
          }),
      }),
    )
    .meta({
      description:
        'An array with one object containing information about the suspicious user action.',
    }),
})

export type RemoveSuspiciousStatusFromChatUserResponse = z.infer<
  typeof RemoveSuspiciousStatusFromChatUserResponseSchema
>

export const PollSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies the poll.' }),
  broadcaster_id: z
    .string()
    .meta({ description: 'An ID that identifies the broadcaster that created the poll.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  title: z
    .string()
    .meta({
      description:
        'The question that viewers are voting on. For example, _What game should I play next?_ The title may contain a maximum of 60 characters.',
    }),
  choices: z
    .array(
      z.object({
        id: z.string().meta({ description: 'An ID that identifies this choice.' }),
        title: z
          .string()
          .meta({
            description: 'The choice’s title. The title may contain a maximum of 25 characters.',
          }),
        votes: z.int32().meta({ description: 'The total number of votes cast for this choice.' }),
        channel_points_votes: z
          .int32()
          .meta({ description: 'The number of votes cast using Channel Points.' }),
        bits_votes: z.int32().meta({ description: 'Not used; will be set to 0.' }),
      }),
    )
    .meta({
      description:
        'A list of choices that viewers can choose from. The list will contain a minimum of two choices and up to a maximum of five choices.',
    }),
  bits_voting_enabled: z.boolean().meta({ description: 'Not used; will be set to **false**.' }),
  bits_per_vote: z.int32().meta({ description: 'Not used; will be set to 0.' }),
  channel_points_voting_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
    }),
  channel_points_per_vote: z
    .int32()
    .meta({
      description: 'The number of points the viewer must spend to cast one additional vote.',
    }),
  status: z
    .enum(['ACTIVE', 'COMPLETED', 'TERMINATED', 'ARCHIVED', 'MODERATED', 'INVALID'])
    .meta({
      description:
        'The poll’s status. Valid values are:  \n  \n* ACTIVE — The poll is running.\n* COMPLETED — The poll ended on schedule (see the `duration` field).\n* TERMINATED — The poll was terminated before its scheduled end.\n* ARCHIVED — The poll has been archived and is no longer visible on the channel.\n* MODERATED — The poll was deleted.\n* INVALID — Something went wrong while determining the state.',
    }),
  duration: z
    .int32()
    .meta({ description: 'The length of time (in seconds) that the poll will run for.' }),
  started_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The UTC date and time (in RFC3339 format) of when the poll began.' }),
  ended_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The UTC date and time (in RFC3339 format) of when the poll ended. If `status` is ACTIVE, this field is set to **null**.',
    }),
})

export type Poll = z.infer<typeof PollSchema>

export const GetPollsResponseSchema = z.object({
  data: z
    .array(PollSchema)
    .meta({
      description:
        "A list of polls. The polls are returned in descending order of start time unless you specify IDs in the request, in which case they're returned in the same order as you passed them in the request. The list is empty if the broadcaster hasn't created polls.",
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            "The cursor used to get the next page of results. Use the cursor to set the request's _after_ query parameter.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetPollsResponse = z.infer<typeof GetPollsResponseSchema>

export const CreatePollBodySchema = z.object({
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
    }),
  title: z
    .string()
    .meta({
      description:
        'The question that viewers will vote on. For example, _What game should I play next?_ The question may contain a maximum of 60 characters.',
    }),
  choices: z
    .array(
      z.object({
        title: z
          .string()
          .meta({
            description:
              'One of the choices the viewer may select. The choice may contain a maximum of 25 characters.',
          }),
      }),
    )
    .meta({
      description:
        'A list of choices that viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 5 choices.',
    }),
  duration: z
    .int32()
    .meta({
      description:
        'The length of time (in seconds) that the poll will run for. The minimum is 15 seconds and the maximum is 1800 seconds (30 minutes).',
    }),
  channel_points_voting_enabled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. If **true**, the viewer may cast more than one vote but each additional vote costs the number of Channel Points specified in `channel_points_per_vote`. The default is **false** (viewers may cast only one vote). For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
    })
    .exactOptional(),
  channel_points_per_vote: z
    .int32()
    .meta({
      description:
        'The number of points that the viewer must spend to cast one additional vote. The minimum is 1 and the maximum is 1000000\\. Set only if `ChannelPointsVotingEnabled` is **true**.',
    })
    .exactOptional(),
})

export type CreatePollBody = z.infer<typeof CreatePollBodySchema>

export const CreatePollResponseSchema = z.object({
  data: z
    .array(PollSchema)
    .meta({ description: 'A list that contains the single poll that you created.' }),
})

export type CreatePollResponse = z.infer<typeof CreatePollResponseSchema>

export const EndPollBodySchema = z.object({
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
    }),
  id: z.string().meta({ description: 'The ID of the poll to update.' }),
  status: z
    .enum(['TERMINATED', 'ARCHIVED'])
    .meta({
      description:
        "The status to set the poll to. Possible case-sensitive values are:  \n  \n* TERMINATED — Ends the poll before the poll is scheduled to end. The poll remains publicly visible.\n* ARCHIVED — Ends the poll before the poll is scheduled to end, and then archives it so it's no longer publicly visible.",
    }),
})

export type EndPollBody = z.infer<typeof EndPollBodySchema>

export const EndPollResponseSchema = z.object({
  data: z.array(PollSchema).meta({ description: 'A list that contains the poll that you ended.' }),
})

export type EndPollResponse = z.infer<typeof EndPollResponseSchema>

export const PredictionOutcomeSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies this outcome.' }),
  title: z.string().meta({ description: 'The outcome’s text.' }),
  users: z.int32().meta({ description: 'The number of unique viewers that chose this outcome.' }),
  channel_points: z
    .int32()
    .meta({ description: 'The number of Channel Points spent by viewers on this outcome.' }),
  top_predictors: z
    .array(
      z.object({
        user_id: z.string().meta({ description: 'An ID that identifies the viewer.' }),
        user_name: z.string().meta({ description: 'The viewer’s display name.' }),
        user_login: z.string().meta({ description: 'The viewer’s login name.' }),
        channel_points_used: z
          .int32()
          .meta({ description: 'The number of Channel Points the viewer spent.' }),
        channel_points_won: z
          .int32()
          .meta({ description: 'The number of Channel Points distributed to the viewer.' }),
      }),
    )
    .nullable()
    .meta({
      description: 'A list of viewers who were the top predictors; otherwise, **null** if none.',
    }),
  color: z
    .enum(['BLUE', 'PINK'])
    .meta({
      description:
        'The color that visually identifies this outcome in the UX. Possible values are:  \n  \n* BLUE\n* PINK\n  \nIf the number of outcomes is two, the color is BLUE for the first outcome and PINK for the second outcome. If there are more than two outcomes, the color is BLUE for all outcomes.',
    }),
})

export type PredictionOutcome = z.infer<typeof PredictionOutcomeSchema>

export const PredictionSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies this prediction.' }),
  broadcaster_id: z
    .string()
    .meta({ description: 'An ID that identifies the broadcaster that created the prediction.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  title: z
    .string()
    .meta({
      description:
        'The question that the prediction asks. For example, _Will I finish this entire pizza?_',
    }),
  winning_outcome_id: z
    .string()
    .nullable()
    .meta({
      description: 'The ID of the winning outcome. Is **null** unless `status` is RESOLVED.',
    }),
  outcomes: z
    .array(PredictionOutcomeSchema)
    .meta({ description: 'The list of possible outcomes for the prediction.' }),
  prediction_window: z
    .int32()
    .meta({ description: 'The length of time (in seconds) that the prediction will run for.' }),
  status: z
    .enum(['ACTIVE', 'CANCELED', 'LOCKED', 'RESOLVED'])
    .meta({
      description:
        'The prediction’s status. Valid values are:  \n  \n* ACTIVE — The Prediction is running and viewers can make predictions.\n* CANCELED — The broadcaster canceled the Prediction and refunded the Channel Points to the participants.\n* LOCKED — The broadcaster locked the Prediction, which means viewers can no longer make predictions.\n* RESOLVED — The winning outcome was determined and the Channel Points were distributed to the viewers who predicted the correct outcome.',
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The UTC date and time of when the Prediction began.' }),
  ended_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The UTC date and time of when the Prediction ended. If `status` is ACTIVE, this is set to **null**.',
    }),
  locked_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The UTC date and time of when the Prediction was locked. If `status` is not LOCKED, this is set to **null**.',
    }),
})

export type Prediction = z.infer<typeof PredictionSchema>

export const GetPredictionsResponseSchema = z.object({
  data: z
    .array(PredictionSchema)
    .meta({
      description:
        'The broadcaster’s list of Channel Points Predictions. The list is sorted in descending ordered by when the prediction began (the most recent prediction is first). The list is empty if the broadcaster hasn’t created predictions.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetPredictionsResponse = z.infer<typeof GetPredictionsResponseSchema>

export const CreatePredictionBodySchema = z.object({
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
    }),
  title: z
    .string()
    .meta({
      description:
        'The question that the broadcaster is asking. For example, _Will I finish this entire pizza?_ The title is limited to a maximum of 45 characters.',
    }),
  outcomes: z
    .array(
      z.object({
        title: z
          .string()
          .meta({
            description:
              'The text of one of the outcomes that the viewer may select. The title is limited to a maximum of 25 characters.',
          }),
      }),
    )
    .meta({
      description:
        'The list of possible outcomes that the viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 10 choices.',
    }),
  prediction_window: z
    .int32()
    .meta({
      description:
        'The length of time (in seconds) that the prediction will run for. The minimum is 30 seconds and the maximum is 1800 seconds (30 minutes).',
    }),
})

export type CreatePredictionBody = z.infer<typeof CreatePredictionBodySchema>

export const CreatePredictionResponseSchema = z.object({
  data: z
    .array(PredictionSchema)
    .meta({ description: 'A list that contains the single prediction that you created.' }),
})

export type CreatePredictionResponse = z.infer<typeof CreatePredictionResponseSchema>

export const EndPredictionBodySchema = z.object({
  broadcaster_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
    }),
  id: z.string().meta({ description: 'The ID of the prediction to update.' }),
  status: z
    .enum(['RESOLVED', 'CANCELED', 'LOCKED'])
    .meta({
      description:
        'The status to set the prediction to. Possible case-sensitive values are:  \n  \n* RESOLVED — The winning outcome is determined and the Channel Points are distributed to the viewers who predicted the correct outcome.\n* CANCELED — The broadcaster is canceling the prediction and sending refunds to the participants.\n* LOCKED — The broadcaster is locking the prediction, which means viewers may no longer make predictions.\n  \nThe broadcaster can update an active prediction to LOCKED, RESOLVED, or CANCELED; and update a locked prediction to RESOLVED or CANCELED.  \n  \nThe broadcaster has up to 24 hours after the prediction window closes to resolve the prediction. If not, Twitch sets the status to CANCELED and returns the points.',
    }),
  winning_outcome_id: z
    .string()
    .meta({
      description:
        'The ID of the winning outcome. You must set this parameter if you set `status` to RESOLVED.',
    })
    .exactOptional(),
})

export type EndPredictionBody = z.infer<typeof EndPredictionBodySchema>

export const EndPredictionResponseSchema = z.object({
  data: z
    .array(PredictionSchema)
    .meta({ description: 'A list that contains the single prediction that you updated.' }),
})

export type EndPredictionResponse = z.infer<typeof EndPredictionResponseSchema>

export const StartARaidResponseSchema = z.object({
  data: z
    .array(
      z.object({
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The UTC date and time, in RFC3339 format, of when the raid was requested.',
          }),
        is_mature: z
          .boolean()
          .meta({
            description:
              '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the channel being raided contains mature content.',
          }),
      }),
    )
    .meta({
      description: 'A list that contains a single object with information about the pending raid.',
    }),
})

export type StartARaidResponse = z.infer<typeof StartARaidResponseSchema>

export const ChannelStreamScheduleSegmentSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies this broadcast segment.' }),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC date and time (in RFC3339 format) of when the broadcast starts.',
    }),
  end_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The UTC date and time (in RFC3339 format) of when the broadcast ends.' }),
  title: z.string().meta({ description: 'The broadcast segment’s title.' }),
  canceled_until: z
    .string()
    .nullable()
    .meta({
      description:
        'Indicates whether the broadcaster canceled this segment of a recurring broadcast. If the broadcaster canceled this segment, this field is set to the same value that’s in the `end_time` field; otherwise, it’s set to **null**.',
    }),
  category: z
    .object({
      id: z
        .string()
        .meta({
          description:
            'An ID that identifies the category that best represents the content that the broadcaster plans to stream. For example, the game’s ID if the broadcaster will play a game or the Just Chatting ID if the broadcaster will host a talk show.',
        }),
      name: z
        .string()
        .meta({
          description:
            'The name of the category. For example, the game’s title if the broadcaster will play a game or Just Chatting if the broadcaster will host a talk show.',
        }),
    })
    .meta({
      description:
        'The type of content that the broadcaster plans to stream or **null** if not specified.',
    }),
  is_recurring: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcast is part of a recurring series that streams at the same time each week or is a one-time broadcast. Is **true** if the broadcast is part of a recurring series.',
    }),
})

export type ChannelStreamScheduleSegment = z.infer<typeof ChannelStreamScheduleSegmentSchema>

export const GetChannelStreamScheduleResponseSchema = z.object({
  data: z
    .object({
      segments: z
        .array(ChannelStreamScheduleSegmentSchema)
        .meta({ description: 'The list of broadcasts in the broadcaster’s streaming schedule.' }),
      broadcaster_id: z
        .string()
        .meta({ description: 'The ID of the broadcaster that owns the broadcast schedule.' }),
      broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
      broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
      vacation: z
        .object({
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
            }),
          end_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
            }),
        })
        .meta({
          description:
            'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
        }),
      pagination: z
        .object({
          cursor: z
            .string()
            .meta({
              description:
                'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The information used to page through a list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
        })
        .exactOptional(),
    })
    .meta({ description: 'The broadcaster’s streaming schedule.' }),
})

export type GetChannelStreamScheduleResponse = z.infer<
  typeof GetChannelStreamScheduleResponseSchema
>

export const CreateChannelStreamScheduleSegmentBodySchema = z.object({
  start_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2021-07-01T18:00:00Z).',
    }),
  timezone: z
    .string()
    .meta({
      description:
        'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
    }),
  duration: z
    .string()
    .meta({
      description:
        'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
    }),
  is_recurring: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcast recurs weekly. Is **true** if the broadcast recurs weekly. Only partners and affiliates may add non-recurring broadcasts.',
    })
    .exactOptional(),
  category_id: z
    .string()
    .meta({
      description:
        'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description: 'The broadcast’s title. The title may contain a maximum of 140 characters.',
    })
    .exactOptional(),
})

export type CreateChannelStreamScheduleSegmentBody = z.infer<
  typeof CreateChannelStreamScheduleSegmentBodySchema
>

export const CreateChannelStreamScheduleSegmentResponseSchema = z.object({
  data: z
    .object({
      segments: z
        .array(ChannelStreamScheduleSegmentSchema)
        .meta({ description: 'A list that contains the single broadcast segment that you added.' }),
      broadcaster_id: z
        .string()
        .meta({ description: 'The ID of the broadcaster that owns the broadcast schedule.' }),
      broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
      broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
      vacation: z
        .object({
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
            }),
          end_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
            }),
        })
        .meta({
          description:
            'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
        }),
    })
    .meta({ description: 'The broadcaster’s streaming scheduled.' }),
})

export type CreateChannelStreamScheduleSegmentResponse = z.infer<
  typeof CreateChannelStreamScheduleSegmentResponseSchema
>

export const UpdateChannelStreamScheduleSegmentBodySchema = z.object({
  start_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2022-08-02T06:00:00Z).  \n  \n**NOTE**: Only partners and affiliates may update a broadcast’s start time and only for non-recurring segments.',
    })
    .exactOptional(),
  duration: z
    .string()
    .meta({
      description:
        'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
    })
    .exactOptional(),
  category_id: z
    .string()
    .meta({
      description:
        'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description: 'The broadcast’s title. The title may contain a maximum of 140 characters.',
    })
    .exactOptional(),
  is_canceled: z
    .boolean()
    .meta({
      description:
        'A Boolean value that indicates whether the broadcast is canceled. Set to **true** to cancel the segment.  \n  \n**NOTE**: For recurring segments, the API cancels the first segment after the current UTC date and time and not the specified segment (unless the specified segment is the next segment after the current UTC date and time).',
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({
      description:
        'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
    })
    .exactOptional(),
})

export type UpdateChannelStreamScheduleSegmentBody = z.infer<
  typeof UpdateChannelStreamScheduleSegmentBodySchema
>

export const UpdateChannelStreamScheduleSegmentResponseSchema = z.object({
  data: z
    .object({
      segments: z
        .array(ChannelStreamScheduleSegmentSchema)
        .meta({
          description: 'A list that contains the single broadcast segment that you updated.',
        }),
      broadcaster_id: z
        .string()
        .meta({ description: 'The ID of the broadcaster that owns the broadcast schedule.' }),
      broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
      broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
      vacation: z
        .object({
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
            }),
          end_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
            }),
        })
        .meta({
          description:
            'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
        }),
    })
    .meta({ description: 'The broadcaster’s streaming scheduled.' }),
})

export type UpdateChannelStreamScheduleSegmentResponse = z.infer<
  typeof UpdateChannelStreamScheduleSegmentResponseSchema
>

export const CategorySchema = z.object({
  box_art_url: z
    .string()
    .meta({ description: 'A URL to an image of the game’s box art or streaming category.' }),
  name: z.string().meta({ description: 'The name of the game or category.' }),
  id: z.string().meta({ description: 'An ID that uniquely identifies the game or category.' }),
})

export type Category = z.infer<typeof CategorySchema>

export const SearchCategoriesResponseSchema = z.object({
  data: z
    .array(CategorySchema)
    .meta({
      description:
        'The list of games or categories that match the query. The list is empty if there are no matches.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type SearchCategoriesResponse = z.infer<typeof SearchCategoriesResponseSchema>

export const ChannelSchema = z.object({
  broadcaster_language: z
    .string()
    .meta({
      description:
        'The ISO 639-1 two-letter language code of the language used by the broadcaster. For example, _en_ for English. If the broadcaster uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang), the value is _other_.',
    }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  display_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  game_id: z
    .string()
    .meta({ description: 'The ID of the game that the broadcaster is playing or last played.' }),
  game_name: z
    .string()
    .meta({ description: 'The name of the game that the broadcaster is playing or last played.' }),
  id: z
    .string()
    .meta({
      description: 'An ID that uniquely identifies the channel (this is the broadcaster’s ID).',
    }),
  is_live: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the broadcaster is streaming live. Is **true** if the broadcaster is streaming live; otherwise, **false**.',
    }),
  tag_ids: z
    .array(z.string())
    .meta({
      description:
        '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
      deprecated: true,
    }),
  tags: z.array(z.string()).meta({ description: 'The tags applied to the channel.' }),
  thumbnail_url: z
    .string()
    .meta({ description: 'A URL to a thumbnail of the broadcaster’s profile image.' }),
  title: z
    .string()
    .meta({
      description: 'The stream’s title. Is an empty string if the broadcaster didn’t set it.',
    }),
  started_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC date and time (in RFC3339 format) of when the broadcaster started streaming. The string is empty if the broadcaster is not streaming live.',
    }),
})

export type Channel = z.infer<typeof ChannelSchema>

export const SearchChannelsResponseSchema = z.object({
  data: z
    .array(ChannelSchema)
    .meta({
      description:
        'The list of channels that match the query. The list is empty if there are no matches.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type SearchChannelsResponse = z.infer<typeof SearchChannelsResponseSchema>

export const GetStreamKeyResponseSchema = z.object({
  data: z
    .array(z.object({ stream_key: z.string().meta({ description: 'The channel’s stream key.' }) }))
    .meta({ description: 'A list that contains the channel’s stream key.' }),
})

export type GetStreamKeyResponse = z.infer<typeof GetStreamKeyResponseSchema>

export const StreamSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'An ID that identifies the stream. You can use this ID later to look up the video on demand (VOD).',
    }),
  user_id: z.string().meta({ description: 'The ID of the user that’s broadcasting the stream.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  game_id: z.string().meta({ description: 'The ID of the category or game being played.' }),
  game_name: z.string().meta({ description: 'The ID of the category or game being played.' }),
  type: z
    .literal('live')
    .meta({
      description:
        'The type of stream. Possible values are:  \n  \n* live\n  \nIf an error occurs, this field is set to an empty string.',
    }),
  title: z.string().meta({ description: 'The stream’s title. Is an empty string if not set.' }),
  viewer_count: z.int32().meta({ description: 'The number of users watching the stream.' }),
  started_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC date and time (in RFC3339 format) of when the broadcast began.',
    }),
  language: z
    .string()
    .meta({
      description:
        'The language that the stream uses. This is an ISO 639-1 two-letter language code or _other_ if the stream uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang).',
    }),
  thumbnail_url: z
    .string()
    .meta({
      description:
        'A URL to an image of a frame from the last 5 minutes of the stream. Replace the width and height placeholders in the URL (`{width}x{height}`) with the size of the image you want, in pixels.',
    }),
  tag_ids: z
    .array(z.string())
    .meta({
      description:
        '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
      deprecated: true,
    }),
  tags: z.array(z.string()).meta({ description: 'The tags applied to the stream.' }),
  is_mature: z
    .boolean()
    .meta({
      description:
        '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the stream is meant for mature audiences.',
    }),
})

export type Stream = z.infer<typeof StreamSchema>

export const GetStreamsResponseSchema = z.object({
  data: z.array(StreamSchema).meta({ description: 'The list of streams.' }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetStreamsResponse = z.infer<typeof GetStreamsResponseSchema>

export const GetFollowedStreamsResponseSchema = z.object({
  data: z
    .array(StreamSchema)
    .meta({
      description:
        'The list of live streams of broadcasters that the specified user follows. The list is in descending order by the number of viewers watching the stream. Because viewers come and go during a stream, it’s possible to find duplicate or missing streams in the list as you page through the results. The list is empty if none of the followed broadcasters are streaming live.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetFollowedStreamsResponse = z.infer<typeof GetFollowedStreamsResponseSchema>

export const CreateStreamMarkerBodySchema = z.object({
  user_id: z
    .string()
    .meta({
      description:
        'The ID of the broadcaster that’s streaming content. This ID must match the user ID in the access token or the user in the access token must be one of the broadcaster’s editors.',
    }),
  description: z
    .string()
    .meta({
      description:
        'A short description of the marker to help the user remember why they marked the location. The maximum length of the description is 140 characters.',
    })
    .exactOptional(),
})

export type CreateStreamMarkerBody = z.infer<typeof CreateStreamMarkerBodySchema>

export const StreamMarkerCreatedSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies this marker.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC date and time (in RFC3339 format) of when the user created the marker.',
    }),
  position_seconds: z
    .int32()
    .meta({
      description:
        'The relative offset (in seconds) of the marker from the beginning of the stream.',
    }),
  description: z
    .string()
    .meta({
      description:
        'A description that the user gave the marker to help them remember why they marked the location.',
    }),
})

export type StreamMarkerCreated = z.infer<typeof StreamMarkerCreatedSchema>

export const CreateStreamMarkerResponseSchema = z.object({
  data: z
    .array(StreamMarkerCreatedSchema)
    .meta({ description: 'A list that contains the single marker that you added.' }),
})

export type CreateStreamMarkerResponse = z.infer<typeof CreateStreamMarkerResponseSchema>

export const StreamMarkersSchema = z.object({
  user_id: z.string().meta({ description: 'The ID of the user that created the marker.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
  videos: z
    .array(
      z.object({
        video_id: z.string().meta({ description: 'An ID that identifies this video.' }),
        markers: z
          .array(
            z.object({
              id: z.string().meta({ description: 'An ID that identifies this marker.' }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The UTC date and time (in RFC3339 format) of when the user created the marker.',
                }),
              description: z
                .string()
                .meta({
                  description:
                    'The description that the user gave the marker to help them remember why they marked the location. Is an empty string if the user didn’t provide one.',
                }),
              position_seconds: z
                .int32()
                .meta({
                  description:
                    'The relative offset (in seconds) of the marker from the beginning of the stream.',
                }),
              url: z
                .string()
                .meta({ description: 'A URL that opens the video in Twitch Highlighter.' }),
            }),
          )
          .meta({
            description:
              'The list of markers in this video. The list in ascending order by when the marker was created.',
          }),
      }),
    )
    .meta({
      description: 'A list of videos that contain markers. The list contains a single video.',
    }),
})

export type StreamMarkers = z.infer<typeof StreamMarkersSchema>

export const GetStreamMarkersResponseSchema = z.object({
  data: z
    .array(StreamMarkersSchema)
    .meta({ description: 'The list of markers grouped by the user that created the marks.' }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetStreamMarkersResponse = z.infer<typeof GetStreamMarkersResponseSchema>

export const BroadcasterSubscriptionSchema = z.object({
  broadcaster_id: z.string().meta({ description: 'An ID that identifies the broadcaster.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  gifter_id: z
    .string()
    .meta({
      description:
        'The ID of the user that gifted the subscription to the user. Is an empty string if `is_gift` is **false**.',
    }),
  gifter_login: z
    .string()
    .meta({
      description: 'The gifter’s login name. Is an empty string if `is_gift` is **false**.',
    }),
  gifter_name: z
    .string()
    .meta({
      description: 'The gifter’s display name. Is an empty string if `is_gift` is **false**.',
    }),
  is_gift: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
    }),
  plan_name: z.string().meta({ description: 'The name of the subscription.' }),
  tier: z
    .enum(['1000', '2000', '3000'])
    .meta({
      description:
        'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
    }),
  user_id: z.string().meta({ description: 'An ID that identifies the subscribing user.' }),
  user_name: z.string().meta({ description: 'The user’s display name.' }),
  user_login: z.string().meta({ description: 'The user’s login name.' }),
})

export type BroadcasterSubscription = z.infer<typeof BroadcasterSubscriptionSchema>

export const GetBroadcasterSubscriptionsResponseSchema = z.object({
  data: z
    .array(BroadcasterSubscriptionSchema)
    .meta({
      description:
        'The list of users that subscribe to the broadcaster. The list is empty if the broadcaster has no subscribers.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next or previous page of results. Use the cursor to set the request’s _after_ or _before_ query parameter depending on whether you’re paging forwards or backwards.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
  points: z
    .int32()
    .meta({
      description:
        'The current number of subscriber points earned by this broadcaster. Points are based on the subscription tier of each user that subscribes to this broadcaster. For example, a Tier 1 subscription is worth 1 point, Tier 2 is worth 2 points, and Tier 3 is worth 6 points. The number of points determines the number of emote slots that are unlocked for the broadcaster (see [Subscriber Emote Slots](https://help.twitch.tv/s/article/subscriber-emote-guide#emoteslots)).  \n  \nIf the `user_id` query parameter is used, this field will be null.',
    }),
  total: z
    .int32()
    .meta({
      description:
        'The total number of users that subscribe to this broadcaster.  \n  \nIf the `user_id` query parameter is used, this field will be null.',
    }),
})

export type GetBroadcasterSubscriptionsResponse = z.infer<
  typeof GetBroadcasterSubscriptionsResponseSchema
>

export const UserSubscriptionSchema = z.object({
  broadcaster_id: z.string().meta({ description: 'An ID that identifies the broadcaster.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  gifter_id: z
    .string()
    .meta({
      description:
        'The ID of the user that gifted the subscription. The object includes this field only if `is_gift` is **true**.',
    })
    .exactOptional(),
  gifter_login: z
    .string()
    .meta({
      description:
        'The gifter’s login name. The object includes this field only if `is_gift` is **true**.',
    })
    .exactOptional(),
  gifter_name: z
    .string()
    .meta({
      description:
        'The gifter’s display name. The object includes this field only if `is_gift` is **true**.',
    })
    .exactOptional(),
  is_gift: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
    }),
  tier: z
    .enum(['1000', '2000', '3000'])
    .meta({
      description:
        'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
    }),
})

export type UserSubscription = z.infer<typeof UserSubscriptionSchema>

export const CheckUserSubscriptionResponseSchema = z.object({
  data: z
    .array(UserSubscriptionSchema)
    .meta({
      description:
        'A list that contains a single object with information about the user’s subscription.',
    }),
})

export type CheckUserSubscriptionResponse = z.infer<typeof CheckUserSubscriptionResponseSchema>

export const StreamTagSchema = z.object({
  tag_id: z.string().meta({ description: 'An ID that identifies this tag.' }),
  is_auto: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the tag is an automatic tag. An automatic tag is one that Twitch adds to the stream. Broadcasters may not add automatic tags to their channel. The value is **true** if the tag is an automatic tag; otherwise, **false**.',
    }),
  localization_names: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A dictionary that contains the localized names of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized name.',
    }),
  localization_descriptions: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A dictionary that contains the localized descriptions of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized description.',
    }),
})

export type StreamTag = z.infer<typeof StreamTagSchema>

export const GetAllStreamTagsResponseSchema = z
  .object({
    data: z
      .array(StreamTagSchema)
      .meta({
        description: 'The list of stream tags that the broadcaster can apply to their channel.',
      }),
    pagination: z
      .object({
        cursor: z
          .string()
          .meta({
            description:
              'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forwards through the results.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type GetAllStreamTagsResponse = z.infer<typeof GetAllStreamTagsResponseSchema>

export const GetStreamTagsResponseSchema = z
  .object({
    data: z
      .array(StreamTagSchema)
      .meta({
        description:
          'The list of stream tags. The list is empty if the broadcaster or Twitch hasn’t added tags to the broadcaster’s channel.',
      }),
  })
  .meta({ deprecated: true })

export type GetStreamTagsResponse = z.infer<typeof GetStreamTagsResponseSchema>

export const ChannelTeamSchema = z.object({
  broadcaster_id: z.string().meta({ description: 'An ID that identifies the broadcaster.' }),
  broadcaster_login: z.string().meta({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: z.string().meta({ description: 'The broadcaster’s display name.' }),
  background_image_url: z
    .string()
    .nullable()
    .meta({
      description:
        'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
    }),
  banner: z
    .string()
    .nullable()
    .meta({
      description:
        'A URL to the team’s banner. This field is **null** if the team does not have a banner set.',
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC date and time (in RFC3339 format) of when the team was created.',
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC date and time (in RFC3339 format) of the last time the team was updated.',
    }),
  info: z
    .string()
    .meta({
      description:
        'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
    }),
  thumbnail_url: z.string().meta({ description: 'A URL to a thumbnail image of the team’s logo.' }),
  team_name: z.string().meta({ description: 'The team’s name.' }),
  team_display_name: z.string().meta({ description: 'The team’s display name.' }),
  id: z.string().meta({ description: 'An ID that identifies the team.' }),
})

export type ChannelTeam = z.infer<typeof ChannelTeamSchema>

export const GetChannelTeamsResponseSchema = z.object({
  data: z
    .array(ChannelTeamSchema)
    .meta({
      description:
        'The list of teams that the broadcaster is a member of. Returns an empty array if the broadcaster is not a member of a team.',
    }),
})

export type GetChannelTeamsResponse = z.infer<typeof GetChannelTeamsResponseSchema>

export const TeamSchema = z.object({
  users: z
    .array(
      z.object({
        user_id: z.string().meta({ description: 'An ID that identifies the team member.' }),
        user_login: z.string().meta({ description: 'The team member’s login name.' }),
        user_name: z.string().meta({ description: 'The team member’s display name.' }),
      }),
    )
    .meta({ description: 'The list of team members.' }),
  background_image_url: z
    .string()
    .nullable()
    .meta({
      description:
        'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
    }),
  banner: z
    .string()
    .nullable()
    .meta({
      description:
        'A URL to the team’s banner. This field is **null** if the team does not have a banner image set.',
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC date and time (in RFC3339 format) of when the team was created.',
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC date and time (in RFC3339 format) of the last time the team was updated.',
    }),
  info: z
    .string()
    .meta({
      description:
        'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
    }),
  thumbnail_url: z.string().meta({ description: 'A URL to a thumbnail image of the team’s logo.' }),
  team_name: z.string().meta({ description: 'The team’s name.' }),
  team_display_name: z.string().meta({ description: 'The team’s display name.' }),
  id: z.string().meta({ description: 'An ID that identifies the team.' }),
})

export type Team = z.infer<typeof TeamSchema>

export const GetTeamsResponseSchema = z.object({
  data: z
    .array(TeamSchema)
    .meta({ description: 'A list that contains the single team that you requested.' }),
})

export type GetTeamsResponse = z.infer<typeof GetTeamsResponseSchema>

export const UserSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies the user.' }),
  login: z.string().meta({ description: "The user's login name." }),
  display_name: z.string().meta({ description: "The user's display name." }),
  type: z
    .enum(['admin', 'global_mod', 'staff', ''])
    .meta({
      description:
        'The type of user. Possible values are:  \n  \n* admin — Twitch administrator\n* global\\_mod\n* staff — Twitch staff\n* "" — Normal user',
    }),
  broadcaster_type: z
    .enum(['affiliate', 'partner', ''])
    .meta({
      description:
        'The type of broadcaster. Possible values are:  \n  \n* affiliate — An [affiliate broadcaster](https://help.twitch.tv/s/article/joining-the-affiliate-program)\n* partner — A [partner broadcaster](https://help.twitch.tv/s/article/partner-program-overview)\n* "" — A normal broadcaster',
    }),
  description: z.string().meta({ description: "The user's description of their channel." }),
  profile_image_url: z.string().meta({ description: "A URL to the user's profile image." }),
  offline_image_url: z.string().meta({ description: "A URL to the user's offline image." }),
  view_count: z
    .int32()
    .meta({
      description:
        'The number of times the user\'s channel has been viewed.  \n  \n**NOTE**: This field has been deprecated (see [Get Users API endpoint – "view\\_count" deprecation](https://discuss.dev.twitch.tv/t/get-users-api-endpoint-view-count-deprecation/37777)). Any data in this field is not valid and should not be used.',
      deprecated: true,
    }),
  email: z
    .string()
    .meta({
      description:
        "The user's verified email address. The object includes this field only if the user access token includes the **user:read:email** scope.  \n  \nIf the request contains more than one user, only the user associated with the access token that provided consent will include an email address — the email address for all other users will be empty.",
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "The UTC date and time that the user's account was created. The timestamp is in RFC3339 format.",
    }),
})

export type User = z.infer<typeof UserSchema>

export const GetUsersResponseSchema = z.object({
  data: z.array(UserSchema).meta({ description: 'The list of users.' }),
})

export type GetUsersResponse = z.infer<typeof GetUsersResponseSchema>

export const UpdateUserResponseSchema = z.object({
  data: z
    .array(UserSchema)
    .meta({ description: 'A list contains the single user that you updated.' }),
})

export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>

export const GetAuthorizationByUserResponseSchema = z.object({
  data: z
    .array(
      z.object({
        user_id: z.string().meta({ description: 'The user’s ID.' }),
        user_name: z.string().meta({ description: 'The user’s display name.' }),
        user_login: z.string().meta({ description: 'The user’s login name.' }),
        scopes: z
          .array(
            z.enum([
              'analytics:read:extensions',
              'analytics:read:games',
              'bits:read',
              'channel:bot',
              'channel:manage:ads',
              'channel:read:ads',
              'channel:manage:broadcast',
              'channel:read:charity',
              'channel:manage:clips',
              'channel:edit:commercial',
              'channel:read:editors',
              'channel:manage:extensions',
              'channel:read:goals',
              'channel:read:guest_star',
              'channel:manage:guest_star',
              'channel:read:hype_train',
              'channel:manage:moderators',
              'channel:read:polls',
              'channel:manage:polls',
              'channel:read:predictions',
              'channel:manage:predictions',
              'channel:manage:raids',
              'channel:read:redemptions',
              'channel:manage:redemptions',
              'channel:manage:schedule',
              'channel:read:stream_key',
              'channel:read:subscriptions',
              'channel:manage:videos',
              'channel:read:vips',
              'channel:manage:vips',
              'channel:moderate',
              'clips:edit',
              'editor:manage:clips',
              'moderation:read',
              'moderator:manage:announcements',
              'moderator:manage:automod',
              'moderator:read:automod_settings',
              'moderator:manage:automod_settings',
              'moderator:read:banned_users',
              'moderator:manage:banned_users',
              'moderator:read:blocked_terms',
              'moderator:manage:blocked_terms',
              'moderator:read:chat_messages',
              'moderator:manage:chat_messages',
              'moderator:read:chat_settings',
              'moderator:manage:chat_settings',
              'moderator:read:chatters',
              'moderator:read:followers',
              'moderator:read:guest_star',
              'moderator:manage:guest_star',
              'moderator:read:moderators',
              'moderator:read:shield_mode',
              'moderator:manage:shield_mode',
              'moderator:read:shoutouts',
              'moderator:manage:shoutouts',
              'moderator:read:suspicious_users',
              'moderator:manage:suspicious_users',
              'moderator:read:unban_requests',
              'moderator:manage:unban_requests',
              'moderator:read:vips',
              'moderator:read:warnings',
              'moderator:manage:warnings',
              'user:bot',
              'user:edit',
              'user:edit:broadcast',
              'user:read:blocked_users',
              'user:manage:blocked_users',
              'user:read:broadcast',
              'user:read:chat',
              'user:manage:chat_color',
              'user:read:email',
              'user:read:emotes',
              'user:read:follows',
              'user:read:moderated_channels',
              'user:read:subscriptions',
              'user:read:whispers',
              'user:manage:whispers',
              'user:write:chat',
              'chat:edit',
              'chat:read',
              'whispers:read',
            ]),
          )
          .meta({
            description: 'An array of all the scopes the user has granted to the client ID.',
          }),
        has_authorized: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether or not the specified user has authorized this application.',
          }),
      }),
    )
    .meta({ description: 'List of users and their authorized scopes.' }),
})

export type GetAuthorizationByUserResponse = z.infer<typeof GetAuthorizationByUserResponseSchema>

export const UserBlockListSchema = z.object({
  user_id: z.string().meta({ description: 'An ID that identifies the blocked user.' }),
  user_login: z.string().meta({ description: 'The blocked user’s login name.' }),
  display_name: z.string().meta({ description: 'The blocked user’s display name.' }),
})

export type UserBlockList = z.infer<typeof UserBlockListSchema>

export const GetUserBlockListResponseSchema = z.object({
  data: z
    .array(UserBlockListSchema)
    .meta({
      description:
        'The list of blocked users. The list is in descending order by when the user was blocked.',
    }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetUserBlockListResponse = z.infer<typeof GetUserBlockListResponseSchema>

export const UserExtensionSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies the extension.' }),
  version: z.string().meta({ description: "The extension's version." }),
  name: z.string().meta({ description: "The extension's name." }),
  can_activate: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines whether the extension is configured and can be activated. Is **true** if the extension is configured and can be activated.',
    }),
  type: z
    .array(z.enum(['component', 'mobile', 'overlay', 'panel']))
    .meta({
      description:
        'The extension types that you can activate for this extension. Possible values are:  \n  \n* component\n* mobile\n* overlay\n* panel',
    }),
})

export type UserExtension = z.infer<typeof UserExtensionSchema>

export const GetUserExtensionsResponseSchema = z.object({
  data: z
    .array(UserExtensionSchema)
    .meta({ description: 'The list of extensions that the user has installed.' }),
})

export type GetUserExtensionsResponse = z.infer<typeof GetUserExtensionsResponseSchema>

export const UserExtensionPanelSchema = z.object({
  active: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
    }),
  id: z.string().meta({ description: 'An ID that identifies the extension.' }).exactOptional(),
  version: z.string().meta({ description: 'The extension’s version.' }).exactOptional(),
  name: z.string().meta({ description: 'The extension’s name.' }).exactOptional(),
})

export type UserExtensionPanel = z.infer<typeof UserExtensionPanelSchema>

export const UserExtensionPanelUpdateSchema = z.object({
  active: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
    }),
  id: z.string().meta({ description: 'An ID that identifies the extension.' }).exactOptional(),
  version: z.string().meta({ description: 'The extension’s version.' }).exactOptional(),
})

export type UserExtensionPanelUpdate = z.infer<typeof UserExtensionPanelUpdateSchema>

export const UserExtensionOverlaySchema = z.object({
  active: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
    }),
  id: z.string().meta({ description: 'An ID that identifies the extension.' }).exactOptional(),
  version: z.string().meta({ description: 'The extension’s version.' }).exactOptional(),
  name: z.string().meta({ description: 'The extension’s name.' }).exactOptional(),
})

export type UserExtensionOverlay = z.infer<typeof UserExtensionOverlaySchema>

export const UserExtensionOverlayUpdateSchema = z.object({
  active: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
    }),
  id: z.string().meta({ description: 'An ID that identifies the extension.' }).exactOptional(),
  version: z.string().meta({ description: 'The extension’s version.' }).exactOptional(),
})

export type UserExtensionOverlayUpdate = z.infer<typeof UserExtensionOverlayUpdateSchema>

export const UserExtensionComponentSchema = z.object({
  active: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
    }),
  id: z.string().meta({ description: 'An ID that identifies the extension.' }).exactOptional(),
  version: z.string().meta({ description: 'The extension’s version.' }).exactOptional(),
  name: z.string().meta({ description: 'The extension’s name.' }).exactOptional(),
  x: z
    .int32()
    .meta({ description: 'The x-coordinate where the extension is placed.' })
    .exactOptional(),
  y: z
    .int32()
    .meta({ description: 'The y-coordinate where the extension is placed.' })
    .exactOptional(),
})

export type UserExtensionComponent = z.infer<typeof UserExtensionComponentSchema>

export const UserExtensionComponentUpdateSchema = z.object({
  active: z
    .boolean()
    .meta({
      description:
        'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
    }),
  id: z.string().meta({ description: 'An ID that identifies the extension.' }).exactOptional(),
  version: z.string().meta({ description: 'The extension’s version.' }).exactOptional(),
  x: z
    .int32()
    .meta({ description: 'The x-coordinate where the extension is placed.' })
    .exactOptional(),
  y: z
    .int32()
    .meta({ description: 'The y-coordinate where the extension is placed.' })
    .exactOptional(),
})

export type UserExtensionComponentUpdate = z.infer<typeof UserExtensionComponentUpdateSchema>

export const GetUserActiveExtensionsResponseSchema = z.object({
  data: z
    .object({
      panel: z
        .record(z.string(), UserExtensionPanelSchema)
        .meta({
          description:
            'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
        })
        .exactOptional(),
      overlay: z
        .record(z.string(), UserExtensionOverlaySchema)
        .meta({
          description:
            'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
        })
        .exactOptional(),
      component: z
        .record(z.string(), UserExtensionComponentSchema)
        .meta({
          description:
            'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
        })
        .exactOptional(),
    })
    .meta({ description: 'The active extensions that the broadcaster has installed.' })
    .exactOptional(),
})

export type GetUserActiveExtensionsResponse = z.infer<typeof GetUserActiveExtensionsResponseSchema>

export const UpdateUserExtensionsBodySchema = z.object({
  data: z
    .object({
      panel: z.record(z.string(), UserExtensionPanelUpdateSchema).exactOptional(),
      overlay: z.record(z.string(), UserExtensionOverlayUpdateSchema).exactOptional(),
      component: z.record(z.string(), UserExtensionComponentUpdateSchema).exactOptional(),
    })
    .meta({
      description:
        'The extensions to update. The `data` field is a dictionary of extension types. The dictionary’s possible keys are: panel, overlay, or component. The key’s value is a dictionary of extensions.  \n  \nFor the extension’s dictionary, the key is a sequential number beginning with 1\\. For panel and overlay extensions, the key’s value is an object that contains the following fields: `active` (true/false), `id` (the extension’s ID), and `version` (the extension’s version).  \n  \nFor component extensions, the key’s value includes the above fields plus the `x` and `y` fields, which identify the coordinate where the extension is placed.',
    }),
})

export type UpdateUserExtensionsBody = z.infer<typeof UpdateUserExtensionsBodySchema>

export const UpdateUserExtensionsResponseSchema = z.object({
  data: z
    .object({
      panel: z
        .record(z.string(), UserExtensionPanelSchema)
        .meta({
          description:
            'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
        }),
      overlay: z
        .record(z.string(), UserExtensionOverlaySchema)
        .meta({
          description:
            'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
        }),
      component: z
        .record(z.string(), UserExtensionComponentSchema)
        .meta({
          description:
            'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
        }),
    })
    .meta({ description: 'The extensions that the broadcaster updated.' }),
})

export type UpdateUserExtensionsResponse = z.infer<typeof UpdateUserExtensionsResponseSchema>

export const VideoSchema = z.object({
  id: z.string().meta({ description: 'An ID that identifies the video.' }),
  stream_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The ID of the stream that the video originated from if the video\'s type is "archive;" otherwise, **null**.',
    }),
  user_id: z.string().meta({ description: 'The ID of the broadcaster that owns the video.' }),
  user_login: z.string().meta({ description: "The broadcaster's login name." }),
  user_name: z.string().meta({ description: "The broadcaster's display name." }),
  title: z.string().meta({ description: "The video's title." }),
  description: z.string().meta({ description: "The video's description." }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time, in UTC, of when the video was created. The timestamp is in RFC3339 format.',
    }),
  published_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time, in UTC, of when the video was published. The timestamp is in RFC3339 format.',
    }),
  url: z.string().meta({ description: "The video's URL." }),
  thumbnail_url: z
    .string()
    .meta({
      description:
        'A URL to a thumbnail image of the video. Before using the URL, you must replace the `%{width}` and `%{height}` placeholders with the width and height of the thumbnail you want returned. Due to current limitations, `${width}` must be 320 and `${height}` must be 180.',
    }),
  viewable: z
    .string()
    .meta({ description: "The video's viewable state. Always set to **public**." }),
  view_count: z
    .int32()
    .meta({ description: 'The number of times that users have watched the video.' }),
  language: z
    .string()
    .meta({
      description:
        'The ISO 639-1 two-letter language code that the video was broadcast in. For example, the language code is DE if the video was broadcast in German. For a list of supported languages, see [Supported Stream Language](https://help.twitch.tv/s/article/languages-on-twitch#streamlang). The language value is "other" if the video was broadcast in a language not in the list of supported languages.',
    }),
  type: z
    .enum(['archive', 'highlight', 'upload'])
    .meta({
      description:
        "The video's type. Possible values are:  \n  \n* archive — An on-demand video (VOD) of one of the broadcaster's past streams.\n* highlight — A highlight reel of one of the broadcaster's past streams. See [Creating Highlights](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n* upload — A video that the broadcaster uploaded to their video library. See Upload under [Video Producer](https://help.twitch.tv/s/article/video-on-demand?language=en%5FUS#videoproducer).",
    }),
  duration: z
    .string()
    .meta({
      description:
        "The video's length in ISO 8601 duration format. For example, 3m21s represents 3 minutes, 21 seconds.",
    }),
  muted_segments: z
    .array(
      z.object({
        duration: z.int32().meta({ description: 'The duration of the muted segment, in seconds.' }),
        offset: z
          .int32()
          .meta({
            description:
              'The offset, in seconds, from the beginning of the video to where the muted segment begins.',
          }),
      }),
    )
    .nullable()
    .meta({
      description: 'The segments that Twitch Audio Recognition muted; otherwise, **null**.',
    }),
})

export type Video = z.infer<typeof VideoSchema>

export const GetVideosResponseSchema = z.object({
  data: z
    .array(VideoSchema)
    .meta({ description: 'The list of published videos that match the filter criteria.' }),
  pagination: z
    .object({
      cursor: z
        .string()
        .meta({
          description:
            "The cursor used to get the next page of results. Use the cursor to set the request's _after_ or _before_ query parameter depending on whether you're paging forwards or backwards through the results.",
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    })
    .exactOptional(),
})

export type GetVideosResponse = z.infer<typeof GetVideosResponseSchema>

export const DeleteVideosResponseSchema = z.object({
  data: z
    .array(z.string())
    .meta({ description: 'The list of IDs of the videos that were deleted.' }),
})

export type DeleteVideosResponse = z.infer<typeof DeleteVideosResponseSchema>

export const SendWhisperBodySchema = z.object({
  message: z
    .string()
    .meta({
      description:
        "The whisper message to send. The message must not be empty.  \n  \nThe maximum message lengths are:  \n  \n* 500 characters if the user you're sending the message to hasn't whispered you before.\n* 10,000 characters if the user you're sending the message to has whispered you before.\n  \nMessages that exceed the maximum length are truncated.",
    }),
})

export type SendWhisperBody = z.infer<typeof SendWhisperBodySchema>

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

export const postChannelsCommercialHandler = defineHandler({
  json: StartCommercialBodySchema,
  response: StartCommercialResponseSchema,
})

export const getChannelsAdsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetAdScheduleResponseSchema,
})

export const postChannelsAdsScheduleSnoozeHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: SnoozeNextAdResponseSchema,
})

export const getChannelsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: GetChannelInformationResponseSchema,
})

export const patchChannelsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  json: ModifyChannelInformationBodySchema,
})

export const getChannelsEditorsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetChannelEditorsResponseSchema,
})

export const getChannelsFollowedHandler = defineHandler({
  query: z.object({
    user_id: z.string(),
    broadcaster_id: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetFollowedChannelsResponseSchema,
})

export const getChannelsFollowersHandler = defineHandler({
  query: z.object({
    user_id: z.string().exactOptional(),
    broadcaster_id: z.string(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetChannelFollowersResponseSchema,
})

export const getChannelsVipsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    broadcaster_id: z.string(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetVIPsResponseSchema,
})

export const postChannelsVipsHandler = defineHandler({
  query: z.object({ user_id: z.string(), broadcaster_id: z.string() }),
})

export const deleteChannelsVipsHandler = defineHandler({
  query: z.object({ user_id: z.string(), broadcaster_id: z.string() }),
})

export const getAnalyticsExtensionsHandler = defineHandler({
  query: z.object({
    extension_id: z.string().exactOptional(),
    type: z.literal('overview_v2').exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    ended_at: z.iso.datetime({ offset: true }).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetExtensionAnalyticsResponseSchema,
})

export const getAnalyticsGamesHandler = defineHandler({
  query: z.object({
    game_id: z.string().exactOptional(),
    type: z.literal('overview_v2').exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    ended_at: z.iso.datetime({ offset: true }).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetGameAnalyticsResponseSchema,
})

export const getBitsLeaderboardHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    period: z.enum(['day', 'week', 'month', 'year', 'all']).exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    user_id: z.string().exactOptional(),
  }),
  response: GetBitsLeaderboardResponseSchema,
})

export const getBitsCheermotesHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string().exactOptional() }),
  response: GetCheermotesResponseSchema,
})

export const getBitsCustomPowerUpsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GetCustomPowerUpResponseSchema,
})

export const getBitsExtensionsHandler = defineHandler({
  query: z.object({ should_include_all: z.stringbool().exactOptional() }),
  response: GetExtensionBitsProductsResponseSchema,
})

export const putBitsExtensionsHandler = defineHandler({
  json: UpdateExtensionBitsProductBodySchema,
  response: UpdateExtensionBitsProductResponseSchema,
})

export const getExtensionsTransactionsHandler = defineHandler({
  query: z.object({
    extension_id: z.string(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetExtensionTransactionsResponseSchema,
})

export const getExtensionsConfigurationsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string().exactOptional(),
    extension_id: z.string(),
    segment: z.enum(['broadcaster', 'developer', 'global']),
  }),
  response: GetExtensionConfigurationSegmentResponseSchema,
})

export const putExtensionsConfigurationsHandler = defineHandler({
  json: SetExtensionConfigurationSegmentBodySchema,
})

export const putExtensionsRequiredConfigurationHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  json: SetExtensionRequiredConfigurationBodySchema,
})

export const postExtensionsPubsubHandler = defineHandler({
  json: SendExtensionPubSubMessageBodySchema,
})

export const getExtensionsLiveHandler = defineHandler({
  query: z.object({
    extension_id: z.string(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetExtensionLiveChannelsResponseSchema,
})

export const getExtensionsJwtSecretsHandler = defineHandler({
  response: GetExtensionSecretsResponseSchema,
})

export const postExtensionsJwtSecretsHandler = defineHandler({
  query: z.object({
    extension_id: z.string(),
    delay: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: CreateExtensionSecretResponseSchema,
})

export const postExtensionsChatHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  json: SendExtensionChatMessageBodySchema,
})

export const getExtensionsHandler = defineHandler({
  query: z.object({ extension_id: z.string(), extension_version: z.string().exactOptional() }),
  response: GetExtensionsResponseSchema,
})

export const getExtensionsReleasedHandler = defineHandler({
  query: z.object({ extension_id: z.string(), extension_version: z.string().exactOptional() }),
  response: GetReleasedExtensionsResponseSchema,
})

export const getChannelPointsCustomRewardsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    only_manageable_rewards: z.stringbool().exactOptional(),
  }),
  response: GetCustomRewardResponseSchema,
})

export const postChannelPointsCustomRewardsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  json: CreateCustomRewardsBodySchema,
  response: CreateCustomRewardsResponseSchema,
})

export const deleteChannelPointsCustomRewardsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), id: z.string() }),
})

export const patchChannelPointsCustomRewardsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), id: z.string() }),
  json: UpdateCustomRewardBodySchema,
  response: UpdateCustomRewardResponseSchema,
})

export const getChannelPointsCustomRewardsRedemptionsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    reward_id: z.string(),
    status: z.enum(['CANCELED', 'FULFILLED', 'UNFULFILLED']).exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z.enum(['OLDEST', 'NEWEST']).exactOptional(),
    after: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: GetCustomRewardRedemptionResponseSchema,
})

export const patchChannelPointsCustomRewardsRedemptionsHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    broadcaster_id: z.string(),
    reward_id: z.string(),
  }),
  json: UpdateRedemptionStatusBodySchema,
  response: UpdateRedemptionStatusResponseSchema,
})

export const getCharityCampaignsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetCharityCampaignResponseSchema,
})

export const getCharityDonationsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetCharityCampaignDonationsResponseSchema,
})

export const getChatChattersHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetChattersResponseSchema,
})

export const getChatEmotesHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetChannelEmotesResponseSchema,
})

export const getChatEmotesGlobalHandler = defineHandler({ response: GetGlobalEmotesResponseSchema })

export const getChatEmotesSetHandler = defineHandler({
  query: z.object({
    emote_set_id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: GetEmoteSetsResponseSchema,
})

export const getChatBadgesHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetChannelChatBadgesResponseSchema,
})

export const getChatBadgesGlobalHandler = defineHandler({
  response: GetGlobalChatBadgesResponseSchema,
})

export const getChatSettingsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string().exactOptional() }),
  response: GetChatSettingsResponseSchema,
})

export const patchChatSettingsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  json: UpdateChatSettingsBodySchema,
  response: UpdateChatSettingsResponseSchema,
})

export const getChatEmotesUserHandler = defineHandler({
  query: z.object({
    user_id: z.string(),
    after: z.string().exactOptional(),
    broadcaster_id: z.string().exactOptional(),
  }),
  response: GetUserEmotesResponseSchema,
})

export const postChatAnnouncementsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  json: SendChatAnnouncementBodySchema,
})

export const postChatShoutoutsHandler = defineHandler({
  query: z.object({
    from_broadcaster_id: z.string(),
    to_broadcaster_id: z.string(),
    moderator_id: z.string(),
  }),
})

export const postChatMessagesHandler = defineHandler({
  json: SendChatMessageBodySchema,
  response: SendChatMessageResponseSchema,
})

export const getChatPinsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  response: GetPinnedChatMessageResponseSchema,
})

export const putChatPinsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    message_id: z.string(),
    duration_seconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})

export const deleteChatPinsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string(), message_id: z.string() }),
})

export const patchChatPinsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    message_id: z.string(),
    duration_seconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})

export const getChatColorHandler = defineHandler({
  query: z.object({
    user_id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: GetUserChatColorResponseSchema,
})

export const putChatColorHandler = defineHandler({
  query: z.object({
    user_id: z.string(),
    color: z.enum([
      'blue',
      'blue_violet',
      'cadet_blue',
      'chocolate',
      'coral',
      'dodger_blue',
      'firebrick',
      'golden_rod',
      'green',
      'hot_pink',
      'orange_red',
      'red',
      'sea_green',
      'spring_green',
      'yellow_green',
    ]),
  }),
})

export const getSharedChatSessionHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetSharedChatSessionResponseSchema,
})

export const getClipsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string().exactOptional(),
    game_id: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    ended_at: z.iso.datetime({ offset: true }).exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    before: z.string().exactOptional(),
    after: z.string().exactOptional(),
    is_featured: z.stringbool().exactOptional(),
  }),
  response: GetClipsResponseSchema,
})

export const postClipsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    title: z.string().exactOptional(),
    duration: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
  }),
  response: CreateClipResponseSchema,
})

export const getClipsDownloadsHandler = defineHandler({
  query: z.object({
    editor_id: z.string(),
    broadcaster_id: z.string(),
    clip_id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: GetClipsDownloadResponseSchema,
})

export const postVideosClipsHandler = defineHandler({
  query: z.object({
    editor_id: z.string(),
    broadcaster_id: z.string(),
    vod_id: z.string(),
    vod_offset: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    duration: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    title: z.string(),
  }),
  response: CreateClipFromVODResponseSchema,
})

export const getVideosHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    user_id: z.string().exactOptional(),
    game_id: z.string().exactOptional(),
    language: z.string().exactOptional(),
    period: z.enum(['all', 'day', 'month', 'week']).exactOptional(),
    sort: z.enum(['time', 'trending', 'views']).exactOptional(),
    type: z.enum(['all', 'archive', 'highlight', 'upload']).exactOptional(),
    first: z.string().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: GetVideosResponseSchema,
})

export const deleteVideosHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: DeleteVideosResponseSchema,
})

export const getEventsubConduitsHandler = defineHandler({ response: GetConduitsResponseSchema })

export const postEventsubConduitsHandler = defineHandler({
  json: CreateConduitsBodySchema,
  response: CreateConduitsResponseSchema,
})

export const deleteEventsubConduitsHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const patchEventsubConduitsHandler = defineHandler({
  json: UpdateConduitsBodySchema,
  response: UpdateConduitsResponseSchema,
})

export const getEventsubConduitsShardsHandler = defineHandler({
  query: z.object({
    conduit_id: z.string(),
    status: z.string().exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetConduitShardsResponseSchema,
})

export const patchEventsubConduitsShardsHandler = defineHandler({
  json: UpdateConduitShardsBodySchema,
  response: UpdateConduitShardsResponseSchema,
})

export const getEventsubSubscriptionsHandler = defineHandler({
  query: z.object({
    status: z
      .enum([
        'enabled',
        'webhook_callback_verification_pending',
        'webhook_callback_verification_failed',
        'notification_failures_exceeded',
        'authorization_revoked',
        'moderator_removed',
        'user_removed',
        'chat_user_banned',
        'version_removed',
        'beta_maintenance',
        'websocket_disconnected',
        'websocket_failed_ping_pong',
        'websocket_received_inbound_traffic',
        'websocket_connection_unused',
        'websocket_internal_error',
        'websocket_network_timeout',
        'websocket_network_error',
        'websocket_failed_to_reconnect',
        'conduit_deleted',
      ])
      .exactOptional(),
    type: z
      .enum([
        'automod.message.hold',
        'automod.message.update',
        'automod.settings.update',
        'automod.terms.update',
        'channel.bits.use',
        'channel.update',
        'channel.follow',
        'channel.ad_break.begin',
        'channel.chat.clear',
        'channel.chat.clear_user_messages',
        'channel.chat.message',
        'channel.chat.message_delete',
        'channel.chat.notification',
        'channel.chat_settings.update',
        'channel.chat.user_message_hold',
        'channel.chat.user_message_update',
        'channel.shared_chat.begin',
        'channel.shared_chat.update',
        'channel.shared_chat.end',
        'channel.subscribe',
        'channel.subscription.end',
        'channel.subscription.gift',
        'channel.subscription.message',
        'channel.cheer',
        'channel.raid',
        'channel.ban',
        'channel.unban',
        'channel.unban_request.create',
        'channel.unban_request.resolve',
        'channel.moderate',
        'channel.moderator.add',
        'channel.moderator.remove',
        'channel.guest_star_session.begin',
        'channel.guest_star_session.end',
        'channel.guest_star_guest.update',
        'channel.guest_star_settings.update',
        'channel.channel_points_automatic_reward_redemption.add',
        'channel.channel_points_custom_reward.add',
        'channel.channel_points_custom_reward.update',
        'channel.channel_points_custom_reward.remove',
        'channel.channel_points_custom_reward_redemption.add',
        'channel.channel_points_custom_reward_redemption.update',
        'channel.custom_power_up_redemption.add',
        'channel.poll.begin',
        'channel.poll.progress',
        'channel.poll.end',
        'channel.prediction.begin',
        'channel.prediction.progress',
        'channel.prediction.lock',
        'channel.prediction.end',
        'channel.suspicious_user.message',
        'channel.suspicious_user.update',
        'channel.vip.add',
        'channel.vip.remove',
        'channel.warning.acknowledge',
        'channel.warning.send',
        'channel.charity_campaign.donate',
        'channel.charity_campaign.start',
        'channel.charity_campaign.progress',
        'channel.charity_campaign.stop',
        'conduit.shard.disabled',
        'drop.entitlement.grant',
        'extension.bits_transaction.create',
        'channel.goal.begin',
        'channel.goal.progress',
        'channel.goal.end',
        'channel.hype_train.begin',
        'channel.hype_train.progress',
        'channel.hype_train.end',
        'channel.shield_mode.begin',
        'channel.shield_mode.end',
        'channel.shoutout.create',
        'channel.shoutout.receive',
        'stream.online',
        'stream.offline',
        'user.authorization.grant',
        'user.authorization.revoke',
        'user.update',
        'user.whisper.message',
      ])
      .exactOptional(),
    user_id: z.string().exactOptional(),
    subscription_id: z.string().exactOptional(),
    conduit_id: z.string().exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetEventSubSubscriptionsResponseSchema,
})

export const postEventsubSubscriptionsHandler = defineHandler({
  json: CreateEventSubSubscriptionBodySchema,
  response: CreateEventSubSubscriptionResponseSchema,
})

export const deleteEventsubSubscriptionsHandler = defineHandler({
  query: z.object({ id: z.string() }),
})

export const getContentClassificationLabelsHandler = defineHandler({
  query: z.object({ locale: z.string().exactOptional() }),
  response: GetContentClassificationLabelsResponseSchema,
})

export const getEntitlementsDropsHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    user_id: z.string().exactOptional(),
    game_id: z.string().exactOptional(),
    fulfillment_status: z.enum(['CLAIMED', 'FULFILLED']).exactOptional(),
    after: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: GetDropsEntitlementsResponseSchema,
})

export const patchEntitlementsDropsHandler = defineHandler({
  json: UpdateDropsEntitlementsBodySchema,
  response: UpdateDropsEntitlementsResponseSchema,
})

export const getGamesTopHandler = defineHandler({
  query: z.object({
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: GetTopGamesResponseSchema,
})

export const getGamesHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    igdb_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GetGamesResponseSchema,
})

export const getGoalsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetCreatorGoalsResponseSchema,
})

export const getGuestStarChannelSettingsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  response: GetChannelGuestStarSettingsResponseSchema,
})

export const putGuestStarChannelSettingsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  json: UpdateChannelGuestStarSettingsBodySchema,
})

export const getGuestStarSessionHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  response: GetGuestStarSessionResponseSchema,
})

export const postGuestStarSessionHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: CreateGuestStarSessionResponseSchema,
})

export const deleteGuestStarSessionHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), session_id: z.string() }),
  response: EndGuestStarSessionResponseSchema,
})

export const getGuestStarInvitesHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string(), session_id: z.string() }),
  response: GetGuestStarInvitesResponseSchema,
})

export const postGuestStarInvitesHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    session_id: z.string(),
    guest_id: z.string(),
  }),
})

export const deleteGuestStarInvitesHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    session_id: z.string(),
    guest_id: z.string(),
  }),
})

export const postGuestStarSlotHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    session_id: z.string(),
    guest_id: z.string(),
    slot_id: z.string(),
  }),
})

export const deleteGuestStarSlotHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    session_id: z.string(),
    guest_id: z.string(),
    slot_id: z.string(),
    should_reinvite_guest: z.string().exactOptional(),
  }),
})

export const patchGuestStarSlotHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    session_id: z.string(),
    source_slot_id: z.string(),
    destination_slot_id: z.string().exactOptional(),
  }),
})

export const patchGuestStarSlotSettingsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    session_id: z.string(),
    slot_id: z.string(),
    is_audio_enabled: z.stringbool().exactOptional(),
    is_video_enabled: z.stringbool().exactOptional(),
    is_live: z.stringbool().exactOptional(),
    volume: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
})

export const getHypetrainStatusHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetHypeTrainStatusResponseSchema,
})

export const postModerationEnforcementsStatusHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  json: CheckAutoModStatusBodySchema,
  response: CheckAutoModStatusResponseSchema,
})

export const postModerationAutomodMessageHandler = defineHandler({
  json: ManageHeldAutoModMessagesBodySchema,
})

export const getModerationAutomodSettingsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  response: GetAutoModSettingsResponseSchema,
})

export const putModerationAutomodSettingsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  json: UpdateAutoModSettingsBodySchema,
  response: UpdateAutoModSettingsResponseSchema,
})

export const getModerationBannedHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: GetBannedUsersResponseSchema,
})

export const postModerationBansHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  json: BanUserBodySchema,
  response: BanUserResponseSchema,
})

export const deleteModerationBansHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string(), user_id: z.string() }),
})

export const getModerationUnbanRequestsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    status: z.string(),
    user_id: z.string().exactOptional(),
    after: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: GetUnbanRequestsResponseSchema,
})

export const patchModerationUnbanRequestsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    unban_request_id: z.string(),
    status: z.string(),
    resolution_text: z.string().exactOptional(),
  }),
  response: ResolveUnbanRequestsResponseSchema,
})

export const getModerationBlockedTermsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetBlockedTermsResponseSchema,
})

export const postModerationBlockedTermsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  json: AddBlockedTermBodySchema,
  response: AddBlockedTermResponseSchema,
})

export const deleteModerationBlockedTermsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string(), id: z.string() }),
})

export const deleteModerationChatHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    moderator_id: z.string(),
    message_id: z.string().exactOptional(),
  }),
})

export const getModerationChannelsHandler = defineHandler({
  query: z.object({
    user_id: z.string(),
    after: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: GetModeratedChannelsResponseSchema,
})

export const getModerationModeratorsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    first: z.string().exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetModeratorsResponseSchema,
})

export const postModerationModeratorsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), user_id: z.string() }),
})

export const deleteModerationModeratorsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), user_id: z.string() }),
})

export const getModerationShieldModeHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  response: GetShieldModeStatusResponseSchema,
})

export const putModerationShieldModeHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  json: UpdateShieldModeStatusBodySchema,
  response: UpdateShieldModeStatusResponseSchema,
})

export const postModerationWarningsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  json: WarnChatUserBodySchema,
  response: WarnChatUserResponseSchema,
})

export const postModerationSuspiciousUsersHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string() }),
  json: AddSuspiciousStatusToChatUserBodySchema,
  response: AddSuspiciousStatusToChatUserResponseSchema,
})

export const deleteModerationSuspiciousUsersHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), moderator_id: z.string(), user_id: z.string() }),
  response: RemoveSuspiciousStatusFromChatUserResponseSchema,
})

export const getPollsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    first: z.string().exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetPollsResponseSchema,
})

export const postPollsHandler = defineHandler({
  json: CreatePollBodySchema,
  response: CreatePollResponseSchema,
})

export const patchPollsHandler = defineHandler({
  json: EndPollBodySchema,
  response: EndPollResponseSchema,
})

export const getPredictionsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    first: z.string().exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetPredictionsResponseSchema,
})

export const postPredictionsHandler = defineHandler({
  json: CreatePredictionBodySchema,
  response: CreatePredictionResponseSchema,
})

export const patchPredictionsHandler = defineHandler({
  json: EndPredictionBodySchema,
  response: EndPredictionResponseSchema,
})

export const postRaidsHandler = defineHandler({
  query: z.object({
    from_broadcaster_id: z.string().exactOptional(),
    to_broadcaster_id: z.string().exactOptional(),
  }),
  response: StartARaidResponseSchema,
})

export const deleteRaidsHandler = defineHandler({ query: z.object({ broadcaster_id: z.string() }) })

export const getScheduleHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    utc_offset: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetChannelStreamScheduleResponseSchema,
})

export const getScheduleIcalendarHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
})

export const patchScheduleSettingsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    is_vacation_enabled: z.stringbool().exactOptional(),
    vacation_start_time: z.iso.datetime({ offset: true }).exactOptional(),
    vacation_end_time: z.iso.datetime({ offset: true }).exactOptional(),
    timezone: z.string().exactOptional(),
  }),
})

export const postScheduleSegmentHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  json: CreateChannelStreamScheduleSegmentBodySchema,
  response: CreateChannelStreamScheduleSegmentResponseSchema,
})

export const deleteScheduleSegmentHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), id: z.string() }),
})

export const patchScheduleSegmentHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), id: z.string() }),
  json: UpdateChannelStreamScheduleSegmentBodySchema,
  response: UpdateChannelStreamScheduleSegmentResponseSchema,
})

export const getSearchCategoriesHandler = defineHandler({
  query: z.object({
    query: z.string(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: SearchCategoriesResponseSchema,
})

export const getSearchChannelsHandler = defineHandler({
  query: z.object({
    query: z.string(),
    live_only: z.stringbool().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: SearchChannelsResponseSchema,
})

export const getStreamsKeyHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetStreamKeyResponseSchema,
})

export const getStreamsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    user_login: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    game_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    type: z.enum(['all', 'live']).exactOptional(),
    language: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    before: z.string().exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetStreamsResponseSchema,
})

export const getStreamsFollowedHandler = defineHandler({
  query: z.object({
    user_id: z.string(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetFollowedStreamsResponseSchema,
})

export const getStreamsMarkersHandler = defineHandler({
  query: z.object({
    user_id: z.string().exactOptional(),
    video_id: z.string().exactOptional(),
    first: z.string().exactOptional(),
    before: z.string().exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetStreamMarkersResponseSchema,
})

export const postStreamsMarkersHandler = defineHandler({
  json: CreateStreamMarkerBodySchema,
  response: CreateStreamMarkerResponseSchema,
})

export const getStreamsTagsHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetStreamTagsResponseSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    first: z.string().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  response: GetBroadcasterSubscriptionsResponseSchema,
})

export const getSubscriptionsUserHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string(), user_id: z.string() }),
  response: CheckUserSubscriptionResponseSchema,
})

export const getTagsStreamsHandler = defineHandler({
  query: z.object({
    tag_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetAllStreamTagsResponseSchema,
})

export const getTeamsChannelHandler = defineHandler({
  query: z.object({ broadcaster_id: z.string() }),
  response: GetChannelTeamsResponseSchema,
})

export const getTeamsHandler = defineHandler({
  query: z.object({ name: z.string().exactOptional(), id: z.string().exactOptional() }),
  response: GetTeamsResponseSchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    login: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GetUsersResponseSchema,
})

export const putUsersHandler = defineHandler({
  query: z.object({ description: z.string().exactOptional() }),
  response: UpdateUserResponseSchema,
})

export const getUsersBlocksHandler = defineHandler({
  query: z.object({
    broadcaster_id: z.string(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
  }),
  response: GetUserBlockListResponseSchema,
})

export const putUsersBlocksHandler = defineHandler({
  query: z.object({
    target_user_id: z.string(),
    source_context: z.enum(['chat', 'whisper']).exactOptional(),
    reason: z.enum(['harassment', 'spam', 'other']).exactOptional(),
  }),
})

export const deleteUsersBlocksHandler = defineHandler({
  query: z.object({ target_user_id: z.string() }),
})

export const getUsersExtensionsListHandler = defineHandler({
  response: GetUserExtensionsResponseSchema,
})

export const getUsersExtensionsHandler = defineHandler({
  query: z.object({ user_id: z.string().exactOptional() }),
  response: GetUserActiveExtensionsResponseSchema,
})

export const putUsersExtensionsHandler = defineHandler({
  json: UpdateUserExtensionsBodySchema,
  response: UpdateUserExtensionsResponseSchema,
})

export const getAuthorizationUsersHandler = defineHandler({
  query: z.object({
    user_id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: GetAuthorizationByUserResponseSchema,
})

export const postWhispersHandler = defineHandler({
  query: z.object({ from_user_id: z.string(), to_user_id: z.string() }),
  json: SendWhisperBodySchema,
})
