import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StartCommercialBodySchema = type({
  broadcaster_id: type('string').describe(
    'The ID of the partner or affiliate broadcaster that wants to run the commercial. This ID must match the user ID found in the OAuth token.',
  ),
  length: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of the commercial to run, in seconds. Twitch tries to serve a commercial that’s the requested length, but it may be shorter or longer. The maximum length you should request is 180 seconds.',
  ),
})

export type StartCommercialBody = typeof StartCommercialBodySchema.infer

export const StartCommercialResponseSchema = type({
  data: type(
    type({
      length: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The length of the commercial you requested. If you request a commercial that’s longer than 180 seconds, the API uses 180 seconds.',
      ),
      message: type('string').describe(
        'A message that indicates whether Twitch was able to serve an ad.',
      ),
      retry_after: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The number of seconds you must wait before running another commercial.',
      ),
    }),
  )
    .array()
    .describe(
      'An array that contains a single object with the status of your start commercial request.',
    ),
})

export type StartCommercialResponse = typeof StartCommercialResponseSchema.infer

export const GetAdScheduleResponseSchema = type({
  data: type(
    type({
      snooze_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The number of snoozes available for the broadcaster.',
      ),
      snooze_refresh_at: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
        ),
      next_ad_at: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
        ),
      duration: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The length in seconds of the scheduled upcoming ad break.',
      ),
      last_ad_at: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The UTC timestamp of the broadcaster’s last ad-break, in RFC3339 format. Empty if the channel has not run an ad or is not live.',
        ),
      preroll_free_time: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The amount of pre-roll free time remaining for the channel in seconds. Returns 0 if they are currently not pre-roll free.',
      ),
    }),
  )
    .array()
    .describe('A list that contains information related to the channel’s ad schedule.'),
})

export type GetAdScheduleResponse = typeof GetAdScheduleResponseSchema.infer

export const SnoozeNextAdResponseSchema = type({
  data: type(
    type({
      snooze_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The number of snoozes available for the broadcaster.',
      ),
      snooze_refresh_at: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
        ),
      next_ad_at: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
        ),
    }),
  )
    .array()
    .describe(
      'A list that contains information about the channel’s snoozes and next upcoming ad after successfully snoozing.',
    ),
})

export type SnoozeNextAdResponse = typeof SnoozeNextAdResponseSchema.infer

export const ExtensionAnalyticsSchema = type({
  extension_id: type('string').describe(
    'An ID that identifies the extension that the report was generated for.',
  ),
  URL: type('string').describe(
    'The URL that you use to download the report. The URL is valid for 5 minutes.',
  ),
  type: type('string').describe('The type of report.'),
  date_range: type({
    started_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The reporting window’s start date.'),
    ended_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The reporting window’s end date.'),
  }).describe('The reporting window’s start and end dates, in RFC3339 format.'),
})

export type ExtensionAnalytics = typeof ExtensionAnalyticsSchema.infer

export const GetExtensionAnalyticsResponseSchema = type({
  data: type(ExtensionAnalyticsSchema)
    .array()
    .describe(
      'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the extension was used. The array is empty if there are no reports.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetExtensionAnalyticsResponse = typeof GetExtensionAnalyticsResponseSchema.infer

export const GameAnalyticsSchema = type({
  game_id: type('string').describe(
    'An ID that identifies the game that the report was generated for.',
  ),
  URL: type('string').describe(
    'The URL that you use to download the report. The URL is valid for 5 minutes.',
  ),
  type: type('string').describe('The type of report.'),
  date_range: type({
    started_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The reporting window’s start date.'),
    ended_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The reporting window’s end date.'),
  }).describe('The reporting window’s start and end dates, in RFC3339 format.'),
})

export type GameAnalytics = typeof GameAnalyticsSchema.infer

export const GetGameAnalyticsResponseSchema = type({
  data: type(GameAnalyticsSchema)
    .array()
    .describe(
      'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the game was used. A report is available only if the game was broadcast for at least 5 hours over the reporting period. The array is empty if there are no reports.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetGameAnalyticsResponse = typeof GetGameAnalyticsResponseSchema.infer

export const BitsLeaderboardSchema = type({
  user_id: type('string').describe('An ID that identifies a user on the leaderboard.'),
  user_login: type('string').describe('The user’s login name.'),
  user_name: type('string').describe('The user’s display name.'),
  rank: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The user’s position on the leaderboard.',
  ),
  score: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of Bits the user has cheered.',
  ),
})

export type BitsLeaderboard = typeof BitsLeaderboardSchema.infer

export const GetBitsLeaderboardResponseSchema = type({
  data: type(BitsLeaderboardSchema)
    .array()
    .describe(
      'A list of leaderboard leaders. The leaders are returned in rank order by how much they’ve cheered. The array is empty if nobody has cheered bits.',
    ),
  date_range: type({
    started_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The reporting window’s start date.'),
    ended_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The reporting window’s end date.'),
  }).describe(
    'The reporting window’s start and end dates, in RFC3339 format. The dates are calculated by using the _started\\_at_ and _period_ query parameters. If you don’t specify the _started\\_at_ query parameter, the fields contain empty strings.',
  ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of ranked users in `data`. This is the value in the _count_ query parameter or the total number of entries on the leaderboard, whichever is less.',
  ),
})

export type GetBitsLeaderboardResponse = typeof GetBitsLeaderboardResponseSchema.infer

export const CheermoteImageFormatSchema = type({
  '1?': 'string',
  '2?': 'string',
  '3?': 'string',
  '4?': 'string',
  '1.5?': 'string',
})

export type CheermoteImageFormat = typeof CheermoteImageFormatSchema.infer

export const CheermoteImageThemeSchema = type({
  'animated?': CheermoteImageFormatSchema,
  'static?': CheermoteImageFormatSchema,
})

export type CheermoteImageTheme = typeof CheermoteImageThemeSchema.infer

export const CheermoteImagesSchema = type({
  'light?': CheermoteImageThemeSchema,
  'dark?': CheermoteImageThemeSchema,
})

export type CheermoteImages = typeof CheermoteImagesSchema.infer

export const CheermoteSchema = type({
  prefix: type('string').describe(
    'The name portion of the Cheermote string that you use in chat to cheer Bits. The full Cheermote string is the concatenation of {prefix} + {number of Bits}. For example, if the prefix is “Cheer” and you want to cheer 100 Bits, the full Cheermote string is Cheer100\\. When the Cheermote string is entered in chat, Twitch converts it to the image associated with the Bits tier that was cheered.',
  ),
  tiers: type(
    type({
      min_bits: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The minimum number of Bits that you must cheer at this tier level. The maximum number of Bits that you can cheer at this level is determined by the required minimum Bits of the next tier level minus 1\\. For example, if `min_bits` is 1 and `min_bits` for the next tier is 100, the Bits range for this tier level is 1 through 99\\. The minimum Bits value of the last tier is the maximum number of Bits you can cheer using this Cheermote. For example, 10000.',
      ),
      id: type("'1' | '100' | '500' | '1000' | '5000' | '10000' | '100000'").describe(
        'The tier level. Possible tiers are:  \n  \n* 1\n* 100\n* 500\n* 1000\n* 5000\n* 10000\n* 100000',
      ),
      color: type('string').describe(
        'The hex code of the color associated with this tier level (for example, #979797).',
      ),
      images: CheermoteImagesSchema,
      can_cheer: type('boolean').describe(
        'A Boolean value that determines whether users can cheer at this tier level.',
      ),
      show_in_bits_card: type('boolean').describe(
        'A Boolean value that determines whether this tier level is shown in the Bits card. Is **true** if this tier level is shown in the Bits card.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of tier levels that the Cheermote supports. Each tier identifies the range of Bits that you can cheer at that tier level and an image that graphically identifies the tier level.',
    ),
  type: type(
    "'global_first_party' | 'global_third_party' | 'channel_custom' | 'display_only' | 'sponsored'",
  ).describe(
    "The type of Cheermote. Possible values are:  \n  \n* global\\_first\\_party — A Twitch-defined Cheermote that is shown in the Bits card.\n* global\\_third\\_party — A Twitch-defined Cheermote that is not shown in the Bits card.\n* channel\\_custom — A broadcaster-defined Cheermote.\n* display\\_only — Do not use; for internal use only.\n* sponsored — A sponsor-defined Cheermote. When used, the sponsor adds additional Bits to the amount that the user cheered. For example, if the user cheered Terminator100, the broadcaster might receive 110 Bits, which includes the sponsor's 10 Bits contribution.",
  ),
  order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order that the Cheermotes are shown in the Bits card. The numbers may not be consecutive. For example, the numbers may jump from 1 to 7 to 13\\. The order numbers are unique within a Cheermote type (for example, global\\_first\\_party) but may not be unique amongst all Cheermotes in the response.',
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time, in RFC3339 format, when this Cheermote was last updated.'),
  is_charitable: type('boolean').describe(
    'A Boolean value that indicates whether this Cheermote provides a charitable contribution match during charity campaigns.',
  ),
})

export type Cheermote = typeof CheermoteSchema.infer

export const GetCheermotesResponseSchema = type({
  data: type(CheermoteSchema)
    .array()
    .describe(
      'The list of Cheermotes. The list is in ascending order by the `order` field’s value.',
    ),
})

export type GetCheermotesResponse = typeof GetCheermotesResponseSchema.infer

export const GetCustomPowerUpResponseSchema = type({
  data: type(
    type({
      broadcaster_id: type('string').describe('The ID that uniquely identifies the broadcaster.'),
      broadcaster_login: type('string').describe('The broadcaster’s login name.'),
      broadcaster_name: type('string').describe('The broadcaster’s display name.'),
      id: type('string').describe('The ID that uniquely identifies this custom Power-up.'),
      title: type('string').describe('The title of the custom Power-up.'),
      prompt: type('string').describe(
        'The prompt shown to the viewer when they redeem the custom Power-up if user input is required (see the `is_user_input_required` field).',
      ),
      bits: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The amount of Bits for the custom Power-up.',
      ),
      image: type({
        url_1x: type('string').describe('The URL to a small version of the image.'),
        url_2x: type('string').describe('The URL to a medium version of the image.'),
        url_4x: type('string').describe('The URL to a large version of the image.'),
      }).describe(
        'A set of custom images for the custom Power-up. This field is **null** if the broadcaster didn’t upload images.',
      ),
      default_image: type({
        url_1x: type('string').describe('The URL to a small version of the image.'),
        url_2x: type('string').describe('The URL to a medium version of the image.'),
        url_4x: type('string').describe('The URL to a large version of the image.'),
      }).describe('A set of default images for the custom Power-up.'),
      background_color: type('string').describe(
        'The background color to use for the custom Power-up. The color is in Hex format (for example, #00E5CB).',
      ),
      is_enabled: type('boolean').describe(
        'A Boolean value that determines whether the custom Power-up is enabled. Is **true** if enabled; otherwise, **false**. Disabled custom Power-ups aren’t shown to the user.',
      ),
      is_user_input_required: type('boolean').describe(
        'A Boolean value that determines whether the user must enter information when redeeming the custom Power-up. Is **true** if the user is prompted.',
      ),
      max_per_stream_setting: type({
        is_enabled: type('boolean').describe(
          'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per live stream. Is **true** if the custom Power-up applies a limit.',
        ),
        max_per_stream: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of redemptions allowed per live stream.'),
      }).describe(
        'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
      ),
      max_per_user_per_stream_setting: type({
        is_enabled: type('boolean').describe(
          'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the custom Power-up applies a limit.',
        ),
        max_per_user_per_stream: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of redemptions allowed per user per live stream.'),
      }).describe(
        'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
      ),
      global_cooldown_setting: type({
        is_enabled: type('boolean').describe(
          'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
        ),
        global_cooldown_seconds: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The cooldown period, in seconds.'),
      }).describe(
        'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
      ),
      is_paused: type('boolean').describe(
        'A Boolean value that determines whether the custom Power-up is currently paused. Is **true** if the custom Power-up is paused. Viewers can’t redeem paused custom Power-ups.',
      ),
      is_in_stock: type('boolean').describe(
        'A Boolean value that determines whether the custom Power-up is currently in stock. Is **true** if the custom Power-up is in stock. Viewers can’t redeem out of stock custom Power-ups.',
      ),
      redemptions_redeemed_current_stream: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe(
        'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
      ),
      cooldown_expires_at: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The timestamp of when the cooldown period expires. Is **null** if the custom Power-up isn’t in a cooldown state. See the `global_cooldown_setting` field.',
        ),
    }),
  )
    .array()
    .describe(
      'A list of custom Power-ups. The list is in ascending order by `id`. If the broadcaster hasn’t created custom Power-ups, the list is empty.',
    ),
})

export type GetCustomPowerUpResponse = typeof GetCustomPowerUpResponseSchema.infer

export const ExtensionTransactionSchema = type({
  id: type('string').describe('An ID that identifies the transaction.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of the transaction.'),
  broadcaster_id: type('string').describe(
    'The ID of the broadcaster that owns the channel where the transaction occurred.',
  ),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  user_id: type('string').describe('The ID of the user that purchased the digital product.'),
  user_login: type('string').describe('The user’s login name.'),
  user_name: type('string').describe('The user’s display name.'),
  product_type: type("'BITS_IN_EXTENSION'").describe(
    'The type of transaction. Possible values are:  \n  \n* BITS\\_IN\\_EXTENSION',
  ),
  product_data: type({
    sku: type('string').describe('An ID that identifies the digital product.'),
    domain: type('string').describe("Set to `twitch.ext.` \\+ `<the extension's ID>`."),
    cost: type({
      amount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The amount exchanged for the digital product.',
      ),
      type: type("'bits'").describe(
        'The type of currency exchanged. Possible values are:  \n  \n* bits',
      ),
    }).describe('Contains details about the digital product’s cost.'),
    inDevelopment: type('boolean').describe(
      'A Boolean value that determines whether the product is in development. Is **true** if the digital product is in development and cannot be exchanged.',
    ),
    displayName: type('string').describe('The name of the digital product.'),
    expiration: type('string').describe(
      'This field is always empty since you may purchase only unexpired products.',
    ),
    broadcast: type('boolean').describe(
      'A Boolean value that determines whether the data was broadcast to all instances of the extension. Is **true** if the data was broadcast to all instances.',
    ),
  }).describe('Contains details about the digital product.'),
})

export type ExtensionTransaction = typeof ExtensionTransactionSchema.infer

export const GetExtensionTransactionsResponseSchema = type({
  data: type(ExtensionTransactionSchema).array().describe('The list of transactions.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetExtensionTransactionsResponse = typeof GetExtensionTransactionsResponseSchema.infer

export const ChannelInformationSchema = type({
  broadcaster_id: type('string').describe('An ID that uniquely identifies the broadcaster.'),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  broadcaster_language: type('string').describe(
    'The broadcaster’s preferred language. The value is an ISO 639-1 two-letter language code (for example, _en_ for English). The value is set to “other” if the language is not a Twitch supported language.',
  ),
  game_name: type('string').describe(
    'The name of the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
  ),
  game_id: type('string').describe(
    'An ID that uniquely identifies the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
  ),
  title: type('string').describe(
    'The title of the stream that the broadcaster is currently streaming or last streamed. The value is an empty string if the broadcaster has never streamed.',
  ),
  delay: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The value of the broadcaster’s stream delay setting, in seconds. This field’s value defaults to zero unless 1) the request specifies a user access token, 2) the ID in the _broadcaster\\_id_ query parameter matches the user ID in the access token, and 3) the broadcaster has partner status and they set a non-zero stream delay value.',
  ),
  tags: type('string[]').describe('The tags applied to the channel.'),
  content_classification_labels: type('string[]').describe('The CCLs applied to the channel.'),
  is_branded_content: type('boolean').describe(
    'Boolean flag indicating if the channel has branded content.',
  ),
})

export type ChannelInformation = typeof ChannelInformationSchema.infer

export const GetChannelInformationResponseSchema = type({
  data: type(ChannelInformationSchema)
    .array()
    .describe(
      'A list that contains information about the specified channels. The list is empty if the specified channels weren’t found.',
    ),
})

export type GetChannelInformationResponse = typeof GetChannelInformationResponseSchema.infer

export const ModifyChannelInformationBodySchema = type({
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
})

export type ModifyChannelInformationBody = typeof ModifyChannelInformationBodySchema.infer

export const ChannelEditorSchema = type({
  user_id: type('string').describe(
    'An ID that uniquely identifies a user with editor permissions.',
  ),
  user_name: type('string').describe('The user’s display name.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time, in RFC3339 format, when the user became one of the broadcaster’s editors.',
  ),
})

export type ChannelEditor = typeof ChannelEditorSchema.infer

export const GetChannelEditorsResponseSchema = type({
  data: type(ChannelEditorSchema)
    .array()
    .describe(
      'A list of users that are editors for the specified broadcaster. The list is empty if the broadcaster doesn’t have editors.',
    ),
})

export type GetChannelEditorsResponse = typeof GetChannelEditorsResponseSchema.infer

export const GetFollowedChannelsResponseSchema = type({
  data: type(
    type({
      broadcaster_id: type('string').describe(
        'An ID that uniquely identifies the broadcaster that this user is following.',
      ),
      broadcaster_login: type('string').describe('The broadcaster’s login name.'),
      broadcaster_name: type('string').describe('The broadcaster’s display name.'),
      followed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC timestamp when the user started following the broadcaster.'),
    }),
  )
    .array()
    .describe(
      'The list of broadcasters that the user follows. The list is in descending order by `followed_at` (with the most recently followed broadcaster first). The list is empty if the user doesn’t follow anyone.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
  ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of broadcasters that the user follows. As someone pages through the list, the number may change as the user follows or unfollows broadcasters.',
  ),
})

export type GetFollowedChannelsResponse = typeof GetFollowedChannelsResponseSchema.infer

export const GetChannelFollowersResponseSchema = type({
  data: type(
    type({
      followed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC timestamp when the user started following the broadcaster.'),
      user_id: type('string').describe(
        'An ID that uniquely identifies the user that’s following the broadcaster.',
      ),
      user_login: type('string').describe('The user’s login name.'),
      user_name: type('string').describe('The user’s display name.'),
    }),
  )
    .array()
    .describe(
      'The list of users that follow the specified broadcaster. The list is in descending order by `followed_at` (with the most recent follower first). The list is empty if nobody follows the broadcaster, the specified `user_id` isn’t in the follower list, the user access token is missing the **moderator:read:followers** scope, or the user isn’t the broadcaster or moderator for the channel.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
  ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of users that follow this broadcaster. As someone pages through the list, the number of users may change as users follow or unfollow the broadcaster.',
  ),
})

export type GetChannelFollowersResponse = typeof GetChannelFollowersResponseSchema.infer

export const CreateCustomRewardsBodySchema = type({
  title: type('string').describe(
    'The custom reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
  ),
  cost: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The cost of the reward, in Channel Points. The minimum is 1 point.'),
  'prompt?': type('string').describe(
    'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
  ),
  'is_enabled?': type('boolean').describe(
    'A Boolean value that determines whether the reward is enabled. Viewers see only enabled rewards. The default is **true**.',
  ),
  'background_color?': type('string').describe(
    'The background color to use for the reward. Specify the color using Hex format (for example, #9147FF).',
  ),
  'is_user_input_required?': type('boolean').describe(
    'A Boolean value that determines whether the user needs to enter information when redeeming the reward. See the `prompt` field. The default is **false**.',
  ),
  'is_max_per_stream_enabled?': type('boolean').describe(
    'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). The default is **false**.',
  ),
  'max_per_stream?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
  ),
  'is_max_per_user_per_stream_enabled?': type('boolean').describe(
    'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see the `max_per_user_per_stream` field). The default is **false**.',
  ),
  'max_per_user_per_stream?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. The minimum value is 1.',
  ),
  'is_global_cooldown_enabled?': type('boolean').describe(
    'A Boolean value that determines whether to apply a cooldown period between redemptions (see the `global_cooldown_seconds` field for the duration of the cooldown period). The default is **false**.',
  ),
  'global_cooldown_seconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The cooldown period, in seconds. Applied only if the `is_global_cooldown_enabled` field is **true**. The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX.',
  ),
  'should_redemptions_skip_request_queue?': type('boolean').describe(
    'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. The default is **false**.',
  ),
})

export type CreateCustomRewardsBody = typeof CreateCustomRewardsBodySchema.infer

export const CustomRewardSchema = type({
  broadcaster_id: type('string').describe('The ID that uniquely identifies the broadcaster.'),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  id: type('string').describe('The ID that uniquely identifies this custom reward.'),
  title: type('string').describe('The title of the reward.'),
  prompt: type('string').describe(
    'The prompt shown to the viewer when they redeem the reward if user input is required. See the `is_user_input_required` field.',
  ),
  cost: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The cost of the reward in Channel Points.'),
  image: type({
    url_1x: type('string').describe('The URL to a small version of the image.'),
    url_2x: type('string').describe('The URL to a medium version of the image.'),
    url_4x: type('string').describe('The URL to a large version of the image.'),
  }).describe(
    'A set of custom images for the reward. This field is **null** if the broadcaster didn’t upload images.',
  ),
  default_image: type({
    url_1x: type('string').describe('The URL to a small version of the image.'),
    url_2x: type('string').describe('The URL to a medium version of the image.'),
    url_4x: type('string').describe('The URL to a large version of the image.'),
  }).describe('A set of default images for the reward.'),
  background_color: type('string').describe(
    'The background color to use for the reward. The color is in Hex format (for example, #00E5CB).',
  ),
  is_enabled: type('boolean').describe(
    'A Boolean value that determines whether the reward is enabled. Is **true** if enabled; otherwise, **false**. Disabled rewards aren’t shown to the user.',
  ),
  is_user_input_required: type('boolean').describe(
    'A Boolean value that determines whether the user must enter information when they redeem the reward. Is **true** if the user is prompted.',
  ),
  max_per_stream_setting: type({
    is_enabled: type('boolean').describe(
      'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per live stream. Is **true** if the reward applies a limit.',
    ),
    max_per_stream: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The maximum number of redemptions allowed per live stream.'),
  }).describe(
    'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
  ),
  max_per_user_per_stream_setting: type({
    is_enabled: type('boolean').describe(
      'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the reward applies a limit.',
    ),
    max_per_user_per_stream: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The maximum number of redemptions allowed per user per live stream.'),
  }).describe(
    'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
  ),
  global_cooldown_setting: type({
    is_enabled: type('boolean').describe(
      'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
    ),
    global_cooldown_seconds: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The cooldown period, in seconds.'),
  }).describe(
    'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
  ),
  is_paused: type('boolean').describe(
    'A Boolean value that determines whether the reward is currently paused. Is **true** if the reward is paused. Viewers can’t redeem paused rewards.',
  ),
  is_in_stock: type('boolean').describe(
    'A Boolean value that determines whether the reward is currently in stock. Is **true** if the reward is in stock. Viewers can’t redeem out of stock rewards.',
  ),
  should_redemptions_skip_request_queue: type('boolean').describe(
    'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
  ),
  redemptions_redeemed_current_stream: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
  ),
  cooldown_expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of when the cooldown period expires. Is **null** if the reward isn’t in a cooldown state. See the `global_cooldown_setting` field.',
    ),
})

export type CustomReward = typeof CustomRewardSchema.infer

export const CreateCustomRewardsResponseSchema = type({
  data: type(CustomRewardSchema)
    .array()
    .describe('A list that contains the single custom reward you created.'),
})

export type CreateCustomRewardsResponse = typeof CreateCustomRewardsResponseSchema.infer

export const GetCustomRewardResponseSchema = type({
  data: type(CustomRewardSchema)
    .array()
    .describe(
      'A list of custom rewards. The list is in ascending order by `id`. If the broadcaster hasn’t created custom rewards, the list is empty.',
    ),
})

export type GetCustomRewardResponse = typeof GetCustomRewardResponseSchema.infer

export const CustomRewardRedemptionSchema = type({
  broadcaster_id: type('string').describe('The ID that uniquely identifies the broadcaster.'),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  id: type('string').describe('The ID that uniquely identifies this redemption..'),
  user_id: type('string').describe('The ID of the user that redeemed the reward.'),
  user_name: type('string').describe('The user’s display name.'),
  user_login: type('string').describe('The user’s login name.'),
  reward: type({
    id: type('string').describe('The ID that uniquely identifies the reward.'),
    title: type('string').describe('The reward’s title.'),
    prompt: type('string').describe(
      'The prompt displayed to the viewer if user input is required.',
    ),
    cost: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The reward’s cost, in Channel Points.'),
  }).describe('An object that describes the reward that the user redeemed.'),
  user_input: type('string').describe(
    'The text that the user entered at the prompt when they redeemed the reward; otherwise, an empty string if user input was not required.',
  ),
  status: type("'CANCELED' | 'FULFILLED' | 'UNFULFILLED'").describe(
    'The state of the redemption. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n* UNFULFILLED',
  ),
  redeemed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the reward was redeemed, in RFC3339 format.'),
})

export type CustomRewardRedemption = typeof CustomRewardRedemptionSchema.infer

export const GetCustomRewardRedemptionResponseSchema = type({
  data: type(CustomRewardRedemptionSchema)
    .array()
    .describe(
      'The list of redemptions for the specified reward. The list is empty if there are no redemptions that match the redemption criteria.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetCustomRewardRedemptionResponse = typeof GetCustomRewardRedemptionResponseSchema.infer

export const UpdateCustomRewardBodySchema = type({
  'title?': type('string').describe(
    'The reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
  ),
  'prompt?': type('string').describe(
    'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
  ),
  'cost?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The cost of the reward, in channel points. The minimum is 1 point.'),
  'background_color?': type('string').describe(
    'The background color to use for the reward. Specify the color using Hex format (for example, \\\\#00E5CB).',
  ),
  'is_enabled?': type('boolean').describe(
    'A Boolean value that indicates whether the reward is enabled. Set to **true** to enable the reward. Viewers see only enabled rewards.',
  ),
  'is_user_input_required?': type('boolean').describe(
    'A Boolean value that determines whether users must enter information to redeem the reward. Set to **true** if user input is required. See the `prompt` field.',
  ),
  'is_max_per_stream_enabled?': type('boolean').describe(
    'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). Set to **true** to limit redemptions.',
  ),
  'max_per_stream?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
    ),
  'is_max_per_user_per_stream_enabled?': type('boolean').describe(
    'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see `max_per_user_per_stream`). The minimum value is 1\\. Set to **true** to limit redemptions.',
  ),
  'max_per_user_per_stream?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**.',
    ),
  'is_global_cooldown_enabled?': type('boolean').describe(
    'A Boolean value that determines whether to apply a cooldown period between redemptions. Set to **true** to apply a cooldown period. For the duration of the cooldown period, see `global_cooldown_seconds`.',
  ),
  'global_cooldown_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The cooldown period, in seconds. Applied only if `is_global_cooldown_enabled` is **true**. The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60.',
    ),
  'is_paused?': type('boolean').describe(
    'A Boolean value that determines whether to pause the reward. Set to **true** to pause the reward. Viewers can’t redeem paused rewards..',
  ),
  'should_redemptions_skip_request_queue?': type('boolean').describe(
    'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
  ),
})

export type UpdateCustomRewardBody = typeof UpdateCustomRewardBodySchema.infer

export const UpdateCustomRewardResponseSchema = type({
  data: type(CustomRewardSchema)
    .array()
    .describe('The list contains the single reward that you updated.'),
})

export type UpdateCustomRewardResponse = typeof UpdateCustomRewardResponseSchema.infer

export const UpdateRedemptionStatusBodySchema = type({
  status: type("'CANCELED' | 'FULFILLED'").describe(
    'The status to set the redemption to. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n  \nSetting the status to CANCELED refunds the user’s channel points.',
  ),
})

export type UpdateRedemptionStatusBody = typeof UpdateRedemptionStatusBodySchema.infer

export const UpdateRedemptionStatusResponseSchema = type({
  data: type(CustomRewardRedemptionSchema)
    .array()
    .describe('The list contains the single redemption that you updated.'),
})

export type UpdateRedemptionStatusResponse = typeof UpdateRedemptionStatusResponseSchema.infer

export const CharityCampaignSchema = type({
  id: type('string').describe('An ID that identifies the charity campaign.'),
  broadcaster_id: type('string').describe(
    'An ID that identifies the broadcaster that’s running the campaign.',
  ),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  charity_name: type('string').describe('The charity’s name.'),
  charity_description: type('string').describe('A description of the charity.'),
  charity_logo: type('string').describe(
    'A URL to an image of the charity’s logo. The image’s type is PNG and its size is 100px X 100px.',
  ),
  charity_website: type('string').describe('A URL to the charity’s website.'),
  current_amount: type({
    value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
    ),
    decimal_places: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
    ),
    currency: type('string').describe(
      'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
    ),
  }).describe('The current amount of donations that the campaign has received.'),
  target_amount: type({
    value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
    ),
    decimal_places: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
    ),
    currency: type('string').describe(
      'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
    ),
  }).describe(
    'The campaign’s fundraising goal. This field is **null** if the broadcaster has not defined a fundraising goal.',
  ),
})

export type CharityCampaign = typeof CharityCampaignSchema.infer

export const GetCharityCampaignResponseSchema = type({
  data: type(CharityCampaignSchema)
    .array()
    .describe(
      'A list that contains the charity campaign that the broadcaster is currently running. The list is empty if the broadcaster is not running a charity campaign; the campaign information is not available after the campaign ends.',
    ),
})

export type GetCharityCampaignResponse = typeof GetCharityCampaignResponseSchema.infer

export const CharityCampaignDonationSchema = type({
  id: type('string').describe(
    'An ID that identifies the donation. The ID is unique across campaigns.',
  ),
  campaign_id: type('string').describe(
    'An ID that identifies the charity campaign that the donation applies to.',
  ),
  user_id: type('string').describe(
    'An ID that identifies a user that donated money to the campaign.',
  ),
  user_login: type('string').describe('The user’s login name.'),
  user_name: type('string').describe('The user’s display name.'),
  amount: type({
    value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
    ),
    decimal_places: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
    ),
    currency: type('string').describe(
      'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
    ),
  }).describe('An object that contains the amount of money that the user donated.'),
})

export type CharityCampaignDonation = typeof CharityCampaignDonationSchema.infer

export const GetCharityCampaignDonationsResponseSchema = type({
  data: type(CharityCampaignDonationSchema)
    .array()
    .describe(
      'A list that contains the donations that users have made to the broadcaster’s charity campaign. The list is empty if the broadcaster is not currently running a charity campaign; the donation information is not available after the campaign ends.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'An object that contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetCharityCampaignDonationsResponse =
  typeof GetCharityCampaignDonationsResponseSchema.infer

export const ChatterSchema = type({
  user_id: type('string').describe(
    'The ID of a user that’s connected to the broadcaster’s chat room.',
  ),
  user_login: type('string').describe('The user’s login name.'),
  user_name: type('string').describe('The user’s display name.'),
})

export type Chatter = typeof ChatterSchema.infer

export const GetChattersResponseSchema = type({
  data: type(ChatterSchema)
    .array()
    .describe(
      'The list of users that are connected to the broadcaster’s chat room. The list is empty if no users are connected to the chat room.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of users that are connected to the broadcaster’s chat room. As you page through the list, the number of users may change as users join and leave the chat room.',
  ),
})

export type GetChattersResponse = typeof GetChattersResponseSchema.infer

export const ChannelEmoteSchema = type({
  id: type('string').describe('An ID that identifies this emote.'),
  name: type('string').describe(
    'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
  ),
  images: type({
    url_1x: type('string').describe('A URL to the small version (28px x 28px) of the emote.'),
    url_2x: type('string').describe('A URL to the medium version (56px x 56px) of the emote.'),
    url_4x: type('string').describe('A URL to the large version (112px x 112px) of the emote.'),
  }).describe(
    'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
  ),
  tier: type('string').describe(
    "The subscriber tier at which the emote is unlocked. This field contains the tier information only if `emote_type` is set to `subscriptions`, otherwise, it's an empty string.",
  ),
  emote_type: type("'bitstier' | 'follower' | 'subscriptions'").describe(
    'The type of emote. The possible values are:  \n  \n* bitstier — A custom Bits tier emote.\n* follower — A custom follower emote.\n* subscriptions — A custom subscriber emote.',
  ),
  emote_set_id: type('string').describe(
    'An ID that identifies the emote set that the emote belongs to.',
  ),
  format: type("'animated' | 'static'")
    .array()
    .describe(
      'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    ),
  scale: type("'1.0' | '2.0' | '3.0'")
    .array()
    .describe(
      'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    ),
  theme_mode: type("'dark' | 'light'")
    .array()
    .describe(
      'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
    ),
})

export type ChannelEmote = typeof ChannelEmoteSchema.infer

export const GetChannelEmotesResponseSchema = type({
  data: type(ChannelEmoteSchema)
    .array()
    .describe(
      "The list of emotes that the specified broadcaster created. If the broadcaster hasn't created custom emotes, the list is empty.",
    ),
  template: type('string').describe(
    'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
  ),
})

export type GetChannelEmotesResponse = typeof GetChannelEmotesResponseSchema.infer

export const GlobalEmoteSchema = type({
  id: type('string').describe('An ID that identifies this emote.'),
  name: type('string').describe(
    'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
  ),
  images: type({
    url_1x: type('string').describe('A URL to the small version (28px x 28px) of the emote.'),
    url_2x: type('string').describe('A URL to the medium version (56px x 56px) of the emote.'),
    url_4x: type('string').describe('A URL to the large version (112px x 112px) of the emote.'),
  }).describe(
    'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
  ),
  format: type("'animated' | 'static'")
    .array()
    .describe(
      'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    ),
  scale: type("'1.0' | '2.0' | '3.0'")
    .array()
    .describe(
      'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    ),
  theme_mode: type("'dark' | 'light'")
    .array()
    .describe(
      'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
    ),
})

export type GlobalEmote = typeof GlobalEmoteSchema.infer

export const GetGlobalEmotesResponseSchema = type({
  data: type(GlobalEmoteSchema).array().describe('The list of global emotes.'),
  template: type('string').describe(
    'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
  ),
})

export type GetGlobalEmotesResponse = typeof GetGlobalEmotesResponseSchema.infer

export const EmoteSchema = type({
  id: type('string').describe('An ID that uniquely identifies this emote.'),
  name: type('string').describe(
    'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
  ),
  images: type({
    url_1x: type('string').describe('A URL to the small version (28px x 28px) of the emote.'),
    url_2x: type('string').describe('A URL to the medium version (56px x 56px) of the emote.'),
    url_4x: type('string').describe('A URL to the large version (112px x 112px) of the emote.'),
  }).describe(
    'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
  ),
  emote_type: type("'bitstier' | 'follower' | 'subscriptions'").describe(
    'The type of emote. The possible values are:   \n  \n* bitstier — A Bits tier emote.\n* follower — A follower emote.\n* subscriptions — A subscriber emote.',
  ),
  emote_set_id: type('string').describe(
    'An ID that identifies the emote set that the emote belongs to.',
  ),
  owner_id: type('string').describe('The ID of the broadcaster who owns the emote.'),
  format: type("'animated' | 'static'")
    .array()
    .describe(
      'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:   \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    ),
  scale: type("'1.0' | '2.0' | '3.0'")
    .array()
    .describe(
      'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:   \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    ),
  theme_mode: type("'dark' | 'light'")
    .array()
    .describe(
      'The background themes that the emote is available in. Possible themes are:   \n  \n* dark\n* light',
    ),
})

export type Emote = typeof EmoteSchema.infer

export const GetEmoteSetsResponseSchema = type({
  data: type(EmoteSchema)
    .array()
    .describe(
      'The list of emotes found in the specified emote sets. The list is empty if none of the IDs were found. The list is in the same order as the set IDs specified in the request. Each set contains one or more emoticons.',
    ),
  template: type('string').describe(
    'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
  ),
})

export type GetEmoteSetsResponse = typeof GetEmoteSetsResponseSchema.infer

export const ChatBadgeSchema = type({
  set_id: type('string').describe(
    'An ID that identifies this set of chat badges. For example, Bits or Subscriber.',
  ),
  versions: type(
    type({
      id: type('string').describe(
        'An ID that identifies this version of the badge. The ID can be any value. For example, for Bits, the ID is the Bits tier level, but for World of Warcraft, it could be Alliance or Horde.',
      ),
      image_url_1x: type('string').describe(
        'A URL to the small version (18px x 18px) of the badge.',
      ),
      image_url_2x: type('string').describe(
        'A URL to the medium version (36px x 36px) of the badge.',
      ),
      image_url_4x: type('string').describe(
        'A URL to the large version (72px x 72px) of the badge.',
      ),
      title: type('string').describe('The title of the badge.'),
      description: type('string').describe('The description of the badge.'),
      click_action: type('string').describe(
        'The action to take when clicking on the badge. Set to `null` if no action is specified.',
      ),
      click_url: type('string').describe(
        'The URL to navigate to when clicking on the badge. Set to `null` if no URL is specified.',
      ),
    }),
  )
    .array()
    .describe('The list of chat badges in this set.'),
})

export type ChatBadge = typeof ChatBadgeSchema.infer

export const GetChannelChatBadgesResponseSchema = type({
  data: type(ChatBadgeSchema)
    .array()
    .describe(
      'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
    ),
})

export type GetChannelChatBadgesResponse = typeof GetChannelChatBadgesResponseSchema.infer

export const GetGlobalChatBadgesResponseSchema = type({
  data: type(ChatBadgeSchema)
    .array()
    .describe(
      'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
    ),
})

export type GetGlobalChatBadgesResponse = typeof GetGlobalChatBadgesResponseSchema.infer

export const ChatSettingsSchema = type({
  broadcaster_id: type('string').describe('The ID of the broadcaster specified in the request.'),
  emote_mode: type('boolean').describe(
    'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
  ),
  follower_mode: type('boolean').describe(
    'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
  ),
  follower_mode_duration: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
  ),
  'moderator_id?': type('string').describe(
    'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
  ),
  'non_moderator_chat_delay?': type('boolean').describe(
    'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
  ),
  'non_moderator_chat_delay_duration?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
  ),
  slow_mode: type('boolean').describe(
    'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
  ),
  slow_mode_wait_time: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
  ),
  subscriber_mode: type('boolean').describe(
    'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
  ),
  unique_chat_mode: type('boolean').describe(
    'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
  ),
})

export type ChatSettings = typeof ChatSettingsSchema.infer

export const GetChatSettingsResponseSchema = type({
  data: type(ChatSettingsSchema)
    .array()
    .describe(
      'The list of chat settings. The list contains a single object with all the settings.',
    ),
})

export type GetChatSettingsResponse = typeof GetChatSettingsResponseSchema.infer

export const GetSharedChatSessionResponseSchema = type({
  data: type(
    type({
      session_id: type('string').describe('The unique identifier for the shared chat session.'),
      host_broadcaster_id: type('string').describe('The User ID of the host channel.'),
      participants: type(
        type({
          broadcaster_id: type('string').describe('The User ID of the participant channel.'),
        }),
      )
        .array()
        .describe('The list of participants in the session.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC date and time (in RFC3339 format) for when the session was created.'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time (in RFC3339 format) for when the session was last updated.',
      ),
    }),
  )
    .array()
    .describe(''),
})

export type GetSharedChatSessionResponse = typeof GetSharedChatSessionResponseSchema.infer

export const GetUserEmotesResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('An ID that uniquely identifies this emote.'),
      name: type('string').describe(
        'The case-sensitive name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
      ),
      emote_type: type(
        "'none' | 'bitstier' | 'follower' | 'subscriptions' | 'channelpoints' | 'rewards' | 'hypetrain' | 'prime' | 'turbo' | 'smilies' | 'globals' | 'owl2019' | 'twofactor' | 'limitedtime'",
      ).describe(
        'The type of emote. The possible values are:   \n  \n* **none** — No emote type was assigned to this emote.\n* **bitstier** — A Bits tier emote.\n* **follower** — A follower emote.\n* **subscriptions** — A subscriber emote.\n* **channelpoints** — An emote granted by using channel points.\n* **rewards** — An emote granted to the user through a special event.\n* **hypetrain** — An emote granted for participation in a Hype Train.\n* **prime** — An emote granted for linking an Amazon Prime account.\n* **turbo** — An emote granted for having Twitch Turbo.\n* **smilies** — Emoticons supported by Twitch.\n* **globals** — An emote accessible by everyone.\n* **owl2019** — Emotes related to Overwatch League 2019.\n* **twofactor** — Emotes granted by enabling two-factor authentication on an account.\n* **limitedtime** — Emotes that were granted for only a limited time.',
      ),
      emote_set_id: type('string').describe(
        'An ID that identifies the emote set that the emote belongs to. If the emote does not belong to a set, this field will be an empty string.',
      ),
      owner_id: type('string').describe(
        'The ID of the broadcaster who owns the emote. If this emote does not have an owner, this field will be an empty string.',
      ),
      format: type('string[]').describe(
        'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only static. But if the emote is available as a static PNG and an animated GIF, the array contains static and animated.   \n  \n* **animated** — An animated GIF is available for this emote.\n* **static** — A static PNG file is available for this emote.',
      ),
      scale: type('string[]').describe(
        'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\.   \n  \n* **1.0** — A small version (28px x 28px) is available.\n* **2.0** — A medium version (56px x 56px) is available.\n* **3.0** — A large version (112px x 112px) is available.',
      ),
      theme_mode: type('string[]').describe(
        'The background themes that the emote is available in.   \n  \n* **dark**\n* **light**',
      ),
    }),
  )
    .array()
    .describe(''),
  template: type('string').describe(
    'A templated URL. Uses the values from the _id_, _format_, _scale_, and _theme\\_mode_ fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote.   \n  \n For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL](https://dev.twitch.tv/docs/irc/emotes#cdn-template) format.',
  ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.   \n  \n For more information about pagination support, see [Twitch API Guide - Pagination](https://dev.twitch.tv/docs/api/guide#pagination).',
  ),
})

export type GetUserEmotesResponse = typeof GetUserEmotesResponseSchema.infer

export const UpdateChatSettingsBodySchema = type({
  'emote_mode?': type('boolean').describe(
    'A Boolean value that determines whether chat messages must contain only emotes.  \n  \nSet to **true** if only emotes are allowed; otherwise, **false**. The default is **false**.',
  ),
  'follower_mode?': type('boolean').describe(
    'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nSet to **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**. The default is **true**.  \n  \nTo specify how long users must follow the broadcaster before being able to participate in the chat room, see the `follower_mode_duration` field.',
  ),
  'follower_mode_duration?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Set only if `follower_mode` is **true**. Possible values are: 0 (no restriction) through 129600 (3 months). The default is 0.',
  ),
  'non_moderator_chat_delay?': type('boolean').describe(
    'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message.  \n  \nSet to **true** if the broadcaster applies a delay; otherwise, **false**. The default is **false**.  \n  \nTo specify the length of the delay, see the `non_moderator_chat_delay_duration` field.',
  ),
  'non_moderator_chat_delay_duration?': type('2 | 4 | 6').describe(
    'The amount of time, in seconds, that messages are delayed before appearing in chat. Set only if `non_moderator_chat_delay` is **true**. Possible values are:  \n  \n* 2 — 2 second delay (recommended)\n* 4 — 4 second delay\n* 6 — 6 second delay',
  ),
  'slow_mode?': type('boolean').describe(
    'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages. Set to **true** if the broadcaster applies a wait period between messages; otherwise, **false**. The default is **false**.  \n  \nTo specify the delay, see the `slow_mode_wait_time` field.',
  ),
  'slow_mode_wait_time?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The amount of time, in seconds, that users must wait between sending messages. Set only if `slow_mode` is **true**.  \n  \nPossible values are: 3 (3 second delay) through 120 (2 minute delay). The default is 30 seconds.',
  ),
  'subscriber_mode?': type('boolean').describe(
    'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nSet to **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**. The default is **false**.',
  ),
  'unique_chat_mode?': type('boolean').describe(
    'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nSet to **true** if the broadcaster allows only unique messages; otherwise, **false**. The default is **false**.',
  ),
})

export type UpdateChatSettingsBody = typeof UpdateChatSettingsBodySchema.infer

export const ChatSettingsUpdatedSchema = type({
  broadcaster_id: type('string').describe('The ID of the broadcaster specified in the request.'),
  emote_mode: type('boolean').describe(
    'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
  ),
  follower_mode: type('boolean').describe(
    'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
  ),
  follower_mode_duration: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
  ),
  'moderator_id?': type('string').describe(
    'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
  ),
  non_moderator_chat_delay: type('boolean').describe(
    'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.',
  ),
  non_moderator_chat_delay_duration: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.',
  ),
  slow_mode: type('boolean').describe(
    'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
  ),
  slow_mode_wait_time: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
  ),
  subscriber_mode: type('boolean').describe(
    'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
  ),
  unique_chat_mode: type('boolean').describe(
    'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
  ),
})

export type ChatSettingsUpdated = typeof ChatSettingsUpdatedSchema.infer

export const UpdateChatSettingsResponseSchema = type({
  data: type(ChatSettingsUpdatedSchema)
    .array()
    .describe(
      'The list of chat settings. The list contains a single object with all the settings.',
    ),
})

export type UpdateChatSettingsResponse = typeof UpdateChatSettingsResponseSchema.infer

export const SendChatAnnouncementBodySchema = type({
  message: type('string').describe(
    'The announcement to make in the broadcaster’s chat room. Announcements are limited to a maximum of 500 characters; announcements longer than 500 characters are truncated.',
  ),
  'color?': type("'blue' | 'green' | 'orange' | 'purple' | 'primary'").describe(
    'The color used to highlight the announcement. Possible case-sensitive values are:  \n  \n* blue\n* green\n* orange\n* purple\n* primary (default)\n  \nIf `color` is set to _primary_ or is not set, the channel’s accent color is used to highlight the announcement (see **Profile Accent Color** under [profile settings](https://www.twitch.tv/settings/profile), **Channel and Videos**, and **Brand**).',
  ),
  'for_source_only?': type('boolean').describe(
    '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat announcement is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the announcement is not sent during a shared chat session.  \n  \nThe default value when using an App Access Token is `true`. If you prefer to send an announcement to all channels in a shared chat session, set this parameter to `false`.',
  ),
})

export type SendChatAnnouncementBody = typeof SendChatAnnouncementBodySchema.infer

export const SendChatMessageBodySchema = type({
  broadcaster_id: type('string').describe(
    'The ID of the broadcaster whose chat room the message will be sent to.',
  ),
  sender_id: type('string').describe(
    'The ID of the user sending the message. This ID must match the user ID in the user access token.',
  ),
  message: type('string').describe(
    'The message to send. The message is limited to a maximum of 500 characters. Chat messages can also include emoticons. To include emoticons, use the name of the emote. The names are case sensitive. Don’t include colons around the name (e.g., :bleedPurple:). If Twitch recognizes the name, Twitch converts the name to the emote before writing the chat message to the chat room',
  ),
  'reply_parent_message_id?': type('string').describe(
    'The ID of the chat message being replied to.',
  ),
  'for_source_only?': type('boolean').describe(
    '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat message is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the message is not sent during a shared chat session.  \n  \nIf this parameter is not set, the default value when using an App Access Token is `false`. On May 19, 2025 the default value for this parameter will be updated to `true`, and chat messages sent using an App Access Token will only be shared with the source channel by default. If you prefer to send a chat message to both channels in a shared chat session, make sure this parameter is explicitly set to `false` in your API request before May 19.',
  ),
  'pin?': type('boolean').describe(
    'NEW If true, the message will be sent and immediately pinned. Default: false. Cannot be combined with `reply_parent_message_id` or `for_source_only`. When `pin` is true, additionally requires the `moderator:manage:chat_messages` scope and the sender must be the broadcaster or a moderator. Messages pinned via this endpoint are always pinned for 20 minutes. If the pin fails, the message is not sent.',
  ),
})

export type SendChatMessageBody = typeof SendChatMessageBodySchema.infer

export const SendChatMessageResponseSchema = type({
  data: type(
    type({
      message_id: type('string').describe('The message id for the message that was sent.'),
      is_sent: type('boolean').describe('If the message passed all checks and was sent.'),
      'drop_reason?': type({
        code: type('string').describe('Code for why the message was dropped.'),
        message: type('string').describe('Message for why the message was dropped.'),
      }).describe('The reason the message was dropped, if any.'),
    }),
  )
    .array()
    .describe(''),
})

export type SendChatMessageResponse = typeof SendChatMessageResponseSchema.infer

export const GetPinnedChatMessageResponseSchema = type({
  data: type(
    type({
      message_id: type('string').describe('The ID of the pinned chat message.'),
      broadcaster_id: type('string').describe('The ID of the broadcaster.'),
      sender_user_id: type('string').describe('The ID of the user who sent the pinned message.'),
      sender_user_login: type('string').describe(
        'The login of the user who sent the pinned message.',
      ),
      sender_user_name: type('string').describe(
        'The display name of the user who sent the pinned message.',
      ),
      pinned_by_user_id: type('string').describe('The ID of the user who pinned the message.'),
      pinned_by_user_login: type('string').describe(
        'The login of the user who pinned the message.',
      ),
      pinned_by_user_name: type('string').describe(
        'The display name of the user who pinned the message.',
      ),
      message: type({
        text: type('string').describe('Plain text of the message.'),
        fragments: type(
          type({
            type: type('string').describe(
              'The fragment type. Possible values:   \n  \n* text\n* emote\n* cheermote\n* mention',
            ),
            text: type('string').describe('Fragment text.'),
            cheermote: type({}).describe('Cheermote metadata. Null if not a cheermote fragment.'),
            prefix: type('string').describe('The cheermote prefix.'),
            bits: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The number of bits cheered.',
            ),
            tier: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The cheermote tier.',
            ),
            emote: type({}).describe('Emote metadata. Null if not an emote fragment.'),
            id: type('string').describe('The emote ID.'),
            emote_set_id: type('string').describe('The emote set ID.'),
            owner_id: type('string').describe('The ID of the emote owner.'),
            format: type('string[]').describe('The emote formats available.'),
            mention: type({}).describe('Mention metadata. Null if not a mention fragment.'),
            user_id: type('string').describe('The mentioned user’s ID.'),
            user_login: type('string').describe('The mentioned user’s login.'),
            user_name: type('string').describe('The mentioned user’s display name.'),
          }),
        )
          .array()
          .describe('Ordered list of message fragments.'),
      }).describe('The pinned message content.'),
      starts_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('RFC3339 timestamp of when the message was pinned.'),
      ends_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('RFC3339 expiry timestamp. Null if pinned until stream ends.'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('RFC3339 timestamp of last update.'),
    }),
  )
    .array()
    .describe('Pinned messages. Empty if none pinned.'),
})

export type GetPinnedChatMessageResponse = typeof GetPinnedChatMessageResponseSchema.infer

export const UserChatColorSchema = type({
  user_id: type('string').describe('An ID that uniquely identifies the user.'),
  user_login: type('string').describe('The user’s login name.'),
  user_name: type('string').describe('The user’s display name.'),
  color: type('string').describe(
    'The Hex color code that the user uses in chat for their name. If the user hasn’t specified a color in their settings, the string is empty.',
  ),
})

export type UserChatColor = typeof UserChatColorSchema.infer

export const GetUserChatColorResponseSchema = type({
  data: type(UserChatColorSchema)
    .array()
    .describe('The list of users and the color code they use for their name.'),
})

export type GetUserChatColorResponse = typeof GetUserChatColorResponseSchema.infer

export const CreateClipResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('An ID that uniquely identifies the clip.'),
      edit_url: type('string').describe(
        'A URL that you can use to edit the clip’s title, identify the part of the clip to publish, and publish the clip. [Learn More](https://help.twitch.tv/s/article/how-to-use-clips)  \n  \nThe URL is valid for up to 24 hours or until the clip is published, whichever comes first.',
      ),
    }),
  )
    .array()
    .describe('A list containing the created clip.'),
})

export type CreateClipResponse = typeof CreateClipResponseSchema.infer

export const CreateClipFromVODResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('An ID that uniquely identifies the clip.'),
      edit_url: type('string').describe(
        'A URL you can use to edit the clip’s title, feature the clip, create a portrait version of the clip, download the clip media, and share the clip directly to third-party platforms.',
      ),
    }),
  )
    .array()
    .describe('A list containing the created clip.'),
})

export type CreateClipFromVODResponse = typeof CreateClipFromVODResponseSchema.infer

export const ClipSchema = type({
  id: type('string').describe('An ID that uniquely identifies the clip.'),
  url: type('string').describe('A URL to the clip.'),
  embed_url: type('string').describe(
    'A URL that you can use in an iframe to embed the clip (see [Embedding Video and Clips](https://dev.twitch.tv/docs/embed/video-and-clips/)).',
  ),
  broadcaster_id: type('string').describe(
    'An ID that identifies the broadcaster that the video was clipped from.',
  ),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  creator_id: type('string').describe('An ID that identifies the user that created the clip.'),
  creator_name: type('string').describe('The user’s display name.'),
  video_id: type('string').describe(
    'An ID that identifies the video that the clip came from. This field contains an empty string if the video is not available.',
  ),
  game_id: type('string').describe(
    'The ID of the game that was being played when the clip was created.',
  ),
  language: type('string').describe(
    'The ISO 639-1 two-letter language code that the broadcaster broadcasts in. For example, _en_ for English. The value is _other_ if the broadcaster uses a language that Twitch doesn’t support.',
  ),
  title: type('string').describe('The title of the clip.'),
  view_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of times the clip has been viewed.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time of when the clip was created. The date and time is in RFC3339 format.',
  ),
  thumbnail_url: type('string').describe('A URL to a thumbnail image of the clip.'),
  duration: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The length of the clip, in seconds. Precision is 0.1.'),
  vod_offset: type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'The zero-based offset, in seconds, to where the clip starts in the video (VOD). Is **null** if the video is not available or hasn’t been created yet from the live stream (see `video_id`).  \n  \nNote that there’s a delay between when a clip is created during a broadcast and when the offset is set. During the delay period, `vod_offset` is **null**. The delay is indeterminant but is typically minutes long.',
  ),
  is_featured: type('boolean').describe(
    'A Boolean value that indicates if the clip is featured or not.',
  ),
})

export type Clip = typeof ClipSchema.infer

export const GetClipsResponseSchema = type({
  data: type(ClipSchema)
    .array()
    .describe(
      'The list of video clips. For clips returned by _game\\_id_ or _broadcaster\\_id_, the list is in descending order by view count. For lists returned by _id_, the list is in the same order as the input IDs.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
    ),
  }).describe(
    'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetClipsResponse = typeof GetClipsResponseSchema.infer

export const GetClipsDownloadResponseSchema = type({
  data: type(
    type({
      clip_id: type('string').describe('An ID that uniquely identifies the clip.'),
      landscape_download_url: type('string').describe(
        'The landscape URL to download the clip. This field is `null` if the URL is not available.',
      ),
      portrait_download_url: type('string').describe(
        'The portrait URL to download the clip. This field is `null` if the URL is not available.',
      ),
    }),
  )
    .array()
    .describe('List of clips and their download URLs.'),
})

export type GetClipsDownloadResponse = typeof GetClipsDownloadResponseSchema.infer

export const GetConduitsResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('Conduit ID.'),
      shard_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of shards associated with this conduit.',
      ),
    }),
  )
    .array()
    .describe('List of information about the client’s conduits.'),
})

export type GetConduitsResponse = typeof GetConduitsResponseSchema.infer

export const CreateConduitsBodySchema = type({
  shard_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of shards to create for this conduit.',
  ),
})

export type CreateConduitsBody = typeof CreateConduitsBodySchema.infer

export const CreateConduitsResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('Conduit ID.'),
      shard_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of shards created for this conduit.',
      ),
    }),
  )
    .array()
    .describe('List of information about the client’s conduits.'),
})

export type CreateConduitsResponse = typeof CreateConduitsResponseSchema.infer

export const UpdateConduitsBodySchema = type({
  id: type('string').describe('Conduit ID.'),
  shard_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The new number of shards for this conduit.',
  ),
})

export type UpdateConduitsBody = typeof UpdateConduitsBodySchema.infer

export const UpdateConduitsResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('Conduit ID.'),
      shard_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of shards associated with this conduit after the update.',
      ),
    }),
  )
    .array()
    .describe('List of information about the client’s conduits.'),
})

export type UpdateConduitsResponse = typeof UpdateConduitsResponseSchema.infer

export const GetConduitShardsResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('Shard ID.'),
      status: type(
        "'enabled' | 'webhook_callback_verification_pending' | 'webhook_callback_verification_failed' | 'notification_failures_exceeded' | 'websocket_disconnected' | 'websocket_failed_ping_pong' | 'websocket_received_inbound_traffic' | 'websocket_internal_error' | 'websocket_network_timeout' | 'websocket_network_error' | 'websocket_failed_to_reconnect'",
      ).describe(
        'The shard status. The subscriber receives events only for enabled shards. Possible values are:  \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect - The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
      ),
      transport: type({
        method: type("'webhook' | 'websocket'").describe(
          'The transport method. Possible values are:  \n  \n* webhook\n* websocket',
        ),
        'callback?': type('string').describe(
          'The callback URL where the notifications are sent. Included only if method is set to webhook.',
        ),
        'session_id?': type('string').describe(
          'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
        ),
        'connected_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
        ),
        'disconnected_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
        ),
      }).describe('The transport details used to send the notifications.'),
    }),
  )
    .array()
    .describe("List of information about a conduit's shards."),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
    ),
  }).describe(
    'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
  ),
})

export type GetConduitShardsResponse = typeof GetConduitShardsResponseSchema.infer

export const UpdateConduitShardsBodySchema = type({
  conduit_id: type('string').describe('Conduit ID.'),
  shards: type(
    type({
      id: type('string').describe('Shard ID.'),
      transport: type({
        'method?': type("'webhook' | 'websocket'").describe(
          'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
        ),
        'callback?': type('string').describe(
          'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See Processing an event. Specify this field only if method is set to webhook. **NOTE:** Redirects are not followed.',
        ),
        'secret?': type('string').describe(
          'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see Verifying the event message. Specify this field only if method is set to webhook.',
        ),
        'session_id?': type('string').describe(
          'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if method is set to websocket.',
        ),
      }).describe(
        'The transport details that you want Twitch to use when sending you notifications.',
      ),
    }),
  )
    .array()
    .describe('List of shards to update.'),
})

export type UpdateConduitShardsBody = typeof UpdateConduitShardsBodySchema.infer

export const UpdateConduitShardsResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('Shard ID.'),
      status: type(
        "'enabled' | 'webhook_callback_verification_pending' | 'webhook_callback_verification_failed' | 'notification_failures_exceeded' | 'websocket_disconnected' | 'websocket_failed_ping_pong' | 'websocket_received_inbound_traffic' | 'websocket_internal_error' | 'websocket_network_timeout' | 'websocket_network_error' | 'websocket_failed_to_reconnect'",
      ).describe(
        'The shard status. The subscriber receives events only for enabled shards. Possible values are:   \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect — The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
      ),
      transport: type({
        method: type("'webhook' | 'websocket'").describe(
          'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
        ),
        'callback?': type('string').describe(
          'The callback URL where the notifications are sent. Included only if method is set to webhook.',
        ),
        'session_id?': type('string').describe(
          'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
        ),
        'connected_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
        ),
        'disconnected_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
        ),
      }).describe('The transport details used to send the notifications.'),
    }),
  )
    .array()
    .describe('List of successful shard updates.'),
  errors: type(
    type({
      id: type('string').describe('Shard ID.'),
      message: type('string').describe(
        "The error that occurred while updating the shard. Possible errors:   \n  \n* The length of the string in the secret field is not valid.\n* The URL in the transport's callback field is not valid. The URL must use the HTTPS protocol and the 443 port number.\n* The value specified in the method field is not valid.\n* The callback field is required if you specify the webhook transport method.\n* The session\\_id field is required if you specify the WebSocket transport method.\n* The websocket session is not connected.\n* The shard id is outside of the conduit's range.",
      ),
      code: type('string').describe(
        'Error codes used to represent a specific error condition while attempting to update shards.',
      ),
    }),
  )
    .array()
    .describe('List of unsuccessful updates.'),
})

export type UpdateConduitShardsResponse = typeof UpdateConduitShardsResponseSchema.infer

export const ContentClassificationLabelSchema = type({
  id: type('string').describe('Unique identifier for the CCL.'),
  description: type('string').describe('Localized description of the CCL.'),
  name: type('string').describe('Localized name of the CCL.'),
})

export type ContentClassificationLabel = typeof ContentClassificationLabelSchema.infer

export const GetContentClassificationLabelsResponseSchema = type({
  data: type(ContentClassificationLabelSchema)
    .array()
    .describe(
      'A list that contains information about the available content classification labels.',
    ),
})

export type GetContentClassificationLabelsResponse =
  typeof GetContentClassificationLabelsResponseSchema.infer

export const DropsEntitlementSchema = type({
  id: type('string').describe('An ID that identifies the entitlement.'),
  benefit_id: type('string').describe('An ID that identifies the benefit (reward).'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the entitlement was granted.'),
  user_id: type('string').describe(
    'An ID that identifies the user who was granted the entitlement.',
  ),
  game_id: type('string').describe(
    'An ID that identifies the game the user was playing when the reward was entitled.',
  ),
  fulfillment_status: type("'CLAIMED' | 'FULFILLED'").describe(
    'The entitlement’s fulfillment status. Possible values are:   \n  \n* CLAIMED\n* FULFILLED',
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the entitlement was last updated.'),
})

export type DropsEntitlement = typeof DropsEntitlementSchema.infer

export const GetDropsEntitlementsResponseSchema = type({
  data: type(DropsEntitlementSchema).array().describe('The list of entitlements.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forward through the results.',
    ),
  }).describe(
    'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetDropsEntitlementsResponse = typeof GetDropsEntitlementsResponseSchema.infer

export const UpdateDropsEntitlementsBodySchema = type({
  'entitlement_ids?': type('string[]').describe(
    'A list of IDs that identify the entitlements to update. You may specify a maximum of 100 IDs.',
  ),
  'fulfillment_status?': type("'CLAIMED' | 'FULFILLED'").describe(
    'The fulfillment status to set the entitlements to. Possible values are:  \n  \n* CLAIMED — The user claimed the benefit.\n* FULFILLED — The developer granted the benefit that the user claimed.',
  ),
})

export type UpdateDropsEntitlementsBody = typeof UpdateDropsEntitlementsBodySchema.infer

export const DropsEntitlementUpdatedSchema = type({
  status: type(
    "'INVALID_ID' | 'NOT_FOUND' | 'SUCCESS' | 'UNAUTHORIZED' | 'UPDATE_FAILED'",
  ).describe(
    'A string that indicates whether the status of the entitlements in the `ids` field were successfully updated. Possible values are:  \n  \n* INVALID\\_ID — The entitlement IDs in the `ids` field are not valid.\n* NOT\\_FOUND — The entitlement IDs in the `ids` field were not found.\n* SUCCESS — The status of the entitlements in the `ids` field were successfully updated.\n* UNAUTHORIZED — The user or organization identified by the user access token is not authorized to update the entitlements.\n* UPDATE\\_FAILED — The update failed. These are considered transient errors and the request should be retried later.',
  ),
  ids: type('string[]').describe(
    'The list of entitlements that the status in the `status` field applies to.',
  ),
})

export type DropsEntitlementUpdated = typeof DropsEntitlementUpdatedSchema.infer

export const UpdateDropsEntitlementsResponseSchema = type({
  data: type(DropsEntitlementUpdatedSchema)
    .array()
    .describe(
      'A list that indicates which entitlements were successfully updated and those that weren’t.',
    ),
})

export type UpdateDropsEntitlementsResponse = typeof UpdateDropsEntitlementsResponseSchema.infer

export const ExtensionConfigurationSegmentSchema = type({
  segment: type("'broadcaster' | 'developer' | 'global'").describe(
    'The type of segment. Possible values are:   \n  \n* broadcaster\n* developer\n* global',
  ),
  'broadcaster_id?': type('string').describe(
    'The ID of the broadcaster that installed the extension. The object includes this field only if the `segment` query parameter is set to developer or broadcaster.',
  ),
  content: type('string').describe(
    'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
  ),
  version: type('string').describe(
    'The version number that identifies this definition of the segment’s data.',
  ),
})

export type ExtensionConfigurationSegment = typeof ExtensionConfigurationSegmentSchema.infer

export const GetExtensionConfigurationSegmentResponseSchema = type({
  data: type(ExtensionConfigurationSegmentSchema)
    .array()
    .describe(
      'The list of requested configuration segments. The list is returned in the same order that you specified the list of segments in the request.',
    ),
})

export type GetExtensionConfigurationSegmentResponse =
  typeof GetExtensionConfigurationSegmentResponseSchema.infer

export const SetExtensionConfigurationSegmentBodySchema = type({
  extension_id: type('string').describe('The ID of the extension to update.'),
  segment: type("'broadcaster' | 'developer' | 'global'").describe(
    'The configuration segment to update. Possible case-sensitive values are:  \n  \n* broadcaster\n* developer\n* global',
  ),
  'broadcaster_id?': type('string').describe(
    'The ID of the broadcaster that installed the extension. Include this field only if the `segment` is set to developer or broadcaster.',
  ),
  'content?': type('string').describe(
    'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
  ),
  'version?': type('string').describe(
    'The version number that identifies this definition of the segment’s data. If not specified, the latest definition is updated.',
  ),
})

export type SetExtensionConfigurationSegmentBody =
  typeof SetExtensionConfigurationSegmentBodySchema.infer

export const SetExtensionRequiredConfigurationBodySchema = type({
  extension_id: type('string').describe('The ID of the extension to update.'),
  extension_version: type('string').describe('The version of the extension to update.'),
  required_configuration: type('string').describe(
    'The required\\_configuration string to use with the extension.',
  ),
})

export type SetExtensionRequiredConfigurationBody =
  typeof SetExtensionRequiredConfigurationBodySchema.infer

export const SendExtensionPubSubMessageBodySchema = type({
  target: type("'broadcast' | 'global' | 'whisper-<user-id>'")
    .array()
    .describe(
      'The target of the message. Possible values are:  \n  \n* broadcast\n* global\n* whisper-<user-id>\n  \nIf `is_global_broadcast` is **true**, you must set this field to global. The broadcast and global values are mutually exclusive; specify only one of them.',
    ),
  broadcaster_id: type('string').describe(
    'The ID of the broadcaster to send the message to. Don’t include this field if `is_global_broadcast` is set to **true**.',
  ),
  'is_global_broadcast?': type('boolean').describe(
    'A Boolean value that determines whether the message should be sent to all channels where your extension is active. Set to **true** if the message should be sent to all channels. The default is **false**.',
  ),
  message: type('string').describe(
    'The message to send. The message can be a plain-text string or a string-encoded JSON object. The message is limited to a maximum of 5 KB.',
  ),
})

export type SendExtensionPubSubMessageBody = typeof SendExtensionPubSubMessageBodySchema.infer

export const ExtensionLiveChannelSchema = type({
  broadcaster_id: type('string').describe(
    'The ID of the broadcaster that is streaming live and has installed or activated the extension.',
  ),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  game_name: type('string').describe('The name of the category or game being streamed.'),
  game_id: type('string').describe('The ID of the category or game being streamed.'),
  title: type('string').describe(
    'The title of the broadcaster’s stream. May be an empty string if not specified.',
  ),
})

export type ExtensionLiveChannel = typeof ExtensionLiveChannelSchema.infer

export const GetExtensionLiveChannelsResponseSchema = type({
  data: type(ExtensionLiveChannelSchema)
    .array()
    .describe(
      'The list of broadcasters that are streaming live and that have installed or activated the extension.',
    ),
  'pagination?': type('string').describe(
    'This field contains the cursor used to page through the results. The field is empty if there are no more pages left to page through. Note that this field is a string compared to other endpoints that use a **Pagination** object. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetExtensionLiveChannelsResponse = typeof GetExtensionLiveChannelsResponseSchema.infer

export const ExtensionSecretSchema = type({
  format_version: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version number that identifies this definition of the secret’s data.',
  ),
  secrets: type(
    type({
      content: type('string').describe('The raw secret that you use with JWT encoding.'),
      active_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time (in RFC3339 format) that you may begin using this secret to sign a JWT.',
      ),
      expires_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time (in RFC3339 format) that you must stop using this secret to decode a JWT.',
      ),
    }),
  )
    .array()
    .describe('The list of secrets.'),
})

export type ExtensionSecret = typeof ExtensionSecretSchema.infer

export const GetExtensionSecretsResponseSchema = type({
  data: type(ExtensionSecretSchema)
    .array()
    .describe('The list of shared secrets that the extension created.'),
})

export type GetExtensionSecretsResponse = typeof GetExtensionSecretsResponseSchema.infer

export const CreateExtensionSecretResponseSchema = type({
  data: type(ExtensionSecretSchema)
    .array()
    .describe('A list that contains the newly added secrets.'),
})

export type CreateExtensionSecretResponse = typeof CreateExtensionSecretResponseSchema.infer

export const SendExtensionChatMessageBodySchema = type({
  text: type('string').describe(
    'The message. The message may contain a maximum of 280 characters.',
  ),
  extension_id: type('string').describe('The ID of the extension that’s sending the chat message.'),
  extension_version: type('string').describe('The extension’s version number.'),
})

export type SendExtensionChatMessageBody = typeof SendExtensionChatMessageBodySchema.infer

export const ExtensionIconUrlsSchema = type({
  '100x100?': 'string',
  '24x24?': 'string',
  '300x200?': 'string',
}).describe(
  'A dictionary that contains URLs to different sizes of the default icon. The dictionary’s key identifies the icon’s size (for example, 24x24), and the dictionary’s value contains the URL to the icon.',
)

export type ExtensionIconUrls = typeof ExtensionIconUrlsSchema.infer

export const ExtensionSchema = type({
  author_name: type('string').describe(
    'The name of the user or organization that owns the extension.',
  ),
  bits_enabled: type('boolean').describe(
    'A Boolean value that determines whether the extension has features that use Bits. Is **true** if the extension has features that use Bits.',
  ),
  can_install: type('boolean').describe(
    'A Boolean value that determines whether a user can install the extension on their channel. Is **true** if a user can install the extension.  \n  \nTypically, this is set to **false** if the extension is currently in testing mode and requires users to be allowlisted (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Access**).',
  ),
  configuration_location: type("'hosted' | 'custom' | 'none'").describe(
    "The location of where the extension’s configuration is stored. Possible values are:  \n  \n* hosted — The Extensions Configuration Service hosts the configuration.\n* custom — The Extension Backend Service (EBS) hosts the configuration.\n* none — The extension doesn't require configuration.",
  ),
  description: type('string').describe(
    'A longer description of the extension. It appears on the details page.',
  ),
  eula_tos_url: type('string').describe('A URL to the extension’s Terms of Service.'),
  has_chat_support: type('boolean').describe(
    'A Boolean value that determines whether the extension can communicate with the installed channel’s chat. Is **true** if the extension can communicate with the channel’s chat room.',
  ),
  icon_url: type('string').describe(
    'A URL to the default icon that’s displayed in the Extensions directory.',
  ),
  icon_urls: ExtensionIconUrlsSchema,
  id: type('string').describe('The extension’s ID.'),
  name: type('string').describe('The extension’s name.'),
  privacy_policy_url: type('string').describe('A URL to the extension’s privacy policy.'),
  request_identity_link: type('boolean').describe(
    'A Boolean value that determines whether the extension wants to explicitly ask viewers to link their Twitch identity.',
  ),
  screenshot_urls: type('string[]').describe(
    'A list of URLs to screenshots that are shown in the Extensions marketplace.',
  ),
  state: type(
    "'Approved' | 'AssetsUploaded' | 'Deleted' | 'Deprecated' | 'InReview' | 'InTest' | 'PendingAction' | 'Rejected' | 'Released'",
  ).describe(
    'The extension’s state. Possible values are:  \n  \n* Approved\n* AssetsUploaded\n* Deleted\n* Deprecated\n* InReview\n* InTest\n* PendingAction\n* Rejected\n* Released',
  ),
  subscriptions_support_level: type("'none' | 'optional'").describe(
    "Indicates whether the extension can view the user’s subscription level on the channel that the extension is installed on. Possible values are:  \n  \n* none — The extension can't view the user’s subscription level.\n* optional — The extension can view the user’s subscription level.",
  ),
  summary: type('string').describe(
    'A short description of the extension that streamers see when hovering over the discovery splash screen in the Extensions manager.',
  ),
  support_email: type('string').describe(
    'The email address that users use to get support for the extension.',
  ),
  version: type('string').describe('The extension’s version number.'),
  viewer_summary: type('string').describe(
    'A brief description displayed on the channel to explain how the extension works.',
  ),
  views: type({
    mobile: type({
      viewer_url: type('string').describe(
        'The HTML file that is shown to viewers on mobile devices. This page is presented to viewers as a panel behind the chat area of the mobile app.',
      ),
    }).describe('Describes how the extension is displayed on mobile devices.'),
    panel: type({
      viewer_url: type('string').describe(
        'The HTML file that is shown to viewers on the channel page when the extension is activated in a Panel slot.',
      ),
      height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The height, in pixels, of the panel component that the extension is rendered in.',
      ),
      can_link_external_content: type('boolean').describe(
        'A Boolean value that determines whether the extension can link to non-Twitch domains.',
      ),
    }).describe(
      'Describes how the extension is rendered if the extension may be activated as a panel extension.',
    ),
    video_overlay: type({
      viewer_url: type('string').describe(
        'The HTML file that is shown to viewers on the channel page when the extension is activated on the Video - Overlay slot.',
      ),
      can_link_external_content: type('boolean').describe(
        'A Boolean value that determines whether the extension can link to non-Twitch domains.',
      ),
    }).describe(
      'Describes how the extension is rendered if the extension may be activated as a video-overlay extension.',
    ),
    component: type({
      viewer_url: type('string').describe(
        'The HTML file that is shown to viewers on the channel page when the extension is activated in a Video - Component slot.',
      ),
      aspect_ratio_x: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The width value of the ratio (width : height) which determines the extension’s width, and how the extension’s iframe will resize in different video player environments.',
      ),
      aspect_ratio_y: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The height value of the ratio (width : height) which determines the extension’s height, and how the extension’s iframe will resize in different video player environments.',
      ),
      autoscale: type('boolean').describe(
        'A Boolean value that determines whether to apply CSS zoom. If **true**, a CSS zoom is applied such that the size of the extension is variable but the inner dimensions are fixed based on Scale Pixels. This allows your extension to render as if it is of fixed width and height. If **false**, the inner dimensions of the extension iframe are variable, meaning your extension must implement responsiveness.',
      ),
      scale_pixels: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The base width, in pixels, of the extension to use when scaling (see `autoscale`). This value is ignored if `autoscale` is **false**.',
      ),
      target_height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The height as a percent of the maximum height of a video component extension. Values are between 1% - 100%.',
      ),
      can_link_external_content: type('boolean').describe(
        'A Boolean value that determines whether the extension can link to non-Twitch domains.',
      ),
    }).describe(
      'Describes how the extension is rendered if the extension may be activated as a video-component extension.',
    ),
    config: type({
      viewer_url: type('string').describe(
        'The HTML file shown to broadcasters while they are configuring your extension within the Extension Manager.',
      ),
      can_link_external_content: type('boolean').describe(
        'A Boolean value that determines whether the extension can link to non-Twitch domains.',
      ),
    }).describe(
      'Describes the view that is shown to broadcasters while they are configuring your extension within the Extension Manager.',
    ),
  }).describe(
    'Describes all views-related information such as how the extension is displayed on mobile devices.',
  ),
  allowlisted_config_urls: type('string[]').describe(
    'Allowlisted configuration URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
  ),
  allowlisted_panel_urls: type('string[]').describe(
    'Allowlisted panel URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
  ),
})

export type Extension = typeof ExtensionSchema.infer

export const GetExtensionsResponseSchema = type({
  data: type(ExtensionSchema).array().describe('A list that contains the specified extension.'),
})

export type GetExtensionsResponse = typeof GetExtensionsResponseSchema.infer

export const GetReleasedExtensionsResponseSchema = type({
  data: type(ExtensionSchema).array().describe('A list that contains the specified extension.'),
})

export type GetReleasedExtensionsResponse = typeof GetReleasedExtensionsResponseSchema.infer

export const ExtensionBitsProductSchema = type({
  sku: type('string').describe(
    "The product's SKU. The SKU is unique across an extension's products.",
  ),
  cost: type({
    amount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The product's price.",
    ),
    type: type("'bits'").describe('The type of currency. Possible values are:  \n  \n* bits'),
  }).describe("An object that contains the product's cost information."),
  in_development: type('boolean').describe(
    'A Boolean value that indicates whether the product is in development. If **true**, the product is not available for public use.',
  ),
  display_name: type('string').describe("The product's name as displayed in the extension."),
  expiration: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time, in RFC3339 format, when the product expires.'),
  is_broadcast: type('boolean').describe(
    'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of an extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. Is **true** if the event is broadcast to all instances.',
  ),
})

export type ExtensionBitsProduct = typeof ExtensionBitsProductSchema.infer

export const GetExtensionBitsProductsResponseSchema = type({
  data: type(ExtensionBitsProductSchema)
    .array()
    .describe(
      'A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn’t created any products or they’re all expired or disabled.',
    ),
})

export type GetExtensionBitsProductsResponse = typeof GetExtensionBitsProductsResponseSchema.infer

export const UpdateExtensionBitsProductBodySchema = type({
  sku: type('string').describe(
    "The product's SKU. The SKU must be unique within an extension. The product's SKU cannot be changed. The SKU may contain only alphanumeric characters, dashes (-), underscores (\\_), and periods (.) and is limited to a maximum of 255 characters. No spaces.",
  ),
  cost: type({
    amount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "The product's price.",
    ),
    type: type("'bits'").describe(
      'The type of currency. Possible values are:  \n  \n* bits — The minimum price is 1 and the maximum is 10000.',
    ),
  }).describe("An object that contains the product's cost information."),
  display_name: type('string').describe(
    "The product's name as displayed in the extension. The maximum length is 255 characters.",
  ),
  'in_development?': type('boolean').describe(
    'A Boolean value that indicates whether the product is in development. Set to **true** if the product is in development and not available for public use. The default is **false**.',
  ),
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time, in RFC3339 format, when the product expires. If not set, the product does not expire. To disable the product, set the expiration date to a date in the past.',
  ),
  'is_broadcast?': type('boolean').describe(
    'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of the extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. The default is **false**.',
  ),
})

export type UpdateExtensionBitsProductBody = typeof UpdateExtensionBitsProductBodySchema.infer

export const UpdateExtensionBitsProductResponseSchema = type({
  data: type(ExtensionBitsProductSchema)
    .array()
    .describe(
      "A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn't created any products or they're all expired or disabled.",
    ),
})

export type UpdateExtensionBitsProductResponse =
  typeof UpdateExtensionBitsProductResponseSchema.infer

export const CreateEventSubSubscriptionBodySchema = type({
  type: type
    .enumerated(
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
    )
    .describe(
      'The type of subscription to create. For a list of subscriptions that you can create, see [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types). Set this field to the value in the **Name** column of the Subscription Types table.',
    ),
  version: type('string').describe(
    'The version number that identifies the definition of the subscription type that you want the response to use.',
  ),
  condition: type({}).describe(
    'A JSON object that contains the parameter values that are specific to the specified subscription type. For the object’s required and optional fields, see the subscription type’s documentation.',
  ),
  transport: type({
    method: type("'webhook' | 'websocket' | 'conduit'").describe(
      'The transport method. Possible values are:  \n  \n* webhook\n* websocket\n* conduit',
    ),
    'callback?': type('string').describe(
      'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See [Processing an event](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#processing-an-event). Specify this field only if `method` is set to **webhook**.\n\n**NOTE**: Redirects are not followed.',
    ),
    'secret?': type('string').describe(
      'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see [Verifying the event message](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#verifying-the-event-message). Specify this field only if `method` is set to **webhook**.',
    ),
    'session_id?': type('string').describe(
      'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if `method` is set to **websocket**.',
    ),
    'conduit_id?': type('string').describe(
      'An ID that identifies the conduit to send notifications to. When you create a conduit, the server returns the conduit ID. Specify this field only if `method` is set to **conduit**.',
    ),
  }).describe('The transport details that you want Twitch to use when sending you notifications.'),
})

export type CreateEventSubSubscriptionBody = typeof CreateEventSubSubscriptionBodySchema.infer

export const EventSubSubscriptionSchema = type({
  id: type('string').describe('An ID that identifies the subscription.'),
  status: type(
    "'enabled' | 'webhook_callback_verification_pending' | 'webhook_callback_verification_failed' | 'notification_failures_exceeded' | 'authorization_revoked' | 'moderator_removed' | 'user_removed' | 'version_removed' | 'beta_maintenance' | 'websocket_disconnected' | 'websocket_failed_ping_pong' | 'websocket_received_inbound_traffic' | 'websocket_connection_unused' | 'websocket_internal_error' | 'websocket_network_timeout' | 'websocket_network_error'",
  ).describe(
    "The subscription's status. The subscriber receives events only for **enabled** subscriptions. Possible values are:  \n  \n* enabled — The subscription is enabled.\n* webhook\\_callback\\_verification\\_pending — The subscription is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* authorization\\_revoked — The authorization was revoked for one or more users specified in the **Condition** object.\n* moderator\\_removed — The moderator that authorized the subscription is no longer one of the broadcaster's moderators.\n* user\\_removed — One of the users specified in the **Condition** object was removed.\n* version\\_removed — The subscription to subscription type and version is no longer supported.\n* beta\\_maintenance — The subscription to the beta subscription type was removed due to maintenance.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_connection\\_unused — The client failed to subscribe to events within the required time.\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The subscription's type. See [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types).",
    ),
  version: type('string').describe(
    "The version number that identifies this definition of the subscription's data.",
  ),
  condition: type({}).describe(
    "The subscription's parameter values. This is a string-encoded JSON object whose contents are determined by the subscription type.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time (in RFC3339 format) of when the subscription was created.'),
  transport: type({
    method: type("'webhook' | 'websocket'").describe(
      'The transport method. Possible values are:  \n  \n* webhook\n* websocket',
    ),
    'callback?': type('string').describe(
      'The callback URL where the notifications are sent. Included only if `method` is set to **webhook**.',
    ),
    'session_id?': type('string').describe(
      'An ID that identifies the WebSocket that notifications are sent to. Included only if `method` is set to **websocket**.',
    ),
    'connected_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The UTC date and time that the WebSocket connection was established. Included only if `method` is set to **websocket**.',
    ),
    'disconnected_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The UTC date and time that the WebSocket connection was lost. Included only if `method` is set to **websocket**.',
    ),
  }).describe('The transport details used to send the notifications.'),
  cost: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The amount that the subscription counts against your limit. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
  ),
})

export type EventSubSubscription = typeof EventSubSubscriptionSchema.infer

export const CreateEventSubSubscriptionResponseSchema = type({
  data: type(EventSubSubscriptionSchema)
    .array()
    .describe('A list that contains the single subscription that you created.'),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of subscriptions you’ve created.',
  ),
  total_cost: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
  ),
  max_total_cost: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum total cost that you’re allowed to incur for all subscriptions you create.',
  ),
})

export type CreateEventSubSubscriptionResponse =
  typeof CreateEventSubSubscriptionResponseSchema.infer

export const GetEventSubSubscriptionsResponseSchema = type({
  data: type(EventSubSubscriptionSchema)
    .array()
    .describe(
      "The list of subscriptions. The list is ordered by the oldest subscription first. The list is empty if the client hasn't created subscriptions or there are no subscriptions that match the specified filter criteria.",
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The total number of subscriptions that you've created.",
  ),
  total_cost: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
  ),
  max_total_cost: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The maximum total cost that you're allowed to incur for all subscriptions that you create.",
  ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor value that you set the _after_ query parameter to.',
    ),
  }).describe(
    'An object that contains the cursor used to get the next page of subscriptions. The object is empty if there are no more pages to get. The number of subscriptions returned per page is undertermined.',
  ),
})

export type GetEventSubSubscriptionsResponse = typeof GetEventSubSubscriptionsResponseSchema.infer

export const GameSchema = type({
  id: type('string').describe('An ID that identifies the category or game.'),
  name: type('string').describe('The category’s or game’s name.'),
  box_art_url: type('string').describe(
    'A URL to the category’s or game’s box art. You must replace the `{width}x{height}` placeholder with the size of image you want.',
  ),
  igdb_id: type('string').describe(
    'The ID that [IGDB](https://www.igdb.com/) uses to identify this game. If the IGDB ID is not available to Twitch, this field is set to an empty string.',
  ),
})

export type Game = typeof GameSchema.infer

export const GetTopGamesResponseSchema = type({
  data: type(GameSchema)
    .array()
    .describe(
      'The list of broadcasts. The broadcasts are sorted by the number of viewers, with the most popular first.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ or _before_ query parameter to get the next or previous page of results.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetTopGamesResponse = typeof GetTopGamesResponseSchema.infer

export const GetGamesResponseSchema = type({
  data: type(GameSchema)
    .array()
    .describe(
      'The list of categories and games. The list is empty if the specified categories and games weren’t found.',
    ),
})

export type GetGamesResponse = typeof GetGamesResponseSchema.infer

export const CreatorGoalSchema = type({
  id: type('string').describe('An ID that identifies this goal.'),
  broadcaster_id: type('string').describe(
    'An ID that identifies the broadcaster that created the goal.',
  ),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  type: type(
    "'follower' | 'subscription' | 'subscription_count' | 'new_subscription' | 'new_subscription_count' | 'new_bit' | 'new_cheerer'",
  ).describe(
    'The type of goal. Possible values are:   \n  \n* follower — The goal is to increase followers.\n* subscription — The goal is to increase subscriptions. This type shows the net increase or decrease in tier points associated with the subscriptions.\n* subscription\\_count — The goal is to increase subscriptions. This type shows the net increase or decrease in the number of subscriptions.\n* new\\_subscription — The goal is to increase subscriptions. This type shows only the net increase in tier points associated with the subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_subscription\\_count — The goal is to increase subscriptions. This type shows only the net increase in the number of subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_bit — The goal is to increase the amount of Bits used on the channel.\n* new\\_cheerer — The goal is to increase the amount of unique Cheerers on to Cheer on the channel.',
  ),
  description: type('string').describe(
    'A description of the goal. Is an empty string if not specified.',
  ),
  current_amount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The goal’s current value.  \n  \nThe goal’s `type` determines how this value is increased or decreased.   \n  \n* If `type` is follower, this field is set to the broadcaster's current number of followers. This number increases with new followers and decreases when users unfollow the broadcaster.\n* If `type` is subscription, this field is increased and decreased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased or decreased by 2, not 1.\n* If `type` is subscription\\_count, this field is increased by 1 for each new subscription and decreased by 1 for each user that unsubscribes.\n* If `type` is new\\_subscription, this field is increased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased by 2, not 1.\n* If `type` is new\\_subscription\\_count, this field is increased by 1 for each new subscription.",
  ),
  target_amount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The goal’s target value. For example, if the broadcaster has 200 followers before creating the goal, and their goal is to double that number, this field is set to 400.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) that the broadcaster created the goal.'),
})

export type CreatorGoal = typeof CreatorGoalSchema.infer

export const GetCreatorGoalsResponseSchema = type({
  data: type(CreatorGoalSchema)
    .array()
    .describe('The list of goals. The list is empty if the broadcaster hasn’t created goals.'),
})

export type GetCreatorGoalsResponse = typeof GetCreatorGoalsResponseSchema.infer

export const GetChannelGuestStarSettingsResponseSchema = type({
  is_moderator_send_live_enabled: type('boolean').describe(
    'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
  ),
  slot_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
  ),
  is_browser_source_audio_enabled: type('boolean').describe(
    'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
  ),
  group_layout: type("'TILED_LAYOUT' | 'SCREENSHARE_LAYOUT'").describe(
    'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.',
  ),
  browser_source_token: type('string').describe('View only token to generate browser source URLs'),
})

export type GetChannelGuestStarSettingsResponse =
  typeof GetChannelGuestStarSettingsResponseSchema.infer

export const UpdateChannelGuestStarSettingsBodySchema = type({
  'is_moderator_send_live_enabled?': type('boolean').describe(
    'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
  ),
  'slot_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
  ),
  'is_browser_source_audio_enabled?': type('boolean').describe(
    'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
  ),
  'group_layout?': type(
    "'TILED_LAYOUT' | 'SCREENSHARE_LAYOUT' | 'HORIZONTAL_LAYOUT' | 'VERTICAL_LAYOUT'",
  ).describe(
    'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
  ),
  'regenerate_browser_sources?': type('boolean').describe(
    'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
  ),
})

export type UpdateChannelGuestStarSettingsBody =
  typeof UpdateChannelGuestStarSettingsBodySchema.infer

export const GuestSchema = type({
  slot_id: type('string').describe(
    'ID representing this guest’s slot assignment.   \n  \n* Host is always in slot "0"\n* Guests are assigned the following consecutive IDs (e.g, "1", "2", "3", etc)\n* Screen Share is represented as a special guest with the ID "SCREENSHARE"\n* The identifier here matches the ID referenced in browser source links used in broadcasting software.',
  ),
  is_live: type('boolean').describe(
    'Flag determining whether or not the guest is visible in the browser source in the host’s streaming software.',
  ),
  user_id: type('string').describe('User ID of the guest assigned to this slot.'),
  user_display_name: type('string').describe('Display name of the guest assigned to this slot.'),
  user_login: type('string').describe('Login of the guest assigned to this slot.'),
  volume: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Value from 0 to 100 representing the host’s volume setting for this guest.',
  ),
  assigned_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when this guest was assigned a slot in the session.'),
  audio_settings: type({
    is_host_enabled: type('boolean').describe(
      'Flag determining whether the host is allowing the guest’s audio to be seen or heard within the session.',
    ),
    is_guest_enabled: type('boolean').describe(
      'Flag determining whether the guest is allowing their audio to be transmitted to the session.',
    ),
    is_available: type('boolean').describe(
      'Flag determining whether the guest has an appropriate audio device available to be transmitted to the session.',
    ),
  }).describe('Information about the guest’s audio settings'),
  video_settings: type({
    is_host_enabled: type('boolean').describe(
      'Flag determining whether the host is allowing the guest’s video to be seen or heard within the session.',
    ),
    is_guest_enabled: type('boolean').describe(
      'Flag determining whether the guest is allowing their video to be transmitted to the session.',
    ),
    is_available: type('boolean').describe(
      'Flag determining whether the guest has an appropriate video device available to be transmitted to the session.',
    ),
  }).describe('Information about the guest’s video settings'),
})

export type Guest = typeof GuestSchema.infer

export const GuestStarSessionSchema = type({
  id: type('string').describe('ID uniquely representing the Guest Star session.'),
  guests: type(GuestSchema)
    .array()
    .describe('List of guests currently interacting with the Guest Star session.'),
})

export type GuestStarSession = typeof GuestStarSessionSchema.infer

export const GetGuestStarSessionResponseSchema = type({
  data: type(GuestStarSessionSchema).array().describe('Summary of the session details'),
})

export type GetGuestStarSessionResponse = typeof GetGuestStarSessionResponseSchema.infer

export const CreateGuestStarSessionResponseSchema = type({
  data: type(GuestStarSessionSchema).array().describe('Summary of the session details.'),
})

export type CreateGuestStarSessionResponse = typeof CreateGuestStarSessionResponseSchema.infer

export const EndGuestStarSessionResponseSchema = type({
  data: type(GuestStarSessionSchema)
    .array()
    .describe('Summary of the session details when the session was ended.'),
})

export type EndGuestStarSessionResponse = typeof EndGuestStarSessionResponseSchema.infer

export const GuestStarInviteSchema = type({
  user_id: type('string').describe('Twitch User ID corresponding to the invited guest'),
  invited_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when this user was invited to the session.'),
  status: type('string').describe(
    'Status representing the invited user’s join state. Can be one of the following:   \n  \n* `INVITED`: The user has been invited to the session but has not acknowledged it.\n* `ACCEPTED`: The invited user has acknowledged the invite and joined the waiting room, but may still be setting up their media devices or otherwise preparing to join the call.\n* `READY`: The invited user has signaled they are ready to join the call from the waiting room.',
  ),
  is_video_enabled: type('boolean').describe(
    'Flag signaling that the invited user has chosen to disable their local video device. The user has hidden themselves, but they may choose to reveal their video feed upon joining the session.',
  ),
  is_audio_enabled: type('boolean').describe(
    'Flag signaling that the invited user has chosen to disable their local audio device. The user has muted themselves, but they may choose to unmute their audio feed upon joining the session.',
  ),
  is_video_available: type('boolean').describe(
    'Flag signaling that the invited user has a video device available for sharing.',
  ),
  is_audio_available: type('boolean').describe(
    'Flag signaling that the invited user has an audio device available for sharing.',
  ),
})

export type GuestStarInvite = typeof GuestStarInviteSchema.infer

export const GetGuestStarInvitesResponseSchema = type({
  data: type(GuestStarInviteSchema)
    .array()
    .describe(
      'A list of invite objects describing the invited user as well as their ready status.',
    ),
})

export type GetGuestStarInvitesResponse = typeof GetGuestStarInvitesResponseSchema.infer

export const GetHypeTrainStatusResponseSchema = type({
  data: type(
    type({
      current: type({
        id: type('string').describe('The Hype Train ID.'),
        broadcaster_user_id: type('string').describe('The broadcaster ID.'),
        broadcaster_user_login: type('string').describe('The broadcaster login.'),
        broadcaster_user_name: type('string').describe('The broadcaster display name.'),
        level: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The current level of the Hype Train.',
        ),
        total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Total points contributed to the Hype Train.',
        ),
        progress: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of points contributed to the Hype Train at the current level.',
        ),
        goal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of points required to reach the next level.',
        ),
        top_contributions: type(
          type({
            user_id: type('string').describe('The ID of the user that made the contribution.'),
            user_login: type('string').describe('The user’s login name.'),
            user_name: type('string').describe('The user’s display name.'),
            type: type("'treasure' | 'golden_kappa' | 'regular'").describe(
              'The type of the Hype Train. Possible values are:   \n  \n* **treasure**\n* **golden\\_kappa**\n* **regular**\n  \n[Learn More](https://help.twitch.tv/s/article/hype-train-guide#special)',
            ),
            total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The total number of points contributed for the type.',
            ),
            shared_train_participants: type(
              type({
                broadcaster_user_id: type('string').describe('The broadcaster ID.'),
                broadcaster_user_login: type('string').describe('The broadcaster login.'),
                broadcaster_user_name: type('string').describe('The broadcaster display name.'),
              }),
            )
              .array()
              .describe(
                'A list containing the broadcasters participating in the shared Hype Train. Null if the Hype Train is not shared.',
              ),
            started_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time when the Hype Train started.'),
            expires_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The time when the Hype Train expires. The expiration is extended when the Hype Train reaches a new level.',
            ),
            is_shared_train: type('boolean').describe(
              'Indicates if the Hype Train is shared. When true, shared\\_train\\_participants will contain the list of broadcasters the train is shared with.',
            ),
          }),
        )
          .array()
          .describe('The contributors with the most points contributed.'),
      }).describe(
        'An object describing the current Hype Train. Null if a Hype Train is not active.',
      ),
    }),
  )
    .array()
    .describe('A list that contains information related to the channel’s Hype Train.'),
  all_time_high: type({
    level: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The level of the record Hype Train.',
    ),
    total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Total points contributed to the record Hype Train.',
    ),
    achieved_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time when the record was achieved.'),
  }).describe(
    'An object with information about the channel’s Hype Train records. Null if a Hype Train has not occurred.',
  ),
  shared_all_time_high: type({
    level: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The level of the record Hype Train.',
    ),
    total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Total points contributed to the record Hype Train.',
    ),
    achieved_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time when the record was achieved.'),
  }).describe(
    'An object with information about the channel’s shared Hype Train records. Null if a Hype Train has not occurred.',
  ),
})

export type GetHypeTrainStatusResponse = typeof GetHypeTrainStatusResponseSchema.infer

export const CheckAutoModStatusBodySchema = type({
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
})

export type CheckAutoModStatusBody = typeof CheckAutoModStatusBodySchema.infer

export const AutoModStatusSchema = type({
  msg_id: type('string').describe('The caller-defined ID passed in the request.'),
  is_permitted: type('boolean').describe(
    'A Boolean value that indicates whether Twitch would approve the message for chat or hold it for moderator review or block it from chat. Is **true** if Twitch would approve the message; otherwise, **false** if Twitch would hold the message for moderator review or block it from chat.',
  ),
})

export type AutoModStatus = typeof AutoModStatusSchema.infer

export const CheckAutoModStatusResponseSchema = type({
  data: type(AutoModStatusSchema)
    .array()
    .describe('The list of messages and whether Twitch would approve them for chat.'),
})

export type CheckAutoModStatusResponse = typeof CheckAutoModStatusResponseSchema.infer

export const ManageHeldAutoModMessagesBodySchema = type({
  user_id: type('string').describe(
    'The moderator who is approving or denying the held message. This ID must match the user ID in the access token.',
  ),
  msg_id: type('string').describe('The ID of the message to allow or deny.'),
  action: type("'ALLOW' | 'DENY'").describe(
    'The action to take for the message. Possible values are:  \n  \n* ALLOW\n* DENY',
  ),
})

export type ManageHeldAutoModMessagesBody = typeof ManageHeldAutoModMessagesBodySchema.infer

export const AutoModSettingsSchema = type({
  broadcaster_id: type('string').describe('The broadcaster’s ID.'),
  moderator_id: type('string').describe('The moderator’s ID.'),
  overall_level: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The default AutoMod level for the broadcaster. This field is **null** if the broadcaster has set one or more of the individual settings.',
  ),
  disability: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for discrimination against disability.',
  ),
  aggression: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for hostility involving aggression.',
  ),
  sexuality_sex_or_gender: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The AutoMod level for discrimination based on sexuality, sex, or gender.'),
  misogyny: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for discrimination against women.',
  ),
  bullying: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for hostility involving name calling or insults.',
  ),
  swearing: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for profanity.',
  ),
  race_ethnicity_or_religion: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The Automod level for racial discrimination.'),
  sex_based_terms: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for sexual content.',
  ),
})

export type AutoModSettings = typeof AutoModSettingsSchema.infer

export const GetAutoModSettingsResponseSchema = type({
  data: type(AutoModSettingsSchema)
    .array()
    .describe(
      'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
    ),
})

export type GetAutoModSettingsResponse = typeof GetAutoModSettingsResponseSchema.infer

export const UpdateAutoModSettingsBodySchema = type({
  'aggression?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for hostility involving aggression.',
  ),
  'bullying?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for hostility involving name calling or insults.',
  ),
  'disability?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for discrimination against disability.',
  ),
  'misogyny?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for discrimination against women.',
  ),
  'overall_level?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The default AutoMod level for the broadcaster.',
  ),
  'race_ethnicity_or_religion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The Automod level for racial discrimination.'),
  'sex_based_terms?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for sexual content.',
  ),
  'sexuality_sex_or_gender?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The AutoMod level for discrimination based on sexuality, sex, or gender.'),
  'swearing?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Automod level for profanity.',
  ),
})

export type UpdateAutoModSettingsBody = typeof UpdateAutoModSettingsBodySchema.infer

export const UpdateAutoModSettingsResponseSchema = type({
  data: type(AutoModSettingsSchema)
    .array()
    .describe(
      'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
    ),
})

export type UpdateAutoModSettingsResponse = typeof UpdateAutoModSettingsResponseSchema.infer

export const BannedUserSchema = type({
  user_id: type('string').describe('The ID of the banned user.'),
  user_login: type('string').describe('The banned user’s login name.'),
  user_name: type('string').describe('The banned user’s display name.'),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC date and time (in RFC3339 format) of when the timeout expires, or an empty string if the user is permanently banned.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the user was banned.'),
  reason: type('string').describe(
    'The reason the user was banned or put in a timeout if the moderator provided one.',
  ),
  moderator_id: type('string').describe(
    'The ID of the moderator that banned the user or put them in a timeout.',
  ),
  moderator_login: type('string').describe('The moderator’s login name.'),
  moderator_name: type('string').describe('The moderator’s display name.'),
})

export type BannedUser = typeof BannedUserSchema.infer

export const GetBannedUsersResponseSchema = type({
  data: type(BannedUserSchema)
    .array()
    .describe('The list of users that were banned or put in a timeout.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetBannedUsersResponse = typeof GetBannedUsersResponseSchema.infer

export const BanUserBodySchema = type({
  data: type({
    user_id: type('string').describe('The ID of the user to ban or put in a timeout.'),
    'duration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
    ),
    'reason?': type('string').describe(
      'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
    ),
  }).describe('Identifies the user and type of ban.'),
})

export type BanUserBody = typeof BanUserBodySchema.infer

export const BanUserResponseSchema = type({
  data: type(
    type({
      broadcaster_id: type('string').describe(
        'The broadcaster whose chat room the user was banned from chatting in.',
      ),
      moderator_id: type('string').describe(
        'The moderator that banned or put the user in the timeout.',
      ),
      user_id: type('string').describe('The user that was banned or put in a timeout.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC date and time (in RFC3339 format) that the ban or timeout was placed.'),
      end_time: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The UTC date and time (in RFC3339 format) that the timeout will end. Is **null** if the user was banned instead of being put in a timeout.',
        ),
    }),
  )
    .array()
    .describe('A list that contains the user you successfully banned or put in a timeout.'),
})

export type BanUserResponse = typeof BanUserResponseSchema.infer

export const GetUnbanRequestsResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('Unban request ID.'),
      broadcaster_id: type('string').describe(
        'User ID of broadcaster whose channel is receiving the unban request.',
      ),
      broadcaster_name: type('string').describe("The broadcaster's display name."),
      broadcaster_login: type('string').describe("The broadcaster's login name."),
      moderator_id: type('string').describe(
        'User ID of moderator who approved/denied the request.',
      ),
      moderator_login: type('string').describe("The moderator's login name."),
      moderator_name: type('string').describe("The moderator's display name."),
      user_id: type('string').describe('User ID of the requestor who is asking for an unban.'),
      user_login: type('string').describe("The user's login name."),
      user_name: type('string').describe("The user's display name."),
      text: type('string').describe('Text of the request from the requesting user.'),
      status: type('string').describe(
        'Status of the request. One of:  \n  \n* pending\n* approved\n* denied\n* acknowledged\n* canceled',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of when the unban request was created.'),
      resolved_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of when moderator/broadcaster approved or denied the request.'),
      resolution_text: type('string').describe(
        'Text input by the resolver (moderator) of the unban. request',
      ),
    }),
  )
    .array()
    .describe("A list that contains information about the channel's unban requests."),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
    ),
  }).describe(
    'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
  ),
})

export type GetUnbanRequestsResponse = typeof GetUnbanRequestsResponseSchema.infer

export const ResolveUnbanRequestsResponseSchema = type({
  data: type(
    type({
      id: type('string').describe('Unban request ID.'),
      broadcaster_id: type('string').describe(
        'User ID of broadcaster whose channel is receiving the unban request.',
      ),
      broadcaster_login: type('string').describe('The broadcaster’s login name.'),
      broadcaster_name: type('string').describe('The broadcaster’s display name.'),
      moderator_id: type('string').describe(
        'User ID of moderator who approved/denied the request.',
      ),
      moderator_login: type('string').describe('The moderator’s login name.'),
      moderator_name: type('string').describe('The moderator’s display name.'),
      user_id: type('string').describe('User ID of the requestor who is asking for an unban.'),
      user_login: type('string').describe('The user’s login name.'),
      user_name: type('string').describe('The user’s display name.'),
      text: type('string').describe('Text of the request from the requesting user.'),
      status: type('string').describe(
        'Status of the request. One of:   \n  \n* approved\n* denied',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of when the unban request was created.'),
      resolved_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of when moderator/broadcaster approved or denied the request.'),
      resolution_text: type('string').describe(
        'Text input by the resolver (moderator) of the unban request.',
      ),
    }),
  )
    .array()
    .describe(''),
})

export type ResolveUnbanRequestsResponse = typeof ResolveUnbanRequestsResponseSchema.infer

export const BlockedTermSchema = type({
  broadcaster_id: type('string').describe('The broadcaster that owns the list of blocked terms.'),
  moderator_id: type('string').describe(
    'The moderator that blocked the word or phrase from being used in the broadcaster’s chat room.',
  ),
  id: type('string').describe('An ID that identifies this blocked term.'),
  text: type('string').describe('The blocked word or phrase.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) that the term was blocked.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC date and time (in RFC3339 format) that the term was updated.  \n  \nWhen the term is added, this timestamp is the same as `created_at`. The timestamp changes as AutoMod continues to deny the term.',
  ),
  expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The UTC date and time (in RFC3339 format) that the blocked term is set to expire. After the block expires, users may use the term in the broadcaster’s chat room.  \n  \nThis field is **null** if the term was added manually or was permanently blocked by AutoMod.',
    ),
})

export type BlockedTerm = typeof BlockedTermSchema.infer

export const GetBlockedTermsResponseSchema = type({
  data: type(BlockedTermSchema)
    .array()
    .describe(
      'The list of blocked terms. The list is in descending order of when they were created (see the `created_at` timestamp).',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetBlockedTermsResponse = typeof GetBlockedTermsResponseSchema.infer

export const AddBlockedTermBodySchema = type({
  text: type('string').describe(
    'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
  ),
})

export type AddBlockedTermBody = typeof AddBlockedTermBodySchema.infer

export const AddBlockedTermResponseSchema = type({
  data: type(BlockedTermSchema)
    .array()
    .describe('A list that contains the single blocked term that the broadcaster added.'),
})

export type AddBlockedTermResponse = typeof AddBlockedTermResponseSchema.infer

export const GetModeratedChannelsResponseSchema = type({
  data: type(
    type({
      broadcaster_id: type('string').describe(
        'An ID that uniquely identifies the channel this user can moderate.',
      ),
      broadcaster_login: type('string').describe('The channel’s login name.'),
      broadcaster_name: type('string').describe('The channels’ display name.'),
    }),
  )
    .array()
    .describe('The list of channels that the user has moderator privileges in.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.',
  ),
})

export type GetModeratedChannelsResponse = typeof GetModeratedChannelsResponseSchema.infer

export const UserModeratorSchema = type({
  user_id: type('string').describe(
    'The ID of the user that has permission to moderate the broadcaster’s channel.',
  ),
  user_login: type('string').describe('The user’s login name.'),
  user_name: type('string').describe('The user’s display name.'),
})

export type UserModerator = typeof UserModeratorSchema.infer

export const GetModeratorsResponseSchema = type({
  data: type(UserModeratorSchema).array().describe('The list of moderators.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetModeratorsResponse = typeof GetModeratorsResponseSchema.infer

export const UserVipSchema = type({
  user_id: type('string').describe('An ID that uniquely identifies the VIP user.'),
  user_name: type('string').describe('The user’s display name.'),
  user_login: type('string').describe('The user’s login name.'),
})

export type UserVip = typeof UserVipSchema.infer

export const GetVIPsResponseSchema = type({
  data: type(UserVipSchema)
    .array()
    .describe('The list of VIPs. The list is empty if the broadcaster doesn’t have VIP users.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetVIPsResponse = typeof GetVIPsResponseSchema.infer

export const UpdateShieldModeStatusBodySchema = type({
  is_active: type('boolean').describe(
    'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
  ),
})

export type UpdateShieldModeStatusBody = typeof UpdateShieldModeStatusBodySchema.infer

export const UpdateShieldModeStatusResponseSchema = type({
  data: type(
    type({
      is_active: type('boolean').describe(
        'A Boolean value that determines whether Shield Mode is active. Is **true** if Shield Mode is active; otherwise, **false**.',
      ),
      moderator_id: type('string').describe(
        'An ID that identifies the moderator that last activated Shield Mode.',
      ),
      moderator_login: type('string').describe('The moderator’s login name.'),
      moderator_name: type('string').describe('The moderator’s display name.'),
      last_activated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated.'),
    }),
  )
    .array()
    .describe(
      'A list that contains a single object with the broadcaster’s updated Shield Mode status.',
    ),
})

export type UpdateShieldModeStatusResponse = typeof UpdateShieldModeStatusResponseSchema.infer

export const GetShieldModeStatusResponseSchema = type({
  data: type(
    type({
      is_active: type('boolean').describe(
        'A Boolean value that determines whether Shield Mode is active. Is **true** if the broadcaster activated Shield Mode; otherwise, **false**.',
      ),
      moderator_id: type('string').describe(
        'An ID that identifies the moderator that last activated Shield Mode. Is an empty string if Shield Mode hasn’t been previously activated.',
      ),
      moderator_login: type('string').describe(
        'The moderator’s login name. Is an empty string if Shield Mode hasn’t been previously activated.',
      ),
      moderator_name: type('string').describe(
        'The moderator’s display name. Is an empty string if Shield Mode hasn’t been previously activated.',
      ),
      last_activated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated. Is an empty string if Shield Mode hasn’t been previously activated.',
      ),
    }),
  )
    .array()
    .describe('A list that contains a single object with the broadcaster’s Shield Mode status.'),
})

export type GetShieldModeStatusResponse = typeof GetShieldModeStatusResponseSchema.infer

export const WarnChatUserBodySchema = type({
  data: type({
    user_id: type('string').describe('The ID of the twitch user to be warned.'),
    reason: type('string').describe('A custom reason for the warning. **Max 500 chars.**'),
  }).describe('A list that contains information about the warning.'),
})

export type WarnChatUserBody = typeof WarnChatUserBodySchema.infer

export const WarnChatUserResponseSchema = type({
  data: type(
    type({
      broadcaster_id: type('string').describe(
        'The ID of the channel in which the warning will take effect.',
      ),
      user_id: type('string').describe('The ID of the warned user.'),
      moderator_id: type('string').describe('The ID of the user who applied the warning.'),
      reason: type('string').describe('The reason provided for warning.'),
    }),
  )
    .array()
    .describe('A list that contains information about the warning.'),
})

export type WarnChatUserResponse = typeof WarnChatUserResponseSchema.infer

export const AddSuspiciousStatusToChatUserBodySchema = type({
  user_id: type('string').describe('The ID of the user being given the suspicious status.'),
  status: type("'ACTIVE_MONITORING' | 'RESTRICTED'").describe(
    'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
  ),
})

export type AddSuspiciousStatusToChatUserBody = typeof AddSuspiciousStatusToChatUserBodySchema.infer

export const AddSuspiciousStatusToChatUserResponseSchema = type({
  data: type(
    type({
      user_id: type('string').describe('The ID of the user being given the suspicious status.'),
      broadcaster_id: type('string').describe(
        'The user ID of the broadcaster indicating in which channel the status is being applied.',
      ),
      moderator_id: type('string').describe(
        'The user ID of the moderator who applied the last status.',
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp of the last time this user’s status was updated.'),
      status: type("'ACTIVE_MONITORING' | 'RESTRICTED'").describe(
        'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
      ),
      types: type(
        "'MANUALLY_ADDED' | 'DETECTED_BAN_EVADER' | 'DETECTED_SUS_CHATTER' | 'BANNED_IN_SHARED_CHANNEL'",
      )
        .array()
        .describe(
          'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
        ),
    }),
  )
    .array()
    .describe('An array with one object containing information about the suspicious user action.'),
})

export type AddSuspiciousStatusToChatUserResponse =
  typeof AddSuspiciousStatusToChatUserResponseSchema.infer

export const RemoveSuspiciousStatusFromChatUserResponseSchema = type({
  data: type(
    type({
      user_id: type('string').describe('The ID of the user having the suspicious status removed.'),
      broadcaster_id: type('string').describe(
        'The user ID of the broadcaster indicating in which channel the status is being removed.',
      ),
      moderator_id: type('string').describe(
        'The user ID of the moderator who modified the last status.',
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp of the last time this user’s status was updated.'),
      status: type("'NO_TREATMENT'").describe(
        'The type of suspicious status. Possible values are: NO\\_TREATMENT',
      ),
      types: type(
        "'MANUALLY_ADDED' | 'DETECTED_BAN_EVADER' | 'DETECTED_SUS_CHATTER' | 'BANNED_IN_SHARED_CHANNEL'",
      )
        .array()
        .describe(
          'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
        ),
    }),
  )
    .array()
    .describe('An array with one object containing information about the suspicious user action.'),
})

export type RemoveSuspiciousStatusFromChatUserResponse =
  typeof RemoveSuspiciousStatusFromChatUserResponseSchema.infer

export const PollSchema = type({
  id: type('string').describe('An ID that identifies the poll.'),
  broadcaster_id: type('string').describe(
    'An ID that identifies the broadcaster that created the poll.',
  ),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  title: type('string').describe(
    'The question that viewers are voting on. For example, _What game should I play next?_ The title may contain a maximum of 60 characters.',
  ),
  choices: type(
    type({
      id: type('string').describe('An ID that identifies this choice.'),
      title: type('string').describe(
        'The choice’s title. The title may contain a maximum of 25 characters.',
      ),
      votes: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The total number of votes cast for this choice.',
      ),
      channel_points_votes: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The number of votes cast using Channel Points.'),
      bits_votes: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Not used; will be set to 0.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of choices that viewers can choose from. The list will contain a minimum of two choices and up to a maximum of five choices.',
    ),
  bits_voting_enabled: type('boolean').describe('Not used; will be set to **false**.'),
  bits_per_vote: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Not used; will be set to 0.',
  ),
  channel_points_voting_enabled: type('boolean').describe(
    'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
  ),
  channel_points_per_vote: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of points the viewer must spend to cast one additional vote.'),
  status: type(
    "'ACTIVE' | 'COMPLETED' | 'TERMINATED' | 'ARCHIVED' | 'MODERATED' | 'INVALID'",
  ).describe(
    'The poll’s status. Valid values are:  \n  \n* ACTIVE — The poll is running.\n* COMPLETED — The poll ended on schedule (see the `duration` field).\n* TERMINATED — The poll was terminated before its scheduled end.\n* ARCHIVED — The poll has been archived and is no longer visible on the channel.\n* MODERATED — The poll was deleted.\n* INVALID — Something went wrong while determining the state.',
  ),
  duration: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of time (in seconds) that the poll will run for.',
  ),
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the poll began.'),
  ended_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The UTC date and time (in RFC3339 format) of when the poll ended. If `status` is ACTIVE, this field is set to **null**.',
    ),
})

export type Poll = typeof PollSchema.infer

export const GetPollsResponseSchema = type({
  data: type(PollSchema)
    .array()
    .describe(
      "A list of polls. The polls are returned in descending order of start time unless you specify IDs in the request, in which case they're returned in the same order as you passed them in the request. The list is empty if the broadcaster hasn't created polls.",
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      "The cursor used to get the next page of results. Use the cursor to set the request's _after_ query parameter.",
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetPollsResponse = typeof GetPollsResponseSchema.infer

export const CreatePollBodySchema = type({
  broadcaster_id: type('string').describe(
    'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
  ),
  title: type('string').describe(
    'The question that viewers will vote on. For example, _What game should I play next?_ The question may contain a maximum of 60 characters.',
  ),
  choices: type(
    type({
      title: type('string').describe(
        'One of the choices the viewer may select. The choice may contain a maximum of 25 characters.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of choices that viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 5 choices.',
    ),
  duration: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of time (in seconds) that the poll will run for. The minimum is 15 seconds and the maximum is 1800 seconds (30 minutes).',
  ),
  'channel_points_voting_enabled?': type('boolean').describe(
    'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. If **true**, the viewer may cast more than one vote but each additional vote costs the number of Channel Points specified in `channel_points_per_vote`. The default is **false** (viewers may cast only one vote). For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
  ),
  'channel_points_per_vote?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of points that the viewer must spend to cast one additional vote. The minimum is 1 and the maximum is 1000000\\. Set only if `ChannelPointsVotingEnabled` is **true**.',
  ),
})

export type CreatePollBody = typeof CreatePollBodySchema.infer

export const CreatePollResponseSchema = type({
  data: type(PollSchema).array().describe('A list that contains the single poll that you created.'),
})

export type CreatePollResponse = typeof CreatePollResponseSchema.infer

export const EndPollBodySchema = type({
  broadcaster_id: type('string').describe(
    'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
  ),
  id: type('string').describe('The ID of the poll to update.'),
  status: type("'TERMINATED' | 'ARCHIVED'").describe(
    "The status to set the poll to. Possible case-sensitive values are:  \n  \n* TERMINATED — Ends the poll before the poll is scheduled to end. The poll remains publicly visible.\n* ARCHIVED — Ends the poll before the poll is scheduled to end, and then archives it so it's no longer publicly visible.",
  ),
})

export type EndPollBody = typeof EndPollBodySchema.infer

export const EndPollResponseSchema = type({
  data: type(PollSchema).array().describe('A list that contains the poll that you ended.'),
})

export type EndPollResponse = typeof EndPollResponseSchema.infer

export const PredictionOutcomeSchema = type({
  id: type('string').describe('An ID that identifies this outcome.'),
  title: type('string').describe('The outcome’s text.'),
  users: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of unique viewers that chose this outcome.',
  ),
  channel_points: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of Channel Points spent by viewers on this outcome.',
  ),
  top_predictors: type(
    type(
      type({
        user_id: type('string').describe('An ID that identifies the viewer.'),
        user_name: type('string').describe('The viewer’s display name.'),
        user_login: type('string').describe('The viewer’s login name.'),
        channel_points_used: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of Channel Points the viewer spent.'),
        channel_points_won: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of Channel Points distributed to the viewer.'),
      }),
    ).array(),
  )
    .or('null')
    .describe('A list of viewers who were the top predictors; otherwise, **null** if none.'),
  color: type("'BLUE' | 'PINK'").describe(
    'The color that visually identifies this outcome in the UX. Possible values are:  \n  \n* BLUE\n* PINK\n  \nIf the number of outcomes is two, the color is BLUE for the first outcome and PINK for the second outcome. If there are more than two outcomes, the color is BLUE for all outcomes.',
  ),
})

export type PredictionOutcome = typeof PredictionOutcomeSchema.infer

export const PredictionSchema = type({
  id: type('string').describe('An ID that identifies this prediction.'),
  broadcaster_id: type('string').describe(
    'An ID that identifies the broadcaster that created the prediction.',
  ),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  title: type('string').describe(
    'The question that the prediction asks. For example, _Will I finish this entire pizza?_',
  ),
  winning_outcome_id: type('string | null').describe(
    'The ID of the winning outcome. Is **null** unless `status` is RESOLVED.',
  ),
  outcomes: type(PredictionOutcomeSchema)
    .array()
    .describe('The list of possible outcomes for the prediction.'),
  prediction_window: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of time (in seconds) that the prediction will run for.',
  ),
  status: type("'ACTIVE' | 'CANCELED' | 'LOCKED' | 'RESOLVED'").describe(
    'The prediction’s status. Valid values are:  \n  \n* ACTIVE — The Prediction is running and viewers can make predictions.\n* CANCELED — The broadcaster canceled the Prediction and refunded the Channel Points to the participants.\n* LOCKED — The broadcaster locked the Prediction, which means viewers can no longer make predictions.\n* RESOLVED — The winning outcome was determined and the Channel Points were distributed to the viewers who predicted the correct outcome.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time of when the Prediction began.'),
  ended_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The UTC date and time of when the Prediction ended. If `status` is ACTIVE, this is set to **null**.',
    ),
  locked_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The UTC date and time of when the Prediction was locked. If `status` is not LOCKED, this is set to **null**.',
    ),
})

export type Prediction = typeof PredictionSchema.infer

export const GetPredictionsResponseSchema = type({
  data: type(PredictionSchema)
    .array()
    .describe(
      'The broadcaster’s list of Channel Points Predictions. The list is sorted in descending ordered by when the prediction began (the most recent prediction is first). The list is empty if the broadcaster hasn’t created predictions.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetPredictionsResponse = typeof GetPredictionsResponseSchema.infer

export const CreatePredictionBodySchema = type({
  broadcaster_id: type('string').describe(
    'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
  ),
  title: type('string').describe(
    'The question that the broadcaster is asking. For example, _Will I finish this entire pizza?_ The title is limited to a maximum of 45 characters.',
  ),
  outcomes: type(
    type({
      title: type('string').describe(
        'The text of one of the outcomes that the viewer may select. The title is limited to a maximum of 25 characters.',
      ),
    }),
  )
    .array()
    .describe(
      'The list of possible outcomes that the viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 10 choices.',
    ),
  prediction_window: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of time (in seconds) that the prediction will run for. The minimum is 30 seconds and the maximum is 1800 seconds (30 minutes).',
  ),
})

export type CreatePredictionBody = typeof CreatePredictionBodySchema.infer

export const CreatePredictionResponseSchema = type({
  data: type(PredictionSchema)
    .array()
    .describe('A list that contains the single prediction that you created.'),
})

export type CreatePredictionResponse = typeof CreatePredictionResponseSchema.infer

export const EndPredictionBodySchema = type({
  broadcaster_id: type('string').describe(
    'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
  ),
  id: type('string').describe('The ID of the prediction to update.'),
  status: type("'RESOLVED' | 'CANCELED' | 'LOCKED'").describe(
    'The status to set the prediction to. Possible case-sensitive values are:  \n  \n* RESOLVED — The winning outcome is determined and the Channel Points are distributed to the viewers who predicted the correct outcome.\n* CANCELED — The broadcaster is canceling the prediction and sending refunds to the participants.\n* LOCKED — The broadcaster is locking the prediction, which means viewers may no longer make predictions.\n  \nThe broadcaster can update an active prediction to LOCKED, RESOLVED, or CANCELED; and update a locked prediction to RESOLVED or CANCELED.  \n  \nThe broadcaster has up to 24 hours after the prediction window closes to resolve the prediction. If not, Twitch sets the status to CANCELED and returns the points.',
  ),
  'winning_outcome_id?': type('string').describe(
    'The ID of the winning outcome. You must set this parameter if you set `status` to RESOLVED.',
  ),
})

export type EndPredictionBody = typeof EndPredictionBodySchema.infer

export const EndPredictionResponseSchema = type({
  data: type(PredictionSchema)
    .array()
    .describe('A list that contains the single prediction that you updated.'),
})

export type EndPredictionResponse = typeof EndPredictionResponseSchema.infer

export const StartARaidResponseSchema = type({
  data: type(
    type({
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The UTC date and time, in RFC3339 format, of when the raid was requested.'),
      is_mature: type('boolean').describe(
        '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the channel being raided contains mature content.',
      ),
    }),
  )
    .array()
    .describe('A list that contains a single object with information about the pending raid.'),
})

export type StartARaidResponse = typeof StartARaidResponseSchema.infer

export const ChannelStreamScheduleSegmentSchema = type({
  id: type('string').describe('An ID that identifies this broadcast segment.'),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the broadcast starts.'),
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the broadcast ends.'),
  title: type('string').describe('The broadcast segment’s title.'),
  canceled_until: type('string | null').describe(
    'Indicates whether the broadcaster canceled this segment of a recurring broadcast. If the broadcaster canceled this segment, this field is set to the same value that’s in the `end_time` field; otherwise, it’s set to **null**.',
  ),
  category: type({
    id: type('string').describe(
      'An ID that identifies the category that best represents the content that the broadcaster plans to stream. For example, the game’s ID if the broadcaster will play a game or the Just Chatting ID if the broadcaster will host a talk show.',
    ),
    name: type('string').describe(
      'The name of the category. For example, the game’s title if the broadcaster will play a game or Just Chatting if the broadcaster will host a talk show.',
    ),
  }).describe(
    'The type of content that the broadcaster plans to stream or **null** if not specified.',
  ),
  is_recurring: type('boolean').describe(
    'A Boolean value that determines whether the broadcast is part of a recurring series that streams at the same time each week or is a one-time broadcast. Is **true** if the broadcast is part of a recurring series.',
  ),
})

export type ChannelStreamScheduleSegment = typeof ChannelStreamScheduleSegmentSchema.infer

export const GetChannelStreamScheduleResponseSchema = type({
  data: type({
    segments: type(ChannelStreamScheduleSegmentSchema)
      .array()
      .describe('The list of broadcasts in the broadcaster’s streaming schedule.'),
    broadcaster_id: type('string').describe(
      'The ID of the broadcaster that owns the broadcast schedule.',
    ),
    broadcaster_name: type('string').describe('The broadcaster’s display name.'),
    broadcaster_login: type('string').describe('The broadcaster’s login name.'),
    vacation: type({
      start_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
      ),
      end_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
      ),
    }).describe(
      'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
    ),
    'pagination?': type({
      'cursor?': type('string').describe(
        'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
      ),
    }).describe(
      'The information used to page through a list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
    ),
  }).describe('The broadcaster’s streaming schedule.'),
})

export type GetChannelStreamScheduleResponse = typeof GetChannelStreamScheduleResponseSchema.infer

export const CreateChannelStreamScheduleSegmentBodySchema = type({
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2021-07-01T18:00:00Z).',
  ),
  timezone: type('string').describe(
    'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
  ),
  duration: type('string').describe(
    'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
  ),
  'is_recurring?': type('boolean').describe(
    'A Boolean value that determines whether the broadcast recurs weekly. Is **true** if the broadcast recurs weekly. Only partners and affiliates may add non-recurring broadcasts.',
  ),
  'category_id?': type('string').describe(
    'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
  ),
  'title?': type('string').describe(
    'The broadcast’s title. The title may contain a maximum of 140 characters.',
  ),
})

export type CreateChannelStreamScheduleSegmentBody =
  typeof CreateChannelStreamScheduleSegmentBodySchema.infer

export const CreateChannelStreamScheduleSegmentResponseSchema = type({
  data: type({
    segments: type(ChannelStreamScheduleSegmentSchema)
      .array()
      .describe('A list that contains the single broadcast segment that you added.'),
    broadcaster_id: type('string').describe(
      'The ID of the broadcaster that owns the broadcast schedule.',
    ),
    broadcaster_name: type('string').describe('The broadcaster’s display name.'),
    broadcaster_login: type('string').describe('The broadcaster’s login name.'),
    vacation: type({
      start_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
      ),
      end_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
      ),
    }).describe(
      'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
    ),
  }).describe('The broadcaster’s streaming scheduled.'),
})

export type CreateChannelStreamScheduleSegmentResponse =
  typeof CreateChannelStreamScheduleSegmentResponseSchema.infer

export const UpdateChannelStreamScheduleSegmentBodySchema = type({
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2022-08-02T06:00:00Z).  \n  \n**NOTE**: Only partners and affiliates may update a broadcast’s start time and only for non-recurring segments.',
  ),
  'duration?': type('string').describe(
    'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
  ),
  'category_id?': type('string').describe(
    'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
  ),
  'title?': type('string').describe(
    'The broadcast’s title. The title may contain a maximum of 140 characters.',
  ),
  'is_canceled?': type('boolean').describe(
    'A Boolean value that indicates whether the broadcast is canceled. Set to **true** to cancel the segment.  \n  \n**NOTE**: For recurring segments, the API cancels the first segment after the current UTC date and time and not the specified segment (unless the specified segment is the next segment after the current UTC date and time).',
  ),
  'timezone?': type('string').describe(
    'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
  ),
})

export type UpdateChannelStreamScheduleSegmentBody =
  typeof UpdateChannelStreamScheduleSegmentBodySchema.infer

export const UpdateChannelStreamScheduleSegmentResponseSchema = type({
  data: type({
    segments: type(ChannelStreamScheduleSegmentSchema)
      .array()
      .describe('A list that contains the single broadcast segment that you updated.'),
    broadcaster_id: type('string').describe(
      'The ID of the broadcaster that owns the broadcast schedule.',
    ),
    broadcaster_name: type('string').describe('The broadcaster’s display name.'),
    broadcaster_login: type('string').describe('The broadcaster’s login name.'),
    vacation: type({
      start_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
      ),
      end_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
      ),
    }).describe(
      'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
    ),
  }).describe('The broadcaster’s streaming scheduled.'),
})

export type UpdateChannelStreamScheduleSegmentResponse =
  typeof UpdateChannelStreamScheduleSegmentResponseSchema.infer

export const CategorySchema = type({
  box_art_url: type('string').describe(
    'A URL to an image of the game’s box art or streaming category.',
  ),
  name: type('string').describe('The name of the game or category.'),
  id: type('string').describe('An ID that uniquely identifies the game or category.'),
})

export type Category = typeof CategorySchema.infer

export const SearchCategoriesResponseSchema = type({
  data: type(CategorySchema)
    .array()
    .describe(
      'The list of games or categories that match the query. The list is empty if there are no matches.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type SearchCategoriesResponse = typeof SearchCategoriesResponseSchema.infer

export const ChannelSchema = type({
  broadcaster_language: type('string').describe(
    'The ISO 639-1 two-letter language code of the language used by the broadcaster. For example, _en_ for English. If the broadcaster uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang), the value is _other_.',
  ),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  display_name: type('string').describe('The broadcaster’s display name.'),
  game_id: type('string').describe(
    'The ID of the game that the broadcaster is playing or last played.',
  ),
  game_name: type('string').describe(
    'The name of the game that the broadcaster is playing or last played.',
  ),
  id: type('string').describe(
    'An ID that uniquely identifies the channel (this is the broadcaster’s ID).',
  ),
  is_live: type('boolean').describe(
    'A Boolean value that determines whether the broadcaster is streaming live. Is **true** if the broadcaster is streaming live; otherwise, **false**.',
  ),
  tag_ids: type('string[]').describe(
    '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
  ),
  tags: type('string[]').describe('The tags applied to the channel.'),
  thumbnail_url: type('string').describe(
    'A URL to a thumbnail of the broadcaster’s profile image.',
  ),
  title: type('string').describe(
    'The stream’s title. Is an empty string if the broadcaster didn’t set it.',
  ),
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC date and time (in RFC3339 format) of when the broadcaster started streaming. The string is empty if the broadcaster is not streaming live.',
  ),
})

export type Channel = typeof ChannelSchema.infer

export const SearchChannelsResponseSchema = type({
  data: type(ChannelSchema)
    .array()
    .describe(
      'The list of channels that match the query. The list is empty if there are no matches.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type SearchChannelsResponse = typeof SearchChannelsResponseSchema.infer

export const GetStreamKeyResponseSchema = type({
  data: type(type({ stream_key: type('string').describe('The channel’s stream key.') }))
    .array()
    .describe('A list that contains the channel’s stream key.'),
})

export type GetStreamKeyResponse = typeof GetStreamKeyResponseSchema.infer

export const StreamSchema = type({
  id: type('string').describe(
    'An ID that identifies the stream. You can use this ID later to look up the video on demand (VOD).',
  ),
  user_id: type('string').describe('The ID of the user that’s broadcasting the stream.'),
  user_login: type('string').describe('The user’s login name.'),
  user_name: type('string').describe('The user’s display name.'),
  game_id: type('string').describe('The ID of the category or game being played.'),
  game_name: type('string').describe('The ID of the category or game being played.'),
  type: type("'live'").describe(
    'The type of stream. Possible values are:  \n  \n* live\n  \nIf an error occurs, this field is set to an empty string.',
  ),
  title: type('string').describe('The stream’s title. Is an empty string if not set.'),
  viewer_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of users watching the stream.',
  ),
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the broadcast began.'),
  language: type('string').describe(
    'The language that the stream uses. This is an ISO 639-1 two-letter language code or _other_ if the stream uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang).',
  ),
  thumbnail_url: type('string').describe(
    'A URL to an image of a frame from the last 5 minutes of the stream. Replace the width and height placeholders in the URL (`{width}x{height}`) with the size of the image you want, in pixels.',
  ),
  tag_ids: type('string[]').describe(
    '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
  ),
  tags: type('string[]').describe('The tags applied to the stream.'),
  is_mature: type('boolean').describe(
    '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the stream is meant for mature audiences.',
  ),
})

export type Stream = typeof StreamSchema.infer

export const GetStreamsResponseSchema = type({
  data: type(StreamSchema).array().describe('The list of streams.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
    ),
  }).describe(
    'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetStreamsResponse = typeof GetStreamsResponseSchema.infer

export const GetFollowedStreamsResponseSchema = type({
  data: type(StreamSchema)
    .array()
    .describe(
      'The list of live streams of broadcasters that the specified user follows. The list is in descending order by the number of viewers watching the stream. Because viewers come and go during a stream, it’s possible to find duplicate or missing streams in the list as you page through the results. The list is empty if none of the followed broadcasters are streaming live.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
    ),
  }).describe(
    'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetFollowedStreamsResponse = typeof GetFollowedStreamsResponseSchema.infer

export const CreateStreamMarkerBodySchema = type({
  user_id: type('string').describe(
    'The ID of the broadcaster that’s streaming content. This ID must match the user ID in the access token or the user in the access token must be one of the broadcaster’s editors.',
  ),
  'description?': type('string').describe(
    'A short description of the marker to help the user remember why they marked the location. The maximum length of the description is 140 characters.',
  ),
})

export type CreateStreamMarkerBody = typeof CreateStreamMarkerBodySchema.infer

export const StreamMarkerCreatedSchema = type({
  id: type('string').describe('An ID that identifies this marker.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the user created the marker.'),
  position_seconds: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The relative offset (in seconds) of the marker from the beginning of the stream.',
  ),
  description: type('string').describe(
    'A description that the user gave the marker to help them remember why they marked the location.',
  ),
})

export type StreamMarkerCreated = typeof StreamMarkerCreatedSchema.infer

export const CreateStreamMarkerResponseSchema = type({
  data: type(StreamMarkerCreatedSchema)
    .array()
    .describe('A list that contains the single marker that you added.'),
})

export type CreateStreamMarkerResponse = typeof CreateStreamMarkerResponseSchema.infer

export const StreamMarkersSchema = type({
  user_id: type('string').describe('The ID of the user that created the marker.'),
  user_name: type('string').describe('The user’s display name.'),
  user_login: type('string').describe('The user’s login name.'),
  videos: type(
    type({
      video_id: type('string').describe('An ID that identifies this video.'),
      markers: type(
        type({
          id: type('string').describe('An ID that identifies this marker.'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The UTC date and time (in RFC3339 format) of when the user created the marker.',
          ),
          description: type('string').describe(
            'The description that the user gave the marker to help them remember why they marked the location. Is an empty string if the user didn’t provide one.',
          ),
          position_seconds: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'The relative offset (in seconds) of the marker from the beginning of the stream.',
          ),
          url: type('string').describe('A URL that opens the video in Twitch Highlighter.'),
        }),
      )
        .array()
        .describe(
          'The list of markers in this video. The list in ascending order by when the marker was created.',
        ),
    }),
  )
    .array()
    .describe('A list of videos that contain markers. The list contains a single video.'),
})

export type StreamMarkers = typeof StreamMarkersSchema.infer

export const GetStreamMarkersResponseSchema = type({
  data: type(StreamMarkersSchema)
    .array()
    .describe('The list of markers grouped by the user that created the marks.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
    ),
  }).describe(
    'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetStreamMarkersResponse = typeof GetStreamMarkersResponseSchema.infer

export const BroadcasterSubscriptionSchema = type({
  broadcaster_id: type('string').describe('An ID that identifies the broadcaster.'),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  gifter_id: type('string').describe(
    'The ID of the user that gifted the subscription to the user. Is an empty string if `is_gift` is **false**.',
  ),
  gifter_login: type('string').describe(
    'The gifter’s login name. Is an empty string if `is_gift` is **false**.',
  ),
  gifter_name: type('string').describe(
    'The gifter’s display name. Is an empty string if `is_gift` is **false**.',
  ),
  is_gift: type('boolean').describe(
    'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
  ),
  plan_name: type('string').describe('The name of the subscription.'),
  tier: type("'1000' | '2000' | '3000'").describe(
    'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
  ),
  user_id: type('string').describe('An ID that identifies the subscribing user.'),
  user_name: type('string').describe('The user’s display name.'),
  user_login: type('string').describe('The user’s login name.'),
})

export type BroadcasterSubscription = typeof BroadcasterSubscriptionSchema.infer

export const GetBroadcasterSubscriptionsResponseSchema = type({
  data: type(BroadcasterSubscriptionSchema)
    .array()
    .describe(
      'The list of users that subscribe to the broadcaster. The list is empty if the broadcaster has no subscribers.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next or previous page of results. Use the cursor to set the request’s _after_ or _before_ query parameter depending on whether you’re paging forwards or backwards.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
  points: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The current number of subscriber points earned by this broadcaster. Points are based on the subscription tier of each user that subscribes to this broadcaster. For example, a Tier 1 subscription is worth 1 point, Tier 2 is worth 2 points, and Tier 3 is worth 6 points. The number of points determines the number of emote slots that are unlocked for the broadcaster (see [Subscriber Emote Slots](https://help.twitch.tv/s/article/subscriber-emote-guide#emoteslots)).  \n  \nIf the `user_id` query parameter is used, this field will be null.',
  ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of users that subscribe to this broadcaster.  \n  \nIf the `user_id` query parameter is used, this field will be null.',
  ),
})

export type GetBroadcasterSubscriptionsResponse =
  typeof GetBroadcasterSubscriptionsResponseSchema.infer

export const UserSubscriptionSchema = type({
  broadcaster_id: type('string').describe('An ID that identifies the broadcaster.'),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  'gifter_id?': type('string').describe(
    'The ID of the user that gifted the subscription. The object includes this field only if `is_gift` is **true**.',
  ),
  'gifter_login?': type('string').describe(
    'The gifter’s login name. The object includes this field only if `is_gift` is **true**.',
  ),
  'gifter_name?': type('string').describe(
    'The gifter’s display name. The object includes this field only if `is_gift` is **true**.',
  ),
  is_gift: type('boolean').describe(
    'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
  ),
  tier: type("'1000' | '2000' | '3000'").describe(
    'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
  ),
})

export type UserSubscription = typeof UserSubscriptionSchema.infer

export const CheckUserSubscriptionResponseSchema = type({
  data: type(UserSubscriptionSchema)
    .array()
    .describe(
      'A list that contains a single object with information about the user’s subscription.',
    ),
})

export type CheckUserSubscriptionResponse = typeof CheckUserSubscriptionResponseSchema.infer

export const StreamTagSchema = type({
  tag_id: type('string').describe('An ID that identifies this tag.'),
  is_auto: type('boolean').describe(
    'A Boolean value that determines whether the tag is an automatic tag. An automatic tag is one that Twitch adds to the stream. Broadcasters may not add automatic tags to their channel. The value is **true** if the tag is an automatic tag; otherwise, **false**.',
  ),
  localization_names: type({ '[string]': 'string' }).describe(
    'A dictionary that contains the localized names of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized name.',
  ),
  localization_descriptions: type({ '[string]': 'string' }).describe(
    'A dictionary that contains the localized descriptions of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized description.',
  ),
})

export type StreamTag = typeof StreamTagSchema.infer

export const GetAllStreamTagsResponseSchema = type({
  data: type(StreamTagSchema)
    .array()
    .describe('The list of stream tags that the broadcaster can apply to their channel.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forwards through the results.',
    ),
  }).describe(
    'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetAllStreamTagsResponse = typeof GetAllStreamTagsResponseSchema.infer

export const GetStreamTagsResponseSchema = type({
  data: type(StreamTagSchema)
    .array()
    .describe(
      'The list of stream tags. The list is empty if the broadcaster or Twitch hasn’t added tags to the broadcaster’s channel.',
    ),
})

export type GetStreamTagsResponse = typeof GetStreamTagsResponseSchema.infer

export const ChannelTeamSchema = type({
  broadcaster_id: type('string').describe('An ID that identifies the broadcaster.'),
  broadcaster_login: type('string').describe('The broadcaster’s login name.'),
  broadcaster_name: type('string').describe('The broadcaster’s display name.'),
  background_image_url: type('string | null').describe(
    'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
  ),
  banner: type('string | null').describe(
    'A URL to the team’s banner. This field is **null** if the team does not have a banner set.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the team was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of the last time the team was updated.'),
  info: type('string').describe(
    'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
  ),
  thumbnail_url: type('string').describe('A URL to a thumbnail image of the team’s logo.'),
  team_name: type('string').describe('The team’s name.'),
  team_display_name: type('string').describe('The team’s display name.'),
  id: type('string').describe('An ID that identifies the team.'),
})

export type ChannelTeam = typeof ChannelTeamSchema.infer

export const GetChannelTeamsResponseSchema = type({
  data: type(ChannelTeamSchema)
    .array()
    .describe(
      'The list of teams that the broadcaster is a member of. Returns an empty array if the broadcaster is not a member of a team.',
    ),
})

export type GetChannelTeamsResponse = typeof GetChannelTeamsResponseSchema.infer

export const TeamSchema = type({
  users: type(
    type({
      user_id: type('string').describe('An ID that identifies the team member.'),
      user_login: type('string').describe('The team member’s login name.'),
      user_name: type('string').describe('The team member’s display name.'),
    }),
  )
    .array()
    .describe('The list of team members.'),
  background_image_url: type('string | null').describe(
    'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
  ),
  banner: type('string | null').describe(
    'A URL to the team’s banner. This field is **null** if the team does not have a banner image set.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of when the team was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date and time (in RFC3339 format) of the last time the team was updated.'),
  info: type('string').describe(
    'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
  ),
  thumbnail_url: type('string').describe('A URL to a thumbnail image of the team’s logo.'),
  team_name: type('string').describe('The team’s name.'),
  team_display_name: type('string').describe('The team’s display name.'),
  id: type('string').describe('An ID that identifies the team.'),
})

export type Team = typeof TeamSchema.infer

export const GetTeamsResponseSchema = type({
  data: type(TeamSchema)
    .array()
    .describe('A list that contains the single team that you requested.'),
})

export type GetTeamsResponse = typeof GetTeamsResponseSchema.infer

export const UserSchema = type({
  id: type('string').describe('An ID that identifies the user.'),
  login: type('string').describe("The user's login name."),
  display_name: type('string').describe("The user's display name."),
  type: type("'admin' | 'global_mod' | 'staff' | ''").describe(
    'The type of user. Possible values are:  \n  \n* admin — Twitch administrator\n* global\\_mod\n* staff — Twitch staff\n* "" — Normal user',
  ),
  broadcaster_type: type("'affiliate' | 'partner' | ''").describe(
    'The type of broadcaster. Possible values are:  \n  \n* affiliate — An [affiliate broadcaster](https://help.twitch.tv/s/article/joining-the-affiliate-program)\n* partner — A [partner broadcaster](https://help.twitch.tv/s/article/partner-program-overview)\n* "" — A normal broadcaster',
  ),
  description: type('string').describe("The user's description of their channel."),
  profile_image_url: type('string').describe("A URL to the user's profile image."),
  offline_image_url: type('string').describe("A URL to the user's offline image."),
  view_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of times the user\'s channel has been viewed.  \n  \n**NOTE**: This field has been deprecated (see [Get Users API endpoint – "view\\_count" deprecation](https://discuss.dev.twitch.tv/t/get-users-api-endpoint-view-count-deprecation/37777)). Any data in this field is not valid and should not be used.',
  ),
  'email?': type('string').describe(
    "The user's verified email address. The object includes this field only if the user access token includes the **user:read:email** scope.  \n  \nIf the request contains more than one user, only the user associated with the access token that provided consent will include an email address — the email address for all other users will be empty.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The UTC date and time that the user's account was created. The timestamp is in RFC3339 format.",
  ),
})

export type User = typeof UserSchema.infer

export const GetUsersResponseSchema = type({
  data: type(UserSchema).array().describe('The list of users.'),
})

export type GetUsersResponse = typeof GetUsersResponseSchema.infer

export const UpdateUserResponseSchema = type({
  data: type(UserSchema).array().describe('A list contains the single user that you updated.'),
})

export type UpdateUserResponse = typeof UpdateUserResponseSchema.infer

export const GetAuthorizationByUserResponseSchema = type({
  data: type(
    type({
      user_id: type('string').describe('The user’s ID.'),
      user_name: type('string').describe('The user’s display name.'),
      user_login: type('string').describe('The user’s login name.'),
      scopes: type(
        type.enumerated(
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
        ),
      )
        .array()
        .describe('An array of all the scopes the user has granted to the client ID.'),
      has_authorized: type('boolean').describe(
        'A boolean indicating whether or not the specified user has authorized this application.',
      ),
    }),
  )
    .array()
    .describe('List of users and their authorized scopes.'),
})

export type GetAuthorizationByUserResponse = typeof GetAuthorizationByUserResponseSchema.infer

export const UserBlockListSchema = type({
  user_id: type('string').describe('An ID that identifies the blocked user.'),
  user_login: type('string').describe('The blocked user’s login name.'),
  display_name: type('string').describe('The blocked user’s display name.'),
})

export type UserBlockList = typeof UserBlockListSchema.infer

export const GetUserBlockListResponseSchema = type({
  data: type(UserBlockListSchema)
    .array()
    .describe(
      'The list of blocked users. The list is in descending order by when the user was blocked.',
    ),
  'pagination?': type({
    'cursor?': type('string').describe(
      'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetUserBlockListResponse = typeof GetUserBlockListResponseSchema.infer

export const UserExtensionSchema = type({
  id: type('string').describe('An ID that identifies the extension.'),
  version: type('string').describe("The extension's version."),
  name: type('string').describe("The extension's name."),
  can_activate: type('boolean').describe(
    'A Boolean value that determines whether the extension is configured and can be activated. Is **true** if the extension is configured and can be activated.',
  ),
  type: type("'component' | 'mobile' | 'overlay' | 'panel'")
    .array()
    .describe(
      'The extension types that you can activate for this extension. Possible values are:  \n  \n* component\n* mobile\n* overlay\n* panel',
    ),
})

export type UserExtension = typeof UserExtensionSchema.infer

export const GetUserExtensionsResponseSchema = type({
  data: type(UserExtensionSchema)
    .array()
    .describe('The list of extensions that the user has installed.'),
})

export type GetUserExtensionsResponse = typeof GetUserExtensionsResponseSchema.infer

export const UserExtensionPanelSchema = type({
  active: type('boolean').describe(
    'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
  ),
  'id?': type('string').describe('An ID that identifies the extension.'),
  'version?': type('string').describe('The extension’s version.'),
  'name?': type('string').describe('The extension’s name.'),
})

export type UserExtensionPanel = typeof UserExtensionPanelSchema.infer

export const UserExtensionPanelUpdateSchema = type({
  active: type('boolean').describe(
    'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
  ),
  'id?': type('string').describe('An ID that identifies the extension.'),
  'version?': type('string').describe('The extension’s version.'),
})

export type UserExtensionPanelUpdate = typeof UserExtensionPanelUpdateSchema.infer

export const UserExtensionOverlaySchema = type({
  active: type('boolean').describe(
    'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
  ),
  'id?': type('string').describe('An ID that identifies the extension.'),
  'version?': type('string').describe('The extension’s version.'),
  'name?': type('string').describe('The extension’s name.'),
})

export type UserExtensionOverlay = typeof UserExtensionOverlaySchema.infer

export const UserExtensionOverlayUpdateSchema = type({
  active: type('boolean').describe(
    'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
  ),
  'id?': type('string').describe('An ID that identifies the extension.'),
  'version?': type('string').describe('The extension’s version.'),
})

export type UserExtensionOverlayUpdate = typeof UserExtensionOverlayUpdateSchema.infer

export const UserExtensionComponentSchema = type({
  active: type('boolean').describe(
    'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
  ),
  'id?': type('string').describe('An ID that identifies the extension.'),
  'version?': type('string').describe('The extension’s version.'),
  'name?': type('string').describe('The extension’s name.'),
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The x-coordinate where the extension is placed.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The y-coordinate where the extension is placed.',
  ),
})

export type UserExtensionComponent = typeof UserExtensionComponentSchema.infer

export const UserExtensionComponentUpdateSchema = type({
  active: type('boolean').describe(
    'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
  ),
  'id?': type('string').describe('An ID that identifies the extension.'),
  'version?': type('string').describe('The extension’s version.'),
  'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The x-coordinate where the extension is placed.',
  ),
  'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The y-coordinate where the extension is placed.',
  ),
})

export type UserExtensionComponentUpdate = typeof UserExtensionComponentUpdateSchema.infer

export const GetUserActiveExtensionsResponseSchema = type({
  'data?': type({
    'panel?': type({ '[string]': UserExtensionPanelSchema }).describe(
      'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
    ),
    'overlay?': type({ '[string]': UserExtensionOverlaySchema }).describe(
      'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
    ),
    'component?': type({ '[string]': UserExtensionComponentSchema }).describe(
      'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
    ),
  }).describe('The active extensions that the broadcaster has installed.'),
})

export type GetUserActiveExtensionsResponse = typeof GetUserActiveExtensionsResponseSchema.infer

export const UpdateUserExtensionsBodySchema = type({
  data: type({
    'panel?': type({ '[string]': UserExtensionPanelUpdateSchema }),
    'overlay?': type({ '[string]': UserExtensionOverlayUpdateSchema }),
    'component?': type({ '[string]': UserExtensionComponentUpdateSchema }),
  }).describe(
    'The extensions to update. The `data` field is a dictionary of extension types. The dictionary’s possible keys are: panel, overlay, or component. The key’s value is a dictionary of extensions.  \n  \nFor the extension’s dictionary, the key is a sequential number beginning with 1\\. For panel and overlay extensions, the key’s value is an object that contains the following fields: `active` (true/false), `id` (the extension’s ID), and `version` (the extension’s version).  \n  \nFor component extensions, the key’s value includes the above fields plus the `x` and `y` fields, which identify the coordinate where the extension is placed.',
  ),
})

export type UpdateUserExtensionsBody = typeof UpdateUserExtensionsBodySchema.infer

export const UpdateUserExtensionsResponseSchema = type({
  data: type({
    panel: type({ '[string]': UserExtensionPanelSchema }).describe(
      'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
    ),
    overlay: type({ '[string]': UserExtensionOverlaySchema }).describe(
      'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
    ),
    component: type({ '[string]': UserExtensionComponentSchema }).describe(
      'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
    ),
  }).describe('The extensions that the broadcaster updated.'),
})

export type UpdateUserExtensionsResponse = typeof UpdateUserExtensionsResponseSchema.infer

export const VideoSchema = type({
  id: type('string').describe('An ID that identifies the video.'),
  stream_id: type('string | null').describe(
    'The ID of the stream that the video originated from if the video\'s type is "archive;" otherwise, **null**.',
  ),
  user_id: type('string').describe('The ID of the broadcaster that owns the video.'),
  user_login: type('string').describe("The broadcaster's login name."),
  user_name: type('string').describe("The broadcaster's display name."),
  title: type('string').describe("The video's title."),
  description: type('string').describe("The video's description."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time, in UTC, of when the video was created. The timestamp is in RFC3339 format.',
  ),
  published_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time, in UTC, of when the video was published. The timestamp is in RFC3339 format.',
  ),
  url: type('string').describe("The video's URL."),
  thumbnail_url: type('string').describe(
    'A URL to a thumbnail image of the video. Before using the URL, you must replace the `%{width}` and `%{height}` placeholders with the width and height of the thumbnail you want returned. Due to current limitations, `${width}` must be 320 and `${height}` must be 180.',
  ),
  viewable: type('string').describe("The video's viewable state. Always set to **public**."),
  view_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of times that users have watched the video.',
  ),
  language: type('string').describe(
    'The ISO 639-1 two-letter language code that the video was broadcast in. For example, the language code is DE if the video was broadcast in German. For a list of supported languages, see [Supported Stream Language](https://help.twitch.tv/s/article/languages-on-twitch#streamlang). The language value is "other" if the video was broadcast in a language not in the list of supported languages.',
  ),
  type: type("'archive' | 'highlight' | 'upload'").describe(
    "The video's type. Possible values are:  \n  \n* archive — An on-demand video (VOD) of one of the broadcaster's past streams.\n* highlight — A highlight reel of one of the broadcaster's past streams. See [Creating Highlights](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n* upload — A video that the broadcaster uploaded to their video library. See Upload under [Video Producer](https://help.twitch.tv/s/article/video-on-demand?language=en%5FUS#videoproducer).",
  ),
  duration: type('string').describe(
    "The video's length in ISO 8601 duration format. For example, 3m21s represents 3 minutes, 21 seconds.",
  ),
  muted_segments: type(
    type(
      type({
        duration: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The duration of the muted segment, in seconds.',
        ),
        offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The offset, in seconds, from the beginning of the video to where the muted segment begins.',
        ),
      }),
    ).array(),
  )
    .or('null')
    .describe('The segments that Twitch Audio Recognition muted; otherwise, **null**.'),
})

export type Video = typeof VideoSchema.infer

export const GetVideosResponseSchema = type({
  data: type(VideoSchema)
    .array()
    .describe('The list of published videos that match the filter criteria.'),
  'pagination?': type({
    'cursor?': type('string').describe(
      "The cursor used to get the next page of results. Use the cursor to set the request's _after_ or _before_ query parameter depending on whether you're paging forwards or backwards through the results.",
    ),
  }).describe(
    'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
  ),
})

export type GetVideosResponse = typeof GetVideosResponseSchema.infer

export const DeleteVideosResponseSchema = type({
  data: type('string[]').describe('The list of IDs of the videos that were deleted.'),
})

export type DeleteVideosResponse = typeof DeleteVideosResponseSchema.infer

export const SendWhisperBodySchema = type({
  message: type('string').describe(
    "The whisper message to send. The message must not be empty.  \n  \nThe maximum message lengths are:  \n  \n* 500 characters if the user you're sending the message to hasn't whispered you before.\n* 10,000 characters if the user you're sending the message to has whispered you before.\n  \nMessages that exceed the maximum length are truncated.",
  ),
})

export type SendWhisperBody = typeof SendWhisperBodySchema.infer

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
  json: { '~standard': StartCommercialBodySchema['~standard'] },
  response: { '~standard': StartCommercialResponseSchema['~standard'] },
})

export const getChannelsAdsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetAdScheduleResponseSchema['~standard'] },
})

export const postChannelsAdsScheduleSnoozeHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': SnoozeNextAdResponseSchema['~standard'] },
})

export const getChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetChannelInformationResponseSchema['~standard'] },
})

export const patchChannelsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  json: { '~standard': ModifyChannelInformationBodySchema['~standard'] },
})

export const getChannelsEditorsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetChannelEditorsResponseSchema['~standard'] },
})

export const getChannelsFollowedHandler = defineHandler({
  query: {
    '~standard': type({
      user_id: 'string',
      'broadcaster_id?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFollowedChannelsResponseSchema['~standard'] },
})

export const getChannelsFollowersHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': 'string',
      broadcaster_id: 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetChannelFollowersResponseSchema['~standard'] },
})

export const getChannelsVipsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      broadcaster_id: 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetVIPsResponseSchema['~standard'] },
})

export const postChannelsVipsHandler = defineHandler({
  query: { '~standard': type({ user_id: 'string', broadcaster_id: 'string' })['~standard'] },
})

export const deleteChannelsVipsHandler = defineHandler({
  query: { '~standard': type({ user_id: 'string', broadcaster_id: 'string' })['~standard'] },
})

export const getAnalyticsExtensionsHandler = defineHandler({
  query: {
    '~standard': type({
      'extension_id?': 'string',
      'type?': "'overview_v2'",
      'started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ended_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetExtensionAnalyticsResponseSchema['~standard'] },
})

export const getAnalyticsGamesHandler = defineHandler({
  query: {
    '~standard': type({
      'game_id?': 'string',
      'type?': "'overview_v2'",
      'started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ended_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetGameAnalyticsResponseSchema['~standard'] },
})

export const getBitsLeaderboardHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'period?': "'day' | 'week' | 'month' | 'year' | 'all'",
      'started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetBitsLeaderboardResponseSchema['~standard'] },
})

export const getBitsCheermotesHandler = defineHandler({
  query: { '~standard': type({ 'broadcaster_id?': 'string' })['~standard'] },
  response: { '~standard': GetCheermotesResponseSchema['~standard'] },
})

export const getBitsCustomPowerUpsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetCustomPowerUpResponseSchema['~standard'] },
})

export const getBitsExtensionsHandler = defineHandler({
  query: {
    '~standard': type({
      'should_include_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetExtensionBitsProductsResponseSchema['~standard'] },
})

export const putBitsExtensionsHandler = defineHandler({
  json: { '~standard': UpdateExtensionBitsProductBodySchema['~standard'] },
  response: { '~standard': UpdateExtensionBitsProductResponseSchema['~standard'] },
})

export const getExtensionsTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      extension_id: 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetExtensionTransactionsResponseSchema['~standard'] },
})

export const getExtensionsConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({
      'broadcaster_id?': 'string',
      extension_id: 'string',
      segment: "'broadcaster' | 'developer' | 'global'",
    })['~standard'],
  },
  response: { '~standard': GetExtensionConfigurationSegmentResponseSchema['~standard'] },
})

export const putExtensionsConfigurationsHandler = defineHandler({
  json: { '~standard': SetExtensionConfigurationSegmentBodySchema['~standard'] },
})

export const putExtensionsRequiredConfigurationHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  json: { '~standard': SetExtensionRequiredConfigurationBodySchema['~standard'] },
})

export const postExtensionsPubsubHandler = defineHandler({
  json: { '~standard': SendExtensionPubSubMessageBodySchema['~standard'] },
})

export const getExtensionsLiveHandler = defineHandler({
  query: {
    '~standard': type({
      extension_id: 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetExtensionLiveChannelsResponseSchema['~standard'] },
})

export const getExtensionsJwtSecretsHandler = defineHandler({
  response: { '~standard': GetExtensionSecretsResponseSchema['~standard'] },
})

export const postExtensionsJwtSecretsHandler = defineHandler({
  query: {
    '~standard': type({
      extension_id: 'string',
      'delay?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CreateExtensionSecretResponseSchema['~standard'] },
})

export const postExtensionsChatHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  json: { '~standard': SendExtensionChatMessageBodySchema['~standard'] },
})

export const getExtensionsHandler = defineHandler({
  query: {
    '~standard': type({ extension_id: 'string', 'extension_version?': 'string' })['~standard'],
  },
  response: { '~standard': GetExtensionsResponseSchema['~standard'] },
})

export const getExtensionsReleasedHandler = defineHandler({
  query: {
    '~standard': type({ extension_id: 'string', 'extension_version?': 'string' })['~standard'],
  },
  response: { '~standard': GetReleasedExtensionsResponseSchema['~standard'] },
})

export const getChannelPointsCustomRewardsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'only_manageable_rewards?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': GetCustomRewardResponseSchema['~standard'] },
})

export const postChannelPointsCustomRewardsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  json: { '~standard': CreateCustomRewardsBodySchema['~standard'] },
  response: { '~standard': CreateCustomRewardsResponseSchema['~standard'] },
})

export const deleteChannelPointsCustomRewardsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', id: 'string' })['~standard'] },
})

export const patchChannelPointsCustomRewardsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', id: 'string' })['~standard'] },
  json: { '~standard': UpdateCustomRewardBodySchema['~standard'] },
  response: { '~standard': UpdateCustomRewardResponseSchema['~standard'] },
})

export const getChannelPointsCustomRewardsRedemptionsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      reward_id: 'string',
      'status?': "'CANCELED' | 'FULFILLED' | 'UNFULFILLED'",
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': "'OLDEST' | 'NEWEST'",
      'after?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GetCustomRewardRedemptionResponseSchema['~standard'] },
})

export const patchChannelPointsCustomRewardsRedemptionsHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      broadcaster_id: 'string',
      reward_id: 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateRedemptionStatusBodySchema['~standard'] },
  response: { '~standard': UpdateRedemptionStatusResponseSchema['~standard'] },
})

export const getCharityCampaignsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetCharityCampaignResponseSchema['~standard'] },
})

export const getCharityDonationsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCharityCampaignDonationsResponseSchema['~standard'] },
})

export const getChatChattersHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetChattersResponseSchema['~standard'] },
})

export const getChatEmotesHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetChannelEmotesResponseSchema['~standard'] },
})

export const getChatEmotesGlobalHandler = defineHandler({
  response: { '~standard': GetGlobalEmotesResponseSchema['~standard'] },
})

export const getChatEmotesSetHandler = defineHandler({
  query: {
    '~standard': type({
      emote_set_id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetEmoteSetsResponseSchema['~standard'] },
})

export const getChatBadgesHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetChannelChatBadgesResponseSchema['~standard'] },
})

export const getChatBadgesGlobalHandler = defineHandler({
  response: { '~standard': GetGlobalChatBadgesResponseSchema['~standard'] },
})

export const getChatSettingsHandler = defineHandler({
  query: {
    '~standard': type({ broadcaster_id: 'string', 'moderator_id?': 'string' })['~standard'],
  },
  response: { '~standard': GetChatSettingsResponseSchema['~standard'] },
})

export const patchChatSettingsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  json: { '~standard': UpdateChatSettingsBodySchema['~standard'] },
  response: { '~standard': UpdateChatSettingsResponseSchema['~standard'] },
})

export const getChatEmotesUserHandler = defineHandler({
  query: {
    '~standard': type({ user_id: 'string', 'after?': 'string', 'broadcaster_id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': GetUserEmotesResponseSchema['~standard'] },
})

export const postChatAnnouncementsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  json: { '~standard': SendChatAnnouncementBodySchema['~standard'] },
})

export const postChatShoutoutsHandler = defineHandler({
  query: {
    '~standard': type({
      from_broadcaster_id: 'string',
      to_broadcaster_id: 'string',
      moderator_id: 'string',
    })['~standard'],
  },
})

export const postChatMessagesHandler = defineHandler({
  json: { '~standard': SendChatMessageBodySchema['~standard'] },
  response: { '~standard': SendChatMessageResponseSchema['~standard'] },
})

export const getChatPinsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  response: { '~standard': GetPinnedChatMessageResponseSchema['~standard'] },
})

export const putChatPinsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      message_id: 'string',
      'duration_seconds?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteChatPinsHandler = defineHandler({
  query: {
    '~standard': type({ broadcaster_id: 'string', moderator_id: 'string', message_id: 'string' })[
      '~standard'
    ],
  },
})

export const patchChatPinsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      message_id: 'string',
      'duration_seconds?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getChatColorHandler = defineHandler({
  query: {
    '~standard': type({
      user_id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetUserChatColorResponseSchema['~standard'] },
})

export const putChatColorHandler = defineHandler({
  query: {
    '~standard': type({
      user_id: 'string',
      color:
        "'blue' | 'blue_violet' | 'cadet_blue' | 'chocolate' | 'coral' | 'dodger_blue' | 'firebrick' | 'golden_rod' | 'green' | 'hot_pink' | 'orange_red' | 'red' | 'sea_green' | 'spring_green' | 'yellow_green'",
    })['~standard'],
  },
})

export const getSharedChatSessionHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetSharedChatSessionResponseSchema['~standard'] },
})

export const getClipsHandler = defineHandler({
  query: {
    '~standard': type({
      'broadcaster_id?': 'string',
      'game_id?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ended_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'before?': 'string',
      'after?': 'string',
      'is_featured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetClipsResponseSchema['~standard'] },
})

export const postClipsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'title?': 'string',
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  response: { '~standard': CreateClipResponseSchema['~standard'] },
})

export const getClipsDownloadsHandler = defineHandler({
  query: {
    '~standard': type({
      editor_id: 'string',
      broadcaster_id: 'string',
      clip_id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetClipsDownloadResponseSchema['~standard'] },
})

export const postVideosClipsHandler = defineHandler({
  query: {
    '~standard': type({
      editor_id: 'string',
      broadcaster_id: 'string',
      vod_id: 'string',
      vod_offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      title: 'string',
    })['~standard'],
  },
  response: { '~standard': CreateClipFromVODResponseSchema['~standard'] },
})

export const getVideosHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'user_id?': 'string',
      'game_id?': 'string',
      'language?': 'string',
      'period?': "'all' | 'day' | 'month' | 'week'",
      'sort?': "'time' | 'trending' | 'views'",
      'type?': "'all' | 'archive' | 'highlight' | 'upload'",
      'first?': 'string',
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetVideosResponseSchema['~standard'] },
})

export const deleteVideosHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': DeleteVideosResponseSchema['~standard'] },
})

export const getEventsubConduitsHandler = defineHandler({
  response: { '~standard': GetConduitsResponseSchema['~standard'] },
})

export const postEventsubConduitsHandler = defineHandler({
  json: { '~standard': CreateConduitsBodySchema['~standard'] },
  response: { '~standard': CreateConduitsResponseSchema['~standard'] },
})

export const deleteEventsubConduitsHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchEventsubConduitsHandler = defineHandler({
  json: { '~standard': UpdateConduitsBodySchema['~standard'] },
  response: { '~standard': UpdateConduitsResponseSchema['~standard'] },
})

export const getEventsubConduitsShardsHandler = defineHandler({
  query: {
    '~standard': type({ conduit_id: 'string', 'status?': 'string', 'after?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': GetConduitShardsResponseSchema['~standard'] },
})

export const patchEventsubConduitsShardsHandler = defineHandler({
  json: { '~standard': UpdateConduitShardsBodySchema['~standard'] },
  response: { '~standard': UpdateConduitShardsResponseSchema['~standard'] },
})

export const getEventsubSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': type.enumerated(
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
      ),
      'type?': type.enumerated(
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
      ),
      'user_id?': 'string',
      'subscription_id?': 'string',
      'conduit_id?': 'string',
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEventSubSubscriptionsResponseSchema['~standard'] },
})

export const postEventsubSubscriptionsHandler = defineHandler({
  json: { '~standard': CreateEventSubSubscriptionBodySchema['~standard'] },
  response: { '~standard': CreateEventSubSubscriptionResponseSchema['~standard'] },
})

export const deleteEventsubSubscriptionsHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getContentClassificationLabelsHandler = defineHandler({
  query: { '~standard': type({ 'locale?': 'string' })['~standard'] },
  response: { '~standard': GetContentClassificationLabelsResponseSchema['~standard'] },
})

export const getEntitlementsDropsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'user_id?': 'string',
      'game_id?': 'string',
      'fulfillment_status?': "'CLAIMED' | 'FULFILLED'",
      'after?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GetDropsEntitlementsResponseSchema['~standard'] },
})

export const patchEntitlementsDropsHandler = defineHandler({
  json: { '~standard': UpdateDropsEntitlementsBodySchema['~standard'] },
  response: { '~standard': UpdateDropsEntitlementsResponseSchema['~standard'] },
})

export const getGamesTopHandler = defineHandler({
  query: {
    '~standard': type({
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTopGamesResponseSchema['~standard'] },
})

export const getGamesHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'igdb_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetGamesResponseSchema['~standard'] },
})

export const getGoalsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetCreatorGoalsResponseSchema['~standard'] },
})

export const getGuestStarChannelSettingsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  response: { '~standard': GetChannelGuestStarSettingsResponseSchema['~standard'] },
})

export const putGuestStarChannelSettingsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  json: { '~standard': UpdateChannelGuestStarSettingsBodySchema['~standard'] },
})

export const getGuestStarSessionHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  response: { '~standard': GetGuestStarSessionResponseSchema['~standard'] },
})

export const postGuestStarSessionHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': CreateGuestStarSessionResponseSchema['~standard'] },
})

export const deleteGuestStarSessionHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', session_id: 'string' })['~standard'] },
  response: { '~standard': EndGuestStarSessionResponseSchema['~standard'] },
})

export const getGuestStarInvitesHandler = defineHandler({
  query: {
    '~standard': type({ broadcaster_id: 'string', moderator_id: 'string', session_id: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': GetGuestStarInvitesResponseSchema['~standard'] },
})

export const postGuestStarInvitesHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      session_id: 'string',
      guest_id: 'string',
    })['~standard'],
  },
})

export const deleteGuestStarInvitesHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      session_id: 'string',
      guest_id: 'string',
    })['~standard'],
  },
})

export const postGuestStarSlotHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      session_id: 'string',
      guest_id: 'string',
      slot_id: 'string',
    })['~standard'],
  },
})

export const deleteGuestStarSlotHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      session_id: 'string',
      guest_id: 'string',
      slot_id: 'string',
      'should_reinvite_guest?': 'string',
    })['~standard'],
  },
})

export const patchGuestStarSlotHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      session_id: 'string',
      source_slot_id: 'string',
      'destination_slot_id?': 'string',
    })['~standard'],
  },
})

export const patchGuestStarSlotSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      session_id: 'string',
      slot_id: 'string',
      'is_audio_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_video_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_live?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'volume?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getHypetrainStatusHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetHypeTrainStatusResponseSchema['~standard'] },
})

export const postModerationEnforcementsStatusHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  json: { '~standard': CheckAutoModStatusBodySchema['~standard'] },
  response: { '~standard': CheckAutoModStatusResponseSchema['~standard'] },
})

export const postModerationAutomodMessageHandler = defineHandler({
  json: { '~standard': ManageHeldAutoModMessagesBodySchema['~standard'] },
})

export const getModerationAutomodSettingsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  response: { '~standard': GetAutoModSettingsResponseSchema['~standard'] },
})

export const putModerationAutomodSettingsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  json: { '~standard': UpdateAutoModSettingsBodySchema['~standard'] },
  response: { '~standard': UpdateAutoModSettingsResponseSchema['~standard'] },
})

export const getModerationBannedHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'user_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetBannedUsersResponseSchema['~standard'] },
})

export const postModerationBansHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  json: { '~standard': BanUserBodySchema['~standard'] },
  response: { '~standard': BanUserResponseSchema['~standard'] },
})

export const deleteModerationBansHandler = defineHandler({
  query: {
    '~standard': type({ broadcaster_id: 'string', moderator_id: 'string', user_id: 'string' })[
      '~standard'
    ],
  },
})

export const getModerationUnbanRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      status: 'string',
      'user_id?': 'string',
      'after?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GetUnbanRequestsResponseSchema['~standard'] },
})

export const patchModerationUnbanRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      unban_request_id: 'string',
      status: 'string',
      'resolution_text?': 'string',
    })['~standard'],
  },
  response: { '~standard': ResolveUnbanRequestsResponseSchema['~standard'] },
})

export const getModerationBlockedTermsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetBlockedTermsResponseSchema['~standard'] },
})

export const postModerationBlockedTermsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  json: { '~standard': AddBlockedTermBodySchema['~standard'] },
  response: { '~standard': AddBlockedTermResponseSchema['~standard'] },
})

export const deleteModerationBlockedTermsHandler = defineHandler({
  query: {
    '~standard': type({ broadcaster_id: 'string', moderator_id: 'string', id: 'string' })[
      '~standard'
    ],
  },
})

export const deleteModerationChatHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      moderator_id: 'string',
      'message_id?': 'string',
    })['~standard'],
  },
})

export const getModerationChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      user_id: 'string',
      'after?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GetModeratedChannelsResponseSchema['~standard'] },
})

export const getModerationModeratorsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'user_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': 'string',
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetModeratorsResponseSchema['~standard'] },
})

export const postModerationModeratorsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', user_id: 'string' })['~standard'] },
})

export const deleteModerationModeratorsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', user_id: 'string' })['~standard'] },
})

export const getModerationShieldModeHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  response: { '~standard': GetShieldModeStatusResponseSchema['~standard'] },
})

export const putModerationShieldModeHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  json: { '~standard': UpdateShieldModeStatusBodySchema['~standard'] },
  response: { '~standard': UpdateShieldModeStatusResponseSchema['~standard'] },
})

export const postModerationWarningsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  json: { '~standard': WarnChatUserBodySchema['~standard'] },
  response: { '~standard': WarnChatUserResponseSchema['~standard'] },
})

export const postModerationSuspiciousUsersHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', moderator_id: 'string' })['~standard'] },
  json: { '~standard': AddSuspiciousStatusToChatUserBodySchema['~standard'] },
  response: { '~standard': AddSuspiciousStatusToChatUserResponseSchema['~standard'] },
})

export const deleteModerationSuspiciousUsersHandler = defineHandler({
  query: {
    '~standard': type({ broadcaster_id: 'string', moderator_id: 'string', user_id: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': RemoveSuspiciousStatusFromChatUserResponseSchema['~standard'] },
})

export const getPollsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': 'string',
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPollsResponseSchema['~standard'] },
})

export const postPollsHandler = defineHandler({
  json: { '~standard': CreatePollBodySchema['~standard'] },
  response: { '~standard': CreatePollResponseSchema['~standard'] },
})

export const patchPollsHandler = defineHandler({
  json: { '~standard': EndPollBodySchema['~standard'] },
  response: { '~standard': EndPollResponseSchema['~standard'] },
})

export const getPredictionsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': 'string',
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPredictionsResponseSchema['~standard'] },
})

export const postPredictionsHandler = defineHandler({
  json: { '~standard': CreatePredictionBodySchema['~standard'] },
  response: { '~standard': CreatePredictionResponseSchema['~standard'] },
})

export const patchPredictionsHandler = defineHandler({
  json: { '~standard': EndPredictionBodySchema['~standard'] },
  response: { '~standard': EndPredictionResponseSchema['~standard'] },
})

export const postRaidsHandler = defineHandler({
  query: {
    '~standard': type({ 'from_broadcaster_id?': 'string', 'to_broadcaster_id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': StartARaidResponseSchema['~standard'] },
})

export const deleteRaidsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
})

export const getScheduleHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'utc_offset?': 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetChannelStreamScheduleResponseSchema['~standard'] },
})

export const getScheduleIcalendarHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
})

export const patchScheduleSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'is_vacation_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'vacation_start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'vacation_end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'timezone?': 'string',
    })['~standard'],
  },
})

export const postScheduleSegmentHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  json: { '~standard': CreateChannelStreamScheduleSegmentBodySchema['~standard'] },
  response: { '~standard': CreateChannelStreamScheduleSegmentResponseSchema['~standard'] },
})

export const deleteScheduleSegmentHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', id: 'string' })['~standard'] },
})

export const patchScheduleSegmentHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', id: 'string' })['~standard'] },
  json: { '~standard': UpdateChannelStreamScheduleSegmentBodySchema['~standard'] },
  response: { '~standard': UpdateChannelStreamScheduleSegmentResponseSchema['~standard'] },
})

export const getSearchCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchCategoriesResponseSchema['~standard'] },
})

export const getSearchChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'live_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchChannelsResponseSchema['~standard'] },
})

export const getStreamsKeyHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetStreamKeyResponseSchema['~standard'] },
})

export const getStreamsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'user_login?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'game_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'type?': "'all' | 'live'",
      'language?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'before?': 'string',
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetStreamsResponseSchema['~standard'] },
})

export const getStreamsFollowedHandler = defineHandler({
  query: {
    '~standard': type({
      user_id: 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFollowedStreamsResponseSchema['~standard'] },
})

export const getStreamsMarkersHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': 'string',
      'video_id?': 'string',
      'first?': 'string',
      'before?': 'string',
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetStreamMarkersResponseSchema['~standard'] },
})

export const postStreamsMarkersHandler = defineHandler({
  json: { '~standard': CreateStreamMarkerBodySchema['~standard'] },
  response: { '~standard': CreateStreamMarkerResponseSchema['~standard'] },
})

export const getStreamsTagsHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetStreamTagsResponseSchema['~standard'] },
})

export const getSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'user_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': 'string',
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetBroadcasterSubscriptionsResponseSchema['~standard'] },
})

export const getSubscriptionsUserHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string', user_id: 'string' })['~standard'] },
  response: { '~standard': CheckUserSubscriptionResponseSchema['~standard'] },
})

export const getTagsStreamsHandler = defineHandler({
  query: {
    '~standard': type({
      'tag_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAllStreamTagsResponseSchema['~standard'] },
})

export const getTeamsChannelHandler = defineHandler({
  query: { '~standard': type({ broadcaster_id: 'string' })['~standard'] },
  response: { '~standard': GetChannelTeamsResponseSchema['~standard'] },
})

export const getTeamsHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string', 'id?': 'string' })['~standard'] },
  response: { '~standard': GetTeamsResponseSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'login?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetUsersResponseSchema['~standard'] },
})

export const putUsersHandler = defineHandler({
  query: { '~standard': type({ 'description?': 'string' })['~standard'] },
  response: { '~standard': UpdateUserResponseSchema['~standard'] },
})

export const getUsersBlocksHandler = defineHandler({
  query: {
    '~standard': type({
      broadcaster_id: 'string',
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'after?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetUserBlockListResponseSchema['~standard'] },
})

export const putUsersBlocksHandler = defineHandler({
  query: {
    '~standard': type({
      target_user_id: 'string',
      'source_context?': "'chat' | 'whisper'",
      'reason?': "'harassment' | 'spam' | 'other'",
    })['~standard'],
  },
})

export const deleteUsersBlocksHandler = defineHandler({
  query: { '~standard': type({ target_user_id: 'string' })['~standard'] },
})

export const getUsersExtensionsListHandler = defineHandler({
  response: { '~standard': GetUserExtensionsResponseSchema['~standard'] },
})

export const getUsersExtensionsHandler = defineHandler({
  query: { '~standard': type({ 'user_id?': 'string' })['~standard'] },
  response: { '~standard': GetUserActiveExtensionsResponseSchema['~standard'] },
})

export const putUsersExtensionsHandler = defineHandler({
  json: { '~standard': UpdateUserExtensionsBodySchema['~standard'] },
  response: { '~standard': UpdateUserExtensionsResponseSchema['~standard'] },
})

export const getAuthorizationUsersHandler = defineHandler({
  query: {
    '~standard': type({
      user_id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetAuthorizationByUserResponseSchema['~standard'] },
})

export const postWhispersHandler = defineHandler({
  query: { '~standard': type({ from_user_id: 'string', to_user_id: 'string' })['~standard'] },
  json: { '~standard': SendWhisperBodySchema['~standard'] },
})
