import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StartCommercialBodySchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the partner or affiliate broadcaster that wants to run the commercial. This ID must match the user ID found in the OAuth token.',
    ),
  ),
  length: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The length of the commercial to run, in seconds. Twitch tries to serve a commercial that’s the requested length, but it may be shorter or longer. The maximum length you should request is 180 seconds.',
    ),
  ),
})

export type StartCommercialBody = v.InferOutput<typeof StartCommercialBodySchema>

export const StartCommercialResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        length: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The length of the commercial you requested. If you request a commercial that’s longer than 180 seconds, the API uses 180 seconds.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description('A message that indicates whether Twitch was able to serve an ad.'),
        ),
        retry_after: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of seconds you must wait before running another commercial.'),
        ),
      }),
    ),
    v.description(
      'An array that contains a single object with the status of your start commercial request.',
    ),
  ),
})

export type StartCommercialResponse = v.InferOutput<typeof StartCommercialResponseSchema>

export const GetAdScheduleResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        snooze_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of snoozes available for the broadcaster.'),
        ),
        snooze_refresh_at: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
          ),
        ),
        next_ad_at: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
          ),
        ),
        duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The length in seconds of the scheduled upcoming ad break.'),
        ),
        last_ad_at: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The UTC timestamp of the broadcaster’s last ad-break, in RFC3339 format. Empty if the channel has not run an ad or is not live.',
          ),
        ),
        preroll_free_time: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The amount of pre-roll free time remaining for the channel in seconds. Returns 0 if they are currently not pre-roll free.',
          ),
        ),
      }),
    ),
    v.description('A list that contains information related to the channel’s ad schedule.'),
  ),
})

export type GetAdScheduleResponse = v.InferOutput<typeof GetAdScheduleResponseSchema>

export const SnoozeNextAdResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        snooze_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of snoozes available for the broadcaster.'),
        ),
        snooze_refresh_at: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The UTC timestamp when the broadcaster will gain an additional snooze, in RFC3339 format. Can be `0`.',
          ),
        ),
        next_ad_at: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The UTC timestamp of the broadcaster’s next scheduled ad, in RFC3339 format. `0` if the channel has no ad scheduled or is not live.',
          ),
        ),
      }),
    ),
    v.description(
      'A list that contains information about the channel’s snoozes and next upcoming ad after successfully snoozing.',
    ),
  ),
})

export type SnoozeNextAdResponse = v.InferOutput<typeof SnoozeNextAdResponseSchema>

export const ExtensionAnalyticsSchema = v.object({
  extension_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the extension that the report was generated for.'),
  ),
  URL: v.pipe(
    v.string(),
    v.description('The URL that you use to download the report. The URL is valid for 5 minutes.'),
  ),
  type: v.pipe(v.string(), v.description('The type of report.')),
  date_range: v.pipe(
    v.object({
      started_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The reporting window’s start date.'),
      ),
      ended_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The reporting window’s end date.'),
      ),
    }),
    v.description('The reporting window’s start and end dates, in RFC3339 format.'),
  ),
})

export type ExtensionAnalytics = v.InferOutput<typeof ExtensionAnalyticsSchema>

export const GetExtensionAnalyticsResponseSchema = v.object({
  data: v.pipe(
    v.array(ExtensionAnalyticsSchema),
    v.description(
      'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the extension was used. The array is empty if there are no reports.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetExtensionAnalyticsResponse = v.InferOutput<
  typeof GetExtensionAnalyticsResponseSchema
>

export const GameAnalyticsSchema = v.object({
  game_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the game that the report was generated for.'),
  ),
  URL: v.pipe(
    v.string(),
    v.description('The URL that you use to download the report. The URL is valid for 5 minutes.'),
  ),
  type: v.pipe(v.string(), v.description('The type of report.')),
  date_range: v.pipe(
    v.object({
      started_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The reporting window’s start date.'),
      ),
      ended_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The reporting window’s end date.'),
      ),
    }),
    v.description('The reporting window’s start and end dates, in RFC3339 format.'),
  ),
})

export type GameAnalytics = v.InferOutput<typeof GameAnalyticsSchema>

export const GetGameAnalyticsResponseSchema = v.object({
  data: v.pipe(
    v.array(GameAnalyticsSchema),
    v.description(
      'A list of reports. The reports are returned in no particular order; however, the data within each report is in ascending order by date (newest first). The report contains one row of data per day of the reporting window; the report contains rows for only those days that the game was used. A report is available only if the game was broadcast for at least 5 hours over the reporting period. The array is empty if there are no reports.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetGameAnalyticsResponse = v.InferOutput<typeof GetGameAnalyticsResponseSchema>

export const BitsLeaderboardSchema = v.object({
  user_id: v.pipe(v.string(), v.description('An ID that identifies a user on the leaderboard.')),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  rank: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The user’s position on the leaderboard.'),
  ),
  score: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of Bits the user has cheered.'),
  ),
})

export type BitsLeaderboard = v.InferOutput<typeof BitsLeaderboardSchema>

export const GetBitsLeaderboardResponseSchema = v.object({
  data: v.pipe(
    v.array(BitsLeaderboardSchema),
    v.description(
      'A list of leaderboard leaders. The leaders are returned in rank order by how much they’ve cheered. The array is empty if nobody has cheered bits.',
    ),
  ),
  date_range: v.pipe(
    v.object({
      started_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The reporting window’s start date.'),
      ),
      ended_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The reporting window’s end date.'),
      ),
    }),
    v.description(
      'The reporting window’s start and end dates, in RFC3339 format. The dates are calculated by using the _started\\_at_ and _period_ query parameters. If you don’t specify the _started\\_at_ query parameter, the fields contain empty strings.',
    ),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The number of ranked users in `data`. This is the value in the _count_ query parameter or the total number of entries on the leaderboard, whichever is less.',
    ),
  ),
})

export type GetBitsLeaderboardResponse = v.InferOutput<typeof GetBitsLeaderboardResponseSchema>

export const CheermoteImageFormatSchema = v.partial(
  v.object({
    '1': v.string(),
    '2': v.string(),
    '3': v.string(),
    '4': v.string(),
    '1.5': v.string(),
  }),
)

export type CheermoteImageFormat = v.InferOutput<typeof CheermoteImageFormatSchema>

export const CheermoteImageThemeSchema = v.partial(
  v.object({ animated: CheermoteImageFormatSchema, static: CheermoteImageFormatSchema }),
)

export type CheermoteImageTheme = v.InferOutput<typeof CheermoteImageThemeSchema>

export const CheermoteImagesSchema = v.partial(
  v.object({ light: CheermoteImageThemeSchema, dark: CheermoteImageThemeSchema }),
)

export type CheermoteImages = v.InferOutput<typeof CheermoteImagesSchema>

export const CheermoteSchema = v.object({
  prefix: v.pipe(
    v.string(),
    v.description(
      'The name portion of the Cheermote string that you use in chat to cheer Bits. The full Cheermote string is the concatenation of {prefix} + {number of Bits}. For example, if the prefix is “Cheer” and you want to cheer 100 Bits, the full Cheermote string is Cheer100\\. When the Cheermote string is entered in chat, Twitch converts it to the image associated with the Bits tier that was cheered.',
    ),
  ),
  tiers: v.pipe(
    v.array(
      v.object({
        min_bits: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The minimum number of Bits that you must cheer at this tier level. The maximum number of Bits that you can cheer at this level is determined by the required minimum Bits of the next tier level minus 1\\. For example, if `min_bits` is 1 and `min_bits` for the next tier is 100, the Bits range for this tier level is 1 through 99\\. The minimum Bits value of the last tier is the maximum number of Bits you can cheer using this Cheermote. For example, 10000.',
          ),
        ),
        id: v.pipe(
          v.picklist(['1', '100', '500', '1000', '5000', '10000', '100000']),
          v.description(
            'The tier level. Possible tiers are:  \n  \n* 1\n* 100\n* 500\n* 1000\n* 5000\n* 10000\n* 100000',
          ),
        ),
        color: v.pipe(
          v.string(),
          v.description(
            'The hex code of the color associated with this tier level (for example, #979797).',
          ),
        ),
        images: CheermoteImagesSchema,
        can_cheer: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether users can cheer at this tier level.',
          ),
        ),
        show_in_bits_card: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether this tier level is shown in the Bits card. Is **true** if this tier level is shown in the Bits card.',
          ),
        ),
      }),
    ),
    v.description(
      'A list of tier levels that the Cheermote supports. Each tier identifies the range of Bits that you can cheer at that tier level and an image that graphically identifies the tier level.',
    ),
  ),
  type: v.pipe(
    v.picklist([
      'global_first_party',
      'global_third_party',
      'channel_custom',
      'display_only',
      'sponsored',
    ]),
    v.description(
      "The type of Cheermote. Possible values are:  \n  \n* global\\_first\\_party — A Twitch-defined Cheermote that is shown in the Bits card.\n* global\\_third\\_party — A Twitch-defined Cheermote that is not shown in the Bits card.\n* channel\\_custom — A broadcaster-defined Cheermote.\n* display\\_only — Do not use; for internal use only.\n* sponsored — A sponsor-defined Cheermote. When used, the sponsor adds additional Bits to the amount that the user cheered. For example, if the user cheered Terminator100, the broadcaster might receive 110 Bits, which includes the sponsor's 10 Bits contribution.",
    ),
  ),
  order: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The order that the Cheermotes are shown in the Bits card. The numbers may not be consecutive. For example, the numbers may jump from 1 to 7 to 13\\. The order numbers are unique within a Cheermote type (for example, global\\_first\\_party) but may not be unique amongst all Cheermotes in the response.',
    ),
  ),
  last_updated: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time, in RFC3339 format, when this Cheermote was last updated.'),
  ),
  is_charitable: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that indicates whether this Cheermote provides a charitable contribution match during charity campaigns.',
    ),
  ),
})

export type Cheermote = v.InferOutput<typeof CheermoteSchema>

export const GetCheermotesResponseSchema = v.object({
  data: v.pipe(
    v.array(CheermoteSchema),
    v.description(
      'The list of Cheermotes. The list is in ascending order by the `order` field’s value.',
    ),
  ),
})

export type GetCheermotesResponse = v.InferOutput<typeof GetCheermotesResponseSchema>

export const GetCustomPowerUpResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        broadcaster_id: v.pipe(
          v.string(),
          v.description('The ID that uniquely identifies the broadcaster.'),
        ),
        broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
        broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
        id: v.pipe(
          v.string(),
          v.description('The ID that uniquely identifies this custom Power-up.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the custom Power-up.')),
        prompt: v.pipe(
          v.string(),
          v.description(
            'The prompt shown to the viewer when they redeem the custom Power-up if user input is required (see the `is_user_input_required` field).',
          ),
        ),
        bits: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The amount of Bits for the custom Power-up.'),
        ),
        image: v.pipe(
          v.object({
            url_1x: v.pipe(v.string(), v.description('The URL to a small version of the image.')),
            url_2x: v.pipe(v.string(), v.description('The URL to a medium version of the image.')),
            url_4x: v.pipe(v.string(), v.description('The URL to a large version of the image.')),
          }),
          v.description(
            'A set of custom images for the custom Power-up. This field is **null** if the broadcaster didn’t upload images.',
          ),
        ),
        default_image: v.pipe(
          v.object({
            url_1x: v.pipe(v.string(), v.description('The URL to a small version of the image.')),
            url_2x: v.pipe(v.string(), v.description('The URL to a medium version of the image.')),
            url_4x: v.pipe(v.string(), v.description('The URL to a large version of the image.')),
          }),
          v.description('A set of default images for the custom Power-up.'),
        ),
        background_color: v.pipe(
          v.string(),
          v.description(
            'The background color to use for the custom Power-up. The color is in Hex format (for example, #00E5CB).',
          ),
        ),
        is_enabled: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether the custom Power-up is enabled. Is **true** if enabled; otherwise, **false**. Disabled custom Power-ups aren’t shown to the user.',
          ),
        ),
        is_user_input_required: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether the user must enter information when redeeming the custom Power-up. Is **true** if the user is prompted.',
          ),
        ),
        max_per_stream_setting: v.pipe(
          v.object({
            is_enabled: v.pipe(
              v.boolean(),
              v.description(
                'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per live stream. Is **true** if the custom Power-up applies a limit.',
              ),
            ),
            max_per_stream: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The maximum number of redemptions allowed per live stream.'),
            ),
          }),
          v.description(
            'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
          ),
        ),
        max_per_user_per_stream_setting: v.pipe(
          v.object({
            is_enabled: v.pipe(
              v.boolean(),
              v.description(
                'A Boolean value that determines whether the custom Power-up applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the custom Power-up applies a limit.',
              ),
            ),
            max_per_user_per_stream: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The maximum number of redemptions allowed per user per live stream.'),
            ),
          }),
          v.description(
            'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
          ),
        ),
        global_cooldown_setting: v.pipe(
          v.object({
            is_enabled: v.pipe(
              v.boolean(),
              v.description(
                'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
              ),
            ),
            global_cooldown_seconds: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The cooldown period, in seconds.'),
            ),
          }),
          v.description(
            'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
          ),
        ),
        is_paused: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether the custom Power-up is currently paused. Is **true** if the custom Power-up is paused. Viewers can’t redeem paused custom Power-ups.',
          ),
        ),
        is_in_stock: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether the custom Power-up is currently in stock. Is **true** if the custom Power-up is in stock. Viewers can’t redeem out of stock custom Power-ups.',
          ),
        ),
        redemptions_redeemed_current_stream: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
          ),
        ),
        cooldown_expires_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The timestamp of when the cooldown period expires. Is **null** if the custom Power-up isn’t in a cooldown state. See the `global_cooldown_setting` field.',
          ),
        ),
      }),
    ),
    v.description(
      'A list of custom Power-ups. The list is in ascending order by `id`. If the broadcaster hasn’t created custom Power-ups, the list is empty.',
    ),
  ),
})

export type GetCustomPowerUpResponse = v.InferOutput<typeof GetCustomPowerUpResponseSchema>

export const ExtensionTransactionSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies the transaction.')),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of the transaction.'),
  ),
  broadcaster_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the broadcaster that owns the channel where the transaction occurred.',
    ),
  ),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  user_id: v.pipe(
    v.string(),
    v.description('The ID of the user that purchased the digital product.'),
  ),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  product_type: v.pipe(
    v.literal('BITS_IN_EXTENSION'),
    v.description('The type of transaction. Possible values are:  \n  \n* BITS\\_IN\\_EXTENSION'),
  ),
  product_data: v.pipe(
    v.object({
      sku: v.pipe(v.string(), v.description('An ID that identifies the digital product.')),
      domain: v.pipe(v.string(), v.description("Set to `twitch.ext.` \\+ `<the extension's ID>`.")),
      cost: v.pipe(
        v.object({
          amount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The amount exchanged for the digital product.'),
          ),
          type: v.pipe(
            v.literal('bits'),
            v.description('The type of currency exchanged. Possible values are:  \n  \n* bits'),
          ),
        }),
        v.description('Contains details about the digital product’s cost.'),
      ),
      inDevelopment: v.pipe(
        v.boolean(),
        v.description(
          'A Boolean value that determines whether the product is in development. Is **true** if the digital product is in development and cannot be exchanged.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('The name of the digital product.')),
      expiration: v.pipe(
        v.string(),
        v.description('This field is always empty since you may purchase only unexpired products.'),
      ),
      broadcast: v.pipe(
        v.boolean(),
        v.description(
          'A Boolean value that determines whether the data was broadcast to all instances of the extension. Is **true** if the data was broadcast to all instances.',
        ),
      ),
    }),
    v.description('Contains details about the digital product.'),
  ),
})

export type ExtensionTransaction = v.InferOutput<typeof ExtensionTransactionSchema>

export const GetExtensionTransactionsResponseSchema = v.object({
  data: v.pipe(v.array(ExtensionTransactionSchema), v.description('The list of transactions.')),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetExtensionTransactionsResponse = v.InferOutput<
  typeof GetExtensionTransactionsResponseSchema
>

export const ChannelInformationSchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description('An ID that uniquely identifies the broadcaster.'),
  ),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  broadcaster_language: v.pipe(
    v.string(),
    v.description(
      'The broadcaster’s preferred language. The value is an ISO 639-1 two-letter language code (for example, _en_ for English). The value is set to “other” if the language is not a Twitch supported language.',
    ),
  ),
  game_name: v.pipe(
    v.string(),
    v.description(
      'The name of the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
    ),
  ),
  game_id: v.pipe(
    v.string(),
    v.description(
      'An ID that uniquely identifies the game that the broadcaster is playing or last played. The value is an empty string if the broadcaster has never played a game.',
    ),
  ),
  title: v.pipe(
    v.string(),
    v.description(
      'The title of the stream that the broadcaster is currently streaming or last streamed. The value is an empty string if the broadcaster has never streamed.',
    ),
  ),
  delay: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The value of the broadcaster’s stream delay setting, in seconds. This field’s value defaults to zero unless 1) the request specifies a user access token, 2) the ID in the _broadcaster\\_id_ query parameter matches the user ID in the access token, and 3) the broadcaster has partner status and they set a non-zero stream delay value.',
    ),
  ),
  tags: v.pipe(v.array(v.string()), v.description('The tags applied to the channel.')),
  content_classification_labels: v.pipe(
    v.array(v.string()),
    v.description('The CCLs applied to the channel.'),
  ),
  is_branded_content: v.pipe(
    v.boolean(),
    v.description('Boolean flag indicating if the channel has branded content.'),
  ),
})

export type ChannelInformation = v.InferOutput<typeof ChannelInformationSchema>

export const GetChannelInformationResponseSchema = v.object({
  data: v.pipe(
    v.array(ChannelInformationSchema),
    v.description(
      'A list that contains information about the specified channels. The list is empty if the specified channels weren’t found.',
    ),
  ),
})

export type GetChannelInformationResponse = v.InferOutput<
  typeof GetChannelInformationResponseSchema
>

export const ModifyChannelInformationBodySchema = v.partial(
  v.object({
    game_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
      ),
    ),
    broadcaster_language: v.pipe(
      v.string(),
      v.description(
        'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'The title of the user’s stream. You may not set this field to an empty string.',
      ),
    ),
    delay: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
      ),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
      ),
    ),
    content_classification_labels: v.pipe(
      v.array(
        v.object({
          id: v.pipe(
            v.picklist([
              'DebatedSocialIssuesAndPolitics',
              'DrugsIntoxication',
              'SexualThemes',
              'ViolentGraphic',
              'Gambling',
              'ProfanityVulgarity',
            ]),
            v.description(
              'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
            ),
          ),
          is_enabled: v.pipe(
            v.boolean(),
            v.description(
              'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
            ),
          ),
        }),
      ),
      v.description(
        'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
      ),
    ),
    is_branded_content: v.pipe(
      v.boolean(),
      v.description('Boolean flag indicating if the channel has branded content.'),
    ),
  }),
)

export type ModifyChannelInformationBody = v.InferOutput<typeof ModifyChannelInformationBodySchema>

export const ChannelEditorSchema = v.object({
  user_id: v.pipe(
    v.string(),
    v.description('An ID that uniquely identifies a user with editor permissions.'),
  ),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time, in RFC3339 format, when the user became one of the broadcaster’s editors.',
    ),
  ),
})

export type ChannelEditor = v.InferOutput<typeof ChannelEditorSchema>

export const GetChannelEditorsResponseSchema = v.object({
  data: v.pipe(
    v.array(ChannelEditorSchema),
    v.description(
      'A list of users that are editors for the specified broadcaster. The list is empty if the broadcaster doesn’t have editors.',
    ),
  ),
})

export type GetChannelEditorsResponse = v.InferOutput<typeof GetChannelEditorsResponseSchema>

export const GetFollowedChannelsResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        broadcaster_id: v.pipe(
          v.string(),
          v.description(
            'An ID that uniquely identifies the broadcaster that this user is following.',
          ),
        ),
        broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
        broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
        followed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC timestamp when the user started following the broadcaster.'),
        ),
      }),
    ),
    v.description(
      'The list of broadcasters that the user follows. The list is in descending order by `followed_at` (with the most recently followed broadcaster first). The list is empty if the user doesn’t follow anyone.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
      ),
    ),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The total number of broadcasters that the user follows. As someone pages through the list, the number may change as the user follows or unfollows broadcasters.',
    ),
  ),
})

export type GetFollowedChannelsResponse = v.InferOutput<typeof GetFollowedChannelsResponseSchema>

export const GetChannelFollowersResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        followed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC timestamp when the user started following the broadcaster.'),
        ),
        user_id: v.pipe(
          v.string(),
          v.description(
            'An ID that uniquely identifies the user that’s following the broadcaster.',
          ),
        ),
        user_login: v.pipe(v.string(), v.description('The user’s login name.')),
        user_name: v.pipe(v.string(), v.description('The user’s display name.')),
      }),
    ),
    v.description(
      'The list of users that follow the specified broadcaster. The list is in descending order by `followed_at` (with the most recent follower first). The list is empty if nobody follows the broadcaster, the specified `user_id` isn’t in the follower list, the user access token is missing the **moderator:read:followers** scope, or the user isn’t the broadcaster or moderator for the channel.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
      ),
    ),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The total number of users that follow this broadcaster. As someone pages through the list, the number of users may change as users follow or unfollow the broadcaster.',
    ),
  ),
})

export type GetChannelFollowersResponse = v.InferOutput<typeof GetChannelFollowersResponseSchema>

export const CreateCustomRewardsBodySchema = v.object({
  title: v.pipe(
    v.string(),
    v.description(
      'The custom reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
    ),
  ),
  cost: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The cost of the reward, in Channel Points. The minimum is 1 point.'),
  ),
  prompt: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
      ),
    ),
  ),
  is_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether the reward is enabled. Viewers see only enabled rewards. The default is **true**.',
      ),
    ),
  ),
  background_color: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The background color to use for the reward. Specify the color using Hex format (for example, #9147FF).',
      ),
    ),
  ),
  is_user_input_required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether the user needs to enter information when redeeming the reward. See the `prompt` field. The default is **false**.',
      ),
    ),
  ),
  is_max_per_stream_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). The default is **false**.',
      ),
    ),
  ),
  max_per_stream: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
      ),
    ),
  ),
  is_max_per_user_per_stream_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see the `max_per_user_per_stream` field). The default is **false**.',
      ),
    ),
  ),
  max_per_user_per_stream: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. The minimum value is 1.',
      ),
    ),
  ),
  is_global_cooldown_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether to apply a cooldown period between redemptions (see the `global_cooldown_seconds` field for the duration of the cooldown period). The default is **false**.',
      ),
    ),
  ),
  global_cooldown_seconds: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The cooldown period, in seconds. Applied only if the `is_global_cooldown_enabled` field is **true**. The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX.',
      ),
    ),
  ),
  should_redemptions_skip_request_queue: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. The default is **false**.',
      ),
    ),
  ),
})

export type CreateCustomRewardsBody = v.InferOutput<typeof CreateCustomRewardsBodySchema>

export const CustomRewardSchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description('The ID that uniquely identifies the broadcaster.'),
  ),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  id: v.pipe(v.string(), v.description('The ID that uniquely identifies this custom reward.')),
  title: v.pipe(v.string(), v.description('The title of the reward.')),
  prompt: v.pipe(
    v.string(),
    v.description(
      'The prompt shown to the viewer when they redeem the reward if user input is required. See the `is_user_input_required` field.',
    ),
  ),
  cost: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The cost of the reward in Channel Points.'),
  ),
  image: v.pipe(
    v.object({
      url_1x: v.pipe(v.string(), v.description('The URL to a small version of the image.')),
      url_2x: v.pipe(v.string(), v.description('The URL to a medium version of the image.')),
      url_4x: v.pipe(v.string(), v.description('The URL to a large version of the image.')),
    }),
    v.description(
      'A set of custom images for the reward. This field is **null** if the broadcaster didn’t upload images.',
    ),
  ),
  default_image: v.pipe(
    v.object({
      url_1x: v.pipe(v.string(), v.description('The URL to a small version of the image.')),
      url_2x: v.pipe(v.string(), v.description('The URL to a medium version of the image.')),
      url_4x: v.pipe(v.string(), v.description('The URL to a large version of the image.')),
    }),
    v.description('A set of default images for the reward.'),
  ),
  background_color: v.pipe(
    v.string(),
    v.description(
      'The background color to use for the reward. The color is in Hex format (for example, #00E5CB).',
    ),
  ),
  is_enabled: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the reward is enabled. Is **true** if enabled; otherwise, **false**. Disabled rewards aren’t shown to the user.',
    ),
  ),
  is_user_input_required: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the user must enter information when they redeem the reward. Is **true** if the user is prompted.',
    ),
  ),
  max_per_stream_setting: v.pipe(
    v.object({
      is_enabled: v.pipe(
        v.boolean(),
        v.description(
          'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per live stream. Is **true** if the reward applies a limit.',
        ),
      ),
      max_per_stream: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The maximum number of redemptions allowed per live stream.'),
      ),
    }),
    v.description(
      'The settings used to determine whether to apply a maximum to the number of redemptions allowed per live stream.',
    ),
  ),
  max_per_user_per_stream_setting: v.pipe(
    v.object({
      is_enabled: v.pipe(
        v.boolean(),
        v.description(
          'A Boolean value that determines whether the reward applies a limit on the number of redemptions allowed per user per live stream. Is **true** if the reward applies a limit.',
        ),
      ),
      max_per_user_per_stream: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The maximum number of redemptions allowed per user per live stream.'),
      ),
    }),
    v.description(
      'The settings used to determine whether to apply a maximum to the number of redemptions allowed per user per live stream.',
    ),
  ),
  global_cooldown_setting: v.pipe(
    v.object({
      is_enabled: v.pipe(
        v.boolean(),
        v.description(
          'A Boolean value that determines whether to apply a cooldown period. Is **true** if a cooldown period is enabled.',
        ),
      ),
      global_cooldown_seconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The cooldown period, in seconds.'),
      ),
    }),
    v.description(
      'The settings used to determine whether to apply a cooldown period between redemptions and the length of the cooldown.',
    ),
  ),
  is_paused: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the reward is currently paused. Is **true** if the reward is paused. Viewers can’t redeem paused rewards.',
    ),
  ),
  is_in_stock: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the reward is currently in stock. Is **true** if the reward is in stock. Viewers can’t redeem out of stock rewards.',
    ),
  ),
  should_redemptions_skip_request_queue: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
    ),
  ),
  redemptions_redeemed_current_stream: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description(
      'The number of redemptions redeemed during the current live stream. The number counts against the `max_per_stream_setting` limit. This field is **null** if the broadcaster’s stream isn’t live or _max\\_per\\_stream\\_setting_ isn’t enabled.',
    ),
  ),
  cooldown_expires_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The timestamp of when the cooldown period expires. Is **null** if the reward isn’t in a cooldown state. See the `global_cooldown_setting` field.',
    ),
  ),
})

export type CustomReward = v.InferOutput<typeof CustomRewardSchema>

export const CreateCustomRewardsResponseSchema = v.object({
  data: v.pipe(
    v.array(CustomRewardSchema),
    v.description('A list that contains the single custom reward you created.'),
  ),
})

export type CreateCustomRewardsResponse = v.InferOutput<typeof CreateCustomRewardsResponseSchema>

export const GetCustomRewardResponseSchema = v.object({
  data: v.pipe(
    v.array(CustomRewardSchema),
    v.description(
      'A list of custom rewards. The list is in ascending order by `id`. If the broadcaster hasn’t created custom rewards, the list is empty.',
    ),
  ),
})

export type GetCustomRewardResponse = v.InferOutput<typeof GetCustomRewardResponseSchema>

export const CustomRewardRedemptionSchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description('The ID that uniquely identifies the broadcaster.'),
  ),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  id: v.pipe(v.string(), v.description('The ID that uniquely identifies this redemption..')),
  user_id: v.pipe(v.string(), v.description('The ID of the user that redeemed the reward.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
  reward: v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('The ID that uniquely identifies the reward.')),
      title: v.pipe(v.string(), v.description('The reward’s title.')),
      prompt: v.pipe(
        v.string(),
        v.description('The prompt displayed to the viewer if user input is required.'),
      ),
      cost: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The reward’s cost, in Channel Points.'),
      ),
    }),
    v.description('An object that describes the reward that the user redeemed.'),
  ),
  user_input: v.pipe(
    v.string(),
    v.description(
      'The text that the user entered at the prompt when they redeemed the reward; otherwise, an empty string if user input was not required.',
    ),
  ),
  status: v.pipe(
    v.picklist(['CANCELED', 'FULFILLED', 'UNFULFILLED']),
    v.description(
      'The state of the redemption. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n* UNFULFILLED',
    ),
  ),
  redeemed_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time of when the reward was redeemed, in RFC3339 format.'),
  ),
})

export type CustomRewardRedemption = v.InferOutput<typeof CustomRewardRedemptionSchema>

export const GetCustomRewardRedemptionResponseSchema = v.object({
  data: v.pipe(
    v.array(CustomRewardRedemptionSchema),
    v.description(
      'The list of redemptions for the specified reward. The list is empty if there are no redemptions that match the redemption criteria.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetCustomRewardRedemptionResponse = v.InferOutput<
  typeof GetCustomRewardRedemptionResponseSchema
>

export const UpdateCustomRewardBodySchema = v.partial(
  v.object({
    title: v.pipe(
      v.string(),
      v.description(
        'The reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
      ),
    ),
    prompt: v.pipe(
      v.string(),
      v.description(
        'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
      ),
    ),
    cost: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The cost of the reward, in channel points. The minimum is 1 point.'),
    ),
    background_color: v.pipe(
      v.string(),
      v.description(
        'The background color to use for the reward. Specify the color using Hex format (for example, \\\\#00E5CB).',
      ),
    ),
    is_enabled: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that indicates whether the reward is enabled. Set to **true** to enable the reward. Viewers see only enabled rewards.',
      ),
    ),
    is_user_input_required: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether users must enter information to redeem the reward. Set to **true** if user input is required. See the `prompt` field.',
      ),
    ),
    is_max_per_stream_enabled: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). Set to **true** to limit redemptions.',
      ),
    ),
    max_per_stream: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
      ),
    ),
    is_max_per_user_per_stream_enabled: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see `max_per_user_per_stream`). The minimum value is 1\\. Set to **true** to limit redemptions.',
      ),
    ),
    max_per_user_per_stream: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**.',
      ),
    ),
    is_global_cooldown_enabled: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether to apply a cooldown period between redemptions. Set to **true** to apply a cooldown period. For the duration of the cooldown period, see `global_cooldown_seconds`.',
      ),
    ),
    global_cooldown_seconds: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The cooldown period, in seconds. Applied only if `is_global_cooldown_enabled` is **true**. The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60.',
      ),
    ),
    is_paused: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether to pause the reward. Set to **true** to pause the reward. Viewers can’t redeem paused rewards..',
      ),
    ),
    should_redemptions_skip_request_queue: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
      ),
    ),
  }),
)

export type UpdateCustomRewardBody = v.InferOutput<typeof UpdateCustomRewardBodySchema>

export const UpdateCustomRewardResponseSchema = v.object({
  data: v.pipe(
    v.array(CustomRewardSchema),
    v.description('The list contains the single reward that you updated.'),
  ),
})

export type UpdateCustomRewardResponse = v.InferOutput<typeof UpdateCustomRewardResponseSchema>

export const UpdateRedemptionStatusBodySchema = v.object({
  status: v.pipe(
    v.picklist(['CANCELED', 'FULFILLED']),
    v.description(
      'The status to set the redemption to. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n  \nSetting the status to CANCELED refunds the user’s channel points.',
    ),
  ),
})

export type UpdateRedemptionStatusBody = v.InferOutput<typeof UpdateRedemptionStatusBodySchema>

export const UpdateRedemptionStatusResponseSchema = v.object({
  data: v.pipe(
    v.array(CustomRewardRedemptionSchema),
    v.description('The list contains the single redemption that you updated.'),
  ),
})

export type UpdateRedemptionStatusResponse = v.InferOutput<
  typeof UpdateRedemptionStatusResponseSchema
>

export const CharityCampaignSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies the charity campaign.')),
  broadcaster_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the broadcaster that’s running the campaign.'),
  ),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  charity_name: v.pipe(v.string(), v.description('The charity’s name.')),
  charity_description: v.pipe(v.string(), v.description('A description of the charity.')),
  charity_logo: v.pipe(
    v.string(),
    v.description(
      'A URL to an image of the charity’s logo. The image’s type is PNG and its size is 100px X 100px.',
    ),
  ),
  charity_website: v.pipe(v.string(), v.description('A URL to the charity’s website.')),
  current_amount: v.pipe(
    v.object({
      value: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
        ),
      ),
      decimal_places: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
        ),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
        ),
      ),
    }),
    v.description('The current amount of donations that the campaign has received.'),
  ),
  target_amount: v.pipe(
    v.object({
      value: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
        ),
      ),
      decimal_places: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
        ),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
        ),
      ),
    }),
    v.description(
      'The campaign’s fundraising goal. This field is **null** if the broadcaster has not defined a fundraising goal.',
    ),
  ),
})

export type CharityCampaign = v.InferOutput<typeof CharityCampaignSchema>

export const GetCharityCampaignResponseSchema = v.object({
  data: v.pipe(
    v.array(CharityCampaignSchema),
    v.description(
      'A list that contains the charity campaign that the broadcaster is currently running. The list is empty if the broadcaster is not running a charity campaign; the campaign information is not available after the campaign ends.',
    ),
  ),
})

export type GetCharityCampaignResponse = v.InferOutput<typeof GetCharityCampaignResponseSchema>

export const CharityCampaignDonationSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('An ID that identifies the donation. The ID is unique across campaigns.'),
  ),
  campaign_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the charity campaign that the donation applies to.'),
  ),
  user_id: v.pipe(
    v.string(),
    v.description('An ID that identifies a user that donated money to the campaign.'),
  ),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  amount: v.pipe(
    v.object({
      value: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The monetary amount. The amount is specified in the currency’s minor unit. For example, the minor units for USD is cents, so if the amount is $5.50 USD, `value` is set to 550.',
        ),
      ),
      decimal_places: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of decimal places used by the currency. For example, USD uses two decimal places. Use this number to translate `value` from minor units to major units by using the formula:  \n  \n`value / 10^decimal_places`',
        ),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The ISO-4217 three-letter currency code that identifies the type of currency in `value`.',
        ),
      ),
    }),
    v.description('An object that contains the amount of money that the user donated.'),
  ),
})

export type CharityCampaignDonation = v.InferOutput<typeof CharityCampaignDonationSchema>

export const GetCharityCampaignDonationsResponseSchema = v.object({
  data: v.pipe(
    v.array(CharityCampaignDonationSchema),
    v.description(
      'A list that contains the donations that users have made to the broadcaster’s charity campaign. The list is empty if the broadcaster is not currently running a charity campaign; the donation information is not available after the campaign ends.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'An object that contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetCharityCampaignDonationsResponse = v.InferOutput<
  typeof GetCharityCampaignDonationsResponseSchema
>

export const ChatterSchema = v.object({
  user_id: v.pipe(
    v.string(),
    v.description('The ID of a user that’s connected to the broadcaster’s chat room.'),
  ),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
})

export type Chatter = v.InferOutput<typeof ChatterSchema>

export const GetChattersResponseSchema = v.object({
  data: v.pipe(
    v.array(ChatterSchema),
    v.description(
      'The list of users that are connected to the broadcaster’s chat room. The list is empty if no users are connected to the chat room.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The total number of users that are connected to the broadcaster’s chat room. As you page through the list, the number of users may change as users join and leave the chat room.',
    ),
  ),
})

export type GetChattersResponse = v.InferOutput<typeof GetChattersResponseSchema>

export const ChannelEmoteSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies this emote.')),
  name: v.pipe(
    v.string(),
    v.description(
      'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
    ),
  ),
  images: v.pipe(
    v.object({
      url_1x: v.pipe(
        v.string(),
        v.description('A URL to the small version (28px x 28px) of the emote.'),
      ),
      url_2x: v.pipe(
        v.string(),
        v.description('A URL to the medium version (56px x 56px) of the emote.'),
      ),
      url_4x: v.pipe(
        v.string(),
        v.description('A URL to the large version (112px x 112px) of the emote.'),
      ),
    }),
    v.description(
      'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
    ),
  ),
  tier: v.pipe(
    v.string(),
    v.description(
      "The subscriber tier at which the emote is unlocked. This field contains the tier information only if `emote_type` is set to `subscriptions`, otherwise, it's an empty string.",
    ),
  ),
  emote_type: v.pipe(
    v.picklist(['bitstier', 'follower', 'subscriptions']),
    v.description(
      'The type of emote. The possible values are:  \n  \n* bitstier — A custom Bits tier emote.\n* follower — A custom follower emote.\n* subscriptions — A custom subscriber emote.',
    ),
  ),
  emote_set_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the emote set that the emote belongs to.'),
  ),
  format: v.pipe(
    v.array(v.picklist(['animated', 'static'])),
    v.description(
      'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    ),
  ),
  scale: v.pipe(
    v.array(v.picklist(['1.0', '2.0', '3.0'])),
    v.description(
      'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    ),
  ),
  theme_mode: v.pipe(
    v.array(v.picklist(['dark', 'light'])),
    v.description(
      'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
    ),
  ),
})

export type ChannelEmote = v.InferOutput<typeof ChannelEmoteSchema>

export const GetChannelEmotesResponseSchema = v.object({
  data: v.pipe(
    v.array(ChannelEmoteSchema),
    v.description(
      "The list of emotes that the specified broadcaster created. If the broadcaster hasn't created custom emotes, the list is empty.",
    ),
  ),
  template: v.pipe(
    v.string(),
    v.description(
      'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
    ),
  ),
})

export type GetChannelEmotesResponse = v.InferOutput<typeof GetChannelEmotesResponseSchema>

export const GlobalEmoteSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies this emote.')),
  name: v.pipe(
    v.string(),
    v.description(
      'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
    ),
  ),
  images: v.pipe(
    v.object({
      url_1x: v.pipe(
        v.string(),
        v.description('A URL to the small version (28px x 28px) of the emote.'),
      ),
      url_2x: v.pipe(
        v.string(),
        v.description('A URL to the medium version (56px x 56px) of the emote.'),
      ),
      url_4x: v.pipe(
        v.string(),
        v.description('A URL to the large version (112px x 112px) of the emote.'),
      ),
    }),
    v.description(
      'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
    ),
  ),
  format: v.pipe(
    v.array(v.picklist(['animated', 'static'])),
    v.description(
      'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:  \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    ),
  ),
  scale: v.pipe(
    v.array(v.picklist(['1.0', '2.0', '3.0'])),
    v.description(
      'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:  \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    ),
  ),
  theme_mode: v.pipe(
    v.array(v.picklist(['dark', 'light'])),
    v.description(
      'The background themes that the emote is available in. Possible themes are:  \n  \n* dark\n* light',
    ),
  ),
})

export type GlobalEmote = v.InferOutput<typeof GlobalEmoteSchema>

export const GetGlobalEmotesResponseSchema = v.object({
  data: v.pipe(v.array(GlobalEmoteSchema), v.description('The list of global emotes.')),
  template: v.pipe(
    v.string(),
    v.description(
      'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
    ),
  ),
})

export type GetGlobalEmotesResponse = v.InferOutput<typeof GetGlobalEmotesResponseSchema>

export const EmoteSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that uniquely identifies this emote.')),
  name: v.pipe(
    v.string(),
    v.description(
      'The name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
    ),
  ),
  images: v.pipe(
    v.object({
      url_1x: v.pipe(
        v.string(),
        v.description('A URL to the small version (28px x 28px) of the emote.'),
      ),
      url_2x: v.pipe(
        v.string(),
        v.description('A URL to the medium version (56px x 56px) of the emote.'),
      ),
      url_4x: v.pipe(
        v.string(),
        v.description('A URL to the large version (112px x 112px) of the emote.'),
      ),
    }),
    v.description(
      'The image URLs for the emote. These image URLs always provide a static, non-animated emote image with a light background.  \n  \n**NOTE:** You should use the templated URL in the `template` field to fetch the image instead of using these URLs.',
    ),
  ),
  emote_type: v.pipe(
    v.picklist(['bitstier', 'follower', 'subscriptions']),
    v.description(
      'The type of emote. The possible values are:   \n  \n* bitstier — A Bits tier emote.\n* follower — A follower emote.\n* subscriptions — A subscriber emote.',
    ),
  ),
  emote_set_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the emote set that the emote belongs to.'),
  ),
  owner_id: v.pipe(v.string(), v.description('The ID of the broadcaster who owns the emote.')),
  format: v.pipe(
    v.array(v.picklist(['animated', 'static'])),
    v.description(
      'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only `static`. But if the emote is available as a static PNG and an animated GIF, the array contains `static` and `animated`. The possible formats are:   \n  \n* animated — An animated GIF is available for this emote.\n* static — A static PNG file is available for this emote.',
    ),
  ),
  scale: v.pipe(
    v.array(v.picklist(['1.0', '2.0', '3.0'])),
    v.description(
      'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\. Possible sizes are:   \n  \n* 1.0 — A small version (28px x 28px) is available.\n* 2.0 — A medium version (56px x 56px) is available.\n* 3.0 — A large version (112px x 112px) is available.',
    ),
  ),
  theme_mode: v.pipe(
    v.array(v.picklist(['dark', 'light'])),
    v.description(
      'The background themes that the emote is available in. Possible themes are:   \n  \n* dark\n* light',
    ),
  ),
})

export type Emote = v.InferOutput<typeof EmoteSchema>

export const GetEmoteSetsResponseSchema = v.object({
  data: v.pipe(
    v.array(EmoteSchema),
    v.description(
      'The list of emotes found in the specified emote sets. The list is empty if none of the IDs were found. The list is in the same order as the set IDs specified in the request. Each set contains one or more emoticons.',
    ),
  ),
  template: v.pipe(
    v.string(),
    v.description(
      'A templated URL. Use the values from the `id`, `format`, `scale`, and `theme_mode` fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote. For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL format](https://dev.twitch.tv/docs/irc/emotes#cdn-template). You should use this template instead of using the URLs in the `images` object.',
    ),
  ),
})

export type GetEmoteSetsResponse = v.InferOutput<typeof GetEmoteSetsResponseSchema>

export const ChatBadgeSchema = v.object({
  set_id: v.pipe(
    v.string(),
    v.description(
      'An ID that identifies this set of chat badges. For example, Bits or Subscriber.',
    ),
  ),
  versions: v.pipe(
    v.array(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'An ID that identifies this version of the badge. The ID can be any value. For example, for Bits, the ID is the Bits tier level, but for World of Warcraft, it could be Alliance or Horde.',
          ),
        ),
        image_url_1x: v.pipe(
          v.string(),
          v.description('A URL to the small version (18px x 18px) of the badge.'),
        ),
        image_url_2x: v.pipe(
          v.string(),
          v.description('A URL to the medium version (36px x 36px) of the badge.'),
        ),
        image_url_4x: v.pipe(
          v.string(),
          v.description('A URL to the large version (72px x 72px) of the badge.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the badge.')),
        description: v.pipe(v.string(), v.description('The description of the badge.')),
        click_action: v.pipe(
          v.string(),
          v.description(
            'The action to take when clicking on the badge. Set to `null` if no action is specified.',
          ),
        ),
        click_url: v.pipe(
          v.string(),
          v.description(
            'The URL to navigate to when clicking on the badge. Set to `null` if no URL is specified.',
          ),
        ),
      }),
    ),
    v.description('The list of chat badges in this set.'),
  ),
})

export type ChatBadge = v.InferOutput<typeof ChatBadgeSchema>

export const GetChannelChatBadgesResponseSchema = v.object({
  data: v.pipe(
    v.array(ChatBadgeSchema),
    v.description(
      'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
    ),
  ),
})

export type GetChannelChatBadgesResponse = v.InferOutput<typeof GetChannelChatBadgesResponseSchema>

export const GetGlobalChatBadgesResponseSchema = v.object({
  data: v.pipe(
    v.array(ChatBadgeSchema),
    v.description(
      'The list of chat badges. The list is sorted in ascending order by `set_id`, and within a set, the list is sorted in ascending order by `id`.',
    ),
  ),
})

export type GetGlobalChatBadgesResponse = v.InferOutput<typeof GetGlobalChatBadgesResponseSchema>

export const ChatSettingsSchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description('The ID of the broadcaster specified in the request.'),
  ),
  emote_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
    ),
  ),
  follower_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
    ),
  ),
  follower_mode_duration: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description(
      'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
    ),
  ),
  moderator_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
      ),
    ),
  ),
  non_moderator_chat_delay: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
      ),
    ),
  ),
  non_moderator_chat_delay_duration: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.  \n  \nThe response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope and the user in the _moderator\\_id_ query parameter is one of the broadcaster’s moderators.',
      ),
    ),
  ),
  slow_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
    ),
  ),
  slow_mode_wait_time: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description(
      'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
    ),
  ),
  subscriber_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
    ),
  ),
  unique_chat_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
    ),
  ),
})

export type ChatSettings = v.InferOutput<typeof ChatSettingsSchema>

export const GetChatSettingsResponseSchema = v.object({
  data: v.pipe(
    v.array(ChatSettingsSchema),
    v.description(
      'The list of chat settings. The list contains a single object with all the settings.',
    ),
  ),
})

export type GetChatSettingsResponse = v.InferOutput<typeof GetChatSettingsResponseSchema>

export const GetSharedChatSessionResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        session_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the shared chat session.'),
        ),
        host_broadcaster_id: v.pipe(v.string(), v.description('The User ID of the host channel.')),
        participants: v.pipe(
          v.array(
            v.object({
              broadcaster_id: v.pipe(
                v.string(),
                v.description('The User ID of the participant channel.'),
              ),
            }),
          ),
          v.description('The list of participants in the session.'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time (in RFC3339 format) for when the session was created.',
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time (in RFC3339 format) for when the session was last updated.',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export type GetSharedChatSessionResponse = v.InferOutput<typeof GetSharedChatSessionResponseSchema>

export const GetUserEmotesResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('An ID that uniquely identifies this emote.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The case-sensitive name of the emote. This is the name that viewers type in the chat window to get the emote to appear.',
          ),
        ),
        emote_type: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The type of emote. The possible values are:   \n  \n* **none** — No emote type was assigned to this emote.\n* **bitstier** — A Bits tier emote.\n* **follower** — A follower emote.\n* **subscriptions** — A subscriber emote.\n* **channelpoints** — An emote granted by using channel points.\n* **rewards** — An emote granted to the user through a special event.\n* **hypetrain** — An emote granted for participation in a Hype Train.\n* **prime** — An emote granted for linking an Amazon Prime account.\n* **turbo** — An emote granted for having Twitch Turbo.\n* **smilies** — Emoticons supported by Twitch.\n* **globals** — An emote accessible by everyone.\n* **owl2019** — Emotes related to Overwatch League 2019.\n* **twofactor** — Emotes granted by enabling two-factor authentication on an account.\n* **limitedtime** — Emotes that were granted for only a limited time.',
          ),
        ),
        emote_set_id: v.pipe(
          v.string(),
          v.description(
            'An ID that identifies the emote set that the emote belongs to. If the emote does not belong to a set, this field will be an empty string.',
          ),
        ),
        owner_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the broadcaster who owns the emote. If this emote does not have an owner, this field will be an empty string.',
          ),
        ),
        format: v.pipe(
          v.array(v.string()),
          v.description(
            'The formats that the emote is available in. For example, if the emote is available only as a static PNG, the array contains only static. But if the emote is available as a static PNG and an animated GIF, the array contains static and animated.   \n  \n* **animated** — An animated GIF is available for this emote.\n* **static** — A static PNG file is available for this emote.',
          ),
        ),
        scale: v.pipe(
          v.array(v.string()),
          v.description(
            'The sizes that the emote is available in. For example, if the emote is available in small and medium sizes, the array contains 1.0 and 2.0\\.   \n  \n* **1.0** — A small version (28px x 28px) is available.\n* **2.0** — A medium version (56px x 56px) is available.\n* **3.0** — A large version (112px x 112px) is available.',
          ),
        ),
        theme_mode: v.pipe(
          v.array(v.string()),
          v.description(
            'The background themes that the emote is available in.   \n  \n* **dark**\n* **light**',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  template: v.pipe(
    v.string(),
    v.description(
      'A templated URL. Uses the values from the _id_, _format_, _scale_, and _theme\\_mode_ fields to replace the like-named placeholder strings in the templated URL to create a CDN (content delivery network) URL that you use to fetch the emote.   \n  \n For information about what the template looks like and how to use it to fetch emotes, see [Emote CDN URL](https://dev.twitch.tv/docs/irc/emotes#cdn-template) format.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.   \n  \n For more information about pagination support, see [Twitch API Guide - Pagination](https://dev.twitch.tv/docs/api/guide#pagination).',
      ),
    ),
  ),
})

export type GetUserEmotesResponse = v.InferOutput<typeof GetUserEmotesResponseSchema>

export const UpdateChatSettingsBodySchema = v.partial(
  v.object({
    emote_mode: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether chat messages must contain only emotes.  \n  \nSet to **true** if only emotes are allowed; otherwise, **false**. The default is **false**.',
      ),
    ),
    follower_mode: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nSet to **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**. The default is **true**.  \n  \nTo specify how long users must follow the broadcaster before being able to participate in the chat room, see the `follower_mode_duration` field.',
      ),
    ),
    follower_mode_duration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Set only if `follower_mode` is **true**. Possible values are: 0 (no restriction) through 129600 (3 months). The default is 0.',
      ),
    ),
    non_moderator_chat_delay: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message.  \n  \nSet to **true** if the broadcaster applies a delay; otherwise, **false**. The default is **false**.  \n  \nTo specify the length of the delay, see the `non_moderator_chat_delay_duration` field.',
      ),
    ),
    non_moderator_chat_delay_duration: v.pipe(
      v.union([v.literal(2), v.literal(4), v.literal(6)]),
      v.description(
        'The amount of time, in seconds, that messages are delayed before appearing in chat. Set only if `non_moderator_chat_delay` is **true**. Possible values are:  \n  \n* 2 — 2 second delay (recommended)\n* 4 — 4 second delay\n* 6 — 6 second delay',
      ),
    ),
    slow_mode: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages. Set to **true** if the broadcaster applies a wait period between messages; otherwise, **false**. The default is **false**.  \n  \nTo specify the delay, see the `slow_mode_wait_time` field.',
      ),
    ),
    slow_mode_wait_time: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The amount of time, in seconds, that users must wait between sending messages. Set only if `slow_mode` is **true**.  \n  \nPossible values are: 3 (3 second delay) through 120 (2 minute delay). The default is 30 seconds.',
      ),
    ),
    subscriber_mode: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nSet to **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**. The default is **false**.',
      ),
    ),
    unique_chat_mode: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nSet to **true** if the broadcaster allows only unique messages; otherwise, **false**. The default is **false**.',
      ),
    ),
  }),
)

export type UpdateChatSettingsBody = v.InferOutput<typeof UpdateChatSettingsBodySchema>

export const ChatSettingsUpdatedSchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description('The ID of the broadcaster specified in the request.'),
  ),
  emote_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether chat messages must contain only emotes. Is **true** if chat messages may contain only emotes; otherwise, **false**.',
    ),
  ),
  follower_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nIs **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**.  \n  \nSee the `follower_mode_duration` field for how long users must follow the broadcaster before being able to participate in the chat room.',
    ),
  ),
  follower_mode_duration: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description(
      'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Is **null** if `follower_mode` is **false**.',
    ),
  ),
  moderator_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The moderator’s ID. The response includes this field only if the request specifies a user access token that includes the **moderator:read:chat\\_settings** scope.',
      ),
    ),
  ),
  non_moderator_chat_delay: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message. See the `non_moderator_chat_delay_duration` field for the length of the delay. Is **true** if the broadcaster applies a delay; otherwise, **false**.',
    ),
  ),
  non_moderator_chat_delay_duration: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description(
      'The amount of time, in seconds, that messages are delayed before appearing in chat. Is **null** if `non_moderator_chat_delay` is **false**.',
    ),
  ),
  slow_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages.  \n  \nIs **true** if the broadcaster applies a delay; otherwise, **false**.  \n  \nSee the `slow_mode_wait_time` field for the delay.',
    ),
  ),
  slow_mode_wait_time: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description(
      'The amount of time, in seconds, that users must wait between sending messages.  \n  \nIs **null** if slow\\_mode is **false**.',
    ),
  ),
  subscriber_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nIs **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**.',
    ),
  ),
  unique_chat_mode: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nIs **true** if the broadcaster requires unique messages only; otherwise, **false**.',
    ),
  ),
})

export type ChatSettingsUpdated = v.InferOutput<typeof ChatSettingsUpdatedSchema>

export const UpdateChatSettingsResponseSchema = v.object({
  data: v.pipe(
    v.array(ChatSettingsUpdatedSchema),
    v.description(
      'The list of chat settings. The list contains a single object with all the settings.',
    ),
  ),
})

export type UpdateChatSettingsResponse = v.InferOutput<typeof UpdateChatSettingsResponseSchema>

export const SendChatAnnouncementBodySchema = v.object({
  message: v.pipe(
    v.string(),
    v.description(
      'The announcement to make in the broadcaster’s chat room. Announcements are limited to a maximum of 500 characters; announcements longer than 500 characters are truncated.',
    ),
  ),
  color: v.pipe(
    v.optional(v.picklist(['blue', 'green', 'orange', 'purple', 'primary']), 'primary'),
    v.description(
      'The color used to highlight the announcement. Possible case-sensitive values are:  \n  \n* blue\n* green\n* orange\n* purple\n* primary (default)\n  \nIf `color` is set to _primary_ or is not set, the channel’s accent color is used to highlight the announcement (see **Profile Accent Color** under [profile settings](https://www.twitch.tv/settings/profile), **Channel and Videos**, and **Brand**).',
    ),
  ),
  for_source_only: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat announcement is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the announcement is not sent during a shared chat session.  \n  \nThe default value when using an App Access Token is `true`. If you prefer to send an announcement to all channels in a shared chat session, set this parameter to `false`.',
      ),
    ),
  ),
})

export type SendChatAnnouncementBody = v.InferOutput<typeof SendChatAnnouncementBodySchema>

export const SendChatMessageBodySchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description('The ID of the broadcaster whose chat room the message will be sent to.'),
  ),
  sender_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the user sending the message. This ID must match the user ID in the user access token.',
    ),
  ),
  message: v.pipe(
    v.string(),
    v.description(
      'The message to send. The message is limited to a maximum of 500 characters. Chat messages can also include emoticons. To include emoticons, use the name of the emote. The names are case sensitive. Don’t include colons around the name (e.g., :bleedPurple:). If Twitch recognizes the name, Twitch converts the name to the emote before writing the chat message to the chat room',
    ),
  ),
  reply_parent_message_id: v.optional(
    v.pipe(v.string(), v.description('The ID of the chat message being replied to.')),
  ),
  for_source_only: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat message is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the message is not sent during a shared chat session.  \n  \nIf this parameter is not set, the default value when using an App Access Token is `false`. On May 19, 2025 the default value for this parameter will be updated to `true`, and chat messages sent using an App Access Token will only be shared with the source channel by default. If you prefer to send a chat message to both channels in a shared chat session, make sure this parameter is explicitly set to `false` in your API request before May 19.',
      ),
    ),
  ),
  pin: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'NEW If true, the message will be sent and immediately pinned. Default: false. Cannot be combined with `reply_parent_message_id` or `for_source_only`. When `pin` is true, additionally requires the `moderator:manage:chat_messages` scope and the sender must be the broadcaster or a moderator. Messages pinned via this endpoint are always pinned for 20 minutes. If the pin fails, the message is not sent.',
      ),
    ),
  ),
})

export type SendChatMessageBody = v.InferOutput<typeof SendChatMessageBodySchema>

export const SendChatMessageResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        message_id: v.pipe(
          v.string(),
          v.description('The message id for the message that was sent.'),
        ),
        is_sent: v.pipe(
          v.boolean(),
          v.description('If the message passed all checks and was sent.'),
        ),
        drop_reason: v.optional(
          v.pipe(
            v.object({
              code: v.pipe(v.string(), v.description('Code for why the message was dropped.')),
              message: v.pipe(
                v.string(),
                v.description('Message for why the message was dropped.'),
              ),
            }),
            v.description('The reason the message was dropped, if any.'),
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export type SendChatMessageResponse = v.InferOutput<typeof SendChatMessageResponseSchema>

export const GetPinnedChatMessageResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        message_id: v.pipe(v.string(), v.description('The ID of the pinned chat message.')),
        broadcaster_id: v.pipe(v.string(), v.description('The ID of the broadcaster.')),
        sender_user_id: v.pipe(
          v.string(),
          v.description('The ID of the user who sent the pinned message.'),
        ),
        sender_user_login: v.pipe(
          v.string(),
          v.description('The login of the user who sent the pinned message.'),
        ),
        sender_user_name: v.pipe(
          v.string(),
          v.description('The display name of the user who sent the pinned message.'),
        ),
        pinned_by_user_id: v.pipe(
          v.string(),
          v.description('The ID of the user who pinned the message.'),
        ),
        pinned_by_user_login: v.pipe(
          v.string(),
          v.description('The login of the user who pinned the message.'),
        ),
        pinned_by_user_name: v.pipe(
          v.string(),
          v.description('The display name of the user who pinned the message.'),
        ),
        message: v.pipe(
          v.object({
            text: v.pipe(v.string(), v.description('Plain text of the message.')),
            fragments: v.pipe(
              v.array(
                v.object({
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'The fragment type. Possible values:   \n  \n* text\n* emote\n* cheermote\n* mention',
                    ),
                  ),
                  text: v.pipe(v.string(), v.description('Fragment text.')),
                  cheermote: v.pipe(
                    v.object({}),
                    v.description('Cheermote metadata. Null if not a cheermote fragment.'),
                  ),
                  prefix: v.pipe(v.string(), v.description('The cheermote prefix.')),
                  bits: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The number of bits cheered.'),
                  ),
                  tier: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The cheermote tier.'),
                  ),
                  emote: v.pipe(
                    v.object({}),
                    v.description('Emote metadata. Null if not an emote fragment.'),
                  ),
                  id: v.pipe(v.string(), v.description('The emote ID.')),
                  emote_set_id: v.pipe(v.string(), v.description('The emote set ID.')),
                  owner_id: v.pipe(v.string(), v.description('The ID of the emote owner.')),
                  format: v.pipe(
                    v.array(v.string()),
                    v.description('The emote formats available.'),
                  ),
                  mention: v.pipe(
                    v.object({}),
                    v.description('Mention metadata. Null if not a mention fragment.'),
                  ),
                  user_id: v.pipe(v.string(), v.description('The mentioned user’s ID.')),
                  user_login: v.pipe(v.string(), v.description('The mentioned user’s login.')),
                  user_name: v.pipe(
                    v.string(),
                    v.description('The mentioned user’s display name.'),
                  ),
                }),
              ),
              v.description('Ordered list of message fragments.'),
            ),
          }),
          v.description('The pinned message content.'),
        ),
        starts_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('RFC3339 timestamp of when the message was pinned.'),
        ),
        ends_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('RFC3339 expiry timestamp. Null if pinned until stream ends.'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('RFC3339 timestamp of last update.'),
        ),
      }),
    ),
    v.description('Pinned messages. Empty if none pinned.'),
  ),
})

export type GetPinnedChatMessageResponse = v.InferOutput<typeof GetPinnedChatMessageResponseSchema>

export const UserChatColorSchema = v.object({
  user_id: v.pipe(v.string(), v.description('An ID that uniquely identifies the user.')),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  color: v.pipe(
    v.string(),
    v.description(
      'The Hex color code that the user uses in chat for their name. If the user hasn’t specified a color in their settings, the string is empty.',
    ),
  ),
})

export type UserChatColor = v.InferOutput<typeof UserChatColorSchema>

export const GetUserChatColorResponseSchema = v.object({
  data: v.pipe(
    v.array(UserChatColorSchema),
    v.description('The list of users and the color code they use for their name.'),
  ),
})

export type GetUserChatColorResponse = v.InferOutput<typeof GetUserChatColorResponseSchema>

export const CreateClipResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('An ID that uniquely identifies the clip.')),
        edit_url: v.pipe(
          v.string(),
          v.description(
            'A URL that you can use to edit the clip’s title, identify the part of the clip to publish, and publish the clip. [Learn More](https://help.twitch.tv/s/article/how-to-use-clips)  \n  \nThe URL is valid for up to 24 hours or until the clip is published, whichever comes first.',
          ),
        ),
      }),
    ),
    v.description('A list containing the created clip.'),
  ),
})

export type CreateClipResponse = v.InferOutput<typeof CreateClipResponseSchema>

export const CreateClipFromVODResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('An ID that uniquely identifies the clip.')),
        edit_url: v.pipe(
          v.string(),
          v.description(
            'A URL you can use to edit the clip’s title, feature the clip, create a portrait version of the clip, download the clip media, and share the clip directly to third-party platforms.',
          ),
        ),
      }),
    ),
    v.description('A list containing the created clip.'),
  ),
})

export type CreateClipFromVODResponse = v.InferOutput<typeof CreateClipFromVODResponseSchema>

export const ClipSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that uniquely identifies the clip.')),
  url: v.pipe(v.string(), v.description('A URL to the clip.')),
  embed_url: v.pipe(
    v.string(),
    v.description(
      'A URL that you can use in an iframe to embed the clip (see [Embedding Video and Clips](https://dev.twitch.tv/docs/embed/video-and-clips/)).',
    ),
  ),
  broadcaster_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the broadcaster that the video was clipped from.'),
  ),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  creator_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the user that created the clip.'),
  ),
  creator_name: v.pipe(v.string(), v.description('The user’s display name.')),
  video_id: v.pipe(
    v.string(),
    v.description(
      'An ID that identifies the video that the clip came from. This field contains an empty string if the video is not available.',
    ),
  ),
  game_id: v.pipe(
    v.string(),
    v.description('The ID of the game that was being played when the clip was created.'),
  ),
  language: v.pipe(
    v.string(),
    v.description(
      'The ISO 639-1 two-letter language code that the broadcaster broadcasts in. For example, _en_ for English. The value is _other_ if the broadcaster uses a language that Twitch doesn’t support.',
    ),
  ),
  title: v.pipe(v.string(), v.description('The title of the clip.')),
  view_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of times the clip has been viewed.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time of when the clip was created. The date and time is in RFC3339 format.',
    ),
  ),
  thumbnail_url: v.pipe(v.string(), v.description('A URL to a thumbnail image of the clip.')),
  duration: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('The length of the clip, in seconds. Precision is 0.1.'),
  ),
  vod_offset: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description(
      'The zero-based offset, in seconds, to where the clip starts in the video (VOD). Is **null** if the video is not available or hasn’t been created yet from the live stream (see `video_id`).  \n  \nNote that there’s a delay between when a clip is created during a broadcast and when the offset is set. During the delay period, `vod_offset` is **null**. The delay is indeterminant but is typically minutes long.',
    ),
  ),
  is_featured: v.pipe(
    v.boolean(),
    v.description('A Boolean value that indicates if the clip is featured or not.'),
  ),
})

export type Clip = v.InferOutput<typeof ClipSchema>

export const GetClipsResponseSchema = v.object({
  data: v.pipe(
    v.array(ClipSchema),
    v.description(
      'The list of video clips. For clips returned by _game\\_id_ or _broadcaster\\_id_, the list is in descending order by view count. For lists returned by _id_, the list is in the same order as the input IDs.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
            ),
          ),
        }),
      ),
      v.description(
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetClipsResponse = v.InferOutput<typeof GetClipsResponseSchema>

export const GetClipsDownloadResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        clip_id: v.pipe(v.string(), v.description('An ID that uniquely identifies the clip.')),
        landscape_download_url: v.pipe(
          v.string(),
          v.description(
            'The landscape URL to download the clip. This field is `null` if the URL is not available.',
          ),
        ),
        portrait_download_url: v.pipe(
          v.string(),
          v.description(
            'The portrait URL to download the clip. This field is `null` if the URL is not available.',
          ),
        ),
      }),
    ),
    v.description('List of clips and their download URLs.'),
  ),
})

export type GetClipsDownloadResponse = v.InferOutput<typeof GetClipsDownloadResponseSchema>

export const GetConduitsResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Conduit ID.')),
        shard_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of shards associated with this conduit.'),
        ),
      }),
    ),
    v.description('List of information about the client’s conduits.'),
  ),
})

export type GetConduitsResponse = v.InferOutput<typeof GetConduitsResponseSchema>

export const CreateConduitsBodySchema = v.object({
  shard_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of shards to create for this conduit.'),
  ),
})

export type CreateConduitsBody = v.InferOutput<typeof CreateConduitsBodySchema>

export const CreateConduitsResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Conduit ID.')),
        shard_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of shards created for this conduit.'),
        ),
      }),
    ),
    v.description('List of information about the client’s conduits.'),
  ),
})

export type CreateConduitsResponse = v.InferOutput<typeof CreateConduitsResponseSchema>

export const UpdateConduitsBodySchema = v.object({
  id: v.pipe(v.string(), v.description('Conduit ID.')),
  shard_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The new number of shards for this conduit.'),
  ),
})

export type UpdateConduitsBody = v.InferOutput<typeof UpdateConduitsBodySchema>

export const UpdateConduitsResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Conduit ID.')),
        shard_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of shards associated with this conduit after the update.'),
        ),
      }),
    ),
    v.description('List of information about the client’s conduits.'),
  ),
})

export type UpdateConduitsResponse = v.InferOutput<typeof UpdateConduitsResponseSchema>

export const GetConduitShardsResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Shard ID.')),
        status: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The shard status. The subscriber receives events only for enabled shards. Possible values are:  \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect - The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
          ),
        ),
        transport: v.pipe(
          v.object({
            method: v.pipe(
              v.picklist(['webhook', 'websocket']),
              v.description(
                'The transport method. Possible values are:  \n  \n* webhook\n* websocket',
              ),
            ),
            callback: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The callback URL where the notifications are sent. Included only if method is set to webhook.',
                ),
              ),
            ),
            session_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
                ),
              ),
            ),
            connected_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
                ),
              ),
            ),
            disconnected_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
                ),
              ),
            ),
          }),
          v.description('The transport details used to send the notifications.'),
        ),
      }),
    ),
    v.description("List of information about a conduit's shards."),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
      ),
    ),
  ),
})

export type GetConduitShardsResponse = v.InferOutput<typeof GetConduitShardsResponseSchema>

export const UpdateConduitShardsBodySchema = v.object({
  conduit_id: v.pipe(v.string(), v.description('Conduit ID.')),
  shards: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Shard ID.')),
        transport: v.pipe(
          v.partial(
            v.object({
              method: v.pipe(
                v.picklist(['webhook', 'websocket']),
                v.description(
                  'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
                ),
              ),
              callback: v.pipe(
                v.string(),
                v.description(
                  'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See Processing an event. Specify this field only if method is set to webhook. **NOTE:** Redirects are not followed.',
                ),
              ),
              secret: v.pipe(
                v.string(),
                v.description(
                  'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see Verifying the event message. Specify this field only if method is set to webhook.',
                ),
              ),
              session_id: v.pipe(
                v.string(),
                v.description(
                  'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if method is set to websocket.',
                ),
              ),
            }),
          ),
          v.description(
            'The transport details that you want Twitch to use when sending you notifications.',
          ),
        ),
      }),
    ),
    v.description('List of shards to update.'),
  ),
})

export type UpdateConduitShardsBody = v.InferOutput<typeof UpdateConduitShardsBodySchema>

export const UpdateConduitShardsResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Shard ID.')),
        status: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The shard status. The subscriber receives events only for enabled shards. Possible values are:   \n  \n* enabled — The shard is enabled.\n* webhook\\_callback\\_verification\\_pending — The shard is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.\n* websocket\\_failed\\_to\\_reconnect — The client failed to reconnect to the Twitch WebSocket server within the required time after a Reconnect Message.',
          ),
        ),
        transport: v.pipe(
          v.object({
            method: v.pipe(
              v.picklist(['webhook', 'websocket']),
              v.description(
                'The transport method. Possible values are:   \n  \n* webhook\n* websocket',
              ),
            ),
            callback: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The callback URL where the notifications are sent. Included only if method is set to webhook.',
                ),
              ),
            ),
            session_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'An ID that identifies the WebSocket that notifications are sent to. Included only if method is set to websocket.',
                ),
              ),
            ),
            connected_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The UTC date and time that the WebSocket connection was established. Included only if method is set to websocket.',
                ),
              ),
            ),
            disconnected_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The UTC date and time that the WebSocket connection was lost. Included only if method is set to websocket.',
                ),
              ),
            ),
          }),
          v.description('The transport details used to send the notifications.'),
        ),
      }),
    ),
    v.description('List of successful shard updates.'),
  ),
  errors: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Shard ID.')),
        message: v.pipe(
          v.string(),
          v.description(
            "The error that occurred while updating the shard. Possible errors:   \n  \n* The length of the string in the secret field is not valid.\n* The URL in the transport's callback field is not valid. The URL must use the HTTPS protocol and the 443 port number.\n* The value specified in the method field is not valid.\n* The callback field is required if you specify the webhook transport method.\n* The session\\_id field is required if you specify the WebSocket transport method.\n* The websocket session is not connected.\n* The shard id is outside of the conduit's range.",
          ),
        ),
        code: v.pipe(
          v.string(),
          v.description(
            'Error codes used to represent a specific error condition while attempting to update shards.',
          ),
        ),
      }),
    ),
    v.description('List of unsuccessful updates.'),
  ),
})

export type UpdateConduitShardsResponse = v.InferOutput<typeof UpdateConduitShardsResponseSchema>

export const ContentClassificationLabelSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier for the CCL.')),
  description: v.pipe(v.string(), v.description('Localized description of the CCL.')),
  name: v.pipe(v.string(), v.description('Localized name of the CCL.')),
})

export type ContentClassificationLabel = v.InferOutput<typeof ContentClassificationLabelSchema>

export const GetContentClassificationLabelsResponseSchema = v.object({
  data: v.pipe(
    v.array(ContentClassificationLabelSchema),
    v.description(
      'A list that contains information about the available content classification labels.',
    ),
  ),
})

export type GetContentClassificationLabelsResponse = v.InferOutput<
  typeof GetContentClassificationLabelsResponseSchema
>

export const DropsEntitlementSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies the entitlement.')),
  benefit_id: v.pipe(v.string(), v.description('An ID that identifies the benefit (reward).')),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of when the entitlement was granted.'),
  ),
  user_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the user who was granted the entitlement.'),
  ),
  game_id: v.pipe(
    v.string(),
    v.description(
      'An ID that identifies the game the user was playing when the reward was entitled.',
    ),
  ),
  fulfillment_status: v.pipe(
    v.picklist(['CLAIMED', 'FULFILLED']),
    v.description(
      'The entitlement’s fulfillment status. Possible values are:   \n  \n* CLAIMED\n* FULFILLED',
    ),
  ),
  last_updated: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC date and time (in RFC3339 format) of when the entitlement was last updated.',
    ),
  ),
})

export type DropsEntitlement = v.InferOutput<typeof DropsEntitlementSchema>

export const GetDropsEntitlementsResponseSchema = v.object({
  data: v.pipe(v.array(DropsEntitlementSchema), v.description('The list of entitlements.')),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forward through the results.',
            ),
          ),
        }),
      ),
      v.description(
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetDropsEntitlementsResponse = v.InferOutput<typeof GetDropsEntitlementsResponseSchema>

export const UpdateDropsEntitlementsBodySchema = v.partial(
  v.object({
    entitlement_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of IDs that identify the entitlements to update. You may specify a maximum of 100 IDs.',
      ),
    ),
    fulfillment_status: v.pipe(
      v.picklist(['CLAIMED', 'FULFILLED']),
      v.description(
        'The fulfillment status to set the entitlements to. Possible values are:  \n  \n* CLAIMED — The user claimed the benefit.\n* FULFILLED — The developer granted the benefit that the user claimed.',
      ),
    ),
  }),
)

export type UpdateDropsEntitlementsBody = v.InferOutput<typeof UpdateDropsEntitlementsBodySchema>

export const DropsEntitlementUpdatedSchema = v.object({
  status: v.pipe(
    v.picklist(['INVALID_ID', 'NOT_FOUND', 'SUCCESS', 'UNAUTHORIZED', 'UPDATE_FAILED']),
    v.description(
      'A string that indicates whether the status of the entitlements in the `ids` field were successfully updated. Possible values are:  \n  \n* INVALID\\_ID — The entitlement IDs in the `ids` field are not valid.\n* NOT\\_FOUND — The entitlement IDs in the `ids` field were not found.\n* SUCCESS — The status of the entitlements in the `ids` field were successfully updated.\n* UNAUTHORIZED — The user or organization identified by the user access token is not authorized to update the entitlements.\n* UPDATE\\_FAILED — The update failed. These are considered transient errors and the request should be retried later.',
    ),
  ),
  ids: v.pipe(
    v.array(v.string()),
    v.description('The list of entitlements that the status in the `status` field applies to.'),
  ),
})

export type DropsEntitlementUpdated = v.InferOutput<typeof DropsEntitlementUpdatedSchema>

export const UpdateDropsEntitlementsResponseSchema = v.object({
  data: v.pipe(
    v.array(DropsEntitlementUpdatedSchema),
    v.description(
      'A list that indicates which entitlements were successfully updated and those that weren’t.',
    ),
  ),
})

export type UpdateDropsEntitlementsResponse = v.InferOutput<
  typeof UpdateDropsEntitlementsResponseSchema
>

export const ExtensionConfigurationSegmentSchema = v.object({
  segment: v.pipe(
    v.picklist(['broadcaster', 'developer', 'global']),
    v.description(
      'The type of segment. Possible values are:   \n  \n* broadcaster\n* developer\n* global',
    ),
  ),
  broadcaster_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the broadcaster that installed the extension. The object includes this field only if the `segment` query parameter is set to developer or broadcaster.',
      ),
    ),
  ),
  content: v.pipe(
    v.string(),
    v.description(
      'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
    ),
  ),
  version: v.pipe(
    v.string(),
    v.description('The version number that identifies this definition of the segment’s data.'),
  ),
})

export type ExtensionConfigurationSegment = v.InferOutput<
  typeof ExtensionConfigurationSegmentSchema
>

export const GetExtensionConfigurationSegmentResponseSchema = v.object({
  data: v.pipe(
    v.array(ExtensionConfigurationSegmentSchema),
    v.description(
      'The list of requested configuration segments. The list is returned in the same order that you specified the list of segments in the request.',
    ),
  ),
})

export type GetExtensionConfigurationSegmentResponse = v.InferOutput<
  typeof GetExtensionConfigurationSegmentResponseSchema
>

export const SetExtensionConfigurationSegmentBodySchema = v.object({
  extension_id: v.pipe(v.string(), v.description('The ID of the extension to update.')),
  segment: v.pipe(
    v.picklist(['broadcaster', 'developer', 'global']),
    v.description(
      'The configuration segment to update. Possible case-sensitive values are:  \n  \n* broadcaster\n* developer\n* global',
    ),
  ),
  broadcaster_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the broadcaster that installed the extension. Include this field only if the `segment` is set to developer or broadcaster.',
      ),
    ),
  ),
  content: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The contents of the segment. This string may be a plain-text string or a string-encoded JSON object.',
      ),
    ),
  ),
  version: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The version number that identifies this definition of the segment’s data. If not specified, the latest definition is updated.',
      ),
    ),
  ),
})

export type SetExtensionConfigurationSegmentBody = v.InferOutput<
  typeof SetExtensionConfigurationSegmentBodySchema
>

export const SetExtensionRequiredConfigurationBodySchema = v.object({
  extension_id: v.pipe(v.string(), v.description('The ID of the extension to update.')),
  extension_version: v.pipe(v.string(), v.description('The version of the extension to update.')),
  required_configuration: v.pipe(
    v.string(),
    v.description('The required\\_configuration string to use with the extension.'),
  ),
})

export type SetExtensionRequiredConfigurationBody = v.InferOutput<
  typeof SetExtensionRequiredConfigurationBodySchema
>

export const SendExtensionPubSubMessageBodySchema = v.object({
  target: v.pipe(
    v.array(v.picklist(['broadcast', 'global', 'whisper-<user-id>'])),
    v.description(
      'The target of the message. Possible values are:  \n  \n* broadcast\n* global\n* whisper-<user-id>\n  \nIf `is_global_broadcast` is **true**, you must set this field to global. The broadcast and global values are mutually exclusive; specify only one of them.',
    ),
  ),
  broadcaster_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the broadcaster to send the message to. Don’t include this field if `is_global_broadcast` is set to **true**.',
    ),
  ),
  is_global_broadcast: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether the message should be sent to all channels where your extension is active. Set to **true** if the message should be sent to all channels. The default is **false**.',
      ),
    ),
  ),
  message: v.pipe(
    v.string(),
    v.description(
      'The message to send. The message can be a plain-text string or a string-encoded JSON object. The message is limited to a maximum of 5 KB.',
    ),
  ),
})

export type SendExtensionPubSubMessageBody = v.InferOutput<
  typeof SendExtensionPubSubMessageBodySchema
>

export const ExtensionLiveChannelSchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the broadcaster that is streaming live and has installed or activated the extension.',
    ),
  ),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  game_name: v.pipe(v.string(), v.description('The name of the category or game being streamed.')),
  game_id: v.pipe(v.string(), v.description('The ID of the category or game being streamed.')),
  title: v.pipe(
    v.string(),
    v.description(
      'The title of the broadcaster’s stream. May be an empty string if not specified.',
    ),
  ),
})

export type ExtensionLiveChannel = v.InferOutput<typeof ExtensionLiveChannelSchema>

export const GetExtensionLiveChannelsResponseSchema = v.object({
  data: v.pipe(
    v.array(ExtensionLiveChannelSchema),
    v.description(
      'The list of broadcasters that are streaming live and that have installed or activated the extension.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This field contains the cursor used to page through the results. The field is empty if there are no more pages left to page through. Note that this field is a string compared to other endpoints that use a **Pagination** object. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetExtensionLiveChannelsResponse = v.InferOutput<
  typeof GetExtensionLiveChannelsResponseSchema
>

export const ExtensionSecretSchema = v.object({
  format_version: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The version number that identifies this definition of the secret’s data.'),
  ),
  secrets: v.pipe(
    v.array(
      v.object({
        content: v.pipe(
          v.string(),
          v.description('The raw secret that you use with JWT encoding.'),
        ),
        active_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time (in RFC3339 format) that you may begin using this secret to sign a JWT.',
          ),
        ),
        expires_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time (in RFC3339 format) that you must stop using this secret to decode a JWT.',
          ),
        ),
      }),
    ),
    v.description('The list of secrets.'),
  ),
})

export type ExtensionSecret = v.InferOutput<typeof ExtensionSecretSchema>

export const GetExtensionSecretsResponseSchema = v.object({
  data: v.pipe(
    v.array(ExtensionSecretSchema),
    v.description('The list of shared secrets that the extension created.'),
  ),
})

export type GetExtensionSecretsResponse = v.InferOutput<typeof GetExtensionSecretsResponseSchema>

export const CreateExtensionSecretResponseSchema = v.object({
  data: v.pipe(
    v.array(ExtensionSecretSchema),
    v.description('A list that contains the newly added secrets.'),
  ),
})

export type CreateExtensionSecretResponse = v.InferOutput<
  typeof CreateExtensionSecretResponseSchema
>

export const SendExtensionChatMessageBodySchema = v.object({
  text: v.pipe(
    v.string(),
    v.description('The message. The message may contain a maximum of 280 characters.'),
  ),
  extension_id: v.pipe(
    v.string(),
    v.description('The ID of the extension that’s sending the chat message.'),
  ),
  extension_version: v.pipe(v.string(), v.description('The extension’s version number.')),
})

export type SendExtensionChatMessageBody = v.InferOutput<typeof SendExtensionChatMessageBodySchema>

export const ExtensionIconUrlsSchema = v.pipe(
  v.partial(v.object({ '100x100': v.string(), '24x24': v.string(), '300x200': v.string() })),
  v.description(
    'A dictionary that contains URLs to different sizes of the default icon. The dictionary’s key identifies the icon’s size (for example, 24x24), and the dictionary’s value contains the URL to the icon.',
  ),
)

export type ExtensionIconUrls = v.InferOutput<typeof ExtensionIconUrlsSchema>

export const ExtensionSchema = v.object({
  author_name: v.pipe(
    v.string(),
    v.description('The name of the user or organization that owns the extension.'),
  ),
  bits_enabled: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the extension has features that use Bits. Is **true** if the extension has features that use Bits.',
    ),
  ),
  can_install: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether a user can install the extension on their channel. Is **true** if a user can install the extension.  \n  \nTypically, this is set to **false** if the extension is currently in testing mode and requires users to be allowlisted (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Access**).',
    ),
  ),
  configuration_location: v.pipe(
    v.picklist(['hosted', 'custom', 'none']),
    v.description(
      "The location of where the extension’s configuration is stored. Possible values are:  \n  \n* hosted — The Extensions Configuration Service hosts the configuration.\n* custom — The Extension Backend Service (EBS) hosts the configuration.\n* none — The extension doesn't require configuration.",
    ),
  ),
  description: v.pipe(
    v.string(),
    v.description('A longer description of the extension. It appears on the details page.'),
  ),
  eula_tos_url: v.pipe(v.string(), v.description('A URL to the extension’s Terms of Service.')),
  has_chat_support: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the extension can communicate with the installed channel’s chat. Is **true** if the extension can communicate with the channel’s chat room.',
    ),
  ),
  icon_url: v.pipe(
    v.string(),
    v.description('A URL to the default icon that’s displayed in the Extensions directory.'),
  ),
  icon_urls: ExtensionIconUrlsSchema,
  id: v.pipe(v.string(), v.description('The extension’s ID.')),
  name: v.pipe(v.string(), v.description('The extension’s name.')),
  privacy_policy_url: v.pipe(v.string(), v.description('A URL to the extension’s privacy policy.')),
  request_identity_link: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the extension wants to explicitly ask viewers to link their Twitch identity.',
    ),
  ),
  screenshot_urls: v.pipe(
    v.array(v.string()),
    v.description('A list of URLs to screenshots that are shown in the Extensions marketplace.'),
  ),
  state: v.pipe(
    v.picklist([
      'Approved',
      'AssetsUploaded',
      'Deleted',
      'Deprecated',
      'InReview',
      'InTest',
      'PendingAction',
      'Rejected',
      'Released',
    ]),
    v.description(
      'The extension’s state. Possible values are:  \n  \n* Approved\n* AssetsUploaded\n* Deleted\n* Deprecated\n* InReview\n* InTest\n* PendingAction\n* Rejected\n* Released',
    ),
  ),
  subscriptions_support_level: v.pipe(
    v.picklist(['none', 'optional']),
    v.description(
      "Indicates whether the extension can view the user’s subscription level on the channel that the extension is installed on. Possible values are:  \n  \n* none — The extension can't view the user’s subscription level.\n* optional — The extension can view the user’s subscription level.",
    ),
  ),
  summary: v.pipe(
    v.string(),
    v.description(
      'A short description of the extension that streamers see when hovering over the discovery splash screen in the Extensions manager.',
    ),
  ),
  support_email: v.pipe(
    v.string(),
    v.description('The email address that users use to get support for the extension.'),
  ),
  version: v.pipe(v.string(), v.description('The extension’s version number.')),
  viewer_summary: v.pipe(
    v.string(),
    v.description(
      'A brief description displayed on the channel to explain how the extension works.',
    ),
  ),
  views: v.pipe(
    v.object({
      mobile: v.pipe(
        v.object({
          viewer_url: v.pipe(
            v.string(),
            v.description(
              'The HTML file that is shown to viewers on mobile devices. This page is presented to viewers as a panel behind the chat area of the mobile app.',
            ),
          ),
        }),
        v.description('Describes how the extension is displayed on mobile devices.'),
      ),
      panel: v.pipe(
        v.object({
          viewer_url: v.pipe(
            v.string(),
            v.description(
              'The HTML file that is shown to viewers on the channel page when the extension is activated in a Panel slot.',
            ),
          ),
          height: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The height, in pixels, of the panel component that the extension is rendered in.',
            ),
          ),
          can_link_external_content: v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            ),
          ),
        }),
        v.description(
          'Describes how the extension is rendered if the extension may be activated as a panel extension.',
        ),
      ),
      video_overlay: v.pipe(
        v.object({
          viewer_url: v.pipe(
            v.string(),
            v.description(
              'The HTML file that is shown to viewers on the channel page when the extension is activated on the Video - Overlay slot.',
            ),
          ),
          can_link_external_content: v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            ),
          ),
        }),
        v.description(
          'Describes how the extension is rendered if the extension may be activated as a video-overlay extension.',
        ),
      ),
      component: v.pipe(
        v.object({
          viewer_url: v.pipe(
            v.string(),
            v.description(
              'The HTML file that is shown to viewers on the channel page when the extension is activated in a Video - Component slot.',
            ),
          ),
          aspect_ratio_x: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The width value of the ratio (width : height) which determines the extension’s width, and how the extension’s iframe will resize in different video player environments.',
            ),
          ),
          aspect_ratio_y: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The height value of the ratio (width : height) which determines the extension’s height, and how the extension’s iframe will resize in different video player environments.',
            ),
          ),
          autoscale: v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to apply CSS zoom. If **true**, a CSS zoom is applied such that the size of the extension is variable but the inner dimensions are fixed based on Scale Pixels. This allows your extension to render as if it is of fixed width and height. If **false**, the inner dimensions of the extension iframe are variable, meaning your extension must implement responsiveness.',
            ),
          ),
          scale_pixels: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The base width, in pixels, of the extension to use when scaling (see `autoscale`). This value is ignored if `autoscale` is **false**.',
            ),
          ),
          target_height: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The height as a percent of the maximum height of a video component extension. Values are between 1% - 100%.',
            ),
          ),
          can_link_external_content: v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            ),
          ),
        }),
        v.description(
          'Describes how the extension is rendered if the extension may be activated as a video-component extension.',
        ),
      ),
      config: v.pipe(
        v.object({
          viewer_url: v.pipe(
            v.string(),
            v.description(
              'The HTML file shown to broadcasters while they are configuring your extension within the Extension Manager.',
            ),
          ),
          can_link_external_content: v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the extension can link to non-Twitch domains.',
            ),
          ),
        }),
        v.description(
          'Describes the view that is shown to broadcasters while they are configuring your extension within the Extension Manager.',
        ),
      ),
    }),
    v.description(
      'Describes all views-related information such as how the extension is displayed on mobile devices.',
    ),
  ),
  allowlisted_config_urls: v.pipe(
    v.array(v.string()),
    v.description(
      'Allowlisted configuration URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
    ),
  ),
  allowlisted_panel_urls: v.pipe(
    v.array(v.string()),
    v.description(
      'Allowlisted panel URLs for displaying the extension (the allowlist is configured on Twitch’s [developer site](https://dev.twitch.tv/console/extensions) under the **Extensions** \\-> **Extension** \\-> **Version** \\-> **Capabilities**).',
    ),
  ),
})

export type Extension = v.InferOutput<typeof ExtensionSchema>

export const GetExtensionsResponseSchema = v.object({
  data: v.pipe(
    v.array(ExtensionSchema),
    v.description('A list that contains the specified extension.'),
  ),
})

export type GetExtensionsResponse = v.InferOutput<typeof GetExtensionsResponseSchema>

export const GetReleasedExtensionsResponseSchema = v.object({
  data: v.pipe(
    v.array(ExtensionSchema),
    v.description('A list that contains the specified extension.'),
  ),
})

export type GetReleasedExtensionsResponse = v.InferOutput<
  typeof GetReleasedExtensionsResponseSchema
>

export const ExtensionBitsProductSchema = v.object({
  sku: v.pipe(
    v.string(),
    v.description("The product's SKU. The SKU is unique across an extension's products."),
  ),
  cost: v.pipe(
    v.object({
      amount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("The product's price."),
      ),
      type: v.pipe(
        v.literal('bits'),
        v.description('The type of currency. Possible values are:  \n  \n* bits'),
      ),
    }),
    v.description("An object that contains the product's cost information."),
  ),
  in_development: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that indicates whether the product is in development. If **true**, the product is not available for public use.',
    ),
  ),
  display_name: v.pipe(
    v.string(),
    v.description("The product's name as displayed in the extension."),
  ),
  expiration: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time, in RFC3339 format, when the product expires.'),
  ),
  is_broadcast: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of an extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. Is **true** if the event is broadcast to all instances.',
    ),
  ),
})

export type ExtensionBitsProduct = v.InferOutput<typeof ExtensionBitsProductSchema>

export const GetExtensionBitsProductsResponseSchema = v.object({
  data: v.pipe(
    v.array(ExtensionBitsProductSchema),
    v.description(
      'A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn’t created any products or they’re all expired or disabled.',
    ),
  ),
})

export type GetExtensionBitsProductsResponse = v.InferOutput<
  typeof GetExtensionBitsProductsResponseSchema
>

export const UpdateExtensionBitsProductBodySchema = v.object({
  sku: v.pipe(
    v.string(),
    v.description(
      "The product's SKU. The SKU must be unique within an extension. The product's SKU cannot be changed. The SKU may contain only alphanumeric characters, dashes (-), underscores (\\_), and periods (.) and is limited to a maximum of 255 characters. No spaces.",
    ),
  ),
  cost: v.pipe(
    v.object({
      amount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("The product's price."),
      ),
      type: v.pipe(
        v.literal('bits'),
        v.description(
          'The type of currency. Possible values are:  \n  \n* bits — The minimum price is 1 and the maximum is 10000.',
        ),
      ),
    }),
    v.description("An object that contains the product's cost information."),
  ),
  display_name: v.pipe(
    v.string(),
    v.description(
      "The product's name as displayed in the extension. The maximum length is 255 characters.",
    ),
  ),
  in_development: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that indicates whether the product is in development. Set to **true** if the product is in development and not available for public use. The default is **false**.',
      ),
    ),
  ),
  expiration: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time, in RFC3339 format, when the product expires. If not set, the product does not expire. To disable the product, set the expiration date to a date in the past.',
      ),
    ),
  ),
  is_broadcast: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether Bits product purchase events are broadcast to all instances of the extension on a channel. The events are broadcast via the `onTransactionComplete` helper callback. The default is **false**.',
      ),
    ),
  ),
})

export type UpdateExtensionBitsProductBody = v.InferOutput<
  typeof UpdateExtensionBitsProductBodySchema
>

export const UpdateExtensionBitsProductResponseSchema = v.object({
  data: v.pipe(
    v.array(ExtensionBitsProductSchema),
    v.description(
      "A list of Bits products that the extension created. The list is in ascending SKU order. The list is empty if the extension hasn't created any products or they're all expired or disabled.",
    ),
  ),
})

export type UpdateExtensionBitsProductResponse = v.InferOutput<
  typeof UpdateExtensionBitsProductResponseSchema
>

export const CreateEventSubSubscriptionBodySchema = v.object({
  type: v.pipe(
    v.picklist([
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
    v.description(
      'The type of subscription to create. For a list of subscriptions that you can create, see [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types). Set this field to the value in the **Name** column of the Subscription Types table.',
    ),
  ),
  version: v.pipe(
    v.string(),
    v.description(
      'The version number that identifies the definition of the subscription type that you want the response to use.',
    ),
  ),
  condition: v.pipe(
    v.object({}),
    v.description(
      'A JSON object that contains the parameter values that are specific to the specified subscription type. For the object’s required and optional fields, see the subscription type’s documentation.',
    ),
  ),
  transport: v.pipe(
    v.object({
      method: v.pipe(
        v.picklist(['webhook', 'websocket', 'conduit']),
        v.description(
          'The transport method. Possible values are:  \n  \n* webhook\n* websocket\n* conduit',
        ),
      ),
      callback: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443\\. See [Processing an event](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#processing-an-event). Specify this field only if `method` is set to **webhook**.\n\n**NOTE**: Redirects are not followed.',
          ),
        ),
      ),
      secret: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see [Verifying the event message](https://dev.twitch.tv/docs/eventsub/handling-webhook-events#verifying-the-event-message). Specify this field only if `method` is set to **webhook**.',
          ),
        ),
      ),
      session_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if `method` is set to **websocket**.',
          ),
        ),
      ),
      conduit_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An ID that identifies the conduit to send notifications to. When you create a conduit, the server returns the conduit ID. Specify this field only if `method` is set to **conduit**.',
          ),
        ),
      ),
    }),
    v.description(
      'The transport details that you want Twitch to use when sending you notifications.',
    ),
  ),
})

export type CreateEventSubSubscriptionBody = v.InferOutput<
  typeof CreateEventSubSubscriptionBodySchema
>

export const EventSubSubscriptionSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies the subscription.')),
  status: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The subscription's status. The subscriber receives events only for **enabled** subscriptions. Possible values are:  \n  \n* enabled — The subscription is enabled.\n* webhook\\_callback\\_verification\\_pending — The subscription is pending verification of the specified callback URL.\n* webhook\\_callback\\_verification\\_failed — The specified callback URL failed verification.\n* notification\\_failures\\_exceeded — The notification delivery failure rate was too high.\n* authorization\\_revoked — The authorization was revoked for one or more users specified in the **Condition** object.\n* moderator\\_removed — The moderator that authorized the subscription is no longer one of the broadcaster's moderators.\n* user\\_removed — One of the users specified in the **Condition** object was removed.\n* version\\_removed — The subscription to subscription type and version is no longer supported.\n* beta\\_maintenance — The subscription to the beta subscription type was removed due to maintenance.\n* websocket\\_disconnected — The client closed the connection.\n* websocket\\_failed\\_ping\\_pong — The client failed to respond to a ping message.\n* websocket\\_received\\_inbound\\_traffic — The client sent a non-pong message. Clients may only send pong messages (and only in response to a ping message).\n* websocket\\_connection\\_unused — The client failed to subscribe to events within the required time.\n* websocket\\_internal\\_error — The Twitch WebSocket server experienced an unexpected error.\n* websocket\\_network\\_timeout — The Twitch WebSocket server timed out writing the message to the client.\n* websocket\\_network\\_error — The Twitch WebSocket server experienced a network error writing the message to the client.",
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    v.description(
      "The subscription's type. See [Subscription Types](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#subscription-types).",
    ),
  ),
  version: v.pipe(
    v.string(),
    v.description("The version number that identifies this definition of the subscription's data."),
  ),
  condition: v.pipe(
    v.object({}),
    v.description(
      "The subscription's parameter values. This is a string-encoded JSON object whose contents are determined by the subscription type.",
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time (in RFC3339 format) of when the subscription was created.'),
  ),
  transport: v.pipe(
    v.object({
      method: v.pipe(
        v.picklist(['webhook', 'websocket']),
        v.description('The transport method. Possible values are:  \n  \n* webhook\n* websocket'),
      ),
      callback: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The callback URL where the notifications are sent. Included only if `method` is set to **webhook**.',
          ),
        ),
      ),
      session_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An ID that identifies the WebSocket that notifications are sent to. Included only if `method` is set to **websocket**.',
          ),
        ),
      ),
      connected_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time that the WebSocket connection was established. Included only if `method` is set to **websocket**.',
          ),
        ),
      ),
      disconnected_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time that the WebSocket connection was lost. Included only if `method` is set to **websocket**.',
          ),
        ),
      ),
    }),
    v.description('The transport details used to send the notifications.'),
  ),
  cost: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The amount that the subscription counts against your limit. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
    ),
  ),
})

export type EventSubSubscription = v.InferOutput<typeof EventSubSubscriptionSchema>

export const CreateEventSubSubscriptionResponseSchema = v.object({
  data: v.pipe(
    v.array(EventSubSubscriptionSchema),
    v.description('A list that contains the single subscription that you created.'),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The total number of subscriptions you’ve created.'),
  ),
  total_cost: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
    ),
  ),
  max_total_cost: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The maximum total cost that you’re allowed to incur for all subscriptions you create.',
    ),
  ),
})

export type CreateEventSubSubscriptionResponse = v.InferOutput<
  typeof CreateEventSubSubscriptionResponseSchema
>

export const GetEventSubSubscriptionsResponseSchema = v.object({
  data: v.pipe(
    v.array(EventSubSubscriptionSchema),
    v.description(
      "The list of subscriptions. The list is ordered by the oldest subscription first. The list is empty if the client hasn't created subscriptions or there are no subscriptions that match the specified filter criteria.",
    ),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description("The total number of subscriptions that you've created."),
  ),
  total_cost: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits)',
    ),
  ),
  max_total_cost: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      "The maximum total cost that you're allowed to incur for all subscriptions that you create.",
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description('The cursor value that you set the _after_ query parameter to.'),
          ),
        }),
      ),
      v.description(
        'An object that contains the cursor used to get the next page of subscriptions. The object is empty if there are no more pages to get. The number of subscriptions returned per page is undertermined.',
      ),
    ),
  ),
})

export type GetEventSubSubscriptionsResponse = v.InferOutput<
  typeof GetEventSubSubscriptionsResponseSchema
>

export const GameSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies the category or game.')),
  name: v.pipe(v.string(), v.description('The category’s or game’s name.')),
  box_art_url: v.pipe(
    v.string(),
    v.description(
      'A URL to the category’s or game’s box art. You must replace the `{width}x{height}` placeholder with the size of image you want.',
    ),
  ),
  igdb_id: v.pipe(
    v.string(),
    v.description(
      'The ID that [IGDB](https://www.igdb.com/) uses to identify this game. If the IGDB ID is not available to Twitch, this field is set to an empty string.',
    ),
  ),
})

export type Game = v.InferOutput<typeof GameSchema>

export const GetTopGamesResponseSchema = v.object({
  data: v.pipe(
    v.array(GameSchema),
    v.description(
      'The list of broadcasts. The broadcasts are sorted by the number of viewers, with the most popular first.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ or _before_ query parameter to get the next or previous page of results.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetTopGamesResponse = v.InferOutput<typeof GetTopGamesResponseSchema>

export const GetGamesResponseSchema = v.object({
  data: v.pipe(
    v.array(GameSchema),
    v.description(
      'The list of categories and games. The list is empty if the specified categories and games weren’t found.',
    ),
  ),
})

export type GetGamesResponse = v.InferOutput<typeof GetGamesResponseSchema>

export const CreatorGoalSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies this goal.')),
  broadcaster_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the broadcaster that created the goal.'),
  ),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  type: v.pipe(
    v.picklist([
      'follower',
      'subscription',
      'subscription_count',
      'new_subscription',
      'new_subscription_count',
      'new_bit',
      'new_cheerer',
    ]),
    v.description(
      'The type of goal. Possible values are:   \n  \n* follower — The goal is to increase followers.\n* subscription — The goal is to increase subscriptions. This type shows the net increase or decrease in tier points associated with the subscriptions.\n* subscription\\_count — The goal is to increase subscriptions. This type shows the net increase or decrease in the number of subscriptions.\n* new\\_subscription — The goal is to increase subscriptions. This type shows only the net increase in tier points associated with the subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_subscription\\_count — The goal is to increase subscriptions. This type shows only the net increase in the number of subscriptions (it does not account for users that unsubscribed since the goal started).\n* new\\_bit — The goal is to increase the amount of Bits used on the channel.\n* new\\_cheerer — The goal is to increase the amount of unique Cheerers on to Cheer on the channel.',
    ),
  ),
  description: v.pipe(
    v.string(),
    v.description('A description of the goal. Is an empty string if not specified.'),
  ),
  current_amount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      "The goal’s current value.  \n  \nThe goal’s `type` determines how this value is increased or decreased.   \n  \n* If `type` is follower, this field is set to the broadcaster's current number of followers. This number increases with new followers and decreases when users unfollow the broadcaster.\n* If `type` is subscription, this field is increased and decreased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased or decreased by 2, not 1.\n* If `type` is subscription\\_count, this field is increased by 1 for each new subscription and decreased by 1 for each user that unsubscribes.\n* If `type` is new\\_subscription, this field is increased by the points value associated with the subscription tier. For example, if a tier-two subscription is worth 2 points, this field is increased by 2, not 1.\n* If `type` is new\\_subscription\\_count, this field is increased by 1 for each new subscription.",
    ),
  ),
  target_amount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The goal’s target value. For example, if the broadcaster has 200 followers before creating the goal, and their goal is to double that number, this field is set to 400.',
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC date and time (in RFC3339 format) that the broadcaster created the goal.',
    ),
  ),
})

export type CreatorGoal = v.InferOutput<typeof CreatorGoalSchema>

export const GetCreatorGoalsResponseSchema = v.object({
  data: v.pipe(
    v.array(CreatorGoalSchema),
    v.description('The list of goals. The list is empty if the broadcaster hasn’t created goals.'),
  ),
})

export type GetCreatorGoalsResponse = v.InferOutput<typeof GetCreatorGoalsResponseSchema>

export const GetChannelGuestStarSettingsResponseSchema = v.object({
  is_moderator_send_live_enabled: v.pipe(
    v.boolean(),
    v.description(
      'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
    ),
  ),
  slot_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
    ),
  ),
  is_browser_source_audio_enabled: v.pipe(
    v.boolean(),
    v.description(
      'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
    ),
  ),
  group_layout: v.pipe(
    v.picklist(['TILED_LAYOUT', 'SCREENSHARE_LAYOUT']),
    v.description(
      'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.',
    ),
  ),
  browser_source_token: v.pipe(
    v.string(),
    v.description('View only token to generate browser source URLs'),
  ),
})

export type GetChannelGuestStarSettingsResponse = v.InferOutput<
  typeof GetChannelGuestStarSettingsResponseSchema
>

export const UpdateChannelGuestStarSettingsBodySchema = v.partial(
  v.object({
    is_moderator_send_live_enabled: v.pipe(
      v.boolean(),
      v.description(
        'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
      ),
    ),
    slot_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
      ),
    ),
    is_browser_source_audio_enabled: v.pipe(
      v.boolean(),
      v.description(
        'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
      ),
    ),
    group_layout: v.pipe(
      v.picklist(['TILED_LAYOUT', 'SCREENSHARE_LAYOUT', 'HORIZONTAL_LAYOUT', 'VERTICAL_LAYOUT']),
      v.description(
        'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
      ),
    ),
    regenerate_browser_sources: v.pipe(
      v.boolean(),
      v.description(
        'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
      ),
    ),
  }),
)

export type UpdateChannelGuestStarSettingsBody = v.InferOutput<
  typeof UpdateChannelGuestStarSettingsBodySchema
>

export const GuestSchema = v.object({
  slot_id: v.pipe(
    v.string(),
    v.description(
      'ID representing this guest’s slot assignment.   \n  \n* Host is always in slot "0"\n* Guests are assigned the following consecutive IDs (e.g, "1", "2", "3", etc)\n* Screen Share is represented as a special guest with the ID "SCREENSHARE"\n* The identifier here matches the ID referenced in browser source links used in broadcasting software.',
    ),
  ),
  is_live: v.pipe(
    v.boolean(),
    v.description(
      'Flag determining whether or not the guest is visible in the browser source in the host’s streaming software.',
    ),
  ),
  user_id: v.pipe(v.string(), v.description('User ID of the guest assigned to this slot.')),
  user_display_name: v.pipe(
    v.string(),
    v.description('Display name of the guest assigned to this slot.'),
  ),
  user_login: v.pipe(v.string(), v.description('Login of the guest assigned to this slot.')),
  volume: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Value from 0 to 100 representing the host’s volume setting for this guest.'),
  ),
  assigned_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when this guest was assigned a slot in the session.'),
  ),
  audio_settings: v.pipe(
    v.object({
      is_host_enabled: v.pipe(
        v.boolean(),
        v.description(
          'Flag determining whether the host is allowing the guest’s audio to be seen or heard within the session.',
        ),
      ),
      is_guest_enabled: v.pipe(
        v.boolean(),
        v.description(
          'Flag determining whether the guest is allowing their audio to be transmitted to the session.',
        ),
      ),
      is_available: v.pipe(
        v.boolean(),
        v.description(
          'Flag determining whether the guest has an appropriate audio device available to be transmitted to the session.',
        ),
      ),
    }),
    v.description('Information about the guest’s audio settings'),
  ),
  video_settings: v.pipe(
    v.object({
      is_host_enabled: v.pipe(
        v.boolean(),
        v.description(
          'Flag determining whether the host is allowing the guest’s video to be seen or heard within the session.',
        ),
      ),
      is_guest_enabled: v.pipe(
        v.boolean(),
        v.description(
          'Flag determining whether the guest is allowing their video to be transmitted to the session.',
        ),
      ),
      is_available: v.pipe(
        v.boolean(),
        v.description(
          'Flag determining whether the guest has an appropriate video device available to be transmitted to the session.',
        ),
      ),
    }),
    v.description('Information about the guest’s video settings'),
  ),
})

export type Guest = v.InferOutput<typeof GuestSchema>

export const GuestStarSessionSchema = v.object({
  id: v.pipe(v.string(), v.description('ID uniquely representing the Guest Star session.')),
  guests: v.pipe(
    v.array(GuestSchema),
    v.description('List of guests currently interacting with the Guest Star session.'),
  ),
})

export type GuestStarSession = v.InferOutput<typeof GuestStarSessionSchema>

export const GetGuestStarSessionResponseSchema = v.object({
  data: v.pipe(v.array(GuestStarSessionSchema), v.description('Summary of the session details')),
})

export type GetGuestStarSessionResponse = v.InferOutput<typeof GetGuestStarSessionResponseSchema>

export const CreateGuestStarSessionResponseSchema = v.object({
  data: v.pipe(v.array(GuestStarSessionSchema), v.description('Summary of the session details.')),
})

export type CreateGuestStarSessionResponse = v.InferOutput<
  typeof CreateGuestStarSessionResponseSchema
>

export const EndGuestStarSessionResponseSchema = v.object({
  data: v.pipe(
    v.array(GuestStarSessionSchema),
    v.description('Summary of the session details when the session was ended.'),
  ),
})

export type EndGuestStarSessionResponse = v.InferOutput<typeof EndGuestStarSessionResponseSchema>

export const GuestStarInviteSchema = v.object({
  user_id: v.pipe(v.string(), v.description('Twitch User ID corresponding to the invited guest')),
  invited_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when this user was invited to the session.'),
  ),
  status: v.pipe(
    v.string(),
    v.description(
      'Status representing the invited user’s join state. Can be one of the following:   \n  \n* `INVITED`: The user has been invited to the session but has not acknowledged it.\n* `ACCEPTED`: The invited user has acknowledged the invite and joined the waiting room, but may still be setting up their media devices or otherwise preparing to join the call.\n* `READY`: The invited user has signaled they are ready to join the call from the waiting room.',
    ),
  ),
  is_video_enabled: v.pipe(
    v.boolean(),
    v.description(
      'Flag signaling that the invited user has chosen to disable their local video device. The user has hidden themselves, but they may choose to reveal their video feed upon joining the session.',
    ),
  ),
  is_audio_enabled: v.pipe(
    v.boolean(),
    v.description(
      'Flag signaling that the invited user has chosen to disable their local audio device. The user has muted themselves, but they may choose to unmute their audio feed upon joining the session.',
    ),
  ),
  is_video_available: v.pipe(
    v.boolean(),
    v.description('Flag signaling that the invited user has a video device available for sharing.'),
  ),
  is_audio_available: v.pipe(
    v.boolean(),
    v.description(
      'Flag signaling that the invited user has an audio device available for sharing.',
    ),
  ),
})

export type GuestStarInvite = v.InferOutput<typeof GuestStarInviteSchema>

export const GetGuestStarInvitesResponseSchema = v.object({
  data: v.pipe(
    v.array(GuestStarInviteSchema),
    v.description(
      'A list of invite objects describing the invited user as well as their ready status.',
    ),
  ),
})

export type GetGuestStarInvitesResponse = v.InferOutput<typeof GetGuestStarInvitesResponseSchema>

export const GetHypeTrainStatusResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        current: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('The Hype Train ID.')),
            broadcaster_user_id: v.pipe(v.string(), v.description('The broadcaster ID.')),
            broadcaster_user_login: v.pipe(v.string(), v.description('The broadcaster login.')),
            broadcaster_user_name: v.pipe(
              v.string(),
              v.description('The broadcaster display name.'),
            ),
            level: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The current level of the Hype Train.'),
            ),
            total: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Total points contributed to the Hype Train.'),
            ),
            progress: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The number of points contributed to the Hype Train at the current level.',
              ),
            ),
            goal: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The number of points required to reach the next level.'),
            ),
            top_contributions: v.pipe(
              v.array(
                v.object({
                  user_id: v.pipe(
                    v.string(),
                    v.description('The ID of the user that made the contribution.'),
                  ),
                  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
                  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
                  type: v.pipe(
                    v.picklist(['treasure', 'golden_kappa', 'regular']),
                    v.description(
                      'The type of the Hype Train. Possible values are:   \n  \n* **treasure**\n* **golden\\_kappa**\n* **regular**\n  \n[Learn More](https://help.twitch.tv/s/article/hype-train-guide#special)',
                    ),
                  ),
                  total: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The total number of points contributed for the type.'),
                  ),
                  shared_train_participants: v.pipe(
                    v.array(
                      v.object({
                        broadcaster_user_id: v.pipe(
                          v.string(),
                          v.description('The broadcaster ID.'),
                        ),
                        broadcaster_user_login: v.pipe(
                          v.string(),
                          v.description('The broadcaster login.'),
                        ),
                        broadcaster_user_name: v.pipe(
                          v.string(),
                          v.description('The broadcaster display name.'),
                        ),
                      }),
                    ),
                    v.description(
                      'A list containing the broadcasters participating in the shared Hype Train. Null if the Hype Train is not shared.',
                    ),
                  ),
                  started_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The time when the Hype Train started.'),
                  ),
                  expires_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time when the Hype Train expires. The expiration is extended when the Hype Train reaches a new level.',
                    ),
                  ),
                  is_shared_train: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates if the Hype Train is shared. When true, shared\\_train\\_participants will contain the list of broadcasters the train is shared with.',
                    ),
                  ),
                }),
              ),
              v.description('The contributors with the most points contributed.'),
            ),
          }),
          v.description(
            'An object describing the current Hype Train. Null if a Hype Train is not active.',
          ),
        ),
      }),
    ),
    v.description('A list that contains information related to the channel’s Hype Train.'),
  ),
  all_time_high: v.pipe(
    v.object({
      level: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The level of the record Hype Train.'),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total points contributed to the record Hype Train.'),
      ),
      achieved_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the record was achieved.'),
      ),
    }),
    v.description(
      'An object with information about the channel’s Hype Train records. Null if a Hype Train has not occurred.',
    ),
  ),
  shared_all_time_high: v.pipe(
    v.object({
      level: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The level of the record Hype Train.'),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total points contributed to the record Hype Train.'),
      ),
      achieved_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the record was achieved.'),
      ),
    }),
    v.description(
      'An object with information about the channel’s shared Hype Train records. Null if a Hype Train has not occurred.',
    ),
  ),
})

export type GetHypeTrainStatusResponse = v.InferOutput<typeof GetHypeTrainStatusResponseSchema>

export const CheckAutoModStatusBodySchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        msg_id: v.pipe(
          v.string(),
          v.description(
            'A caller-defined ID used to correlate this message with the same message in the response.',
          ),
        ),
        msg_text: v.pipe(v.string(), v.description('The message to check.')),
      }),
    ),
    v.description(
      'The list of messages to check. The list must contain at least one message and may contain up to a maximum of 100 messages.',
    ),
  ),
})

export type CheckAutoModStatusBody = v.InferOutput<typeof CheckAutoModStatusBodySchema>

export const AutoModStatusSchema = v.object({
  msg_id: v.pipe(v.string(), v.description('The caller-defined ID passed in the request.')),
  is_permitted: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that indicates whether Twitch would approve the message for chat or hold it for moderator review or block it from chat. Is **true** if Twitch would approve the message; otherwise, **false** if Twitch would hold the message for moderator review or block it from chat.',
    ),
  ),
})

export type AutoModStatus = v.InferOutput<typeof AutoModStatusSchema>

export const CheckAutoModStatusResponseSchema = v.object({
  data: v.pipe(
    v.array(AutoModStatusSchema),
    v.description('The list of messages and whether Twitch would approve them for chat.'),
  ),
})

export type CheckAutoModStatusResponse = v.InferOutput<typeof CheckAutoModStatusResponseSchema>

export const ManageHeldAutoModMessagesBodySchema = v.object({
  user_id: v.pipe(
    v.string(),
    v.description(
      'The moderator who is approving or denying the held message. This ID must match the user ID in the access token.',
    ),
  ),
  msg_id: v.pipe(v.string(), v.description('The ID of the message to allow or deny.')),
  action: v.pipe(
    v.picklist(['ALLOW', 'DENY']),
    v.description(
      'The action to take for the message. Possible values are:  \n  \n* ALLOW\n* DENY',
    ),
  ),
})

export type ManageHeldAutoModMessagesBody = v.InferOutput<
  typeof ManageHeldAutoModMessagesBodySchema
>

export const AutoModSettingsSchema = v.object({
  broadcaster_id: v.pipe(v.string(), v.description('The broadcaster’s ID.')),
  moderator_id: v.pipe(v.string(), v.description('The moderator’s ID.')),
  overall_level: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description(
      'The default AutoMod level for the broadcaster. This field is **null** if the broadcaster has set one or more of the individual settings.',
    ),
  ),
  disability: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The Automod level for discrimination against disability.'),
  ),
  aggression: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The Automod level for hostility involving aggression.'),
  ),
  sexuality_sex_or_gender: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The AutoMod level for discrimination based on sexuality, sex, or gender.'),
  ),
  misogyny: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The Automod level for discrimination against women.'),
  ),
  bullying: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The Automod level for hostility involving name calling or insults.'),
  ),
  swearing: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The Automod level for profanity.'),
  ),
  race_ethnicity_or_religion: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The Automod level for racial discrimination.'),
  ),
  sex_based_terms: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The Automod level for sexual content.'),
  ),
})

export type AutoModSettings = v.InferOutput<typeof AutoModSettingsSchema>

export const GetAutoModSettingsResponseSchema = v.object({
  data: v.pipe(
    v.array(AutoModSettingsSchema),
    v.description(
      'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
    ),
  ),
})

export type GetAutoModSettingsResponse = v.InferOutput<typeof GetAutoModSettingsResponseSchema>

export const UpdateAutoModSettingsBodySchema = v.partial(
  v.object({
    aggression: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Automod level for hostility involving aggression.'),
    ),
    bullying: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Automod level for hostility involving name calling or insults.'),
    ),
    disability: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Automod level for discrimination against disability.'),
    ),
    misogyny: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Automod level for discrimination against women.'),
    ),
    overall_level: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The default AutoMod level for the broadcaster.'),
    ),
    race_ethnicity_or_religion: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Automod level for racial discrimination.'),
    ),
    sex_based_terms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Automod level for sexual content.'),
    ),
    sexuality_sex_or_gender: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The AutoMod level for discrimination based on sexuality, sex, or gender.'),
    ),
    swearing: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Automod level for profanity.'),
    ),
  }),
)

export type UpdateAutoModSettingsBody = v.InferOutput<typeof UpdateAutoModSettingsBodySchema>

export const UpdateAutoModSettingsResponseSchema = v.object({
  data: v.pipe(
    v.array(AutoModSettingsSchema),
    v.description(
      'The list of AutoMod settings. The list contains a single object that contains all the AutoMod settings.',
    ),
  ),
})

export type UpdateAutoModSettingsResponse = v.InferOutput<
  typeof UpdateAutoModSettingsResponseSchema
>

export const BannedUserSchema = v.object({
  user_id: v.pipe(v.string(), v.description('The ID of the banned user.')),
  user_login: v.pipe(v.string(), v.description('The banned user’s login name.')),
  user_name: v.pipe(v.string(), v.description('The banned user’s display name.')),
  expires_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC date and time (in RFC3339 format) of when the timeout expires, or an empty string if the user is permanently banned.',
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of when the user was banned.'),
  ),
  reason: v.pipe(
    v.string(),
    v.description(
      'The reason the user was banned or put in a timeout if the moderator provided one.',
    ),
  ),
  moderator_id: v.pipe(
    v.string(),
    v.description('The ID of the moderator that banned the user or put them in a timeout.'),
  ),
  moderator_login: v.pipe(v.string(), v.description('The moderator’s login name.')),
  moderator_name: v.pipe(v.string(), v.description('The moderator’s display name.')),
})

export type BannedUser = v.InferOutput<typeof BannedUserSchema>

export const GetBannedUsersResponseSchema = v.object({
  data: v.pipe(
    v.array(BannedUserSchema),
    v.description('The list of users that were banned or put in a timeout.'),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetBannedUsersResponse = v.InferOutput<typeof GetBannedUsersResponseSchema>

export const BanUserBodySchema = v.object({
  data: v.pipe(
    v.object({
      user_id: v.pipe(v.string(), v.description('The ID of the user to ban or put in a timeout.')),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
          ),
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
          ),
        ),
      ),
    }),
    v.description('Identifies the user and type of ban.'),
  ),
})

export type BanUserBody = v.InferOutput<typeof BanUserBodySchema>

export const BanUserResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        broadcaster_id: v.pipe(
          v.string(),
          v.description('The broadcaster whose chat room the user was banned from chatting in.'),
        ),
        moderator_id: v.pipe(
          v.string(),
          v.description('The moderator that banned or put the user in the timeout.'),
        ),
        user_id: v.pipe(v.string(), v.description('The user that was banned or put in a timeout.')),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time (in RFC3339 format) that the ban or timeout was placed.',
          ),
        ),
        end_time: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The UTC date and time (in RFC3339 format) that the timeout will end. Is **null** if the user was banned instead of being put in a timeout.',
          ),
        ),
      }),
    ),
    v.description('A list that contains the user you successfully banned or put in a timeout.'),
  ),
})

export type BanUserResponse = v.InferOutput<typeof BanUserResponseSchema>

export const GetUnbanRequestsResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Unban request ID.')),
        broadcaster_id: v.pipe(
          v.string(),
          v.description('User ID of broadcaster whose channel is receiving the unban request.'),
        ),
        broadcaster_name: v.pipe(v.string(), v.description("The broadcaster's display name.")),
        broadcaster_login: v.pipe(v.string(), v.description("The broadcaster's login name.")),
        moderator_id: v.pipe(
          v.string(),
          v.description('User ID of moderator who approved/denied the request.'),
        ),
        moderator_login: v.pipe(v.string(), v.description("The moderator's login name.")),
        moderator_name: v.pipe(v.string(), v.description("The moderator's display name.")),
        user_id: v.pipe(
          v.string(),
          v.description('User ID of the requestor who is asking for an unban.'),
        ),
        user_login: v.pipe(v.string(), v.description("The user's login name.")),
        user_name: v.pipe(v.string(), v.description("The user's display name.")),
        text: v.pipe(v.string(), v.description('Text of the request from the requesting user.')),
        status: v.pipe(
          v.string(),
          v.description(
            'Status of the request. One of:  \n  \n* pending\n* approved\n* denied\n* acknowledged\n* canceled',
          ),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of when the unban request was created.'),
        ),
        resolved_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of when moderator/broadcaster approved or denied the request.'),
        ),
        resolution_text: v.pipe(
          v.string(),
          v.description('Text input by the resolver (moderator) of the unban. request'),
        ),
      }),
    ),
    v.description("A list that contains information about the channel's unban requests."),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains information used to page through a list of results. The object is empty if there are no more pages left to page through.',
      ),
    ),
  ),
})

export type GetUnbanRequestsResponse = v.InferOutput<typeof GetUnbanRequestsResponseSchema>

export const ResolveUnbanRequestsResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('Unban request ID.')),
        broadcaster_id: v.pipe(
          v.string(),
          v.description('User ID of broadcaster whose channel is receiving the unban request.'),
        ),
        broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
        broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
        moderator_id: v.pipe(
          v.string(),
          v.description('User ID of moderator who approved/denied the request.'),
        ),
        moderator_login: v.pipe(v.string(), v.description('The moderator’s login name.')),
        moderator_name: v.pipe(v.string(), v.description('The moderator’s display name.')),
        user_id: v.pipe(
          v.string(),
          v.description('User ID of the requestor who is asking for an unban.'),
        ),
        user_login: v.pipe(v.string(), v.description('The user’s login name.')),
        user_name: v.pipe(v.string(), v.description('The user’s display name.')),
        text: v.pipe(v.string(), v.description('Text of the request from the requesting user.')),
        status: v.pipe(
          v.string(),
          v.description('Status of the request. One of:   \n  \n* approved\n* denied'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of when the unban request was created.'),
        ),
        resolved_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of when moderator/broadcaster approved or denied the request.'),
        ),
        resolution_text: v.pipe(
          v.string(),
          v.description('Text input by the resolver (moderator) of the unban request.'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export type ResolveUnbanRequestsResponse = v.InferOutput<typeof ResolveUnbanRequestsResponseSchema>

export const BlockedTermSchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description('The broadcaster that owns the list of blocked terms.'),
  ),
  moderator_id: v.pipe(
    v.string(),
    v.description(
      'The moderator that blocked the word or phrase from being used in the broadcaster’s chat room.',
    ),
  ),
  id: v.pipe(v.string(), v.description('An ID that identifies this blocked term.')),
  text: v.pipe(v.string(), v.description('The blocked word or phrase.')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) that the term was blocked.'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC date and time (in RFC3339 format) that the term was updated.  \n  \nWhen the term is added, this timestamp is the same as `created_at`. The timestamp changes as AutoMod continues to deny the term.',
    ),
  ),
  expires_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The UTC date and time (in RFC3339 format) that the blocked term is set to expire. After the block expires, users may use the term in the broadcaster’s chat room.  \n  \nThis field is **null** if the term was added manually or was permanently blocked by AutoMod.',
    ),
  ),
})

export type BlockedTerm = v.InferOutput<typeof BlockedTermSchema>

export const GetBlockedTermsResponseSchema = v.object({
  data: v.pipe(
    v.array(BlockedTermSchema),
    v.description(
      'The list of blocked terms. The list is in descending order of when they were created (see the `created_at` timestamp).',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetBlockedTermsResponse = v.InferOutput<typeof GetBlockedTermsResponseSchema>

export const AddBlockedTermBodySchema = v.object({
  text: v.pipe(
    v.string(),
    v.description(
      'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
    ),
  ),
})

export type AddBlockedTermBody = v.InferOutput<typeof AddBlockedTermBodySchema>

export const AddBlockedTermResponseSchema = v.object({
  data: v.pipe(
    v.array(BlockedTermSchema),
    v.description('A list that contains the single blocked term that the broadcaster added.'),
  ),
})

export type AddBlockedTermResponse = v.InferOutput<typeof AddBlockedTermResponseSchema>

export const GetModeratedChannelsResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        broadcaster_id: v.pipe(
          v.string(),
          v.description('An ID that uniquely identifies the channel this user can moderate.'),
        ),
        broadcaster_login: v.pipe(v.string(), v.description('The channel’s login name.')),
        broadcaster_name: v.pipe(v.string(), v.description('The channels’ display name.')),
      }),
    ),
    v.description('The list of channels that the user has moderator privileges in.'),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.',
      ),
    ),
  ),
})

export type GetModeratedChannelsResponse = v.InferOutput<typeof GetModeratedChannelsResponseSchema>

export const UserModeratorSchema = v.object({
  user_id: v.pipe(
    v.string(),
    v.description('The ID of the user that has permission to moderate the broadcaster’s channel.'),
  ),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
})

export type UserModerator = v.InferOutput<typeof UserModeratorSchema>

export const GetModeratorsResponseSchema = v.object({
  data: v.pipe(v.array(UserModeratorSchema), v.description('The list of moderators.')),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetModeratorsResponse = v.InferOutput<typeof GetModeratorsResponseSchema>

export const UserVipSchema = v.object({
  user_id: v.pipe(v.string(), v.description('An ID that uniquely identifies the VIP user.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
})

export type UserVip = v.InferOutput<typeof UserVipSchema>

export const GetVIPsResponseSchema = v.object({
  data: v.pipe(
    v.array(UserVipSchema),
    v.description('The list of VIPs. The list is empty if the broadcaster doesn’t have VIP users.'),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetVIPsResponse = v.InferOutput<typeof GetVIPsResponseSchema>

export const UpdateShieldModeStatusBodySchema = v.object({
  is_active: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
    ),
  ),
})

export type UpdateShieldModeStatusBody = v.InferOutput<typeof UpdateShieldModeStatusBodySchema>

export const UpdateShieldModeStatusResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        is_active: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether Shield Mode is active. Is **true** if Shield Mode is active; otherwise, **false**.',
          ),
        ),
        moderator_id: v.pipe(
          v.string(),
          v.description('An ID that identifies the moderator that last activated Shield Mode.'),
        ),
        moderator_login: v.pipe(v.string(), v.description('The moderator’s login name.')),
        moderator_name: v.pipe(v.string(), v.description('The moderator’s display name.')),
        last_activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated.',
          ),
        ),
      }),
    ),
    v.description(
      'A list that contains a single object with the broadcaster’s updated Shield Mode status.',
    ),
  ),
})

export type UpdateShieldModeStatusResponse = v.InferOutput<
  typeof UpdateShieldModeStatusResponseSchema
>

export const GetShieldModeStatusResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        is_active: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether Shield Mode is active. Is **true** if the broadcaster activated Shield Mode; otherwise, **false**.',
          ),
        ),
        moderator_id: v.pipe(
          v.string(),
          v.description(
            'An ID that identifies the moderator that last activated Shield Mode. Is an empty string if Shield Mode hasn’t been previously activated.',
          ),
        ),
        moderator_login: v.pipe(
          v.string(),
          v.description(
            'The moderator’s login name. Is an empty string if Shield Mode hasn’t been previously activated.',
          ),
        ),
        moderator_name: v.pipe(
          v.string(),
          v.description(
            'The moderator’s display name. Is an empty string if Shield Mode hasn’t been previously activated.',
          ),
        ),
        last_activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC timestamp (in RFC3339 format) of when Shield Mode was last activated. Is an empty string if Shield Mode hasn’t been previously activated.',
          ),
        ),
      }),
    ),
    v.description(
      'A list that contains a single object with the broadcaster’s Shield Mode status.',
    ),
  ),
})

export type GetShieldModeStatusResponse = v.InferOutput<typeof GetShieldModeStatusResponseSchema>

export const WarnChatUserBodySchema = v.object({
  data: v.pipe(
    v.object({
      user_id: v.pipe(v.string(), v.description('The ID of the twitch user to be warned.')),
      reason: v.pipe(
        v.string(),
        v.description('A custom reason for the warning. **Max 500 chars.**'),
      ),
    }),
    v.description('A list that contains information about the warning.'),
  ),
})

export type WarnChatUserBody = v.InferOutput<typeof WarnChatUserBodySchema>

export const WarnChatUserResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        broadcaster_id: v.pipe(
          v.string(),
          v.description('The ID of the channel in which the warning will take effect.'),
        ),
        user_id: v.pipe(v.string(), v.description('The ID of the warned user.')),
        moderator_id: v.pipe(
          v.string(),
          v.description('The ID of the user who applied the warning.'),
        ),
        reason: v.pipe(v.string(), v.description('The reason provided for warning.')),
      }),
    ),
    v.description('A list that contains information about the warning.'),
  ),
})

export type WarnChatUserResponse = v.InferOutput<typeof WarnChatUserResponseSchema>

export const AddSuspiciousStatusToChatUserBodySchema = v.object({
  user_id: v.pipe(
    v.string(),
    v.description('The ID of the user being given the suspicious status.'),
  ),
  status: v.pipe(
    v.picklist(['ACTIVE_MONITORING', 'RESTRICTED']),
    v.description(
      'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
    ),
  ),
})

export type AddSuspiciousStatusToChatUserBody = v.InferOutput<
  typeof AddSuspiciousStatusToChatUserBodySchema
>

export const AddSuspiciousStatusToChatUserResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.description('The ID of the user being given the suspicious status.'),
        ),
        broadcaster_id: v.pipe(
          v.string(),
          v.description(
            'The user ID of the broadcaster indicating in which channel the status is being applied.',
          ),
        ),
        moderator_id: v.pipe(
          v.string(),
          v.description('The user ID of the moderator who applied the last status.'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp of the last time this user’s status was updated.'),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE_MONITORING', 'RESTRICTED']),
          v.description(
            'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
          ),
        ),
        types: v.pipe(
          v.array(
            v.picklist([
              'MANUALLY_ADDED',
              'DETECTED_BAN_EVADER',
              'DETECTED_SUS_CHATTER',
              'BANNED_IN_SHARED_CHANNEL',
            ]),
          ),
          v.description(
            'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
          ),
        ),
      }),
    ),
    v.description(
      'An array with one object containing information about the suspicious user action.',
    ),
  ),
})

export type AddSuspiciousStatusToChatUserResponse = v.InferOutput<
  typeof AddSuspiciousStatusToChatUserResponseSchema
>

export const RemoveSuspiciousStatusFromChatUserResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.description('The ID of the user having the suspicious status removed.'),
        ),
        broadcaster_id: v.pipe(
          v.string(),
          v.description(
            'The user ID of the broadcaster indicating in which channel the status is being removed.',
          ),
        ),
        moderator_id: v.pipe(
          v.string(),
          v.description('The user ID of the moderator who modified the last status.'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp of the last time this user’s status was updated.'),
        ),
        status: v.pipe(
          v.literal('NO_TREATMENT'),
          v.description('The type of suspicious status. Possible values are: NO\\_TREATMENT'),
        ),
        types: v.pipe(
          v.array(
            v.picklist([
              'MANUALLY_ADDED',
              'DETECTED_BAN_EVADER',
              'DETECTED_SUS_CHATTER',
              'BANNED_IN_SHARED_CHANNEL',
            ]),
          ),
          v.description(
            'An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY\\_ADDED, DETECTED\\_BAN\\_EVADER, DETECTED\\_SUS\\_CHATTER, BANNED\\_IN\\_SHARED\\_CHANNEL',
          ),
        ),
      }),
    ),
    v.description(
      'An array with one object containing information about the suspicious user action.',
    ),
  ),
})

export type RemoveSuspiciousStatusFromChatUserResponse = v.InferOutput<
  typeof RemoveSuspiciousStatusFromChatUserResponseSchema
>

export const PollSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies the poll.')),
  broadcaster_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the broadcaster that created the poll.'),
  ),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  title: v.pipe(
    v.string(),
    v.description(
      'The question that viewers are voting on. For example, _What game should I play next?_ The title may contain a maximum of 60 characters.',
    ),
  ),
  choices: v.pipe(
    v.array(
      v.object({
        id: v.pipe(v.string(), v.description('An ID that identifies this choice.')),
        title: v.pipe(
          v.string(),
          v.description('The choice’s title. The title may contain a maximum of 25 characters.'),
        ),
        votes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of votes cast for this choice.'),
        ),
        channel_points_votes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of votes cast using Channel Points.'),
        ),
        bits_votes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Not used; will be set to 0.'),
        ),
      }),
    ),
    v.description(
      'A list of choices that viewers can choose from. The list will contain a minimum of two choices and up to a maximum of five choices.',
    ),
  ),
  bits_voting_enabled: v.pipe(v.boolean(), v.description('Not used; will be set to **false**.')),
  bits_per_vote: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Not used; will be set to 0.'),
  ),
  channel_points_voting_enabled: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
    ),
  ),
  channel_points_per_vote: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of points the viewer must spend to cast one additional vote.'),
  ),
  status: v.pipe(
    v.picklist(['ACTIVE', 'COMPLETED', 'TERMINATED', 'ARCHIVED', 'MODERATED', 'INVALID']),
    v.description(
      'The poll’s status. Valid values are:  \n  \n* ACTIVE — The poll is running.\n* COMPLETED — The poll ended on schedule (see the `duration` field).\n* TERMINATED — The poll was terminated before its scheduled end.\n* ARCHIVED — The poll has been archived and is no longer visible on the channel.\n* MODERATED — The poll was deleted.\n* INVALID — Something went wrong while determining the state.',
    ),
  ),
  duration: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The length of time (in seconds) that the poll will run for.'),
  ),
  started_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of when the poll began.'),
  ),
  ended_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The UTC date and time (in RFC3339 format) of when the poll ended. If `status` is ACTIVE, this field is set to **null**.',
    ),
  ),
})

export type Poll = v.InferOutput<typeof PollSchema>

export const GetPollsResponseSchema = v.object({
  data: v.pipe(
    v.array(PollSchema),
    v.description(
      "A list of polls. The polls are returned in descending order of start time unless you specify IDs in the request, in which case they're returned in the same order as you passed them in the request. The list is empty if the broadcaster hasn't created polls.",
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              "The cursor used to get the next page of results. Use the cursor to set the request's _after_ query parameter.",
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetPollsResponse = v.InferOutput<typeof GetPollsResponseSchema>

export const CreatePollBodySchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
    ),
  ),
  title: v.pipe(
    v.string(),
    v.description(
      'The question that viewers will vote on. For example, _What game should I play next?_ The question may contain a maximum of 60 characters.',
    ),
  ),
  choices: v.pipe(
    v.array(
      v.object({
        title: v.pipe(
          v.string(),
          v.description(
            'One of the choices the viewer may select. The choice may contain a maximum of 25 characters.',
          ),
        ),
      }),
    ),
    v.description(
      'A list of choices that viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 5 choices.',
    ),
  ),
  duration: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The length of time (in seconds) that the poll will run for. The minimum is 15 seconds and the maximum is 1800 seconds (30 minutes).',
    ),
  ),
  channel_points_voting_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that indicates whether viewers may cast additional votes using Channel Points. If **true**, the viewer may cast more than one vote but each additional vote costs the number of Channel Points specified in `channel_points_per_vote`. The default is **false** (viewers may cast only one vote). For information about Channel Points, see [Channel Points Guide](https://help.twitch.tv/s/article/channel-points-guide).',
      ),
    ),
  ),
  channel_points_per_vote: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of points that the viewer must spend to cast one additional vote. The minimum is 1 and the maximum is 1000000\\. Set only if `ChannelPointsVotingEnabled` is **true**.',
      ),
    ),
  ),
})

export type CreatePollBody = v.InferOutput<typeof CreatePollBodySchema>

export const CreatePollResponseSchema = v.object({
  data: v.pipe(
    v.array(PollSchema),
    v.description('A list that contains the single poll that you created.'),
  ),
})

export type CreatePollResponse = v.InferOutput<typeof CreatePollResponseSchema>

export const EndPollBodySchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token.',
    ),
  ),
  id: v.pipe(v.string(), v.description('The ID of the poll to update.')),
  status: v.pipe(
    v.picklist(['TERMINATED', 'ARCHIVED']),
    v.description(
      "The status to set the poll to. Possible case-sensitive values are:  \n  \n* TERMINATED — Ends the poll before the poll is scheduled to end. The poll remains publicly visible.\n* ARCHIVED — Ends the poll before the poll is scheduled to end, and then archives it so it's no longer publicly visible.",
    ),
  ),
})

export type EndPollBody = v.InferOutput<typeof EndPollBodySchema>

export const EndPollResponseSchema = v.object({
  data: v.pipe(v.array(PollSchema), v.description('A list that contains the poll that you ended.')),
})

export type EndPollResponse = v.InferOutput<typeof EndPollResponseSchema>

export const PredictionOutcomeSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies this outcome.')),
  title: v.pipe(v.string(), v.description('The outcome’s text.')),
  users: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of unique viewers that chose this outcome.'),
  ),
  channel_points: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of Channel Points spent by viewers on this outcome.'),
  ),
  top_predictors: v.pipe(
    v.nullable(
      v.array(
        v.object({
          user_id: v.pipe(v.string(), v.description('An ID that identifies the viewer.')),
          user_name: v.pipe(v.string(), v.description('The viewer’s display name.')),
          user_login: v.pipe(v.string(), v.description('The viewer’s login name.')),
          channel_points_used: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of Channel Points the viewer spent.'),
          ),
          channel_points_won: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of Channel Points distributed to the viewer.'),
          ),
        }),
      ),
    ),
    v.description('A list of viewers who were the top predictors; otherwise, **null** if none.'),
  ),
  color: v.pipe(
    v.picklist(['BLUE', 'PINK']),
    v.description(
      'The color that visually identifies this outcome in the UX. Possible values are:  \n  \n* BLUE\n* PINK\n  \nIf the number of outcomes is two, the color is BLUE for the first outcome and PINK for the second outcome. If there are more than two outcomes, the color is BLUE for all outcomes.',
    ),
  ),
})

export type PredictionOutcome = v.InferOutput<typeof PredictionOutcomeSchema>

export const PredictionSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies this prediction.')),
  broadcaster_id: v.pipe(
    v.string(),
    v.description('An ID that identifies the broadcaster that created the prediction.'),
  ),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  title: v.pipe(
    v.string(),
    v.description(
      'The question that the prediction asks. For example, _Will I finish this entire pizza?_',
    ),
  ),
  winning_outcome_id: v.pipe(
    v.nullable(v.string()),
    v.description('The ID of the winning outcome. Is **null** unless `status` is RESOLVED.'),
  ),
  outcomes: v.pipe(
    v.array(PredictionOutcomeSchema),
    v.description('The list of possible outcomes for the prediction.'),
  ),
  prediction_window: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The length of time (in seconds) that the prediction will run for.'),
  ),
  status: v.pipe(
    v.picklist(['ACTIVE', 'CANCELED', 'LOCKED', 'RESOLVED']),
    v.description(
      'The prediction’s status. Valid values are:  \n  \n* ACTIVE — The Prediction is running and viewers can make predictions.\n* CANCELED — The broadcaster canceled the Prediction and refunded the Channel Points to the participants.\n* LOCKED — The broadcaster locked the Prediction, which means viewers can no longer make predictions.\n* RESOLVED — The winning outcome was determined and the Channel Points were distributed to the viewers who predicted the correct outcome.',
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time of when the Prediction began.'),
  ),
  ended_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The UTC date and time of when the Prediction ended. If `status` is ACTIVE, this is set to **null**.',
    ),
  ),
  locked_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The UTC date and time of when the Prediction was locked. If `status` is not LOCKED, this is set to **null**.',
    ),
  ),
})

export type Prediction = v.InferOutput<typeof PredictionSchema>

export const GetPredictionsResponseSchema = v.object({
  data: v.pipe(
    v.array(PredictionSchema),
    v.description(
      'The broadcaster’s list of Channel Points Predictions. The list is sorted in descending ordered by when the prediction began (the most recent prediction is first). The list is empty if the broadcaster hasn’t created predictions.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetPredictionsResponse = v.InferOutput<typeof GetPredictionsResponseSchema>

export const CreatePredictionBodySchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
    ),
  ),
  title: v.pipe(
    v.string(),
    v.description(
      'The question that the broadcaster is asking. For example, _Will I finish this entire pizza?_ The title is limited to a maximum of 45 characters.',
    ),
  ),
  outcomes: v.pipe(
    v.array(
      v.object({
        title: v.pipe(
          v.string(),
          v.description(
            'The text of one of the outcomes that the viewer may select. The title is limited to a maximum of 25 characters.',
          ),
        ),
      }),
    ),
    v.description(
      'The list of possible outcomes that the viewers may choose from. The list must contain a minimum of 2 choices and up to a maximum of 10 choices.',
    ),
  ),
  prediction_window: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The length of time (in seconds) that the prediction will run for. The minimum is 30 seconds and the maximum is 1800 seconds (30 minutes).',
    ),
  ),
})

export type CreatePredictionBody = v.InferOutput<typeof CreatePredictionBodySchema>

export const CreatePredictionResponseSchema = v.object({
  data: v.pipe(
    v.array(PredictionSchema),
    v.description('A list that contains the single prediction that you created.'),
  ),
})

export type CreatePredictionResponse = v.InferOutput<typeof CreatePredictionResponseSchema>

export const EndPredictionBodySchema = v.object({
  broadcaster_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the broadcaster that’s running the prediction. This ID must match the user ID in the user access token.',
    ),
  ),
  id: v.pipe(v.string(), v.description('The ID of the prediction to update.')),
  status: v.pipe(
    v.picklist(['RESOLVED', 'CANCELED', 'LOCKED']),
    v.description(
      'The status to set the prediction to. Possible case-sensitive values are:  \n  \n* RESOLVED — The winning outcome is determined and the Channel Points are distributed to the viewers who predicted the correct outcome.\n* CANCELED — The broadcaster is canceling the prediction and sending refunds to the participants.\n* LOCKED — The broadcaster is locking the prediction, which means viewers may no longer make predictions.\n  \nThe broadcaster can update an active prediction to LOCKED, RESOLVED, or CANCELED; and update a locked prediction to RESOLVED or CANCELED.  \n  \nThe broadcaster has up to 24 hours after the prediction window closes to resolve the prediction. If not, Twitch sets the status to CANCELED and returns the points.',
    ),
  ),
  winning_outcome_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the winning outcome. You must set this parameter if you set `status` to RESOLVED.',
      ),
    ),
  ),
})

export type EndPredictionBody = v.InferOutput<typeof EndPredictionBodySchema>

export const EndPredictionResponseSchema = v.object({
  data: v.pipe(
    v.array(PredictionSchema),
    v.description('A list that contains the single prediction that you updated.'),
  ),
})

export type EndPredictionResponse = v.InferOutput<typeof EndPredictionResponseSchema>

export const StartARaidResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time, in RFC3339 format, of when the raid was requested.',
          ),
        ),
        is_mature: v.pipe(
          v.boolean(),
          v.description(
            '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the channel being raided contains mature content.',
          ),
        ),
      }),
    ),
    v.description('A list that contains a single object with information about the pending raid.'),
  ),
})

export type StartARaidResponse = v.InferOutput<typeof StartARaidResponseSchema>

export const ChannelStreamScheduleSegmentSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies this broadcast segment.')),
  start_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of when the broadcast starts.'),
  ),
  end_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of when the broadcast ends.'),
  ),
  title: v.pipe(v.string(), v.description('The broadcast segment’s title.')),
  canceled_until: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Indicates whether the broadcaster canceled this segment of a recurring broadcast. If the broadcaster canceled this segment, this field is set to the same value that’s in the `end_time` field; otherwise, it’s set to **null**.',
    ),
  ),
  category: v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'An ID that identifies the category that best represents the content that the broadcaster plans to stream. For example, the game’s ID if the broadcaster will play a game or the Just Chatting ID if the broadcaster will host a talk show.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the category. For example, the game’s title if the broadcaster will play a game or Just Chatting if the broadcaster will host a talk show.',
        ),
      ),
    }),
    v.description(
      'The type of content that the broadcaster plans to stream or **null** if not specified.',
    ),
  ),
  is_recurring: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the broadcast is part of a recurring series that streams at the same time each week or is a one-time broadcast. Is **true** if the broadcast is part of a recurring series.',
    ),
  ),
})

export type ChannelStreamScheduleSegment = v.InferOutput<typeof ChannelStreamScheduleSegmentSchema>

export const GetChannelStreamScheduleResponseSchema = v.object({
  data: v.pipe(
    v.object({
      segments: v.pipe(
        v.array(ChannelStreamScheduleSegmentSchema),
        v.description('The list of broadcasts in the broadcaster’s streaming schedule.'),
      ),
      broadcaster_id: v.pipe(
        v.string(),
        v.description('The ID of the broadcaster that owns the broadcast schedule.'),
      ),
      broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
      broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
      vacation: v.pipe(
        v.object({
          start_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
            ),
          ),
          end_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
            ),
          ),
        }),
        v.description(
          'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
        ),
      ),
      pagination: v.optional(
        v.pipe(
          v.partial(
            v.object({
              cursor: v.pipe(
                v.string(),
                v.description(
                  'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
                ),
              ),
            }),
          ),
          v.description(
            'The information used to page through a list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination).',
          ),
        ),
      ),
    }),
    v.description('The broadcaster’s streaming schedule.'),
  ),
})

export type GetChannelStreamScheduleResponse = v.InferOutput<
  typeof GetChannelStreamScheduleResponseSchema
>

export const CreateChannelStreamScheduleSegmentBodySchema = v.object({
  start_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2021-07-01T18:00:00Z).',
    ),
  ),
  timezone: v.pipe(
    v.string(),
    v.description(
      'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
    ),
  ),
  duration: v.pipe(
    v.string(),
    v.description(
      'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
    ),
  ),
  is_recurring: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that determines whether the broadcast recurs weekly. Is **true** if the broadcast recurs weekly. Only partners and affiliates may add non-recurring broadcasts.',
      ),
    ),
  ),
  category_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
      ),
    ),
  ),
  title: v.optional(
    v.pipe(
      v.string(),
      v.description('The broadcast’s title. The title may contain a maximum of 140 characters.'),
    ),
  ),
})

export type CreateChannelStreamScheduleSegmentBody = v.InferOutput<
  typeof CreateChannelStreamScheduleSegmentBodySchema
>

export const CreateChannelStreamScheduleSegmentResponseSchema = v.object({
  data: v.pipe(
    v.object({
      segments: v.pipe(
        v.array(ChannelStreamScheduleSegmentSchema),
        v.description('A list that contains the single broadcast segment that you added.'),
      ),
      broadcaster_id: v.pipe(
        v.string(),
        v.description('The ID of the broadcaster that owns the broadcast schedule.'),
      ),
      broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
      broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
      vacation: v.pipe(
        v.object({
          start_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
            ),
          ),
          end_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
            ),
          ),
        }),
        v.description(
          'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
        ),
      ),
    }),
    v.description('The broadcaster’s streaming scheduled.'),
  ),
})

export type CreateChannelStreamScheduleSegmentResponse = v.InferOutput<
  typeof CreateChannelStreamScheduleSegmentResponseSchema
>

export const UpdateChannelStreamScheduleSegmentBodySchema = v.partial(
  v.object({
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2022-08-02T06:00:00Z).  \n  \n**NOTE**: Only partners and affiliates may update a broadcast’s start time and only for non-recurring segments.',
      ),
    ),
    duration: v.pipe(
      v.string(),
      v.description(
        'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
      ),
    ),
    category_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('The broadcast’s title. The title may contain a maximum of 140 characters.'),
    ),
    is_canceled: v.pipe(
      v.boolean(),
      v.description(
        'A Boolean value that indicates whether the broadcast is canceled. Set to **true** to cancel the segment.  \n  \n**NOTE**: For recurring segments, the API cancels the first segment after the current UTC date and time and not the specified segment (unless the specified segment is the next segment after the current UTC date and time).',
      ),
    ),
    timezone: v.pipe(
      v.string(),
      v.description(
        'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
      ),
    ),
  }),
)

export type UpdateChannelStreamScheduleSegmentBody = v.InferOutput<
  typeof UpdateChannelStreamScheduleSegmentBodySchema
>

export const UpdateChannelStreamScheduleSegmentResponseSchema = v.object({
  data: v.pipe(
    v.object({
      segments: v.pipe(
        v.array(ChannelStreamScheduleSegmentSchema),
        v.description('A list that contains the single broadcast segment that you updated.'),
      ),
      broadcaster_id: v.pipe(
        v.string(),
        v.description('The ID of the broadcaster that owns the broadcast schedule.'),
      ),
      broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
      broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
      vacation: v.pipe(
        v.object({
          start_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation starts.',
            ),
          ),
          end_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The UTC date and time (in RFC3339 format) of when the broadcaster’s vacation ends.',
            ),
          ),
        }),
        v.description(
          'The dates when the broadcaster is on vacation and not streaming. Is set to **null** if vacation mode is not enabled.',
        ),
      ),
    }),
    v.description('The broadcaster’s streaming scheduled.'),
  ),
})

export type UpdateChannelStreamScheduleSegmentResponse = v.InferOutput<
  typeof UpdateChannelStreamScheduleSegmentResponseSchema
>

export const CategorySchema = v.object({
  box_art_url: v.pipe(
    v.string(),
    v.description('A URL to an image of the game’s box art or streaming category.'),
  ),
  name: v.pipe(v.string(), v.description('The name of the game or category.')),
  id: v.pipe(v.string(), v.description('An ID that uniquely identifies the game or category.')),
})

export type Category = v.InferOutput<typeof CategorySchema>

export const SearchCategoriesResponseSchema = v.object({
  data: v.pipe(
    v.array(CategorySchema),
    v.description(
      'The list of games or categories that match the query. The list is empty if there are no matches.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type SearchCategoriesResponse = v.InferOutput<typeof SearchCategoriesResponseSchema>

export const ChannelSchema = v.object({
  broadcaster_language: v.pipe(
    v.string(),
    v.description(
      'The ISO 639-1 two-letter language code of the language used by the broadcaster. For example, _en_ for English. If the broadcaster uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang), the value is _other_.',
    ),
  ),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  display_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  game_id: v.pipe(
    v.string(),
    v.description('The ID of the game that the broadcaster is playing or last played.'),
  ),
  game_name: v.pipe(
    v.string(),
    v.description('The name of the game that the broadcaster is playing or last played.'),
  ),
  id: v.pipe(
    v.string(),
    v.description('An ID that uniquely identifies the channel (this is the broadcaster’s ID).'),
  ),
  is_live: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the broadcaster is streaming live. Is **true** if the broadcaster is streaming live; otherwise, **false**.',
    ),
  ),
  tag_ids: v.pipe(
    v.array(v.string()),
    v.description(
      '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
    ),
    v.metadata({ deprecated: true }),
  ),
  tags: v.pipe(v.array(v.string()), v.description('The tags applied to the channel.')),
  thumbnail_url: v.pipe(
    v.string(),
    v.description('A URL to a thumbnail of the broadcaster’s profile image.'),
  ),
  title: v.pipe(
    v.string(),
    v.description('The stream’s title. Is an empty string if the broadcaster didn’t set it.'),
  ),
  started_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC date and time (in RFC3339 format) of when the broadcaster started streaming. The string is empty if the broadcaster is not streaming live.',
    ),
  ),
})

export type Channel = v.InferOutput<typeof ChannelSchema>

export const SearchChannelsResponseSchema = v.object({
  data: v.pipe(
    v.array(ChannelSchema),
    v.description(
      'The list of channels that match the query. The list is empty if there are no matches.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type SearchChannelsResponse = v.InferOutput<typeof SearchChannelsResponseSchema>

export const GetStreamKeyResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({ stream_key: v.pipe(v.string(), v.description('The channel’s stream key.')) }),
    ),
    v.description('A list that contains the channel’s stream key.'),
  ),
})

export type GetStreamKeyResponse = v.InferOutput<typeof GetStreamKeyResponseSchema>

export const StreamSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description(
      'An ID that identifies the stream. You can use this ID later to look up the video on demand (VOD).',
    ),
  ),
  user_id: v.pipe(v.string(), v.description('The ID of the user that’s broadcasting the stream.')),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  game_id: v.pipe(v.string(), v.description('The ID of the category or game being played.')),
  game_name: v.pipe(v.string(), v.description('The ID of the category or game being played.')),
  type: v.pipe(
    v.literal('live'),
    v.description(
      'The type of stream. Possible values are:  \n  \n* live\n  \nIf an error occurs, this field is set to an empty string.',
    ),
  ),
  title: v.pipe(v.string(), v.description('The stream’s title. Is an empty string if not set.')),
  viewer_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of users watching the stream.'),
  ),
  started_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of when the broadcast began.'),
  ),
  language: v.pipe(
    v.string(),
    v.description(
      'The language that the stream uses. This is an ISO 639-1 two-letter language code or _other_ if the stream uses a language not in the list of [supported stream languages](https://help.twitch.tv/s/article/languages-on-twitch#streamlang).',
    ),
  ),
  thumbnail_url: v.pipe(
    v.string(),
    v.description(
      'A URL to an image of a frame from the last 5 minutes of the stream. Replace the width and height placeholders in the URL (`{width}x{height}`) with the size of the image you want, in pixels.',
    ),
  ),
  tag_ids: v.pipe(
    v.array(v.string()),
    v.description(
      '**IMPORTANT** As of February 28, 2023, this field is deprecated and returns only an empty array. If you use this field, please update your code to use the `tags` field.  \n  \nThe list of tags that apply to the stream. The list contains IDs only when the channel is steaming live. For a list of possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags). The list doesn’t include Category Tags.',
    ),
    v.metadata({ deprecated: true }),
  ),
  tags: v.pipe(v.array(v.string()), v.description('The tags applied to the stream.')),
  is_mature: v.pipe(
    v.boolean(),
    v.description(
      '**IMPORTANT** This field is deprecated and returns only `false`.  \n  \nA Boolean value that indicates whether the stream is meant for mature audiences.',
    ),
  ),
})

export type Stream = v.InferOutput<typeof StreamSchema>

export const GetStreamsResponseSchema = v.object({
  data: v.pipe(v.array(StreamSchema), v.description('The list of streams.')),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
            ),
          ),
        }),
      ),
      v.description(
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetStreamsResponse = v.InferOutput<typeof GetStreamsResponseSchema>

export const GetFollowedStreamsResponseSchema = v.object({
  data: v.pipe(
    v.array(StreamSchema),
    v.description(
      'The list of live streams of broadcasters that the specified user follows. The list is in descending order by the number of viewers watching the stream. Because viewers come and go during a stream, it’s possible to find duplicate or missing streams in the list as you page through the results. The list is empty if none of the followed broadcasters are streaming live.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value.',
            ),
          ),
        }),
      ),
      v.description(
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetFollowedStreamsResponse = v.InferOutput<typeof GetFollowedStreamsResponseSchema>

export const CreateStreamMarkerBodySchema = v.object({
  user_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the broadcaster that’s streaming content. This ID must match the user ID in the access token or the user in the access token must be one of the broadcaster’s editors.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A short description of the marker to help the user remember why they marked the location. The maximum length of the description is 140 characters.',
      ),
    ),
  ),
})

export type CreateStreamMarkerBody = v.InferOutput<typeof CreateStreamMarkerBodySchema>

export const StreamMarkerCreatedSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies this marker.')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of when the user created the marker.'),
  ),
  position_seconds: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The relative offset (in seconds) of the marker from the beginning of the stream.',
    ),
  ),
  description: v.pipe(
    v.string(),
    v.description(
      'A description that the user gave the marker to help them remember why they marked the location.',
    ),
  ),
})

export type StreamMarkerCreated = v.InferOutput<typeof StreamMarkerCreatedSchema>

export const CreateStreamMarkerResponseSchema = v.object({
  data: v.pipe(
    v.array(StreamMarkerCreatedSchema),
    v.description('A list that contains the single marker that you added.'),
  ),
})

export type CreateStreamMarkerResponse = v.InferOutput<typeof CreateStreamMarkerResponseSchema>

export const StreamMarkersSchema = v.object({
  user_id: v.pipe(v.string(), v.description('The ID of the user that created the marker.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
  videos: v.pipe(
    v.array(
      v.object({
        video_id: v.pipe(v.string(), v.description('An ID that identifies this video.')),
        markers: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('An ID that identifies this marker.')),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The UTC date and time (in RFC3339 format) of when the user created the marker.',
                ),
              ),
              description: v.pipe(
                v.string(),
                v.description(
                  'The description that the user gave the marker to help them remember why they marked the location. Is an empty string if the user didn’t provide one.',
                ),
              ),
              position_seconds: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'The relative offset (in seconds) of the marker from the beginning of the stream.',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description('A URL that opens the video in Twitch Highlighter.'),
              ),
            }),
          ),
          v.description(
            'The list of markers in this video. The list in ascending order by when the marker was created.',
          ),
        ),
      }),
    ),
    v.description('A list of videos that contain markers. The list contains a single video.'),
  ),
})

export type StreamMarkers = v.InferOutput<typeof StreamMarkersSchema>

export const GetStreamMarkersResponseSchema = v.object({
  data: v.pipe(
    v.array(StreamMarkersSchema),
    v.description('The list of markers grouped by the user that created the marks.'),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Set the request’s _after_ or _before_ query parameter to this value depending on whether you’re paging forwards or backwards.',
            ),
          ),
        }),
      ),
      v.description(
        'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetStreamMarkersResponse = v.InferOutput<typeof GetStreamMarkersResponseSchema>

export const BroadcasterSubscriptionSchema = v.object({
  broadcaster_id: v.pipe(v.string(), v.description('An ID that identifies the broadcaster.')),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  gifter_id: v.pipe(
    v.string(),
    v.description(
      'The ID of the user that gifted the subscription to the user. Is an empty string if `is_gift` is **false**.',
    ),
  ),
  gifter_login: v.pipe(
    v.string(),
    v.description('The gifter’s login name. Is an empty string if `is_gift` is **false**.'),
  ),
  gifter_name: v.pipe(
    v.string(),
    v.description('The gifter’s display name. Is an empty string if `is_gift` is **false**.'),
  ),
  is_gift: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
    ),
  ),
  plan_name: v.pipe(v.string(), v.description('The name of the subscription.')),
  tier: v.pipe(
    v.picklist(['1000', '2000', '3000']),
    v.description(
      'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
    ),
  ),
  user_id: v.pipe(v.string(), v.description('An ID that identifies the subscribing user.')),
  user_name: v.pipe(v.string(), v.description('The user’s display name.')),
  user_login: v.pipe(v.string(), v.description('The user’s login name.')),
})

export type BroadcasterSubscription = v.InferOutput<typeof BroadcasterSubscriptionSchema>

export const GetBroadcasterSubscriptionsResponseSchema = v.object({
  data: v.pipe(
    v.array(BroadcasterSubscriptionSchema),
    v.description(
      'The list of users that subscribe to the broadcaster. The list is empty if the broadcaster has no subscribers.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next or previous page of results. Use the cursor to set the request’s _after_ or _before_ query parameter depending on whether you’re paging forwards or backwards.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
  points: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The current number of subscriber points earned by this broadcaster. Points are based on the subscription tier of each user that subscribes to this broadcaster. For example, a Tier 1 subscription is worth 1 point, Tier 2 is worth 2 points, and Tier 3 is worth 6 points. The number of points determines the number of emote slots that are unlocked for the broadcaster (see [Subscriber Emote Slots](https://help.twitch.tv/s/article/subscriber-emote-guide#emoteslots)).  \n  \nIf the `user_id` query parameter is used, this field will be null.',
    ),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The total number of users that subscribe to this broadcaster.  \n  \nIf the `user_id` query parameter is used, this field will be null.',
    ),
  ),
})

export type GetBroadcasterSubscriptionsResponse = v.InferOutput<
  typeof GetBroadcasterSubscriptionsResponseSchema
>

export const UserSubscriptionSchema = v.object({
  broadcaster_id: v.pipe(v.string(), v.description('An ID that identifies the broadcaster.')),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  gifter_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the user that gifted the subscription. The object includes this field only if `is_gift` is **true**.',
      ),
    ),
  ),
  gifter_login: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The gifter’s login name. The object includes this field only if `is_gift` is **true**.',
      ),
    ),
  ),
  gifter_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The gifter’s display name. The object includes this field only if `is_gift` is **true**.',
      ),
    ),
  ),
  is_gift: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the subscription is a gift subscription. Is **true** if the subscription was gifted.',
    ),
  ),
  tier: v.pipe(
    v.picklist(['1000', '2000', '3000']),
    v.description(
      'The type of subscription. Possible values are:  \n  \n* 1000 — Tier 1\n* 2000 — Tier 2\n* 3000 — Tier 3',
    ),
  ),
})

export type UserSubscription = v.InferOutput<typeof UserSubscriptionSchema>

export const CheckUserSubscriptionResponseSchema = v.object({
  data: v.pipe(
    v.array(UserSubscriptionSchema),
    v.description(
      'A list that contains a single object with information about the user’s subscription.',
    ),
  ),
})

export type CheckUserSubscriptionResponse = v.InferOutput<
  typeof CheckUserSubscriptionResponseSchema
>

export const StreamTagSchema = v.object({
  tag_id: v.pipe(v.string(), v.description('An ID that identifies this tag.')),
  is_auto: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the tag is an automatic tag. An automatic tag is one that Twitch adds to the stream. Broadcasters may not add automatic tags to their channel. The value is **true** if the tag is an automatic tag; otherwise, **false**.',
    ),
  ),
  localization_names: v.pipe(
    v.record(v.string(), v.string()),
    v.description(
      'A dictionary that contains the localized names of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized name.',
    ),
  ),
  localization_descriptions: v.pipe(
    v.record(v.string(), v.string()),
    v.description(
      'A dictionary that contains the localized descriptions of the tag. The key is in the form, <locale>-<coutry/region>. For example, en-us. The value is the localized description.',
    ),
  ),
})

export type StreamTag = v.InferOutput<typeof StreamTagSchema>

export const GetAllStreamTagsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(StreamTagSchema),
      v.description('The list of stream tags that the broadcaster can apply to their channel.'),
    ),
    pagination: v.optional(
      v.pipe(
        v.partial(
          v.object({
            cursor: v.pipe(
              v.string(),
              v.description(
                'The cursor used to get the next page of results. Set the request’s _after_ query parameter to this value to page forwards through the results.',
              ),
            ),
          }),
        ),
        v.description(
          'The information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
        ),
      ),
    ),
  }),
  v.metadata({ deprecated: true }),
)

export type GetAllStreamTagsResponse = v.InferOutput<typeof GetAllStreamTagsResponseSchema>

export const GetStreamTagsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(StreamTagSchema),
      v.description(
        'The list of stream tags. The list is empty if the broadcaster or Twitch hasn’t added tags to the broadcaster’s channel.',
      ),
    ),
  }),
  v.metadata({ deprecated: true }),
)

export type GetStreamTagsResponse = v.InferOutput<typeof GetStreamTagsResponseSchema>

export const ChannelTeamSchema = v.object({
  broadcaster_id: v.pipe(v.string(), v.description('An ID that identifies the broadcaster.')),
  broadcaster_login: v.pipe(v.string(), v.description('The broadcaster’s login name.')),
  broadcaster_name: v.pipe(v.string(), v.description('The broadcaster’s display name.')),
  background_image_url: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
    ),
  ),
  banner: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A URL to the team’s banner. This field is **null** if the team does not have a banner set.',
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of when the team was created.'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC date and time (in RFC3339 format) of the last time the team was updated.',
    ),
  ),
  info: v.pipe(
    v.string(),
    v.description(
      'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
    ),
  ),
  thumbnail_url: v.pipe(
    v.string(),
    v.description('A URL to a thumbnail image of the team’s logo.'),
  ),
  team_name: v.pipe(v.string(), v.description('The team’s name.')),
  team_display_name: v.pipe(v.string(), v.description('The team’s display name.')),
  id: v.pipe(v.string(), v.description('An ID that identifies the team.')),
})

export type ChannelTeam = v.InferOutput<typeof ChannelTeamSchema>

export const GetChannelTeamsResponseSchema = v.object({
  data: v.pipe(
    v.array(ChannelTeamSchema),
    v.description(
      'The list of teams that the broadcaster is a member of. Returns an empty array if the broadcaster is not a member of a team.',
    ),
  ),
})

export type GetChannelTeamsResponse = v.InferOutput<typeof GetChannelTeamsResponseSchema>

export const TeamSchema = v.object({
  users: v.pipe(
    v.array(
      v.object({
        user_id: v.pipe(v.string(), v.description('An ID that identifies the team member.')),
        user_login: v.pipe(v.string(), v.description('The team member’s login name.')),
        user_name: v.pipe(v.string(), v.description('The team member’s display name.')),
      }),
    ),
    v.description('The list of team members.'),
  ),
  background_image_url: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A URL to the team’s background image. This field is **null** if the team does not have a background image set.',
    ),
  ),
  banner: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A URL to the team’s banner. This field is **null** if the team does not have a banner image set.',
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC date and time (in RFC3339 format) of when the team was created.'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC date and time (in RFC3339 format) of the last time the team was updated.',
    ),
  ),
  info: v.pipe(
    v.string(),
    v.description(
      'The team’s description. The description may contain formatting such as Markdown, HTML, newline (\\\\n) characters, etc.',
    ),
  ),
  thumbnail_url: v.pipe(
    v.string(),
    v.description('A URL to a thumbnail image of the team’s logo.'),
  ),
  team_name: v.pipe(v.string(), v.description('The team’s name.')),
  team_display_name: v.pipe(v.string(), v.description('The team’s display name.')),
  id: v.pipe(v.string(), v.description('An ID that identifies the team.')),
})

export type Team = v.InferOutput<typeof TeamSchema>

export const GetTeamsResponseSchema = v.object({
  data: v.pipe(
    v.array(TeamSchema),
    v.description('A list that contains the single team that you requested.'),
  ),
})

export type GetTeamsResponse = v.InferOutput<typeof GetTeamsResponseSchema>

export const UserSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies the user.')),
  login: v.pipe(v.string(), v.description("The user's login name.")),
  display_name: v.pipe(v.string(), v.description("The user's display name.")),
  type: v.pipe(
    v.picklist(['admin', 'global_mod', 'staff', '']),
    v.description(
      'The type of user. Possible values are:  \n  \n* admin — Twitch administrator\n* global\\_mod\n* staff — Twitch staff\n* "" — Normal user',
    ),
  ),
  broadcaster_type: v.pipe(
    v.picklist(['affiliate', 'partner', '']),
    v.description(
      'The type of broadcaster. Possible values are:  \n  \n* affiliate — An [affiliate broadcaster](https://help.twitch.tv/s/article/joining-the-affiliate-program)\n* partner — A [partner broadcaster](https://help.twitch.tv/s/article/partner-program-overview)\n* "" — A normal broadcaster',
    ),
  ),
  description: v.pipe(v.string(), v.description("The user's description of their channel.")),
  profile_image_url: v.pipe(v.string(), v.description("A URL to the user's profile image.")),
  offline_image_url: v.pipe(v.string(), v.description("A URL to the user's offline image.")),
  view_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The number of times the user\'s channel has been viewed.  \n  \n**NOTE**: This field has been deprecated (see [Get Users API endpoint – "view\\_count" deprecation](https://discuss.dev.twitch.tv/t/get-users-api-endpoint-view-count-deprecation/37777)). Any data in this field is not valid and should not be used.',
    ),
    v.metadata({ deprecated: true }),
  ),
  email: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The user's verified email address. The object includes this field only if the user access token includes the **user:read:email** scope.  \n  \nIf the request contains more than one user, only the user associated with the access token that provided consent will include an email address — the email address for all other users will be empty.",
      ),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      "The UTC date and time that the user's account was created. The timestamp is in RFC3339 format.",
    ),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const GetUsersResponseSchema = v.object({
  data: v.pipe(v.array(UserSchema), v.description('The list of users.')),
})

export type GetUsersResponse = v.InferOutput<typeof GetUsersResponseSchema>

export const UpdateUserResponseSchema = v.object({
  data: v.pipe(
    v.array(UserSchema),
    v.description('A list contains the single user that you updated.'),
  ),
})

export type UpdateUserResponse = v.InferOutput<typeof UpdateUserResponseSchema>

export const GetAuthorizationByUserResponseSchema = v.object({
  data: v.pipe(
    v.array(
      v.object({
        user_id: v.pipe(v.string(), v.description('The user’s ID.')),
        user_name: v.pipe(v.string(), v.description('The user’s display name.')),
        user_login: v.pipe(v.string(), v.description('The user’s login name.')),
        scopes: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description('An array of all the scopes the user has granted to the client ID.'),
        ),
        has_authorized: v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether or not the specified user has authorized this application.',
          ),
        ),
      }),
    ),
    v.description('List of users and their authorized scopes.'),
  ),
})

export type GetAuthorizationByUserResponse = v.InferOutput<
  typeof GetAuthorizationByUserResponseSchema
>

export const UserBlockListSchema = v.object({
  user_id: v.pipe(v.string(), v.description('An ID that identifies the blocked user.')),
  user_login: v.pipe(v.string(), v.description('The blocked user’s login name.')),
  display_name: v.pipe(v.string(), v.description('The blocked user’s display name.')),
})

export type UserBlockList = v.InferOutput<typeof UserBlockListSchema>

export const GetUserBlockListResponseSchema = v.object({
  data: v.pipe(
    v.array(UserBlockListSchema),
    v.description(
      'The list of blocked users. The list is in descending order by when the user was blocked.',
    ),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              'The cursor used to get the next page of results. Use the cursor to set the request’s _after_ query parameter.',
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through.[Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetUserBlockListResponse = v.InferOutput<typeof GetUserBlockListResponseSchema>

export const UserExtensionSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies the extension.')),
  version: v.pipe(v.string(), v.description("The extension's version.")),
  name: v.pipe(v.string(), v.description("The extension's name.")),
  can_activate: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines whether the extension is configured and can be activated. Is **true** if the extension is configured and can be activated.',
    ),
  ),
  type: v.pipe(
    v.array(v.picklist(['component', 'mobile', 'overlay', 'panel'])),
    v.description(
      'The extension types that you can activate for this extension. Possible values are:  \n  \n* component\n* mobile\n* overlay\n* panel',
    ),
  ),
})

export type UserExtension = v.InferOutput<typeof UserExtensionSchema>

export const GetUserExtensionsResponseSchema = v.object({
  data: v.pipe(
    v.array(UserExtensionSchema),
    v.description('The list of extensions that the user has installed.'),
  ),
})

export type GetUserExtensionsResponse = v.InferOutput<typeof GetUserExtensionsResponseSchema>

export const UserExtensionPanelSchema = v.object({
  active: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('An ID that identifies the extension.'))),
  version: v.optional(v.pipe(v.string(), v.description('The extension’s version.'))),
  name: v.optional(v.pipe(v.string(), v.description('The extension’s name.'))),
})

export type UserExtensionPanel = v.InferOutput<typeof UserExtensionPanelSchema>

export const UserExtensionPanelUpdateSchema = v.object({
  active: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a panel extension.',
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('An ID that identifies the extension.'))),
  version: v.optional(v.pipe(v.string(), v.description('The extension’s version.'))),
})

export type UserExtensionPanelUpdate = v.InferOutput<typeof UserExtensionPanelUpdateSchema>

export const UserExtensionOverlaySchema = v.object({
  active: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('An ID that identifies the extension.'))),
  version: v.optional(v.pipe(v.string(), v.description('The extension’s version.'))),
  name: v.optional(v.pipe(v.string(), v.description('The extension’s name.'))),
})

export type UserExtensionOverlay = v.InferOutput<typeof UserExtensionOverlaySchema>

export const UserExtensionOverlayUpdateSchema = v.object({
  active: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured an overlay extension.',
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('An ID that identifies the extension.'))),
  version: v.optional(v.pipe(v.string(), v.description('The extension’s version.'))),
})

export type UserExtensionOverlayUpdate = v.InferOutput<typeof UserExtensionOverlayUpdateSchema>

export const UserExtensionComponentSchema = v.object({
  active: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('An ID that identifies the extension.'))),
  version: v.optional(v.pipe(v.string(), v.description('The extension’s version.'))),
  name: v.optional(v.pipe(v.string(), v.description('The extension’s name.'))),
  x: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The x-coordinate where the extension is placed.'),
    ),
  ),
  y: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The y-coordinate where the extension is placed.'),
    ),
  ),
})

export type UserExtensionComponent = v.InferOutput<typeof UserExtensionComponentSchema>

export const UserExtensionComponentUpdateSchema = v.object({
  active: v.pipe(
    v.boolean(),
    v.description(
      'A Boolean value that determines the extension’s activation state. If **false**, the user has not configured a component extension.',
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('An ID that identifies the extension.'))),
  version: v.optional(v.pipe(v.string(), v.description('The extension’s version.'))),
  x: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The x-coordinate where the extension is placed.'),
    ),
  ),
  y: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The y-coordinate where the extension is placed.'),
    ),
  ),
})

export type UserExtensionComponentUpdate = v.InferOutput<typeof UserExtensionComponentUpdateSchema>

export const GetUserActiveExtensionsResponseSchema = v.partial(
  v.object({
    data: v.pipe(
      v.partial(
        v.object({
          panel: v.pipe(
            v.record(v.string(), UserExtensionPanelSchema),
            v.description(
              'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
            ),
          ),
          overlay: v.pipe(
            v.record(v.string(), UserExtensionOverlaySchema),
            v.description(
              'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
            ),
          ),
          component: v.pipe(
            v.record(v.string(), UserExtensionComponentSchema),
            v.description(
              'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
            ),
          ),
        }),
      ),
      v.description('The active extensions that the broadcaster has installed.'),
    ),
  }),
)

export type GetUserActiveExtensionsResponse = v.InferOutput<
  typeof GetUserActiveExtensionsResponseSchema
>

export const UpdateUserExtensionsBodySchema = v.object({
  data: v.pipe(
    v.partial(
      v.object({
        panel: v.record(v.string(), UserExtensionPanelUpdateSchema),
        overlay: v.record(v.string(), UserExtensionOverlayUpdateSchema),
        component: v.record(v.string(), UserExtensionComponentUpdateSchema),
      }),
    ),
    v.description(
      'The extensions to update. The `data` field is a dictionary of extension types. The dictionary’s possible keys are: panel, overlay, or component. The key’s value is a dictionary of extensions.  \n  \nFor the extension’s dictionary, the key is a sequential number beginning with 1\\. For panel and overlay extensions, the key’s value is an object that contains the following fields: `active` (true/false), `id` (the extension’s ID), and `version` (the extension’s version).  \n  \nFor component extensions, the key’s value includes the above fields plus the `x` and `y` fields, which identify the coordinate where the extension is placed.',
    ),
  ),
})

export type UpdateUserExtensionsBody = v.InferOutput<typeof UpdateUserExtensionsBodySchema>

export const UpdateUserExtensionsResponseSchema = v.object({
  data: v.pipe(
    v.object({
      panel: v.pipe(
        v.record(v.string(), UserExtensionPanelSchema),
        v.description(
          'A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the panel’s data for each key.',
        ),
      ),
      overlay: v.pipe(
        v.record(v.string(), UserExtensionOverlaySchema),
        v.description(
          'A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the overlay’s data for each key.',
        ),
      ),
      component: v.pipe(
        v.record(v.string(), UserExtensionComponentSchema),
        v.description(
          'A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1\\. The following fields contain the component’s data for each key.',
        ),
      ),
    }),
    v.description('The extensions that the broadcaster updated.'),
  ),
})

export type UpdateUserExtensionsResponse = v.InferOutput<typeof UpdateUserExtensionsResponseSchema>

export const VideoSchema = v.object({
  id: v.pipe(v.string(), v.description('An ID that identifies the video.')),
  stream_id: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The ID of the stream that the video originated from if the video\'s type is "archive;" otherwise, **null**.',
    ),
  ),
  user_id: v.pipe(v.string(), v.description('The ID of the broadcaster that owns the video.')),
  user_login: v.pipe(v.string(), v.description("The broadcaster's login name.")),
  user_name: v.pipe(v.string(), v.description("The broadcaster's display name.")),
  title: v.pipe(v.string(), v.description("The video's title.")),
  description: v.pipe(v.string(), v.description("The video's description.")),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time, in UTC, of when the video was created. The timestamp is in RFC3339 format.',
    ),
  ),
  published_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time, in UTC, of when the video was published. The timestamp is in RFC3339 format.',
    ),
  ),
  url: v.pipe(v.string(), v.description("The video's URL.")),
  thumbnail_url: v.pipe(
    v.string(),
    v.description(
      'A URL to a thumbnail image of the video. Before using the URL, you must replace the `%{width}` and `%{height}` placeholders with the width and height of the thumbnail you want returned. Due to current limitations, `${width}` must be 320 and `${height}` must be 180.',
    ),
  ),
  viewable: v.pipe(
    v.string(),
    v.description("The video's viewable state. Always set to **public**."),
  ),
  view_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of times that users have watched the video.'),
  ),
  language: v.pipe(
    v.string(),
    v.description(
      'The ISO 639-1 two-letter language code that the video was broadcast in. For example, the language code is DE if the video was broadcast in German. For a list of supported languages, see [Supported Stream Language](https://help.twitch.tv/s/article/languages-on-twitch#streamlang). The language value is "other" if the video was broadcast in a language not in the list of supported languages.',
    ),
  ),
  type: v.pipe(
    v.picklist(['archive', 'highlight', 'upload']),
    v.description(
      "The video's type. Possible values are:  \n  \n* archive — An on-demand video (VOD) of one of the broadcaster's past streams.\n* highlight — A highlight reel of one of the broadcaster's past streams. See [Creating Highlights](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n* upload — A video that the broadcaster uploaded to their video library. See Upload under [Video Producer](https://help.twitch.tv/s/article/video-on-demand?language=en%5FUS#videoproducer).",
    ),
  ),
  duration: v.pipe(
    v.string(),
    v.description(
      "The video's length in ISO 8601 duration format. For example, 3m21s represents 3 minutes, 21 seconds.",
    ),
  ),
  muted_segments: v.pipe(
    v.nullable(
      v.array(
        v.object({
          duration: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The duration of the muted segment, in seconds.'),
          ),
          offset: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The offset, in seconds, from the beginning of the video to where the muted segment begins.',
            ),
          ),
        }),
      ),
    ),
    v.description('The segments that Twitch Audio Recognition muted; otherwise, **null**.'),
  ),
})

export type Video = v.InferOutput<typeof VideoSchema>

export const GetVideosResponseSchema = v.object({
  data: v.pipe(
    v.array(VideoSchema),
    v.description('The list of published videos that match the filter criteria.'),
  ),
  pagination: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description(
              "The cursor used to get the next page of results. Use the cursor to set the request's _after_ or _before_ query parameter depending on whether you're paging forwards or backwards through the results.",
            ),
          ),
        }),
      ),
      v.description(
        'Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read More](https://dev.twitch.tv/docs/api/guide#pagination)',
      ),
    ),
  ),
})

export type GetVideosResponse = v.InferOutput<typeof GetVideosResponseSchema>

export const DeleteVideosResponseSchema = v.object({
  data: v.pipe(
    v.array(v.string()),
    v.description('The list of IDs of the videos that were deleted.'),
  ),
})

export type DeleteVideosResponse = v.InferOutput<typeof DeleteVideosResponseSchema>

export const SendWhisperBodySchema = v.object({
  message: v.pipe(
    v.string(),
    v.description(
      "The whisper message to send. The message must not be empty.  \n  \nThe maximum message lengths are:  \n  \n* 500 characters if the user you're sending the message to hasn't whispered you before.\n* 10,000 characters if the user you're sending the message to has whispered you before.\n  \nMessages that exceed the maximum length are truncated.",
    ),
  ),
})

export type SendWhisperBody = v.InferOutput<typeof SendWhisperBodySchema>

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
  query: v.object({ broadcaster_id: v.string() }),
  response: GetAdScheduleResponseSchema,
})

export const postChannelsAdsScheduleSnoozeHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: SnoozeNextAdResponseSchema,
})

export const getChannelsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: GetChannelInformationResponseSchema,
})

export const patchChannelsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  json: ModifyChannelInformationBodySchema,
})

export const getChannelsEditorsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: GetChannelEditorsResponseSchema,
})

export const getChannelsFollowedHandler = defineHandler({
  query: v.object({
    user_id: v.string(),
    broadcaster_id: v.optional(v.string()),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetFollowedChannelsResponseSchema,
})

export const getChannelsFollowersHandler = defineHandler({
  query: v.object({
    user_id: v.optional(v.string()),
    broadcaster_id: v.string(),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetChannelFollowersResponseSchema,
})

export const getChannelsVipsHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    broadcaster_id: v.string(),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetVIPsResponseSchema,
})

export const postChannelsVipsHandler = defineHandler({
  query: v.object({ user_id: v.string(), broadcaster_id: v.string() }),
})

export const deleteChannelsVipsHandler = defineHandler({
  query: v.object({ user_id: v.string(), broadcaster_id: v.string() }),
})

export const getAnalyticsExtensionsHandler = defineHandler({
  query: v.partial(
    v.object({
      extension_id: v.string(),
      type: v.literal('overview_v2'),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ended_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      after: v.string(),
    }),
  ),
  response: GetExtensionAnalyticsResponseSchema,
})

export const getAnalyticsGamesHandler = defineHandler({
  query: v.partial(
    v.object({
      game_id: v.string(),
      type: v.literal('overview_v2'),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ended_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      after: v.string(),
    }),
  ),
  response: GetGameAnalyticsResponseSchema,
})

export const getBitsLeaderboardHandler = defineHandler({
  query: v.partial(
    v.object({
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      period: v.picklist(['day', 'week', 'month', 'year', 'all']),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user_id: v.string(),
    }),
  ),
  response: GetBitsLeaderboardResponseSchema,
})

export const getBitsCheermotesHandler = defineHandler({
  query: v.partial(v.object({ broadcaster_id: v.string() })),
  response: GetCheermotesResponseSchema,
})

export const getBitsCustomPowerUpsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: GetCustomPowerUpResponseSchema,
})

export const getBitsExtensionsHandler = defineHandler({
  query: v.partial(
    v.object({
      should_include_all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GetExtensionBitsProductsResponseSchema,
})

export const putBitsExtensionsHandler = defineHandler({
  json: UpdateExtensionBitsProductBodySchema,
  response: UpdateExtensionBitsProductResponseSchema,
})

export const getExtensionsTransactionsHandler = defineHandler({
  query: v.object({
    extension_id: v.string(),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetExtensionTransactionsResponseSchema,
})

export const getExtensionsConfigurationsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.optional(v.string()),
    extension_id: v.string(),
    segment: v.picklist(['broadcaster', 'developer', 'global']),
  }),
  response: GetExtensionConfigurationSegmentResponseSchema,
})

export const putExtensionsConfigurationsHandler = defineHandler({
  json: SetExtensionConfigurationSegmentBodySchema,
})

export const putExtensionsRequiredConfigurationHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  json: SetExtensionRequiredConfigurationBodySchema,
})

export const postExtensionsPubsubHandler = defineHandler({
  json: SendExtensionPubSubMessageBodySchema,
})

export const getExtensionsLiveHandler = defineHandler({
  query: v.object({
    extension_id: v.string(),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetExtensionLiveChannelsResponseSchema,
})

export const getExtensionsJwtSecretsHandler = defineHandler({
  response: GetExtensionSecretsResponseSchema,
})

export const postExtensionsJwtSecretsHandler = defineHandler({
  query: v.object({
    extension_id: v.string(),
    delay: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: CreateExtensionSecretResponseSchema,
})

export const postExtensionsChatHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  json: SendExtensionChatMessageBodySchema,
})

export const getExtensionsHandler = defineHandler({
  query: v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }),
  response: GetExtensionsResponseSchema,
})

export const getExtensionsReleasedHandler = defineHandler({
  query: v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }),
  response: GetReleasedExtensionsResponseSchema,
})

export const getChannelPointsCustomRewardsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    only_manageable_rewards: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: GetCustomRewardResponseSchema,
})

export const postChannelPointsCustomRewardsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  json: CreateCustomRewardsBodySchema,
  response: CreateCustomRewardsResponseSchema,
})

export const deleteChannelPointsCustomRewardsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), id: v.string() }),
})

export const patchChannelPointsCustomRewardsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), id: v.string() }),
  json: UpdateCustomRewardBodySchema,
  response: UpdateCustomRewardResponseSchema,
})

export const getChannelPointsCustomRewardsRedemptionsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    reward_id: v.string(),
    status: v.optional(v.picklist(['CANCELED', 'FULFILLED', 'UNFULFILLED'])),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.picklist(['OLDEST', 'NEWEST'])),
    after: v.optional(v.string()),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: GetCustomRewardRedemptionResponseSchema,
})

export const patchChannelPointsCustomRewardsRedemptionsHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    broadcaster_id: v.string(),
    reward_id: v.string(),
  }),
  json: UpdateRedemptionStatusBodySchema,
  response: UpdateRedemptionStatusResponseSchema,
})

export const getCharityCampaignsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: GetCharityCampaignResponseSchema,
})

export const getCharityDonationsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetCharityCampaignDonationsResponseSchema,
})

export const getChatChattersHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetChattersResponseSchema,
})

export const getChatEmotesHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: GetChannelEmotesResponseSchema,
})

export const getChatEmotesGlobalHandler = defineHandler({ response: GetGlobalEmotesResponseSchema })

export const getChatEmotesSetHandler = defineHandler({
  query: v.object({
    emote_set_id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: GetEmoteSetsResponseSchema,
})

export const getChatBadgesHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: GetChannelChatBadgesResponseSchema,
})

export const getChatBadgesGlobalHandler = defineHandler({
  response: GetGlobalChatBadgesResponseSchema,
})

export const getChatSettingsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.optional(v.string()) }),
  response: GetChatSettingsResponseSchema,
})

export const patchChatSettingsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  json: UpdateChatSettingsBodySchema,
  response: UpdateChatSettingsResponseSchema,
})

export const getChatEmotesUserHandler = defineHandler({
  query: v.object({
    user_id: v.string(),
    after: v.optional(v.string()),
    broadcaster_id: v.optional(v.string()),
  }),
  response: GetUserEmotesResponseSchema,
})

export const postChatAnnouncementsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  json: SendChatAnnouncementBodySchema,
})

export const postChatShoutoutsHandler = defineHandler({
  query: v.object({
    from_broadcaster_id: v.string(),
    to_broadcaster_id: v.string(),
    moderator_id: v.string(),
  }),
})

export const postChatMessagesHandler = defineHandler({
  json: SendChatMessageBodySchema,
  response: SendChatMessageResponseSchema,
})

export const getChatPinsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  response: GetPinnedChatMessageResponseSchema,
})

export const putChatPinsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    message_id: v.string(),
    duration_seconds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
})

export const deleteChatPinsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string(), message_id: v.string() }),
})

export const patchChatPinsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    message_id: v.string(),
    duration_seconds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
})

export const getChatColorHandler = defineHandler({
  query: v.object({
    user_id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: GetUserChatColorResponseSchema,
})

export const putChatColorHandler = defineHandler({
  query: v.object({
    user_id: v.string(),
    color: v.picklist([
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
  query: v.object({ broadcaster_id: v.string() }),
  response: GetSharedChatSessionResponseSchema,
})

export const getClipsHandler = defineHandler({
  query: v.partial(
    v.object({
      broadcaster_id: v.string(),
      game_id: v.string(),
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ended_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      before: v.string(),
      after: v.string(),
      is_featured: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GetClipsResponseSchema,
})

export const postClipsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    title: v.optional(v.string()),
    duration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
  }),
  response: CreateClipResponseSchema,
})

export const getClipsDownloadsHandler = defineHandler({
  query: v.object({
    editor_id: v.string(),
    broadcaster_id: v.string(),
    clip_id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: GetClipsDownloadResponseSchema,
})

export const postVideosClipsHandler = defineHandler({
  query: v.object({
    editor_id: v.string(),
    broadcaster_id: v.string(),
    vod_id: v.string(),
    vod_offset: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    duration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    title: v.string(),
  }),
  response: CreateClipFromVODResponseSchema,
})

export const getVideosHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      user_id: v.string(),
      game_id: v.string(),
      language: v.string(),
      period: v.picklist(['all', 'day', 'month', 'week']),
      sort: v.picklist(['time', 'trending', 'views']),
      type: v.picklist(['all', 'archive', 'highlight', 'upload']),
      first: v.string(),
      after: v.string(),
      before: v.string(),
    }),
  ),
  response: GetVideosResponseSchema,
})

export const deleteVideosHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: DeleteVideosResponseSchema,
})

export const getEventsubConduitsHandler = defineHandler({ response: GetConduitsResponseSchema })

export const postEventsubConduitsHandler = defineHandler({
  json: CreateConduitsBodySchema,
  response: CreateConduitsResponseSchema,
})

export const deleteEventsubConduitsHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const patchEventsubConduitsHandler = defineHandler({
  json: UpdateConduitsBodySchema,
  response: UpdateConduitsResponseSchema,
})

export const getEventsubConduitsShardsHandler = defineHandler({
  query: v.object({
    conduit_id: v.string(),
    status: v.optional(v.string()),
    after: v.optional(v.string()),
  }),
  response: GetConduitShardsResponseSchema,
})

export const patchEventsubConduitsShardsHandler = defineHandler({
  json: UpdateConduitShardsBodySchema,
  response: UpdateConduitShardsResponseSchema,
})

export const getEventsubSubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.picklist([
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
      type: v.picklist([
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
      user_id: v.string(),
      subscription_id: v.string(),
      conduit_id: v.string(),
      after: v.string(),
    }),
  ),
  response: GetEventSubSubscriptionsResponseSchema,
})

export const postEventsubSubscriptionsHandler = defineHandler({
  json: CreateEventSubSubscriptionBodySchema,
  response: CreateEventSubSubscriptionResponseSchema,
})

export const deleteEventsubSubscriptionsHandler = defineHandler({
  query: v.object({ id: v.string() }),
})

export const getContentClassificationLabelsHandler = defineHandler({
  query: v.partial(v.object({ locale: v.string() })),
  response: GetContentClassificationLabelsResponseSchema,
})

export const getEntitlementsDropsHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      user_id: v.string(),
      game_id: v.string(),
      fulfillment_status: v.picklist(['CLAIMED', 'FULFILLED']),
      after: v.string(),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: GetDropsEntitlementsResponseSchema,
})

export const patchEntitlementsDropsHandler = defineHandler({
  json: UpdateDropsEntitlementsBodySchema,
  response: UpdateDropsEntitlementsResponseSchema,
})

export const getGamesTopHandler = defineHandler({
  query: v.partial(
    v.object({
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      after: v.string(),
      before: v.string(),
    }),
  ),
  response: GetTopGamesResponseSchema,
})

export const getGamesHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      name: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      igdb_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GetGamesResponseSchema,
})

export const getGoalsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: GetCreatorGoalsResponseSchema,
})

export const getGuestStarChannelSettingsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  response: GetChannelGuestStarSettingsResponseSchema,
})

export const putGuestStarChannelSettingsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  json: UpdateChannelGuestStarSettingsBodySchema,
})

export const getGuestStarSessionHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  response: GetGuestStarSessionResponseSchema,
})

export const postGuestStarSessionHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: CreateGuestStarSessionResponseSchema,
})

export const deleteGuestStarSessionHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), session_id: v.string() }),
  response: EndGuestStarSessionResponseSchema,
})

export const getGuestStarInvitesHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string(), session_id: v.string() }),
  response: GetGuestStarInvitesResponseSchema,
})

export const postGuestStarInvitesHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    session_id: v.string(),
    guest_id: v.string(),
  }),
})

export const deleteGuestStarInvitesHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    session_id: v.string(),
    guest_id: v.string(),
  }),
})

export const postGuestStarSlotHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    session_id: v.string(),
    guest_id: v.string(),
    slot_id: v.string(),
  }),
})

export const deleteGuestStarSlotHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    session_id: v.string(),
    guest_id: v.string(),
    slot_id: v.string(),
    should_reinvite_guest: v.optional(v.string()),
  }),
})

export const patchGuestStarSlotHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    session_id: v.string(),
    source_slot_id: v.string(),
    destination_slot_id: v.optional(v.string()),
  }),
})

export const patchGuestStarSlotSettingsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    session_id: v.string(),
    slot_id: v.string(),
    is_audio_enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    is_video_enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    is_live: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
})

export const getHypetrainStatusHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: GetHypeTrainStatusResponseSchema,
})

export const postModerationEnforcementsStatusHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  json: CheckAutoModStatusBodySchema,
  response: CheckAutoModStatusResponseSchema,
})

export const postModerationAutomodMessageHandler = defineHandler({
  json: ManageHeldAutoModMessagesBodySchema,
})

export const getModerationAutomodSettingsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  response: GetAutoModSettingsResponseSchema,
})

export const putModerationAutomodSettingsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  json: UpdateAutoModSettingsBodySchema,
  response: UpdateAutoModSettingsResponseSchema,
})

export const getModerationBannedHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    user_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
    before: v.optional(v.string()),
  }),
  response: GetBannedUsersResponseSchema,
})

export const postModerationBansHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  json: BanUserBodySchema,
  response: BanUserResponseSchema,
})

export const deleteModerationBansHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string(), user_id: v.string() }),
})

export const getModerationUnbanRequestsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    status: v.string(),
    user_id: v.optional(v.string()),
    after: v.optional(v.string()),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: GetUnbanRequestsResponseSchema,
})

export const patchModerationUnbanRequestsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    unban_request_id: v.string(),
    status: v.string(),
    resolution_text: v.optional(v.string()),
  }),
  response: ResolveUnbanRequestsResponseSchema,
})

export const getModerationBlockedTermsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetBlockedTermsResponseSchema,
})

export const postModerationBlockedTermsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  json: AddBlockedTermBodySchema,
  response: AddBlockedTermResponseSchema,
})

export const deleteModerationBlockedTermsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string(), id: v.string() }),
})

export const deleteModerationChatHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    moderator_id: v.string(),
    message_id: v.optional(v.string()),
  }),
})

export const getModerationChannelsHandler = defineHandler({
  query: v.object({
    user_id: v.string(),
    after: v.optional(v.string()),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: GetModeratedChannelsResponseSchema,
})

export const getModerationModeratorsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    user_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    first: v.optional(v.string()),
    after: v.optional(v.string()),
  }),
  response: GetModeratorsResponseSchema,
})

export const postModerationModeratorsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), user_id: v.string() }),
})

export const deleteModerationModeratorsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), user_id: v.string() }),
})

export const getModerationShieldModeHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  response: GetShieldModeStatusResponseSchema,
})

export const putModerationShieldModeHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  json: UpdateShieldModeStatusBodySchema,
  response: UpdateShieldModeStatusResponseSchema,
})

export const postModerationWarningsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  json: WarnChatUserBodySchema,
  response: WarnChatUserResponseSchema,
})

export const postModerationSuspiciousUsersHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string() }),
  json: AddSuspiciousStatusToChatUserBodySchema,
  response: AddSuspiciousStatusToChatUserResponseSchema,
})

export const deleteModerationSuspiciousUsersHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), moderator_id: v.string(), user_id: v.string() }),
  response: RemoveSuspiciousStatusFromChatUserResponseSchema,
})

export const getPollsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    first: v.optional(v.string()),
    after: v.optional(v.string()),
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
  query: v.object({
    broadcaster_id: v.string(),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    first: v.optional(v.string()),
    after: v.optional(v.string()),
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
  query: v.partial(v.object({ from_broadcaster_id: v.string(), to_broadcaster_id: v.string() })),
  response: StartARaidResponseSchema,
})

export const deleteRaidsHandler = defineHandler({ query: v.object({ broadcaster_id: v.string() }) })

export const getScheduleHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    utc_offset: v.optional(v.string()),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetChannelStreamScheduleResponseSchema,
})

export const getScheduleIcalendarHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
})

export const patchScheduleSettingsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    is_vacation_enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    vacation_start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    vacation_end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    timezone: v.optional(v.string()),
  }),
})

export const postScheduleSegmentHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  json: CreateChannelStreamScheduleSegmentBodySchema,
  response: CreateChannelStreamScheduleSegmentResponseSchema,
})

export const deleteScheduleSegmentHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), id: v.string() }),
})

export const patchScheduleSegmentHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), id: v.string() }),
  json: UpdateChannelStreamScheduleSegmentBodySchema,
  response: UpdateChannelStreamScheduleSegmentResponseSchema,
})

export const getSearchCategoriesHandler = defineHandler({
  query: v.object({
    query: v.string(),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: SearchCategoriesResponseSchema,
})

export const getSearchChannelsHandler = defineHandler({
  query: v.object({
    query: v.string(),
    live_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: SearchChannelsResponseSchema,
})

export const getStreamsKeyHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: GetStreamKeyResponseSchema,
})

export const getStreamsHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      user_login: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      game_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      type: v.picklist(['all', 'live']),
      language: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      before: v.string(),
      after: v.string(),
    }),
  ),
  response: GetStreamsResponseSchema,
})

export const getStreamsFollowedHandler = defineHandler({
  query: v.object({
    user_id: v.string(),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetFollowedStreamsResponseSchema,
})

export const getStreamsMarkersHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.string(),
      video_id: v.string(),
      first: v.string(),
      before: v.string(),
      after: v.string(),
    }),
  ),
  response: GetStreamMarkersResponseSchema,
})

export const postStreamsMarkersHandler = defineHandler({
  json: CreateStreamMarkerBodySchema,
  response: CreateStreamMarkerResponseSchema,
})

export const getStreamsTagsHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: GetStreamTagsResponseSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    user_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    first: v.optional(v.string()),
    after: v.optional(v.string()),
    before: v.optional(v.string()),
  }),
  response: GetBroadcasterSubscriptionsResponseSchema,
})

export const getSubscriptionsUserHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string(), user_id: v.string() }),
  response: CheckUserSubscriptionResponseSchema,
})

export const getTagsStreamsHandler = defineHandler({
  query: v.partial(
    v.object({
      tag_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      first: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      after: v.string(),
    }),
  ),
  response: GetAllStreamTagsResponseSchema,
})

export const getTeamsChannelHandler = defineHandler({
  query: v.object({ broadcaster_id: v.string() }),
  response: GetChannelTeamsResponseSchema,
})

export const getTeamsHandler = defineHandler({
  query: v.partial(v.object({ name: v.string(), id: v.string() })),
  response: GetTeamsResponseSchema,
})

export const getUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      login: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GetUsersResponseSchema,
})

export const putUsersHandler = defineHandler({
  query: v.partial(v.object({ description: v.string() })),
  response: UpdateUserResponseSchema,
})

export const getUsersBlocksHandler = defineHandler({
  query: v.object({
    broadcaster_id: v.string(),
    first: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    after: v.optional(v.string()),
  }),
  response: GetUserBlockListResponseSchema,
})

export const putUsersBlocksHandler = defineHandler({
  query: v.object({
    target_user_id: v.string(),
    source_context: v.optional(v.picklist(['chat', 'whisper'])),
    reason: v.optional(v.picklist(['harassment', 'spam', 'other'])),
  }),
})

export const deleteUsersBlocksHandler = defineHandler({
  query: v.object({ target_user_id: v.string() }),
})

export const getUsersExtensionsListHandler = defineHandler({
  response: GetUserExtensionsResponseSchema,
})

export const getUsersExtensionsHandler = defineHandler({
  query: v.partial(v.object({ user_id: v.string() })),
  response: GetUserActiveExtensionsResponseSchema,
})

export const putUsersExtensionsHandler = defineHandler({
  json: UpdateUserExtensionsBodySchema,
  response: UpdateUserExtensionsResponseSchema,
})

export const getAuthorizationUsersHandler = defineHandler({
  query: v.object({
    user_id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: GetAuthorizationByUserResponseSchema,
})

export const postWhispersHandler = defineHandler({
  query: v.object({ from_user_id: v.string(), to_user_id: v.string() }),
  json: SendWhisperBodySchema,
})
