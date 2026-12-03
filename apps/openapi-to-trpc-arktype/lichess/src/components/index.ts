import { type } from 'arktype'

export const FlairSchema = type('string').describe(
  'See [available flair list and images](https://github.com/lichess-org/lila/tree/master/public/flair)',
)

export type FlairSchema = typeof FlairSchema.infer

export const TitleSchema = type(
  "'GM' | 'WGM' | 'IM' | 'WIM' | 'FM' | 'WFM' | 'NM' | 'CM' | 'WCM' | 'WNM' | 'LM' | 'BOT'",
).describe('only appears if the user is a titled player or a bot user')

export type TitleSchema = typeof TitleSchema.infer

export const PatronSchema = type('boolean').describe(
  'Use patronColor value instead to determine if player is a patron.\n',
)

export type PatronSchema = typeof PatronSchema.infer

export const PatronColorSchema = type('number.integer >= 1 & number.integer <= 10').describe(
  'Players can choose a color for their Patron wings.\nSee [here for the color mappings](https://github.com/lichess-org/lila/blob/master/ui/lib/css/abstract/_patron-colors.scss).\n\nThe presence of this field indicates the player is an active Patron.\n',
)

export type PatronColorSchema = typeof PatronColorSchema.infer

export const TopUserSchema = type({
  id: 'string',
  username: 'string',
  'perfs?': type({ '[string]': type({ rating: 'number.integer', progress: 'number.integer' }) }),
  'title?': TitleSchema,
  'patron?': PatronSchema,
  'patronColor?': PatronColorSchema,
  'online?': 'boolean',
})

export type TopUserSchema = typeof TopUserSchema.infer

export const PerfTop10Schema = type(type(TopUserSchema).array()).and(type('unknown[] == 10'))

export type PerfTop10Schema = typeof PerfTop10Schema.infer

export const Top10sSchema = type({
  bullet: PerfTop10Schema,
  blitz: PerfTop10Schema,
  rapid: PerfTop10Schema,
  classical: PerfTop10Schema,
  ultraBullet: PerfTop10Schema,
  crazyhouse: PerfTop10Schema,
  chess960: PerfTop10Schema,
  kingOfTheHill: PerfTop10Schema,
  threeCheck: PerfTop10Schema,
  antichess: PerfTop10Schema,
  atomic: PerfTop10Schema,
  horde: PerfTop10Schema,
  racingKings: PerfTop10Schema,
})

export type Top10sSchema = typeof Top10sSchema.infer

export const LeaderboardSchema = type({ users: type(TopUserSchema).array() })

export type LeaderboardSchema = typeof LeaderboardSchema.infer

export const PerfSchema = type({
  games: 'number.integer',
  rating: 'number.integer',
  rd: type('number.integer').describe('rating deviation'),
  prog: 'number.integer',
  'prov?': type('boolean').describe(
    "only appears if a user's perf rating are [provisional](https://lichess.org/faq#provisional)",
  ),
  'rank?': type('number.integer').describe(
    'global lichess ranking, only appears for recently active players',
  ),
})

export type PerfSchema = typeof PerfSchema.infer

export const PuzzleModePerfSchema = type({ runs: 'number.integer', score: 'number.integer' })

export type PuzzleModePerfSchema = typeof PuzzleModePerfSchema.infer

export const PerfsSchema = type({
  'chess960?': PerfSchema,
  'atomic?': PerfSchema,
  'racingKings?': PerfSchema,
  'ultraBullet?': PerfSchema,
  'blitz?': PerfSchema,
  'kingOfTheHill?': PerfSchema,
  'threeCheck?': PerfSchema,
  'antichess?': PerfSchema,
  'crazyhouse?': PerfSchema,
  'bullet?': PerfSchema,
  'correspondence?': PerfSchema,
  'horde?': PerfSchema,
  'puzzle?': PerfSchema,
  'classical?': PerfSchema,
  'rapid?': PerfSchema,
  'storm?': PuzzleModePerfSchema,
  'racer?': PuzzleModePerfSchema,
  'streak?': PuzzleModePerfSchema,
})

export type PerfsSchema = typeof PerfsSchema.infer

export const ProfileSchema = type({
  'flag?': 'string',
  'location?': 'string',
  'bio?': 'string',
  'realName?': 'string',
  'fideRating?': type('number.integer').describe('only appears if a user has set them'),
  'uscfRating?': type('number.integer').describe('only appears if a user has set them'),
  'ecfRating?': type('number.integer').describe('only appears if a user has set them'),
  'cfcRating?': type('number.integer').describe('only appears if a user has set them'),
  'rcfRating?': type('number.integer').describe('only appears if a user has set them'),
  'dsbRating?': type('number.integer').describe('only appears if a user has set them'),
  'links?': 'string',
})

export type ProfileSchema = typeof ProfileSchema.infer

export const PlayTimeSchema = type({
  total: 'number.integer',
  tv: 'number.integer',
  'human?': 'number.integer',
})

export type PlayTimeSchema = typeof PlayTimeSchema.infer

export const UserSchema = type({
  id: 'string',
  username: 'string',
  'perfs?': PerfsSchema,
  'title?': TitleSchema,
  'flair?': FlairSchema,
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'disabled?': type('boolean').describe("only appears if a user's account is closed"),
  'tosViolation?': type('boolean').describe(
    "only appears if a user's account is marked for the violation of [Lichess TOS](https://lichess.org/terms-of-service)",
  ),
  'profile?': ProfileSchema,
  'seenAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'playTime?': PlayTimeSchema,
  'patron?': PatronSchema,
  'patronColor?': PatronColorSchema,
  'verified?': 'boolean',
})

export type UserSchema = typeof UserSchema.infer

export const CountSchema = type({
  all: 'number.integer',
  rated: 'number.integer',
  'ai?': 'number.integer',
  draw: 'number.integer',
  'drawH?': 'number.integer',
  loss: 'number.integer',
  'lossH?': 'number.integer',
  win: 'number.integer',
  'winH?': 'number.integer',
  bookmark: 'number.integer',
  playing: 'number.integer',
  import: 'number.integer',
  me: 'number.integer',
})

export type CountSchema = typeof CountSchema.infer

export const UserStreamerSchema = type({
  'twitch?': type({ 'channel?': 'string.url' }),
  'youtube?': type({ 'channel?': 'string.url' }),
})

export type UserStreamerSchema = typeof UserStreamerSchema.infer

export const UserExtendedSchema = type(UserSchema).and(
  type({
    url: 'string.url',
    'playing?': 'string.url',
    'count?': CountSchema,
    'streaming?': 'boolean',
    'streamer?': UserStreamerSchema,
    'followable?': type('boolean').describe(
      'only appears if the request is [authenticated with OAuth2](#description/authentication)',
    ),
    'following?': type('boolean').describe(
      'only appears if the request is [authenticated with OAuth2](#description/authentication)',
    ),
    'blocking?': type('boolean').describe(
      'only appears if the request is [authenticated with OAuth2](#description/authentication)',
    ),
    'fideId?': 'number',
  }),
)

export type UserExtendedSchema = typeof UserExtendedSchema.infer

export const PerfTypeSchema = type(
  "'ultraBullet' | 'bullet' | 'blitz' | 'rapid' | 'classical' | 'correspondence' | 'chess960' | 'crazyhouse' | 'antichess' | 'atomic' | 'horde' | 'kingOfTheHill' | 'racingKings' | 'threeCheck'",
)

export type PerfTypeSchema = typeof PerfTypeSchema.infer

export const RatingHistoryEntrySchema = type({
  'name?': type("'puzzle'").or(PerfTypeSchema),
  'points?': type(
    type('number.integer[]').and(type('unknown[] == 4')).describe('[year, month, day, rating]'),
  ).array(),
})

export type RatingHistoryEntrySchema = typeof RatingHistoryEntrySchema.infer

export const RatingHistorySchema = type(RatingHistoryEntrySchema).array()

export type RatingHistorySchema = typeof RatingHistorySchema.infer

export const LightUserSchema = type({
  id: 'string',
  name: 'string',
  'flair?': FlairSchema,
  'title?': TitleSchema,
  'patron?': PatronSchema,
  'patronColor?': PatronColorSchema,
})

export type LightUserSchema = typeof LightUserSchema.infer

export const PerfStatSchema = type({
  user: type({ name: 'string' }),
  perf: type({
    'glicko?': type({ 'rating?': 'number', 'deviation?': 'number', 'provisional?': 'boolean' }),
    'nb?': 'number.integer',
    'progress?': 'number.integer',
  }),
  rank: 'number.integer | null',
  percentile: 'number',
  stat: type({
    'highest?': type({
      int: 'number.integer',
      at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      gameId: 'string',
    }),
    'lowest?': type({
      int: 'number.integer',
      at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      gameId: 'string',
    }),
    bestWins: type({
      results: type(
        type({
          opRating: 'number.integer',
          opId: LightUserSchema,
          at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          gameId: 'string',
        }),
      ).array(),
    }),
    worstLosses: type({
      results: type(
        type({
          opRating: 'number.integer',
          opId: LightUserSchema,
          at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          gameId: 'string',
        }),
      ).array(),
    }),
    count: type({
      all: 'number.integer',
      rated: 'number.integer',
      win: 'number.integer',
      loss: 'number.integer',
      draw: 'number.integer',
      tour: 'number.integer',
      berserk: 'number.integer',
      opAvg: 'number',
      seconds: 'number.integer',
      disconnects: 'number.integer',
    }),
    resultStreak: type({
      win: type({
        cur: type({
          v: 'number.integer',
          'from?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
          'to?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
        }),
        max: type({
          v: 'number.integer',
          'from?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
          'to?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
        }),
      }),
      loss: type({
        cur: type({
          v: 'number.integer',
          'from?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
          'to?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
        }),
        max: type({
          v: 'number.integer',
          'from?': type({ at: 'string', gameId: 'string' }),
          'to?': type({ at: 'string', gameId: 'string' }),
        }),
      }),
    }),
    playStreak: type({
      nb: type({
        cur: type({
          v: 'number.integer',
          'from?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
          'to?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
        }),
        max: type({
          v: 'number.integer',
          'from?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
          'to?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
        }),
      }),
      time: type({
        cur: type({
          v: 'number.integer',
          'from?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
          'to?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
        }),
        max: type({
          v: 'number.integer',
          'from?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
          'to?': type({
            at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            gameId: 'string',
          }),
        }),
      }),
      'lastDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  }),
})

export type PerfStatSchema = typeof PerfStatSchema.infer

export const UserActivityScoreSchema = type({
  win: 'number.integer',
  loss: 'number.integer',
  draw: 'number.integer',
  rp: type({ before: 'number.integer', after: 'number.integer' }),
})

export type UserActivityScoreSchema = typeof UserActivityScoreSchema.infer

export const GameColorSchema = type("'white' | 'black'")

export type GameColorSchema = typeof GameColorSchema.infer

export const VariantKeySchema = type(
  "'standard' | 'chess960' | 'crazyhouse' | 'antichess' | 'atomic' | 'horde' | 'kingOfTheHill' | 'racingKings' | 'threeCheck' | 'fromPosition'",
)

export type VariantKeySchema = typeof VariantKeySchema.infer

export const UserActivityCorrespondenceGameSchema = type({
  id: 'string',
  color: GameColorSchema,
  url: 'string.url',
  'variant?': VariantKeySchema,
  'speed?': "'correspondence'",
  'perf?': "'correspondence'",
  'rated?': 'boolean',
  opponent: type(type({ aiLevel: 'number.integer' })).or(
    type({ user: 'string', rating: 'number.integer' }),
  ),
})

export type UserActivityCorrespondenceGameSchema = typeof UserActivityCorrespondenceGameSchema.infer

export const UserActivityFollowListSchema = type({ ids: 'string[]', 'nb?': 'number.integer' })

export type UserActivityFollowListSchema = typeof UserActivityFollowListSchema.infer

export const UserActivitySchema = type({
  interval: type({ start: 'number.integer', end: 'number.integer' }),
  'games?': type({
    'chess960?': UserActivityScoreSchema,
    'atomic?': UserActivityScoreSchema,
    'racingKings?': UserActivityScoreSchema,
    'ultraBullet?': UserActivityScoreSchema,
    'blitz?': UserActivityScoreSchema,
    'kingOfTheHill?': UserActivityScoreSchema,
    'bullet?': UserActivityScoreSchema,
    'correspondence?': UserActivityScoreSchema,
    'horde?': UserActivityScoreSchema,
    'puzzle?': UserActivityScoreSchema,
    'classical?': UserActivityScoreSchema,
    'rapid?': UserActivityScoreSchema,
  }),
  'puzzles?': type({ 'score?': UserActivityScoreSchema }),
  'storm?': PuzzleModePerfSchema,
  'racer?': PuzzleModePerfSchema,
  'streak?': PuzzleModePerfSchema,
  'tournaments?': type({
    'nb?': 'number.integer',
    'best?': type(
      type({
        tournament: type({ id: 'string', name: 'string' }),
        nbGames: 'number.integer',
        score: 'number.integer',
        rank: 'number.integer',
        rankPercent: 'number.integer',
      }),
    ).array(),
  }),
  'practice?': type(type({ url: 'string', name: 'string', nbPositions: 'number.integer' })).array(),
  'simuls?': 'string[]',
  'correspondenceMoves?': type({
    nb: 'number.integer',
    games: type(UserActivityCorrespondenceGameSchema).array(),
  }),
  'correspondenceEnds?': type({
    correspondence: type({
      score: UserActivityScoreSchema,
      games: type(UserActivityCorrespondenceGameSchema).array(),
    }),
  }),
  'follows?': type({ 'in?': UserActivityFollowListSchema, 'out?': UserActivityFollowListSchema }),
  'studies?': type(type({ id: 'string', name: 'string' })).array(),
  'teams?': type(type({ url: 'string.url', name: 'string', 'flair?': FlairSchema })).array(),
  'posts?': type(
    type({
      topicUrl: 'string',
      topicName: 'string',
      posts: type(type({ url: 'string', text: 'string' })).array(),
    }),
  ).array(),
  'patron?': type({ months: 'number.integer' }),
  'stream?': 'boolean',
})

export type UserActivitySchema = typeof UserActivitySchema.infer

export const PuzzleAndGameSchema = type({
  game: type({
    clock: 'string',
    id: 'string',
    perf: type({ key: PerfTypeSchema, name: 'string' }),
    pgn: 'string',
    players: type(
      type(
        type({
          color: GameColorSchema,
          'flair?': FlairSchema,
          id: 'string',
          name: 'string',
          'patron?': PatronSchema,
          'patronColor?': PatronColorSchema,
          rating: 'number.integer',
          'title?': TitleSchema,
        }),
      ).array(),
    ).and(type('unknown[] == 2')),
    rated: 'boolean',
    '+': 'reject',
  }),
  puzzle: type({
    id: 'string',
    initialPly: 'number.integer',
    plays: 'number.integer',
    rating: 'number.integer',
    'fen?': 'string',
    'lastMove?': type('string').describe('In UCI format, e.g. "e2e4"'),
    solution: 'string[]',
    themes: 'string[]',
    '+': 'reject',
  }),
})

export type PuzzleAndGameSchema = typeof PuzzleAndGameSchema.infer

export const PuzzleGlickoSchema = type({
  'rating?': 'number',
  'deviation?': 'number',
  'provisional?': 'boolean',
})

export type PuzzleGlickoSchema = typeof PuzzleGlickoSchema.infer

export const PuzzleBatchSelectSchema = type({
  'puzzles?': type(PuzzleAndGameSchema).array(),
  'glicko?': PuzzleGlickoSchema,
})

export type PuzzleBatchSelectSchema = typeof PuzzleBatchSelectSchema.infer

export const PuzzleBatchSolveRequestSchema = type({
  'solutions?': type(type({ 'id?': 'string', 'win?': 'boolean', 'rated?': 'boolean' })).array(),
})

export type PuzzleBatchSolveRequestSchema = typeof PuzzleBatchSolveRequestSchema.infer

export const PuzzleBatchSolveResponseSchema = type({
  'puzzles?': type(PuzzleAndGameSchema).array(),
  'glicko?': PuzzleGlickoSchema,
  'rounds?': type(
    type({ 'id?': 'string', 'win?': 'boolean', 'ratingDiff?': 'number.integer' }),
  ).array(),
})

export type PuzzleBatchSolveResponseSchema = typeof PuzzleBatchSolveResponseSchema.infer

export const PuzzleActivitySchema = type({
  date: 'number.integer',
  puzzle: type({
    fen: 'string',
    id: 'string',
    lastMove: 'string',
    plays: 'number.integer',
    rating: 'number.integer',
    solution: 'string[]',
    themes: 'string[]',
  }),
  win: 'boolean',
})

export type PuzzleActivitySchema = typeof PuzzleActivitySchema.infer

export const PuzzleReplaySchema = type({
  replay: type({
    days: 'number.integer',
    theme: 'string',
    nb: 'number.integer',
    remaining: 'string[]',
  }),
  angle: type({ key: 'string', name: 'string', desc: 'string' }),
})

export type PuzzleReplaySchema = typeof PuzzleReplaySchema.infer

export const PuzzlePerformanceSchema = type({
  firstWins: 'number.integer',
  nb: 'number.integer',
  performance: 'number.integer',
  puzzleRatingAvg: 'number.integer',
  replayWins: 'number.integer',
})

export type PuzzlePerformanceSchema = typeof PuzzlePerformanceSchema.infer

export const PuzzleDashboardSchema = type({
  days: 'number.integer',
  global: PuzzlePerformanceSchema,
  themes: type({ '[string]': type({ results: PuzzlePerformanceSchema, theme: 'string' }) }),
})

export type PuzzleDashboardSchema = typeof PuzzleDashboardSchema.infer

export const PuzzleStormDashboardSchema = type({
  days: type(
    type({
      _id: 'string',
      combo: 'number.integer',
      errors: 'number.integer',
      highest: 'number.integer',
      moves: 'number.integer',
      runs: 'number.integer',
      score: 'number.integer',
      time: 'number.integer',
    }),
  ).array(),
  high: type({
    allTime: 'number.integer',
    day: 'number.integer',
    month: 'number.integer',
    week: 'number.integer',
  }),
})

export type PuzzleStormDashboardSchema = typeof PuzzleStormDashboardSchema.infer

export const PuzzleRacerSchema = type({ id: 'string', url: 'string.url' })

export type PuzzleRacerSchema = typeof PuzzleRacerSchema.infer

export const PuzzleRaceResultsSchema = type({
  id: type('string').describe('Unique identifier of the puzzle race'),
  owner: type('string').describe('Owner of the puzzle race'),
  players: type(
    type({
      name: type('string').describe('Player username'),
      score: type('number.integer').describe("Player's current score in the race"),
      'id?': type('string').describe('User ID. Missing if player is anonymous.'),
      'flair?': type('string').describe("User's flair icon"),
      'patron?': PatronSchema,
      'patronColor?': PatronColorSchema,
    }),
  )
    .array()
    .describe('List of players participating in the race'),
  puzzles: type(
    type({
      id: type('string').describe('Puzzle ID'),
      fen: type('string').describe('X-FEN position of the puzzle'),
      line: type('string').describe('Solution moves sequence'),
      rating: type('number.integer').describe('Puzzle Glicko2 rating'),
    }),
  )
    .array()
    .describe('List of puzzles in the race'),
  finishesAt: type('number.integer').describe('Timestamp in milliseconds when the race finishes'),
  startsAt: type('number.integer').describe('Timestamp in milliseconds when the race started'),
})

export type PuzzleRaceResultsSchema = typeof PuzzleRaceResultsSchema.infer

export const NotFoundSchema = type({ error: 'string' })

export type NotFoundSchema = typeof NotFoundSchema.infer

export const UserPreferencesSchema = type({
  'bgImg?': 'string.url',
  'is3d?': 'boolean',
  'theme?': type.enumerated(
    'blue',
    'blue2',
    'blue3',
    'blue-marble',
    'canvas',
    'wood',
    'wood2',
    'wood3',
    'wood4',
    'maple',
    'maple2',
    'brown',
    'leather',
    'green',
    'marble',
    'green-plastic',
    'grey',
    'metal',
    'olive',
    'newspaper',
    'purple',
    'purple-diag',
    'pink',
    'ic',
  ),
  'pieceSet?': type.enumerated(
    'cburnett',
    'merida',
    'alpha',
    'pirouetti',
    'chessnut',
    'chess7',
    'reillycraig',
    'companion',
    'riohacha',
    'kosal',
    'leipzig',
    'fantasy',
    'spatial',
    'california',
    'pixel',
    'maestro',
    'fresca',
    'cardinal',
    'gioco',
    'tatiana',
    'staunty',
    'governor',
    'dubrovny',
    'icpieces',
    'shapes',
    'letter',
  ),
  'theme3d?':
    "'Black-White-Aluminium' | 'Brushed-Aluminium' | 'China-Blue' | 'China-Green' | 'China-Grey' | 'China-Scarlet' | 'Classic-Blue' | 'Gold-Silver' | 'Light-Wood' | 'Power-Coated' | 'Rosewood' | 'Marble' | 'Wax' | 'Jade' | 'Woodi'",
  'pieceSet3d?':
    "'Basic' | 'Wood' | 'Metal' | 'RedVBlue' | 'ModernJade' | 'ModernWood' | 'Glass' | 'Trimmed' | 'Experimental' | 'Staunton' | 'CubesAndPi'",
  'soundSet?':
    "'silent' | 'standard' | 'piano' | 'nes' | 'sfx' | 'futuristic' | 'robot' | 'music' | 'speech'",
  'blindfold?': 'number.integer',
  'autoQueen?': type('number.integer').describe('1 = Never, 2 = When premoving, 3 = Always'),
  'autoThreefold?': type('number.integer').describe(
    '0 = Never, 2 = When time remaining < 30 seconds,  3 = Always',
  ),
  'takeback?': type('number.integer').describe('1 = Never, 2 = In casual games only, 3 = Always'),
  'moretime?': type('number.integer').describe('1 = Never, 2 = In casual games only, 3 = Always'),
  'clockTenths?': type('number.integer').describe(
    '0 = Never, 1 = When remaining time less than 10 seconds, 2 = Always',
  ),
  'clockBar?': 'boolean',
  'clockSound?': 'boolean',
  'premove?': 'boolean',
  'animation?': type('number.integer').describe('0 = None, 1 = Fast, 2 = Normal, 3 = Slow'),
  'pieceNotation?': type('number.integer').describe('0 = Chess piece symbol, 1 = KQRBN Letter'),
  'captured?': 'boolean',
  'follow?': 'boolean',
  'highlight?': 'boolean',
  'destination?': 'boolean',
  'coords?': type('number.integer').describe(
    '0 = No, 1 = Inside the board, 2 = Outside the board, 3 = All squares',
  ),
  'replay?': 'number.integer',
  'challenge?': 'number.integer',
  'message?': 'number.integer',
  'submitMove?': 'number.integer',
  'confirmResign?': type('number.integer').describe(
    '1 = Confirm resignation and draw offers, 0 = Do not confirm',
  ),
  'insightShare?': 'number.integer',
  'keyboardMove?': type('number.integer').describe('1 = input moves with the keyboard'),
  'voiceMove?': 'boolean',
  'zen?': type('number.integer').describe('0 = No, 1 = yes, 2 = in-game only'),
  'ratings?': type('number.integer').describe(
    '0 = Hide ratings, 1 = Show ratings, 2 = Show ratings except in-game',
  ),
  'moveEvent?': 'number.integer',
  'rookCastle?': type('number.integer').describe(
    '0 = Move king two squares, 1 = Move king onto rook',
  ),
  'flairs?': type('boolean').describe('Show player flairs'),
  'sayGG?': type('0 | 1 | 2').describe('0 = No, 1 = When losing, 2 = When losing or drawing'),
})

export type UserPreferencesSchema = typeof UserPreferencesSchema.infer

export const OkSchema = type({ ok: 'boolean' })

export type OkSchema = typeof OkSchema.infer

export const GamePgnSchema = type('string')

export type GamePgnSchema = typeof GamePgnSchema.infer

export const SpeedSchema = type(
  "'ultraBullet' | 'bullet' | 'blitz' | 'rapid' | 'classical' | 'correspondence'",
)

export type SpeedSchema = typeof SpeedSchema.infer

export const GameStatusNameSchema = type(
  "'created' | 'started' | 'aborted' | 'mate' | 'resign' | 'stalemate' | 'timeout' | 'draw' | 'outoftime' | 'cheat' | 'noStart' | 'unknownFinish' | 'insufficientMaterialClaim' | 'variantEnd'",
)

export type GameStatusNameSchema = typeof GameStatusNameSchema.infer

export const GamePlayerUserSchema = type({
  user: LightUserSchema,
  rating: 'number.integer',
  'ratingDiff?': 'number.integer',
  'name?': 'string',
  'provisional?': 'boolean',
  'analysis?': type({
    inaccuracy: 'number.integer',
    mistake: 'number.integer',
    blunder: 'number.integer',
    acpl: 'number.integer',
    'accuracy?': 'number.integer',
    'phases?': type({
      'opening?': 'number.integer',
      'middlegame?': 'number.integer',
      'endgame?': 'number.integer',
    }),
  }),
  'team?': 'string',
  'berserk?': type('boolean').describe(
    'Whether the player berserked. Only present in Arena tournament games.',
  ),
})

export type GamePlayerUserSchema = typeof GamePlayerUserSchema.infer

export const GamePlayerAiSchema = type({
  aiLevel: 'number.integer',
  'analysis?': type({
    inaccuracy: 'number.integer',
    mistake: 'number.integer',
    blunder: 'number.integer',
    acpl: 'number.integer',
    'accuracy?': 'number.integer',
  }),
}).describe(
  'One side of a game played by the Stockfish AI. AI sides carry the\nstrength level instead of `user` and `rating`.\n',
)

export type GamePlayerAiSchema = typeof GamePlayerAiSchema.infer

export const GamePlayersSchema = type({
  white: type(GamePlayerUserSchema).or(GamePlayerAiSchema),
  black: type(GamePlayerUserSchema).or(GamePlayerAiSchema),
})

export type GamePlayersSchema = typeof GamePlayersSchema.infer

export const GameOpeningSchema = type({ eco: 'string', name: 'string', ply: 'number.integer' })

export type GameOpeningSchema = typeof GameOpeningSchema.infer

export const GameMoveAnalysisSchema = type({
  'eval?': type('number.integer').describe('Evaluation in centipawns'),
  'mate?': type('number.integer').describe('Number of moves until forced mate'),
  'best?': type('string').describe(
    'Best move in UCI notation (only if played move was inaccurate)',
  ),
  'variation?': type('string').describe(
    'Best variation in SAN notation (only if played move was inaccurate)',
  ),
  'judgment?': type({
    'name?': "'Inaccuracy' | 'Mistake' | 'Blunder'",
    'comment?': 'string',
  }).describe('Judgment annotation (only if played move was inaccurate)'),
})

export type GameMoveAnalysisSchema = typeof GameMoveAnalysisSchema.infer

export const GameJsonSchema = type({
  id: 'string',
  rated: 'boolean',
  variant: VariantKeySchema,
  speed: SpeedSchema,
  perf: 'string',
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  lastMoveAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: GameStatusNameSchema,
  'source?': 'string',
  players: GamePlayersSchema,
  'initialFen?': 'string',
  'winner?': GameColorSchema,
  'opening?': GameOpeningSchema,
  'moves?': 'string',
  'pgn?': 'string',
  'daysPerTurn?': 'number.integer',
  'analysis?': type(GameMoveAnalysisSchema).array(),
  'arenaTour?': type({ 'id?': 'string', 'name?': 'string' }).describe(
    'The arena tournament the game is from',
  ),
  'swissTour?': type({ 'id?': 'string' }).describe('The swiss tournament the game is from'),
  'clock?': type({
    initial: 'number.integer',
    increment: 'number.integer',
    totalTime: 'number.integer',
  }),
  'clocks?': 'number.integer[]',
  'division?': type({
    'middle?': type('number.integer').describe('Ply at which the middlegame begins'),
    'end?': type('number.integer').describe('Ply at which the endgame begins'),
  }),
})

export type GameJsonSchema = typeof GameJsonSchema.infer

export const SpectatorGameChatSchema = type({
  lines: type(type({ text: 'string', user: 'string' })).array(),
})

export type SpectatorGameChatSchema = typeof SpectatorGameChatSchema.infer

export const GameStatusIdSchema = type.enumerated(
  10,
  20,
  25,
  30,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38,
  39,
  60,
)

export type GameStatusIdSchema = typeof GameStatusIdSchema.infer

export const GameStreamGameSchema = type({
  id: 'string',
  'rated?': 'boolean',
  'variant?': VariantKeySchema,
  'speed?': SpeedSchema,
  'perf?': PerfTypeSchema,
  'createdAt?': 'number.integer',
  'status?': GameStatusIdSchema,
  'statusName?': GameStatusNameSchema,
  'clock?': type({
    'initial?': 'number.integer',
    'increment?': 'number.integer',
    'totalTime?': 'number.integer',
  }),
  'players?': type({
    'white?': type({ 'userId?': 'string', 'rating?': 'number.integer', 'provisional?': 'boolean' }),
    'black?': type({ 'userId?': 'string', 'rating?': 'number.integer', 'provisional?': 'boolean' }),
  }),
  'winner?': GameColorSchema,
})

export type GameStreamGameSchema = typeof GameStreamGameSchema.infer

export const GameStreamSchema = type(GameStreamGameSchema).array()

export type GameStreamSchema = typeof GameStreamSchema.infer

export const GameSourceSchema = type(
  "'lobby' | 'friend' | 'ai' | 'api' | 'tournament' | 'position' | 'import' | 'importlive' | 'simul' | 'relay' | 'pool' | 'arena' | 'swiss'",
)

export type GameSourceSchema = typeof GameSourceSchema.infer

export const GameStatusSchema = type({ id: GameStatusIdSchema, name: GameStatusNameSchema })

export type GameStatusSchema = typeof GameStatusSchema.infer

export const VariantSchema = type({ key: VariantKeySchema, name: 'string', 'short?': 'string' })

export type VariantSchema = typeof VariantSchema.infer

export const MoveStreamEntrySchema = type(
  type({
    id: 'string',
    'variant?': VariantSchema,
    'speed?': SpeedSchema,
    'perf?': PerfTypeSchema,
    'rated?': 'boolean',
    'initialFen?': 'string',
    'fen?': 'string',
    'player?': GameColorSchema,
    'turns?': 'number.integer',
    'startedAtTurn?': 'number.integer',
    'source?': GameSourceSchema,
    'status?': GameStatusSchema,
    'createdAt?': 'number.integer',
    'lastMove?': 'string',
    'players?': GamePlayersSchema,
  }),
).or(type({ fen: 'string', 'lm?': 'string', wc: 'number.integer', bc: 'number.integer' }))

export type MoveStreamEntrySchema = typeof MoveStreamEntrySchema.infer

export const MoveStreamSchema = type(MoveStreamEntrySchema).array()

export type MoveStreamSchema = typeof MoveStreamSchema.infer

export const TvGameSchema = type({
  user: LightUserSchema,
  rating: 'number.integer',
  gameId: 'string',
  color: GameColorSchema,
})

export type TvGameSchema = typeof TvGameSchema.infer

export const TvFeedFeaturedSchema = type({
  t: type("'featured'").describe(
    'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
  ),
  d: type({
    id: type('string').describe('The game ID'),
    orientation: GameColorSchema,
    players: type(
      type(
        type({
          color: GameColorSchema,
          user: LightUserSchema,
          rating: 'number.integer',
          seconds: type('number.integer').describe("The player's remaining time in seconds"),
        }),
      ).array(),
    ).and(type('unknown[] == 2')),
    fen: type('string').describe('The X-FEN of the current position'),
  }).describe('The data of the message'),
})

export type TvFeedFeaturedSchema = typeof TvFeedFeaturedSchema.infer

export const TvFeedFenSchema = type({
  t: type("'fen'").describe(
    'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
  ),
  d: type({
    fen: type('string').describe('The X-FEN of the current position'),
    lm: type('string').describe(
      'The last move in UCI format (King to rook for Chess960-compatible\ncastling notation)\n',
    ),
    wc: type('number.integer').describe("White's clock in seconds"),
    bc: type('number.integer').describe("Black's clock in seconds"),
  }).describe('The data of the message'),
})

export type TvFeedFenSchema = typeof TvFeedFenSchema.infer

export const TvFeedSchema = type(TvFeedFeaturedSchema).or(TvFeedFenSchema)

export type TvFeedSchema = typeof TvFeedSchema.infer

export const ClockSchema = type({ limit: 'number.integer', increment: 'number.integer' })

export type ClockSchema = typeof ClockSchema.infer

export const ArenaStatusSchema = type('10 | 20 | 30').describe(
  '10: created, 20: started, 30: finished\n',
)

export type ArenaStatusSchema = typeof ArenaStatusSchema.infer

export const ArenaPerfSchema = type({
  key: PerfTypeSchema,
  name: 'string',
  position: 'number.integer',
  'icon?': 'string',
})

export type ArenaPerfSchema = typeof ArenaPerfSchema.infer

export const ArenaRatingObjSchema = type({ 'perf?': PerfTypeSchema, rating: 'number.integer' })

export type ArenaRatingObjSchema = typeof ArenaRatingObjSchema.infer

export const ArenaPositionSchema = type(
  type({ eco: 'string', name: 'string', fen: 'string', url: 'string.url', '+': 'reject' }),
).or(type({ name: "'Custom position'", fen: 'string', '+': 'reject' }))

export type ArenaPositionSchema = typeof ArenaPositionSchema.infer

export const ArenaTournamentSchema = type({
  id: 'string',
  createdBy: 'string',
  system: "'arena'",
  minutes: 'number.integer',
  clock: ClockSchema,
  rated: 'boolean',
  fullName: 'string',
  nbPlayers: 'number.integer',
  variant: VariantSchema,
  startsAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  finishesAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: ArenaStatusSchema,
  perf: ArenaPerfSchema,
  'secondsToStart?': 'number.integer',
  'hasMaxRating?': 'boolean',
  'maxRating?': ArenaRatingObjSchema,
  'minRating?': ArenaRatingObjSchema,
  'minRatedGames?': type({ 'nb?': 'number.integer' }),
  'botsAllowed?': 'boolean',
  'minAccountAgeInDays?': 'number.integer',
  'onlyTitled?': 'boolean',
  'teamMember?': 'string',
  'private?': 'boolean',
  'position?': ArenaPositionSchema,
  'schedule?': type({ 'freq?': 'string', 'speed?': 'string' }),
  'teamBattle?': type({ 'teams?': 'string[]', 'nbLeaders?': 'number.integer' }),
  'winner?': LightUserSchema,
})

export type ArenaTournamentSchema = typeof ArenaTournamentSchema.infer

export const ArenaTournamentsSchema = type({
  created: type(ArenaTournamentSchema).array(),
  started: type(ArenaTournamentSchema).array(),
  finished: type(ArenaTournamentSchema).array(),
})

export type ArenaTournamentsSchema = typeof ArenaTournamentsSchema.infer

export const FromPositionFENSchema = type('string').describe(
  'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
)

export type FromPositionFENSchema = typeof FromPositionFENSchema.infer

export const VerdictSchema = type({ condition: 'string', verdict: 'string' })

export type VerdictSchema = typeof VerdictSchema.infer

export const VerdictsSchema = type({ accepted: 'boolean', list: type(VerdictSchema).array() })

export type VerdictsSchema = typeof VerdictsSchema.infer

export const ArenaSheetSchema = type({ scores: 'string', 'fire?': 'boolean' })

export type ArenaSheetSchema = typeof ArenaSheetSchema.infer

export const ArenaTournamentFullSchema = type({
  id: 'string',
  fullName: 'string',
  'rated?': 'boolean',
  'spotlight?': type({ 'headline?': 'string' }),
  'berserkable?': 'boolean',
  'onlyTitled?': 'boolean',
  clock: ClockSchema,
  'minutes?': 'number.integer',
  'createdBy?': 'string',
  'system?': 'string',
  'secondsToStart?': 'number.integer',
  'secondsToFinish?': 'number.integer',
  'isFinished?': 'boolean',
  'isRecentlyFinished?': 'boolean',
  'pairingsClosed?': 'boolean',
  'startsAt?': 'string',
  nbPlayers: 'number.integer',
  'verdicts?': VerdictsSchema,
  'quote?': type({ 'text?': 'string', 'author?': 'string' }).describe(
    'The quote displayed on the tournament page',
  ),
  'greatPlayer?': type({ 'name?': 'string', 'url?': 'string.url' }),
  'allowList?': type('string[]').describe('List of usernames allowed to join the tournament'),
  'hasMaxRating?': 'boolean',
  'maxRating?': ArenaRatingObjSchema,
  'minRating?': ArenaRatingObjSchema,
  'minRatedGames?': type({ 'nb?': 'number.integer' }),
  'botsAllowed?': 'boolean',
  'minAccountAgeInDays?': 'number.integer',
  'perf?': type({ icon: 'string', key: 'string', name: 'string' }),
  'schedule?': type({ freq: 'string', speed: 'string' }),
  'description?': 'string',
  'variant?': 'string',
  'duels?': type(
    type({
      'id?': 'string',
      'p?': type(
        type(type({ 'n?': 'string', 'r?': 'number.integer', 'k?': 'number.integer' })).array(),
      ).and(type('unknown[] == 2')),
    }),
  ).array(),
  'standing?': type({
    'page?': 'number.integer',
    'players?': type(
      type({
        'name?': 'string',
        'title?': TitleSchema,
        'patron?': PatronSchema,
        'patronColor?': PatronColorSchema,
        'flair?': FlairSchema,
        'rank?': 'number.integer',
        'rating?': 'number.integer',
        'score?': 'number.integer',
        'sheet?': ArenaSheetSchema,
        'realName?': 'string',
      }),
    ).array(),
  }),
  'featured?': type({
    'id?': 'string',
    'fen?': 'string',
    'orientation?': 'string',
    'color?': 'string',
    'lastMove?': 'string',
    'white?': type({
      'name?': 'string',
      'id?': 'string',
      'rank?': 'number.integer',
      'rating?': 'number.integer',
    }),
    'black?': type({
      'name?': 'string',
      'id?': 'string',
      'rank?': 'number.integer',
      'rating?': 'number.integer',
    }),
    'c?': type({
      'white?': type('number.integer').describe("white's clock in seconds"),
      'black?': type('number.integer').describe("black's clock in seconds"),
    }),
  }),
  'podium?': type(
    type({
      'name?': 'string',
      'title?': TitleSchema,
      'patron?': PatronSchema,
      'patronColor?': PatronColorSchema,
      'flair?': FlairSchema,
      'rank?': 'number.integer',
      'rating?': 'number.integer',
      'score?': 'number.integer',
      'nb?': type({
        'game?': 'number.integer',
        'berserk?': 'number.integer',
        'win?': 'number.integer',
      }),
      'performance?': 'number.integer',
    }),
  ).array(),
  'stats?': type({
    games: 'number.integer',
    moves: 'number.integer',
    whiteWins: 'number.integer',
    blackWins: 'number.integer',
    draws: 'number.integer',
    berserks: 'number.integer',
    averageRating: 'number.integer',
  }),
  'myUsername?': 'string',
})

export type ArenaTournamentFullSchema = typeof ArenaTournamentFullSchema.infer

export const ErrorSchema = type({ error: type('string').describe('The cause of the error.') })

export type ErrorSchema = typeof ErrorSchema.infer

export const ArenaTournamentPlayerSchema = type({
  games: 'number.integer',
  score: 'number.integer',
  rank: 'number.integer',
  'performance?': 'number.integer',
})

export type ArenaTournamentPlayerSchema = typeof ArenaTournamentPlayerSchema.infer

export const ArenaTournamentPlayedSchema = type({
  tournament: ArenaTournamentSchema,
  player: ArenaTournamentPlayerSchema,
})

export type ArenaTournamentPlayedSchema = typeof ArenaTournamentPlayedSchema.infer

export const SwissFromPositionFENSchema = type('string').describe(
  'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
)

export type SwissFromPositionFENSchema = typeof SwissFromPositionFENSchema.infer

export const SwissStatusSchema = type("'created' | 'started' | 'finished'").describe(
  'The current state of the swiss tournament',
)

export type SwissStatusSchema = typeof SwissStatusSchema.infer

export const SwissTournamentSchema = type({
  id: 'string',
  createdBy: 'string',
  startsAt: 'string',
  name: 'string',
  clock: type({ limit: 'number', increment: 'number' }),
  variant: 'string',
  round: 'number',
  nbRounds: 'number',
  nbPlayers: 'number',
  nbOngoing: 'number',
  status: SwissStatusSchema,
  'stats?': type({
    games: 'number',
    whiteWins: 'number',
    blackWins: 'number',
    draws: 'number',
    byes: 'number',
    absences: 'number',
    averageRating: 'number',
  }),
  rated: 'boolean',
  verdicts: VerdictsSchema,
  'nextRound?': type({
    'at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'in?': type('number.integer').describe('The number of seconds until the next round starts.'),
  }),
})

export type SwissTournamentSchema = typeof SwissTournamentSchema.infer

export const SwissUnauthorisedEditSchema = type({ 'error?': 'string' })

export type SwissUnauthorisedEditSchema = typeof SwissUnauthorisedEditSchema.infer

export const StudyPgnSchema = type('string')

export type StudyPgnSchema = typeof StudyPgnSchema.infer

export const StudyUserSelectionSchema = type(
  "'nobody' | 'owner' | 'contributor' | 'member' | 'everyone'",
)

export type StudyUserSelectionSchema = typeof StudyUserSelectionSchema.infer

export const StudyImportPgnChaptersSchema = type({
  'chapters?': type(
    type({
      'id?': type('string').describe('The chapter ID'),
      'name?': type('string').describe('The chapter name'),
      'players?': type(
        type(
          type({
            'name?': type('string | null').describe('The player name'),
            'rating?': type('number.integer').describe('The player rating'),
          }),
        ).array(),
      ).and(type('unknown[] == 2')),
      'status?': type('string').describe('The chapter status'),
    }),
  ).array(),
  'error?': type('string | null').describe(
    'An error message, if some of the games could not be imported.',
  ),
})

export type StudyImportPgnChaptersSchema = typeof StudyImportPgnChaptersSchema.infer

export const StudyMetadataSchema = type({
  id: type('string').describe('The study ID'),
  name: type('string').describe('The study name'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The study creation date'),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The study last update date'),
  'topics?': type('string[]').describe('The list of topics for the study'),
})

export type StudyMetadataSchema = typeof StudyMetadataSchema.infer

export const FideTimeControlSchema = type("'standard' | 'rapid' | 'blitz'").describe(
  'FIDE rating category\n',
)

export type FideTimeControlSchema = typeof FideTimeControlSchema.infer

export const BroadcastTourInfoSchema = type({
  'format?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Tournament format.\nExample: `"8-player round-robin" or "5-round Swiss"`\n'),
  'tc?': type('string').describe(
    'Time control.\nExample: `"Classical" or "Rapid" or "Rapid & Blitz"`\n',
  ),
  'fideTC?': FideTimeControlSchema,
  'timeZone?': type('string').describe(
    'Timezone of the tournament. Example: `America/New_York`.\nSee [list of possible timezone identifiers](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) for more.\n',
  ),
  'location?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Tournament location'),
  'players?': type('string')
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('Mentioning up to 4 of the best players participating.\n'),
  'website?': type('string.url').describe('Official website. External website URL'),
  'standings?': type('string.url').describe(
    'Official standings website. External website URL, e.g. chess-results.com, info64.org\n',
  ),
  'regulations?': type('string.url').describe(
    'External URL to the official tournament regulations.\n',
  ),
}).describe('Additional display information about the tournament')

export type BroadcastTourInfoSchema = typeof BroadcastTourInfoSchema.infer

export const BroadcastTourSchema = type({
  id: 'string',
  name: 'string',
  slug: 'string',
  createdAt: 'number.integer',
  'dates?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 2'))
    .describe('Start and end dates of the tournament, as Unix timestamps in milliseconds'),
  'info?': BroadcastTourInfoSchema,
  'tier?': type('number.integer').describe('Used to designate featured tournaments on Lichess'),
  'image?': 'string.url',
  'description?': type('string').describe(
    'Full tournament description in markdown format, or in HTML if the html=1 query parameter is set.',
  ),
  'teamTable?': 'boolean',
  'showTeamScores?': 'boolean',
  url: 'string.url',
  'communityOwner?': LightUserSchema,
})

export type BroadcastTourSchema = typeof BroadcastTourSchema.infer

export const BroadcastCustomPointsSchema = type('number >= 0 & number <= 10')

export type BroadcastCustomPointsSchema = typeof BroadcastCustomPointsSchema.infer

export const BroadcastCustomPointsPerColorSchema = type({
  win: BroadcastCustomPointsSchema,
  draw: BroadcastCustomPointsSchema,
})

export type BroadcastCustomPointsPerColorSchema = typeof BroadcastCustomPointsPerColorSchema.infer

export const BroadcastCustomScoringSchema = type({
  white: BroadcastCustomPointsPerColorSchema,
  black: BroadcastCustomPointsPerColorSchema,
}).describe('Scoring overrides for wins or draws.')

export type BroadcastCustomScoringSchema = typeof BroadcastCustomScoringSchema.infer

export const BroadcastRoundInfoSchema = type({
  id: 'string',
  name: 'string',
  slug: 'string',
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ongoing?': 'boolean',
  'startsAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'startsAfterPrevious?': type('boolean').describe(
    'The start date/time is unknown and the round will start automatically when the previous round completes',
  ),
  'finishedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'finished?': type('boolean').describe('Use finishedAt instead'),
  url: 'string.url',
  'rated?': type('boolean').describe('Whether the round is used for rating calculations'),
  'customScoring?': BroadcastCustomScoringSchema,
})

export type BroadcastRoundInfoSchema = typeof BroadcastRoundInfoSchema.infer

export const BroadcastPhotosSchema = type({
  '[string]': type({
    small: type('string').describe('URL of a small (100x100) thumbnail of the photo'),
    medium: type('string').describe('URL of a medium (500x500) version of the photo'),
    'credit?': type('string').describe('If set, then you should make it appear next to the photo'),
  }),
}).describe('Photos of players, when available. The object keys are FIDE IDs')

export type BroadcastPhotosSchema = typeof BroadcastPhotosSchema.infer

export const BroadcastWithRoundsSchema = type({
  tour: BroadcastTourSchema,
  'group?': 'string',
  rounds: type(BroadcastRoundInfoSchema).array(),
  'defaultRoundId?': 'string',
  'photos?': BroadcastPhotosSchema,
})

export type BroadcastWithRoundsSchema = typeof BroadcastWithRoundsSchema.infer

export const BroadcastWithLastRoundSchema = type({
  'group?': 'string',
  'tour?': BroadcastTourSchema,
  'round?': BroadcastRoundInfoSchema,
})

export type BroadcastWithLastRoundSchema = typeof BroadcastWithLastRoundSchema.infer

export const BroadcastTopSchema = type({
  'active?': type(BroadcastWithLastRoundSchema).array(),
  'upcoming?': type(type(BroadcastWithLastRoundSchema).array()).and(type('unknown[] == 0')),
  'past?': type({
    'currentPage?': 'number.integer',
    'maxPerPage?': 'number.integer',
    'currentPageResults?': type(BroadcastWithLastRoundSchema).array(),
    'previousPage?': 'number.integer | null',
    'nextPage?': 'number.integer | null',
  }),
})

export type BroadcastTopSchema = typeof BroadcastTopSchema.infer

export const BroadcastByUserSchema = type({ tour: BroadcastTourSchema })

export type BroadcastByUserSchema = typeof BroadcastByUserSchema.infer

export const BroadcastTiebreakExtendedCodeSchema = type
  .enumerated(
    'AOB',
    'APPO',
    'APRO',
    'ARO',
    'ARO-C1',
    'ARO-C2',
    'ARO-M1',
    'ARO-M2',
    'BH',
    'BH-C1',
    'BH-C2',
    'BH-M1',
    'BH-M2',
    'BPG',
    'BWG',
    'DE',
    'FB',
    'FB-C1',
    'FB-C2',
    'FB-M1',
    'FB-M2',
    'KS',
    'PS',
    'PS-C1',
    'PS-C2',
    'PS-M1',
    'PS-M2',
    'PTP',
    'SB',
    'SB-C1',
    'SB-C2',
    'SB-M1',
    'SB-M2',
    'TPR',
    'WON',
  )
  .describe('Extended tiebreak code')

export type BroadcastTiebreakExtendedCodeSchema = typeof BroadcastTiebreakExtendedCodeSchema.infer

export const BroadcastFormSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n'),
  'info?': BroadcastTourInfoSchema,
  'markdown?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe('Optional long description of the broadcast. Markdown is supported.\n'),
  'showScores?': type('boolean').describe('Show players scores based on game results\n'),
  'showRatingDiffs?': type('boolean').describe("Show player's rating diffs\n"),
  'teamTable?': type('boolean').describe(
    'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
  ),
  'visibility?': type("'public' | 'unlisted' | 'private'").describe(
    'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
  ),
  'players?': type('string').describe(
    'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
  ),
  'teams?': type('string').describe(
    'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
  ),
  'tier?': type('3 | 4 | 5').describe(
    'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
  ),
  'tiebreaks?': type(type(BroadcastTiebreakExtendedCodeSchema).array()).and(type('unknown[] <= 5')),
  'grouping?': type({
    'info?': type({
      'name?': type('string').describe('Name of the group'),
      'tours?': type('string').describe(
        'A linebreak separated list of tournament IDs to group together.\n',
      ),
    }),
    'scoreGroups?': type(
      type(
        type('string').describe(
          'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
        ),
      ).array(),
    )
      .and(type('unknown[] <= 10'))
      .describe(
        "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
      ),
  }).describe('Group this broadcast along with others\n'),
})

export type BroadcastFormSchema = typeof BroadcastFormSchema.infer

export const BroadcastGroupTourSchema = type({
  id: 'string',
  name: 'string',
  active: 'boolean',
  live: 'boolean',
})

export type BroadcastGroupTourSchema = typeof BroadcastGroupTourSchema.infer

export const BroadcastGroupSchema = type({
  id: 'string',
  slug: 'string',
  name: 'string',
  tours: type(BroadcastGroupTourSchema).array(),
})

export type BroadcastGroupSchema = typeof BroadcastGroupSchema.infer

export const BroadcastWithRoundsAndFullGroupSchema = type({
  tour: BroadcastTourSchema,
  'group?': BroadcastGroupSchema,
  rounds: type(BroadcastRoundInfoSchema).array(),
  'defaultRoundId?': 'string',
  'photos?': BroadcastPhotosSchema,
})

export type BroadcastWithRoundsAndFullGroupSchema =
  typeof BroadcastWithRoundsAndFullGroupSchema.infer

export const BroadcastPlayerWithFedSchema = type({
  name: 'string',
  'title?': TitleSchema,
  'rating?': 'number.integer',
  'fideId?': 'number.integer',
  'team?': 'string',
  'fed?': 'string',
})

export type BroadcastPlayerWithFedSchema = typeof BroadcastPlayerWithFedSchema.infer

export const StatByFideTCSchema = type({
  'standard?': 'number.integer',
  'rapid?': 'number.integer',
  'blitz?': 'number.integer',
})

export type StatByFideTCSchema = typeof StatByFideTCSchema.infer

export const BroadcastPlayerPerformanceSchema = type({
  '[string]': type({ rating: 'number.integer', isUncertain: 'boolean' }),
})

export type BroadcastPlayerPerformanceSchema = typeof BroadcastPlayerPerformanceSchema.infer

export const BroadcastPlayerTiebreakSchema = type({
  extendedCode: BroadcastTiebreakExtendedCodeSchema,
  description: 'string',
  points: 'number',
})

export type BroadcastPlayerTiebreakSchema = typeof BroadcastPlayerTiebreakSchema.infer

export const BroadcastPlayerEntrySchema = type(BroadcastPlayerWithFedSchema).and(
  type({
    'score?': 'number',
    'played?': 'number.integer',
    'ratingDiffs?': StatByFideTCSchema.describe('Rating differences by FIDE time control.\n'),
    'ratingsMap?': StatByFideTCSchema.describe("Player's ratings at the time of the tournament.\n"),
    'performances?': BroadcastPlayerPerformanceSchema.describe(
      'Performance ratings by FIDE time control.\n',
    ),
    'tiebreaks?': type(type(BroadcastPlayerTiebreakSchema).array()).and(type('unknown[] <= 5')),
    'rank?': 'number.integer >= 1',
  }),
)

export type BroadcastPlayerEntrySchema = typeof BroadcastPlayerEntrySchema.infer

export const BroadcastPointStrSchema = type("'1' | '1/2' | '0'")

export type BroadcastPointStrSchema = typeof BroadcastPointStrSchema.infer

export const BroadcastGameEntrySchema = type({
  round: type('string').describe('ID of the round'),
  id: type('string').describe('The game ID. Analogous to chapterId.'),
  opponent: BroadcastPlayerWithFedSchema,
  color: GameColorSchema,
  'points?': BroadcastPointStrSchema,
  'customPoints?': BroadcastCustomPointsSchema,
  'ratingDiff?': type('number.integer').describe(
    'The change in rating for the player as a result of this game',
  ),
  fideTC: FideTimeControlSchema,
  'ongoing?': 'boolean',
})

export type BroadcastGameEntrySchema = typeof BroadcastGameEntrySchema.infer

export const BroadcastPlayerEntryWithFideAndGamesSchema = type(BroadcastPlayerEntrySchema).and(
  type({
    'fide?': type({
      'year?': type('number.integer').describe('Year of birth'),
      'ratings?': StatByFideTCSchema.describe(
        "Player's current ratings from the latest FIDE rating list.",
      ),
    }),
    'games?': type(BroadcastGameEntrySchema)
      .array()
      .describe('List of games played by the player in the broadcast tournament'),
  }),
)

export type BroadcastPlayerEntryWithFideAndGamesSchema =
  typeof BroadcastPlayerEntryWithFideAndGamesSchema.infer

export const BroadcastTeamPOVMatchEntrySchema = type({
  roundId: 'string',
  opponent: type('string').describe('The name of the opposing team'),
  'mp?': type('number').describe('Match points scored in this match'),
  'gp?': type('number').describe('Game points scored in this match'),
  'points?': BroadcastPointStrSchema,
})

export type BroadcastTeamPOVMatchEntrySchema = typeof BroadcastTeamPOVMatchEntrySchema.infer

export const BroadcastTeamLeaderboardEntrySchema = type({
  name: type('string').describe('The name of the team'),
  mp: type('number').describe('Total match points scored'),
  gp: type('number').describe('Total game points scored'),
  'averageRating?': type('number.integer').describe("The average rating of the team's players"),
  matches: type(BroadcastTeamPOVMatchEntrySchema).array(),
  players: type(BroadcastPlayerEntrySchema)
    .array()
    .describe('Players who have played for the team and their overall score'),
})

export type BroadcastTeamLeaderboardEntrySchema = typeof BroadcastTeamLeaderboardEntrySchema.infer

export const BroadcastRoundFormNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
  .describe('Name of the broadcast round.\nExample: `Round 1`\n')

export type BroadcastRoundFormNameSchema = typeof BroadcastRoundFormNameSchema.infer

export const BroadcastRoundFormSchema = type(
  type(
    type(
      type(
        type(type({ name: BroadcastRoundFormNameSchema })).or(
          type({
            name: BroadcastRoundFormNameSchema,
            syncUrl: type('string.url').describe(
              'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
            ),
            'onlyRound?': type('number.integer >= 1 & number.integer <= 999').describe(
              'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            ),
            'slices?': type('string').describe(
              'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            ),
          }),
        ),
      ).or(
        type({
          name: BroadcastRoundFormNameSchema,
          syncUrls: type('string').describe(
            'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
          ),
          'onlyRound?': type('number.integer >= 1 & number.integer <= 999').describe(
            'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          ),
          'slices?': type('string').describe(
            'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          ),
        }),
      ),
    ).or(
      type({
        name: BroadcastRoundFormNameSchema,
        syncIds: type('string').describe(
          'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
        ),
      }),
    ),
  ).or(
    type({
      name: BroadcastRoundFormNameSchema,
      syncUsers: type('string').describe('Up to 100 Lichess usernames, separated by spaces\n'),
    }),
  ),
).and(
  type({
    'syncSource?': type("'push' | 'url' | 'urls' | 'ids' | 'users'").describe(
      'Where the games come from.\n',
    ),
    'startsAt?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1356998400070n || ctx.mustBe('at least 1356998400070'))
      .describe(
        'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
      ),
    'startsAfterPrevious?': type('boolean').describe(
      'The start date is unknown, and the round will start automatically when the previous round completes.\n',
    ),
    'delay?': type('number.integer >= 0 & number.integer <= 3600').describe(
      "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
    ),
    'status?': type("'new' | 'started' | 'finished'").describe(
      'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
    ),
    'rated?': type('boolean').describe(
      "Whether the round is used when calculating players' rating changes.",
    ),
    'customScoring?': BroadcastCustomScoringSchema,
    'teamCustomScoring?': BroadcastCustomPointsPerColorSchema.describe(
      'Scoring overrides for a team match win or draw.\n',
    ),
    'period?': type('number.integer >= 2 & number.integer <= 60').describe(
      '(Only for Admins) Waiting time for each poll.\n',
    ),
  }),
)

export type BroadcastRoundFormSchema = typeof BroadcastRoundFormSchema.infer

export const BroadcastRoundStudyInfoSchema = type({
  'writeable?': type('boolean').describe(
    'Whether the currently authenticated user has permission to update the study',
  ),
  'features?': type({
    'chat?': type('boolean').describe(
      'Whether chat is enabled for the currently authenticated user',
    ),
    'computer?': type('boolean').describe(
      'Whether engine analysis is enabled for the currently authenticated user',
    ),
    'explorer?': type('boolean').describe(
      'Whether the opening explorer + tablebase is enabled for the currently authenticated user',
    ),
  }),
})

export type BroadcastRoundStudyInfoSchema = typeof BroadcastRoundStudyInfoSchema.infer

export const BroadcastRoundNewSchema = type({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastRoundNewSchema = typeof BroadcastRoundNewSchema.infer

export const BroadcastRoundGameSchema = type({
  id: 'string',
  name: 'string',
  'fen?': 'string',
  'players?': type(
    type({
      'name?': 'string',
      'title?': TitleSchema,
      'rating?': 'number.integer',
      'fideId?': 'number.integer',
      'fed?': 'string',
      'clock?': 'number.integer',
    }),
  ).array(),
  'lastMove?': 'string',
  'check?': "'+' | '#'",
  'thinkTime?': 'number.integer',
  'status?': type("'*' | '1-0' | '0-1' | '½-½'").describe('The result of the game'),
})

export type BroadcastRoundGameSchema = typeof BroadcastRoundGameSchema.infer

export const BroadcastRoundSchema = type({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
  games: type(BroadcastRoundGameSchema).array(),
  'group?': BroadcastGroupSchema,
  'isSubscribed?': type('boolean').describe(
    'Indicates if the user making the request is subscribed to the broadcast',
  ),
  photos: BroadcastPhotosSchema,
})

export type BroadcastRoundSchema = typeof BroadcastRoundSchema.infer

export const BroadcastPgnPushTagsSchema = type({ '[string]': 'string' })

export type BroadcastPgnPushTagsSchema = typeof BroadcastPgnPushTagsSchema.infer

export const BroadcastPgnPushSchema = type({
  games: type(
    type({ tags: BroadcastPgnPushTagsSchema, 'moves?': 'number.integer', 'error?': 'string' }),
  ).array(),
})

export type BroadcastPgnPushSchema = typeof BroadcastPgnPushSchema.infer

export const BroadcastPgnSchema = type('string')

export type BroadcastPgnSchema = typeof BroadcastPgnSchema.infer

export const BroadcastMyRoundSchema = type({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastMyRoundSchema = typeof BroadcastMyRoundSchema.infer

export const FIDEPlayerPhotoSchema = type({
  small: type('string').describe('URL of a small (100x100) thumbnail of the photo'),
  medium: type('string').describe('URL of a medium (500x500) version of the photo'),
  'credit?': type('string').describe('If set, then you should make it appear next to the photo'),
})

export type FIDEPlayerPhotoSchema = typeof FIDEPlayerPhotoSchema.infer

export const FIDEPlayerSchema = type({
  id: 'number.integer',
  name: 'string',
  'title?': TitleSchema,
  federation: 'string',
  'year?': 'number.integer | null',
  'inactive?': 'number.integer',
  'standard?': 'number.integer',
  'rapid?': 'number.integer',
  'blitz?': 'number.integer',
  'gender?': type("'M' | 'F'").describe('FIDE uses mandatory binary gender.'),
  'photo?': FIDEPlayerPhotoSchema,
})

export type FIDEPlayerSchema = typeof FIDEPlayerSchema.infer

export const FIDEPlayerRatingsSchema = type({
  standard: 'number[]',
  rapid: 'number[]',
  blitz: 'number[]',
}).describe(
  "Data points are encoded. Each number contains a year, a month, and an elo rating.\n\n`2015081568` -> `August 2015: 1568`\n\nHere's an example decoding implementation in JS:\n\n```js\n  const decodePoint = point => {\n    const elo = point % 10000;\n    const dateNum = Math.floor(point / 10000);\n    const year = Math.floor(dateNum / 100);\n    const month = dateNum % 100;\n    return [year, month, elo];\n  };\n```\n\nConsecutive months with same elo are omitted. For a given elo, only the first and last month are provided.\n",
)

export type FIDEPlayerRatingsSchema = typeof FIDEPlayerRatingsSchema.infer

export const SimulSchema = type({
  id: 'string',
  host: type(LightUserSchema).and(
    type({
      'rating?': 'number.integer',
      'provisional?': 'boolean',
      'gameId?': 'string',
      'online?': 'boolean',
    }),
  ),
  name: 'string',
  fullName: 'string',
  variants: type(type({ 'key?': VariantKeySchema, 'icon?': 'string', 'name?': 'string' })).array(),
  isCreated: 'boolean',
  isFinished: 'boolean',
  isRunning: 'boolean',
  'text?': 'string',
  'estimatedStartAt?': 'number.integer',
  'startedAt?': 'number.integer',
  'finishedAt?': 'number.integer',
  nbApplicants: 'number.integer',
  nbPairings: 'number.integer',
})

export type SimulSchema = typeof SimulSchema.infer

export const TeamSchema = type({
  id: 'string',
  name: 'string',
  'description?': 'string',
  'flair?': FlairSchema,
  'leader?': LightUserSchema,
  'leaders?': type(LightUserSchema).array(),
  'nbMembers?': 'number.integer',
  'open?': 'boolean',
  'joined?': 'boolean',
  'requested?': 'boolean',
})

export type TeamSchema = typeof TeamSchema.infer

export const TeamPaginatorJsonSchema = type({
  currentPage: 'number.integer',
  maxPerPage: 'number.integer',
  currentPageResults: type(TeamSchema).array(),
  previousPage: 'number.integer | null',
  nextPage: 'number.integer | null',
  nbResults: 'number.integer',
  nbPages: 'number.integer',
})

export type TeamPaginatorJsonSchema = typeof TeamPaginatorJsonSchema.infer

export const ArenaStatusNameSchema = type("'created' | 'started' | 'finished'").describe(
  'The current state of the arena tournament',
)

export type ArenaStatusNameSchema = typeof ArenaStatusNameSchema.infer

export const TeamRequestSchema = type({
  teamId: 'string',
  userId: 'string',
  date: 'number.integer',
  'message?': 'string',
})

export type TeamRequestSchema = typeof TeamRequestSchema.infer

export const TeamRequestWithUserSchema = type({ request: TeamRequestSchema, user: UserSchema })

export type TeamRequestWithUserSchema = typeof TeamRequestWithUserSchema.infer

export const LightTeamSchema = type({ id: 'string', name: 'string', 'flair?': FlairSchema })

export type LightTeamSchema = typeof LightTeamSchema.infer

export const TeamUpdateSchema = type({
  msg: type({
    id: 'string',
    date: 'number.integer',
    sender: LightUserSchema,
    'team?': LightTeamSchema,
    text: 'string',
  }),
  seen: 'boolean',
})

export type TeamUpdateSchema = typeof TeamUpdateSchema.infer

export const TeamUpdatesPagerSchema = type({
  currentPage: 'number.integer',
  maxPerPage: 'number.integer',
  currentPageResults: type(TeamUpdateSchema).array(),
  previousPage: 'number.integer | null',
  nextPage: 'number.integer | null',
  nbResults: 'number.integer',
  nbPages: 'number.integer',
})

export type TeamUpdatesPagerSchema = typeof TeamUpdatesPagerSchema.infer

export const TeamUpdatesByTeamSchema = type(
  type({ team: LightTeamSchema, last: 'number', unread: 'number.integer' }),
).array()

export type TeamUpdatesByTeamSchema = typeof TeamUpdatesByTeamSchema.infer

export const TeamUpdatesSchema = type({
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdatesSchema = typeof TeamUpdatesSchema.infer

export const TeamUpdatesOfTeamSchema = type({
  team: LightTeamSchema,
  subscribed: 'boolean',
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdatesOfTeamSchema = typeof TeamUpdatesOfTeamSchema.infer

export const CrosstableSchema = type({
  users: type({ '[string]': 'number' }),
  nbGames: 'number.integer',
})

export type CrosstableSchema = typeof CrosstableSchema.infer

export const LightUserOnlineSchema = type(LightUserSchema).and(type({ 'online?': 'boolean' }))

export type LightUserOnlineSchema = typeof LightUserOnlineSchema.infer

export const UserNoteSchema = type({
  'from?': LightUserSchema,
  'to?': LightUserSchema,
  'text?': 'string',
  'date?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type UserNoteSchema = typeof UserNoteSchema.infer

export const GameEventOpponentSchema = type(
  type({
    id: 'string',
    username: 'string',
    rating: 'number.integer',
    'ratingDiff?': 'number.integer',
  }),
).or(
  type({
    id: 'null',
    username: 'string',
    ai: type('number.integer').describe(
      'AI level, from 1 to 8, where 1 is the weakest and 8 is the strongest.',
    ),
  }),
)

export type GameEventOpponentSchema = typeof GameEventOpponentSchema.infer

export const GameCompatSchema = type({
  'bot?': type('boolean').describe('Compatible with Bot API'),
  'board?': type('boolean').describe('Compatible with Board API'),
})

export type GameCompatSchema = typeof GameCompatSchema.infer

export const GameEventInfoSchema = type({
  fullId: 'string',
  gameId: 'string',
  'fen?': 'string',
  'color?': GameColorSchema,
  'lastMove?': 'string',
  'source?': GameSourceSchema,
  'status?': GameStatusSchema,
  'variant?': VariantSchema,
  'speed?': SpeedSchema,
  'perf?': 'string',
  'rating?': 'number.integer',
  'rated?': 'boolean',
  'hasMoved?': 'boolean',
  'opponent?': GameEventOpponentSchema,
  'isMyTurn?': 'boolean',
  'secondsLeft?': 'number.integer',
  'winner?': GameColorSchema,
  'ratingDiff?': 'number.integer',
  'compat?': GameCompatSchema,
  'id?': 'string',
  'tournamentId?': 'string',
})

export type GameEventInfoSchema = typeof GameEventInfoSchema.infer

export const GameStartEventSchema = type({ type: "'gameStart'", game: GameEventInfoSchema })

export type GameStartEventSchema = typeof GameStartEventSchema.infer

export const GameFinishEventSchema = type({ type: "'gameFinish'", game: GameEventInfoSchema })

export type GameFinishEventSchema = typeof GameFinishEventSchema.infer

export const ChallengeStatusSchema = type(
  "'created' | 'offline' | 'canceled' | 'declined' | 'accepted'",
)

export type ChallengeStatusSchema = typeof ChallengeStatusSchema.infer

export const ChallengeUserSchema = type({
  id: 'string',
  name: 'string',
  'rating?': 'number.integer',
  'title?': TitleSchema,
  'flair?': FlairSchema,
  'patron?': PatronSchema,
  'patronColor?': PatronColorSchema,
  'provisional?': 'boolean',
  'online?': 'boolean',
  'lag?': 'number.integer',
})

export type ChallengeUserSchema = typeof ChallengeUserSchema.infer

export const TimeControlSchema = type(
  type(
    type({
      type: "'clock'",
      'limit?': 'number.integer',
      'increment?': 'number.integer',
      'show?': 'string',
      '+': 'reject',
    }),
  ).or(type({ type: "'correspondence'", 'daysPerTurn?': 'number.integer', '+': 'reject' })),
).or(type({ type: "'unlimited'", '+': 'reject' }))

export type TimeControlSchema = typeof TimeControlSchema.infer

export const ChallengeColorSchema = type("'white' | 'black' | 'random'")

export type ChallengeColorSchema = typeof ChallengeColorSchema.infer

export const ChallengeJsonSchema = type({
  id: 'string',
  url: 'string.url',
  status: ChallengeStatusSchema,
  challenger: ChallengeUserSchema,
  destUser: type(ChallengeUserSchema).or('null'),
  variant: VariantSchema,
  rated: 'boolean',
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  'finalColor?': GameColorSchema,
  perf: type({ icon: 'string', name: 'string' }),
  'direction?': "'in' | 'out'",
  'initialFen?': 'string',
  'rematchOf?': 'string',
})

export type ChallengeJsonSchema = typeof ChallengeJsonSchema.infer

export const ChallengeEventSchema = type({
  type: "'challenge'",
  challenge: ChallengeJsonSchema,
  'compat?': GameCompatSchema,
})

export type ChallengeEventSchema = typeof ChallengeEventSchema.infer

export const ChallengeCanceledEventSchema = type({
  type: "'challengeCanceled'",
  challenge: ChallengeJsonSchema,
})

export type ChallengeCanceledEventSchema = typeof ChallengeCanceledEventSchema.infer

export const ChallengeDeclinedJsonSchema = type(ChallengeJsonSchema).and(
  type({
    declineReason: type('string').describe(
      'Human readable, possibly translated reason why the challenge was declined.',
    ),
    declineReasonKey: type(
      "'generic' | 'later' | 'toofast' | 'tooslow' | 'timecontrol' | 'rated' | 'casual' | 'standard' | 'variant' | 'nobot' | 'onlybot'",
    ).describe('Untranslated, computer-matchable reason why the challenge was declined.'),
  }),
)

export type ChallengeDeclinedJsonSchema = typeof ChallengeDeclinedJsonSchema.infer

export const ChallengeDeclinedEventSchema = type({
  type: "'challengeDeclined'",
  challenge: ChallengeDeclinedJsonSchema,
})

export type ChallengeDeclinedEventSchema = typeof ChallengeDeclinedEventSchema.infer

export const GameEventPlayerSchema = type({
  'aiLevel?': 'number.integer',
  id: 'string',
  name: 'string',
  'title?': type(TitleSchema).or('null'),
  'rating?': 'number.integer',
  'ratingDiff?': 'number.integer',
  'provisional?': 'boolean',
})

export type GameEventPlayerSchema = typeof GameEventPlayerSchema.infer

export const GameStateEventSchema = type({
  type: "'gameState'",
  moves: type('string').describe(
    'Current moves in UCI format (King to rook for Chess690-compatible castling\nnotation)\n',
  ),
  wtime: type('number.integer').describe('Integer of milliseconds White has left on the clock'),
  btime: type('number.integer').describe('Integer of milliseconds Black has left on the clock'),
  winc: type('number.integer').describe('Integer of White Fisher increment.'),
  binc: type('number.integer').describe('Integer of Black Fisher increment.'),
  status: GameStatusNameSchema,
  'winner?': GameColorSchema.describe('Color of the winner, if any'),
  'wdraw?': type('boolean').describe('true if white is offering draw, else omitted'),
  'bdraw?': type('boolean').describe('true if black is offering draw, else omitted'),
  'wtakeback?': type('boolean').describe('true if white is proposing takeback, else omitted'),
  'btakeback?': type('boolean').describe('true if black is proposing takeback, else omitted'),
  'expiration?': type({
    idleMillis: type('number.integer').describe(
      'Milliseconds since the last move was played, or since the game started',
    ),
    millisToMove: type('number.integer').describe(
      'Time each player has to make their first move, before the game is aborted',
    ),
  }).describe("A game may be aborted if a player doesn't make their first move in time"),
})

export type GameStateEventSchema = typeof GameStateEventSchema.infer

export const GameFullEventSchema = type({
  type: "'gameFull'",
  id: 'string',
  variant: VariantSchema,
  'clock?': type({
    'initial?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Initial time in milliseconds'),
    'increment?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Increment time in milliseconds'),
  }),
  speed: SpeedSchema,
  perf: type({
    'name?': type('string').describe('Translated perf name (e.g. "Classical" or "Blitz")'),
  }),
  rated: 'boolean',
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  white: GameEventPlayerSchema,
  black: GameEventPlayerSchema,
  initialFen: 'string',
  state: GameStateEventSchema,
  'daysPerTurn?': type('number.integer').describe('If the game is correspondence'),
  'tournamentId?': 'string',
})

export type GameFullEventSchema = typeof GameFullEventSchema.infer

export const ChatLineEventSchema = type({
  type: "'chatLine'",
  room: "'player' | 'spectator'",
  username: 'string',
  text: 'string',
})

export type ChatLineEventSchema = typeof ChatLineEventSchema.infer

export const OpponentGoneEventSchema = type({
  type: "'opponentGone'",
  gone: 'boolean',
  'claimWinInSeconds?': 'number.integer',
})

export type OpponentGoneEventSchema = typeof OpponentGoneEventSchema.infer

export const PlayerGameChatSchema = type(type({ text: 'string', user: 'string' })).array()

export type PlayerGameChatSchema = typeof PlayerGameChatSchema.infer

export const ChallengeOpenJsonSchema = type({
  id: 'string',
  url: 'string.url',
  status: ChallengeStatusSchema,
  challenger: 'null',
  destUser: 'null',
  variant: VariantSchema,
  rated: 'boolean',
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  'finalColor?': GameColorSchema,
  perf: type({ 'icon?': 'string', 'name?': 'string' }),
  'initialFen?': 'string',
  urlWhite: 'string.url',
  urlBlack: 'string.url',
  open: type({
    'userIds?': type('string[]')
      .and(type('unknown[] == 2'))
      .describe(
        'An optional array of two user ids. If set, only these users will be allowed to join the game. The first username gets the white pieces.',
      ),
  }),
})

export type ChallengeOpenJsonSchema = typeof ChallengeOpenJsonSchema.infer

export const BulkPairingSchema = type({
  id: 'string',
  games: type(type({ 'id?': 'string', 'black?': 'string', 'white?': 'string' })).array(),
  variant: VariantKeySchema,
  clock: ClockSchema,
  pairAt: 'number.integer',
  pairedAt: 'number.integer | null',
  rated: 'boolean',
  startClocksAt: 'number.integer | null',
  scheduledAt: 'number.integer',
})

export type BulkPairingSchema = typeof BulkPairingSchema.infer

export const CloudEvalSchema = type({
  depth: 'number.integer',
  fen: 'string',
  knodes: 'number.integer',
  pvs: type(
    type(
      type({
        cp: type('number.integer').describe(
          "Evaluation in centi-pawns, from White's point of view",
        ),
        moves: type('string').describe(
          'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
        ),
      }),
    ).or(
      type({
        mate: type('number.integer').describe(
          "Evaluation in moves to mate, from White's point of view",
        ),
        moves: type('string').describe(
          'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
        ),
      }),
    ),
  ).array(),
})

export type CloudEvalSchema = typeof CloudEvalSchema.infer

export const UciVariantSchema = type(
  "'chess' | 'crazyhouse' | 'antichess' | 'atomic' | 'horde' | 'kingofthehill' | 'racingkings' | '3check'",
)

export type UciVariantSchema = typeof UciVariantSchema.infer

export const ExternalEngineSchema = type({
  id: type('string').describe('Unique engine registration ID.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Display name of the engine.'),
  clientSecret: type('string').describe(
    'A secret token that can be used to\n[*request* analysis](#tag/external-engine/POST/api/external-engine/{id}/analyse)\nfrom this external engine.\n',
  ),
  userId: type('string').describe('The user this engine has been registered for.'),
  maxThreads: type('number.integer >= 1 & number.integer <= 65536').describe(
    'Maximum number of available threads.',
  ),
  maxHash: type('number.integer >= 1 & number.integer <= 1048576').describe(
    'Maximum available hash table size, in MiB.',
  ),
  variants: type(UciVariantSchema).array().describe('List of supported chess variants.'),
  'providerData?': type('string | null').describe(
    'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
  ),
})

export type ExternalEngineSchema = typeof ExternalEngineSchema.infer

export const ExternalEngineRegistrationSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Display name of the engine.'),
  maxThreads: type('number.integer >= 1 & number.integer <= 65536').describe(
    'Maximum number of available threads.',
  ),
  maxHash: type('number.integer >= 1 & number.integer <= 1048576').describe(
    'Maximum available hash table size, in MiB.',
  ),
  'variants?': type(UciVariantSchema)
    .array()
    .describe('Optional list of supported chess variants.'),
  providerSecret: type('string')
    .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'A random token that can be used to\n[wait for analysis requests](#tag/external-engine/POST/api/external-engine/work)\nand provide analysis.\n\nThe engine provider should securely generate a random string.\n\nThe token will not be readable again, even by the user.\n\nThe analysis provider can register multiple engines with the same\ntoken, even for different users, and wait for analysis requests\nfrom any of them. In this case, the request must not be made via\nCORS, so that the token is not revealed to any of the users.\n',
    ),
  'providerData?': type('string').describe(
    'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
  ),
})

export type ExternalEngineRegistrationSchema = typeof ExternalEngineRegistrationSchema.infer

export const ExternalEngineWorkCommonSchema = type({
  sessionId: type('string').describe(
    'Arbitary string that identifies the analysis session.\nProviders may wish to clear the hash table between sessions.\n',
  ),
  threads: type('number.integer >= 1').describe('Number of threads to use for analysis.'),
  hash: type('number.integer >= 1').describe('Hash table size to use for analysis, in MiB.'),
  multiPv: type('number.integer >= 1 & number.integer <= 5').describe(
    'Requested number of principal variations.',
  ),
  variant: UciVariantSchema,
  initialFen: type('string').describe('Initial position of the game.'),
  moves: type('string[]').describe(
    'List of moves played from the initial position, in UCI notation.',
  ),
})

export type ExternalEngineWorkCommonSchema = typeof ExternalEngineWorkCommonSchema.infer

export const ExternalEngineWorkSchema = type(
  type(
    type(
      type({
        movetime: type('number.integer >= 1').describe(
          'Amount of time to analyse the position, in milliseconds.',
        ),
      }),
    ).and(ExternalEngineWorkCommonSchema),
  ).or(
    type(type({ depth: type('number.integer >= 1').describe('Analysis target depth') })).and(
      ExternalEngineWorkCommonSchema,
    ),
  ),
).or(
  type(
    type({
      nodes: type('number.integer >= 1').describe('Number of nodes to analyse in the position'),
    }),
  ).and(ExternalEngineWorkCommonSchema),
)

export type ExternalEngineWorkSchema = typeof ExternalEngineWorkSchema.infer

export const OAuthErrorSchema = type({
  error: type('string').describe('The cause of the error.'),
  'error_description?': type('string').describe('The reason why the request was rejected.'),
})

export type OAuthErrorSchema = typeof OAuthErrorSchema.infer

export const OpeningExplorerOpeningSchema = type({ eco: 'string', name: 'string' })

export type OpeningExplorerOpeningSchema = typeof OpeningExplorerOpeningSchema.infer

export const OpeningExplorerGamePlayerSchema = type({
  name: 'string',
  'title?': type('string').describe('Title of the player, if any'),
  rating: 'number.integer',
})

export type OpeningExplorerGamePlayerSchema = typeof OpeningExplorerGamePlayerSchema.infer

export const OpeningExplorerMastersGameSchema = type({
  id: 'string',
  winner: type(GameColorSchema).or('null'),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: 'number.integer',
  month: type('string | null').describe('Month of the game, if known'),
})

export type OpeningExplorerMastersGameSchema = typeof OpeningExplorerMastersGameSchema.infer

export const OpeningExplorerMastersSchema = type({
  opening: type(OpeningExplorerOpeningSchema).or('null'),
  white: 'number.integer',
  draws: 'number.integer',
  black: 'number.integer',
  moves: type(
    type({
      uci: 'string',
      san: 'string',
      averageRating: 'number.integer',
      white: 'number.integer',
      draws: 'number.integer',
      black: 'number.integer',
      game: type(OpeningExplorerMastersGameSchema).or('null'),
      opening: type(OpeningExplorerOpeningSchema).or('null'),
    }),
  ).array(),
  topGames: type(type(type({ uci: 'string' })).and(OpeningExplorerMastersGameSchema)).array(),
})

export type OpeningExplorerMastersSchema = typeof OpeningExplorerMastersSchema.infer

export const OpeningExplorerLichessGameSchema = type({
  id: 'string',
  winner: type(GameColorSchema).or('null'),
  'speed?': SpeedSchema,
  mode: "'rated' | 'casual'",
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: 'number.integer',
  month: 'string',
})

export type OpeningExplorerLichessGameSchema = typeof OpeningExplorerLichessGameSchema.infer

export const OpeningExplorerLichessSchema = type({
  opening: type(OpeningExplorerOpeningSchema).or('null'),
  white: 'number.integer',
  draws: 'number.integer',
  black: 'number.integer',
  moves: type(
    type({
      uci: 'string',
      san: 'string',
      averageRating: 'number.integer',
      white: 'number.integer',
      draws: 'number.integer',
      black: 'number.integer',
      game: type(OpeningExplorerLichessGameSchema).or('null'),
      opening: type(OpeningExplorerOpeningSchema).or('null'),
    }),
  ).array(),
  topGames: type(type(type({ uci: 'string' })).and(OpeningExplorerLichessGameSchema)).array(),
  recentGames: type(type(type({ uci: 'string' })).and(OpeningExplorerLichessGameSchema)).array(),
  'history?': type(
    type({
      month: 'string',
      white: 'number.integer',
      draws: 'number.integer',
      black: 'number.integer',
    }),
  )
    .array()
    .describe('Only with `history=true`'),
})

export type OpeningExplorerLichessSchema = typeof OpeningExplorerLichessSchema.infer

export const OpeningExplorerPlayerGameSchema = type({
  id: 'string',
  winner: type(GameColorSchema).or('null'),
  speed: SpeedSchema,
  mode: "'rated' | 'casual'",
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: 'number.integer',
  month: 'string',
})

export type OpeningExplorerPlayerGameSchema = typeof OpeningExplorerPlayerGameSchema.infer

export const OpeningExplorerPlayerSchema = type({
  opening: type(OpeningExplorerOpeningSchema).or('null'),
  queuePosition: type('number.integer').describe('Waiting for other players to be indexed first'),
  white: 'number.integer',
  draws: 'number.integer',
  black: 'number.integer',
  moves: type(
    type({
      uci: 'string',
      san: 'string',
      averageOpponentRating: 'number.integer',
      performance: 'number.integer',
      white: 'number.integer',
      draws: 'number.integer',
      black: 'number.integer',
      game: type(OpeningExplorerPlayerGameSchema).or('null'),
      opening: type(OpeningExplorerOpeningSchema).or('null'),
    }),
  ).array(),
  recentGames: type(type(type({ uci: 'string' })).and(OpeningExplorerPlayerGameSchema)).array(),
})

export type OpeningExplorerPlayerSchema = typeof OpeningExplorerPlayerSchema.infer

export const TablebaseMoveSchema = type({
  uci: 'string',
  san: 'string',
  category:
    "'loss' | 'unknown' | 'syzygy-loss' | 'maybe-loss' | 'blessed-loss' | 'draw' | 'cursed-win' | 'maybe-win' | 'syzygy-win' | 'win'",
  'dtz?': 'number.integer | null',
  'precise_dtz?': 'number.integer | null',
  'dtc?': 'number.integer | null',
  'dtm?': 'number.integer | null',
  'dtw?': 'number.integer | null',
  'zeroing?': 'boolean',
  'conversion?': 'boolean',
  'checkmate?': 'boolean',
  'stalemate?': 'boolean',
  'variant_win?': 'boolean',
  'variant_loss?': 'boolean',
  'insufficient_material?': 'boolean',
})

export type TablebaseMoveSchema = typeof TablebaseMoveSchema.infer

export const TablebaseJsonSchema = type({
  category: type(
    "'win' | 'unknown' | 'syzygy-win' | 'maybe-win' | 'cursed-win' | 'draw' | 'blessed-loss' | 'maybe-loss' | 'syzygy-loss' | 'loss'",
  ).describe(
    '`cursed-win` and `blessed-loss` means the 50-move rule prevents\nthe decisive result.\n\n`syzygy-win` and `syzygy-loss` means exact result is unknown due to\n[DTZ rounding](https://syzygy-tables.info/metrics#dtz), i.e., the\nwin or loss could also be prevented by the 50-move rule if\nthe user has deviated from the tablebase recommendation since the\nlast pawn move or capture.\n\n`maybe-win` and `maybe-loss` means the result with regard to the\n50-move rule is unknown, because DTZ is unknown and the DTC tablebase\ndoes not guarantee to reach a zeroing move as soon as possible.\n',
  ),
  'dtz?': type('number.integer | null').describe(
    "[DTZ50'' with rounding](https://syzygy-tables.info/metrics#dtz) in plies\n(for Standard chess positions with not more than 7 pieces and variant\npositions not more than 6 pieces)\n",
  ),
  'precise_dtz?': type('number.integer | null').describe(
    "DTZ50'' in plies, only if guaranteed to not be rounded, or absent if unknown\n",
  ),
  'dtc?': type('number.integer | null').describe(
    'Depth to Conversion: Moves to next capture, promotion,\nor checkmate. Available for:\n* Standard chess positions with 8 pieces, more than one pawn of material\n  value for each side, and at least one pair of opposing pawns,\n  short *op1*, if query parameter `dtc` is `auxiliary` or `always`.\n* Some standard chess positions with up to 7 pieces, if query parameter\n  `dtc` is `always`. Work in progress.\n',
  ),
  'dtm?': type('number.integer | null').describe(
    'Depth To Mate: Plies to mate (available only for Standard positions\nwith not more than 6 pieces)\n',
  ),
  'dtw?': type('number.integer | null').describe(
    'Depth To Win: Plies to win (available only for Antichess positions\nwith not more than 4 pieces)\n',
  ),
  'checkmate?': 'boolean',
  'stalemate?': 'boolean',
  'variant_win?': type('boolean').describe('Only in chess variants'),
  'variant_loss?': type('boolean').describe('Only in chess variants'),
  'insufficient_material?': 'boolean',
  moves: type(TablebaseMoveSchema).array().describe('Information about legal moves, best first'),
})

export type TablebaseJsonSchema = typeof TablebaseJsonSchema.infer
