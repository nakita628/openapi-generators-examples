import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const StartCommercialBodySchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description:
      'The ID of the partner or affiliate broadcaster that wants to run the commercial. This ID must match the user ID found in the OAuth token.',
  }),
  length: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The length of the commercial to run, in seconds. Twitch tries to serve a commercial that’s the requested length, but it may be shorter or longer. The maximum length you should request is 180 seconds.',
  }),
})

export type StartCommercialBody = Schema.Schema.Type<typeof StartCommercialBodySchema>

export const StartCommercialResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      length: Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The length of the commercial you requested. If you request a commercial that’s longer than 180 seconds, the API uses 180 seconds.',
      }),
      message: Schema.String.annotate({
        description: 'A message that indicates whether Twitch was able to serve an ad.',
      }),
      retry_after: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of seconds you must wait before running another commercial.',
      }),
    }),
  ).annotate({
    description:
      'An array that contains a single object with the status of your start commercial request.',
  }),
})

export type StartCommercialResponse = Schema.Schema.Type<typeof StartCommercialResponseSchema>

export const GetAdScheduleResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      snooze_count: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of snoozes available for the broadcaster.',
      }),
      snooze_refresh_at: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
        }),
      next_ad_at: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
        }),
      duration: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The length in seconds of the scheduled upcoming ad break.',
      }),
      last_ad_at: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The UTC timestamp of the broadcaster’s last ad-break, in RFC3339 format. Empty if the channel has not run an ad or is not live.',
        }),
      preroll_free_time: Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The amount of pre-roll free time remaining for the channel in seconds. Returns 0 if they are currently not pre-roll free.',
      }),
    }),
  ).annotate({
    description: 'A list that contains information related to the channel’s ad schedule.',
  }),
})

export type GetAdScheduleResponse = Schema.Schema.Type<typeof GetAdScheduleResponseSchema>

export const SnoozeNextAdResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      snooze_count: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of snoozes available for the broadcaster.',
      }),
      snooze_refresh_at: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
        }),
      next_ad_at: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
        }),
    }),
  ).annotate({
    description:
      'A list that contains information about the channel’s snoozes and next upcoming ad after successfully snoozing.',
  }),
})

export type SnoozeNextAdResponse = Schema.Schema.Type<typeof SnoozeNextAdResponseSchema>

export const ExtensionAnalyticsSchema = Schema.Struct({
  extension_id: Schema.String.annotate({
    description: 'An ID that identifies the extension that the report was generated for.',
  }),
  URL: Schema.String.annotate({
    description: 'The URL that you use to download the report. The URL is valid for 5 minutes.',
  }),
  type: Schema.String.annotate({ description: 'The type of report.' }),
  date_range: Schema.Struct({
    started_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The reporting window’s start date.' }),
    ended_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The reporting window’s end date.' }),
  }).annotate({ description: 'The reporting window’s start and end dates, in RFC3339 format.' }),
})

export type ExtensionAnalytics = Schema.Schema.Type<typeof ExtensionAnalyticsSchema>

export const GetExtensionAnalyticsResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionAnalyticsSchema).annotate({
    description:
      'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the extension was used. The array is empty if there are no reports.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetExtensionAnalyticsResponse = Schema.Schema.Type<
  typeof GetExtensionAnalyticsResponseSchema
>

export const GameAnalyticsSchema = Schema.Struct({
  game_id: Schema.String.annotate({
    description: 'An ID that identifies the game that the report was generated for.',
  }),
  URL: Schema.String.annotate({
    description: 'The URL that you use to download the report. The URL is valid for 5 minutes.',
  }),
  type: Schema.String.annotate({ description: 'The type of report.' }),
  date_range: Schema.Struct({
    started_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The reporting window’s start date.' }),
    ended_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The reporting window’s end date.' }),
  }).annotate({ description: 'The reporting window’s start and end dates, in RFC3339 format.' }),
})

export type GameAnalytics = Schema.Schema.Type<typeof GameAnalyticsSchema>

export const GetGameAnalyticsResponseSchema = Schema.Struct({
  data: Schema.Array(GameAnalyticsSchema).annotate({
    description:
      'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the game was used. A report is available only if the game was broadcast for at least 5 hours over the reporting period. The array is empty if there are no reports.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetGameAnalyticsResponse = Schema.Schema.Type<typeof GetGameAnalyticsResponseSchema>

export const BitsLeaderboardSchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description: 'An ID that identifies a user on the leaderboard.',
  }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  rank: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The user’s position on the leaderboard.',
  }),
  score: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of Bits the user has cheered.',
  }),
})

export type BitsLeaderboard = Schema.Schema.Type<typeof BitsLeaderboardSchema>

export const GetBitsLeaderboardResponseSchema = Schema.Struct({
  data: Schema.Array(BitsLeaderboardSchema).annotate({
    description:
      'A list of leaderboard leaders. The leaders are returned in rank order by how much they’ve cheered. The array is empty if nobody has cheered bits.',
  }),
  date_range: Schema.Struct({
    started_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The reporting window’s start date.' }),
    ended_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The reporting window’s end date.' }),
  }).annotate({
    description:
      'The reporting window’s start and end dates, in RFC3339 format. The dates are calculated by using the _started\\_at_ and _period_ query parameters. If you don’t specify the _started\\_at_ query parameter, the fields contain empty strings.',
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The number of ranked users in `data`. This is the value in the _count_ query parameter or the total number of entries on the leaderboard, whichever is less.',
  }),
})

export type GetBitsLeaderboardResponse = Schema.Schema.Type<typeof GetBitsLeaderboardResponseSchema>

export const CheermoteImageFormatSchema = Schema.Struct({
  '1': Schema.optionalKey(Schema.String),
  '2': Schema.optionalKey(Schema.String),
  '3': Schema.optionalKey(Schema.String),
  '4': Schema.optionalKey(Schema.String),
  '1.5': Schema.optionalKey(Schema.String),
})

export type CheermoteImageFormat = Schema.Schema.Type<typeof CheermoteImageFormatSchema>

export const CheermoteImageThemeSchema = Schema.Struct({
  animated: Schema.optionalKey(CheermoteImageFormatSchema),
  static: Schema.optionalKey(CheermoteImageFormatSchema),
})

export type CheermoteImageTheme = Schema.Schema.Type<typeof CheermoteImageThemeSchema>

export const CheermoteImagesSchema = Schema.Struct({
  light: Schema.optionalKey(CheermoteImageThemeSchema),
  dark: Schema.optionalKey(CheermoteImageThemeSchema),
})

export type CheermoteImages = Schema.Schema.Type<typeof CheermoteImagesSchema>

export const CheermoteSchema = Schema.Struct({
  prefix: Schema.String.annotate({
    description:
      'The name portion of the Cheermote string that you use in chat to cheer Bits. The full Cheermote string is the concatenation of {prefix} + {number of Bits}. For example, if the prefix is “Cheer” and you want to cheer 100 Bits, the full Cheermote string is Cheer100\\. When the Cheermote string is entered in chat, Twitch converts it to the image associated with the Bits tier that was cheered.',
  }),
  tiers: Schema.Array(
    Schema.Struct({
      min_bits: Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The minimum number of Bits that you must cheer at this tier level. The maximum number of Bits that you can cheer at this level is determined by the required minimum Bits of the next tier level minus 1\\. For example, if `min_bits` is 1 and `min_bits` for the next tier is 100, the Bits range for this tier level is 1 through 99\\. The minimum Bits value of the last tier is the maximum number of Bits you can cheer using this Cheermote. For example, 10000.',
      }),
      id: Schema.Literals(['1', '100', '500', '1000', '5000', '10000', '100000']).annotate({
        description:
          'The tier level. Possible tiers are:  \n  \n* 1\n* 100\n* 500\n* 1000\n* 5000\n* 10000\n* 100000',
      }),
      color: Schema.String.annotate({
        description:
          'The hex code of the color associated with this tier level (for example, #979797).',
      }),
      images: CheermoteImagesSchema,
      can_cheer: Schema.Boolean.annotate({
        description: 'A Boolean value that determines whether users can cheer at this tier level.',
      }),
      show_in_bits_card: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether this tier level is shown in the Bits card. Is **true** if this tier level is shown in the Bits card.',
      }),
    }),
  ).annotate({
    description:
      'A list of tier levels that the Cheermote supports. Each tier identifies the range of Bits that you can cheer at that tier level and an image that graphically identifies the tier level.',
  }),
  type: Schema.Literals([
    'global_first_party',
    'global_third_party',
    'channel_custom',
    'display_only',
    'sponsored',
  ]).annotate({
    description:
      "The type of Cheermote. Possible values are:  \n  \n* global\\_first\\_party — A Twitch-defined Cheermote that is shown in the Bits card.\n* global\\_third\\_party — A Twitch-defined Cheermote that is not shown in the Bits card.\n* channel\\_custom — A broadcaster-defined Cheermote.\n* display\\_only — Do not use; for internal use only.\n* sponsored — A sponsor-defined Cheermote. When used, the sponsor adds additional Bits to the amount that the user cheered. For example, if the user cheered Terminator100, the broadcaster might receive 110 Bits, which includes the sponsor's 10 Bits contribution.",
  }),
  order: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The order that the Cheermotes are shown in the Bits card. The numbers may not be consecutive. For example, the numbers may jump from 1 to 7 to 13\\. The order numbers are unique within a Cheermote type (for example, global\\_first\\_party) but may not be unique amongst all Cheermotes in the response.',
  }),
  last_updated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time, in RFC3339 format, when this Cheermote was last updated.',
  }),
  is_charitable: Schema.Boolean.annotate({
    description:
      'A Boolean value that indicates whether this Cheermote provides a charitable contribution match during charity campaigns.',
  }),
})

export type Cheermote = Schema.Schema.Type<typeof CheermoteSchema>

export const GetCheermotesResponseSchema = Schema.Struct({
  data: Schema.Array(CheermoteSchema).annotate({
    description:
      'The list of Cheermotes. The list is in ascending order by the `order` field’s value.',
  }),
})

export type GetCheermotesResponse = Schema.Schema.Type<typeof GetCheermotesResponseSchema>

export const GetCustomPowerUpResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      broadcaster_id: Schema.String.annotate({
        description: 'The ID that uniquely identifies the broadcaster.',
      }),
      broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
      broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
      id: Schema.String.annotate({
        description: 'The ID that uniquely identifies this custom Power-up.',
      }),
      title: Schema.String.annotate({ description: 'The title of the custom Power-up.' }),
      prompt: Schema.String.annotate({
        description:
          'The prompt shown to the viewer when they redeem the custom Power-up if user input is required (see the `is_user_input_required` field).',
      }),
      bits: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The amount of Bits for the custom Power-up.',
      }),
      image: Schema.Struct({
        url_1x: Schema.String.annotate({ description: 'The URL to a small version of the image.' }),
        url_2x: Schema.String.annotate({
          description: 'The URL to a medium version of the image.',
        }),
        url_4x: Schema.String.annotate({ description: 'The URL to a large version of the image.' }),
      }).annotate({
        description:
          'A set of custom images for the custom Power-up. This field is **null** if the broadcaster didn’t upload images.',
      }),
      default_image: Schema.Struct({
        url_1x: Schema.String.annotate({ description: 'The URL to a small version of the image.' }),
        url_2x: Schema.String.annotate({
          description: 'The URL to a medium version of the image.',
        }),
        url_4x: Schema.String.annotate({ description: 'The URL to a large version of the image.' }),
      }).annotate({ description: 'A set of default images for the custom Power-up.' }),
      background_color: Schema.String.annotate({
        description:
          'The background color to use for the custom Power-up. The color is in Hex format (for example, #00E5CB).',
      }),
      is_enabled: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether the custom Power-up is enabled. Is **true** if enabled; otherwise, **false**. Disabled custom Power-ups aren’t shown to the user.',
      }),
      is_user_input_required: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether the user must enter information when redeeming the custom Power-up. Is **true** if the user is prompted.',
      }),
      max_per_stream_setting: Schema.Struct({
        is_enabled: Schema.Boolean.annotate({
          description:
            'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per live stream. Is **true** if the custom Power-up applies a limit.',
        }),
        max_per_stream: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'The maximum number of redemptions allowed per live stream.' }),
      }).annotate({
        description:
          'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
      }),
      max_per_user_per_stream_setting: Schema.Struct({
        is_enabled: Schema.Boolean.annotate({
          description:
            'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the custom Power-up applies a limit.',
        }),
        max_per_user_per_stream: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'The maximum number of redemptions allowed per user per live stream.',
          }),
      }).annotate({
        description:
          'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
      }),
      global_cooldown_setting: Schema.Struct({
        is_enabled: Schema.Boolean.annotate({
          description:
            'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
        }),
        global_cooldown_seconds: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'The cooldown period, in seconds.' }),
      }).annotate({
        description:
          'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
      }),
      is_paused: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether the custom Power-up is currently paused. Is **true** if the custom Power-up is paused. Viewers can’t redeem paused custom Power-ups.',
      }),
      is_in_stock: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether the custom Power-up is currently in stock. Is **true** if the custom Power-up is in stock. Viewers can’t redeem out of stock custom Power-ups.',
      }),
      redemptions_redeemed_current_stream: Schema.NullOr(
        Schema.Number.check(Schema.isInt32()),
      ).annotate({
        description:
          'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
      }),
      cooldown_expires_at: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The timestamp of when the cooldown period expires. Is **null** if the custom Power-up isn’t in a cooldown state. See the `global_cooldown_setting` field.',
      }),
    }),
  ).annotate({
    description:
      'A list of custom Power-ups. The list is in ascending order by `id`. If the broadcaster hasn’t created custom Power-ups, the list is empty.',
  }),
})

export type GetCustomPowerUpResponse = Schema.Schema.Type<typeof GetCustomPowerUpResponseSchema>

export const ExtensionTransactionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies the transaction.' }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC date and time (in RFC3339 format) of the transaction.' }),
  broadcaster_id: Schema.String.annotate({
    description: 'The ID of the broadcaster that owns the channel where the transaction occurred.',
  }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  user_id: Schema.String.annotate({
    description: 'The ID of the user that purchased the digital product.',
  }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  product_type: Schema.Literal('BITS_IN_EXTENSION').annotate({
    description: 'The type of transaction. Possible values are:  \n  \n* BITS\\_IN\\_EXTENSION',
  }),
  product_data: Schema.Struct({
    sku: Schema.String.annotate({ description: 'An ID that identifies the digital product.' }),
    domain: Schema.String.annotate({
      description: "Set to `twitch.ext.` \\+ `<the extension's ID>`.",
    }),
    cost: Schema.Struct({
      amount: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The amount exchanged for the digital product.',
      }),
      type: Schema.Literal('bits').annotate({
        description: 'The type of currency exchanged. Possible values are:  \n  \n* bits',
      }),
    }).annotate({ description: 'Contains details about the digital product’s cost.' }),
    inDevelopment: Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the product is in development. Is **true** if the digital product is in development and cannot be exchanged.',
    }),
    displayName: Schema.String.annotate({ description: 'The name of the digital product.' }),
    expiration: Schema.String.annotate({
      description: 'This field is always empty since you may purchase only unexpired products.',
    }),
    broadcast: Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the data was broadcast to all instances of the extension. Is **true** if the data was broadcast to all instances.',
    }),
  }).annotate({ description: 'Contains details about the digital product.' }),
})

export type ExtensionTransaction = Schema.Schema.Type<typeof ExtensionTransactionSchema>

export const GetExtensionTransactionsResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionTransactionSchema).annotate({
    description: 'The list of transactions.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetExtensionTransactionsResponse = Schema.Schema.Type<
  typeof GetExtensionTransactionsResponseSchema
>

export const ChannelInformationSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description: 'An ID that uniquely identifies the broadcaster.',
  }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  broadcaster_language: Schema.String.annotate({
    description:
      'The broadcaster’s preferred language. The value is an ISO 639-1 two-letter language code (for example, _en_ for English). The value is set to “other” if the language is not a Twitch supported language.',
  }),
  game_name: Schema.String.annotate({
    description:
      'The name of the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
  }),
  game_id: Schema.String.annotate({
    description:
      'An ID that uniquely identifies the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
  }),
  title: Schema.String.annotate({
    description:
      'The title of the stream that the broadcaster is currently streaming or last streamed. The value is an empty string if the broadcaster has never streamed.',
  }),
  delay: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The value of the broadcaster’s stream delay setting, in seconds. This field’s value defaults to zero unless 1) the request specifies a user access token, 2) the ID in the _broadcaster\\_id_ query parameter matches the user ID in the access token, and 3) the broadcaster has partner status and they set a non-zero stream delay value.',
  }),
  tags: Schema.Array(Schema.String).annotate({ description: 'The tags applied to the channel.' }),
  content_classification_labels: Schema.Array(Schema.String).annotate({
    description: 'The CCLs applied to the channel.',
  }),
  is_branded_content: Schema.Boolean.annotate({
    description: 'Boolean flag indicating if the channel has branded content.',
  }),
})

export type ChannelInformation = Schema.Schema.Type<typeof ChannelInformationSchema>

export const GetChannelInformationResponseSchema = Schema.Struct({
  data: Schema.Array(ChannelInformationSchema).annotate({
    description:
      'A list that contains information about the specified channels. The list is empty if the specified channels weren’t found.',
  }),
})

export type GetChannelInformationResponse = Schema.Schema.Type<
  typeof GetChannelInformationResponseSchema
>

export const ModifyChannelInformationBodySchema = Schema.Struct({
  game_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
    }),
  ),
  broadcaster_language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the user’s stream. You may not set this field to an empty string.',
    }),
  ),
  delay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
    }),
  ),
  content_classification_labels: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.Literals([
          'DebatedSocialIssuesAndPolitics',
          'DrugsIntoxication',
          'SexualThemes',
          'ViolentGraphic',
          'Gambling',
          'ProfanityVulgarity',
        ]).annotate({
          description:
            'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
        }),
        is_enabled: Schema.Boolean.annotate({
          description:
            'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
        }),
      }),
    ).annotate({
      description:
        'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
    }),
  ),
  is_branded_content: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag indicating if the channel has branded content.',
    }),
  ),
})

export type ModifyChannelInformationBody = Schema.Schema.Type<
  typeof ModifyChannelInformationBodySchema
>

export const ChannelEditorSchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description: 'An ID that uniquely identifies a user with editor permissions.',
  }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time, in RFC3339 format, when the user became one of the broadcaster’s editors.',
  }),
})

export type ChannelEditor = Schema.Schema.Type<typeof ChannelEditorSchema>

export const GetChannelEditorsResponseSchema = Schema.Struct({
  data: Schema.Array(ChannelEditorSchema).annotate({
    description:
      'A list of users that are editors for the specified broadcaster. The list is empty if the broadcaster doesn’t have editors.',
  }),
})

export type GetChannelEditorsResponse = Schema.Schema.Type<typeof GetChannelEditorsResponseSchema>

export const GetFollowedChannelsResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      broadcaster_id: Schema.String.annotate({
        description: 'An ID that uniquely identifies the broadcaster that this user is following.',
      }),
      broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
      broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
      followed_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The UTC timestamp when the user started following the broadcaster.',
      }),
    }),
  ).annotate({
    description:
      'The list of broadcasters that the user follows. The list is in descending order by `followed_at` (with the most recently followed broadcaster first). The list is empty if the user doesn’t follow anyone.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
    }),
  ),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The total number of broadcasters that the user follows. As someone pages through the list, the number may change as the user follows or unfollows broadcasters.',
  }),
})

export type GetFollowedChannelsResponse = Schema.Schema.Type<
  typeof GetFollowedChannelsResponseSchema
>

export const GetChannelFollowersResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      followed_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The UTC timestamp when the user started following the broadcaster.',
      }),
      user_id: Schema.String.annotate({
        description: 'An ID that uniquely identifies the user that’s following the broadcaster.',
      }),
      user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
      user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
    }),
  ).annotate({
    description:
      'The list of users that follow the specified broadcaster. The list is in descending order by `followed_at` (with the most recent follower first). The list is empty if nobody follows the broadcaster, the specified `user_id` isn’t in the follower list, the user access token is missing the **moderator:read:followers** scope, or the user isn’t the broadcaster or moderator for the channel.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
    }),
  ),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The total number of users that follow this broadcaster. As someone pages through the list, the number of users may change as users follow or unfollow the broadcaster.',
  }),
})

export type GetChannelFollowersResponse = Schema.Schema.Type<
  typeof GetChannelFollowersResponseSchema
>

export const CreateCustomRewardsBodySchema = Schema.Struct({
  title: Schema.String.annotate({
    description:
      'The custom reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
  }),
  cost: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The cost of the reward, in Channel Points. The minimum is 1 point.',
    }),
  prompt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
    }),
  ),
  is_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the reward is enabled. Viewers see only enabled rewards. The default is **true**.',
    }),
  ),
  background_color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color to use for the reward. Specify the color using Hex format (for example, #9147FF).',
    }),
  ),
  is_user_input_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the user needs to enter information when redeeming the reward. See the `prompt` field. The default is **false**.',
    }),
  ),
  is_max_per_stream_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). The default is **false**.',
    }),
  ),
  max_per_stream: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
    }),
  ),
  is_max_per_user_per_stream_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see the `max_per_user_per_stream` field). The default is **false**.',
    }),
  ),
  max_per_user_per_stream: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. The minimum value is 1.',
    }),
  ),
  is_global_cooldown_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether to apply a cooldown period between redemptions (see the `global_cooldown_seconds` field for the duration of the cooldown period). The default is **false**.',
    }),
  ),
  global_cooldown_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The cooldown period, in seconds. Applied only if the `is_global_cooldown_enabled` field is **true**. The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX.',
    }),
  ),
  should_redemptions_skip_request_queue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. The default is **false**.',
    }),
  ),
})

export type CreateCustomRewardsBody = Schema.Schema.Type<typeof CreateCustomRewardsBodySchema>

export const CustomRewardSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description: 'The ID that uniquely identifies the broadcaster.',
  }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  id: Schema.String.annotate({
    description: 'The ID that uniquely identifies this custom reward.',
  }),
  title: Schema.String.annotate({ description: 'The title of the reward.' }),
  prompt: Schema.String.annotate({
    description:
      'The prompt shown to the viewer when they redeem the reward if user input is required. See the `is_user_input_required` field.',
  }),
  cost: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The cost of the reward in Channel Points.' }),
  image: Schema.Struct({
    url_1x: Schema.String.annotate({ description: 'The URL to a small version of the image.' }),
    url_2x: Schema.String.annotate({ description: 'The URL to a medium version of the image.' }),
    url_4x: Schema.String.annotate({ description: 'The URL to a large version of the image.' }),
  }).annotate({
    description:
      'A set of custom images for the reward. This field is **null** if the broadcaster didn’t upload images.',
  }),
  default_image: Schema.Struct({
    url_1x: Schema.String.annotate({ description: 'The URL to a small version of the image.' }),
    url_2x: Schema.String.annotate({ description: 'The URL to a medium version of the image.' }),
    url_4x: Schema.String.annotate({ description: 'The URL to a large version of the image.' }),
  }).annotate({ description: 'A set of default images for the reward.' }),
  background_color: Schema.String.annotate({
    description:
      'The background color to use for the reward. The color is in Hex format (for example, #00E5CB).',
  }),
  is_enabled: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the reward is enabled. Is **true** if enabled; otherwise, **false**. Disabled rewards aren’t shown to the user.',
  }),
  is_user_input_required: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the user must enter information when they redeem the reward. Is **true** if the user is prompted.',
  }),
  max_per_stream_setting: Schema.Struct({
    is_enabled: Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per live stream. Is **true** if the reward applies a limit.',
    }),
    max_per_stream: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The maximum number of redemptions allowed per live stream.' }),
  }).annotate({
    description:
      'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
  }),
  max_per_user_per_stream_setting: Schema.Struct({
    is_enabled: Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the reward applies a limit.',
    }),
    max_per_user_per_stream: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The maximum number of redemptions allowed per user per live stream.',
      }),
  }).annotate({
    description:
      'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
  }),
  global_cooldown_setting: Schema.Struct({
    is_enabled: Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
    }),
    global_cooldown_seconds: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The cooldown period, in seconds.' }),
  }).annotate({
    description:
      'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
  }),
  is_paused: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the reward is currently paused. Is **true** if the reward is paused. Viewers can’t redeem paused rewards.',
  }),
  is_in_stock: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the reward is currently in stock. Is **true** if the reward is in stock. Viewers can’t redeem out of stock rewards.',
  }),
  should_redemptions_skip_request_queue: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
  }),
  redemptions_redeemed_current_stream: Schema.NullOr(
    Schema.Number.check(Schema.isInt32()),
  ).annotate({
    description:
      'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
  }),
  cooldown_expires_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The timestamp of when the cooldown period expires. Is **null** if the reward isn’t in a cooldown state. See the `global_cooldown_setting` field.',
  }),
})

export type CustomReward = Schema.Schema.Type<typeof CustomRewardSchema>

export const CreateCustomRewardsResponseSchema = Schema.Struct({
  data: Schema.Array(CustomRewardSchema).annotate({
    description: 'A list that contains the single custom reward you created.',
  }),
})

export type CreateCustomRewardsResponse = Schema.Schema.Type<
  typeof CreateCustomRewardsResponseSchema
>

export const GetCustomRewardResponseSchema = Schema.Struct({
  data: Schema.Array(CustomRewardSchema).annotate({
    description:
      'A list of custom rewards. The list is in ascending order by `id`. If the broadcaster hasn’t created custom rewards, the list is empty.',
  }),
})

export type GetCustomRewardResponse = Schema.Schema.Type<typeof GetCustomRewardResponseSchema>

export const CustomRewardRedemptionSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description: 'The ID that uniquely identifies the broadcaster.',
  }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  id: Schema.String.annotate({ description: 'The ID that uniquely identifies this redemption..' }),
  user_id: Schema.String.annotate({ description: 'The ID of the user that redeemed the reward.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
  reward: Schema.Struct({
    id: Schema.String.annotate({ description: 'The ID that uniquely identifies the reward.' }),
    title: Schema.String.annotate({ description: 'The reward’s title.' }),
    prompt: Schema.String.annotate({
      description: 'The prompt displayed to the viewer if user input is required.',
    }),
    cost: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The reward’s cost, in Channel Points.' }),
  }).annotate({ description: 'An object that describes the reward that the user redeemed.' }),
  user_input: Schema.String.annotate({
    description:
      'The text that the user entered at the prompt when they redeemed the reward; otherwise, an empty string if user input was not required.',
  }),
  status: Schema.Literals(['CANCELED', 'FULFILLED', 'UNFULFILLED']).annotate({
    description:
      'The state of the redemption. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n* UNFULFILLED',
  }),
  redeemed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time of when the reward was redeemed, in RFC3339 format.',
  }),
})

export type CustomRewardRedemption = Schema.Schema.Type<typeof CustomRewardRedemptionSchema>

export const GetCustomRewardRedemptionResponseSchema = Schema.Struct({
  data: Schema.Array(CustomRewardRedemptionSchema).annotate({
    description:
      'The list of redemptions for the specified reward. The list is empty if there are no redemptions that match the redemption criteria.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetCustomRewardRedemptionResponse = Schema.Schema.Type<
  typeof GetCustomRewardRedemptionResponseSchema
>

export const UpdateCustomRewardBodySchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
    }),
  ),
  prompt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
    }),
  ),
  cost: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The cost of the reward, in channel points. The minimum is 1 point.',
      }),
  ),
  background_color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color to use for the reward. Specify the color using Hex format (for example, \\\\#00E5CB).',
    }),
  ),
  is_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that indicates whether the reward is enabled. Set to **true** to enable the reward. Viewers see only enabled rewards.',
    }),
  ),
  is_user_input_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether users must enter information to redeem the reward. Set to **true** if user input is required. See the `prompt` field.',
    }),
  ),
  is_max_per_stream_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). Set to **true** to limit redemptions.',
    }),
  ),
  max_per_stream: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
      }),
  ),
  is_max_per_user_per_stream_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see `max_per_user_per_stream`). The minimum value is 1\\. Set to **true** to limit redemptions.',
    }),
  ),
  max_per_user_per_stream: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**.',
      }),
  ),
  is_global_cooldown_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether to apply a cooldown period between redemptions. Set to **true** to apply a cooldown period. For the duration of the cooldown period, see `global_cooldown_seconds`.',
    }),
  ),
  global_cooldown_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The cooldown period, in seconds. Applied only if `is_global_cooldown_enabled` is **true**. The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60.',
      }),
  ),
  is_paused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether to pause the reward. Set to **true** to pause the reward. Viewers can’t redeem paused rewards..',
    }),
  ),
  should_redemptions_skip_request_queue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
    }),
  ),
})

export type UpdateCustomRewardBody = Schema.Schema.Type<typeof UpdateCustomRewardBodySchema>

export const UpdateCustomRewardResponseSchema = Schema.Struct({
  data: Schema.Array(CustomRewardSchema).annotate({
    description: 'The list contains the single reward that you updated.',
  }),
})

export type UpdateCustomRewardResponse = Schema.Schema.Type<typeof UpdateCustomRewardResponseSchema>

export const UpdateRedemptionStatusBodySchema = Schema.Struct({
  status: Schema.Literals(['CANCELED', 'FULFILLED']).annotate({
    description:
      'The status to set the redemption to. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n  \nSetting the status to CANCELED refunds the user’s channel points.',
  }),
})

export type UpdateRedemptionStatusBody = Schema.Schema.Type<typeof UpdateRedemptionStatusBodySchema>

export const UpdateRedemptionStatusResponseSchema = Schema.Struct({
  data: Schema.Array(CustomRewardRedemptionSchema).annotate({
    description: 'The list contains the single redemption that you updated.',
  }),
})

export type UpdateRedemptionStatusResponse = Schema.Schema.Type<
  typeof UpdateRedemptionStatusResponseSchema
>

export const CharityCampaignSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies the charity campaign.' }),
  broadcaster_id: Schema.String.annotate({
    description: 'An ID that identifies the broadcaster that’s running the campaign.',
  }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  charity_name: Schema.String.annotate({ description: 'The charity’s name.' }),
  charity_description: Schema.String.annotate({ description: 'A description of the charity.' }),
  charity_logo: Schema.String.annotate({
    description:
      'A URL to an image of the charity’s logo. The image’s type is PNG and its size is 100px X 100px.',
  }),
  charity_website: Schema.String.annotate({ description: 'A URL to the charity’s website.' }),
  current_amount: Schema.Struct({
    value: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
    }),
    decimal_places: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
    }),
    currency: Schema.String.annotate({
      description:
        'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
    }),
  }).annotate({ description: 'The current amount of donations that the campaign has received.' }),
  target_amount: Schema.Struct({
    value: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
    }),
    decimal_places: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
    }),
    currency: Schema.String.annotate({
      description:
        'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
    }),
  }).annotate({
    description:
      'The campaign’s fundraising goal. This field is **null** if the broadcaster has not defined a fundraising goal.',
  }),
})

export type CharityCampaign = Schema.Schema.Type<typeof CharityCampaignSchema>

export const GetCharityCampaignResponseSchema = Schema.Struct({
  data: Schema.Array(CharityCampaignSchema).annotate({
    description:
      'A list that contains the charity campaign that the broadcaster is currently running. The list is empty if the broadcaster is not running a charity campaign; the campaign information is not available after the campaign ends.',
  }),
})

export type GetCharityCampaignResponse = Schema.Schema.Type<typeof GetCharityCampaignResponseSchema>

export const CharityCampaignDonationSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'An ID that identifies the donation. The ID is unique across campaigns.',
  }),
  campaign_id: Schema.String.annotate({
    description: 'An ID that identifies the charity campaign that the donation applies to.',
  }),
  user_id: Schema.String.annotate({
    description: 'An ID that identifies a user that donated money to the campaign.',
  }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  amount: Schema.Struct({
    value: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
    }),
    decimal_places: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
    }),
    currency: Schema.String.annotate({
      description:
        'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
    }),
  }).annotate({
    description: 'An object that contains the amount of money that the user donated.',
  }),
})

export type CharityCampaignDonation = Schema.Schema.Type<typeof CharityCampaignDonationSchema>

export const GetCharityCampaignDonationsResponseSchema = Schema.Struct({
  data: Schema.Array(CharityCampaignDonationSchema).annotate({
    description:
      'A list that contains the donations that users have made to the broadcaster’s charity campaign. The list is empty if the broadcaster is not currently running a charity campaign; the donation information is not available after the campaign ends.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'An object that contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetCharityCampaignDonationsResponse = Schema.Schema.Type<
  typeof GetCharityCampaignDonationsResponseSchema
>

export const ChatterSchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description: 'The ID of a user that’s connected to the broadcaster’s chat room.',
  }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
})

export type Chatter = Schema.Schema.Type<typeof ChatterSchema>

export const GetChattersResponseSchema = Schema.Struct({
  data: Schema.Array(ChatterSchema).annotate({
    description:
      'The list of users that are connected to the broadcaster’s chat room. The list is empty if no users are connected to the chat room.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The total number of users that are connected to the broadcaster’s chat room. As you page through the list, the number of users may change as users join and leave the chat room.',
  }),
})

export type GetChattersResponse = Schema.Schema.Type<typeof GetChattersResponseSchema>

export const ChannelEmoteSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies this emote.' }),
  name: Schema.String.annotate({
    description:
      'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
  }),
  images: Schema.Struct({
    url_1x: Schema.String.annotate({
      description: 'A URL to the small version (28px x 28px) of the emote.',
    }),
    url_2x: Schema.String.annotate({
      description: 'A URL to the medium version (56px x 56px) of the emote.',
    }),
    url_4x: Schema.String.annotate({
      description: 'A URL to the large version (112px x 112px) of the emote.',
    }),
  }).annotate({
    description:
      'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
  }),
  tier: Schema.String.annotate({
    description:
      "The subscriber tier at which the emote is unlocked. This field contains the tier information only if `emote_type` is set to `subscriptions`, otherwise, it's an empty string.",
  }),
  emote_type: Schema.Literals(['bitstier', 'follower', 'subscriptions']).annotate({
    description:
      'The type of emote. The possible values are:  \n  \n* bitstier — A custom Bits tier emote.\n* follower — A custom follower emote.\n* subscriptions — A custom subscriber emote.',
  }),
  emote_set_id: Schema.String.annotate({
    description: 'An ID that identifies the emote set that the emote belongs to.',
  }),
  format: Schema.Array(Schema.Literals(['animated', 'static'])).annotate({
    description:
      'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
  }),
  scale: Schema.Array(Schema.Literals(['1.0', '2.0', '3.0'])).annotate({
    description:
      'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
  }),
  theme_mode: Schema.Array(Schema.Literals(['dark', 'light'])).annotate({
    description:
      'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
  }),
})

export type ChannelEmote = Schema.Schema.Type<typeof ChannelEmoteSchema>

export const GetChannelEmotesResponseSchema = Schema.Struct({
  data: Schema.Array(ChannelEmoteSchema).annotate({
    description:
      "The list of emotes that the specified broadcaster created. If the broadcaster hasn't created custom emotes, the list is empty.",
  }),
  template: Schema.String.annotate({
    description:
      'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
  }),
})

export type GetChannelEmotesResponse = Schema.Schema.Type<typeof GetChannelEmotesResponseSchema>

export const GlobalEmoteSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies this emote.' }),
  name: Schema.String.annotate({
    description:
      'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
  }),
  images: Schema.Struct({
    url_1x: Schema.String.annotate({
      description: 'A URL to the small version (28px x 28px) of the emote.',
    }),
    url_2x: Schema.String.annotate({
      description: 'A URL to the medium version (56px x 56px) of the emote.',
    }),
    url_4x: Schema.String.annotate({
      description: 'A URL to the large version (112px x 112px) of the emote.',
    }),
  }).annotate({
    description:
      'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
  }),
  format: Schema.Array(Schema.Literals(['animated', 'static'])).annotate({
    description:
      'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
  }),
  scale: Schema.Array(Schema.Literals(['1.0', '2.0', '3.0'])).annotate({
    description:
      'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
  }),
  theme_mode: Schema.Array(Schema.Literals(['dark', 'light'])).annotate({
    description:
      'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
  }),
})

export type GlobalEmote = Schema.Schema.Type<typeof GlobalEmoteSchema>

export const GetGlobalEmotesResponseSchema = Schema.Struct({
  data: Schema.Array(GlobalEmoteSchema).annotate({ description: 'The list of global emotes.' }),
  template: Schema.String.annotate({
    description:
      'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
  }),
})

export type GetGlobalEmotesResponse = Schema.Schema.Type<typeof GetGlobalEmotesResponseSchema>

export const EmoteSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that uniquely identifies this emote.' }),
  name: Schema.String.annotate({
    description:
      'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
  }),
  images: Schema.Struct({
    url_1x: Schema.String.annotate({
      description: 'A URL to the small version (28px x 28px) of the emote.',
    }),
    url_2x: Schema.String.annotate({
      description: 'A URL to the medium version (56px x 56px) of the emote.',
    }),
    url_4x: Schema.String.annotate({
      description: 'A URL to the large version (112px x 112px) of the emote.',
    }),
  }).annotate({
    description:
      'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
  }),
  emote_type: Schema.Literals(['bitstier', 'follower', 'subscriptions']).annotate({
    description:
      'The type of emote. The possible values are:   \n  \n* bitstier — A Bits tier emote.\n* follower — A follower emote.\n* subscriptions — A subscriber emote.',
  }),
  emote_set_id: Schema.String.annotate({
    description: 'An ID that identifies the emote set that the emote belongs to.',
  }),
  owner_id: Schema.String.annotate({
    description: 'The ID of the broadcaster who owns the emote.',
  }),
  format: Schema.Array(Schema.Literals(['animated', 'static'])).annotate({
    description:
      'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:   \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
  }),
  scale: Schema.Array(Schema.Literals(['1.0', '2.0', '3.0'])).annotate({
    description:
      'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:   \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
  }),
  theme_mode: Schema.Array(Schema.Literals(['dark', 'light'])).annotate({
    description:
      'The background themes that the emote is available in. Possible themes are:   \n  \n* dark\n* light',
  }),
})

export type Emote = Schema.Schema.Type<typeof EmoteSchema>

export const GetEmoteSetsResponseSchema = Schema.Struct({
  data: Schema.Array(EmoteSchema).annotate({
    description:
      'The list of emotes found in the specified emote sets. The list is empty if none of the IDs were found. The list is in the same order as the set IDs specified in the request. Each set contains one or more emoticons.',
  }),
  template: Schema.String.annotate({
    description:
      'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
  }),
})

export type GetEmoteSetsResponse = Schema.Schema.Type<typeof GetEmoteSetsResponseSchema>

export const ChatBadgeSchema = Schema.Struct({
  set_id: Schema.String.annotate({
    description: 'An ID that identifies this set of chat badges. For example, Bits or Subscriber.',
  }),
  versions: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'An ID that identifies this version of the badge. The ID can be any value. For example, for Bits, the ID is the Bits tier level, but for World of Warcraft, it could be Alliance or Horde.',
      }),
      image_url_1x: Schema.String.annotate({
        description: 'A URL to the small version (18px x 18px) of the badge.',
      }),
      image_url_2x: Schema.String.annotate({
        description: 'A URL to the medium version (36px x 36px) of the badge.',
      }),
      image_url_4x: Schema.String.annotate({
        description: 'A URL to the large version (72px x 72px) of the badge.',
      }),
      title: Schema.String.annotate({ description: 'The title of the badge.' }),
      description: Schema.String.annotate({ description: 'The description of the badge.' }),
      click_action: Schema.String.annotate({
        description:
          'The action to take when clicking on the badge. Set to `null` if no action is specified.',
      }),
      click_url: Schema.String.annotate({
        description:
          'The URL to navigate to when clicking on the badge. Set to `null` if no URL is specified.',
      }),
    }),
  ).annotate({ description: 'The list of chat badges in this set.' }),
})

export type ChatBadge = Schema.Schema.Type<typeof ChatBadgeSchema>

export const GetChannelChatBadgesResponseSchema = Schema.Struct({
  data: Schema.Array(ChatBadgeSchema).annotate({
    description:
      'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
  }),
})

export type GetChannelChatBadgesResponse = Schema.Schema.Type<
  typeof GetChannelChatBadgesResponseSchema
>

export const GetGlobalChatBadgesResponseSchema = Schema.Struct({
  data: Schema.Array(ChatBadgeSchema).annotate({
    description:
      'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
  }),
})

export type GetGlobalChatBadgesResponse = Schema.Schema.Type<
  typeof GetGlobalChatBadgesResponseSchema
>

export const ChatSettingsSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description: 'The ID of the broadcaster specified in the request.',
  }),
  emote_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
  }),
  follower_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
  }),
  follower_mode_duration: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
    description:
      'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
  }),
  moderator_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
    }),
  ),
  non_moderator_chat_delay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
    }),
  ),
  non_moderator_chat_delay_duration: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
    }),
  ),
  slow_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
  }),
  slow_mode_wait_time: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
    description:
      'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
  }),
  subscriber_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
  }),
  unique_chat_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
  }),
})

export type ChatSettings = Schema.Schema.Type<typeof ChatSettingsSchema>

export const GetChatSettingsResponseSchema = Schema.Struct({
  data: Schema.Array(ChatSettingsSchema).annotate({
    description:
      'The list of chat settings. The list contains a single object with all the settings.',
  }),
})

export type GetChatSettingsResponse = Schema.Schema.Type<typeof GetChatSettingsResponseSchema>

export const GetSharedChatSessionResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      session_id: Schema.String.annotate({
        description: 'The unique identifier for the shared chat session.',
      }),
      host_broadcaster_id: Schema.String.annotate({
        description: 'The User ID of the host channel.',
      }),
      participants: Schema.Array(
        Schema.Struct({
          broadcaster_id: Schema.String.annotate({
            description: 'The User ID of the participant channel.',
          }),
        }),
      ).annotate({ description: 'The list of participants in the session.' }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The UTC date and time (in RFC3339 format) for when the session was created.',
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) for when the session was last updated.',
      }),
    }),
  ).annotate({ description: '' }),
})

export type GetSharedChatSessionResponse = Schema.Schema.Type<
  typeof GetSharedChatSessionResponseSchema
>

export const GetUserEmotesResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'An ID that uniquely identifies this emote.' }),
      name: Schema.String.annotate({
        description:
          'The case-sensitive name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
      }),
      emote_type: Schema.Literals([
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
      ]).annotate({
        description:
          'The type of emote. The possible values are:   \n  \n* **none** — No emote type was assigned to this emote.\n* **bitstier** — A Bits tier emote.\n* **follower** — A follower emote.\n* **subscriptions** — A subscriber emote.\n* **channelpoints** — An emote granted by using channel points.\n* **rewards** — An emote granted to the user through a special event.\n* **hypetrain** — An emote granted for participation in a Hype Train.\n* **prime** — An emote granted for linking an Amazon Prime account.\n* **turbo** — An emote granted for having Twitch Turbo.\n* **smilies** — Emoticons supported by Twitch.\n* **globals** — An emote accessible by everyone.\n* **owl2019** — Emotes related to Overwatch League 2019.\n* **twofactor** — Emotes granted by enabling two-factor authentication on an account.\n* **limitedtime** — Emotes that were granted for only a limited time.',
      }),
      emote_set_id: Schema.String.annotate({
        description:
          'An ID that identifies the emote set that the emote belongs to. If the emote does not belong to a set, this field will be an empty string.',
      }),
      owner_id: Schema.String.annotate({
        description:
          'The ID of the broadcaster who owns the emote. If this emote does not have an owner, this field will be an empty string.',
      }),
      format: Schema.Array(Schema.String).annotate({
        description:
          'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only static. But if the emote is available as a static PNG and an animated GIF, the array contains static and animated.   \n  \n* **animated** — An animated GIF is available for this emote.\n* **static** — A static PNG file is available for this emote.',
      }),
      scale: Schema.Array(Schema.String).annotate({
        description:
          'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\.   \n  \n* **1.0** — A small version (28px x 28px) is available.\n* **2.0** — A medium version (56px x 56px) is available.\n* **3.0** — A large version (112px x 112px) is available.',
      }),
      theme_mode: Schema.Array(Schema.String).annotate({
        description:
          'The background themes that the emote is available in.   \n  \n* **dark**\n* **light**',
      }),
    }),
  ).annotate({ description: '' }),
  template: Schema.String.annotate({
    description:
      'A templated URL. Uses the values from the _id_, _format_, _scale_, and _theme\\_mode_ fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote.   \n  \n For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL](https://dev.twitch.tv/docs/irc/emotes#cdn-template) format.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.   \n  \n For more information about pagination support, see [Twitch API Guide - Pagination](https://dev.twitch.tv/docs/api/guide#pagination).',
    }),
  ),
})

export type GetUserEmotesResponse = Schema.Schema.Type<typeof GetUserEmotesResponseSchema>

export const UpdateChatSettingsBodySchema = Schema.Struct({
  emote_mode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether chat messages must contain only emotes.  \n  \nSet to **true** if only emotes are allowed; otherwise, **false**. The default is **false**.',
    }),
  ),
  follower_mode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nSet to **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**. The default is **true**.  \n  \nTo specify how long users must follow the broadcaster before being able to participate in the chat room, see the `follower_mode_duration` field.',
    }),
  ),
  follower_mode_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Set only if `follower_mode` is **true**. Possible values are: 0 (no restriction) through 129600 (3 months). The default is 0.',
    }),
  ),
  non_moderator_chat_delay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message.  \n  \nSet to **true** if the broadcaster applies a delay; otherwise, **false**. The default is **false**.  \n  \nTo specify the length of the delay, see the `non_moderator_chat_delay_duration` field.',
    }),
  ),
  non_moderator_chat_delay_duration: Schema.optionalKey(
    Schema.Literals([2, 4, 6]).annotate({
      description:
        'The amount of time, in seconds, that messages are delayed before appearing in chat. Set only if `non_moderator_chat_delay` is **true**. Possible values are:  \n  \n* 2 — 2 second delay (recommended)\n* 4 — 4 second delay\n* 6 — 6 second delay',
    }),
  ),
  slow_mode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages. Set to **true** if the broadcaster applies a wait period between messages; otherwise, **false**. The default is **false**.  \n  \nTo specify the delay, see the `slow_mode_wait_time` field.',
    }),
  ),
  slow_mode_wait_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The amount of time, in seconds, that users must wait between sending messages. Set only if `slow_mode` is **true**.  \n  \nPossible values are: 3 (3 second delay) through 120 (2 minute delay). The default is 30 seconds.',
    }),
  ),
  subscriber_mode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nSet to **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**. The default is **false**.',
    }),
  ),
  unique_chat_mode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nSet to **true** if the broadcaster allows only unique messages; otherwise, **false**. The default is **false**.',
    }),
  ),
})

export type UpdateChatSettingsBody = Schema.Schema.Type<typeof UpdateChatSettingsBodySchema>

export const ChatSettingsUpdatedSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description: 'The ID of the broadcaster specified in the request.',
  }),
  emote_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
  }),
  follower_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
  }),
  follower_mode_duration: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
    description:
      'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
  }),
  moderator_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
    }),
  ),
  non_moderator_chat_delay: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.',
  }),
  non_moderator_chat_delay_duration: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
    description:
      'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.',
  }),
  slow_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
  }),
  slow_mode_wait_time: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
    description:
      'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
  }),
  subscriber_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
  }),
  unique_chat_mode: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
  }),
})

export type ChatSettingsUpdated = Schema.Schema.Type<typeof ChatSettingsUpdatedSchema>

export const UpdateChatSettingsResponseSchema = Schema.Struct({
  data: Schema.Array(ChatSettingsUpdatedSchema).annotate({
    description:
      'The list of chat settings. The list contains a single object with all the settings.',
  }),
})

export type UpdateChatSettingsResponse = Schema.Schema.Type<typeof UpdateChatSettingsResponseSchema>

export const SendChatAnnouncementBodySchema = Schema.Struct({
  message: Schema.String.annotate({
    description:
      'The announcement to make in the broadcaster’s chat room. Announcements are limited to a maximum of 500 characters; announcements longer than 500 characters are truncated.',
  }),
  color: Schema.Literals(['blue', 'green', 'orange', 'purple', 'primary'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('primary')))
    .annotate({
      description:
        'The color used to highlight the announcement. Possible case-sensitive values are:  \n  \n* blue\n* green\n* orange\n* purple\n* primary (default)\n  \nIf `color` is set to _primary_ or is not set, the channel’s accent color is used to highlight the announcement (see **Profile Accent Color** under [profile settings](https://www.twitch.tv/settings/profile), **Channel and Videos**, and **Brand**).',
    }),
  for_source_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat announcement is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the announcement is not sent during a shared chat session.  \n  \nThe default value when using an App Access Token is `true`. If you prefer to send an announcement to all channels in a shared chat session, set this parameter to `false`.',
    }),
  ),
})

export type SendChatAnnouncementBody = Schema.Schema.Type<typeof SendChatAnnouncementBodySchema>

export const SendChatMessageBodySchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description: 'The ID of the broadcaster whose chat room the message will be sent to.',
  }),
  sender_id: Schema.String.annotate({
    description:
      'The ID of the user sending the message. This ID must match the user ID in the user access token.',
  }),
  message: Schema.String.annotate({
    description:
      'The message to send. The message is limited to a maximum of 500 characters. Chat messages can also include emoticons. To include emoticons, use the name of the emote. The names are case sensitive. Don’t include colons around the name (e.g., :bleedPurple:). If Twitch recognizes the name, Twitch converts the name to the emote before writing the chat message to the chat room',
  }),
  reply_parent_message_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the chat message being replied to.' }),
  ),
  for_source_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat message is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the message is not sent during a shared chat session.  \n  \nIf this parameter is not set, the default value when using an App Access Token is `false`. On May 19, 2025 the default value for this parameter will be updated to `true`, and chat messages sent using an App Access Token will only be shared with the source channel by default. If you prefer to send a chat message to both channels in a shared chat session, make sure this parameter is explicitly set to `false` in your API request before May 19.',
    }),
  ),
  pin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'NEW If true, the message will be sent and immediately pinned. Default: false. Cannot be combined with `reply_parent_message_id` or `for_source_only`. When `pin` is true, additionally requires the `moderator:manage:chat_messages` scope and the sender must be the broadcaster or a moderator. Messages pinned via this endpoint are always pinned for 20 minutes. If the pin fails, the message is not sent.',
    }),
  ),
})

export type SendChatMessageBody = Schema.Schema.Type<typeof SendChatMessageBodySchema>

export const SendChatMessageResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      message_id: Schema.String.annotate({
        description: 'The message id for the message that was sent.',
      }),
      is_sent: Schema.Boolean.annotate({
        description: 'If the message passed all checks and was sent.',
      }),
      drop_reason: Schema.optionalKey(
        Schema.Struct({
          code: Schema.String.annotate({ description: 'Code for why the message was dropped.' }),
          message: Schema.String.annotate({
            description: 'Message for why the message was dropped.',
          }),
        }).annotate({ description: 'The reason the message was dropped, if any.' }),
      ),
    }),
  ).annotate({ description: '' }),
})

export type SendChatMessageResponse = Schema.Schema.Type<typeof SendChatMessageResponseSchema>

export const GetPinnedChatMessageResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      message_id: Schema.String.annotate({ description: 'The ID of the pinned chat message.' }),
      broadcaster_id: Schema.String.annotate({ description: 'The ID of the broadcaster.' }),
      sender_user_id: Schema.String.annotate({
        description: 'The ID of the user who sent the pinned message.',
      }),
      sender_user_login: Schema.String.annotate({
        description: 'The login of the user who sent the pinned message.',
      }),
      sender_user_name: Schema.String.annotate({
        description: 'The display name of the user who sent the pinned message.',
      }),
      pinned_by_user_id: Schema.String.annotate({
        description: 'The ID of the user who pinned the message.',
      }),
      pinned_by_user_login: Schema.String.annotate({
        description: 'The login of the user who pinned the message.',
      }),
      pinned_by_user_name: Schema.String.annotate({
        description: 'The display name of the user who pinned the message.',
      }),
      message: Schema.Struct({
        text: Schema.String.annotate({ description: 'Plain text of the message.' }),
        fragments: Schema.Array(
          Schema.Struct({
            type: Schema.String.annotate({
              description:
                'The fragment type. Possible values:   \n  \n* text\n* emote\n* cheermote\n* mention',
            }),
            text: Schema.String.annotate({ description: 'Fragment text.' }),
            cheermote: Schema.Struct({}).annotate({
              description: 'Cheermote metadata. Null if not a cheermote fragment.',
            }),
            prefix: Schema.String.annotate({ description: 'The cheermote prefix.' }),
            bits: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The number of bits cheered.',
            }),
            tier: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The cheermote tier.',
            }),
            emote: Schema.Struct({}).annotate({
              description: 'Emote metadata. Null if not an emote fragment.',
            }),
            id: Schema.String.annotate({ description: 'The emote ID.' }),
            emote_set_id: Schema.String.annotate({ description: 'The emote set ID.' }),
            owner_id: Schema.String.annotate({ description: 'The ID of the emote owner.' }),
            format: Schema.Array(Schema.String).annotate({
              description: 'The emote formats available.',
            }),
            mention: Schema.Struct({}).annotate({
              description: 'Mention metadata. Null if not a mention fragment.',
            }),
            user_id: Schema.String.annotate({ description: 'The mentioned user’s ID.' }),
            user_login: Schema.String.annotate({ description: 'The mentioned user’s login.' }),
            user_name: Schema.String.annotate({
              description: 'The mentioned user’s display name.',
            }),
          }),
        ).annotate({ description: 'Ordered list of message fragments.' }),
      }).annotate({ description: 'The pinned message content.' }),
      starts_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'RFC3339 timestamp of when the message was pinned.' }),
      ends_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'RFC3339 expiry timestamp. Null if pinned until stream ends.' }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'RFC3339 timestamp of last update.' }),
    }),
  ).annotate({ description: 'Pinned messages. Empty if none pinned.' }),
})

export type GetPinnedChatMessageResponse = Schema.Schema.Type<
  typeof GetPinnedChatMessageResponseSchema
>

export const UserChatColorSchema = Schema.Struct({
  user_id: Schema.String.annotate({ description: 'An ID that uniquely identifies the user.' }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  color: Schema.String.annotate({
    description:
      'The Hex color code that the user uses in chat for their name. If the user hasn’t specified a color in their settings, the string is empty.',
  }),
})

export type UserChatColor = Schema.Schema.Type<typeof UserChatColorSchema>

export const GetUserChatColorResponseSchema = Schema.Struct({
  data: Schema.Array(UserChatColorSchema).annotate({
    description: 'The list of users and the color code they use for their name.',
  }),
})

export type GetUserChatColorResponse = Schema.Schema.Type<typeof GetUserChatColorResponseSchema>

export const CreateClipResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'An ID that uniquely identifies the clip.' }),
      edit_url: Schema.String.annotate({
        description:
          'A URL that you can use to edit the clip’s title, identify the part of the clip to publish, and publish the clip. [Learn More](https://help.twitch.tv/s/article/how-to-use-clips)  \n  \nThe URL is valid for up to 24 hours or until the clip is published, whichever comes first.',
      }),
    }),
  ).annotate({ description: 'A list containing the created clip.' }),
})

export type CreateClipResponse = Schema.Schema.Type<typeof CreateClipResponseSchema>

export const CreateClipFromVODResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'An ID that uniquely identifies the clip.' }),
      edit_url: Schema.String.annotate({
        description:
          'A URL you can use to edit the clip’s title, feature the clip, create a portrait version of the clip, download the clip media, and share the clip directly to third-party platforms.',
      }),
    }),
  ).annotate({ description: 'A list containing the created clip.' }),
})

export type CreateClipFromVODResponse = Schema.Schema.Type<typeof CreateClipFromVODResponseSchema>

export const ClipSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that uniquely identifies the clip.' }),
  url: Schema.String.annotate({ description: 'A URL to the clip.' }),
  embed_url: Schema.String.annotate({
    description:
      'A URL that you can use in an iframe to embed the clip (see [Embedding Video and Clips](https://dev.twitch.tv/docs/embed/video-and-clips/)).',
  }),
  broadcaster_id: Schema.String.annotate({
    description: 'An ID that identifies the broadcaster that the video was clipped from.',
  }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  creator_id: Schema.String.annotate({
    description: 'An ID that identifies the user that created the clip.',
  }),
  creator_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  video_id: Schema.String.annotate({
    description:
      'An ID that identifies the video that the clip came from. This field contains an empty string if the video is not available.',
  }),
  game_id: Schema.String.annotate({
    description: 'The ID of the game that was being played when the clip was created.',
  }),
  language: Schema.String.annotate({
    description:
      'The ISO 639-1 two-letter language code that the broadcaster broadcasts in. For example, _en_ for English. The value is _other_ if the broadcaster uses a language that Twitch doesn’t support.',
  }),
  title: Schema.String.annotate({ description: 'The title of the clip.' }),
  view_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of times the clip has been viewed.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time of when the clip was created. The date and time is in RFC3339 format.',
  }),
  thumbnail_url: Schema.String.annotate({ description: 'A URL to a thumbnail image of the clip.' }),
  duration: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'The length of the clip, in seconds. Precision is 0.1.' }),
  vod_offset: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
    description:
      'The zero-based offset, in seconds, to where the clip starts in the video (VOD). Is **null** if the video is not available or hasn’t been created yet from the live stream (see `video_id`).  \n  \nNote that there’s a delay between when a clip is created during a broadcast and when the offset is set. During the delay period, `vod_offset` is **null**. The delay is indeterminant but is typically minutes long.',
  }),
  is_featured: Schema.Boolean.annotate({
    description: 'A Boolean value that indicates if the clip is featured or not.',
  }),
})

export type Clip = Schema.Schema.Type<typeof ClipSchema>

export const GetClipsResponseSchema = Schema.Struct({
  data: Schema.Array(ClipSchema).annotate({
    description:
      'The list of video clips. For clips returned by _game\\_id_ or _broadcaster\\_id_, the list is in descending order by view count. For lists returned by _id_, the list is in the same order as the input IDs.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
        }),
      ),
    }).annotate({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetClipsResponse = Schema.Schema.Type<typeof GetClipsResponseSchema>

export const GetClipsDownloadResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      clip_id: Schema.String.annotate({ description: 'An ID that uniquely identifies the clip.' }),
      landscape_download_url: Schema.String.annotate({
        description:
          'The landscape URL to download the clip. This field is `null` if the URL is not available.',
      }),
      portrait_download_url: Schema.String.annotate({
        description:
          'The portrait URL to download the clip. This field is `null` if the URL is not available.',
      }),
    }),
  ).annotate({ description: 'List of clips and their download URLs.' }),
})

export type GetClipsDownloadResponse = Schema.Schema.Type<typeof GetClipsDownloadResponseSchema>

export const GetConduitsResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Conduit ID.' }),
      shard_count: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of shards associated with this conduit.',
      }),
    }),
  ).annotate({ description: 'List of information about the client’s conduits.' }),
})

export type GetConduitsResponse = Schema.Schema.Type<typeof GetConduitsResponseSchema>

export const CreateConduitsBodySchema = Schema.Struct({
  shard_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of shards to create for this conduit.',
  }),
})

export type CreateConduitsBody = Schema.Schema.Type<typeof CreateConduitsBodySchema>

export const CreateConduitsResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Conduit ID.' }),
      shard_count: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of shards created for this conduit.',
      }),
    }),
  ).annotate({ description: 'List of information about the client’s conduits.' }),
})

export type CreateConduitsResponse = Schema.Schema.Type<typeof CreateConduitsResponseSchema>

export const UpdateConduitsBodySchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Conduit ID.' }),
  shard_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The new number of shards for this conduit.',
  }),
})

export type UpdateConduitsBody = Schema.Schema.Type<typeof UpdateConduitsBodySchema>

export const UpdateConduitsResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Conduit ID.' }),
      shard_count: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of shards associated with this conduit after the update.',
      }),
    }),
  ).annotate({ description: 'List of information about the client’s conduits.' }),
})

export type UpdateConduitsResponse = Schema.Schema.Type<typeof UpdateConduitsResponseSchema>

export const GetConduitShardsResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Shard ID.' }),
      status: Schema.Literals([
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
      ]).annotate({
        description:
          'The shard status. The subscriber receives events only for enabled shards. Possible values are:  \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect - The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
      }),
      transport: Schema.Struct({
        method: Schema.Literals(['webhook', 'websocket']).annotate({
          description: 'The transport method. Possible values are:  \n  \n* webhook\n* websocket',
        }),
        callback: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The callback URL where the notifications are sent. Included only if method is set to webhook.',
          }),
        ),
        session_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
          }),
        ),
        connected_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
          }),
        ),
        disconnected_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
          }),
        ),
      }).annotate({ description: 'The transport details used to send the notifications.' }),
    }),
  ).annotate({ description: "List of information about a conduit's shards." }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
    }),
  ),
})

export type GetConduitShardsResponse = Schema.Schema.Type<typeof GetConduitShardsResponseSchema>

export const UpdateConduitShardsBodySchema = Schema.Struct({
  conduit_id: Schema.String.annotate({ description: 'Conduit ID.' }),
  shards: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Shard ID.' }),
      transport: Schema.Struct({
        method: Schema.optionalKey(
          Schema.Literals(['webhook', 'websocket']).annotate({
            description:
              'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
          }),
        ),
        callback: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See Processing an event. Specify this field only if method is set to webhook. **NOTE:** Redirects are not followed.',
          }),
        ),
        secret: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see Verifying the event message. Specify this field only if method is set to webhook.',
          }),
        ),
        session_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if method is set to websocket.',
          }),
        ),
      }).annotate({
        description:
          'The transport details that you want Twitch to use when sending you notifications.',
      }),
    }),
  ).annotate({ description: 'List of shards to update.' }),
})

export type UpdateConduitShardsBody = Schema.Schema.Type<typeof UpdateConduitShardsBodySchema>

export const UpdateConduitShardsResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Shard ID.' }),
      status: Schema.Literals([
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
      ]).annotate({
        description:
          'The shard status. The subscriber receives events only for enabled shards. Possible values are:   \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect — The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
      }),
      transport: Schema.Struct({
        method: Schema.Literals(['webhook', 'websocket']).annotate({
          description: 'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
        }),
        callback: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The callback URL where the notifications are sent. Included only if method is set to webhook.',
          }),
        ),
        session_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
          }),
        ),
        connected_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
          }),
        ),
        disconnected_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
          }),
        ),
      }).annotate({ description: 'The transport details used to send the notifications.' }),
    }),
  ).annotate({ description: 'List of successful shard updates.' }),
  errors: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Shard ID.' }),
      message: Schema.String.annotate({
        description:
          "The error that occurred while updating the shard. Possible errors:   \n  \n* The length of the string in the secret field is not valid.\n* The URL in the transport's callback field is not valid. The URL must use the HTTPS protocol and the 443 port number.\n* The value specified in the method field is not valid.\n* The callback field is required if you specify the webhook transport method.\n* The session\\_id field is required if you specify the WebSocket transport method.\n* The websocket session is not connected.\n* The shard id is outside of the conduit's range.",
      }),
      code: Schema.String.annotate({
        description:
          'Error codes used to represent a specific error condition while attempting to update shards.',
      }),
    }),
  ).annotate({ description: 'List of unsuccessful updates.' }),
})

export type UpdateConduitShardsResponse = Schema.Schema.Type<
  typeof UpdateConduitShardsResponseSchema
>

export const ContentClassificationLabelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the CCL.' }),
  description: Schema.String.annotate({ description: 'Localized description of the CCL.' }),
  name: Schema.String.annotate({ description: 'Localized name of the CCL.' }),
})

export type ContentClassificationLabel = Schema.Schema.Type<typeof ContentClassificationLabelSchema>

export const GetContentClassificationLabelsResponseSchema = Schema.Struct({
  data: Schema.Array(ContentClassificationLabelSchema).annotate({
    description:
      'A list that contains information about the available content classification labels.',
  }),
})

export type GetContentClassificationLabelsResponse = Schema.Schema.Type<
  typeof GetContentClassificationLabelsResponseSchema
>

export const DropsEntitlementSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies the entitlement.' }),
  benefit_id: Schema.String.annotate({
    description: 'An ID that identifies the benefit (reward).',
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of when the entitlement was granted.',
  }),
  user_id: Schema.String.annotate({
    description: 'An ID that identifies the user who was granted the entitlement.',
  }),
  game_id: Schema.String.annotate({
    description:
      'An ID that identifies the game the user was playing when the reward was entitled.',
  }),
  fulfillment_status: Schema.Literals(['CLAIMED', 'FULFILLED']).annotate({
    description:
      'The entitlement’s fulfillment status. Possible values are:   \n  \n* CLAIMED\n* FULFILLED',
  }),
  last_updated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The UTC date and time (in RFC3339 format) of when the entitlement was last updated.',
  }),
})

export type DropsEntitlement = Schema.Schema.Type<typeof DropsEntitlementSchema>

export const GetDropsEntitlementsResponseSchema = Schema.Struct({
  data: Schema.Array(DropsEntitlementSchema).annotate({ description: 'The list of entitlements.' }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forward through the results.',
        }),
      ),
    }).annotate({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetDropsEntitlementsResponse = Schema.Schema.Type<
  typeof GetDropsEntitlementsResponseSchema
>

export const UpdateDropsEntitlementsBodySchema = Schema.Struct({
  entitlement_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of IDs that identify the entitlements to update. You may specify a maximum of 100 IDs.',
    }),
  ),
  fulfillment_status: Schema.optionalKey(
    Schema.Literals(['CLAIMED', 'FULFILLED']).annotate({
      description:
        'The fulfillment status to set the entitlements to. Possible values are:  \n  \n* CLAIMED — The user claimed the benefit.\n* FULFILLED — The developer granted the benefit that the user claimed.',
    }),
  ),
})

export type UpdateDropsEntitlementsBody = Schema.Schema.Type<
  typeof UpdateDropsEntitlementsBodySchema
>

export const DropsEntitlementUpdatedSchema = Schema.Struct({
  status: Schema.Literals([
    'INVALID_ID',
    'NOT_FOUND',
    'SUCCESS',
    'UNAUTHORIZED',
    'UPDATE_FAILED',
  ]).annotate({
    description:
      'A string that indicates whether the status of the entitlements in the `ids` field were successfully updated. Possible values are:  \n  \n* INVALID\\_ID — The entitlement IDs in the `ids` field are not valid.\n* NOT\\_FOUND — The entitlement IDs in the `ids` field were not found.\n* SUCCESS — The status of the entitlements in the `ids` field were successfully updated.\n* UNAUTHORIZED — The user or organization identified by the user access token is not authorized to update the entitlements.\n* UPDATE\\_FAILED — The update failed. These are considered transient errors and the request should be retried later.',
  }),
  ids: Schema.Array(Schema.String).annotate({
    description: 'The list of entitlements that the status in the `status` field applies to.',
  }),
})

export type DropsEntitlementUpdated = Schema.Schema.Type<typeof DropsEntitlementUpdatedSchema>

export const UpdateDropsEntitlementsResponseSchema = Schema.Struct({
  data: Schema.Array(DropsEntitlementUpdatedSchema).annotate({
    description:
      'A list that indicates which entitlements were successfully updated and those that weren’t.',
  }),
})

export type UpdateDropsEntitlementsResponse = Schema.Schema.Type<
  typeof UpdateDropsEntitlementsResponseSchema
>

export const ExtensionConfigurationSegmentSchema = Schema.Struct({
  segment: Schema.Literals(['broadcaster', 'developer', 'global']).annotate({
    description:
      'The type of segment. Possible values are:   \n  \n* broadcaster\n* developer\n* global',
  }),
  broadcaster_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the broadcaster that installed the extension. The object includes this field only if the `segment` query parameter is set to developer or broadcaster.',
    }),
  ),
  content: Schema.String.annotate({
    description:
      'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
  }),
  version: Schema.String.annotate({
    description: 'The version number that identifies this definition of the segment’s data.',
  }),
})

export type ExtensionConfigurationSegment = Schema.Schema.Type<
  typeof ExtensionConfigurationSegmentSchema
>

export const GetExtensionConfigurationSegmentResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionConfigurationSegmentSchema).annotate({
    description:
      'The list of requested configuration segments. The list is returned in the same order that you specified the list of segments in the request.',
  }),
})

export type GetExtensionConfigurationSegmentResponse = Schema.Schema.Type<
  typeof GetExtensionConfigurationSegmentResponseSchema
>

export const SetExtensionConfigurationSegmentBodySchema = Schema.Struct({
  extension_id: Schema.String.annotate({ description: 'The ID of the extension to update.' }),
  segment: Schema.Literals(['broadcaster', 'developer', 'global']).annotate({
    description:
      'The configuration segment to update. Possible case-sensitive values are:  \n  \n* broadcaster\n* developer\n* global',
  }),
  broadcaster_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the broadcaster that installed the extension. Include this field only if the `segment` is set to developer or broadcaster.',
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version number that identifies this definition of the segment’s data. If not specified, the latest definition is updated.',
    }),
  ),
})

export type SetExtensionConfigurationSegmentBody = Schema.Schema.Type<
  typeof SetExtensionConfigurationSegmentBodySchema
>

export const SetExtensionRequiredConfigurationBodySchema = Schema.Struct({
  extension_id: Schema.String.annotate({ description: 'The ID of the extension to update.' }),
  extension_version: Schema.String.annotate({
    description: 'The version of the extension to update.',
  }),
  required_configuration: Schema.String.annotate({
    description: 'The required\\_configuration string to use with the extension.',
  }),
})

export type SetExtensionRequiredConfigurationBody = Schema.Schema.Type<
  typeof SetExtensionRequiredConfigurationBodySchema
>

export const SendExtensionPubSubMessageBodySchema = Schema.Struct({
  target: Schema.Array(Schema.Literals(['broadcast', 'global', 'whisper-<user-id>'])).annotate({
    description:
      'The target of the message. Possible values are:  \n  \n* broadcast\n* global\n* whisper-<user-id>\n  \nIf `is_global_broadcast` is **true**, you must set this field to global. The broadcast and global values are mutually exclusive; specify only one of them.',
  }),
  broadcaster_id: Schema.String.annotate({
    description:
      'The ID of the broadcaster to send the message to. Don’t include this field if `is_global_broadcast` is set to **true**.',
  }),
  is_global_broadcast: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the message should be sent to all channels where your extension is active. Set to **true** if the message should be sent to all channels. The default is **false**.',
    }),
  ),
  message: Schema.String.annotate({
    description:
      'The message to send. The message can be a plain-text string or a string-encoded JSON object. The message is limited to a maximum of 5 KB.',
  }),
})

export type SendExtensionPubSubMessageBody = Schema.Schema.Type<
  typeof SendExtensionPubSubMessageBodySchema
>

export const ExtensionLiveChannelSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description:
      'The ID of the broadcaster that is streaming live and has installed or activated the extension.',
  }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  game_name: Schema.String.annotate({
    description: 'The name of the category or game being streamed.',
  }),
  game_id: Schema.String.annotate({
    description: 'The ID of the category or game being streamed.',
  }),
  title: Schema.String.annotate({
    description: 'The title of the broadcaster’s stream. May be an empty string if not specified.',
  }),
})

export type ExtensionLiveChannel = Schema.Schema.Type<typeof ExtensionLiveChannelSchema>

export const GetExtensionLiveChannelsResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionLiveChannelSchema).annotate({
    description:
      'The list of broadcasters that are streaming live and that have installed or activated the extension.',
  }),
  pagination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field contains the cursor used to page through the results. The field is empty if there are no more pages left to page through. Note that this field is a string compared to other endpoints that use a **Pagination** object. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetExtensionLiveChannelsResponse = Schema.Schema.Type<
  typeof GetExtensionLiveChannelsResponseSchema
>

export const ExtensionSecretSchema = Schema.Struct({
  format_version: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The version number that identifies this definition of the secret’s data.',
  }),
  secrets: Schema.Array(
    Schema.Struct({
      content: Schema.String.annotate({
        description: 'The raw secret that you use with JWT encoding.',
      }),
      active_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) that you may begin using this secret to sign a JWT.',
      }),
      expires_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) that you must stop using this secret to decode a JWT.',
      }),
    }),
  ).annotate({ description: 'The list of secrets.' }),
})

export type ExtensionSecret = Schema.Schema.Type<typeof ExtensionSecretSchema>

export const GetExtensionSecretsResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionSecretSchema).annotate({
    description: 'The list of shared secrets that the extension created.',
  }),
})

export type GetExtensionSecretsResponse = Schema.Schema.Type<
  typeof GetExtensionSecretsResponseSchema
>

export const CreateExtensionSecretResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionSecretSchema).annotate({
    description: 'A list that contains the newly added secrets.',
  }),
})

export type CreateExtensionSecretResponse = Schema.Schema.Type<
  typeof CreateExtensionSecretResponseSchema
>

export const SendExtensionChatMessageBodySchema = Schema.Struct({
  text: Schema.String.annotate({
    description: 'The message. The message may contain a maximum of 280 characters.',
  }),
  extension_id: Schema.String.annotate({
    description: 'The ID of the extension that’s sending the chat message.',
  }),
  extension_version: Schema.String.annotate({ description: 'The extension’s version number.' }),
})

export type SendExtensionChatMessageBody = Schema.Schema.Type<
  typeof SendExtensionChatMessageBodySchema
>

export const ExtensionIconUrlsSchema = Schema.Struct({
  '100x100': Schema.optionalKey(Schema.String),
  '24x24': Schema.optionalKey(Schema.String),
  '300x200': Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'A dictionary that contains URLs to different sizes of the default icon. The dictionary’s key identifies the icon’s size (for example, 24x24), and the dictionary’s value contains the URL to the icon.',
})

export type ExtensionIconUrls = Schema.Schema.Type<typeof ExtensionIconUrlsSchema>

export const ExtensionSchema = Schema.Struct({
  author_name: Schema.String.annotate({
    description: 'The name of the user or organization that owns the extension.',
  }),
  bits_enabled: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the extension has features that use Bits. Is **true** if the extension has features that use Bits.',
  }),
  can_install: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether a user can install the extension on their channel. Is **true** if a user can install the extension.  \n  \nTypically, this is set to **false** if the extension is currently in testing mode and requires users to be allowlisted (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Access**).',
  }),
  configuration_location: Schema.Literals(['hosted', 'custom', 'none']).annotate({
    description:
      "The location of where the extension’s configuration is stored. Possible values are:  \n  \n* hosted — The Extensions Configuration Service hosts the configuration.\n* custom — The Extension Backend Service (EBS) hosts the configuration.\n* none — The extension doesn't require configuration.",
  }),
  description: Schema.String.annotate({
    description: 'A longer description of the extension. It appears on the details page.',
  }),
  eula_tos_url: Schema.String.annotate({
    description: 'A URL to the extension’s Terms of Service.',
  }),
  has_chat_support: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the extension can communicate with the installed channel’s chat. Is **true** if the extension can communicate with the channel’s chat room.',
  }),
  icon_url: Schema.String.annotate({
    description: 'A URL to the default icon that’s displayed in the Extensions directory.',
  }),
  icon_urls: ExtensionIconUrlsSchema,
  id: Schema.String.annotate({ description: 'The extension’s ID.' }),
  name: Schema.String.annotate({ description: 'The extension’s name.' }),
  privacy_policy_url: Schema.String.annotate({
    description: 'A URL to the extension’s privacy policy.',
  }),
  request_identity_link: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the extension wants to explicitly ask viewers to link their Twitch identity.',
  }),
  screenshot_urls: Schema.Array(Schema.String).annotate({
    description: 'A list of URLs to screenshots that are shown in the Extensions marketplace.',
  }),
  state: Schema.Literals([
    'Approved',
    'AssetsUploaded',
    'Deleted',
    'Deprecated',
    'InReview',
    'InTest',
    'PendingAction',
    'Rejected',
    'Released',
  ]).annotate({
    description:
      'The extension’s state. Possible values are:  \n  \n* Approved\n* AssetsUploaded\n* Deleted\n* Deprecated\n* InReview\n* InTest\n* PendingAction\n* Rejected\n* Released',
  }),
  subscriptions_support_level: Schema.Literals(['none', 'optional']).annotate({
    description:
      "Indicates whether the extension can view the user’s subscription level on the channel that the extension is installed on. Possible values are:  \n  \n* none — The extension can't view the user’s subscription level.\n* optional — The extension can view the user’s subscription level.",
  }),
  summary: Schema.String.annotate({
    description:
      'A short description of the extension that streamers see when hovering over the discovery splash screen in the Extensions manager.',
  }),
  support_email: Schema.String.annotate({
    description: 'The email address that users use to get support for the extension.',
  }),
  version: Schema.String.annotate({ description: 'The extension’s version number.' }),
  viewer_summary: Schema.String.annotate({
    description: 'A brief description displayed on the channel to explain how the extension works.',
  }),
  views: Schema.Struct({
    mobile: Schema.Struct({
      viewer_url: Schema.String.annotate({
        description:
          'The HTML file that is shown to viewers on mobile devices. This page is presented to viewers as a panel behind the chat area of the mobile app.',
      }),
    }).annotate({ description: 'Describes how the extension is displayed on mobile devices.' }),
    panel: Schema.Struct({
      viewer_url: Schema.String.annotate({
        description:
          'The HTML file that is shown to viewers on the channel page when the extension is activated in a Panel slot.',
      }),
      height: Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The height, in pixels, of the panel component that the extension is rendered in.',
      }),
      can_link_external_content: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether the extension can link to non-Twitch domains.',
      }),
    }).annotate({
      description:
        'Describes how the extension is rendered if the extension may be activated as a panel extension.',
    }),
    video_overlay: Schema.Struct({
      viewer_url: Schema.String.annotate({
        description:
          'The HTML file that is shown to viewers on the channel page when the extension is activated on the Video - Overlay slot.',
      }),
      can_link_external_content: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether the extension can link to non-Twitch domains.',
      }),
    }).annotate({
      description:
        'Describes how the extension is rendered if the extension may be activated as a video-overlay extension.',
    }),
    component: Schema.Struct({
      viewer_url: Schema.String.annotate({
        description:
          'The HTML file that is shown to viewers on the channel page when the extension is activated in a Video - Component slot.',
      }),
      aspect_ratio_x: Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The width value of the ratio (width : height) which determines the extension’s width, and how the extension’s iframe will resize in different video player environments.',
      }),
      aspect_ratio_y: Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The height value of the ratio (width : height) which determines the extension’s height, and how the extension’s iframe will resize in different video player environments.',
      }),
      autoscale: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether to apply CSS zoom. If **true**, a CSS zoom is applied such that the size of the extension is variable but the inner dimensions are fixed based on Scale Pixels. This allows your extension to render as if it is of fixed width and height. If **false**, the inner dimensions of the extension iframe are variable, meaning your extension must implement responsiveness.',
      }),
      scale_pixels: Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The base width, in pixels, of the extension to use when scaling (see `autoscale`). This value is ignored if `autoscale` is **false**.',
      }),
      target_height: Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The height as a percent of the maximum height of a video component extension. Values are between 1% - 100%.',
      }),
      can_link_external_content: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether the extension can link to non-Twitch domains.',
      }),
    }).annotate({
      description:
        'Describes how the extension is rendered if the extension may be activated as a video-component extension.',
    }),
    config: Schema.Struct({
      viewer_url: Schema.String.annotate({
        description:
          'The HTML file shown to broadcasters while they are configuring your extension within the Extension Manager.',
      }),
      can_link_external_content: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether the extension can link to non-Twitch domains.',
      }),
    }).annotate({
      description:
        'Describes the view that is shown to broadcasters while they are configuring your extension within the Extension Manager.',
    }),
  }).annotate({
    description:
      'Describes all views-related information such as how the extension is displayed on mobile devices.',
  }),
  allowlisted_config_urls: Schema.Array(Schema.String).annotate({
    description:
      'Allowlisted configuration URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
  }),
  allowlisted_panel_urls: Schema.Array(Schema.String).annotate({
    description:
      'Allowlisted panel URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
  }),
})

export type Extension = Schema.Schema.Type<typeof ExtensionSchema>

export const GetExtensionsResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionSchema).annotate({
    description: 'A list that contains the specified extension.',
  }),
})

export type GetExtensionsResponse = Schema.Schema.Type<typeof GetExtensionsResponseSchema>

export const GetReleasedExtensionsResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionSchema).annotate({
    description: 'A list that contains the specified extension.',
  }),
})

export type GetReleasedExtensionsResponse = Schema.Schema.Type<
  typeof GetReleasedExtensionsResponseSchema
>

export const ExtensionBitsProductSchema = Schema.Struct({
  sku: Schema.String.annotate({
    description: "The product's SKU. The SKU is unique across an extension's products.",
  }),
  cost: Schema.Struct({
    amount: Schema.Number.check(Schema.isInt32()).annotate({ description: "The product's price." }),
    type: Schema.Literal('bits').annotate({
      description: 'The type of currency. Possible values are:  \n  \n* bits',
    }),
  }).annotate({ description: "An object that contains the product's cost information." }),
  in_development: Schema.Boolean.annotate({
    description:
      'A Boolean value that indicates whether the product is in development. If **true**, the product is not available for public use.',
  }),
  display_name: Schema.String.annotate({
    description: "The product's name as displayed in the extension.",
  }),
  expiration: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time, in RFC3339 format, when the product expires.' }),
  is_broadcast: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of an extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. Is **true** if the event is broadcast to all instances.',
  }),
})

export type ExtensionBitsProduct = Schema.Schema.Type<typeof ExtensionBitsProductSchema>

export const GetExtensionBitsProductsResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionBitsProductSchema).annotate({
    description:
      'A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn’t created any products or they’re all expired or disabled.',
  }),
})

export type GetExtensionBitsProductsResponse = Schema.Schema.Type<
  typeof GetExtensionBitsProductsResponseSchema
>

export const UpdateExtensionBitsProductBodySchema = Schema.Struct({
  sku: Schema.String.annotate({
    description:
      "The product's SKU. The SKU must be unique within an extension. The product's SKU cannot be changed. The SKU may contain only alphanumeric characters, dashes (-), underscores (\\_), and periods (.) and is limited to a maximum of 255 characters. No spaces.",
  }),
  cost: Schema.Struct({
    amount: Schema.Number.check(Schema.isInt32()).annotate({ description: "The product's price." }),
    type: Schema.Literal('bits').annotate({
      description:
        'The type of currency. Possible values are:  \n  \n* bits — The minimum price is 1 and the maximum is 10000.',
    }),
  }).annotate({ description: "An object that contains the product's cost information." }),
  display_name: Schema.String.annotate({
    description:
      "The product's name as displayed in the extension. The maximum length is 255 characters.",
  }),
  in_development: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that indicates whether the product is in development. Set to **true** if the product is in development and not available for public use. The default is **false**.',
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time, in RFC3339 format, when the product expires. If not set, the product does not expire. To disable the product, set the expiration date to a date in the past.',
    }),
  ),
  is_broadcast: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of the extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. The default is **false**.',
    }),
  ),
})

export type UpdateExtensionBitsProductBody = Schema.Schema.Type<
  typeof UpdateExtensionBitsProductBodySchema
>

export const UpdateExtensionBitsProductResponseSchema = Schema.Struct({
  data: Schema.Array(ExtensionBitsProductSchema).annotate({
    description:
      "A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn't created any products or they're all expired or disabled.",
  }),
})

export type UpdateExtensionBitsProductResponse = Schema.Schema.Type<
  typeof UpdateExtensionBitsProductResponseSchema
>

export const CreateEventSubSubscriptionBodySchema = Schema.Struct({
  type: Schema.Literals([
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
  ]).annotate({
    description:
      'The type of subscription to create. For a list of subscriptions that you can create, see [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types). Set this field to the value in the **Name** column of the Subscription Types table.',
  }),
  version: Schema.String.annotate({
    description:
      'The version number that identifies the definition of the subscription type that you want the response to use.',
  }),
  condition: Schema.Struct({}).annotate({
    description:
      'A JSON object that contains the parameter values that are specific to the specified subscription type. For the object’s required and optional fields, see the subscription type’s documentation.',
  }),
  transport: Schema.Struct({
    method: Schema.Literals(['webhook', 'websocket', 'conduit']).annotate({
      description:
        'The transport method. Possible values are:  \n  \n* webhook\n* websocket\n* conduit',
    }),
    callback: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See [Processing an event](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#processing-an-event). Specify this field only if `method` is set to **webhook**.\n\n**NOTE**: Redirects are not followed.',
      }),
    ),
    secret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see [Verifying the event message](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#verifying-the-event-message). Specify this field only if `method` is set to **webhook**.',
      }),
    ),
    session_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if `method` is set to **websocket**.',
      }),
    ),
    conduit_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An ID that identifies the conduit to send notifications to. When you create a conduit, the server returns the conduit ID. Specify this field only if `method` is set to **conduit**.',
      }),
    ),
  }).annotate({
    description:
      'The transport details that you want Twitch to use when sending you notifications.',
  }),
})

export type CreateEventSubSubscriptionBody = Schema.Schema.Type<
  typeof CreateEventSubSubscriptionBodySchema
>

export const EventSubSubscriptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies the subscription.' }),
  status: Schema.Literals([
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
  ]).annotate({
    description:
      "The subscription's status. The subscriber receives events only for **enabled** subscriptions. Possible values are:  \n  \n* enabled — The subscription is enabled.\n* webhook\\_callback\\_verification\\_pending — The subscription is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* authorization\\_revoked — The authorization was revoked for one or more users specified in the **Condition** object.\n* moderator\\_removed — The moderator that authorized the subscription is no longer one of the broadcaster's moderators.\n* user\\_removed — One of the users specified in the **Condition** object was removed.\n* version\\_removed — The subscription to subscription type and version is no longer supported.\n* beta\\_maintenance — The subscription to the beta subscription type was removed due to maintenance.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_connection\\_unused — The client failed to subscribe to events within the required time.\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.",
  }),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The subscription's type. See [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types).",
  }),
  version: Schema.String.annotate({
    description: "The version number that identifies this definition of the subscription's data.",
  }),
  condition: Schema.Struct({}).annotate({
    description:
      "The subscription's parameter values. This is a string-encoded JSON object whose contents are determined by the subscription type.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time (in RFC3339 format) of when the subscription was created.',
  }),
  transport: Schema.Struct({
    method: Schema.Literals(['webhook', 'websocket']).annotate({
      description: 'The transport method. Possible values are:  \n  \n* webhook\n* websocket',
    }),
    callback: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The callback URL where the notifications are sent. Included only if `method` is set to **webhook**.',
      }),
    ),
    session_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An ID that identifies the WebSocket that notifications are sent to. Included only if `method` is set to **websocket**.',
      }),
    ),
    connected_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time that the WebSocket connection was established. Included only if `method` is set to **websocket**.',
      }),
    ),
    disconnected_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time that the WebSocket connection was lost. Included only if `method` is set to **websocket**.',
      }),
    ),
  }).annotate({ description: 'The transport details used to send the notifications.' }),
  cost: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The amount that the subscription counts against your limit. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
  }),
})

export type EventSubSubscription = Schema.Schema.Type<typeof EventSubSubscriptionSchema>

export const CreateEventSubSubscriptionResponseSchema = Schema.Struct({
  data: Schema.Array(EventSubSubscriptionSchema).annotate({
    description: 'A list that contains the single subscription that you created.',
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of subscriptions you’ve created.',
  }),
  total_cost: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
  }),
  max_total_cost: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The maximum total cost that you’re allowed to incur for all subscriptions you create.',
  }),
})

export type CreateEventSubSubscriptionResponse = Schema.Schema.Type<
  typeof CreateEventSubSubscriptionResponseSchema
>

export const GetEventSubSubscriptionsResponseSchema = Schema.Struct({
  data: Schema.Array(EventSubSubscriptionSchema).annotate({
    description:
      "The list of subscriptions. The list is ordered by the oldest subscription first. The list is empty if the client hasn't created subscriptions or there are no subscriptions that match the specified filter criteria.",
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: "The total number of subscriptions that you've created.",
  }),
  total_cost: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
  }),
  max_total_cost: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      "The maximum total cost that you're allowed to incur for all subscriptions that you create.",
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The cursor value that you set the _after_ query parameter to.',
        }),
      ),
    }).annotate({
      description:
        'An object that contains the cursor used to get the next page of subscriptions. The object is empty if there are no more pages to get. The number of subscriptions returned per page is undertermined.',
    }),
  ),
})

export type GetEventSubSubscriptionsResponse = Schema.Schema.Type<
  typeof GetEventSubSubscriptionsResponseSchema
>

export const GameSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies the category or game.' }),
  name: Schema.String.annotate({ description: 'The category’s or game’s name.' }),
  box_art_url: Schema.String.annotate({
    description:
      'A URL to the category’s or game’s box art. You must replace the `{width}x{height}` placeholder with the size of image you want.',
  }),
  igdb_id: Schema.String.annotate({
    description:
      'The ID that [IGDB](https://www.igdb.com/) uses to identify this game. If the IGDB ID is not available to Twitch, this field is set to an empty string.',
  }),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const GetTopGamesResponseSchema = Schema.Struct({
  data: Schema.Array(GameSchema).annotate({
    description:
      'The list of broadcasts. The broadcasts are sorted by the number of viewers, with the most popular first.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ or _before_ query parameter to get the next or previous page of results.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetTopGamesResponse = Schema.Schema.Type<typeof GetTopGamesResponseSchema>

export const GetGamesResponseSchema = Schema.Struct({
  data: Schema.Array(GameSchema).annotate({
    description:
      'The list of categories and games. The list is empty if the specified categories and games weren’t found.',
  }),
})

export type GetGamesResponse = Schema.Schema.Type<typeof GetGamesResponseSchema>

export const CreatorGoalSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies this goal.' }),
  broadcaster_id: Schema.String.annotate({
    description: 'An ID that identifies the broadcaster that created the goal.',
  }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  type: Schema.Literals([
    'follower',
    'subscription',
    'subscription_count',
    'new_subscription',
    'new_subscription_count',
    'new_bit',
    'new_cheerer',
  ]).annotate({
    description:
      'The type of goal. Possible values are:   \n  \n* follower — The goal is to increase followers.\n* subscription — The goal is to increase subscriptions. This type shows the net increase or decrease in tier points associated with the subscriptions.\n* subscription\\_count — The goal is to increase subscriptions. This type shows the net increase or decrease in the number of subscriptions.\n* new\\_subscription — The goal is to increase subscriptions. This type shows only the net increase in tier points associated with the subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_subscription\\_count — The goal is to increase subscriptions. This type shows only the net increase in the number of subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_bit — The goal is to increase the amount of Bits used on the channel.\n* new\\_cheerer — The goal is to increase the amount of unique Cheerers on to Cheer on the channel.',
  }),
  description: Schema.String.annotate({
    description: 'A description of the goal. Is an empty string if not specified.',
  }),
  current_amount: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      "The goal’s current value.  \n  \nThe goal’s `type` determines how this value is increased or decreased.   \n  \n* If `type` is follower, this field is set to the broadcaster's current number of followers. This number increases with new followers and decreases when users unfollow the broadcaster.\n* If `type` is subscription, this field is increased and decreased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased or decreased by 2, not 1.\n* If `type` is subscription\\_count, this field is increased by 1 for each new subscription and decreased by 1 for each user that unsubscribes.\n* If `type` is new\\_subscription, this field is increased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased by 2, not 1.\n* If `type` is new\\_subscription\\_count, this field is increased by 1 for each new subscription.",
  }),
  target_amount: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The goal’s target value. For example, if the broadcaster has 200 followers before creating the goal, and their goal is to double that number, this field is set to 400.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) that the broadcaster created the goal.',
  }),
})

export type CreatorGoal = Schema.Schema.Type<typeof CreatorGoalSchema>

export const GetCreatorGoalsResponseSchema = Schema.Struct({
  data: Schema.Array(CreatorGoalSchema).annotate({
    description: 'The list of goals. The list is empty if the broadcaster hasn’t created goals.',
  }),
})

export type GetCreatorGoalsResponse = Schema.Schema.Type<typeof GetCreatorGoalsResponseSchema>

export const GetChannelGuestStarSettingsResponseSchema = Schema.Struct({
  is_moderator_send_live_enabled: Schema.Boolean.annotate({
    description:
      'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
  }),
  slot_count: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
  }),
  is_browser_source_audio_enabled: Schema.Boolean.annotate({
    description:
      'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
  }),
  group_layout: Schema.Literals(['TILED_LAYOUT', 'SCREENSHARE_LAYOUT']).annotate({
    description:
      'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.',
  }),
  browser_source_token: Schema.String.annotate({
    description: 'View only token to generate browser source URLs',
  }),
})

export type GetChannelGuestStarSettingsResponse = Schema.Schema.Type<
  typeof GetChannelGuestStarSettingsResponseSchema
>

export const UpdateChannelGuestStarSettingsBodySchema = Schema.Struct({
  is_moderator_send_live_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
    }),
  ),
  slot_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
    }),
  ),
  is_browser_source_audio_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
    }),
  ),
  group_layout: Schema.optionalKey(
    Schema.Literals([
      'TILED_LAYOUT',
      'SCREENSHARE_LAYOUT',
      'HORIZONTAL_LAYOUT',
      'VERTICAL_LAYOUT',
    ]).annotate({
      description:
        'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
    }),
  ),
  regenerate_browser_sources: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
    }),
  ),
})

export type UpdateChannelGuestStarSettingsBody = Schema.Schema.Type<
  typeof UpdateChannelGuestStarSettingsBodySchema
>

export const GuestSchema = Schema.Struct({
  slot_id: Schema.String.annotate({
    description:
      'ID representing this guest’s slot assignment.   \n  \n* Host is always in slot "0"\n* Guests are assigned the following consecutive IDs (e.g, "1", "2", "3", etc)\n* Screen Share is represented as a special guest with the ID "SCREENSHARE"\n* The identifier here matches the ID referenced in browser source links used in broadcasting software.',
  }),
  is_live: Schema.Boolean.annotate({
    description:
      'Flag determining whether or not the guest is visible in the browser source in the host’s streaming software.',
  }),
  user_id: Schema.String.annotate({ description: 'User ID of the guest assigned to this slot.' }),
  user_display_name: Schema.String.annotate({
    description: 'Display name of the guest assigned to this slot.',
  }),
  user_login: Schema.String.annotate({ description: 'Login of the guest assigned to this slot.' }),
  volume: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Value from 0 to 100 representing the host’s volume setting for this guest.',
  }),
  assigned_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when this guest was assigned a slot in the session.' }),
  audio_settings: Schema.Struct({
    is_host_enabled: Schema.Boolean.annotate({
      description:
        'Flag determining whether the host is allowing the guest’s audio to be seen or heard within the session.',
    }),
    is_guest_enabled: Schema.Boolean.annotate({
      description:
        'Flag determining whether the guest is allowing their audio to be transmitted to the session.',
    }),
    is_available: Schema.Boolean.annotate({
      description:
        'Flag determining whether the guest has an appropriate audio device available to be transmitted to the session.',
    }),
  }).annotate({ description: 'Information about the guest’s audio settings' }),
  video_settings: Schema.Struct({
    is_host_enabled: Schema.Boolean.annotate({
      description:
        'Flag determining whether the host is allowing the guest’s video to be seen or heard within the session.',
    }),
    is_guest_enabled: Schema.Boolean.annotate({
      description:
        'Flag determining whether the guest is allowing their video to be transmitted to the session.',
    }),
    is_available: Schema.Boolean.annotate({
      description:
        'Flag determining whether the guest has an appropriate video device available to be transmitted to the session.',
    }),
  }).annotate({ description: 'Information about the guest’s video settings' }),
})

export type Guest = Schema.Schema.Type<typeof GuestSchema>

export const GuestStarSessionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID uniquely representing the Guest Star session.' }),
  guests: Schema.Array(GuestSchema).annotate({
    description: 'List of guests currently interacting with the Guest Star session.',
  }),
})

export type GuestStarSession = Schema.Schema.Type<typeof GuestStarSessionSchema>

export const GetGuestStarSessionResponseSchema = Schema.Struct({
  data: Schema.Array(GuestStarSessionSchema).annotate({
    description: 'Summary of the session details',
  }),
})

export type GetGuestStarSessionResponse = Schema.Schema.Type<
  typeof GetGuestStarSessionResponseSchema
>

export const CreateGuestStarSessionResponseSchema = Schema.Struct({
  data: Schema.Array(GuestStarSessionSchema).annotate({
    description: 'Summary of the session details.',
  }),
})

export type CreateGuestStarSessionResponse = Schema.Schema.Type<
  typeof CreateGuestStarSessionResponseSchema
>

export const EndGuestStarSessionResponseSchema = Schema.Struct({
  data: Schema.Array(GuestStarSessionSchema).annotate({
    description: 'Summary of the session details when the session was ended.',
  }),
})

export type EndGuestStarSessionResponse = Schema.Schema.Type<
  typeof EndGuestStarSessionResponseSchema
>

export const GuestStarInviteSchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description: 'Twitch User ID corresponding to the invited guest',
  }),
  invited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when this user was invited to the session.' }),
  status: Schema.String.annotate({
    description:
      'Status representing the invited user’s join state. Can be one of the following:   \n  \n* `INVITED`: The user has been invited to the session but has not acknowledged it.\n* `ACCEPTED`: The invited user has acknowledged the invite and joined the waiting room, but may still be setting up their media devices or otherwise preparing to join the call.\n* `READY`: The invited user has signaled they are ready to join the call from the waiting room.',
  }),
  is_video_enabled: Schema.Boolean.annotate({
    description:
      'Flag signaling that the invited user has chosen to disable their local video device. The user has hidden themselves, but they may choose to reveal their video feed upon joining the session.',
  }),
  is_audio_enabled: Schema.Boolean.annotate({
    description:
      'Flag signaling that the invited user has chosen to disable their local audio device. The user has muted themselves, but they may choose to unmute their audio feed upon joining the session.',
  }),
  is_video_available: Schema.Boolean.annotate({
    description: 'Flag signaling that the invited user has a video device available for sharing.',
  }),
  is_audio_available: Schema.Boolean.annotate({
    description: 'Flag signaling that the invited user has an audio device available for sharing.',
  }),
})

export type GuestStarInvite = Schema.Schema.Type<typeof GuestStarInviteSchema>

export const GetGuestStarInvitesResponseSchema = Schema.Struct({
  data: Schema.Array(GuestStarInviteSchema).annotate({
    description:
      'A list of invite objects describing the invited user as well as their ready status.',
  }),
})

export type GetGuestStarInvitesResponse = Schema.Schema.Type<
  typeof GetGuestStarInvitesResponseSchema
>

export const GetHypeTrainStatusResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      current: Schema.Struct({
        id: Schema.String.annotate({ description: 'The Hype Train ID.' }),
        broadcaster_user_id: Schema.String.annotate({ description: 'The broadcaster ID.' }),
        broadcaster_user_login: Schema.String.annotate({ description: 'The broadcaster login.' }),
        broadcaster_user_name: Schema.String.annotate({
          description: 'The broadcaster display name.',
        }),
        level: Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The current level of the Hype Train.',
        }),
        total: Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Total points contributed to the Hype Train.',
        }),
        progress: Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The number of points contributed to the Hype Train at the current level.',
        }),
        goal: Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The number of points required to reach the next level.',
        }),
        top_contributions: Schema.Array(
          Schema.Struct({
            user_id: Schema.String.annotate({
              description: 'The ID of the user that made the contribution.',
            }),
            user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
            user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
            type: Schema.Literals(['treasure', 'golden_kappa', 'regular']).annotate({
              description:
                'The type of the Hype Train. Possible values are:   \n  \n* **treasure**\n* **golden\\_kappa**\n* **regular**\n  \n[Learn More](https://help.twitch.tv/s/article/hype-train-guide#special)',
            }),
            total: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The total number of points contributed for the type.',
            }),
            shared_train_participants: Schema.Array(
              Schema.Struct({
                broadcaster_user_id: Schema.String.annotate({ description: 'The broadcaster ID.' }),
                broadcaster_user_login: Schema.String.annotate({
                  description: 'The broadcaster login.',
                }),
                broadcaster_user_name: Schema.String.annotate({
                  description: 'The broadcaster display name.',
                }),
              }),
            ).annotate({
              description:
                'A list containing the broadcasters participating in the shared Hype Train. Null if the Hype Train is not shared.',
            }),
            started_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time when the Hype Train started.' }),
            expires_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time when the Hype Train expires. The expiration is extended when the Hype Train reaches a new level.',
            }),
            is_shared_train: Schema.Boolean.annotate({
              description:
                'Indicates if the Hype Train is shared. When true, shared\\_train\\_participants will contain the list of broadcasters the train is shared with.',
            }),
          }),
        ).annotate({ description: 'The contributors with the most points contributed.' }),
      }).annotate({
        description:
          'An object describing the current Hype Train. Null if a Hype Train is not active.',
      }),
    }),
  ).annotate({
    description: 'A list that contains information related to the channel’s Hype Train.',
  }),
  all_time_high: Schema.Struct({
    level: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The level of the record Hype Train.',
    }),
    total: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total points contributed to the record Hype Train.',
    }),
    achieved_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the record was achieved.' }),
  }).annotate({
    description:
      'An object with information about the channel’s Hype Train records. Null if a Hype Train has not occurred.',
  }),
  shared_all_time_high: Schema.Struct({
    level: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The level of the record Hype Train.',
    }),
    total: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total points contributed to the record Hype Train.',
    }),
    achieved_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the record was achieved.' }),
  }).annotate({
    description:
      'An object with information about the channel’s shared Hype Train records. Null if a Hype Train has not occurred.',
  }),
})

export type GetHypeTrainStatusResponse = Schema.Schema.Type<typeof GetHypeTrainStatusResponseSchema>

export const CheckAutoModStatusBodySchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      msg_id: Schema.String.annotate({
        description:
          'A caller-defined ID used to correlate this message with the same message in the response.',
      }),
      msg_text: Schema.String.annotate({ description: 'The message to check.' }),
    }),
  ).annotate({
    description:
      'The list of messages to check. The list must contain at least one message and may contain up to a maximum of 100 messages.',
  }),
})

export type CheckAutoModStatusBody = Schema.Schema.Type<typeof CheckAutoModStatusBodySchema>

export const AutoModStatusSchema = Schema.Struct({
  msg_id: Schema.String.annotate({ description: 'The caller-defined ID passed in the request.' }),
  is_permitted: Schema.Boolean.annotate({
    description:
      'A Boolean value that indicates whether Twitch would approve the message for chat or hold it for moderator review or block it from chat. Is **true** if Twitch would approve the message; otherwise, **false** if Twitch would hold the message for moderator review or block it from chat.',
  }),
})

export type AutoModStatus = Schema.Schema.Type<typeof AutoModStatusSchema>

export const CheckAutoModStatusResponseSchema = Schema.Struct({
  data: Schema.Array(AutoModStatusSchema).annotate({
    description: 'The list of messages and whether Twitch would approve them for chat.',
  }),
})

export type CheckAutoModStatusResponse = Schema.Schema.Type<typeof CheckAutoModStatusResponseSchema>

export const ManageHeldAutoModMessagesBodySchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description:
      'The moderator who is approving or denying the held message. This ID must match the user ID in the access token.',
  }),
  msg_id: Schema.String.annotate({ description: 'The ID of the message to allow or deny.' }),
  action: Schema.Literals(['ALLOW', 'DENY']).annotate({
    description: 'The action to take for the message. Possible values are:  \n  \n* ALLOW\n* DENY',
  }),
})

export type ManageHeldAutoModMessagesBody = Schema.Schema.Type<
  typeof ManageHeldAutoModMessagesBodySchema
>

export const AutoModSettingsSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({ description: 'The broadcaster’s ID.' }),
  moderator_id: Schema.String.annotate({ description: 'The moderator’s ID.' }),
  overall_level: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
    description:
      'The default AutoMod level for the broadcaster. This field is **null** if the broadcaster has set one or more of the individual settings.',
  }),
  disability: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The Automod level for discrimination against disability.',
  }),
  aggression: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The Automod level for hostility involving aggression.',
  }),
  sexuality_sex_or_gender: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The AutoMod level for discrimination based on sexuality, sex, or gender.',
  }),
  misogyny: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The Automod level for discrimination against women.',
  }),
  bullying: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The Automod level for hostility involving name calling or insults.',
  }),
  swearing: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The Automod level for profanity.',
  }),
  race_ethnicity_or_religion: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The Automod level for racial discrimination.',
  }),
  sex_based_terms: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The Automod level for sexual content.',
  }),
})

export type AutoModSettings = Schema.Schema.Type<typeof AutoModSettingsSchema>

export const GetAutoModSettingsResponseSchema = Schema.Struct({
  data: Schema.Array(AutoModSettingsSchema).annotate({
    description:
      'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
  }),
})

export type GetAutoModSettingsResponse = Schema.Schema.Type<typeof GetAutoModSettingsResponseSchema>

export const UpdateAutoModSettingsBodySchema = Schema.Struct({
  aggression: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Automod level for hostility involving aggression.',
    }),
  ),
  bullying: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Automod level for hostility involving name calling or insults.',
    }),
  ),
  disability: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Automod level for discrimination against disability.',
    }),
  ),
  misogyny: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Automod level for discrimination against women.',
    }),
  ),
  overall_level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The default AutoMod level for the broadcaster.',
    }),
  ),
  race_ethnicity_or_religion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Automod level for racial discrimination.',
    }),
  ),
  sex_based_terms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Automod level for sexual content.',
    }),
  ),
  sexuality_sex_or_gender: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The AutoMod level for discrimination based on sexuality, sex, or gender.',
    }),
  ),
  swearing: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Automod level for profanity.',
    }),
  ),
})

export type UpdateAutoModSettingsBody = Schema.Schema.Type<typeof UpdateAutoModSettingsBodySchema>

export const UpdateAutoModSettingsResponseSchema = Schema.Struct({
  data: Schema.Array(AutoModSettingsSchema).annotate({
    description:
      'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
  }),
})

export type UpdateAutoModSettingsResponse = Schema.Schema.Type<
  typeof UpdateAutoModSettingsResponseSchema
>

export const BannedUserSchema = Schema.Struct({
  user_id: Schema.String.annotate({ description: 'The ID of the banned user.' }),
  user_login: Schema.String.annotate({ description: 'The banned user’s login name.' }),
  user_name: Schema.String.annotate({ description: 'The banned user’s display name.' }),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The UTC date and time (in RFC3339 format) of when the timeout expires, or an empty string if the user is permanently banned.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of when the user was banned.',
  }),
  reason: Schema.String.annotate({
    description:
      'The reason the user was banned or put in a timeout if the moderator provided one.',
  }),
  moderator_id: Schema.String.annotate({
    description: 'The ID of the moderator that banned the user or put them in a timeout.',
  }),
  moderator_login: Schema.String.annotate({ description: 'The moderator’s login name.' }),
  moderator_name: Schema.String.annotate({ description: 'The moderator’s display name.' }),
})

export type BannedUser = Schema.Schema.Type<typeof BannedUserSchema>

export const GetBannedUsersResponseSchema = Schema.Struct({
  data: Schema.Array(BannedUserSchema).annotate({
    description: 'The list of users that were banned or put in a timeout.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetBannedUsersResponse = Schema.Schema.Type<typeof GetBannedUsersResponseSchema>

export const BanUserBodySchema = Schema.Struct({
  data: Schema.Struct({
    user_id: Schema.String.annotate({
      description: 'The ID of the user to ban or put in a timeout.',
    }),
    duration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
      }),
    ),
  }).annotate({ description: 'Identifies the user and type of ban.' }),
})

export type BanUserBody = Schema.Schema.Type<typeof BanUserBodySchema>

export const BanUserResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      broadcaster_id: Schema.String.annotate({
        description: 'The broadcaster whose chat room the user was banned from chatting in.',
      }),
      moderator_id: Schema.String.annotate({
        description: 'The moderator that banned or put the user in the timeout.',
      }),
      user_id: Schema.String.annotate({
        description: 'The user that was banned or put in a timeout.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) that the ban or timeout was placed.',
      }),
      end_time: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) that the timeout will end. Is **null** if the user was banned instead of being put in a timeout.',
      }),
    }),
  ).annotate({
    description: 'A list that contains the user you successfully banned or put in a timeout.',
  }),
})

export type BanUserResponse = Schema.Schema.Type<typeof BanUserResponseSchema>

export const GetUnbanRequestsResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Unban request ID.' }),
      broadcaster_id: Schema.String.annotate({
        description: 'User ID of broadcaster whose channel is receiving the unban request.',
      }),
      broadcaster_name: Schema.String.annotate({ description: "The broadcaster's display name." }),
      broadcaster_login: Schema.String.annotate({ description: "The broadcaster's login name." }),
      moderator_id: Schema.String.annotate({
        description: 'User ID of moderator who approved/denied the request.',
      }),
      moderator_login: Schema.String.annotate({ description: "The moderator's login name." }),
      moderator_name: Schema.String.annotate({ description: "The moderator's display name." }),
      user_id: Schema.String.annotate({
        description: 'User ID of the requestor who is asking for an unban.',
      }),
      user_login: Schema.String.annotate({ description: "The user's login name." }),
      user_name: Schema.String.annotate({ description: "The user's display name." }),
      text: Schema.String.annotate({
        description: 'Text of the request from the requesting user.',
      }),
      status: Schema.String.annotate({
        description:
          'Status of the request. One of:  \n  \n* pending\n* approved\n* denied\n* acknowledged\n* canceled',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp of when the unban request was created.' }),
      resolved_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Timestamp of when moderator/broadcaster approved or denied the request.',
      }),
      resolution_text: Schema.String.annotate({
        description: 'Text input by the resolver (moderator) of the unban. request',
      }),
    }),
  ).annotate({
    description: "A list that contains information about the channel's unban requests.",
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
    }),
  ),
})

export type GetUnbanRequestsResponse = Schema.Schema.Type<typeof GetUnbanRequestsResponseSchema>

export const ResolveUnbanRequestsResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Unban request ID.' }),
      broadcaster_id: Schema.String.annotate({
        description: 'User ID of broadcaster whose channel is receiving the unban request.',
      }),
      broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
      broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
      moderator_id: Schema.String.annotate({
        description: 'User ID of moderator who approved/denied the request.',
      }),
      moderator_login: Schema.String.annotate({ description: 'The moderator’s login name.' }),
      moderator_name: Schema.String.annotate({ description: 'The moderator’s display name.' }),
      user_id: Schema.String.annotate({
        description: 'User ID of the requestor who is asking for an unban.',
      }),
      user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
      user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
      text: Schema.String.annotate({
        description: 'Text of the request from the requesting user.',
      }),
      status: Schema.String.annotate({
        description: 'Status of the request. One of:   \n  \n* approved\n* denied',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp of when the unban request was created.' }),
      resolved_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Timestamp of when moderator/broadcaster approved or denied the request.',
      }),
      resolution_text: Schema.String.annotate({
        description: 'Text input by the resolver (moderator) of the unban request.',
      }),
    }),
  ).annotate({ description: '' }),
})

export type ResolveUnbanRequestsResponse = Schema.Schema.Type<
  typeof ResolveUnbanRequestsResponseSchema
>

export const BlockedTermSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description: 'The broadcaster that owns the list of blocked terms.',
  }),
  moderator_id: Schema.String.annotate({
    description:
      'The moderator that blocked the word or phrase from being used in the broadcaster’s chat room.',
  }),
  id: Schema.String.annotate({ description: 'An ID that identifies this blocked term.' }),
  text: Schema.String.annotate({ description: 'The blocked word or phrase.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) that the term was blocked.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The UTC date and time (in RFC3339 format) that the term was updated.  \n  \nWhen the term is added, this timestamp is the same as `created_at`. The timestamp changes as AutoMod continues to deny the term.',
  }),
  expires_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The UTC date and time (in RFC3339 format) that the blocked term is set to expire. After the block expires, users may use the term in the broadcaster’s chat room.  \n  \nThis field is **null** if the term was added manually or was permanently blocked by AutoMod.',
  }),
})

export type BlockedTerm = Schema.Schema.Type<typeof BlockedTermSchema>

export const GetBlockedTermsResponseSchema = Schema.Struct({
  data: Schema.Array(BlockedTermSchema).annotate({
    description:
      'The list of blocked terms. The list is in descending order of when they were created (see the `created_at` timestamp).',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetBlockedTermsResponse = Schema.Schema.Type<typeof GetBlockedTermsResponseSchema>

export const AddBlockedTermBodySchema = Schema.Struct({
  text: Schema.String.annotate({
    description:
      'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
  }),
})

export type AddBlockedTermBody = Schema.Schema.Type<typeof AddBlockedTermBodySchema>

export const AddBlockedTermResponseSchema = Schema.Struct({
  data: Schema.Array(BlockedTermSchema).annotate({
    description: 'A list that contains the single blocked term that the broadcaster added.',
  }),
})

export type AddBlockedTermResponse = Schema.Schema.Type<typeof AddBlockedTermResponseSchema>

export const GetModeratedChannelsResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      broadcaster_id: Schema.String.annotate({
        description: 'An ID that uniquely identifies the channel this user can moderate.',
      }),
      broadcaster_login: Schema.String.annotate({ description: 'The channel’s login name.' }),
      broadcaster_name: Schema.String.annotate({ description: 'The channels’ display name.' }),
    }),
  ).annotate({ description: 'The list of channels that the user has moderator privileges in.' }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.',
    }),
  ),
})

export type GetModeratedChannelsResponse = Schema.Schema.Type<
  typeof GetModeratedChannelsResponseSchema
>

export const UserModeratorSchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description: 'The ID of the user that has permission to moderate the broadcaster’s channel.',
  }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
})

export type UserModerator = Schema.Schema.Type<typeof UserModeratorSchema>

export const GetModeratorsResponseSchema = Schema.Struct({
  data: Schema.Array(UserModeratorSchema).annotate({ description: 'The list of moderators.' }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetModeratorsResponse = Schema.Schema.Type<typeof GetModeratorsResponseSchema>

export const UserVipSchema = Schema.Struct({
  user_id: Schema.String.annotate({ description: 'An ID that uniquely identifies the VIP user.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
})

export type UserVip = Schema.Schema.Type<typeof UserVipSchema>

export const GetVIPsResponseSchema = Schema.Struct({
  data: Schema.Array(UserVipSchema).annotate({
    description: 'The list of VIPs. The list is empty if the broadcaster doesn’t have VIP users.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetVIPsResponse = Schema.Schema.Type<typeof GetVIPsResponseSchema>

export const UpdateShieldModeStatusBodySchema = Schema.Struct({
  is_active: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
  }),
})

export type UpdateShieldModeStatusBody = Schema.Schema.Type<typeof UpdateShieldModeStatusBodySchema>

export const UpdateShieldModeStatusResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      is_active: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether Shield Mode is active. Is **true** if Shield Mode is active; otherwise, **false**.',
      }),
      moderator_id: Schema.String.annotate({
        description: 'An ID that identifies the moderator that last activated Shield Mode.',
      }),
      moderator_login: Schema.String.annotate({ description: 'The moderator’s login name.' }),
      moderator_name: Schema.String.annotate({ description: 'The moderator’s display name.' }),
      last_activated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated.',
      }),
    }),
  ).annotate({
    description:
      'A list that contains a single object with the broadcaster’s updated Shield Mode status.',
  }),
})

export type UpdateShieldModeStatusResponse = Schema.Schema.Type<
  typeof UpdateShieldModeStatusResponseSchema
>

export const GetShieldModeStatusResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      is_active: Schema.Boolean.annotate({
        description:
          'A Boolean value that determines whether Shield Mode is active. Is **true** if the broadcaster activated Shield Mode; otherwise, **false**.',
      }),
      moderator_id: Schema.String.annotate({
        description:
          'An ID that identifies the moderator that last activated Shield Mode. Is an empty string if Shield Mode hasn’t been previously activated.',
      }),
      moderator_login: Schema.String.annotate({
        description:
          'The moderator’s login name. Is an empty string if Shield Mode hasn’t been previously activated.',
      }),
      moderator_name: Schema.String.annotate({
        description:
          'The moderator’s display name. Is an empty string if Shield Mode hasn’t been previously activated.',
      }),
      last_activated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated. Is an empty string if Shield Mode hasn’t been previously activated.',
      }),
    }),
  ).annotate({
    description: 'A list that contains a single object with the broadcaster’s Shield Mode status.',
  }),
})

export type GetShieldModeStatusResponse = Schema.Schema.Type<
  typeof GetShieldModeStatusResponseSchema
>

export const WarnChatUserBodySchema = Schema.Struct({
  data: Schema.Struct({
    user_id: Schema.String.annotate({ description: 'The ID of the twitch user to be warned.' }),
    reason: Schema.String.annotate({
      description: 'A custom reason for the warning. **Max 500 chars.**',
    }),
  }).annotate({ description: 'A list that contains information about the warning.' }),
})

export type WarnChatUserBody = Schema.Schema.Type<typeof WarnChatUserBodySchema>

export const WarnChatUserResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      broadcaster_id: Schema.String.annotate({
        description: 'The ID of the channel in which the warning will take effect.',
      }),
      user_id: Schema.String.annotate({ description: 'The ID of the warned user.' }),
      moderator_id: Schema.String.annotate({
        description: 'The ID of the user who applied the warning.',
      }),
      reason: Schema.String.annotate({ description: 'The reason provided for warning.' }),
    }),
  ).annotate({ description: 'A list that contains information about the warning.' }),
})

export type WarnChatUserResponse = Schema.Schema.Type<typeof WarnChatUserResponseSchema>

export const AddSuspiciousStatusToChatUserBodySchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description: 'The ID of the user being given the suspicious status.',
  }),
  status: Schema.Literals(['ACTIVE_MONITORING', 'RESTRICTED']).annotate({
    description:
      'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
  }),
})

export type AddSuspiciousStatusToChatUserBody = Schema.Schema.Type<
  typeof AddSuspiciousStatusToChatUserBodySchema
>

export const AddSuspiciousStatusToChatUserResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      user_id: Schema.String.annotate({
        description: 'The ID of the user being given the suspicious status.',
      }),
      broadcaster_id: Schema.String.annotate({
        description:
          'The user ID of the broadcaster indicating in which channel the status is being applied.',
      }),
      moderator_id: Schema.String.annotate({
        description: 'The user ID of the moderator who applied the last status.',
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp of the last time this user’s status was updated.' }),
      status: Schema.Literals(['ACTIVE_MONITORING', 'RESTRICTED']).annotate({
        description:
          'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
      }),
      types: Schema.Array(
        Schema.Literals([
          'MANUALLY_ADDED',
          'DETECTED_BAN_EVADER',
          'DETECTED_SUS_CHATTER',
          'BANNED_IN_SHARED_CHANNEL',
        ]),
      ).annotate({
        description:
          'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
      }),
    }),
  ).annotate({
    description:
      'An array with one object containing information about the suspicious user action.',
  }),
})

export type AddSuspiciousStatusToChatUserResponse = Schema.Schema.Type<
  typeof AddSuspiciousStatusToChatUserResponseSchema
>

export const RemoveSuspiciousStatusFromChatUserResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      user_id: Schema.String.annotate({
        description: 'The ID of the user having the suspicious status removed.',
      }),
      broadcaster_id: Schema.String.annotate({
        description:
          'The user ID of the broadcaster indicating in which channel the status is being removed.',
      }),
      moderator_id: Schema.String.annotate({
        description: 'The user ID of the moderator who modified the last status.',
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp of the last time this user’s status was updated.' }),
      status: Schema.Literal('NO_TREATMENT').annotate({
        description: 'The type of suspicious status. Possible values are: NO\\_TREATMENT',
      }),
      types: Schema.Array(
        Schema.Literals([
          'MANUALLY_ADDED',
          'DETECTED_BAN_EVADER',
          'DETECTED_SUS_CHATTER',
          'BANNED_IN_SHARED_CHANNEL',
        ]),
      ).annotate({
        description:
          'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
      }),
    }),
  ).annotate({
    description:
      'An array with one object containing information about the suspicious user action.',
  }),
})

export type RemoveSuspiciousStatusFromChatUserResponse = Schema.Schema.Type<
  typeof RemoveSuspiciousStatusFromChatUserResponseSchema
>

export const PollSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies the poll.' }),
  broadcaster_id: Schema.String.annotate({
    description: 'An ID that identifies the broadcaster that created the poll.',
  }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  title: Schema.String.annotate({
    description:
      'The question that viewers are voting on. For example, _What game should I play next?_ The title may contain a maximum of 60 characters.',
  }),
  choices: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'An ID that identifies this choice.' }),
      title: Schema.String.annotate({
        description: 'The choice’s title. The title may contain a maximum of 25 characters.',
      }),
      votes: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of votes cast for this choice.',
      }),
      channel_points_votes: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of votes cast using Channel Points.',
      }),
      bits_votes: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Not used; will be set to 0.',
      }),
    }),
  ).annotate({
    description:
      'A list of choices that viewers can choose from. The list will contain a minimum of two choices and up to a maximum of five choices.',
  }),
  bits_voting_enabled: Schema.Boolean.annotate({
    description: 'Not used; will be set to **false**.',
  }),
  bits_per_vote: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Not used; will be set to 0.',
  }),
  channel_points_voting_enabled: Schema.Boolean.annotate({
    description:
      'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
  }),
  channel_points_per_vote: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of points the viewer must spend to cast one additional vote.',
  }),
  status: Schema.Literals([
    'ACTIVE',
    'COMPLETED',
    'TERMINATED',
    'ARCHIVED',
    'MODERATED',
    'INVALID',
  ]).annotate({
    description:
      'The poll’s status. Valid values are:  \n  \n* ACTIVE — The poll is running.\n* COMPLETED — The poll ended on schedule (see the `duration` field).\n* TERMINATED — The poll was terminated before its scheduled end.\n* ARCHIVED — The poll has been archived and is no longer visible on the channel.\n* MODERATED — The poll was deleted.\n* INVALID — Something went wrong while determining the state.',
  }),
  duration: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The length of time (in seconds) that the poll will run for.',
  }),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC date and time (in RFC3339 format) of when the poll began.' }),
  ended_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The UTC date and time (in RFC3339 format) of when the poll ended. If `status` is ACTIVE, this field is set to **null**.',
  }),
})

export type Poll = Schema.Schema.Type<typeof PollSchema>

export const GetPollsResponseSchema = Schema.Struct({
  data: Schema.Array(PollSchema).annotate({
    description:
      "A list of polls. The polls are returned in descending order of start time unless you specify IDs in the request, in which case they're returned in the same order as you passed them in the request. The list is empty if the broadcaster hasn't created polls.",
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The cursor used to get the next page of results. Use the cursor to set the request's _after_ query parameter.",
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetPollsResponse = Schema.Schema.Type<typeof GetPollsResponseSchema>

export const CreatePollBodySchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description:
      'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
  }),
  title: Schema.String.annotate({
    description:
      'The question that viewers will vote on. For example, _What game should I play next?_ The question may contain a maximum of 60 characters.',
  }),
  choices: Schema.Array(
    Schema.Struct({
      title: Schema.String.annotate({
        description:
          'One of the choices the viewer may select. The choice may contain a maximum of 25 characters.',
      }),
    }),
  ).annotate({
    description:
      'A list of choices that viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 5 choices.',
  }),
  duration: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The length of time (in seconds) that the poll will run for. The minimum is 15 seconds and the maximum is 1800 seconds (30 minutes).',
  }),
  channel_points_voting_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. If **true**, the viewer may cast more than one vote but each additional vote costs the number of Channel Points specified in `channel_points_per_vote`. The default is **false** (viewers may cast only one vote). For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
    }),
  ),
  channel_points_per_vote: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of points that the viewer must spend to cast one additional vote. The minimum is 1 and the maximum is 1000000\\. Set only if `ChannelPointsVotingEnabled` is **true**.',
    }),
  ),
})

export type CreatePollBody = Schema.Schema.Type<typeof CreatePollBodySchema>

export const CreatePollResponseSchema = Schema.Struct({
  data: Schema.Array(PollSchema).annotate({
    description: 'A list that contains the single poll that you created.',
  }),
})

export type CreatePollResponse = Schema.Schema.Type<typeof CreatePollResponseSchema>

export const EndPollBodySchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description:
      'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
  }),
  id: Schema.String.annotate({ description: 'The ID of the poll to update.' }),
  status: Schema.Literals(['TERMINATED', 'ARCHIVED']).annotate({
    description:
      "The status to set the poll to. Possible case-sensitive values are:  \n  \n* TERMINATED — Ends the poll before the poll is scheduled to end. The poll remains publicly visible.\n* ARCHIVED — Ends the poll before the poll is scheduled to end, and then archives it so it's no longer publicly visible.",
  }),
})

export type EndPollBody = Schema.Schema.Type<typeof EndPollBodySchema>

export const EndPollResponseSchema = Schema.Struct({
  data: Schema.Array(PollSchema).annotate({
    description: 'A list that contains the poll that you ended.',
  }),
})

export type EndPollResponse = Schema.Schema.Type<typeof EndPollResponseSchema>

export const PredictionOutcomeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies this outcome.' }),
  title: Schema.String.annotate({ description: 'The outcome’s text.' }),
  users: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of unique viewers that chose this outcome.',
  }),
  channel_points: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of Channel Points spent by viewers on this outcome.',
  }),
  top_predictors: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        user_id: Schema.String.annotate({ description: 'An ID that identifies the viewer.' }),
        user_name: Schema.String.annotate({ description: 'The viewer’s display name.' }),
        user_login: Schema.String.annotate({ description: 'The viewer’s login name.' }),
        channel_points_used: Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The number of Channel Points the viewer spent.',
        }),
        channel_points_won: Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The number of Channel Points distributed to the viewer.',
        }),
      }),
    ),
  ).annotate({
    description: 'A list of viewers who were the top predictors; otherwise, **null** if none.',
  }),
  color: Schema.Literals(['BLUE', 'PINK']).annotate({
    description:
      'The color that visually identifies this outcome in the UX. Possible values are:  \n  \n* BLUE\n* PINK\n  \nIf the number of outcomes is two, the color is BLUE for the first outcome and PINK for the second outcome. If there are more than two outcomes, the color is BLUE for all outcomes.',
  }),
})

export type PredictionOutcome = Schema.Schema.Type<typeof PredictionOutcomeSchema>

export const PredictionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies this prediction.' }),
  broadcaster_id: Schema.String.annotate({
    description: 'An ID that identifies the broadcaster that created the prediction.',
  }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  title: Schema.String.annotate({
    description:
      'The question that the prediction asks. For example, _Will I finish this entire pizza?_',
  }),
  winning_outcome_id: Schema.NullOr(Schema.String).annotate({
    description: 'The ID of the winning outcome. Is **null** unless `status` is RESOLVED.',
  }),
  outcomes: Schema.Array(PredictionOutcomeSchema).annotate({
    description: 'The list of possible outcomes for the prediction.',
  }),
  prediction_window: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The length of time (in seconds) that the prediction will run for.',
  }),
  status: Schema.Literals(['ACTIVE', 'CANCELED', 'LOCKED', 'RESOLVED']).annotate({
    description:
      'The prediction’s status. Valid values are:  \n  \n* ACTIVE — The Prediction is running and viewers can make predictions.\n* CANCELED — The broadcaster canceled the Prediction and refunded the Channel Points to the participants.\n* LOCKED — The broadcaster locked the Prediction, which means viewers can no longer make predictions.\n* RESOLVED — The winning outcome was determined and the Channel Points were distributed to the viewers who predicted the correct outcome.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC date and time of when the Prediction began.' }),
  ended_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The UTC date and time of when the Prediction ended. If `status` is ACTIVE, this is set to **null**.',
  }),
  locked_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The UTC date and time of when the Prediction was locked. If `status` is not LOCKED, this is set to **null**.',
  }),
})

export type Prediction = Schema.Schema.Type<typeof PredictionSchema>

export const GetPredictionsResponseSchema = Schema.Struct({
  data: Schema.Array(PredictionSchema).annotate({
    description:
      'The broadcaster’s list of Channel Points Predictions. The list is sorted in descending ordered by when the prediction began (the most recent prediction is first). The list is empty if the broadcaster hasn’t created predictions.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetPredictionsResponse = Schema.Schema.Type<typeof GetPredictionsResponseSchema>

export const CreatePredictionBodySchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description:
      'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
  }),
  title: Schema.String.annotate({
    description:
      'The question that the broadcaster is asking. For example, _Will I finish this entire pizza?_ The title is limited to a maximum of 45 characters.',
  }),
  outcomes: Schema.Array(
    Schema.Struct({
      title: Schema.String.annotate({
        description:
          'The text of one of the outcomes that the viewer may select. The title is limited to a maximum of 25 characters.',
      }),
    }),
  ).annotate({
    description:
      'The list of possible outcomes that the viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 10 choices.',
  }),
  prediction_window: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The length of time (in seconds) that the prediction will run for. The minimum is 30 seconds and the maximum is 1800 seconds (30 minutes).',
  }),
})

export type CreatePredictionBody = Schema.Schema.Type<typeof CreatePredictionBodySchema>

export const CreatePredictionResponseSchema = Schema.Struct({
  data: Schema.Array(PredictionSchema).annotate({
    description: 'A list that contains the single prediction that you created.',
  }),
})

export type CreatePredictionResponse = Schema.Schema.Type<typeof CreatePredictionResponseSchema>

export const EndPredictionBodySchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({
    description:
      'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
  }),
  id: Schema.String.annotate({ description: 'The ID of the prediction to update.' }),
  status: Schema.Literals(['RESOLVED', 'CANCELED', 'LOCKED']).annotate({
    description:
      'The status to set the prediction to. Possible case-sensitive values are:  \n  \n* RESOLVED — The winning outcome is determined and the Channel Points are distributed to the viewers who predicted the correct outcome.\n* CANCELED — The broadcaster is canceling the prediction and sending refunds to the participants.\n* LOCKED — The broadcaster is locking the prediction, which means viewers may no longer make predictions.\n  \nThe broadcaster can update an active prediction to LOCKED, RESOLVED, or CANCELED; and update a locked prediction to RESOLVED or CANCELED.  \n  \nThe broadcaster has up to 24 hours after the prediction window closes to resolve the prediction. If not, Twitch sets the status to CANCELED and returns the points.',
  }),
  winning_outcome_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the winning outcome. You must set this parameter if you set `status` to RESOLVED.',
    }),
  ),
})

export type EndPredictionBody = Schema.Schema.Type<typeof EndPredictionBodySchema>

export const EndPredictionResponseSchema = Schema.Struct({
  data: Schema.Array(PredictionSchema).annotate({
    description: 'A list that contains the single prediction that you updated.',
  }),
})

export type EndPredictionResponse = Schema.Schema.Type<typeof EndPredictionResponseSchema>

export const StartARaidResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The UTC date and time, in RFC3339 format, of when the raid was requested.',
      }),
      is_mature: Schema.Boolean.annotate({
        description:
          '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the channel being raided contains mature content.',
      }),
    }),
  ).annotate({
    description: 'A list that contains a single object with information about the pending raid.',
  }),
})

export type StartARaidResponse = Schema.Schema.Type<typeof StartARaidResponseSchema>

export const ChannelStreamScheduleSegmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies this broadcast segment.' }),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of when the broadcast starts.',
  }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of when the broadcast ends.',
  }),
  title: Schema.String.annotate({ description: 'The broadcast segment’s title.' }),
  canceled_until: Schema.NullOr(Schema.String).annotate({
    description:
      'Indicates whether the broadcaster canceled this segment of a recurring broadcast. If the broadcaster canceled this segment, this field is set to the same value that’s in the `end_time` field; otherwise, it’s set to **null**.',
  }),
  category: Schema.Struct({
    id: Schema.String.annotate({
      description:
        'An ID that identifies the category that best represents the content that the broadcaster plans to stream. For example, the game’s ID if the broadcaster will play a game or the Just Chatting ID if the broadcaster will host a talk show.',
    }),
    name: Schema.String.annotate({
      description:
        'The name of the category. For example, the game’s title if the broadcaster will play a game or Just Chatting if the broadcaster will host a talk show.',
    }),
  }).annotate({
    description:
      'The type of content that the broadcaster plans to stream or **null** if not specified.',
  }),
  is_recurring: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the broadcast is part of a recurring series that streams at the same time each week or is a one-time broadcast. Is **true** if the broadcast is part of a recurring series.',
  }),
})

export type ChannelStreamScheduleSegment = Schema.Schema.Type<
  typeof ChannelStreamScheduleSegmentSchema
>

export const GetChannelStreamScheduleResponseSchema = Schema.Struct({
  data: Schema.Struct({
    segments: Schema.Array(ChannelStreamScheduleSegmentSchema).annotate({
      description: 'The list of broadcasts in the broadcaster’s streaming schedule.',
    }),
    broadcaster_id: Schema.String.annotate({
      description: 'The ID of the broadcaster that owns the broadcast schedule.',
    }),
    broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
    broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
    vacation: Schema.Struct({
      start_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
      }),
      end_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
      }),
    }).annotate({
      description:
        'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
    }),
    pagination: Schema.optionalKey(
      Schema.Struct({
        cursor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
          }),
        ),
      }).annotate({
        description:
          'The information used to page through a list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
      }),
    ),
  }).annotate({ description: 'The broadcaster’s streaming schedule.' }),
})

export type GetChannelStreamScheduleResponse = Schema.Schema.Type<
  typeof GetChannelStreamScheduleResponseSchema
>

export const CreateChannelStreamScheduleSegmentBodySchema = Schema.Struct({
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2021-07-01T18:00:00Z).',
  }),
  timezone: Schema.String.annotate({
    description:
      'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
  }),
  duration: Schema.String.annotate({
    description:
      'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
  }),
  is_recurring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that determines whether the broadcast recurs weekly. Is **true** if the broadcast recurs weekly. Only partners and affiliates may add non-recurring broadcasts.',
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The broadcast’s title. The title may contain a maximum of 140 characters.',
    }),
  ),
})

export type CreateChannelStreamScheduleSegmentBody = Schema.Schema.Type<
  typeof CreateChannelStreamScheduleSegmentBodySchema
>

export const CreateChannelStreamScheduleSegmentResponseSchema = Schema.Struct({
  data: Schema.Struct({
    segments: Schema.Array(ChannelStreamScheduleSegmentSchema).annotate({
      description: 'A list that contains the single broadcast segment that you added.',
    }),
    broadcaster_id: Schema.String.annotate({
      description: 'The ID of the broadcaster that owns the broadcast schedule.',
    }),
    broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
    broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
    vacation: Schema.Struct({
      start_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
      }),
      end_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
      }),
    }).annotate({
      description:
        'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
    }),
  }).annotate({ description: 'The broadcaster’s streaming scheduled.' }),
})

export type CreateChannelStreamScheduleSegmentResponse = Schema.Schema.Type<
  typeof CreateChannelStreamScheduleSegmentResponseSchema
>

export const UpdateChannelStreamScheduleSegmentBodySchema = Schema.Struct({
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2022-08-02T06:00:00Z).  \n  \n**NOTE**: Only partners and affiliates may update a broadcast’s start time and only for non-recurring segments.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The broadcast’s title. The title may contain a maximum of 140 characters.',
    }),
  ),
  is_canceled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A Boolean value that indicates whether the broadcast is canceled. Set to **true** to cancel the segment.  \n  \n**NOTE**: For recurring segments, the API cancels the first segment after the current UTC date and time and not the specified segment (unless the specified segment is the next segment after the current UTC date and time).',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
    }),
  ),
})

export type UpdateChannelStreamScheduleSegmentBody = Schema.Schema.Type<
  typeof UpdateChannelStreamScheduleSegmentBodySchema
>

export const UpdateChannelStreamScheduleSegmentResponseSchema = Schema.Struct({
  data: Schema.Struct({
    segments: Schema.Array(ChannelStreamScheduleSegmentSchema).annotate({
      description: 'A list that contains the single broadcast segment that you updated.',
    }),
    broadcaster_id: Schema.String.annotate({
      description: 'The ID of the broadcaster that owns the broadcast schedule.',
    }),
    broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
    broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
    vacation: Schema.Struct({
      start_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
      }),
      end_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
      }),
    }).annotate({
      description:
        'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
    }),
  }).annotate({ description: 'The broadcaster’s streaming scheduled.' }),
})

export type UpdateChannelStreamScheduleSegmentResponse = Schema.Schema.Type<
  typeof UpdateChannelStreamScheduleSegmentResponseSchema
>

export const CategorySchema = Schema.Struct({
  box_art_url: Schema.String.annotate({
    description: 'A URL to an image of the game’s box art or streaming category.',
  }),
  name: Schema.String.annotate({ description: 'The name of the game or category.' }),
  id: Schema.String.annotate({
    description: 'An ID that uniquely identifies the game or category.',
  }),
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const SearchCategoriesResponseSchema = Schema.Struct({
  data: Schema.Array(CategorySchema).annotate({
    description:
      'The list of games or categories that match the query. The list is empty if there are no matches.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type SearchCategoriesResponse = Schema.Schema.Type<typeof SearchCategoriesResponseSchema>

export const ChannelSchema = Schema.Struct({
  broadcaster_language: Schema.String.annotate({
    description:
      'The ISO 639-1 two-letter language code of the language used by the broadcaster. For example, _en_ for English. If the broadcaster uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang), the value is _other_.',
  }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  display_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  game_id: Schema.String.annotate({
    description: 'The ID of the game that the broadcaster is playing or last played.',
  }),
  game_name: Schema.String.annotate({
    description: 'The name of the game that the broadcaster is playing or last played.',
  }),
  id: Schema.String.annotate({
    description: 'An ID that uniquely identifies the channel (this is the broadcaster’s ID).',
  }),
  is_live: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the broadcaster is streaming live. Is **true** if the broadcaster is streaming live; otherwise, **false**.',
  }),
  tag_ids: Schema.Array(Schema.String).annotate({
    description:
      '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
    jsonSchemaDeprecated: true,
  }),
  tags: Schema.Array(Schema.String).annotate({ description: 'The tags applied to the channel.' }),
  thumbnail_url: Schema.String.annotate({
    description: 'A URL to a thumbnail of the broadcaster’s profile image.',
  }),
  title: Schema.String.annotate({
    description: 'The stream’s title. Is an empty string if the broadcaster didn’t set it.',
  }),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The UTC date and time (in RFC3339 format) of when the broadcaster started streaming. The string is empty if the broadcaster is not streaming live.',
  }),
})

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const SearchChannelsResponseSchema = Schema.Struct({
  data: Schema.Array(ChannelSchema).annotate({
    description:
      'The list of channels that match the query. The list is empty if there are no matches.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type SearchChannelsResponse = Schema.Schema.Type<typeof SearchChannelsResponseSchema>

export const GetStreamKeyResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      stream_key: Schema.String.annotate({ description: 'The channel’s stream key.' }),
    }),
  ).annotate({ description: 'A list that contains the channel’s stream key.' }),
})

export type GetStreamKeyResponse = Schema.Schema.Type<typeof GetStreamKeyResponseSchema>

export const StreamSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'An ID that identifies the stream. You can use this ID later to look up the video on demand (VOD).',
  }),
  user_id: Schema.String.annotate({
    description: 'The ID of the user that’s broadcasting the stream.',
  }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  game_id: Schema.String.annotate({ description: 'The ID of the category or game being played.' }),
  game_name: Schema.String.annotate({
    description: 'The ID of the category or game being played.',
  }),
  type: Schema.Literal('live').annotate({
    description:
      'The type of stream. Possible values are:  \n  \n* live\n  \nIf an error occurs, this field is set to an empty string.',
  }),
  title: Schema.String.annotate({
    description: 'The stream’s title. Is an empty string if not set.',
  }),
  viewer_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of users watching the stream.',
  }),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of when the broadcast began.',
  }),
  language: Schema.String.annotate({
    description:
      'The language that the stream uses. This is an ISO 639-1 two-letter language code or _other_ if the stream uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang).',
  }),
  thumbnail_url: Schema.String.annotate({
    description:
      'A URL to an image of a frame from the last 5 minutes of the stream. Replace the width and height placeholders in the URL (`{width}x{height}`) with the size of the image you want, in pixels.',
  }),
  tag_ids: Schema.Array(Schema.String).annotate({
    description:
      '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
    jsonSchemaDeprecated: true,
  }),
  tags: Schema.Array(Schema.String).annotate({ description: 'The tags applied to the stream.' }),
  is_mature: Schema.Boolean.annotate({
    description:
      '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the stream is meant for mature audiences.',
  }),
})

export type Stream = Schema.Schema.Type<typeof StreamSchema>

export const GetStreamsResponseSchema = Schema.Struct({
  data: Schema.Array(StreamSchema).annotate({ description: 'The list of streams.' }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
        }),
      ),
    }).annotate({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetStreamsResponse = Schema.Schema.Type<typeof GetStreamsResponseSchema>

export const GetFollowedStreamsResponseSchema = Schema.Struct({
  data: Schema.Array(StreamSchema).annotate({
    description:
      'The list of live streams of broadcasters that the specified user follows. The list is in descending order by the number of viewers watching the stream. Because viewers come and go during a stream, it’s possible to find duplicate or missing streams in the list as you page through the results. The list is empty if none of the followed broadcasters are streaming live.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
        }),
      ),
    }).annotate({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetFollowedStreamsResponse = Schema.Schema.Type<typeof GetFollowedStreamsResponseSchema>

export const CreateStreamMarkerBodySchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description:
      'The ID of the broadcaster that’s streaming content. This ID must match the user ID in the access token or the user in the access token must be one of the broadcaster’s editors.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short description of the marker to help the user remember why they marked the location. The maximum length of the description is 140 characters.',
    }),
  ),
})

export type CreateStreamMarkerBody = Schema.Schema.Type<typeof CreateStreamMarkerBodySchema>

export const StreamMarkerCreatedSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies this marker.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of when the user created the marker.',
  }),
  position_seconds: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The relative offset (in seconds) of the marker from the beginning of the stream.',
  }),
  description: Schema.String.annotate({
    description:
      'A description that the user gave the marker to help them remember why they marked the location.',
  }),
})

export type StreamMarkerCreated = Schema.Schema.Type<typeof StreamMarkerCreatedSchema>

export const CreateStreamMarkerResponseSchema = Schema.Struct({
  data: Schema.Array(StreamMarkerCreatedSchema).annotate({
    description: 'A list that contains the single marker that you added.',
  }),
})

export type CreateStreamMarkerResponse = Schema.Schema.Type<typeof CreateStreamMarkerResponseSchema>

export const StreamMarkersSchema = Schema.Struct({
  user_id: Schema.String.annotate({ description: 'The ID of the user that created the marker.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
  videos: Schema.Array(
    Schema.Struct({
      video_id: Schema.String.annotate({ description: 'An ID that identifies this video.' }),
      markers: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'An ID that identifies this marker.' }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The UTC date and time (in RFC3339 format) of when the user created the marker.',
          }),
          description: Schema.String.annotate({
            description:
              'The description that the user gave the marker to help them remember why they marked the location. Is an empty string if the user didn’t provide one.',
          }),
          position_seconds: Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'The relative offset (in seconds) of the marker from the beginning of the stream.',
          }),
          url: Schema.String.annotate({
            description: 'A URL that opens the video in Twitch Highlighter.',
          }),
        }),
      ).annotate({
        description:
          'The list of markers in this video. The list in ascending order by when the marker was created.',
      }),
    }),
  ).annotate({
    description: 'A list of videos that contain markers. The list contains a single video.',
  }),
})

export type StreamMarkers = Schema.Schema.Type<typeof StreamMarkersSchema>

export const GetStreamMarkersResponseSchema = Schema.Struct({
  data: Schema.Array(StreamMarkersSchema).annotate({
    description: 'The list of markers grouped by the user that created the marks.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
        }),
      ),
    }).annotate({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetStreamMarkersResponse = Schema.Schema.Type<typeof GetStreamMarkersResponseSchema>

export const BroadcasterSubscriptionSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({ description: 'An ID that identifies the broadcaster.' }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  gifter_id: Schema.String.annotate({
    description:
      'The ID of the user that gifted the subscription to the user. Is an empty string if `is_gift` is **false**.',
  }),
  gifter_login: Schema.String.annotate({
    description: 'The gifter’s login name. Is an empty string if `is_gift` is **false**.',
  }),
  gifter_name: Schema.String.annotate({
    description: 'The gifter’s display name. Is an empty string if `is_gift` is **false**.',
  }),
  is_gift: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
  }),
  plan_name: Schema.String.annotate({ description: 'The name of the subscription.' }),
  tier: Schema.Literals(['1000', '2000', '3000']).annotate({
    description:
      'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
  }),
  user_id: Schema.String.annotate({ description: 'An ID that identifies the subscribing user.' }),
  user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
  user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
})

export type BroadcasterSubscription = Schema.Schema.Type<typeof BroadcasterSubscriptionSchema>

export const GetBroadcasterSubscriptionsResponseSchema = Schema.Struct({
  data: Schema.Array(BroadcasterSubscriptionSchema).annotate({
    description:
      'The list of users that subscribe to the broadcaster. The list is empty if the broadcaster has no subscribers.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next or previous page of results. Use the cursor to set the request’s _after_ or _before_ query parameter depending on whether you’re paging forwards or backwards.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
  points: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The current number of subscriber points earned by this broadcaster. Points are based on the subscription tier of each user that subscribes to this broadcaster. For example, a Tier 1 subscription is worth 1 point, Tier 2 is worth 2 points, and Tier 3 is worth 6 points. The number of points determines the number of emote slots that are unlocked for the broadcaster (see [Subscriber Emote Slots](https://help.twitch.tv/s/article/subscriber-emote-guide#emoteslots)).  \n  \nIf the `user_id` query parameter is used, this field will be null.',
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The total number of users that subscribe to this broadcaster.  \n  \nIf the `user_id` query parameter is used, this field will be null.',
  }),
})

export type GetBroadcasterSubscriptionsResponse = Schema.Schema.Type<
  typeof GetBroadcasterSubscriptionsResponseSchema
>

export const UserSubscriptionSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({ description: 'An ID that identifies the broadcaster.' }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  gifter_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the user that gifted the subscription. The object includes this field only if `is_gift` is **true**.',
    }),
  ),
  gifter_login: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The gifter’s login name. The object includes this field only if `is_gift` is **true**.',
    }),
  ),
  gifter_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The gifter’s display name. The object includes this field only if `is_gift` is **true**.',
    }),
  ),
  is_gift: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
  }),
  tier: Schema.Literals(['1000', '2000', '3000']).annotate({
    description:
      'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
  }),
})

export type UserSubscription = Schema.Schema.Type<typeof UserSubscriptionSchema>

export const CheckUserSubscriptionResponseSchema = Schema.Struct({
  data: Schema.Array(UserSubscriptionSchema).annotate({
    description:
      'A list that contains a single object with information about the user’s subscription.',
  }),
})

export type CheckUserSubscriptionResponse = Schema.Schema.Type<
  typeof CheckUserSubscriptionResponseSchema
>

export const StreamTagSchema = Schema.Struct({
  tag_id: Schema.String.annotate({ description: 'An ID that identifies this tag.' }),
  is_auto: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the tag is an automatic tag. An automatic tag is one that Twitch adds to the stream. Broadcasters may not add automatic tags to their channel. The value is **true** if the tag is an automatic tag; otherwise, **false**.',
  }),
  localization_names: Schema.Record(Schema.String, Schema.String).annotate({
    description:
      'A dictionary that contains the localized names of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized name.',
  }),
  localization_descriptions: Schema.Record(Schema.String, Schema.String).annotate({
    description:
      'A dictionary that contains the localized descriptions of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized description.',
  }),
})

export type StreamTag = Schema.Schema.Type<typeof StreamTagSchema>

export const GetAllStreamTagsResponseSchema = Schema.Struct({
  data: Schema.Array(StreamTagSchema).annotate({
    description: 'The list of stream tags that the broadcaster can apply to their channel.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forwards through the results.',
        }),
      ),
    }).annotate({
      description:
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
}).annotate({ jsonSchemaDeprecated: true })

export type GetAllStreamTagsResponse = Schema.Schema.Type<typeof GetAllStreamTagsResponseSchema>

export const GetStreamTagsResponseSchema = Schema.Struct({
  data: Schema.Array(StreamTagSchema).annotate({
    description:
      'The list of stream tags. The list is empty if the broadcaster or Twitch hasn’t added tags to the broadcaster’s channel.',
  }),
}).annotate({ jsonSchemaDeprecated: true })

export type GetStreamTagsResponse = Schema.Schema.Type<typeof GetStreamTagsResponseSchema>

export const ChannelTeamSchema = Schema.Struct({
  broadcaster_id: Schema.String.annotate({ description: 'An ID that identifies the broadcaster.' }),
  broadcaster_login: Schema.String.annotate({ description: 'The broadcaster’s login name.' }),
  broadcaster_name: Schema.String.annotate({ description: 'The broadcaster’s display name.' }),
  background_image_url: Schema.NullOr(Schema.String).annotate({
    description:
      'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
  }),
  banner: Schema.NullOr(Schema.String).annotate({
    description:
      'A URL to the team’s banner. This field is **null** if the team does not have a banner set.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of when the team was created.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of the last time the team was updated.',
  }),
  info: Schema.String.annotate({
    description:
      'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
  }),
  thumbnail_url: Schema.String.annotate({
    description: 'A URL to a thumbnail image of the team’s logo.',
  }),
  team_name: Schema.String.annotate({ description: 'The team’s name.' }),
  team_display_name: Schema.String.annotate({ description: 'The team’s display name.' }),
  id: Schema.String.annotate({ description: 'An ID that identifies the team.' }),
})

export type ChannelTeam = Schema.Schema.Type<typeof ChannelTeamSchema>

export const GetChannelTeamsResponseSchema = Schema.Struct({
  data: Schema.Array(ChannelTeamSchema).annotate({
    description:
      'The list of teams that the broadcaster is a member of. Returns an empty array if the broadcaster is not a member of a team.',
  }),
})

export type GetChannelTeamsResponse = Schema.Schema.Type<typeof GetChannelTeamsResponseSchema>

export const TeamSchema = Schema.Struct({
  users: Schema.Array(
    Schema.Struct({
      user_id: Schema.String.annotate({ description: 'An ID that identifies the team member.' }),
      user_login: Schema.String.annotate({ description: 'The team member’s login name.' }),
      user_name: Schema.String.annotate({ description: 'The team member’s display name.' }),
    }),
  ).annotate({ description: 'The list of team members.' }),
  background_image_url: Schema.NullOr(Schema.String).annotate({
    description:
      'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
  }),
  banner: Schema.NullOr(Schema.String).annotate({
    description:
      'A URL to the team’s banner. This field is **null** if the team does not have a banner image set.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of when the team was created.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC date and time (in RFC3339 format) of the last time the team was updated.',
  }),
  info: Schema.String.annotate({
    description:
      'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
  }),
  thumbnail_url: Schema.String.annotate({
    description: 'A URL to a thumbnail image of the team’s logo.',
  }),
  team_name: Schema.String.annotate({ description: 'The team’s name.' }),
  team_display_name: Schema.String.annotate({ description: 'The team’s display name.' }),
  id: Schema.String.annotate({ description: 'An ID that identifies the team.' }),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const GetTeamsResponseSchema = Schema.Struct({
  data: Schema.Array(TeamSchema).annotate({
    description: 'A list that contains the single team that you requested.',
  }),
})

export type GetTeamsResponse = Schema.Schema.Type<typeof GetTeamsResponseSchema>

export const UserSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies the user.' }),
  login: Schema.String.annotate({ description: "The user's login name." }),
  display_name: Schema.String.annotate({ description: "The user's display name." }),
  type: Schema.Literals(['admin', 'global_mod', 'staff', '']).annotate({
    description:
      'The type of user. Possible values are:  \n  \n* admin — Twitch administrator\n* global\\_mod\n* staff — Twitch staff\n* "" — Normal user',
  }),
  broadcaster_type: Schema.Literals(['affiliate', 'partner', '']).annotate({
    description:
      'The type of broadcaster. Possible values are:  \n  \n* affiliate — An [affiliate broadcaster](https://help.twitch.tv/s/article/joining-the-affiliate-program)\n* partner — A [partner broadcaster](https://help.twitch.tv/s/article/partner-program-overview)\n* "" — A normal broadcaster',
  }),
  description: Schema.String.annotate({ description: "The user's description of their channel." }),
  profile_image_url: Schema.String.annotate({ description: "A URL to the user's profile image." }),
  offline_image_url: Schema.String.annotate({ description: "A URL to the user's offline image." }),
  view_count: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The number of times the user\'s channel has been viewed.  \n  \n**NOTE**: This field has been deprecated (see [Get Users API endpoint – "view\\_count" deprecation](https://discuss.dev.twitch.tv/t/get-users-api-endpoint-view-count-deprecation/37777)). Any data in this field is not valid and should not be used.',
    jsonSchemaDeprecated: true,
  }),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's verified email address. The object includes this field only if the user access token includes the **user:read:email** scope.  \n  \nIf the request contains more than one user, only the user associated with the access token that provided consent will include an email address — the email address for all other users will be empty.",
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "The UTC date and time that the user's account was created. The timestamp is in RFC3339 format.",
  }),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const GetUsersResponseSchema = Schema.Struct({
  data: Schema.Array(UserSchema).annotate({ description: 'The list of users.' }),
})

export type GetUsersResponse = Schema.Schema.Type<typeof GetUsersResponseSchema>

export const UpdateUserResponseSchema = Schema.Struct({
  data: Schema.Array(UserSchema).annotate({
    description: 'A list contains the single user that you updated.',
  }),
})

export type UpdateUserResponse = Schema.Schema.Type<typeof UpdateUserResponseSchema>

export const GetAuthorizationByUserResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      user_id: Schema.String.annotate({ description: 'The user’s ID.' }),
      user_name: Schema.String.annotate({ description: 'The user’s display name.' }),
      user_login: Schema.String.annotate({ description: 'The user’s login name.' }),
      scopes: Schema.Array(
        Schema.Literals([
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
      ).annotate({
        description: 'An array of all the scopes the user has granted to the client ID.',
      }),
      has_authorized: Schema.Boolean.annotate({
        description:
          'A boolean indicating whether or not the specified user has authorized this application.',
      }),
    }),
  ).annotate({ description: 'List of users and their authorized scopes.' }),
})

export type GetAuthorizationByUserResponse = Schema.Schema.Type<
  typeof GetAuthorizationByUserResponseSchema
>

export const UserBlockListSchema = Schema.Struct({
  user_id: Schema.String.annotate({ description: 'An ID that identifies the blocked user.' }),
  user_login: Schema.String.annotate({ description: 'The blocked user’s login name.' }),
  display_name: Schema.String.annotate({ description: 'The blocked user’s display name.' }),
})

export type UserBlockList = Schema.Schema.Type<typeof UserBlockListSchema>

export const GetUserBlockListResponseSchema = Schema.Struct({
  data: Schema.Array(UserBlockListSchema).annotate({
    description:
      'The list of blocked users. The list is in descending order by when the user was blocked.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetUserBlockListResponse = Schema.Schema.Type<typeof GetUserBlockListResponseSchema>

export const UserExtensionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies the extension.' }),
  version: Schema.String.annotate({ description: "The extension's version." }),
  name: Schema.String.annotate({ description: "The extension's name." }),
  can_activate: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines whether the extension is configured and can be activated. Is **true** if the extension is configured and can be activated.',
  }),
  type: Schema.Array(Schema.Literals(['component', 'mobile', 'overlay', 'panel'])).annotate({
    description:
      'The extension types that you can activate for this extension. Possible values are:  \n  \n* component\n* mobile\n* overlay\n* panel',
  }),
})

export type UserExtension = Schema.Schema.Type<typeof UserExtensionSchema>

export const GetUserExtensionsResponseSchema = Schema.Struct({
  data: Schema.Array(UserExtensionSchema).annotate({
    description: 'The list of extensions that the user has installed.',
  }),
})

export type GetUserExtensionsResponse = Schema.Schema.Type<typeof GetUserExtensionsResponseSchema>

export const UserExtensionPanelSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'An ID that identifies the extension.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The extension’s version.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The extension’s name.' })),
})

export type UserExtensionPanel = Schema.Schema.Type<typeof UserExtensionPanelSchema>

export const UserExtensionPanelUpdateSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'An ID that identifies the extension.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The extension’s version.' })),
})

export type UserExtensionPanelUpdate = Schema.Schema.Type<typeof UserExtensionPanelUpdateSchema>

export const UserExtensionOverlaySchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'An ID that identifies the extension.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The extension’s version.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The extension’s name.' })),
})

export type UserExtensionOverlay = Schema.Schema.Type<typeof UserExtensionOverlaySchema>

export const UserExtensionOverlayUpdateSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'An ID that identifies the extension.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The extension’s version.' })),
})

export type UserExtensionOverlayUpdate = Schema.Schema.Type<typeof UserExtensionOverlayUpdateSchema>

export const UserExtensionComponentSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'An ID that identifies the extension.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The extension’s version.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The extension’s name.' })),
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The x-coordinate where the extension is placed.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The y-coordinate where the extension is placed.',
    }),
  ),
})

export type UserExtensionComponent = Schema.Schema.Type<typeof UserExtensionComponentSchema>

export const UserExtensionComponentUpdateSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'An ID that identifies the extension.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The extension’s version.' })),
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The x-coordinate where the extension is placed.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The y-coordinate where the extension is placed.',
    }),
  ),
})

export type UserExtensionComponentUpdate = Schema.Schema.Type<
  typeof UserExtensionComponentUpdateSchema
>

export const GetUserActiveExtensionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      panel: Schema.optionalKey(
        Schema.Record(Schema.String, UserExtensionPanelSchema).annotate({
          description:
            'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
        }),
      ),
      overlay: Schema.optionalKey(
        Schema.Record(Schema.String, UserExtensionOverlaySchema).annotate({
          description:
            'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
        }),
      ),
      component: Schema.optionalKey(
        Schema.Record(Schema.String, UserExtensionComponentSchema).annotate({
          description:
            'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
        }),
      ),
    }).annotate({ description: 'The active extensions that the broadcaster has installed.' }),
  ),
})

export type GetUserActiveExtensionsResponse = Schema.Schema.Type<
  typeof GetUserActiveExtensionsResponseSchema
>

export const UpdateUserExtensionsBodySchema = Schema.Struct({
  data: Schema.Struct({
    panel: Schema.optionalKey(Schema.Record(Schema.String, UserExtensionPanelUpdateSchema)),
    overlay: Schema.optionalKey(Schema.Record(Schema.String, UserExtensionOverlayUpdateSchema)),
    component: Schema.optionalKey(Schema.Record(Schema.String, UserExtensionComponentUpdateSchema)),
  }).annotate({
    description:
      'The extensions to update. The `data` field is a dictionary of extension types. The dictionary’s possible keys are: panel, overlay, or component. The key’s value is a dictionary of extensions.  \n  \nFor the extension’s dictionary, the key is a sequential number beginning with 1\\. For panel and overlay extensions, the key’s value is an object that contains the following fields: `active` (true/false), `id` (the extension’s ID), and `version` (the extension’s version).  \n  \nFor component extensions, the key’s value includes the above fields plus the `x` and `y` fields, which identify the coordinate where the extension is placed.',
  }),
})

export type UpdateUserExtensionsBody = Schema.Schema.Type<typeof UpdateUserExtensionsBodySchema>

export const UpdateUserExtensionsResponseSchema = Schema.Struct({
  data: Schema.Struct({
    panel: Schema.Record(Schema.String, UserExtensionPanelSchema).annotate({
      description:
        'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
    }),
    overlay: Schema.Record(Schema.String, UserExtensionOverlaySchema).annotate({
      description:
        'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
    }),
    component: Schema.Record(Schema.String, UserExtensionComponentSchema).annotate({
      description:
        'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
    }),
  }).annotate({ description: 'The extensions that the broadcaster updated.' }),
})

export type UpdateUserExtensionsResponse = Schema.Schema.Type<
  typeof UpdateUserExtensionsResponseSchema
>

export const VideoSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'An ID that identifies the video.' }),
  stream_id: Schema.NullOr(Schema.String).annotate({
    description:
      'The ID of the stream that the video originated from if the video\'s type is "archive;" otherwise, **null**.',
  }),
  user_id: Schema.String.annotate({
    description: 'The ID of the broadcaster that owns the video.',
  }),
  user_login: Schema.String.annotate({ description: "The broadcaster's login name." }),
  user_name: Schema.String.annotate({ description: "The broadcaster's display name." }),
  title: Schema.String.annotate({ description: "The video's title." }),
  description: Schema.String.annotate({ description: "The video's description." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time, in UTC, of when the video was created. The timestamp is in RFC3339 format.',
  }),
  published_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time, in UTC, of when the video was published. The timestamp is in RFC3339 format.',
  }),
  url: Schema.String.annotate({ description: "The video's URL." }),
  thumbnail_url: Schema.String.annotate({
    description:
      'A URL to a thumbnail image of the video. Before using the URL, you must replace the `%{width}` and `%{height}` placeholders with the width and height of the thumbnail you want returned. Due to current limitations, `${width}` must be 320 and `${height}` must be 180.',
  }),
  viewable: Schema.String.annotate({
    description: "The video's viewable state. Always set to **public**.",
  }),
  view_count: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of times that users have watched the video.',
  }),
  language: Schema.String.annotate({
    description:
      'The ISO 639-1 two-letter language code that the video was broadcast in. For example, the language code is DE if the video was broadcast in German. For a list of supported languages, see [Supported Stream Language](https://help.twitch.tv/s/article/languages-on-twitch#streamlang). The language value is "other" if the video was broadcast in a language not in the list of supported languages.',
  }),
  type: Schema.Literals(['archive', 'highlight', 'upload']).annotate({
    description:
      "The video's type. Possible values are:  \n  \n* archive — An on-demand video (VOD) of one of the broadcaster's past streams.\n* highlight — A highlight reel of one of the broadcaster's past streams. See [Creating Highlights](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n* upload — A video that the broadcaster uploaded to their video library. See Upload under [Video Producer](https://help.twitch.tv/s/article/video-on-demand?language=en%5FUS#videoproducer).",
  }),
  duration: Schema.String.annotate({
    description:
      "The video's length in ISO 8601 duration format. For example, 3m21s represents 3 minutes, 21 seconds.",
  }),
  muted_segments: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        duration: Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The duration of the muted segment, in seconds.',
        }),
        offset: Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The offset, in seconds, from the beginning of the video to where the muted segment begins.',
        }),
      }),
    ),
  ).annotate({
    description: 'The segments that Twitch Audio Recognition muted; otherwise, **null**.',
  }),
})

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const GetVideosResponseSchema = Schema.Struct({
  data: Schema.Array(VideoSchema).annotate({
    description: 'The list of published videos that match the filter criteria.',
  }),
  pagination: Schema.optionalKey(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The cursor used to get the next page of results. Use the cursor to set the request's _after_ or _before_ query parameter depending on whether you're paging forwards or backwards through the results.",
        }),
      ),
    }).annotate({
      description:
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
    }),
  ),
})

export type GetVideosResponse = Schema.Schema.Type<typeof GetVideosResponseSchema>

export const DeleteVideosResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.String).annotate({
    description: 'The list of IDs of the videos that were deleted.',
  }),
})

export type DeleteVideosResponse = Schema.Schema.Type<typeof DeleteVideosResponseSchema>

export const SendWhisperBodySchema = Schema.Struct({
  message: Schema.String.annotate({
    description:
      "The whisper message to send. The message must not be empty.  \n  \nThe maximum message lengths are:  \n  \n* 500 characters if the user you're sending the message to hasn't whispered you before.\n* 10,000 characters if the user you're sending the message to has whispered you before.\n  \nMessages that exceed the maximum length are truncated.",
  }),
})

export type SendWhisperBody = Schema.Schema.Type<typeof SendWhisperBodySchema>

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
  json: Schema.toStandardSchemaV1(StartCommercialBodySchema),
  response: Schema.toStandardSchemaV1(StartCommercialResponseSchema),
})

export const getChannelsAdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAdScheduleResponseSchema),
})

export const postChannelsAdsScheduleSnoozeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SnoozeNextAdResponseSchema),
})

export const getChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetChannelInformationResponseSchema),
})

export const patchChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ModifyChannelInformationBodySchema),
})

export const getChannelsEditorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetChannelEditorsResponseSchema),
})

export const getChannelsFollowedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      broadcaster_id: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetFollowedChannelsResponseSchema),
})

export const getChannelsFollowersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.optionalKey(Schema.String),
      broadcaster_id: Schema.String,
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetChannelFollowersResponseSchema),
})

export const getChannelsVipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      broadcaster_id: Schema.String,
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetVIPsResponseSchema),
})

export const postChannelsVipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, broadcaster_id: Schema.String }),
  ),
})

export const deleteChannelsVipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, broadcaster_id: Schema.String }),
  ),
})

export const getAnalyticsExtensionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      extension_id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literal('overview_v2')),
      started_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ended_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetExtensionAnalyticsResponseSchema),
})

export const getAnalyticsGamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      game_id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literal('overview_v2')),
      started_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ended_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetGameAnalyticsResponseSchema),
})

export const getBitsLeaderboardHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      period: Schema.optionalKey(Schema.Literals(['day', 'week', 'month', 'year', 'all'])),
      started_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBitsLeaderboardResponseSchema),
})

export const getBitsCheermotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GetCheermotesResponseSchema),
})

export const getBitsCustomPowerUpsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCustomPowerUpResponseSchema),
})

export const getBitsExtensionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      should_include_all: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetExtensionBitsProductsResponseSchema),
})

export const putBitsExtensionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateExtensionBitsProductBodySchema),
  response: Schema.toStandardSchemaV1(UpdateExtensionBitsProductResponseSchema),
})

export const getExtensionsTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      extension_id: Schema.String,
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetExtensionTransactionsResponseSchema),
})

export const getExtensionsConfigurationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.optionalKey(Schema.String),
      extension_id: Schema.String,
      segment: Schema.Literals(['broadcaster', 'developer', 'global']),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetExtensionConfigurationSegmentResponseSchema),
})

export const putExtensionsConfigurationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetExtensionConfigurationSegmentBodySchema),
})

export const putExtensionsRequiredConfigurationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SetExtensionRequiredConfigurationBodySchema),
})

export const postExtensionsPubsubHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendExtensionPubSubMessageBodySchema),
})

export const getExtensionsLiveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      extension_id: Schema.String,
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetExtensionLiveChannelsResponseSchema),
})

export const getExtensionsJwtSecretsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetExtensionSecretsResponseSchema),
})

export const postExtensionsJwtSecretsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      extension_id: Schema.String,
      delay: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateExtensionSecretResponseSchema),
})

export const postExtensionsChatHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SendExtensionChatMessageBodySchema),
})

export const getExtensionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      extension_id: Schema.String,
      extension_version: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetExtensionsResponseSchema),
})

export const getExtensionsReleasedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      extension_id: Schema.String,
      extension_version: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetReleasedExtensionsResponseSchema),
})

export const getChannelPointsCustomRewardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      only_manageable_rewards: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCustomRewardResponseSchema),
})

export const postChannelPointsCustomRewardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateCustomRewardsBodySchema),
  response: Schema.toStandardSchemaV1(CreateCustomRewardsResponseSchema),
})

export const deleteChannelPointsCustomRewardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, id: Schema.String }),
  ),
})

export const patchChannelPointsCustomRewardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCustomRewardBodySchema),
  response: Schema.toStandardSchemaV1(UpdateCustomRewardResponseSchema),
})

export const getChannelPointsCustomRewardsRedemptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      reward_id: Schema.String,
      status: Schema.optionalKey(Schema.Literals(['CANCELED', 'FULFILLED', 'UNFULFILLED'])),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(Schema.Literals(['OLDEST', 'NEWEST'])),
      after: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCustomRewardRedemptionResponseSchema),
})

export const patchChannelPointsCustomRewardsRedemptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      broadcaster_id: Schema.String,
      reward_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateRedemptionStatusBodySchema),
  response: Schema.toStandardSchemaV1(UpdateRedemptionStatusResponseSchema),
})

export const getCharityCampaignsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetCharityCampaignResponseSchema),
})

export const getCharityDonationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCharityCampaignDonationsResponseSchema),
})

export const getChatChattersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetChattersResponseSchema),
})

export const getChatEmotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetChannelEmotesResponseSchema),
})

export const getChatEmotesGlobalHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetGlobalEmotesResponseSchema),
})

export const getChatEmotesSetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      emote_set_id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetEmoteSetsResponseSchema),
})

export const getChatBadgesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetChannelChatBadgesResponseSchema),
})

export const getChatBadgesGlobalHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetGlobalChatBadgesResponseSchema),
})

export const getChatSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetChatSettingsResponseSchema),
})

export const patchChatSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateChatSettingsBodySchema),
  response: Schema.toStandardSchemaV1(UpdateChatSettingsResponseSchema),
})

export const getChatEmotesUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      after: Schema.optionalKey(Schema.String),
      broadcaster_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetUserEmotesResponseSchema),
})

export const postChatAnnouncementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SendChatAnnouncementBodySchema),
})

export const postChatShoutoutsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_broadcaster_id: Schema.String,
      to_broadcaster_id: Schema.String,
      moderator_id: Schema.String,
    }),
  ),
})

export const postChatMessagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SendChatMessageBodySchema),
  response: Schema.toStandardSchemaV1(SendChatMessageResponseSchema),
})

export const getChatPinsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetPinnedChatMessageResponseSchema),
})

export const putChatPinsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      message_id: Schema.String,
      duration_seconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const deleteChatPinsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      message_id: Schema.String,
    }),
  ),
})

export const patchChatPinsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      message_id: Schema.String,
      duration_seconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getChatColorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetUserChatColorResponseSchema),
})

export const putChatColorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      color: Schema.Literals([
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
  ),
})

export const getSharedChatSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetSharedChatSessionResponseSchema),
})

export const getClipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.optionalKey(Schema.String),
      game_id: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      started_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ended_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      before: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      is_featured: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetClipsResponseSchema),
})

export const postClipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      title: Schema.optionalKey(Schema.String),
      duration: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateClipResponseSchema),
})

export const getClipsDownloadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      editor_id: Schema.String,
      broadcaster_id: Schema.String,
      clip_id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetClipsDownloadResponseSchema),
})

export const postVideosClipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      editor_id: Schema.String,
      broadcaster_id: Schema.String,
      vod_id: Schema.String,
      vod_offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      duration: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      title: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateClipFromVODResponseSchema),
})

export const getVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      user_id: Schema.optionalKey(Schema.String),
      game_id: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      period: Schema.optionalKey(Schema.Literals(['all', 'day', 'month', 'week'])),
      sort: Schema.optionalKey(Schema.Literals(['time', 'trending', 'views'])),
      type: Schema.optionalKey(Schema.Literals(['all', 'archive', 'highlight', 'upload'])),
      first: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetVideosResponseSchema),
})

export const deleteVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteVideosResponseSchema),
})

export const getEventsubConduitsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetConduitsResponseSchema),
})

export const postEventsubConduitsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateConduitsBodySchema),
  response: Schema.toStandardSchemaV1(CreateConduitsResponseSchema),
})

export const deleteEventsubConduitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchEventsubConduitsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateConduitsBodySchema),
  response: Schema.toStandardSchemaV1(UpdateConduitsResponseSchema),
})

export const getEventsubConduitsShardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      conduit_id: Schema.String,
      status: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetConduitShardsResponseSchema),
})

export const patchEventsubConduitsShardsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateConduitShardsBodySchema),
  response: Schema.toStandardSchemaV1(UpdateConduitShardsResponseSchema),
})

export const getEventsubSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      user_id: Schema.optionalKey(Schema.String),
      subscription_id: Schema.optionalKey(Schema.String),
      conduit_id: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetEventSubSubscriptionsResponseSchema),
})

export const postEventsubSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateEventSubSubscriptionBodySchema),
  response: Schema.toStandardSchemaV1(CreateEventSubSubscriptionResponseSchema),
})

export const deleteEventsubSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getContentClassificationLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(GetContentClassificationLabelsResponseSchema),
})

export const getEntitlementsDropsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      user_id: Schema.optionalKey(Schema.String),
      game_id: Schema.optionalKey(Schema.String),
      fulfillment_status: Schema.optionalKey(Schema.Literals(['CLAIMED', 'FULFILLED'])),
      after: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDropsEntitlementsResponseSchema),
})

export const patchEntitlementsDropsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateDropsEntitlementsBodySchema),
  response: Schema.toStandardSchemaV1(UpdateDropsEntitlementsResponseSchema),
})

export const getGamesTopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTopGamesResponseSchema),
})

export const getGamesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      name: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      igdb_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetGamesResponseSchema),
})

export const getGoalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetCreatorGoalsResponseSchema),
})

export const getGuestStarChannelSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetChannelGuestStarSettingsResponseSchema),
})

export const putGuestStarChannelSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateChannelGuestStarSettingsBodySchema),
})

export const getGuestStarSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetGuestStarSessionResponseSchema),
})

export const postGuestStarSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CreateGuestStarSessionResponseSchema),
})

export const deleteGuestStarSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, session_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EndGuestStarSessionResponseSchema),
})

export const getGuestStarInvitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      session_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(GetGuestStarInvitesResponseSchema),
})

export const postGuestStarInvitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      session_id: Schema.String,
      guest_id: Schema.String,
    }),
  ),
})

export const deleteGuestStarInvitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      session_id: Schema.String,
      guest_id: Schema.String,
    }),
  ),
})

export const postGuestStarSlotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      session_id: Schema.String,
      guest_id: Schema.String,
      slot_id: Schema.String,
    }),
  ),
})

export const deleteGuestStarSlotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      session_id: Schema.String,
      guest_id: Schema.String,
      slot_id: Schema.String,
      should_reinvite_guest: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchGuestStarSlotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      session_id: Schema.String,
      source_slot_id: Schema.String,
      destination_slot_id: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchGuestStarSlotSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      session_id: Schema.String,
      slot_id: Schema.String,
      is_audio_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      is_video_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      is_live: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      volume: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getHypetrainStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetHypeTrainStatusResponseSchema),
})

export const postModerationEnforcementsStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CheckAutoModStatusBodySchema),
  response: Schema.toStandardSchemaV1(CheckAutoModStatusResponseSchema),
})

export const postModerationAutomodMessageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ManageHeldAutoModMessagesBodySchema),
})

export const getModerationAutomodSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetAutoModSettingsResponseSchema),
})

export const putModerationAutomodSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAutoModSettingsBodySchema),
  response: Schema.toStandardSchemaV1(UpdateAutoModSettingsResponseSchema),
})

export const getModerationBannedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBannedUsersResponseSchema),
})

export const postModerationBansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(BanUserBodySchema),
  response: Schema.toStandardSchemaV1(BanUserResponseSchema),
})

export const deleteModerationBansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      user_id: Schema.String,
    }),
  ),
})

export const getModerationUnbanRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      status: Schema.String,
      user_id: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetUnbanRequestsResponseSchema),
})

export const patchModerationUnbanRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      unban_request_id: Schema.String,
      status: Schema.String,
      resolution_text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResolveUnbanRequestsResponseSchema),
})

export const getModerationBlockedTermsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBlockedTermsResponseSchema),
})

export const postModerationBlockedTermsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AddBlockedTermBodySchema),
  response: Schema.toStandardSchemaV1(AddBlockedTermResponseSchema),
})

export const deleteModerationBlockedTermsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      id: Schema.String,
    }),
  ),
})

export const deleteModerationChatHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      message_id: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getModerationChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      after: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetModeratedChannelsResponseSchema),
})

export const getModerationModeratorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      first: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetModeratorsResponseSchema),
})

export const postModerationModeratorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
  ),
})

export const deleteModerationModeratorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
  ),
})

export const getModerationShieldModeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetShieldModeStatusResponseSchema),
})

export const putModerationShieldModeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateShieldModeStatusBodySchema),
  response: Schema.toStandardSchemaV1(UpdateShieldModeStatusResponseSchema),
})

export const postModerationWarningsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(WarnChatUserBodySchema),
  response: Schema.toStandardSchemaV1(WarnChatUserResponseSchema),
})

export const postModerationSuspiciousUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AddSuspiciousStatusToChatUserBodySchema),
  response: Schema.toStandardSchemaV1(AddSuspiciousStatusToChatUserResponseSchema),
})

export const deleteModerationSuspiciousUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      moderator_id: Schema.String,
      user_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RemoveSuspiciousStatusFromChatUserResponseSchema),
})

export const getPollsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      first: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPollsResponseSchema),
})

export const postPollsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePollBodySchema),
  response: Schema.toStandardSchemaV1(CreatePollResponseSchema),
})

export const patchPollsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EndPollBodySchema),
  response: Schema.toStandardSchemaV1(EndPollResponseSchema),
})

export const getPredictionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      first: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPredictionsResponseSchema),
})

export const postPredictionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePredictionBodySchema),
  response: Schema.toStandardSchemaV1(CreatePredictionResponseSchema),
})

export const patchPredictionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EndPredictionBodySchema),
  response: Schema.toStandardSchemaV1(EndPredictionResponseSchema),
})

export const postRaidsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_broadcaster_id: Schema.optionalKey(Schema.String),
      to_broadcaster_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(StartARaidResponseSchema),
})

export const deleteRaidsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
})

export const getScheduleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      start_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      utc_offset: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetChannelStreamScheduleResponseSchema),
})

export const getScheduleIcalendarHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
})

export const patchScheduleSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      is_vacation_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      vacation_start_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      vacation_end_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      timezone: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postScheduleSegmentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateChannelStreamScheduleSegmentBodySchema),
  response: Schema.toStandardSchemaV1(CreateChannelStreamScheduleSegmentResponseSchema),
})

export const deleteScheduleSegmentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, id: Schema.String }),
  ),
})

export const patchScheduleSegmentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateChannelStreamScheduleSegmentBodySchema),
  response: Schema.toStandardSchemaV1(UpdateChannelStreamScheduleSegmentResponseSchema),
})

export const getSearchCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchCategoriesResponseSchema),
})

export const getSearchChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      live_only: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchChannelsResponseSchema),
})

export const getStreamsKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetStreamKeyResponseSchema),
})

export const getStreamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      user_login: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      game_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      type: Schema.optionalKey(Schema.Literals(['all', 'live'])),
      language: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      before: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetStreamsResponseSchema),
})

export const getStreamsFollowedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetFollowedStreamsResponseSchema),
})

export const getStreamsMarkersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.optionalKey(Schema.String),
      video_id: Schema.optionalKey(Schema.String),
      first: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetStreamMarkersResponseSchema),
})

export const postStreamsMarkersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateStreamMarkerBodySchema),
  response: Schema.toStandardSchemaV1(CreateStreamMarkerResponseSchema),
})

export const getStreamsTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetStreamTagsResponseSchema),
})

export const getSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      first: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBroadcasterSubscriptionsResponseSchema),
})

export const getSubscriptionsUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CheckUserSubscriptionResponseSchema),
})

export const getTagsStreamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetAllStreamTagsResponseSchema),
})

export const getTeamsChannelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetChannelTeamsResponseSchema),
})

export const getTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTeamsResponseSchema),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      login: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetUsersResponseSchema),
})

export const putUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ description: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UpdateUserResponseSchema),
})

export const getUsersBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcaster_id: Schema.String,
      first: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetUserBlockListResponseSchema),
})

export const putUsersBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      target_user_id: Schema.String,
      source_context: Schema.optionalKey(Schema.Literals(['chat', 'whisper'])),
      reason: Schema.optionalKey(Schema.Literals(['harassment', 'spam', 'other'])),
    }),
  ),
})

export const deleteUsersBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ target_user_id: Schema.String })),
})

export const getUsersExtensionsListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetUserExtensionsResponseSchema),
})

export const getUsersExtensionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(GetUserActiveExtensionsResponseSchema),
})

export const putUsersExtensionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUserExtensionsBodySchema),
  response: Schema.toStandardSchemaV1(UpdateUserExtensionsResponseSchema),
})

export const getAuthorizationUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetAuthorizationByUserResponseSchema),
})

export const postWhispersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ from_user_id: Schema.String, to_user_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SendWhisperBodySchema),
})
