import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const FlairSchema = Schema.String.annotate({
  description:
    'See [available flair list and images](https://github.com/lichess-org/lila/tree/master/public/flair)',
})

export type Flair = Schema.Schema.Type<typeof FlairSchema>

export const TitleSchema = Schema.Literals([
  'GM',
  'WGM',
  'IM',
  'WIM',
  'FM',
  'WFM',
  'NM',
  'CM',
  'WCM',
  'WNM',
  'LM',
  'BOT',
]).annotate({ description: 'only appears if the user is a titled player or a bot user' })

export type Title = Schema.Schema.Type<typeof TitleSchema>

export const PatronSchema = Schema.Boolean.annotate({
  description: 'Use patronColor value instead to determine if player is a patron.\n',
  jsonSchemaDeprecated: true,
})

export type Patron = Schema.Schema.Type<typeof PatronSchema>

export const PatronColorSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10),
).annotate({
  description:
    'Players can choose a color for their Patron wings.\nSee [here for the color mappings](https://github.com/lichess-org/lila/blob/master/ui/lib/css/abstract/_patron-colors.scss).\n\nThe presence of this field indicates the player is an active Patron.\n',
})

export type PatronColor = Schema.Schema.Type<typeof PatronColorSchema>

export const TopUserSchema = Schema.Struct({
  id: Schema.String,
  username: Schema.String,
  perfs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        rating: Schema.Number.check(Schema.isInt()),
        progress: Schema.Number.check(Schema.isInt()),
      }),
    ),
  ),
  title: Schema.optionalKey(TitleSchema),
  patron: Schema.optionalKey(PatronSchema),
  patronColor: Schema.optionalKey(PatronColorSchema),
  online: Schema.optionalKey(Schema.Boolean),
})

export type TopUser = Schema.Schema.Type<typeof TopUserSchema>

export const PerfTop10Schema = Schema.Array(TopUserSchema).check(Schema.isBetweenLength(10, 10))

export type PerfTop10 = Schema.Schema.Type<typeof PerfTop10Schema>

export const Top10sSchema = Schema.Struct({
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

export type Top10s = Schema.Schema.Type<typeof Top10sSchema>

export const LeaderboardSchema = Schema.Struct({ users: Schema.Array(TopUserSchema) })

export type Leaderboard = Schema.Schema.Type<typeof LeaderboardSchema>

export const PerfSchema = Schema.Struct({
  games: Schema.Number.check(Schema.isInt()),
  rating: Schema.Number.check(Schema.isInt()),
  rd: Schema.Number.check(Schema.isInt()).annotate({ description: 'rating deviation' }),
  prog: Schema.Number.check(Schema.isInt()),
  prov: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "only appears if a user's perf rating are [provisional](https://lichess.org/faq#provisional)",
    }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'global lichess ranking, only appears for recently active players',
    }),
  ),
})

export type Perf = Schema.Schema.Type<typeof PerfSchema>

export const PuzzleModePerfSchema = Schema.Struct({
  runs: Schema.Number.check(Schema.isInt()),
  score: Schema.Number.check(Schema.isInt()),
})

export type PuzzleModePerf = Schema.Schema.Type<typeof PuzzleModePerfSchema>

export const PerfsSchema = Schema.Struct({
  chess960: Schema.optionalKey(PerfSchema),
  atomic: Schema.optionalKey(PerfSchema),
  racingKings: Schema.optionalKey(PerfSchema),
  ultraBullet: Schema.optionalKey(PerfSchema),
  blitz: Schema.optionalKey(PerfSchema),
  kingOfTheHill: Schema.optionalKey(PerfSchema),
  threeCheck: Schema.optionalKey(PerfSchema),
  antichess: Schema.optionalKey(PerfSchema),
  crazyhouse: Schema.optionalKey(PerfSchema),
  bullet: Schema.optionalKey(PerfSchema),
  correspondence: Schema.optionalKey(PerfSchema),
  horde: Schema.optionalKey(PerfSchema),
  puzzle: Schema.optionalKey(PerfSchema),
  classical: Schema.optionalKey(PerfSchema),
  rapid: Schema.optionalKey(PerfSchema),
  storm: Schema.optionalKey(PuzzleModePerfSchema),
  racer: Schema.optionalKey(PuzzleModePerfSchema),
  streak: Schema.optionalKey(PuzzleModePerfSchema),
})

export type Perfs = Schema.Schema.Type<typeof PerfsSchema>

export const ProfileSchema = Schema.Struct({
  flag: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  bio: Schema.optionalKey(Schema.String),
  realName: Schema.optionalKey(Schema.String),
  fideRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  uscfRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  ecfRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  cfcRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  rcfRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  dsbRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only appears if a user has set them',
    }),
  ),
  links: Schema.optionalKey(Schema.String),
})

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const PlayTimeSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt()),
  tv: Schema.Number.check(Schema.isInt()),
  human: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PlayTime = Schema.Schema.Type<typeof PlayTimeSchema>

export const UserSchema = Schema.Struct({
  id: Schema.String,
  username: Schema.String,
  perfs: Schema.optionalKey(PerfsSchema),
  title: Schema.optionalKey(TitleSchema),
  flair: Schema.optionalKey(FlairSchema),
  createdAt: Schema.optionalKey(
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
      ),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "only appears if a user's account is closed" }),
  ),
  tosViolation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "only appears if a user's account is marked for the violation of [Lichess TOS](https://lichess.org/terms-of-service)",
    }),
  ),
  profile: Schema.optionalKey(ProfileSchema),
  seenAt: Schema.optionalKey(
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
      ),
  ),
  playTime: Schema.optionalKey(PlayTimeSchema),
  patron: Schema.optionalKey(PatronSchema),
  patronColor: Schema.optionalKey(PatronColorSchema),
  verified: Schema.optionalKey(Schema.Boolean),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const CountSchema = Schema.Struct({
  all: Schema.Number.check(Schema.isInt()),
  rated: Schema.Number.check(Schema.isInt()),
  ai: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  draw: Schema.Number.check(Schema.isInt()),
  drawH: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  loss: Schema.Number.check(Schema.isInt()),
  lossH: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  win: Schema.Number.check(Schema.isInt()),
  winH: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  bookmark: Schema.Number.check(Schema.isInt()),
  playing: Schema.Number.check(Schema.isInt()),
  import: Schema.Number.check(Schema.isInt()),
  me: Schema.Number.check(Schema.isInt()),
})

export type Count = Schema.Schema.Type<typeof CountSchema>

export const UserStreamerSchema = Schema.Struct({
  twitch: Schema.optionalKey(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  youtube: Schema.optionalKey(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})

export type UserStreamer = Schema.Schema.Type<typeof UserStreamerSchema>

export const UserExtendedSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    playing: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    count: Schema.optionalKey(CountSchema),
    streaming: Schema.optionalKey(Schema.Boolean),
    streamer: Schema.optionalKey(UserStreamerSchema),
    followable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      }),
    ),
    following: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      }),
    ),
    blocking: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      }),
    ),
    fideId: Schema.optionalKey(Schema.Number),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UserExtended = Schema.Schema.Type<typeof UserExtendedSchema>

export const PerfTypeSchema = Schema.Literals([
  'ultraBullet',
  'bullet',
  'blitz',
  'rapid',
  'classical',
  'correspondence',
  'chess960',
  'crazyhouse',
  'antichess',
  'atomic',
  'horde',
  'kingOfTheHill',
  'racingKings',
  'threeCheck',
])

export type PerfType = Schema.Schema.Type<typeof PerfTypeSchema>

export const RatingHistoryEntrySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.Union([Schema.Literal('puzzle'), PerfTypeSchema])),
  points: Schema.optionalKey(
    Schema.Array(
      Schema.Array(Schema.Number.check(Schema.isInt()))
        .check(Schema.isBetweenLength(4, 4))
        .annotate({ description: '[year, month, day, rating]' }),
    ),
  ),
})

export type RatingHistoryEntry = Schema.Schema.Type<typeof RatingHistoryEntrySchema>

export const RatingHistorySchema = Schema.Array(RatingHistoryEntrySchema)

export type RatingHistory = Schema.Schema.Type<typeof RatingHistorySchema>

export const LightUserSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  flair: Schema.optionalKey(FlairSchema),
  title: Schema.optionalKey(TitleSchema),
  patron: Schema.optionalKey(PatronSchema),
  patronColor: Schema.optionalKey(PatronColorSchema),
})

export type LightUser = Schema.Schema.Type<typeof LightUserSchema>

export const PerfStatSchema = Schema.Struct({
  user: Schema.Struct({ name: Schema.String }),
  perf: Schema.Struct({
    glicko: Schema.optionalKey(
      Schema.Struct({
        rating: Schema.optionalKey(Schema.Number),
        deviation: Schema.optionalKey(Schema.Number),
        provisional: Schema.optionalKey(Schema.Boolean),
      }),
    ),
    nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  rank: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  percentile: Schema.Number,
  stat: Schema.Struct({
    highest: Schema.optionalKey(
      Schema.Struct({
        int: Schema.Number.check(Schema.isInt()),
        at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        gameId: Schema.String,
      }),
    ),
    lowest: Schema.optionalKey(
      Schema.Struct({
        int: Schema.Number.check(Schema.isInt()),
        at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        gameId: Schema.String,
      }),
    ),
    bestWins: Schema.Struct({
      results: Schema.Array(
        Schema.Struct({
          opRating: Schema.Number.check(Schema.isInt()),
          opId: LightUserSchema,
          at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          gameId: Schema.String,
        }),
      ),
    }),
    worstLosses: Schema.Struct({
      results: Schema.Array(
        Schema.Struct({
          opRating: Schema.Number.check(Schema.isInt()),
          opId: LightUserSchema,
          at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          gameId: Schema.String,
        }),
      ),
    }),
    count: Schema.Struct({
      all: Schema.Number.check(Schema.isInt()),
      rated: Schema.Number.check(Schema.isInt()),
      win: Schema.Number.check(Schema.isInt()),
      loss: Schema.Number.check(Schema.isInt()),
      draw: Schema.Number.check(Schema.isInt()),
      tour: Schema.Number.check(Schema.isInt()),
      berserk: Schema.Number.check(Schema.isInt()),
      opAvg: Schema.Number,
      seconds: Schema.Number.check(Schema.isInt()),
      disconnects: Schema.Number.check(Schema.isInt()),
    }),
    resultStreak: Schema.Struct({
      win: Schema.Struct({
        cur: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
        max: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
      }),
      loss: Schema.Struct({
        cur: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
        max: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(Schema.Struct({ at: Schema.String, gameId: Schema.String })),
          to: Schema.optionalKey(Schema.Struct({ at: Schema.String, gameId: Schema.String })),
        }),
      }),
    }),
    playStreak: Schema.Struct({
      nb: Schema.Struct({
        cur: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
        max: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
      }),
      time: Schema.Struct({
        cur: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
        max: Schema.Struct({
          v: Schema.Number.check(Schema.isInt()),
          from: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
          to: Schema.optionalKey(
            Schema.Struct({
              at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gameId: Schema.String,
            }),
          ),
        }),
      }),
      lastDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  }),
})

export type PerfStat = Schema.Schema.Type<typeof PerfStatSchema>

export const UserActivityScoreSchema = Schema.Struct({
  win: Schema.Number.check(Schema.isInt()),
  loss: Schema.Number.check(Schema.isInt()),
  draw: Schema.Number.check(Schema.isInt()),
  rp: Schema.Struct({
    before: Schema.Number.check(Schema.isInt()),
    after: Schema.Number.check(Schema.isInt()),
  }),
})

export type UserActivityScore = Schema.Schema.Type<typeof UserActivityScoreSchema>

export const GameColorSchema = Schema.Literals(['white', 'black'])

export type GameColor = Schema.Schema.Type<typeof GameColorSchema>

export const VariantKeySchema = Schema.Literals([
  'standard',
  'chess960',
  'crazyhouse',
  'antichess',
  'atomic',
  'horde',
  'kingOfTheHill',
  'racingKings',
  'threeCheck',
  'fromPosition',
]).pipe(Schema.withDecodingDefault(Effect.succeed('standard')))

export type VariantKey = Schema.Schema.Type<typeof VariantKeySchema>

export const UserActivityCorrespondenceGameSchema = Schema.Struct({
  id: Schema.String,
  color: GameColorSchema,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  variant: Schema.optionalKey(VariantKeySchema),
  speed: Schema.optionalKey(Schema.Literal('correspondence')),
  perf: Schema.optionalKey(Schema.Literal('correspondence')),
  rated: Schema.optionalKey(Schema.Boolean),
  opponent: Schema.Union([
    Schema.Struct({ aiLevel: Schema.Number.check(Schema.isInt()) }),
    Schema.Struct({ user: Schema.String, rating: Schema.Number.check(Schema.isInt()) }),
  ]),
})

export type UserActivityCorrespondenceGame = Schema.Schema.Type<
  typeof UserActivityCorrespondenceGameSchema
>

export const UserActivityFollowListSchema = Schema.Struct({
  ids: Schema.Array(Schema.String),
  nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type UserActivityFollowList = Schema.Schema.Type<typeof UserActivityFollowListSchema>

export const UserActivitySchema = Schema.Struct({
  interval: Schema.Struct({
    start: Schema.Number.check(Schema.isInt()),
    end: Schema.Number.check(Schema.isInt()),
  }),
  games: Schema.optionalKey(
    Schema.Struct({
      chess960: Schema.optionalKey(UserActivityScoreSchema),
      atomic: Schema.optionalKey(UserActivityScoreSchema),
      racingKings: Schema.optionalKey(UserActivityScoreSchema),
      ultraBullet: Schema.optionalKey(UserActivityScoreSchema),
      blitz: Schema.optionalKey(UserActivityScoreSchema),
      kingOfTheHill: Schema.optionalKey(UserActivityScoreSchema),
      bullet: Schema.optionalKey(UserActivityScoreSchema),
      correspondence: Schema.optionalKey(UserActivityScoreSchema),
      horde: Schema.optionalKey(UserActivityScoreSchema),
      puzzle: Schema.optionalKey(UserActivityScoreSchema),
      classical: Schema.optionalKey(UserActivityScoreSchema),
      rapid: Schema.optionalKey(UserActivityScoreSchema),
    }),
  ),
  puzzles: Schema.optionalKey(
    Schema.Struct({ score: Schema.optionalKey(UserActivityScoreSchema) }),
  ),
  storm: Schema.optionalKey(PuzzleModePerfSchema),
  racer: Schema.optionalKey(PuzzleModePerfSchema),
  streak: Schema.optionalKey(PuzzleModePerfSchema),
  tournaments: Schema.optionalKey(
    Schema.Struct({
      nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      best: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            tournament: Schema.Struct({ id: Schema.String, name: Schema.String }),
            nbGames: Schema.Number.check(Schema.isInt()),
            score: Schema.Number.check(Schema.isInt()),
            rank: Schema.Number.check(Schema.isInt()),
            rankPercent: Schema.Number.check(Schema.isInt()),
          }),
        ),
      ),
    }),
  ),
  practice: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        url: Schema.String,
        name: Schema.String,
        nbPositions: Schema.Number.check(Schema.isInt()),
      }),
    ),
  ),
  simuls: Schema.optionalKey(Schema.Array(Schema.String)),
  correspondenceMoves: Schema.optionalKey(
    Schema.Struct({
      nb: Schema.Number.check(Schema.isInt()),
      games: Schema.Array(UserActivityCorrespondenceGameSchema),
    }),
  ),
  correspondenceEnds: Schema.optionalKey(
    Schema.Struct({
      correspondence: Schema.Struct({
        score: UserActivityScoreSchema,
        games: Schema.Array(UserActivityCorrespondenceGameSchema),
      }),
    }),
  ),
  follows: Schema.optionalKey(
    Schema.Struct({
      in: Schema.optionalKey(UserActivityFollowListSchema),
      out: Schema.optionalKey(UserActivityFollowListSchema),
    }),
  ),
  studies: Schema.optionalKey(
    Schema.Array(Schema.Struct({ id: Schema.String, name: Schema.String })),
  ),
  teams: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        name: Schema.String,
        flair: Schema.optionalKey(FlairSchema),
      }),
    ),
  ),
  posts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        topicUrl: Schema.String,
        topicName: Schema.String,
        posts: Schema.Array(Schema.Struct({ url: Schema.String, text: Schema.String })),
      }),
    ),
  ),
  patron: Schema.optionalKey(Schema.Struct({ months: Schema.Number.check(Schema.isInt()) })),
  stream: Schema.optionalKey(Schema.Boolean),
})

export type UserActivity = Schema.Schema.Type<typeof UserActivitySchema>

export const PuzzleAndGameSchema = Schema.Struct({
  game: Schema.StructWithRest(
    Schema.Struct({
      clock: Schema.String,
      id: Schema.String,
      perf: Schema.Struct({ key: PerfTypeSchema, name: Schema.String }),
      pgn: Schema.String,
      players: Schema.Array(
        Schema.Struct({
          color: GameColorSchema,
          flair: Schema.optionalKey(FlairSchema),
          id: Schema.String,
          name: Schema.String,
          patron: Schema.optionalKey(PatronSchema),
          patronColor: Schema.optionalKey(PatronColorSchema),
          rating: Schema.Number.check(Schema.isInt()),
          title: Schema.optionalKey(TitleSchema),
        }),
      ).check(Schema.isBetweenLength(2, 2)),
      rated: Schema.Boolean,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['clock', 'id', 'perf', 'pgn', 'players', 'rated'].includes(key),
      ),
    ),
  ),
  puzzle: Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String,
      initialPly: Schema.Number.check(Schema.isInt()),
      plays: Schema.Number.check(Schema.isInt()),
      rating: Schema.Number.check(Schema.isInt()),
      fen: Schema.optionalKey(Schema.String),
      lastMove: Schema.optionalKey(
        Schema.String.annotate({ description: 'In UCI format, e.g. "e2e4"' }),
      ),
      solution: Schema.Array(Schema.String),
      themes: Schema.Array(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'initialPly', 'plays', 'rating', 'fen', 'lastMove', 'solution', 'themes'].includes(
          key,
        ),
      ),
    ),
  ),
})

export type PuzzleAndGame = Schema.Schema.Type<typeof PuzzleAndGameSchema>

export const PuzzleGlickoSchema = Schema.Struct({
  rating: Schema.optionalKey(Schema.Number),
  deviation: Schema.optionalKey(Schema.Number),
  provisional: Schema.optionalKey(Schema.Boolean),
})

export type PuzzleGlicko = Schema.Schema.Type<typeof PuzzleGlickoSchema>

export const PuzzleBatchSelectSchema = Schema.Struct({
  puzzles: Schema.optionalKey(Schema.Array(PuzzleAndGameSchema)),
  glicko: Schema.optionalKey(PuzzleGlickoSchema),
})

export type PuzzleBatchSelect = Schema.Schema.Type<typeof PuzzleBatchSelectSchema>

export const PuzzleBatchSolveRequestSchema = Schema.Struct({
  solutions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        win: Schema.optionalKey(Schema.Boolean),
        rated: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
})

export type PuzzleBatchSolveRequest = Schema.Schema.Type<typeof PuzzleBatchSolveRequestSchema>

export const PuzzleBatchSolveResponseSchema = Schema.Struct({
  puzzles: Schema.optionalKey(Schema.Array(PuzzleAndGameSchema)),
  glicko: Schema.optionalKey(PuzzleGlickoSchema),
  rounds: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        win: Schema.optionalKey(Schema.Boolean),
        ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
})

export type PuzzleBatchSolveResponse = Schema.Schema.Type<typeof PuzzleBatchSolveResponseSchema>

export const PuzzleActivitySchema = Schema.Struct({
  date: Schema.Number.check(Schema.isInt()),
  puzzle: Schema.Struct({
    fen: Schema.String,
    id: Schema.String,
    lastMove: Schema.String,
    plays: Schema.Number.check(Schema.isInt()),
    rating: Schema.Number.check(Schema.isInt()),
    solution: Schema.Array(Schema.String),
    themes: Schema.Array(Schema.String),
  }),
  win: Schema.Boolean,
})

export type PuzzleActivity = Schema.Schema.Type<typeof PuzzleActivitySchema>

export const PuzzleReplaySchema = Schema.Struct({
  replay: Schema.Struct({
    days: Schema.Number.check(Schema.isInt()),
    theme: Schema.String,
    nb: Schema.Number.check(Schema.isInt()),
    remaining: Schema.Array(Schema.String),
  }),
  angle: Schema.Struct({ key: Schema.String, name: Schema.String, desc: Schema.String }),
})

export type PuzzleReplay = Schema.Schema.Type<typeof PuzzleReplaySchema>

export const PuzzlePerformanceSchema = Schema.Struct({
  firstWins: Schema.Number.check(Schema.isInt()),
  nb: Schema.Number.check(Schema.isInt()),
  performance: Schema.Number.check(Schema.isInt()),
  puzzleRatingAvg: Schema.Number.check(Schema.isInt()),
  replayWins: Schema.Number.check(Schema.isInt()),
})

export type PuzzlePerformance = Schema.Schema.Type<typeof PuzzlePerformanceSchema>

export const PuzzleDashboardSchema = Schema.Struct({
  days: Schema.Number.check(Schema.isInt()),
  global: PuzzlePerformanceSchema,
  themes: Schema.Record(
    Schema.String,
    Schema.Struct({ results: PuzzlePerformanceSchema, theme: Schema.String }),
  ),
})

export type PuzzleDashboard = Schema.Schema.Type<typeof PuzzleDashboardSchema>

export const PuzzleStormDashboardSchema = Schema.Struct({
  days: Schema.Array(
    Schema.Struct({
      _id: Schema.String,
      combo: Schema.Number.check(Schema.isInt()),
      errors: Schema.Number.check(Schema.isInt()),
      highest: Schema.Number.check(Schema.isInt()),
      moves: Schema.Number.check(Schema.isInt()),
      runs: Schema.Number.check(Schema.isInt()),
      score: Schema.Number.check(Schema.isInt()),
      time: Schema.Number.check(Schema.isInt()),
    }),
  ),
  high: Schema.Struct({
    allTime: Schema.Number.check(Schema.isInt()),
    day: Schema.Number.check(Schema.isInt()),
    month: Schema.Number.check(Schema.isInt()),
    week: Schema.Number.check(Schema.isInt()),
  }),
})

export type PuzzleStormDashboard = Schema.Schema.Type<typeof PuzzleStormDashboardSchema>

export const PuzzleRacerSchema = Schema.Struct({
  id: Schema.String,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})

export type PuzzleRacer = Schema.Schema.Type<typeof PuzzleRacerSchema>

export const PuzzleRaceResultsSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of the puzzle race' }),
  owner: Schema.String.annotate({ description: 'Owner of the puzzle race' }),
  players: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Player username' }),
      score: Schema.Number.check(Schema.isInt()).annotate({
        description: "Player's current score in the race",
      }),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'User ID. Missing if player is anonymous.' }),
      ),
      flair: Schema.optionalKey(Schema.String.annotate({ description: "User's flair icon" })),
      patron: Schema.optionalKey(PatronSchema),
      patronColor: Schema.optionalKey(PatronColorSchema),
    }),
  ).annotate({ description: 'List of players participating in the race' }),
  puzzles: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Puzzle ID' }),
      fen: Schema.String.annotate({ description: 'X-FEN position of the puzzle' }),
      line: Schema.String.annotate({ description: 'Solution moves sequence' }),
      rating: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Puzzle Glicko2 rating',
      }),
    }),
  ).annotate({ description: 'List of puzzles in the race' }),
  finishesAt: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Timestamp in milliseconds when the race finishes',
  }),
  startsAt: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Timestamp in milliseconds when the race started',
  }),
})

export type PuzzleRaceResults = Schema.Schema.Type<typeof PuzzleRaceResultsSchema>

export const NotFoundSchema = Schema.Struct({ error: Schema.String })

export type NotFound = Schema.Schema.Type<typeof NotFoundSchema>

export const UserPreferencesSchema = Schema.Struct({
  bgImg: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  is3d: Schema.optionalKey(Schema.Boolean),
  theme: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  pieceSet: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  theme3d: Schema.optionalKey(
    Schema.Literals([
      'Black-White-Aluminium',
      'Brushed-Aluminium',
      'China-Blue',
      'China-Green',
      'China-Grey',
      'China-Scarlet',
      'Classic-Blue',
      'Gold-Silver',
      'Light-Wood',
      'Power-Coated',
      'Rosewood',
      'Marble',
      'Wax',
      'Jade',
      'Woodi',
    ]),
  ),
  pieceSet3d: Schema.optionalKey(
    Schema.Literals([
      'Basic',
      'Wood',
      'Metal',
      'RedVBlue',
      'ModernJade',
      'ModernWood',
      'Glass',
      'Trimmed',
      'Experimental',
      'Staunton',
      'CubesAndPi',
    ]),
  ),
  soundSet: Schema.optionalKey(
    Schema.Literals([
      'silent',
      'standard',
      'piano',
      'nes',
      'sfx',
      'futuristic',
      'robot',
      'music',
      'speech',
    ]),
  ),
  blindfold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoQueen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = Never, 2 = When premoving, 3 = Always',
    }),
  ),
  autoThreefold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Never, 2 = When time remaining < 30 seconds,  3 = Always',
    }),
  ),
  takeback: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = Never, 2 = In casual games only, 3 = Always',
    }),
  ),
  moretime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = Never, 2 = In casual games only, 3 = Always',
    }),
  ),
  clockTenths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Never, 1 = When remaining time less than 10 seconds, 2 = Always',
    }),
  ),
  clockBar: Schema.optionalKey(Schema.Boolean),
  clockSound: Schema.optionalKey(Schema.Boolean),
  premove: Schema.optionalKey(Schema.Boolean),
  animation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = None, 1 = Fast, 2 = Normal, 3 = Slow',
    }),
  ),
  pieceNotation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Chess piece symbol, 1 = KQRBN Letter',
    }),
  ),
  captured: Schema.optionalKey(Schema.Boolean),
  follow: Schema.optionalKey(Schema.Boolean),
  highlight: Schema.optionalKey(Schema.Boolean),
  destination: Schema.optionalKey(Schema.Boolean),
  coords: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = No, 1 = Inside the board, 2 = Outside the board, 3 = All squares',
    }),
  ),
  replay: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  challenge: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  message: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  submitMove: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  confirmResign: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = Confirm resignation and draw offers, 0 = Do not confirm',
    }),
  ),
  insightShare: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  keyboardMove: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 = input moves with the keyboard',
    }),
  ),
  voiceMove: Schema.optionalKey(Schema.Boolean),
  zen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = No, 1 = yes, 2 = in-game only',
    }),
  ),
  ratings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Hide ratings, 1 = Show ratings, 2 = Show ratings except in-game',
    }),
  ),
  moveEvent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rookCastle: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '0 = Move king two squares, 1 = Move king onto rook',
    }),
  ),
  flairs: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Show player flairs' })),
  sayGG: Schema.optionalKey(
    Schema.Literals([0, 1, 2]).annotate({
      description: '0 = No, 1 = When losing, 2 = When losing or drawing',
    }),
  ),
})

export type UserPreferences = Schema.Schema.Type<typeof UserPreferencesSchema>

export const OkSchema = Schema.Struct({ ok: Schema.Boolean })

export type Ok = Schema.Schema.Type<typeof OkSchema>

export const GamePgnSchema = Schema.String

export type GamePgn = Schema.Schema.Type<typeof GamePgnSchema>

export const SpeedSchema = Schema.Literals([
  'ultraBullet',
  'bullet',
  'blitz',
  'rapid',
  'classical',
  'correspondence',
])

export type Speed = Schema.Schema.Type<typeof SpeedSchema>

export const GameStatusNameSchema = Schema.Literals([
  'created',
  'started',
  'aborted',
  'mate',
  'resign',
  'stalemate',
  'timeout',
  'draw',
  'outoftime',
  'cheat',
  'noStart',
  'unknownFinish',
  'insufficientMaterialClaim',
  'variantEnd',
])

export type GameStatusName = Schema.Schema.Type<typeof GameStatusNameSchema>

export const GamePlayerUserSchema = Schema.Struct({
  user: LightUserSchema,
  rating: Schema.Number.check(Schema.isInt()),
  ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  provisional: Schema.optionalKey(Schema.Boolean),
  analysis: Schema.optionalKey(
    Schema.Struct({
      inaccuracy: Schema.Number.check(Schema.isInt()),
      mistake: Schema.Number.check(Schema.isInt()),
      blunder: Schema.Number.check(Schema.isInt()),
      acpl: Schema.Number.check(Schema.isInt()),
      accuracy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      phases: Schema.optionalKey(
        Schema.Struct({
          opening: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          middlegame: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          endgame: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
  team: Schema.optionalKey(Schema.String),
  berserk: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the player berserked. Only present in Arena tournament games.',
    }),
  ),
})

export type GamePlayerUser = Schema.Schema.Type<typeof GamePlayerUserSchema>

export const GamePlayerAiSchema = Schema.Struct({
  aiLevel: Schema.Number.check(Schema.isInt()),
  analysis: Schema.optionalKey(
    Schema.Struct({
      inaccuracy: Schema.Number.check(Schema.isInt()),
      mistake: Schema.Number.check(Schema.isInt()),
      blunder: Schema.Number.check(Schema.isInt()),
      acpl: Schema.Number.check(Schema.isInt()),
      accuracy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
}).annotate({
  description:
    'One side of a game played by the Stockfish AI. AI sides carry the\nstrength level instead of `user` and `rating`.\n',
})

export type GamePlayerAi = Schema.Schema.Type<typeof GamePlayerAiSchema>

export const GamePlayersSchema = Schema.Struct({
  white: Schema.Union([GamePlayerUserSchema, GamePlayerAiSchema]),
  black: Schema.Union([GamePlayerUserSchema, GamePlayerAiSchema]),
})

export type GamePlayers = Schema.Schema.Type<typeof GamePlayersSchema>

export const GameOpeningSchema = Schema.Struct({
  eco: Schema.String,
  name: Schema.String,
  ply: Schema.Number.check(Schema.isInt()),
})

export type GameOpening = Schema.Schema.Type<typeof GameOpeningSchema>

export const GameMoveAnalysisSchema = Schema.Struct({
  eval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Evaluation in centipawns' }),
  ),
  mate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of moves until forced mate',
    }),
  ),
  best: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Best move in UCI notation (only if played move was inaccurate)',
    }),
  ),
  variation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Best variation in SAN notation (only if played move was inaccurate)',
    }),
  ),
  judgment: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.Literals(['Inaccuracy', 'Mistake', 'Blunder'])),
      comment: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Judgment annotation (only if played move was inaccurate)' }),
  ),
})

export type GameMoveAnalysis = Schema.Schema.Type<typeof GameMoveAnalysisSchema>

export const GameJsonSchema = Schema.Struct({
  id: Schema.String,
  rated: Schema.Boolean,
  variant: VariantKeySchema,
  speed: SpeedSchema,
  perf: Schema.String,
  createdAt: Schema.Union([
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
    ),
  lastMoveAt: Schema.Union([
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
    ),
  status: GameStatusNameSchema,
  source: Schema.optionalKey(Schema.String),
  players: GamePlayersSchema,
  initialFen: Schema.optionalKey(Schema.String),
  winner: Schema.optionalKey(GameColorSchema),
  opening: Schema.optionalKey(GameOpeningSchema),
  moves: Schema.optionalKey(Schema.String),
  pgn: Schema.optionalKey(Schema.String),
  daysPerTurn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  analysis: Schema.optionalKey(Schema.Array(GameMoveAnalysisSchema)),
  arenaTour: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'The arena tournament the game is from' }),
  ),
  swissTour: Schema.optionalKey(
    Schema.Struct({ id: Schema.optionalKey(Schema.String) }).annotate({
      description: 'The swiss tournament the game is from',
    }),
  ),
  clock: Schema.optionalKey(
    Schema.Struct({
      initial: Schema.Number.check(Schema.isInt()),
      increment: Schema.Number.check(Schema.isInt()),
      totalTime: Schema.Number.check(Schema.isInt()),
    }),
  ),
  clocks: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  division: Schema.optionalKey(
    Schema.Struct({
      middle: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Ply at which the middlegame begins',
        }),
      ),
      end: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Ply at which the endgame begins',
        }),
      ),
    }),
  ),
})

export type GameJson = Schema.Schema.Type<typeof GameJsonSchema>

export const SpectatorGameChatSchema = Schema.Struct({
  lines: Schema.Array(Schema.Struct({ text: Schema.String, user: Schema.String })),
})

export type SpectatorGameChat = Schema.Schema.Type<typeof SpectatorGameChatSchema>

export const GameStatusIdSchema = Schema.Literals([
  10, 20, 25, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 60,
])

export type GameStatusId = Schema.Schema.Type<typeof GameStatusIdSchema>

export const GameStreamGameSchema = Schema.Struct({
  id: Schema.String,
  rated: Schema.optionalKey(Schema.Boolean),
  variant: Schema.optionalKey(VariantKeySchema),
  speed: Schema.optionalKey(SpeedSchema),
  perf: Schema.optionalKey(PerfTypeSchema),
  createdAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(GameStatusIdSchema),
  statusName: Schema.optionalKey(GameStatusNameSchema),
  clock: Schema.optionalKey(
    Schema.Struct({
      initial: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      increment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      totalTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  players: Schema.optionalKey(
    Schema.Struct({
      white: Schema.optionalKey(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provisional: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      black: Schema.optionalKey(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provisional: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  winner: Schema.optionalKey(GameColorSchema),
})

export type GameStreamGame = Schema.Schema.Type<typeof GameStreamGameSchema>

export const GameStreamSchema = Schema.Array(GameStreamGameSchema)

export type GameStream = Schema.Schema.Type<typeof GameStreamSchema>

export const GameSourceSchema = Schema.Literals([
  'lobby',
  'friend',
  'ai',
  'api',
  'tournament',
  'position',
  'import',
  'importlive',
  'simul',
  'relay',
  'pool',
  'arena',
  'swiss',
])

export type GameSource = Schema.Schema.Type<typeof GameSourceSchema>

export const GameStatusSchema = Schema.Struct({
  id: GameStatusIdSchema,
  name: GameStatusNameSchema,
})

export type GameStatus = Schema.Schema.Type<typeof GameStatusSchema>

export const VariantSchema = Schema.Struct({
  key: VariantKeySchema,
  name: Schema.String,
  short: Schema.optionalKey(Schema.String),
})

export type Variant = Schema.Schema.Type<typeof VariantSchema>

export const MoveStreamEntrySchema = Schema.Union([
  Schema.Struct({
    id: Schema.String,
    variant: Schema.optionalKey(VariantSchema),
    speed: Schema.optionalKey(SpeedSchema),
    perf: Schema.optionalKey(PerfTypeSchema),
    rated: Schema.optionalKey(Schema.Boolean),
    initialFen: Schema.optionalKey(Schema.String),
    fen: Schema.optionalKey(Schema.String),
    player: Schema.optionalKey(GameColorSchema),
    turns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    startedAtTurn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    source: Schema.optionalKey(GameSourceSchema),
    status: Schema.optionalKey(GameStatusSchema),
    createdAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    lastMove: Schema.optionalKey(Schema.String),
    players: Schema.optionalKey(GamePlayersSchema),
  }),
  Schema.Struct({
    fen: Schema.String,
    lm: Schema.optionalKey(Schema.String),
    wc: Schema.Number.check(Schema.isInt()),
    bc: Schema.Number.check(Schema.isInt()),
  }),
])

export type MoveStreamEntry = Schema.Schema.Type<typeof MoveStreamEntrySchema>

export const MoveStreamSchema = Schema.Array(MoveStreamEntrySchema)

export type MoveStream = Schema.Schema.Type<typeof MoveStreamSchema>

export const TvGameSchema = Schema.Struct({
  user: LightUserSchema,
  rating: Schema.Number.check(Schema.isInt()),
  gameId: Schema.String,
  color: GameColorSchema,
})

export type TvGame = Schema.Schema.Type<typeof TvGameSchema>

export const TvFeedFeaturedSchema = Schema.Struct({
  t: Schema.Literal('featured').annotate({
    description:
      'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
  }),
  d: Schema.Struct({
    id: Schema.String.annotate({ description: 'The game ID' }),
    orientation: GameColorSchema,
    players: Schema.Array(
      Schema.Struct({
        color: GameColorSchema,
        user: LightUserSchema,
        rating: Schema.Number.check(Schema.isInt()),
        seconds: Schema.Number.check(Schema.isInt()).annotate({
          description: "The player's remaining time in seconds",
        }),
      }),
    ).check(Schema.isBetweenLength(2, 2)),
    fen: Schema.String.annotate({ description: 'The X-FEN of the current position' }),
  }).annotate({ description: 'The data of the message' }),
})

export type TvFeedFeatured = Schema.Schema.Type<typeof TvFeedFeaturedSchema>

export const TvFeedFenSchema = Schema.Struct({
  t: Schema.Literal('fen').annotate({
    description:
      'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
  }),
  d: Schema.Struct({
    fen: Schema.String.annotate({ description: 'The X-FEN of the current position' }),
    lm: Schema.String.annotate({
      description:
        'The last move in UCI format (King to rook for Chess960-compatible\ncastling notation)\n',
    }),
    wc: Schema.Number.check(Schema.isInt()).annotate({ description: "White's clock in seconds" }),
    bc: Schema.Number.check(Schema.isInt()).annotate({ description: "Black's clock in seconds" }),
  }).annotate({ description: 'The data of the message' }),
})

export type TvFeedFen = Schema.Schema.Type<typeof TvFeedFenSchema>

export const TvFeedSchema = Schema.Union([TvFeedFeaturedSchema, TvFeedFenSchema])

export type TvFeed = Schema.Schema.Type<typeof TvFeedSchema>

export const ClockSchema = Schema.Struct({
  limit: Schema.Number.check(Schema.isInt()),
  increment: Schema.Number.check(Schema.isInt()),
})

export type Clock = Schema.Schema.Type<typeof ClockSchema>

export const ArenaStatusSchema = Schema.Literals([10, 20, 30]).annotate({
  description: '10: created, 20: started, 30: finished\n',
})

export type ArenaStatus = Schema.Schema.Type<typeof ArenaStatusSchema>

export const ArenaPerfSchema = Schema.Struct({
  key: PerfTypeSchema,
  name: Schema.String,
  position: Schema.Number.check(Schema.isInt()),
  icon: Schema.optionalKey(Schema.String),
})

export type ArenaPerf = Schema.Schema.Type<typeof ArenaPerfSchema>

export const ArenaRatingObjSchema = Schema.Struct({
  perf: Schema.optionalKey(PerfTypeSchema),
  rating: Schema.Number.check(Schema.isInt()),
})

export type ArenaRatingObj = Schema.Schema.Type<typeof ArenaRatingObjSchema>

export const ArenaPositionSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      eco: Schema.String,
      name: Schema.String,
      fen: Schema.String,
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['eco', 'name', 'fen', 'url'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ name: Schema.Literal('Custom position'), fen: Schema.String }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'fen'].includes(key))),
  ),
])

export type ArenaPosition = Schema.Schema.Type<typeof ArenaPositionSchema>

export const ArenaTournamentSchema = Schema.Struct({
  id: Schema.String,
  createdBy: Schema.String,
  system: Schema.Literal('arena'),
  minutes: Schema.Number.check(Schema.isInt()),
  clock: ClockSchema,
  rated: Schema.Boolean,
  fullName: Schema.String,
  nbPlayers: Schema.Number.check(Schema.isInt()),
  variant: VariantSchema,
  startsAt: Schema.Union([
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
    ),
  finishesAt: Schema.Union([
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
    ),
  status: ArenaStatusSchema,
  perf: ArenaPerfSchema,
  secondsToStart: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hasMaxRating: Schema.optionalKey(Schema.Boolean),
  maxRating: Schema.optionalKey(ArenaRatingObjSchema),
  minRating: Schema.optionalKey(ArenaRatingObjSchema),
  minRatedGames: Schema.optionalKey(
    Schema.Struct({ nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
  ),
  botsAllowed: Schema.optionalKey(Schema.Boolean),
  minAccountAgeInDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  onlyTitled: Schema.optionalKey(Schema.Boolean),
  teamMember: Schema.optionalKey(Schema.String),
  private: Schema.optionalKey(Schema.Boolean),
  position: Schema.optionalKey(ArenaPositionSchema),
  schedule: Schema.optionalKey(
    Schema.Struct({
      freq: Schema.optionalKey(Schema.String),
      speed: Schema.optionalKey(Schema.String),
    }),
  ),
  teamBattle: Schema.optionalKey(
    Schema.Struct({
      teams: Schema.optionalKey(Schema.Array(Schema.String)),
      nbLeaders: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  winner: Schema.optionalKey(LightUserSchema),
})

export type ArenaTournament = Schema.Schema.Type<typeof ArenaTournamentSchema>

export const ArenaTournamentsSchema = Schema.Struct({
  created: Schema.Array(ArenaTournamentSchema),
  started: Schema.Array(ArenaTournamentSchema),
  finished: Schema.Array(ArenaTournamentSchema),
})

export type ArenaTournaments = Schema.Schema.Type<typeof ArenaTournamentsSchema>

export const FromPositionFENSchema = Schema.String.pipe(
  Schema.withDecodingDefault(
    Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
  ),
).annotate({
  description:
    'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
})

export type FromPositionFEN = Schema.Schema.Type<typeof FromPositionFENSchema>

export const VerdictSchema = Schema.Struct({ condition: Schema.String, verdict: Schema.String })

export type Verdict = Schema.Schema.Type<typeof VerdictSchema>

export const VerdictsSchema = Schema.Struct({
  accepted: Schema.Boolean,
  list: Schema.Array(VerdictSchema),
})

export type Verdicts = Schema.Schema.Type<typeof VerdictsSchema>

export const ArenaSheetSchema = Schema.Struct({
  scores: Schema.String,
  fire: Schema.optionalKey(Schema.Boolean),
})

export type ArenaSheet = Schema.Schema.Type<typeof ArenaSheetSchema>

export const ArenaTournamentFullSchema = Schema.Struct({
  id: Schema.String,
  fullName: Schema.String,
  rated: Schema.optionalKey(Schema.Boolean),
  spotlight: Schema.optionalKey(Schema.Struct({ headline: Schema.optionalKey(Schema.String) })),
  berserkable: Schema.optionalKey(Schema.Boolean),
  onlyTitled: Schema.optionalKey(Schema.Boolean),
  clock: ClockSchema,
  minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  createdBy: Schema.optionalKey(Schema.String),
  system: Schema.optionalKey(Schema.String),
  secondsToStart: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  secondsToFinish: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  isFinished: Schema.optionalKey(Schema.Boolean),
  isRecentlyFinished: Schema.optionalKey(Schema.Boolean),
  pairingsClosed: Schema.optionalKey(Schema.Boolean),
  startsAt: Schema.optionalKey(Schema.String),
  nbPlayers: Schema.Number.check(Schema.isInt()),
  verdicts: Schema.optionalKey(VerdictsSchema),
  quote: Schema.optionalKey(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'The quote displayed on the tournament page' }),
  ),
  greatPlayer: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  allowList: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of usernames allowed to join the tournament',
    }),
  ),
  hasMaxRating: Schema.optionalKey(Schema.Boolean),
  maxRating: Schema.optionalKey(ArenaRatingObjSchema),
  minRating: Schema.optionalKey(ArenaRatingObjSchema),
  minRatedGames: Schema.optionalKey(
    Schema.Struct({ nb: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
  ),
  botsAllowed: Schema.optionalKey(Schema.Boolean),
  minAccountAgeInDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  perf: Schema.optionalKey(
    Schema.Struct({ icon: Schema.String, key: Schema.String, name: Schema.String }),
  ),
  schedule: Schema.optionalKey(Schema.Struct({ freq: Schema.String, speed: Schema.String })),
  description: Schema.optionalKey(Schema.String),
  variant: Schema.optionalKey(Schema.String),
  duels: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        p: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              n: Schema.optionalKey(Schema.String),
              r: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              k: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ).check(Schema.isBetweenLength(2, 2)),
        ),
      }),
    ),
  ),
  standing: Schema.optionalKey(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      players: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(TitleSchema),
            patron: Schema.optionalKey(PatronSchema),
            patronColor: Schema.optionalKey(PatronColorSchema),
            flair: Schema.optionalKey(FlairSchema),
            rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            sheet: Schema.optionalKey(ArenaSheetSchema),
            realName: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
  featured: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      fen: Schema.optionalKey(Schema.String),
      orientation: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(Schema.String),
      lastMove: Schema.optionalKey(Schema.String),
      white: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      black: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      c: Schema.optionalKey(
        Schema.Struct({
          white: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "white's clock in seconds",
            }),
          ),
          black: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "black's clock in seconds",
            }),
          ),
        }),
      ),
    }),
  ),
  podium: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(TitleSchema),
        patron: Schema.optionalKey(PatronSchema),
        patronColor: Schema.optionalKey(PatronColorSchema),
        flair: Schema.optionalKey(FlairSchema),
        rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        nb: Schema.optionalKey(
          Schema.Struct({
            game: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            berserk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        performance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  stats: Schema.optionalKey(
    Schema.Struct({
      games: Schema.Number.check(Schema.isInt()),
      moves: Schema.Number.check(Schema.isInt()),
      whiteWins: Schema.Number.check(Schema.isInt()),
      blackWins: Schema.Number.check(Schema.isInt()),
      draws: Schema.Number.check(Schema.isInt()),
      berserks: Schema.Number.check(Schema.isInt()),
      averageRating: Schema.Number.check(Schema.isInt()),
    }),
  ),
  myUsername: Schema.optionalKey(Schema.String),
})

export type ArenaTournamentFull = Schema.Schema.Type<typeof ArenaTournamentFullSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'The cause of the error.' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ArenaTournamentPlayerSchema = Schema.Struct({
  games: Schema.Number.check(Schema.isInt()),
  score: Schema.Number.check(Schema.isInt()),
  rank: Schema.Number.check(Schema.isInt()),
  performance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ArenaTournamentPlayer = Schema.Schema.Type<typeof ArenaTournamentPlayerSchema>

export const ArenaTournamentPlayedSchema = Schema.Struct({
  tournament: ArenaTournamentSchema,
  player: ArenaTournamentPlayerSchema,
})

export type ArenaTournamentPlayed = Schema.Schema.Type<typeof ArenaTournamentPlayedSchema>

export const SwissFromPositionFENSchema = Schema.String.pipe(
  Schema.withDecodingDefault(
    Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
  ),
).annotate({
  description:
    'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
})

export type SwissFromPositionFEN = Schema.Schema.Type<typeof SwissFromPositionFENSchema>

export const SwissStatusSchema = Schema.Literals(['created', 'started', 'finished']).annotate({
  description: 'The current state of the swiss tournament',
})

export type SwissStatus = Schema.Schema.Type<typeof SwissStatusSchema>

export const SwissTournamentSchema = Schema.Struct({
  id: Schema.String,
  createdBy: Schema.String,
  startsAt: Schema.String,
  name: Schema.String,
  clock: Schema.Struct({ limit: Schema.Number, increment: Schema.Number }),
  variant: Schema.String,
  round: Schema.Number,
  nbRounds: Schema.Number,
  nbPlayers: Schema.Number,
  nbOngoing: Schema.Number,
  status: SwissStatusSchema,
  stats: Schema.optionalKey(
    Schema.Struct({
      games: Schema.Number,
      whiteWins: Schema.Number,
      blackWins: Schema.Number,
      draws: Schema.Number,
      byes: Schema.Number,
      absences: Schema.Number,
      averageRating: Schema.Number,
    }),
  ),
  rated: Schema.Boolean,
  verdicts: VerdictsSchema,
  nextRound: Schema.optionalKey(
    Schema.Struct({
      at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      in: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of seconds until the next round starts.',
        }),
      ),
    }),
  ),
})

export type SwissTournament = Schema.Schema.Type<typeof SwissTournamentSchema>

export const SwissUnauthorisedEditSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
})

export type SwissUnauthorisedEdit = Schema.Schema.Type<typeof SwissUnauthorisedEditSchema>

export const StudyPgnSchema = Schema.String

export type StudyPgn = Schema.Schema.Type<typeof StudyPgnSchema>

export const StudyUserSelectionSchema = Schema.Literals([
  'nobody',
  'owner',
  'contributor',
  'member',
  'everyone',
])

export type StudyUserSelection = Schema.Schema.Type<typeof StudyUserSelectionSchema>

export const StudyImportPgnChaptersSchema = Schema.Struct({
  chapters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The chapter ID' })),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'The chapter name' })),
        players: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'The player name' }),
              ),
              rating: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'The player rating' }),
              ),
            }),
          ).check(Schema.isBetweenLength(2, 2)),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ description: 'The chapter status' })),
      }),
    ),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An error message, if some of the games could not be imported.',
    }),
  ),
})

export type StudyImportPgnChapters = Schema.Schema.Type<typeof StudyImportPgnChaptersSchema>

export const StudyMetadataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The study ID' }),
  name: Schema.String.annotate({ description: 'The study name' }),
  createdAt: Schema.Union([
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
    .annotate({ description: 'The study creation date' }),
  updatedAt: Schema.Union([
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
    .annotate({ description: 'The study last update date' }),
  topics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of topics for the study' }),
  ),
})

export type StudyMetadata = Schema.Schema.Type<typeof StudyMetadataSchema>

export const FideTimeControlSchema = Schema.Literals(['standard', 'rapid', 'blitz']).annotate({
  description: 'FIDE rating category\n',
})

export type FideTimeControl = Schema.Schema.Type<typeof FideTimeControlSchema>

export const BroadcastTourInfoSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'Tournament format.\nExample: `"8-player round-robin" or "5-round Swiss"`\n',
    }),
  ),
  tc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time control.\nExample: `"Classical" or "Rapid" or "Rapid & Blitz"`\n',
    }),
  ),
  fideTC: Schema.optionalKey(FideTimeControlSchema),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timezone of the tournament. Example: `America/New_York`.\nSee [list of possible timezone identifiers](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) for more.\n',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'Tournament location' }),
  ),
  players: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'Mentioning up to 4 of the best players participating.\n' }),
  ),
  website: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Official website. External website URL',
    }),
  ),
  standings: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Official standings website. External website URL, e.g. chess-results.com, info64.org\n',
    }),
  ),
  regulations: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'External URL to the official tournament regulations.\n',
    }),
  ),
}).annotate({ description: 'Additional display information about the tournament' })

export type BroadcastTourInfo = Schema.Schema.Type<typeof BroadcastTourInfoSchema>

export const BroadcastTourSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  slug: Schema.String,
  createdAt: Schema.Number.check(Schema.isInt()),
  dates: Schema.optionalKey(
    Schema.Array(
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
        ),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(2))
      .annotate({
        description: 'Start and end dates of the tournament, as Unix timestamps in milliseconds',
      }),
  ),
  info: Schema.optionalKey(BroadcastTourInfoSchema),
  tier: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Used to designate featured tournaments on Lichess',
    }),
  ),
  image: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full tournament description in markdown format, or in HTML if the html=1 query parameter is set.',
    }),
  ),
  teamTable: Schema.optionalKey(Schema.Boolean),
  showTeamScores: Schema.optionalKey(Schema.Boolean),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  communityOwner: Schema.optionalKey(LightUserSchema),
})

export type BroadcastTour = Schema.Schema.Type<typeof BroadcastTourSchema>

export const BroadcastCustomPointsSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(10),
)

export type BroadcastCustomPoints = Schema.Schema.Type<typeof BroadcastCustomPointsSchema>

export const BroadcastCustomPointsPerColorSchema = Schema.Struct({
  win: BroadcastCustomPointsSchema,
  draw: BroadcastCustomPointsSchema,
})

export type BroadcastCustomPointsPerColor = Schema.Schema.Type<
  typeof BroadcastCustomPointsPerColorSchema
>

export const BroadcastCustomScoringSchema = Schema.Struct({
  white: BroadcastCustomPointsPerColorSchema,
  black: BroadcastCustomPointsPerColorSchema,
}).annotate({ description: 'Scoring overrides for wins or draws.' })

export type BroadcastCustomScoring = Schema.Schema.Type<typeof BroadcastCustomScoringSchema>

export const BroadcastRoundInfoSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  slug: Schema.String,
  createdAt: Schema.optionalKey(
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
      ),
  ),
  ongoing: Schema.optionalKey(Schema.Boolean),
  startsAt: Schema.optionalKey(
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
      ),
  ),
  startsAfterPrevious: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The start date/time is unknown and the round will start automatically when the previous round completes',
    }),
  ),
  finishedAt: Schema.optionalKey(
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
      ),
  ),
  finished: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use finishedAt instead', jsonSchemaDeprecated: true }),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  rated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the round is used for rating calculations' }),
  ),
  customScoring: Schema.optionalKey(BroadcastCustomScoringSchema),
})

export type BroadcastRoundInfo = Schema.Schema.Type<typeof BroadcastRoundInfoSchema>

export const BroadcastPhotosSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    small: Schema.String.annotate({
      description: 'URL of a small (100x100) thumbnail of the photo',
    }),
    medium: Schema.String.annotate({
      description: 'URL of a medium (500x500) version of the photo',
    }),
    credit: Schema.optionalKey(
      Schema.String.annotate({
        description: 'If set, then you should make it appear next to the photo',
      }),
    ),
  }),
).annotate({ description: 'Photos of players, when available. The object keys are FIDE IDs' })

export type BroadcastPhotos = Schema.Schema.Type<typeof BroadcastPhotosSchema>

export const BroadcastWithRoundsSchema = Schema.Struct({
  tour: BroadcastTourSchema,
  group: Schema.optionalKey(Schema.String),
  rounds: Schema.Array(BroadcastRoundInfoSchema),
  defaultRoundId: Schema.optionalKey(Schema.String),
  photos: Schema.optionalKey(BroadcastPhotosSchema),
})

export type BroadcastWithRounds = Schema.Schema.Type<typeof BroadcastWithRoundsSchema>

export const BroadcastWithLastRoundSchema = Schema.Struct({
  group: Schema.optionalKey(Schema.String),
  tour: Schema.optionalKey(BroadcastTourSchema),
  round: Schema.optionalKey(BroadcastRoundInfoSchema),
})

export type BroadcastWithLastRound = Schema.Schema.Type<typeof BroadcastWithLastRoundSchema>

export const BroadcastTopSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Array(BroadcastWithLastRoundSchema)),
  upcoming: Schema.optionalKey(
    Schema.Array(BroadcastWithLastRoundSchema)
      .check(Schema.isBetweenLength(0, 0))
      .annotate({ jsonSchemaDeprecated: true }),
  ),
  past: Schema.optionalKey(
    Schema.Struct({
      currentPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      maxPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      currentPageResults: Schema.optionalKey(Schema.Array(BroadcastWithLastRoundSchema)),
      previousPage: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
      nextPage: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    }),
  ),
})

export type BroadcastTop = Schema.Schema.Type<typeof BroadcastTopSchema>

export const BroadcastByUserSchema = Schema.Struct({ tour: BroadcastTourSchema })

export type BroadcastByUser = Schema.Schema.Type<typeof BroadcastByUserSchema>

export const BroadcastTiebreakExtendedCodeSchema = Schema.Literals([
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
]).annotate({ description: 'Extended tiebreak code' })

export type BroadcastTiebreakExtendedCode = Schema.Schema.Type<
  typeof BroadcastTiebreakExtendedCodeSchema
>

export const BroadcastFormSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({ description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n' }),
  info: Schema.optionalKey(BroadcastTourInfoSchema),
  markdown: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20000, {
        expected: 'a string of at most 20000 characters',
      }),
    ).annotate({
      description: 'Optional long description of the broadcast. Markdown is supported.\n',
    }),
  ),
  showScores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Show players scores based on game results\n',
  }),
  showRatingDiffs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "Show player's rating diffs\n",
  }),
  teamTable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
  }),
  visibility: Schema.Literals(['public', 'unlisted', 'private'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('public')))
    .annotate({
      description:
        'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
    }),
  players: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
    }),
  ),
  teams: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
    }),
  ),
  tier: Schema.optionalKey(
    Schema.Literals([3, 4, 5]).annotate({
      description:
        'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
    }),
  ),
  tiebreaks: Schema.optionalKey(
    Schema.Array(BroadcastTiebreakExtendedCodeSchema).check(Schema.isMaxLength(5)),
  ),
  grouping: Schema.optionalKey(
    Schema.Struct({
      info: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the group',
              jsonSchemaExamples: ['Chess Olympiad | Open'],
            }),
          ),
          tours: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A linebreak separated list of tournament IDs to group together.\n',
              jsonSchemaExamples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
            }),
          ),
        }),
      ),
      scoreGroups: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description:
              'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
            jsonSchemaExamples: ['wYigbpXq,M5YHvpOX'],
          }),
        )
          .check(Schema.isMaxLength(10))
          .annotate({
            description:
              "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
          }),
      ),
    }).annotate({ description: 'Group this broadcast along with others\n' }),
  ),
})

export type BroadcastForm = Schema.Schema.Type<typeof BroadcastFormSchema>

export const BroadcastGroupTourSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  active: Schema.Boolean,
  live: Schema.Boolean,
})

export type BroadcastGroupTour = Schema.Schema.Type<typeof BroadcastGroupTourSchema>

export const BroadcastGroupSchema = Schema.Struct({
  id: Schema.String,
  slug: Schema.String,
  name: Schema.String,
  tours: Schema.Array(BroadcastGroupTourSchema),
})

export type BroadcastGroup = Schema.Schema.Type<typeof BroadcastGroupSchema>

export const BroadcastWithRoundsAndFullGroupSchema = Schema.Struct({
  tour: BroadcastTourSchema,
  group: Schema.optionalKey(BroadcastGroupSchema),
  rounds: Schema.Array(BroadcastRoundInfoSchema),
  defaultRoundId: Schema.optionalKey(Schema.String),
  photos: Schema.optionalKey(BroadcastPhotosSchema),
})

export type BroadcastWithRoundsAndFullGroup = Schema.Schema.Type<
  typeof BroadcastWithRoundsAndFullGroupSchema
>

export const BroadcastPlayerWithFedSchema = Schema.Struct({
  name: Schema.String,
  title: Schema.optionalKey(TitleSchema),
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  fideId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  team: Schema.optionalKey(Schema.String),
  fed: Schema.optionalKey(Schema.String),
})

export type BroadcastPlayerWithFed = Schema.Schema.Type<typeof BroadcastPlayerWithFedSchema>

export const StatByFideTCSchema = Schema.Struct({
  standard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rapid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  blitz: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type StatByFideTC = Schema.Schema.Type<typeof StatByFideTCSchema>

export const BroadcastPlayerPerformanceSchema = Schema.Record(
  Schema.String,
  Schema.Struct({ rating: Schema.Number.check(Schema.isInt()), isUncertain: Schema.Boolean }),
)

export type BroadcastPlayerPerformance = Schema.Schema.Type<typeof BroadcastPlayerPerformanceSchema>

export const BroadcastPlayerTiebreakSchema = Schema.Struct({
  extendedCode: BroadcastTiebreakExtendedCodeSchema,
  description: Schema.String,
  points: Schema.Number,
})

export type BroadcastPlayerTiebreak = Schema.Schema.Type<typeof BroadcastPlayerTiebreakSchema>

export const BroadcastPlayerEntrySchema = (() => {
  const M0 = BroadcastPlayerWithFedSchema
  const M1 = Schema.Struct({
    score: Schema.optionalKey(Schema.Number),
    played: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    ratingDiffs: Schema.optionalKey(
      StatByFideTCSchema.annotate({ description: 'Rating differences by FIDE time control.\n' }),
    ),
    ratingsMap: Schema.optionalKey(
      StatByFideTCSchema.annotate({
        description: "Player's ratings at the time of the tournament.\n",
      }),
    ),
    performances: Schema.optionalKey(
      BroadcastPlayerPerformanceSchema.annotate({
        description: 'Performance ratings by FIDE time control.\n',
      }),
    ),
    tiebreaks: Schema.optionalKey(
      Schema.Array(BroadcastPlayerTiebreakSchema).check(Schema.isMaxLength(5)),
    ),
    rank: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BroadcastPlayerEntry = Schema.Schema.Type<typeof BroadcastPlayerEntrySchema>

export const BroadcastPointStrSchema = Schema.Literals(['1', '1/2', '0'])

export type BroadcastPointStr = Schema.Schema.Type<typeof BroadcastPointStrSchema>

export const BroadcastGameEntrySchema = Schema.Struct({
  round: Schema.String.annotate({ description: 'ID of the round' }),
  id: Schema.String.annotate({ description: 'The game ID. Analogous to chapterId.' }),
  opponent: BroadcastPlayerWithFedSchema,
  color: GameColorSchema,
  points: Schema.optionalKey(BroadcastPointStrSchema),
  customPoints: Schema.optionalKey(BroadcastCustomPointsSchema),
  ratingDiff: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The change in rating for the player as a result of this game',
    }),
  ),
  fideTC: FideTimeControlSchema,
  ongoing: Schema.optionalKey(Schema.Boolean),
})

export type BroadcastGameEntry = Schema.Schema.Type<typeof BroadcastGameEntrySchema>

export const BroadcastPlayerEntryWithFideAndGamesSchema = (() => {
  const M0 = BroadcastPlayerEntrySchema
  const M1 = Schema.Struct({
    fide: Schema.optionalKey(
      Schema.Struct({
        year: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of birth' }),
        ),
        ratings: Schema.optionalKey(
          StatByFideTCSchema.annotate({
            description: "Player's current ratings from the latest FIDE rating list.",
          }),
        ),
      }),
    ),
    games: Schema.optionalKey(
      Schema.Array(BroadcastGameEntrySchema).annotate({
        description: 'List of games played by the player in the broadcast tournament',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BroadcastPlayerEntryWithFideAndGames = Schema.Schema.Type<
  typeof BroadcastPlayerEntryWithFideAndGamesSchema
>

export const BroadcastTeamPOVMatchEntrySchema = Schema.Struct({
  roundId: Schema.String,
  opponent: Schema.String.annotate({ description: 'The name of the opposing team' }),
  mp: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Match points scored in this match' }),
  ),
  gp: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Game points scored in this match' }),
  ),
  points: Schema.optionalKey(BroadcastPointStrSchema),
})

export type BroadcastTeamPOVMatchEntry = Schema.Schema.Type<typeof BroadcastTeamPOVMatchEntrySchema>

export const BroadcastTeamLeaderboardEntrySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the team' }),
  mp: Schema.Number.annotate({ description: 'Total match points scored' }),
  gp: Schema.Number.annotate({ description: 'Total game points scored' }),
  averageRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The average rating of the team's players",
    }),
  ),
  matches: Schema.Array(BroadcastTeamPOVMatchEntrySchema),
  players: Schema.Array(BroadcastPlayerEntrySchema).annotate({
    description: 'Players who have played for the team and their overall score',
  }),
})

export type BroadcastTeamLeaderboardEntry = Schema.Schema.Type<
  typeof BroadcastTeamLeaderboardEntrySchema
>

export const BroadcastRoundFormNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 80, {
    expected: 'a string of at most 80 characters',
  }),
).annotate({ description: 'Name of the broadcast round.\nExample: `Round 1`\n' })

export type BroadcastRoundFormName = Schema.Schema.Type<typeof BroadcastRoundFormNameSchema>

export const BroadcastRoundFormSchema = Schema.Union([
  Schema.Struct({ name: BroadcastRoundFormNameSchema }),
  Schema.Struct({
    name: BroadcastRoundFormNameSchema,
    syncUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
    }),
    onlyRound: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(999),
      ).annotate({
        description:
          'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
      }),
    ),
    slices: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
      }),
    ),
  }),
  Schema.Struct({
    name: BroadcastRoundFormNameSchema,
    syncUrls: Schema.String.annotate({
      description:
        'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
    }),
    onlyRound: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(999),
      ).annotate({
        description:
          'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
      }),
    ),
    slices: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
      }),
    ),
  }),
  Schema.Struct({
    name: BroadcastRoundFormNameSchema,
    syncIds: Schema.String.annotate({
      description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
    }),
  }),
  Schema.Struct({
    name: BroadcastRoundFormNameSchema,
    syncUsers: Schema.String.annotate({
      description: 'Up to 100 Lichess usernames, separated by spaces\n',
    }),
  }),
]).check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        syncSource: Schema.Literals(['push', 'url', 'urls', 'ids', 'users'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('push')))
          .annotate({ description: 'Where the games come from.\n' }),
        startsAt: Schema.optionalKey(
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1356998400070n),
            )
            .annotate({
              description:
                'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
            }),
        ),
        startsAfterPrevious: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'The start date is unknown, and the round will start automatically when the previous round completes.\n',
        }),
        delay: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(3600),
          ).annotate({
            description:
              "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
          }),
        ),
        status: Schema.Literals(['new', 'started', 'finished'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('new')))
          .annotate({
            description:
              'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
          }),
        rated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: "Whether the round is used when calculating players' rating changes.",
        }),
        customScoring: Schema.optionalKey(BroadcastCustomScoringSchema),
        teamCustomScoring: Schema.optionalKey(
          BroadcastCustomPointsPerColorSchema.annotate({
            description: 'Scoring overrides for a team match win or draw.\n',
          }),
        ),
        period: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2),
            Schema.isLessThanOrEqualTo(60),
          ).annotate({ description: '(Only for Admins) Waiting time for each poll.\n' }),
        ),
      }),
    )(input),
  ),
)

export type BroadcastRoundForm = Schema.Schema.Type<typeof BroadcastRoundFormSchema>

export const BroadcastRoundStudyInfoSchema = Schema.Struct({
  writeable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the currently authenticated user has permission to update the study',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Struct({
      chat: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether chat is enabled for the currently authenticated user',
        }),
      ),
      computer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether engine analysis is enabled for the currently authenticated user',
        }),
      ),
      explorer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the opening explorer + tablebase is enabled for the currently authenticated user',
        }),
      ),
    }),
  ),
})

export type BroadcastRoundStudyInfo = Schema.Schema.Type<typeof BroadcastRoundStudyInfoSchema>

export const BroadcastRoundNewSchema = Schema.Struct({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastRoundNew = Schema.Schema.Type<typeof BroadcastRoundNewSchema>

export const BroadcastRoundGameSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  fen: Schema.optionalKey(Schema.String),
  players: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(TitleSchema),
        rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        fideId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        fed: Schema.optionalKey(Schema.String),
        clock: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  lastMove: Schema.optionalKey(Schema.String),
  check: Schema.optionalKey(Schema.Literals(['+', '#'])),
  thinkTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(
    Schema.Literals(['*', '1-0', '0-1', '½-½']).annotate({ description: 'The result of the game' }),
  ),
})

export type BroadcastRoundGame = Schema.Schema.Type<typeof BroadcastRoundGameSchema>

export const BroadcastRoundSchema = Schema.Struct({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
  games: Schema.Array(BroadcastRoundGameSchema),
  group: Schema.optionalKey(BroadcastGroupSchema),
  isSubscribed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the user making the request is subscribed to the broadcast',
    }),
  ),
  photos: BroadcastPhotosSchema,
})

export type BroadcastRound = Schema.Schema.Type<typeof BroadcastRoundSchema>

export const BroadcastPgnPushTagsSchema = Schema.Record(Schema.String, Schema.String)

export type BroadcastPgnPushTags = Schema.Schema.Type<typeof BroadcastPgnPushTagsSchema>

export const BroadcastPgnPushSchema = Schema.Struct({
  games: Schema.Array(
    Schema.Struct({
      tags: BroadcastPgnPushTagsSchema,
      moves: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      error: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type BroadcastPgnPush = Schema.Schema.Type<typeof BroadcastPgnPushSchema>

export const BroadcastPgnSchema = Schema.String

export type BroadcastPgn = Schema.Schema.Type<typeof BroadcastPgnSchema>

export const BroadcastMyRoundSchema = Schema.Struct({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export type BroadcastMyRound = Schema.Schema.Type<typeof BroadcastMyRoundSchema>

export const FIDEPlayerPhotoSchema = Schema.Struct({
  small: Schema.String.annotate({ description: 'URL of a small (100x100) thumbnail of the photo' }),
  medium: Schema.String.annotate({ description: 'URL of a medium (500x500) version of the photo' }),
  credit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If set, then you should make it appear next to the photo',
    }),
  ),
})

export type FIDEPlayerPhoto = Schema.Schema.Type<typeof FIDEPlayerPhotoSchema>

export const FIDEPlayerSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  title: Schema.optionalKey(TitleSchema),
  federation: Schema.String,
  year: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  inactive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  standard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rapid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  blitz: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  gender: Schema.optionalKey(
    Schema.Literals(['M', 'F']).annotate({ description: 'FIDE uses mandatory binary gender.' }),
  ),
  photo: Schema.optionalKey(FIDEPlayerPhotoSchema),
})

export type FIDEPlayer = Schema.Schema.Type<typeof FIDEPlayerSchema>

export const FIDEPlayerRatingsSchema = Schema.Struct({
  standard: Schema.Array(Schema.Number),
  rapid: Schema.Array(Schema.Number),
  blitz: Schema.Array(Schema.Number),
}).annotate({
  description:
    "Data points are encoded. Each number contains a year, a month, and an elo rating.\n\n`2015081568` -> `August 2015: 1568`\n\nHere's an example decoding implementation in JS:\n\n```js\n  const decodePoint = point => {\n    const elo = point % 10000;\n    const dateNum = Math.floor(point / 10000);\n    const year = Math.floor(dateNum / 100);\n    const month = dateNum % 100;\n    return [year, month, elo];\n  };\n```\n\nConsecutive months with same elo are omitted. For a given elo, only the first and last month are provided.\n",
})

export type FIDEPlayerRatings = Schema.Schema.Type<typeof FIDEPlayerRatingsSchema>

export const SimulSchema = Schema.Struct({
  id: Schema.String,
  host: (() => {
    const M0 = LightUserSchema
    const M1 = Schema.Struct({
      rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      provisional: Schema.optionalKey(Schema.Boolean),
      gameId: Schema.optionalKey(Schema.String),
      online: Schema.optionalKey(Schema.Boolean),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  name: Schema.String,
  fullName: Schema.String,
  variants: Schema.Array(
    Schema.Struct({
      key: Schema.optionalKey(VariantKeySchema),
      icon: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  isCreated: Schema.Boolean,
  isFinished: Schema.Boolean,
  isRunning: Schema.Boolean,
  text: Schema.optionalKey(Schema.String),
  estimatedStartAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  startedAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  finishedAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nbApplicants: Schema.Number.check(Schema.isInt()),
  nbPairings: Schema.Number.check(Schema.isInt()),
})

export type Simul = Schema.Schema.Type<typeof SimulSchema>

export const TeamSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  flair: Schema.optionalKey(FlairSchema),
  leader: Schema.optionalKey(LightUserSchema),
  leaders: Schema.optionalKey(Schema.Array(LightUserSchema)),
  nbMembers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  open: Schema.optionalKey(Schema.Boolean),
  joined: Schema.optionalKey(Schema.Boolean),
  requested: Schema.optionalKey(Schema.Boolean),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const TeamPaginatorJsonSchema = Schema.Struct({
  currentPage: Schema.Number.check(Schema.isInt()),
  maxPerPage: Schema.Number.check(Schema.isInt()),
  currentPageResults: Schema.Array(TeamSchema),
  previousPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  nextPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  nbResults: Schema.Number.check(Schema.isInt()),
  nbPages: Schema.Number.check(Schema.isInt()),
})

export type TeamPaginatorJson = Schema.Schema.Type<typeof TeamPaginatorJsonSchema>

export const ArenaStatusNameSchema = Schema.Literals(['created', 'started', 'finished']).annotate({
  description: 'The current state of the arena tournament',
})

export type ArenaStatusName = Schema.Schema.Type<typeof ArenaStatusNameSchema>

export const TeamRequestSchema = Schema.Struct({
  teamId: Schema.String,
  userId: Schema.String,
  date: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
})

export type TeamRequest = Schema.Schema.Type<typeof TeamRequestSchema>

export const TeamRequestWithUserSchema = Schema.Struct({
  request: TeamRequestSchema,
  user: UserSchema,
})

export type TeamRequestWithUser = Schema.Schema.Type<typeof TeamRequestWithUserSchema>

export const LightTeamSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  flair: Schema.optionalKey(FlairSchema),
})

export type LightTeam = Schema.Schema.Type<typeof LightTeamSchema>

export const TeamUpdateSchema = Schema.Struct({
  msg: Schema.Struct({
    id: Schema.String,
    date: Schema.Number.check(Schema.isInt()),
    sender: LightUserSchema,
    team: Schema.optionalKey(LightTeamSchema),
    text: Schema.String,
  }),
  seen: Schema.Boolean,
})

export type TeamUpdate = Schema.Schema.Type<typeof TeamUpdateSchema>

export const TeamUpdatesPagerSchema = Schema.Struct({
  currentPage: Schema.Number.check(Schema.isInt()),
  maxPerPage: Schema.Number.check(Schema.isInt()),
  currentPageResults: Schema.Array(TeamUpdateSchema),
  previousPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  nextPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  nbResults: Schema.Number.check(Schema.isInt()),
  nbPages: Schema.Number.check(Schema.isInt()),
})

export type TeamUpdatesPager = Schema.Schema.Type<typeof TeamUpdatesPagerSchema>

export const TeamUpdatesByTeamSchema = Schema.Array(
  Schema.Struct({
    team: LightTeamSchema,
    last: Schema.Number,
    unread: Schema.Number.check(Schema.isInt()),
  }),
)

export type TeamUpdatesByTeam = Schema.Schema.Type<typeof TeamUpdatesByTeamSchema>

export const TeamUpdatesSchema = Schema.Struct({
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdates = Schema.Schema.Type<typeof TeamUpdatesSchema>

export const TeamUpdatesOfTeamSchema = Schema.Struct({
  team: LightTeamSchema,
  subscribed: Schema.Boolean,
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export type TeamUpdatesOfTeam = Schema.Schema.Type<typeof TeamUpdatesOfTeamSchema>

export const CrosstableSchema = Schema.Struct({
  users: Schema.Record(Schema.String, Schema.Number),
  nbGames: Schema.Number.check(Schema.isInt()),
})

export type Crosstable = Schema.Schema.Type<typeof CrosstableSchema>

export const LightUserOnlineSchema = (() => {
  const M0 = LightUserSchema
  const M1 = Schema.Struct({ online: Schema.optionalKey(Schema.Boolean) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LightUserOnline = Schema.Schema.Type<typeof LightUserOnlineSchema>

export const UserNoteSchema = Schema.Struct({
  from: Schema.optionalKey(LightUserSchema),
  to: Schema.optionalKey(LightUserSchema),
  text: Schema.optionalKey(Schema.String),
  date: Schema.optionalKey(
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
      ),
  ),
})

export type UserNote = Schema.Schema.Type<typeof UserNoteSchema>

export const GameEventOpponentSchema = Schema.Union([
  Schema.Struct({
    id: Schema.String,
    username: Schema.String,
    rating: Schema.Number.check(Schema.isInt()),
    ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  Schema.Struct({
    id: Schema.Null,
    username: Schema.String,
    ai: Schema.Number.check(Schema.isInt()).annotate({
      description: 'AI level, from 1 to 8, where 1 is the weakest and 8 is the strongest.',
    }),
  }),
])

export type GameEventOpponent = Schema.Schema.Type<typeof GameEventOpponentSchema>

export const GameCompatSchema = Schema.Struct({
  bot: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Compatible with Bot API' })),
  board: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Compatible with Board API' })),
})

export type GameCompat = Schema.Schema.Type<typeof GameCompatSchema>

export const GameEventInfoSchema = Schema.Struct({
  fullId: Schema.String,
  gameId: Schema.String,
  fen: Schema.optionalKey(Schema.String),
  color: Schema.optionalKey(GameColorSchema),
  lastMove: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(GameSourceSchema),
  status: Schema.optionalKey(GameStatusSchema),
  variant: Schema.optionalKey(VariantSchema),
  speed: Schema.optionalKey(SpeedSchema),
  perf: Schema.optionalKey(Schema.String),
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rated: Schema.optionalKey(Schema.Boolean),
  hasMoved: Schema.optionalKey(Schema.Boolean),
  opponent: Schema.optionalKey(GameEventOpponentSchema),
  isMyTurn: Schema.optionalKey(Schema.Boolean),
  secondsLeft: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  winner: Schema.optionalKey(GameColorSchema),
  ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  compat: Schema.optionalKey(GameCompatSchema),
  id: Schema.optionalKey(Schema.String),
  tournamentId: Schema.optionalKey(Schema.String),
})

export type GameEventInfo = Schema.Schema.Type<typeof GameEventInfoSchema>

export const GameStartEventSchema = Schema.Struct({
  type: Schema.Literal('gameStart'),
  game: GameEventInfoSchema,
})

export type GameStartEvent = Schema.Schema.Type<typeof GameStartEventSchema>

export const GameFinishEventSchema = Schema.Struct({
  type: Schema.Literal('gameFinish'),
  game: GameEventInfoSchema,
})

export type GameFinishEvent = Schema.Schema.Type<typeof GameFinishEventSchema>

export const ChallengeStatusSchema = Schema.Literals([
  'created',
  'offline',
  'canceled',
  'declined',
  'accepted',
])

export type ChallengeStatus = Schema.Schema.Type<typeof ChallengeStatusSchema>

export const ChallengeUserSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(TitleSchema),
  flair: Schema.optionalKey(FlairSchema),
  patron: Schema.optionalKey(PatronSchema),
  patronColor: Schema.optionalKey(PatronColorSchema),
  provisional: Schema.optionalKey(Schema.Boolean),
  online: Schema.optionalKey(Schema.Boolean),
  lag: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ChallengeUser = Schema.Schema.Type<typeof ChallengeUserSchema>

export const TimeControlSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('clock'),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      increment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      show: Schema.optionalKey(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'limit', 'increment', 'show'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('correspondence'),
      daysPerTurn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'daysPerTurn'].includes(key)),
    ),
  ),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('unlimited') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
])

export type TimeControl = Schema.Schema.Type<typeof TimeControlSchema>

export const ChallengeColorSchema = Schema.Literals(['white', 'black', 'random'])

export type ChallengeColor = Schema.Schema.Type<typeof ChallengeColorSchema>

export const ChallengeJsonSchema = Schema.Struct({
  id: Schema.String,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  status: ChallengeStatusSchema,
  challenger: ChallengeUserSchema,
  destUser: Schema.Union([ChallengeUserSchema, Schema.Null]),
  variant: VariantSchema,
  rated: Schema.Boolean,
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: Schema.optionalKey(GameColorSchema),
  perf: Schema.Struct({ icon: Schema.String, name: Schema.String }),
  direction: Schema.optionalKey(Schema.Literals(['in', 'out'])),
  initialFen: Schema.optionalKey(Schema.String),
  rematchOf: Schema.optionalKey(Schema.String),
})

export type ChallengeJson = Schema.Schema.Type<typeof ChallengeJsonSchema>

export const ChallengeEventSchema = Schema.Struct({
  type: Schema.Literal('challenge'),
  challenge: ChallengeJsonSchema,
  compat: Schema.optionalKey(GameCompatSchema),
})

export type ChallengeEvent = Schema.Schema.Type<typeof ChallengeEventSchema>

export const ChallengeCanceledEventSchema = Schema.Struct({
  type: Schema.Literal('challengeCanceled'),
  challenge: ChallengeJsonSchema,
})

export type ChallengeCanceledEvent = Schema.Schema.Type<typeof ChallengeCanceledEventSchema>

export const ChallengeDeclinedJsonSchema = (() => {
  const M0 = ChallengeJsonSchema
  const M1 = Schema.Struct({
    declineReason: Schema.String.annotate({
      description: 'Human readable, possibly translated reason why the challenge was declined.',
    }),
    declineReasonKey: Schema.Literals([
      'generic',
      'later',
      'toofast',
      'tooslow',
      'timecontrol',
      'rated',
      'casual',
      'standard',
      'variant',
      'nobot',
      'onlybot',
    ]).annotate({
      description: 'Untranslated, computer-matchable reason why the challenge was declined.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChallengeDeclinedJson = Schema.Schema.Type<typeof ChallengeDeclinedJsonSchema>

export const ChallengeDeclinedEventSchema = Schema.Struct({
  type: Schema.Literal('challengeDeclined'),
  challenge: ChallengeDeclinedJsonSchema,
})

export type ChallengeDeclinedEvent = Schema.Schema.Type<typeof ChallengeDeclinedEventSchema>

export const GameEventPlayerSchema = Schema.Struct({
  aiLevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.String,
  name: Schema.String,
  title: Schema.optionalKey(Schema.Union([TitleSchema, Schema.Null])),
  rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  provisional: Schema.optionalKey(Schema.Boolean),
})

export type GameEventPlayer = Schema.Schema.Type<typeof GameEventPlayerSchema>

export const GameStateEventSchema = Schema.Struct({
  type: Schema.Literal('gameState'),
  moves: Schema.String.annotate({
    description:
      'Current moves in UCI format (King to rook for Chess690-compatible castling\nnotation)\n',
  }),
  wtime: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer of milliseconds White has left on the clock',
  }),
  btime: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer of milliseconds Black has left on the clock',
  }),
  winc: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer of White Fisher increment.',
  }),
  binc: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer of Black Fisher increment.',
  }),
  status: GameStatusNameSchema,
  winner: Schema.optionalKey(
    GameColorSchema.annotate({ description: 'Color of the winner, if any' }),
  ),
  wdraw: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if white is offering draw, else omitted' }),
  ),
  bdraw: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if black is offering draw, else omitted' }),
  ),
  wtakeback: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if white is proposing takeback, else omitted' }),
  ),
  btakeback: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'true if black is proposing takeback, else omitted' }),
  ),
  expiration: Schema.optionalKey(
    Schema.Struct({
      idleMillis: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Milliseconds since the last move was played, or since the game started',
      }),
      millisToMove: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Time each player has to make their first move, before the game is aborted',
      }),
    }).annotate({
      description: "A game may be aborted if a player doesn't make their first move in time",
    }),
  ),
})

export type GameStateEvent = Schema.Schema.Type<typeof GameStateEventSchema>

export const GameFullEventSchema = Schema.Struct({
  type: Schema.Literal('gameFull'),
  id: Schema.String,
  variant: VariantSchema,
  clock: Schema.optionalKey(
    Schema.Struct({
      initial: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Initial time in milliseconds' }),
      ),
      increment: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Increment time in milliseconds' }),
      ),
    }),
  ),
  speed: SpeedSchema,
  perf: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Translated perf name (e.g. "Classical" or "Blitz")' }),
    ),
  }),
  rated: Schema.Boolean,
  createdAt: Schema.Union([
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
    ),
  white: GameEventPlayerSchema,
  black: GameEventPlayerSchema,
  initialFen: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('startpos'))),
  state: GameStateEventSchema,
  daysPerTurn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'If the game is correspondence' }),
  ),
  tournamentId: Schema.optionalKey(Schema.String),
})

export type GameFullEvent = Schema.Schema.Type<typeof GameFullEventSchema>

export const ChatLineEventSchema = Schema.Struct({
  type: Schema.Literal('chatLine'),
  room: Schema.Literals(['player', 'spectator']),
  username: Schema.String,
  text: Schema.String,
})

export type ChatLineEvent = Schema.Schema.Type<typeof ChatLineEventSchema>

export const OpponentGoneEventSchema = Schema.Struct({
  type: Schema.Literal('opponentGone'),
  gone: Schema.Boolean,
  claimWinInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type OpponentGoneEvent = Schema.Schema.Type<typeof OpponentGoneEventSchema>

export const PlayerGameChatSchema = Schema.Array(
  Schema.Struct({ text: Schema.String, user: Schema.String }),
)

export type PlayerGameChat = Schema.Schema.Type<typeof PlayerGameChatSchema>

export const ChallengeOpenJsonSchema = Schema.Struct({
  id: Schema.String,
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  status: ChallengeStatusSchema,
  challenger: Schema.Null,
  destUser: Schema.Null,
  variant: VariantSchema,
  rated: Schema.Boolean,
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: Schema.optionalKey(GameColorSchema),
  perf: Schema.Struct({
    icon: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
  }),
  initialFen: Schema.optionalKey(Schema.String),
  urlWhite: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  urlBlack: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  open: Schema.Struct({
    userIds: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isBetweenLength(2, 2))
        .annotate({
          description:
            'An optional array of two user ids. If set, only these users will be allowed to join the game. The first username gets the white pieces.',
        }),
    ),
  }),
})

export type ChallengeOpenJson = Schema.Schema.Type<typeof ChallengeOpenJsonSchema>

export const BulkPairingSchema = Schema.Struct({
  id: Schema.String,
  games: Schema.Array(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      black: Schema.optionalKey(Schema.String),
      white: Schema.optionalKey(Schema.String),
    }),
  ),
  variant: VariantKeySchema,
  clock: ClockSchema,
  pairAt: Schema.Number.check(Schema.isInt()),
  pairedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  rated: Schema.Boolean,
  startClocksAt: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  scheduledAt: Schema.Number.check(Schema.isInt()),
})

export type BulkPairing = Schema.Schema.Type<typeof BulkPairingSchema>

export const CloudEvalSchema = Schema.Struct({
  depth: Schema.Number.check(Schema.isInt()),
  fen: Schema.String,
  knodes: Schema.Number.check(Schema.isInt()),
  pvs: Schema.Array(
    Schema.Union([
      Schema.Struct({
        cp: Schema.Number.check(Schema.isInt()).annotate({
          description: "Evaluation in centi-pawns, from White's point of view",
        }),
        moves: Schema.String.annotate({
          description:
            'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
        }),
      }),
      Schema.Struct({
        mate: Schema.Number.check(Schema.isInt()).annotate({
          description: "Evaluation in moves to mate, from White's point of view",
        }),
        moves: Schema.String.annotate({
          description:
            'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
        }),
      }),
    ]),
  ),
})

export type CloudEval = Schema.Schema.Type<typeof CloudEvalSchema>

export const UciVariantSchema = Schema.Literals([
  'chess',
  'crazyhouse',
  'antichess',
  'atomic',
  'horde',
  'kingofthehill',
  'racingkings',
  '3check',
]).pipe(Schema.withDecodingDefault(Effect.succeed('chess')))

export type UciVariant = Schema.Schema.Type<typeof UciVariantSchema>

export const ExternalEngineSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique engine registration ID.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Display name of the engine.' }),
  clientSecret: Schema.String.annotate({
    description:
      'A secret token that can be used to\n[*request* analysis](#tag/external-engine/POST/api/external-engine/{id}/analyse)\nfrom this external engine.\n',
  }),
  userId: Schema.String.annotate({ description: 'The user this engine has been registered for.' }),
  maxThreads: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65536),
  ).annotate({ description: 'Maximum number of available threads.' }),
  maxHash: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1048576),
  ).annotate({ description: 'Maximum available hash table size, in MiB.' }),
  variants: Schema.Array(UciVariantSchema).annotate({
    description: 'List of supported chess variants.',
  }),
  providerData: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
    }),
  ),
})

export type ExternalEngine = Schema.Schema.Type<typeof ExternalEngineSchema>

export const ExternalEngineRegistrationSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Display name of the engine.', jsonSchemaExamples: ['Stockfish 15'] }),
  maxThreads: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65536),
  ).annotate({ description: 'Maximum number of available threads.', jsonSchemaExamples: [8] }),
  maxHash: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1048576),
  ).annotate({
    description: 'Maximum available hash table size, in MiB.',
    jsonSchemaExamples: [2048],
  }),
  variants: Schema.optionalKey(
    Schema.Array(UciVariantSchema).annotate({
      description: 'Optional list of supported chess variants.',
    }),
  ),
  providerSecret: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 16, {
      expected: 'a string of at least 16 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description:
      'A random token that can be used to\n[wait for analysis requests](#tag/external-engine/POST/api/external-engine/work)\nand provide analysis.\n\nThe engine provider should securely generate a random string.\n\nThe token will not be readable again, even by the user.\n\nThe analysis provider can register multiple engines with the same\ntoken, even for different users, and wait for analysis requests\nfrom any of them. In this case, the request must not be made via\nCORS, so that the token is not revealed to any of the users.\n',
    jsonSchemaExamples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'],
  }),
  providerData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
    }),
  ),
})

export type ExternalEngineRegistration = Schema.Schema.Type<typeof ExternalEngineRegistrationSchema>

export const ExternalEngineWorkCommonSchema = Schema.Struct({
  sessionId: Schema.String.annotate({
    description:
      'Arbitary string that identifies the analysis session.\nProviders may wish to clear the hash table between sessions.\n',
  }),
  threads: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Number of threads to use for analysis.',
  }),
  hash: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Hash table size to use for analysis, in MiB.',
  }),
  multiPv: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ).annotate({ description: 'Requested number of principal variations.' }),
  variant: UciVariantSchema,
  initialFen: Schema.String.annotate({ description: 'Initial position of the game.' }),
  moves: Schema.Array(Schema.String).annotate({
    description: 'List of moves played from the initial position, in UCI notation.',
  }),
})

export type ExternalEngineWorkCommon = Schema.Schema.Type<typeof ExternalEngineWorkCommonSchema>

export const ExternalEngineWorkSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({
      movetime: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Amount of time to analyse the position, in milliseconds.',
      }),
    })
    const M1 = ExternalEngineWorkCommonSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({
      depth: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Analysis target depth',
      }),
    })
    const M1 = ExternalEngineWorkCommonSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.Struct({
      nodes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Number of nodes to analyse in the position',
      }),
    })
    const M1 = ExternalEngineWorkCommonSchema
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type ExternalEngineWork = Schema.Schema.Type<typeof ExternalEngineWorkSchema>

export const OAuthErrorSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'The cause of the error.' }),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason why the request was rejected.' }),
  ),
})

export type OAuthError = Schema.Schema.Type<typeof OAuthErrorSchema>

export const OpeningExplorerOpeningSchema = Schema.Struct({
  eco: Schema.String,
  name: Schema.String,
})

export type OpeningExplorerOpening = Schema.Schema.Type<typeof OpeningExplorerOpeningSchema>

export const OpeningExplorerGamePlayerSchema = Schema.Struct({
  name: Schema.String,
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the player, if any' })),
  rating: Schema.Number.check(Schema.isInt()),
})

export type OpeningExplorerGamePlayer = Schema.Schema.Type<typeof OpeningExplorerGamePlayerSchema>

export const OpeningExplorerMastersGameSchema = Schema.Struct({
  id: Schema.String,
  winner: Schema.Union([GameColorSchema, Schema.Null]),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: Schema.Number.check(Schema.isInt()),
  month: Schema.NullOr(Schema.String).annotate({ description: 'Month of the game, if known' }),
})

export type OpeningExplorerMastersGame = Schema.Schema.Type<typeof OpeningExplorerMastersGameSchema>

export const OpeningExplorerMastersSchema = Schema.Struct({
  opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
  white: Schema.Number.check(Schema.isInt()),
  draws: Schema.Number.check(Schema.isInt()),
  black: Schema.Number.check(Schema.isInt()),
  moves: Schema.Array(
    Schema.Struct({
      uci: Schema.String,
      san: Schema.String,
      averageRating: Schema.Number.check(Schema.isInt()),
      white: Schema.Number.check(Schema.isInt()),
      draws: Schema.Number.check(Schema.isInt()),
      black: Schema.Number.check(Schema.isInt()),
      game: Schema.Union([OpeningExplorerMastersGameSchema, Schema.Null]),
      opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
    }),
  ),
  topGames: Schema.Array(
    (() => {
      const M0 = Schema.Struct({ uci: Schema.String })
      const M1 = OpeningExplorerMastersGameSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type OpeningExplorerMasters = Schema.Schema.Type<typeof OpeningExplorerMastersSchema>

export const OpeningExplorerLichessGameSchema = Schema.Struct({
  id: Schema.String,
  winner: Schema.Union([GameColorSchema, Schema.Null]),
  speed: Schema.optionalKey(SpeedSchema),
  mode: Schema.Literals(['rated', 'casual']),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: Schema.Number.check(Schema.isInt()),
  month: Schema.String,
})

export type OpeningExplorerLichessGame = Schema.Schema.Type<typeof OpeningExplorerLichessGameSchema>

export const OpeningExplorerLichessSchema = Schema.Struct({
  opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
  white: Schema.Number.check(Schema.isInt()),
  draws: Schema.Number.check(Schema.isInt()),
  black: Schema.Number.check(Schema.isInt()),
  moves: Schema.Array(
    Schema.Struct({
      uci: Schema.String,
      san: Schema.String,
      averageRating: Schema.Number.check(Schema.isInt()),
      white: Schema.Number.check(Schema.isInt()),
      draws: Schema.Number.check(Schema.isInt()),
      black: Schema.Number.check(Schema.isInt()),
      game: Schema.Union([OpeningExplorerLichessGameSchema, Schema.Null]),
      opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
    }),
  ),
  topGames: Schema.Array(
    (() => {
      const M0 = Schema.Struct({ uci: Schema.String })
      const M1 = OpeningExplorerLichessGameSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  recentGames: Schema.Array(
    (() => {
      const M0 = Schema.Struct({ uci: Schema.String })
      const M1 = OpeningExplorerLichessGameSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  history: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        month: Schema.String,
        white: Schema.Number.check(Schema.isInt()),
        draws: Schema.Number.check(Schema.isInt()),
        black: Schema.Number.check(Schema.isInt()),
      }),
    ).annotate({ description: 'Only with `history=true`' }),
  ),
})

export type OpeningExplorerLichess = Schema.Schema.Type<typeof OpeningExplorerLichessSchema>

export const OpeningExplorerPlayerGameSchema = Schema.Struct({
  id: Schema.String,
  winner: Schema.Union([GameColorSchema, Schema.Null]),
  speed: SpeedSchema,
  mode: Schema.Literals(['rated', 'casual']),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: Schema.Number.check(Schema.isInt()),
  month: Schema.String,
})

export type OpeningExplorerPlayerGame = Schema.Schema.Type<typeof OpeningExplorerPlayerGameSchema>

export const OpeningExplorerPlayerSchema = Schema.Struct({
  opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
  queuePosition: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Waiting for other players to be indexed first',
  }),
  white: Schema.Number.check(Schema.isInt()),
  draws: Schema.Number.check(Schema.isInt()),
  black: Schema.Number.check(Schema.isInt()),
  moves: Schema.Array(
    Schema.Struct({
      uci: Schema.String,
      san: Schema.String,
      averageOpponentRating: Schema.Number.check(Schema.isInt()),
      performance: Schema.Number.check(Schema.isInt()),
      white: Schema.Number.check(Schema.isInt()),
      draws: Schema.Number.check(Schema.isInt()),
      black: Schema.Number.check(Schema.isInt()),
      game: Schema.Union([OpeningExplorerPlayerGameSchema, Schema.Null]),
      opening: Schema.Union([OpeningExplorerOpeningSchema, Schema.Null]),
    }),
  ),
  recentGames: Schema.Array(
    (() => {
      const M0 = Schema.Struct({ uci: Schema.String })
      const M1 = OpeningExplorerPlayerGameSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type OpeningExplorerPlayer = Schema.Schema.Type<typeof OpeningExplorerPlayerSchema>

export const TablebaseMoveSchema = Schema.Struct({
  uci: Schema.String,
  san: Schema.String,
  category: Schema.Literals([
    'loss',
    'unknown',
    'syzygy-loss',
    'maybe-loss',
    'blessed-loss',
    'draw',
    'cursed-win',
    'maybe-win',
    'syzygy-win',
    'win',
  ]),
  dtz: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  precise_dtz: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dtc: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dtm: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dtw: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  zeroing: Schema.optionalKey(Schema.Boolean),
  conversion: Schema.optionalKey(Schema.Boolean),
  checkmate: Schema.optionalKey(Schema.Boolean),
  stalemate: Schema.optionalKey(Schema.Boolean),
  variant_win: Schema.optionalKey(Schema.Boolean),
  variant_loss: Schema.optionalKey(Schema.Boolean),
  insufficient_material: Schema.optionalKey(Schema.Boolean),
})

export type TablebaseMove = Schema.Schema.Type<typeof TablebaseMoveSchema>

export const TablebaseJsonSchema = Schema.Struct({
  category: Schema.Literals([
    'win',
    'unknown',
    'syzygy-win',
    'maybe-win',
    'cursed-win',
    'draw',
    'blessed-loss',
    'maybe-loss',
    'syzygy-loss',
    'loss',
  ]).annotate({
    description:
      '`cursed-win` and `blessed-loss` means the 50-move rule prevents\nthe decisive result.\n\n`syzygy-win` and `syzygy-loss` means exact result is unknown due to\n[DTZ rounding](https://syzygy-tables.info/metrics#dtz), i.e., the\nwin or loss could also be prevented by the 50-move rule if\nthe user has deviated from the tablebase recommendation since the\nlast pawn move or capture.\n\n`maybe-win` and `maybe-loss` means the result with regard to the\n50-move rule is unknown, because DTZ is unknown and the DTC tablebase\ndoes not guarantee to reach a zeroing move as soon as possible.\n',
  }),
  dtz: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "[DTZ50'' with rounding](https://syzygy-tables.info/metrics#dtz) in plies\n(for Standard chess positions with not more than 7 pieces and variant\npositions not more than 6 pieces)\n",
    }),
  ),
  precise_dtz: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: "DTZ50'' in plies, only if guaranteed to not be rounded, or absent if unknown\n",
    }),
  ),
  dtc: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Depth to Conversion: Moves to next capture, promotion,\nor checkmate. Available for:\n* Standard chess positions with 8 pieces, more than one pawn of material\n  value for each side, and at least one pair of opposing pawns,\n  short *op1*, if query parameter `dtc` is `auxiliary` or `always`.\n* Some standard chess positions with up to 7 pieces, if query parameter\n  `dtc` is `always`. Work in progress.\n',
    }),
  ),
  dtm: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Depth To Mate: Plies to mate (available only for Standard positions\nwith not more than 6 pieces)\n',
    }),
  ),
  dtw: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Depth To Win: Plies to win (available only for Antichess positions\nwith not more than 4 pieces)\n',
    }),
  ),
  checkmate: Schema.optionalKey(Schema.Boolean),
  stalemate: Schema.optionalKey(Schema.Boolean),
  variant_win: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only in chess variants' }),
  ),
  variant_loss: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only in chess variants' }),
  ),
  insufficient_material: Schema.optionalKey(Schema.Boolean),
  moves: Schema.Array(TablebaseMoveSchema).annotate({
    description: 'Information about legal moves, best first',
  }),
})

export type TablebaseJson = Schema.Schema.Type<typeof TablebaseJsonSchema>

export const AcceptPgnOrJsonParamsSchema = Schema.Literals([
  'application/x-chess-pgn',
  'application/json',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')))
export const AcceptPgnOrNdjsonParamsSchema = Schema.Literals([
  'application/x-chess-pgn',
  'application/x-ndjson',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')))
export const PatchQueryParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'Read [the introduction for how to make authenticated requests](#description/authentication).\n',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://lichess.org/oauth',
      tokenUrl: 'https://lichess.org/api/token',
      scopes: {
        'preference:read': 'Read your preferences',
        'preference:write': 'Write your preferences',
        'email:read': 'Read your email address',
        'engine:read': 'Read your external engines',
        'engine:write': 'Create, update, delete your external engines',
        'challenge:read': 'Read incoming challenges',
        'challenge:write': 'Create, accept, decline challenges',
        'challenge:bulk': 'Create, delete, query bulk pairings',
        'study:read': 'Read private studies and broadcasts',
        'study:write': 'Create, update, delete studies and broadcasts',
        'tournament:write': 'Create tournaments',
        'racer:write': 'Create and join puzzle races',
        'puzzle:read': 'Read puzzle activity',
        'puzzle:write': 'Write puzzle activity',
        'team:read': 'Read private team information',
        'team:write': 'Join, leave teams',
        'team:lead': 'Manage teams (kick members, send PMs)',
        'follow:read': 'Read followed players',
        'follow:write': 'Follow and unfollow other players',
        'msg:write': 'Send private messages to other players',
        'note:write': 'Write notes on other players',
        'board:play': 'Play with the Board API',
        'bot:play':
          'Play with the Bot API. Only for [Bot accounts](#tag/bot/POST/api/bot/account/upgrade)',
        'web:mod': 'Use moderator tools (within the bounds of your permissions)',
      },
    },
  },
}

export const UsersGetRealTimeUsersStatusJsonExample = {
  value: [
    {
      name: 'Mary',
      flair: 'people.man-in-steamy-room-medium-skin-tone',
      patron: true,
      patronColor: 1,
      id: 'mary',
    },
    {
      name: 'Ana',
      title: 'WNM',
      flair: 'people.woman-getting-massage-medium-skin-tone',
      id: 'ana',
    },
  ],
}
export const UsersGetAllTop10JsonExample = {
  value: {
    bullet: [
      {
        id: 'ediz_gurel',
        username: 'Ediz_Gurel',
        perfs: { bullet: { rating: 3349, progress: -11 } },
        title: 'GM',
      },
      {
        id: 'chess-art-us',
        username: 'chess-art-us',
        perfs: { bullet: { rating: 3337, progress: 23 } },
        title: 'GM',
      },
      {
        id: 'glasnostperestroika',
        username: 'GlasnostPerestroika',
        perfs: { bullet: { rating: 3335, progress: 28 } },
      },
      {
        id: 'night-king96',
        username: 'Night-King96',
        perfs: { bullet: { rating: 3318, progress: -9 } },
        title: 'GM',
        patron: true,
        patronColor: 10,
      },
      { id: 'mfishka', username: 'MFishka', perfs: { bullet: { rating: 3318, progress: 6 } } },
      {
        id: 'hackerettan',
        username: 'Hackerettan',
        perfs: { bullet: { rating: 3311, progress: 27 } },
      },
      {
        id: 'sindarovgm',
        username: 'SindarovGM',
        perfs: { bullet: { rating: 3283, progress: -5 } },
        title: 'GM',
      },
      {
        id: 'dr_tiger',
        username: 'Dr_Tiger',
        perfs: { bullet: { rating: 3241, progress: 15 } },
        title: 'GM',
      },
      {
        id: 'shant7777777',
        username: 'Shant7777777',
        perfs: { bullet: { rating: 3233, progress: -9 } },
        title: 'GM',
      },
      {
        id: 'joshuakimmich22',
        username: 'JoshuaKimmich22',
        perfs: { bullet: { rating: 3224, progress: 5 } },
      },
    ],
    blitz: [
      {
        id: 'cutemouse83',
        username: 'cutemouse83',
        perfs: { blitz: { rating: 2988, progress: 6 } },
        title: 'GM',
      },
      {
        id: 'tarzansmurf',
        username: 'tarzansmurf',
        perfs: { blitz: { rating: 2966, progress: 56 } },
      },
      {
        id: 'real_g13m37',
        username: 'Real_G13M37',
        perfs: { blitz: { rating: 2959, progress: 10 } },
      },
      { id: 'asdert9', username: 'asdert9', perfs: { blitz: { rating: 2953, progress: 14 } } },
      {
        id: 'tuzakli_egitim',
        username: 'Tuzakli_Egitim',
        perfs: { blitz: { rating: 2929, progress: -16 } },
        title: 'FM',
      },
      {
        id: 'dr_tiger',
        username: 'Dr_Tiger',
        perfs: { blitz: { rating: 2920, progress: 6 } },
        title: 'GM',
      },
      {
        id: 'athena-pallada',
        username: 'athena-pallada',
        perfs: { blitz: { rating: 2919, progress: -9 } },
        title: 'GM',
      },
      {
        id: 'mlchael',
        username: 'Mlchael',
        perfs: { blitz: { rating: 2917, progress: 16 } },
        title: 'IM',
        online: true,
      },
      {
        id: 'tsoi_dima',
        username: 'Tsoi_Dima',
        perfs: { blitz: { rating: 2916, progress: 15 } },
        title: 'FM',
      },
      {
        id: 'howellhub',
        username: 'HowellHub',
        perfs: { blitz: { rating: 2914, progress: 14 } },
        title: 'GM',
      },
    ],
    rapid: [
      {
        id: 'kurald_galain',
        username: 'Kurald_Galain',
        perfs: { rapid: { rating: 2831, progress: 5 } },
        patron: true,
        patronColor: 7,
      },
      {
        id: 'just_no_fun',
        username: 'Just_No_Fun',
        perfs: { rapid: { rating: 2803, progress: -35 } },
      },
      {
        id: 'shadowninja7i',
        username: 'ShadowNinja7i',
        perfs: { rapid: { rating: 2729, progress: 9 } },
      },
      {
        id: 'crazyfastgaming1221',
        username: 'CRaZyFAstGamiNg1221',
        perfs: { rapid: { rating: 2713, progress: 65 } },
      },
      {
        id: 'haunting_games',
        username: 'Haunting_Games',
        perfs: { rapid: { rating: 2695, progress: -13 } },
      },
      { id: 't34ussr', username: 'T34USSR', perfs: { rapid: { rating: 2691, progress: -14 } } },
      {
        id: 'rehbwf',
        username: 'rehbwf',
        perfs: { rapid: { rating: 2685, progress: 17 } },
        title: 'IM',
      },
      {
        id: 'alenka1278',
        username: 'Alenka1278',
        perfs: { rapid: { rating: 2681, progress: 77 } },
      },
      {
        id: 'willycasanova',
        username: 'WillyCasanova',
        perfs: { rapid: { rating: 2677, progress: -26 } },
      },
      {
        id: 'dakaissa25',
        username: 'dakaissa25',
        perfs: { rapid: { rating: 2671, progress: -15 } },
      },
    ],
    classical: [
      { id: 'gek76', username: 'gek76', perfs: { classical: { rating: 2519, progress: 17 } } },
      {
        id: 'john_kramer1953',
        username: 'John_Kramer1953',
        perfs: { classical: { rating: 2516, progress: 18 } },
      },
      {
        id: 'ggplayer',
        username: 'GGplayer',
        perfs: { classical: { rating: 2507, progress: 33 } },
        title: 'FM',
      },
      {
        id: 'foxriverghost',
        username: 'FoxRiverGhost',
        perfs: { classical: { rating: 2494, progress: -32 } },
      },
      {
        id: 'belyakovbogdan',
        username: 'BelyakovBogdan',
        perfs: { classical: { rating: 2463, progress: -37 } },
        title: 'IM',
        patron: true,
        patronColor: 3,
      },
      {
        id: 'tactic_turtle',
        username: 'Tactic_Turtle',
        perfs: { classical: { rating: 2456, progress: 5 } },
      },
      {
        id: 'lucascrotti',
        username: 'lucascrotti',
        perfs: { classical: { rating: 2435, progress: 0 } },
      },
      {
        id: 'mw1966',
        username: 'MW1966',
        perfs: { classical: { rating: 2435, progress: -8 } },
        patron: true,
        patronColor: 5,
      },
      {
        id: 'voyager2005',
        username: 'Voyager2005',
        perfs: { classical: { rating: 2432, progress: -1 } },
      },
      {
        id: 'rtcm-2200',
        username: 'RTCM-2200',
        perfs: { classical: { rating: 2429, progress: 18 } },
      },
    ],
    ultraBullet: [
      {
        id: 'maniacalzerker',
        username: 'ManiacalZerker',
        perfs: { ultraBullet: { rating: 2802, progress: 20 } },
        title: 'IM',
      },
      {
        id: 'iliketowin69',
        username: 'iliketowin69',
        perfs: { ultraBullet: { rating: 2700, progress: 11 } },
      },
      {
        id: 'mereseberserknhi',
        username: 'MereseBerserkNhi',
        perfs: { ultraBullet: { rating: 2674, progress: -21 } },
      },
      {
        id: 'trojanhorse2500',
        username: 'Trojanhorse2500',
        perfs: { ultraBullet: { rating: 2645, progress: 17 } },
        title: 'GM',
      },
      {
        id: 'iamstraw',
        username: 'iamstraw',
        perfs: { ultraBullet: { rating: 2640, progress: -20 } },
        title: 'GM',
        online: true,
      },
      {
        id: 'gmbrewchess',
        username: 'gmbrewchess',
        perfs: { ultraBullet: { rating: 2637, progress: -33 } },
        title: 'GM',
        online: true,
      },
      {
        id: 'the-dancing-joker',
        username: 'The-Dancing-Joker',
        perfs: { ultraBullet: { rating: 2635, progress: -34 } },
      },
      {
        id: 'blazinq',
        username: 'Blazinq',
        perfs: { ultraBullet: { rating: 2631, progress: 2 } },
        title: 'IM',
      },
      {
        id: 'inevitable_death10',
        username: 'Inevitable_Death10',
        perfs: { ultraBullet: { rating: 2618, progress: -4 } },
      },
      {
        id: 'glasnostperestroika',
        username: 'GlasnostPerestroika',
        perfs: { ultraBullet: { rating: 2571, progress: 26 } },
      },
    ],
    crazyhouse: [
      {
        id: 'jannlee',
        username: 'JannLee',
        perfs: { crazyhouse: { rating: 2858, progress: 28 } },
        title: 'LM',
        patron: true,
        patronColor: 10,
      },
      {
        id: 'littleplotkin',
        username: 'littleplotkin',
        perfs: { crazyhouse: { rating: 2831, progress: 27 } },
        title: 'IM',
        online: true,
      },
      {
        id: 'larso',
        username: 'larso',
        perfs: { crazyhouse: { rating: 2801, progress: 23 } },
        title: 'GM',
      },
      {
        id: 'notmaster',
        username: 'NotMaster',
        perfs: { crazyhouse: { rating: 2735, progress: -2 } },
      },
      {
        id: 'bzdybowicz',
        username: 'bzdybowicz',
        perfs: { crazyhouse: { rating: 2705, progress: 27 } },
        online: true,
      },
      {
        id: 'tobyrizzo',
        username: 'tobyrizzo',
        perfs: { crazyhouse: { rating: 2691, progress: -15 } },
        title: 'NM',
      },
      {
        id: 'neutralizerr',
        username: 'Neutralizerr',
        perfs: { crazyhouse: { rating: 2663, progress: -2 } },
      },
      {
        id: 'yasser-seirawan',
        username: 'yasser-seirawan',
        perfs: { crazyhouse: { rating: 2649, progress: 6 } },
        title: 'GM',
      },
      {
        id: 'zeck',
        username: 'Zeck',
        perfs: { crazyhouse: { rating: 2621, progress: 19 } },
        title: 'CM',
      },
      {
        id: 'super-super',
        username: 'Super-Super',
        perfs: { crazyhouse: { rating: 2605, progress: -19 } },
      },
    ],
    chess960: [
      {
        id: 'heisenberg01',
        username: 'Heisenberg01',
        perfs: { chess960: { rating: 2722, progress: 6 } },
        title: 'FM',
        online: true,
      },
      {
        id: 'glasnostperestroika',
        username: 'GlasnostPerestroika',
        perfs: { chess960: { rating: 2703, progress: 34 } },
      },
      {
        id: 'amirreza_p',
        username: 'Amirreza_p',
        perfs: { chess960: { rating: 2680, progress: 25 } },
        title: 'GM',
      },
      {
        id: 'realdavidnavara',
        username: 'RealDavidNavara',
        perfs: { chess960: { rating: 2631, progress: 7 } },
        title: 'GM',
      },
      {
        id: 'matviy2009',
        username: 'Matviy2009',
        perfs: { chess960: { rating: 2608, progress: 23 } },
        title: 'FM',
      },
      { id: 'hanskai', username: 'Hanskai', perfs: { chess960: { rating: 2596, progress: -4 } } },
      {
        id: 'pap-g',
        username: 'Pap-G',
        perfs: { chess960: { rating: 2558, progress: -4 } },
        title: 'GM',
        patron: true,
        patronColor: 4,
      },
      {
        id: 'superbamir',
        username: 'SuperbAmir',
        perfs: { chess960: { rating: 2556, progress: 9 } },
        title: 'FM',
      },
      {
        id: 'sharpshade_shift',
        username: 'SharpShade_Shift',
        perfs: { chess960: { rating: 2551, progress: -22 } },
      },
      {
        id: 'youtube_chesspion96',
        username: 'YouTube_ChessPion96',
        perfs: { chess960: { rating: 2540, progress: 1 } },
      },
    ],
    kingOfTheHill: [
      {
        id: 'homayooont',
        username: 'HomayooonT',
        perfs: { kingOfTheHill: { rating: 2628, progress: 19 } },
        title: 'GM',
        patron: true,
        patronColor: 5,
      },
      {
        id: 'amirreza_p',
        username: 'Amirreza_p',
        perfs: { kingOfTheHill: { rating: 2617, progress: -68 } },
        title: 'GM',
      },
      {
        id: 'aqua_blazing',
        username: 'Aqua_Blazing',
        perfs: { kingOfTheHill: { rating: 2556, progress: 34 } },
      },
      {
        id: 'nindjaxx8',
        username: 'NINDJAxx8',
        perfs: { kingOfTheHill: { rating: 2550, progress: -11 } },
        title: 'IM',
      },
      {
        id: 'littleplotkin',
        username: 'littleplotkin',
        perfs: { kingOfTheHill: { rating: 2535, progress: -10 } },
        title: 'IM',
        online: true,
      },
      {
        id: 'glasnostperestroika',
        username: 'GlasnostPerestroika',
        perfs: { kingOfTheHill: { rating: 2527, progress: 20 } },
      },
      {
        id: 'pap-g',
        username: 'Pap-G',
        perfs: { kingOfTheHill: { rating: 2474, progress: 33 } },
        title: 'GM',
        patron: true,
        patronColor: 4,
      },
      {
        id: 'pzpzzz',
        username: 'pzpzzz',
        perfs: { kingOfTheHill: { rating: 2445, progress: 15 } },
      },
      {
        id: 'chesssky2',
        username: 'chesssky2',
        perfs: { kingOfTheHill: { rating: 2442, progress: -8 } },
      },
      {
        id: 'lance5500',
        username: 'Lance5500',
        perfs: { kingOfTheHill: { rating: 2437, progress: 12 } },
        title: 'LM',
      },
    ],
    threeCheck: [
      { id: 'gavity', username: 'gavity', perfs: { threeCheck: { rating: 2603, progress: -6 } } },
      {
        id: 'unholycrusade',
        username: 'UnholyCrusade',
        perfs: { threeCheck: { rating: 2544, progress: -38 } },
        title: 'FM',
      },
      {
        id: 'statham_13',
        username: 'Statham_13',
        perfs: { threeCheck: { rating: 2539, progress: -13 } },
        title: 'FM',
      },
      {
        id: 'fireatash',
        username: 'fireatash',
        perfs: { threeCheck: { rating: 2519, progress: -35 } },
      },
      {
        id: 'maxwellssilvrhammer',
        username: 'maxwellssilvrhaMMer',
        perfs: { threeCheck: { rating: 2490, progress: 15 } },
        online: true,
      },
      {
        id: 'lionchess2023',
        username: 'Lionchess2023',
        perfs: { threeCheck: { rating: 2474, progress: 36 } },
      },
      {
        id: 'ironman_2027',
        username: 'Ironman_2027',
        perfs: { threeCheck: { rating: 2473, progress: 6 } },
      },
      { id: 'yakov25', username: 'Yakov25', perfs: { threeCheck: { rating: 2471, progress: 8 } } },
      {
        id: 'homayooont',
        username: 'HomayooonT',
        perfs: { threeCheck: { rating: 2468, progress: 0 } },
        title: 'GM',
        patron: true,
        patronColor: 5,
      },
      {
        id: 'lion2006-45',
        username: 'lion2006-45',
        perfs: { threeCheck: { rating: 2445, progress: 27 } },
        patron: true,
        patronColor: 4,
      },
    ],
    antichess: [
      {
        id: 'tetiksh1agrawal',
        username: 'Tetiksh1Agrawal',
        perfs: { antichess: { rating: 2596, progress: 0 } },
      },
      {
        id: 'devansh2008',
        username: 'devansh2008',
        perfs: { antichess: { rating: 2572, progress: -7 } },
      },
      {
        id: 'voidtyrant',
        username: 'VoidTyrant',
        perfs: { antichess: { rating: 2537, progress: -17 } },
      },
      {
        id: 'antichessepico',
        username: 'AntichessEpico',
        perfs: { antichess: { rating: 2516, progress: 26 } },
      },
      { id: 'pf2000', username: 'pf2000', perfs: { antichess: { rating: 2504, progress: -34 } } },
      { id: 'xcivi', username: 'xcivi', perfs: { antichess: { rating: 2497, progress: -20 } } },
      {
        id: 'mr_pirinchoo',
        username: 'Mr_Pirinchoo',
        perfs: { antichess: { rating: 2487, progress: 14 } },
      },
      {
        id: 'theunknownguyreborn',
        username: 'TheUnknownGuyReborn',
        perfs: { antichess: { rating: 2487, progress: 7 } },
      },
      {
        id: 'pumuckel13',
        username: 'Pumuckel13',
        perfs: { antichess: { rating: 2465, progress: 29 } },
      },
      {
        id: 'aceidf',
        username: 'AceIdf',
        perfs: { antichess: { rating: 2463, progress: 10 } },
        patron: true,
        patronColor: 6,
      },
    ],
    atomic: [
      {
        id: 'wolfram_ep',
        username: 'Wolfram_EP',
        perfs: { atomic: { rating: 2487, progress: 4 } },
        patron: true,
        patronColor: 2,
        online: true,
      },
      { id: 'mss365', username: 'mss365', perfs: { atomic: { rating: 2463, progress: 32 } } },
      { id: 'rkrounit', username: 'RKROUNIT', perfs: { atomic: { rating: 2455, progress: -23 } } },
      {
        id: 'sutcunuri',
        username: 'sutcunuri',
        perfs: { atomic: { rating: 2455, progress: -24 } },
        title: 'FM',
      },
      {
        id: 'maxwellssilvrhammer',
        username: 'maxwellssilvrhaMMer',
        perfs: { atomic: { rating: 2443, progress: -25 } },
        online: true,
      },
      { id: 'matthevg', username: 'MatthevG', perfs: { atomic: { rating: 2438, progress: 21 } } },
      {
        id: 'new_life14',
        username: 'New_Life14',
        perfs: { atomic: { rating: 2406, progress: 24 } },
      },
      {
        id: 'quasabianth',
        username: 'Quasabianth',
        perfs: { atomic: { rating: 2404, progress: -5 } },
        patron: true,
        patronColor: 1,
      },
      {
        id: 'biggest_floppa228',
        username: 'Biggest_Floppa228',
        perfs: { atomic: { rating: 2403, progress: 12 } },
      },
      {
        id: 'rsmon54terrible',
        username: 'Rsmon54Terrible',
        perfs: { atomic: { rating: 2401, progress: 20 } },
        title: 'FM',
      },
    ],
    horde: [
      {
        id: 'matvei-e2e4',
        username: 'Matvei-e2e4',
        perfs: { horde: { rating: 2854, progress: 33 } },
      },
      {
        id: 'kutlugbilgekagan',
        username: 'KutlugBilgeKagan',
        perfs: { horde: { rating: 2800, progress: 14 } },
      },
      { id: 'yakov25', username: 'Yakov25', perfs: { horde: { rating: 2716, progress: 12 } } },
      { id: 'aar_77on', username: 'Aar_77on', perfs: { horde: { rating: 2660, progress: -23 } } },
      { id: 'kiwizerk', username: 'Kiwizerk', perfs: { horde: { rating: 2657, progress: 4 } } },
      { id: 'bagera9', username: 'bagera9', perfs: { horde: { rating: 2650, progress: 3 } } },
      { id: 'horus_88', username: 'Horus_88', perfs: { horde: { rating: 2643, progress: 23 } } },
      {
        id: 'homayooont',
        username: 'HomayooonT',
        perfs: { horde: { rating: 2592, progress: 26 } },
        title: 'GM',
        patron: true,
        patronColor: 5,
      },
      { id: 'jurgenuwu', username: 'JurgenUWU', perfs: { horde: { rating: 2550, progress: 23 } } },
      { id: 'cpux', username: 'cpuX', perfs: { horde: { rating: 2536, progress: 30 } } },
    ],
    racingKings: [
      { id: 'm-a01', username: 'M-A01', perfs: { racingKings: { rating: 2546, progress: 5 } } },
      {
        id: 'nilsewon',
        username: 'NilSeWon',
        perfs: { racingKings: { rating: 2510, progress: -12 } },
      },
      {
        id: 'oscarsm80',
        username: 'OSCARSM80',
        perfs: { racingKings: { rating: 2441, progress: 20 } },
      },
      {
        id: 'seth_777',
        username: 'seth_777',
        perfs: { racingKings: { rating: 2439, progress: -9 } },
      },
      {
        id: 'gautham_a',
        username: 'Gautham_A',
        perfs: { racingKings: { rating: 2433, progress: 6 } },
      },
      { id: 'r2300', username: 'R2300', perfs: { racingKings: { rating: 2404, progress: 22 } } },
      {
        id: 'gleb_momot',
        username: 'Gleb_Momot',
        perfs: { racingKings: { rating: 2392, progress: 14 } },
        patron: true,
        patronColor: 1,
      },
      {
        id: 'natso',
        username: 'Natso',
        perfs: { racingKings: { rating: 2367, progress: 2 } },
        patron: true,
        patronColor: 9,
        online: true,
      },
      {
        id: 'ishannlsiu',
        username: 'IshanNLSIU',
        perfs: { racingKings: { rating: 2358, progress: 0 } },
      },
      {
        id: 'margarita2015s',
        username: 'Margarita2015s',
        perfs: { racingKings: { rating: 2355, progress: 12 } },
      },
    ],
  },
}
export const UsersGetOneLeaderboardJsonExample = {
  value: {
    users: [
      {
        id: 'lola',
        username: 'Lola',
        perfs: { blitz: { rating: 2451, progress: 0 } },
        title: 'WFM',
        patron: true,
        patronColor: 1,
      },
      {
        id: 'yulia',
        username: 'Yulia',
        perfs: { blitz: { rating: 2372, progress: 0 } },
        title: 'NM',
      },
      {
        id: 'angel',
        username: 'Angel',
        perfs: { blitz: { rating: 2306, progress: 0 } },
        title: 'WFM',
      },
    ],
  },
}
export const UsersGetUserPublicDataJsonExample = {
  value: {
    id: 'mary',
    username: 'Mary',
    perfs: {
      bullet: { games: 779, rating: 1018, rd: 74, prog: 43 },
      blitz: { games: 99, rating: 1048, rd: 63, prog: 48 },
      rapid: { games: 32, rating: 1028, rd: 117, prog: 21, prov: true },
      classical: { games: 63, rating: 1036, rd: 49, prog: 4 },
      correspondence: { games: 70, rating: 987, rd: 120, prog: 8, prov: true },
      chess960: { games: 25, rating: 1109, rd: 75, prog: -4 },
      kingOfTheHill: { games: 1026, rating: 1028, rd: 52, prog: 5 },
      threeCheck: { games: 431, rating: 1021, rd: 91, prog: -6 },
      antichess: { games: 4, rating: 1158, rd: 60, prog: 30 },
      atomic: { games: 111, rating: 1072, rd: 48, prog: 19 },
      horde: { games: 3201, rating: 1150, rd: 74, prog: 47 },
      crazyhouse: { games: 61, rating: 1124, rd: 92, prog: -57 },
      puzzle: { games: 69, rating: 1060, rd: 60, prog: 45 },
    },
    flair: 'people.man-in-steamy-room-medium-skin-tone',
    patron: true,
    patronColor: 1,
    createdAt: 1791291363230,
    profile: {
      flag: 'GF',
      location: 'Mary City',
      bio: 'Aristotle therefore, himself, tells us, what barred the way to his further analysis; it was the absence of any concept of value. What is that equal something, that common substance, which admits of the value of the beds being expressed by a house? Such a thing, in truth, cannot exist, says Aristotle. And why not? Compared with the beds, the house d',
      fideRating: 1400,
      uscfRating: 1224,
      ecfRating: 1213,
      rcfRating: 1028,
      cfcRating: 952,
      dsbRating: 885,
      links:
        'https://lichess.org\nhttps://en.wikipedia.org/wiki/Mahatma_Gandhi\nhttps://en.wikipedia.org/wiki/Nelson_Mandela\nhttps://reddit.com/r/chess\nhttps://en.wikipedia.org/wiki/Atheism',
    },
    seenAt: 1792197070848,
    playTime: { total: 13531, tv: 0 },
    url: 'https://lichess.org/@/Mary',
    count: {
      all: 7042,
      rated: 5633,
      draw: 386,
      loss: 3283,
      win: 3373,
      bookmark: 0,
      playing: 0,
      import: 0,
      me: 3,
    },
    followable: true,
    following: true,
    blocking: false,
  },
}
export const UsersGetRatingHistoryOfAUserJsonExample = {
  value: [
    { name: 'ultraBullet', points: [] },
    {
      name: 'bullet',
      points: [
        [2026, 9, 6, 879],
        [2026, 9, 11, 893],
        [2026, 9, 16, 893],
        [2026, 9, 21, 995],
      ],
    },
    {
      name: 'blitz',
      points: [
        [2026, 9, 6, 848],
        [2026, 9, 15, 1046],
        [2026, 9, 24, 996],
      ],
    },
    {
      name: 'rapid',
      points: [
        [2026, 9, 6, 1424],
        [2026, 9, 15, 1257],
        [2026, 9, 24, 1134],
      ],
    },
    {
      name: 'classical',
      points: [
        [2026, 9, 6, 1365],
        [2026, 9, 13, 1288],
        [2026, 9, 20, 1108],
      ],
    },
    {
      name: 'correspondence',
      points: [
        [2026, 9, 6, 943],
        [2026, 9, 9, 877],
        [2026, 9, 12, 959],
        [2026, 9, 15, 942],
        [2026, 9, 18, 885],
        [2026, 9, 21, 939],
        [2026, 9, 24, 996],
      ],
    },
    {
      name: 'crazyhouse',
      points: [
        [2026, 9, 6, 1016],
        [2026, 9, 11, 1061],
        [2026, 9, 16, 1173],
        [2026, 9, 21, 1051],
      ],
    },
    {
      name: 'chess960',
      points: [
        [2026, 9, 6, 1308],
        [2026, 9, 13, 1340],
        [2026, 9, 20, 1275],
      ],
    },
    {
      name: 'kingOfTheHill',
      points: [
        [2026, 9, 6, 613],
        [2026, 9, 9, 638],
        [2026, 9, 12, 789],
        [2026, 9, 15, 702],
        [2026, 9, 18, 865],
        [2026, 9, 21, 901],
        [2026, 9, 24, 1044],
      ],
    },
    {
      name: 'threeCheck',
      points: [
        [2026, 9, 6, 1285],
        [2026, 9, 12, 1233],
        [2026, 9, 18, 1075],
        [2026, 9, 24, 1077],
      ],
    },
    {
      name: 'antichess',
      points: [
        [2026, 9, 6, 1498],
        [2026, 9, 11, 1532],
        [2026, 9, 16, 1413],
        [2026, 9, 21, 1214],
      ],
    },
    {
      name: 'atomic',
      points: [
        [2026, 9, 6, 917],
        [2026, 9, 8, 1049],
        [2026, 9, 10, 1041],
        [2026, 9, 12, 1102],
        [2026, 9, 14, 1044],
        [2026, 9, 16, 995],
        [2026, 9, 18, 975],
        [2026, 9, 20, 1135],
        [2026, 9, 22, 1001],
        [2026, 9, 24, 1019],
      ],
    },
    {
      name: 'horde',
      points: [
        [2026, 9, 6, 655],
        [2026, 9, 10, 811],
        [2026, 9, 14, 825],
        [2026, 9, 18, 1012],
        [2026, 9, 22, 1119],
      ],
    },
    { name: 'racingKings', points: [] },
    {
      name: 'puzzle',
      points: [
        [2026, 9, 6, 1016],
        [2026, 9, 11, 1077],
        [2026, 9, 16, 1052],
        [2026, 9, 21, 1024],
      ],
    },
  ],
}
export const UsersGetPerformanceStatisticsOfAUserJsonExample = {
  value: {
    user: { name: 'thibault' },
    perf: { glicko: { rating: 1744.46, deviation: 48.6 }, nb: 11924, progress: -4 },
    rank: null,
    percentile: 74.4,
    stat: {
      highest: { int: 1970, at: '2022-02-23T13:44:54.633Z', gameId: 'Blpjmhnf' },
      lowest: { int: 1385, at: '2015-08-05T10:13:41.326Z', gameId: 'tgbRykg2' },
      bestWins: {
        results: [
          {
            opRating: 2239,
            opId: { name: 'aqua21', flair: 'objects.postal-horn', id: 'aqua21' },
            at: '2020-02-15T19:13:05.329Z',
            gameId: 'UxNJmMXz',
          },
          {
            opRating: 2163,
            opId: { name: 'Staffan67', id: 'staffan67' },
            at: '2022-12-28T10:54:21.597Z',
            gameId: '9IMlwEv1',
          },
          {
            opRating: 2120,
            opId: { name: 'Heissenberger', id: 'heissenberger' },
            at: '2021-10-25T08:26:27.155Z',
            gameId: '2buPRuV8',
          },
          {
            opRating: 2051,
            opId: { name: 'Stas235', id: 'stas235' },
            at: '2021-11-06T18:55:53.728Z',
            gameId: 'VLxCVzDY',
          },
          {
            opRating: 2040,
            opId: { name: 'Harryz-77', id: 'harryz-77' },
            at: '2021-11-03T17:39:40.181Z',
            gameId: 'eCgiYDS7',
          },
        ],
      },
      worstLosses: {
        results: [
          {
            opRating: 995,
            opId: { name: 'dahupetitjoueur', id: 'dahupetitjoueur' },
            at: '2017-04-12T14:31:58.002Z',
            gameId: '7zyddy2c',
          },
          {
            opRating: 1121,
            opId: { name: 'Tinkugupta1011', id: 'tinkugupta1011' },
            at: '2022-10-22T03:36:35.447Z',
            gameId: 'CCyyGKmD',
          },
          {
            opRating: 1146,
            opId: { name: 'chemkhihabib', id: 'chemkhihabib' },
            at: '2016-06-01T09:31:09.694Z',
            gameId: 'XatMm3RO',
          },
          {
            opRating: 1166,
            opId: { name: 'Bottios', title: 'BOT', id: 'bottios' },
            at: '2018-12-14T09:22:52.633Z',
            gameId: '3fke4MHX',
          },
          {
            opRating: 1182,
            opId: { name: 'skanerterry', id: 'skanerterry' },
            at: '2016-06-09T15:32:10.474Z',
            gameId: 'n4ViqGlp',
          },
        ],
      },
      count: {
        all: 12414,
        rated: 11802,
        win: 5864,
        loss: 5953,
        draw: 597,
        tour: 1604,
        berserk: 52,
        opAvg: 1707.43,
        seconds: 3945455,
        disconnects: 9,
      },
      resultStreak: {
        win: {
          cur: { v: 0 },
          max: {
            v: 11,
            from: { at: '2018-10-19T10:02:05.144Z', gameId: 'ycmyqK6e' },
            to: { at: '2018-10-19T12:25:31.868Z', gameId: '3PwQXIBN' },
          },
        },
        loss: {
          cur: {
            v: 2,
            from: { at: '2026-10-08T17:34:42.466Z', gameId: 'HK6LnPBQ' },
            to: { at: '2026-10-12T14:14:43.311Z', gameId: 'PndlSDZg' },
          },
          max: {
            v: 19,
            from: { at: '2018-03-09T23:54:54.771Z', gameId: 'iAJe1M8f' },
            to: { at: '2018-03-16T20:52:03.611Z', gameId: '7CZ1SEF5' },
          },
        },
      },
      playStreak: {
        nb: {
          cur: { v: 0 },
          max: {
            v: 115,
            from: { at: '2024-10-18T11:32:12.142Z', gameId: 'l819pRNp' },
            to: { at: '2024-10-18T20:54:30.256Z', gameId: '1HeDeGbe' },
          },
        },
        time: {
          cur: { v: 0 },
          max: {
            v: 23231,
            from: { at: '2024-10-18T11:32:12.142Z', gameId: 'l819pRNp' },
            to: { at: '2024-10-18T20:54:30.256Z', gameId: '1HeDeGbe' },
          },
        },
        lastDate: '2026-10-12T14:14:43.311Z',
      },
    },
  },
}
export const UsersGetUserActivityJsonExample = {
  value: [
    {
      interval: { start: 1792972800000, end: 1793059200000 },
      follows: {
        in: {
          ids: [
            'adn_nf5',
            'cyber-void',
            'shaytan1994',
            'chandramoulibadal33',
            'ivannestratik67',
            'theata51',
            'karthik2003',
            'straussing',
            'piratesboy',
            'xaenthoni-narwes',
            'vidh_123',
            'julianyang19',
          ],
        },
      },
      posts: [
        {
          topicUrl:
            'https://lichess.org/forum/lichess-feedback/the-rating-title-and-the-value-in-correspondence-chess-are-not-aligned',
          topicName: 'The rating title and the value in correspondence chess are not aligned.',
          posts: [
            {
              url: 'https://lichess.org/forum/redirect/post/VEZRRjrl',
              text: 'https://github.com/lichess-org/lila/issues/22270',
            },
          ],
        },
        {
          topicUrl: 'https://lichess.org/forum/lichess-feedback/too-many-black-pieces',
          topicName: 'too many black pieces',
          posts: [
            {
              url: 'https://lichess.org/forum/redirect/post/07eOQbla',
              text: 'You have also played 3 out of 4 rapid games as white before.\n\nIf you throw a coin 4 times, you have 50% chances of getting the same result 3 times or more.',
            },
            {
              url: 'https://lichess.org/forum/redirect/post/YrHWwvrV',
              text: "3 in a row would be 3 out of 3, but OP said 3 out of 4.\n\nAnd yes I think it's 50% chances of getting 3 out of 4, or 4 out of 4. Happy to see the reasoning behind 62.5% and admit I'm wrong.",
            },
            {
              url: 'https://lichess.org/forum/redirect/post/p7t0YmZf',
              text: 'Lichess random pairings are not actually random. They keep count of how many white/black games everyone plays, and tries to keep everyone at 50%.\nEvery time you play with one color, you increase your chances of getting the other color on next game.\n\nThis prevents the streaks that true random would naturally produce. People don\'t accept streaks can be random. So to make things feel more random, I had to make them less random. By counting and breaking streaks.\n\nSpotify does the same trick in "rand',
            },
          ],
        },
      ],
      stream: true,
    },
    {
      interval: { start: 1792886400000, end: 1792972800000 },
      puzzles: { score: { win: 1, loss: 0, draw: 0, rp: { before: 1916, after: 1930 } } },
      follows: {
        in: {
          ids: [
            'josuealexander221',
            'xxiamlelouchxx',
            'jaideeparun',
            'chhes123',
            'srinjoy_ribhu',
            'bulletking76fr',
            'eliezer_samjebaraj',
            'hangingfruitpiece',
            'consecutivehyphen',
            'sanjith_theindian',
            'ang001',
            'happy141',
            'clon5n9w95g7b',
            'briandabummm',
            'minadi2015gis',
          ],
          nb: 17,
        },
      },
      stream: true,
    },
    {
      interval: { start: 1792800000000, end: 1792886400000 },
      follows: {
        in: {
          ids: [
            'grandstudent',
            'lismel',
            'mimiizmagazini',
            'oxytan',
            'wkonopacki',
            'pranithlakshman',
            'stock_sunfish',
            'yoda1210',
            'tactical_brilliance',
            'hoffmaal',
            'roshini2013',
          ],
        },
      },
    },
    {
      interval: { start: 1792713600000, end: 1792800000000 },
      correspondenceMoves: {
        nb: 2,
        games: [
          {
            id: 'Zc4deC1n',
            color: 'white',
            url: 'https://lichess.org/game/Zc4deC1n',
            opponent: { user: 'neio4', rating: 1500 },
          },
        ],
      },
      follows: {
        in: {
          ids: [
            'xsage420',
            'rafarel45',
            'dhananjay2106',
            'foyerr',
            'blckghost',
            'arya_iran',
            'tipee',
            'tactical_knockout',
            'simplechess_vn',
            'shivanshibaxi25',
            'yusacom',
            'weils',
            'flora-ascollcocteau',
            'boombox2000',
            'lmslyon',
          ],
          nb: 19,
        },
      },
      posts: [
        {
          topicUrl: 'https://lichess.org/forum/lichess-feedback/cannot-see-the-ongoing-games',
          topicName: 'Cannot see the ongoing games',
          posts: [
            {
              url: 'https://lichess.org/forum/redirect/post/D3l2BVcj',
              text: 'It will be fixed next time lichess restart, in a day or 3.',
            },
          ],
        },
        {
          topicUrl: 'https://lichess.org/forum/lichess-feedback/puzzle-hbhje',
          topicName: 'Puzzle #hBHje',
          posts: [
            {
              url: 'https://lichess.org/forum/redirect/post/ZcT4PgVx',
              text: "Indeed stockfish eventually changes its mind. I'm adding it to the list of bad puzzles so it's no longer selected: https://github.com/ornicar/lichess-puzzler/commit/7a0c78c1d1128378c91cccab1a28c084907aa156",
            },
          ],
        },
      ],
      stream: true,
    },
    {
      interval: { start: 1792627200000, end: 1792713600000 },
      games: { rapid: { win: 1, loss: 0, draw: 0, rp: { before: 1823, after: 1836 } } },
      puzzles: { score: { win: 0, loss: 1, draw: 0, rp: { before: 1929, after: 1916 } } },
      follows: {
        in: {
          ids: [
            'qx4827',
            'derauch',
            'mechaturk_1903',
            'dabash',
            'neio4',
            'yaandex',
            'changmao',
            'pfirsich_224',
            'compost83',
            'richie_peach',
            'cb_thiven',
            'jjedynak',
          ],
        },
        out: { ids: ['chess-art-us', 'neio4'] },
      },
      posts: [
        {
          topicUrl: 'https://lichess.org/forum/lichess-feedback/user-report-stopped-working',
          topicName: 'User report stopped working',
          posts: [
            { url: 'https://lichess.org/forum/redirect/post/uIeVnmDU', text: 'On it!' },
            { url: 'https://lichess.org/forum/redirect/post/bpVZYylP', text: "It's fixed" },
          ],
        },
      ],
      stream: true,
    },
    {
      interval: { start: 1792540800000, end: 1792627200000 },
      games: { rapid: { win: 2, loss: 0, draw: 0, rp: { before: 1798, after: 1823 } } },
      puzzles: { score: { win: 0, loss: 1, draw: 0, rp: { before: 1945, after: 1929 } } },
      follows: {
        in: {
          ids: [
            'nath1915',
            'bordels',
            'advaitunde',
            'mysticalbreeze',
            'cold_sewy12',
            'aziz55255',
            'aryannvind',
            'kqrm51789',
            'accidentalgenius_mp5',
            'ilikecheese65',
            'harshithsai',
          ],
        },
        out: { ids: ['taketaketakeapp'] },
      },
      stream: true,
    },
    {
      interval: { start: 1792454400000, end: 1792540800000 },
      games: { rapid: { win: 2, loss: 0, draw: 0, rp: { before: 1774, after: 1798 } } },
      puzzles: { score: { win: 0, loss: 1, draw: 0, rp: { before: 1955, after: 1945 } } },
      follows: {
        in: {
          ids: [
            'grandslamdunk44',
            'kartikagr',
            'catnip77',
            'clappingqueens',
            'theimporentsmoves145',
            'silentbutdeadly1',
            'hu4rc2',
            'arnekrayer',
            'phamhuynhdangkhoa',
          ],
        },
      },
      stream: true,
    },
  ],
}
export const PuzzlesGetDailyPuzzleJsonExample = {
  value: {
    game: {
      id: 'FyCFwzjd',
      perf: { key: 'blitz', name: 'Blitz' },
      rated: true,
      players: [
        { name: 'h21', id: 'h21', color: 'white', rating: 1974 },
        { name: 'ratomir', flair: 'nature.bat', id: 'ratomir', color: 'black', rating: 1954 },
      ],
      pgn: 'd4 Nf6 Bg5 d5 Nf3 e6 e3 Nbd7 Bd3 Bd6 O-O O-O Nbd2 c6 Rc1 Re8 c3 e5 dxe5 Nxe5 Nxe5 Bxe5 Bb1 Bxh2+',
      clock: '3+2',
    },
    puzzle: {
      id: 'm5n0s',
      rating: 1957,
      plays: 85080,
      solution: ['g1h2', 'f6g4', 'd1g4', 'c8g4', 'g5d8'],
      themes: ['opening', 'advantage', 'long', 'hangingPiece'],
      fen: 'r1bqr1k1/pp3ppp/2p2n2/3p2B1/8/2P1P3/PP1N1PPb/1BRQ1RK1 w - - 0 1',
      lastMove: 'e5h2',
      initialPly: 23,
    },
  },
}
export const PuzzlesGetPuzzleByIdJsonExample = {
  value: {
    game: {
      id: 'AHGPPS44',
      perf: { key: 'blitz', name: 'Blitz' },
      rated: true,
      players: [
        {
          name: 'EricRosen',
          title: 'IM',
          flair: 'travel-places.ambulance',
          patron: true,
          patronColor: 10,
          id: 'ericrosen',
          color: 'white',
          rating: 2642,
        },
        {
          name: 'Anton_Volovikov',
          title: 'FM',
          id: 'anton_volovikov',
          color: 'black',
          rating: 2619,
        },
      ],
      pgn: 'd4 d5 Bf4 Bf5 Nf3 e6 c4 Nf6 Nc3 Bd6 Bg3 Nbd7 e3 O-O c5 Bxg3 hxg3 h6 Bd3 Ne4 Qc2 Ndf6 Nd2 Nxc3 Bxf5 exf5 bxc3 Ne4 Nxe4 fxe4 Rb1 b6 Rh5 bxc5 Rb5 cxd4 cxd4 c6 Qxc6 Rc8 Qxd5 Qf6 Qxe4 Rc1+ Ke2 Qa6 Qd5 Rc2+ Kf3 g6 Rxh6 Qf6+ Ke4',
      clock: '3+0',
    },
    puzzle: {
      id: 'PSjmf',
      rating: 2699,
      plays: 872,
      solution: ['g8g7', 'd5e5', 'f6e5'],
      themes: ['endgame', 'master', 'short', 'masterVsMaster', 'crushing'],
      fen: '5rk1/p4p2/5qpR/1R1Q4/3PK3/4P1P1/P1r2PP1/8 b - - 1 1',
      lastMove: 'f3e4',
      initialPly: 52,
    },
  },
}
export const PuzzlesGetNewPuzzleJsonExample = {
  value: {
    game: {
      id: 'cvwQRBfx',
      perf: { key: 'blitz', name: 'Blitz' },
      rated: true,
      players: [
        { name: 'Z-NalbandianSlava-2U', id: 'z-nalbandianslava-2u', color: 'white', rating: 2240 },
        { name: 'KventinKorvalya', id: 'kventinkorvalya', color: 'black', rating: 2057 },
      ],
      pgn: 'd4 d5 Nf3 e6 c4 Nf6 Nc3 Be7 Bg5 b6 e3 Bb7 Bd3 Nbd7 O-O O-O Rc1 Rc8 Qe2 Ne4 Bf4 c5 Rfd1 cxd4 exd4 f5 h3 Qe8 cxd5 exd5 Nb5 Qg6 a3 a6 Nc3 b5 Ne5 Nxe5 Bxe5 Bf6 Na2 Rfe8 Bxf6 Qxf6 Rxc8 Bxc8 Qc2 h6 f3 Ng5 Kh1 f4 Nc3 Bb7 Qf2 Re3 Bb1 Qe6 Qh4 Qf6 Ba2 Qf5 Bb1 Qf6 Ba2 Qf5 Bb1 Qf7 Qf2 Qh5 Kh2 Bc8 Nxd5 Bxh3 Nxe3',
      clock: '5+0',
    },
    puzzle: {
      id: 'G9itW',
      rating: 1873,
      plays: 313,
      solution: ['h3g2', 'h2g2', 'h5h3', 'g2g1', 'g5f3', 'f2f3', 'h3f3'],
      themes: [
        'middlegame',
        'crushing',
        'attraction',
        'sacrifice',
        'discoveredAttack',
        'deflection',
        'veryLong',
      ],
      fen: 'r1bqr1k1/pp3ppp/2p2n2/3p2B1/8/2P1P3/PP1N1PPb/1BRQ1RK1 w - - 0 1',
      lastMove: 'e5h2',
      initialPly: 74,
    },
  },
}
export const PuzzlesGetMultiplePuzzlesAtOnceJsonExample = {
  value: {
    puzzles: [
      {
        game: {
          id: 'LbeqZ2Cb',
          perf: { key: 'classical', name: 'Classical' },
          rated: true,
          players: [
            {
              name: 'Abdul',
              flair: 'people.leftwards-hand-medium-light-skin-tone',
              id: 'abdul',
              color: 'white',
              rating: 1718,
            },
            {
              name: 'David',
              flair: 'people.pregnant-person-medium-dark-skin-tone',
              id: 'david',
              color: 'black',
              rating: 1777,
            },
          ],
          pgn: 'e4 c5 c3 e6 d4 d5 dxc5 Bxc5 exd5 exd5 Bb5+ Nc6 Nf3 Nf6 O-O O-O Bg5 h6 Bh4 a6 Bd3 Bg4 h3 Bh5 Nbd2 Re8 Qb3 b5 a4 Na5 Qc2 Nc4 b3 Ne5 Nxe5 Rxe5 axb5 axb5 Rxa8 Qxa8 Bxf6 gxf6 Bxb5 Rg5 Re1 Qb7 Be2 Bxe2 Rxe2 d4 Ne4 Rg6 f3',
          clock: '30+0',
        },
        puzzle: {
          id: '0haqU',
          rating: 1167,
          plays: 24912,
          solution: ['d4d3', 'e4c5', 'd3c2', 'c5b7', 'c2c1q'],
          themes: ['endgame', 'advancedPawn', 'crushing', 'long', 'promotion', 'discoveredAttack'],
          initialPly: 52,
        },
      },
      {
        game: {
          id: '4MTjzIm6',
          perf: { key: 'rapid', name: 'Rapid' },
          rated: true,
          players: [
            {
              name: 'Abubakar',
              flair: 'people.ballet-dancer-dark-skin-tone',
              id: 'abubakar',
              color: 'white',
              rating: 1858,
            },
            {
              name: 'Suresh',
              flair: 'people.mrs-claus',
              id: 'suresh',
              color: 'black',
              rating: 1896,
            },
          ],
          pgn: 'd4 Nf6 Bf4 d6 e3 Nbd7 Nf3 g6 Be2 Bg7 c4 O-O Nc3 a6 h3 b6 O-O Bb7 a4 Qe8 d5 h6 Re1 Nh5 Bh2 e5 e4 Nf4 Bxf4 exf4 Nd4 Ne5 b3 Bc8 Rc1 Bd7 Rc2 Qc8 Bd3 g5 Rce2 g4 Nf5 f3',
          clock: '10+5',
        },
        puzzle: {
          id: '0NNEG',
          rating: 1102,
          plays: 16937,
          solution: ['f5e7', 'g8h8', 'e7c8'],
          themes: ['middlegame', 'short', 'fork', 'advantage'],
          initialPly: 43,
        },
      },
    ],
    glicko: { rating: 1815, deviation: 75.47 },
  },
}
export const PuzzlesSolveMultiplePuzzlesAtOnceJsonExample = {
  value: {
    puzzles: [
      {
        game: {
          id: 'Tm5z62mh',
          perf: { key: 'rapid', name: 'Rapid' },
          rated: true,
          players: [
            {
              name: 'Anthony',
              flair: 'people.elf-medium-skin-tone',
              patron: true,
              patronColor: 1,
              id: 'anthony',
              color: 'white',
              rating: 1665,
            },
            {
              name: 'Elena',
              title: 'IM',
              flair: 'people.woman-health-worker-medium-light-skin-tone',
              patron: true,
              patronColor: 1,
              id: 'elena',
              color: 'black',
              rating: 1680,
            },
          ],
          pgn: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 d5 exd5 Nxd5 Bg5 Be7 Bxe7 Ndxe7 Ng5 Nd5 Bxd5 Qxd5 Nc3',
          clock: '10+0',
        },
        puzzle: {
          id: '1Uimg',
          rating: 1503,
          plays: 10405,
          solution: ['d5g2', 'd1f3', 'g2g5'],
          themes: ['middlegame', 'fork', 'short', 'crushing'],
          initialPly: 18,
        },
      },
      {
        game: {
          id: 'ThUinPS8',
          perf: { key: 'classical', name: 'Classical' },
          rated: true,
          players: [
            {
              name: 'Salma',
              flair: 'people.leftwards-pushing-hand',
              id: 'salma',
              color: 'white',
              rating: 1656,
            },
            {
              name: 'Ana',
              title: 'WNM',
              flair: 'people.woman-getting-massage-medium-skin-tone',
              id: 'ana',
              color: 'black',
              rating: 1779,
            },
          ],
          pgn: 'Nf3 Nf6 d4 e6 c4 b6 Nc3 Bb4 Qb3 a5 a3 Be7 e4 Bb7 Bd3 O-O Bf4 Nh5 Be3 Nf6 d5 Ba6 e5 Ng4 Bd2 f6 h3 Nxe5 Nxe5 fxe5 Nb5 c6 d6 Bh4 Nc7 Ra7 g3 Bf6 Nxa6 Nxa6 Qc2 g6 h4 Nc5 Be2 Qb8 h5 Kf7 hxg6+ hxg6 Rh7+ Ke8 Qxg6+ Kd8 Bg5 Bxg5 Qxg5+ Kc8 Qxe5 Rf5 Rh8+ Kb7 Rxb8+ Kxb8 Qh8+ Kb7 Qg8 Ra8 Qg7 Raf8 f3 R5f7 Qc3 Rh7 Kf2',
          clock: '30+0',
        },
        puzzle: {
          id: '7PcY5',
          rating: 1549,
          plays: 16002,
          solution: ['c5e4', 'f2e3', 'e4c3'],
          themes: ['endgame', 'short', 'advantage', 'pin'],
          initialPly: 74,
        },
      },
    ],
    glicko: { rating: 1815.86, deviation: 77.16 },
    rounds: [{ id: '0haqU', win: true, ratingDiff: 0 }],
  },
}
export const PuzzlesGetYourPuzzleActivityJsonExample = {
  value: {
    date: 1793058159900,
    win: true,
    puzzle: {
      id: '0haqU',
      rating: 1167,
      plays: 24913,
      solution: ['d4d3', 'e4c5', 'd3c2', 'c5b7', 'c2c1q'],
      themes: ['endgame', 'advancedPawn', 'crushing', 'long', 'promotion', 'discoveredAttack'],
      fen: '6k1/1q3p2/5prp/2b5/3pN3/1PP2P1P/2Q1R1P1/6K1 b - - 0 1',
      lastMove: 'f2f3',
    },
  },
}
export const PuzzlesGetPuzzlesToReplayJsonExample = {
  value: {
    replay: {
      days: 90,
      theme: 'mix',
      nb: 5,
      remaining: ['8cQU4', 'DqEoW', '7Ex6n', '2NMq3', 'CHCKm'],
    },
    angle: {
      key: 'mix',
      name: 'Puzzle Themes',
      desc: "A mix of everything. You don't know what to expect, so be ready for anything! Just like in real games.",
    },
  },
}
export const PuzzlesGetYourPuzzleDashboardJsonExample = {
  value: {
    days: 30,
    global: { nb: 11, firstWins: 6, replayWins: 0, puzzleRatingAvg: 1564, performance: 1609 },
    themes: {
      middlegame: {
        theme: 'Middlegame',
        results: { nb: 9, firstWins: 5, replayWins: 0, puzzleRatingAvg: 1634, performance: 1690 },
      },
      fork: {
        theme: 'Fork',
        results: { nb: 3, firstWins: 1, replayWins: 0, puzzleRatingAvg: 1611, performance: 1444 },
      },
      endgame: {
        theme: 'Endgame',
        results: { nb: 2, firstWins: 1, replayWins: 0, puzzleRatingAvg: 1250, performance: 1250 },
      },
      advancedPawn: {
        theme: 'Advanced pawn',
        results: { nb: 2, firstWins: 1, replayWins: 0, puzzleRatingAvg: 1250, performance: 1250 },
      },
      defensiveMove: {
        theme: 'Defensive move',
        results: { nb: 2, firstWins: 1, replayWins: 0, puzzleRatingAvg: 1280, performance: 1280 },
      },
      skewer: {
        theme: 'Skewer',
        results: { nb: 2, firstWins: 2, replayWins: 0, puzzleRatingAvg: 1591, performance: 2091 },
      },
      deflection: {
        theme: 'Deflection',
        results: { nb: 1, firstWins: 0, replayWins: 0, puzzleRatingAvg: 1333, performance: 833 },
      },
      sacrifice: {
        theme: 'Sacrifice',
        results: { nb: 1, firstWins: 1, replayWins: 0, puzzleRatingAvg: 2165, performance: 2665 },
      },
      promotion: {
        theme: 'Promotion',
        results: { nb: 1, firstWins: 1, replayWins: 0, puzzleRatingAvg: 1167, performance: 1667 },
      },
      discoveredAttack: {
        theme: 'Discovered attack',
        results: { nb: 1, firstWins: 1, replayWins: 0, puzzleRatingAvg: 1167, performance: 1667 },
      },
      bishopEndgame: {
        theme: 'Bishop endgame',
        results: { nb: 1, firstWins: 0, replayWins: 0, puzzleRatingAvg: 1333, performance: 833 },
      },
      hangingPiece: {
        theme: 'Hanging piece',
        results: { nb: 1, firstWins: 1, replayWins: 0, puzzleRatingAvg: 1631, performance: 2131 },
      },
      interference: {
        theme: 'Interference',
        results: { nb: 1, firstWins: 0, replayWins: 0, puzzleRatingAvg: 1489, performance: 989 },
      },
      attraction: {
        theme: 'Attraction',
        results: { nb: 1, firstWins: 1, replayWins: 0, puzzleRatingAvg: 2165, performance: 2665 },
      },
    },
  },
}
export const PuzzlesGetStormDashboardOfPlayerJsonExample = {
  value: {
    high: { day: 0, week: 0, month: 0, allTime: 33 },
    days: [
      {
        _id: '2025/2/8',
        score: 1,
        moves: 1,
        errors: 0,
        combo: 1,
        time: 180,
        highest: 1020,
        runs: 1,
      },
      {
        _id: '2025/1/23',
        score: 17,
        moves: 35,
        errors: 3,
        combo: 17,
        time: 164,
        highest: 1314,
        runs: 1,
      },
      {
        _id: '2024/12/11',
        score: 16,
        moves: 41,
        errors: 6,
        combo: 20,
        time: 141,
        highest: 1315,
        runs: 1,
      },
    ],
  },
}
export const PuzzlesCreateAndJoinPuzzleRaceJsonExample = {
  value: { id: 'ss8p6', url: 'https://lichess.org/racer/ss8p6' },
}
export const PuzzlesGetRaceResultsJsonExample = {
  value: {
    id: 'nkEw7',
    owner: 'lichess',
    players: [
      {
        name: 'Hossienshirmohamady',
        flair: 'activity.yo-yo',
        id: 'hossienshirmohamady',
        score: 62,
      },
      {
        name: 'Dswift1_Makar-1',
        flair: 'activity.lichess-variant-crazyhouse',
        id: 'dswift1_makar-1',
        score: 41,
      },
      { name: 'ManavKumar1865', id: 'manavkumar1865', score: 50 },
      { name: 'sir_john_doe', id: 'sir_john_doe', score: 40 },
      { name: 'BubblyBakerHound', score: 6 },
      {
        name: 'ttrv',
        flair: 'activity.trophy',
        patron: true,
        patronColor: 10,
        id: 'ttrv',
        score: 37,
      },
      { name: 'FairyGliedt', id: 'fairygliedt', score: 11 },
      { name: 'BecomingWillingRuyLopez', score: 29 },
      { name: 'EternalDrummerSalmon', score: 0 },
      { name: 'AdroitLiterateCoder', score: 0 },
    ],
    puzzles: [
      {
        id: 'oiHY2',
        fen: '1r6/7R/1n2p2p/p2kN3/3P3P/PPp5/2P5/2K5 b - - 1 38',
        line: 'd5d4 e5c6 d4e4 c6b8',
        rating: 1016,
      },
      {
        id: '3EzyJ',
        fen: '8/p3r1pp/1pp5/2p5/3k4/2RP4/PP3KPP/8 b - - 5 38',
        line: 'e7e3 c3c4 d4d3 c4c3 d3d2 c3e3',
        rating: 1031,
      },
      {
        id: 'uclhP',
        fen: '1n1r2k1/N2Prppp/1p6/2p5/2P1p3/P6B/1P3P2/3R1K2 b - - 0 29',
        line: 'b8d7 a7c6 g8f8 c6d8',
        rating: 1062,
      },
      {
        id: 'A6eYH',
        fen: 'r4r2/1p2q3/p1p1p1pQ/3nP3/P5k1/4P3/1P4K1/R4R2 b - - 1 31',
        line: 'e7g5 h6h3',
        rating: 1088,
      },
      {
        id: 'KCUmn',
        fen: 'r1bq1rk1/pppnBppp/2n1p3/3p4/3P3Q/1N1B1P2/PPP3PP/R3K1NR b KQ - 0 11',
        line: 'd8e7 h4h7',
        rating: 1129,
      },
      {
        id: 'V6fYA',
        fen: '5rk1/pp1b2pp/2p4b/2nprp2/5N1P/P1NB1PP1/1PP5/1K2RR2 b - - 1 22',
        line: 'f8d8 e1e5 h6f4 g3f4 c5d3 c2d3',
        rating: 1161,
      },
      {
        id: 'BLlhu',
        fen: 'r4rk1/1b1n1ppp/p2p4/1pqN1PP1/8/5Q2/PPPR3P/2K2B1R b - - 4 17',
        line: 'd7b6 d5e7 g8h8 f3b7',
        rating: 1190,
      },
      {
        id: 'wGzcz',
        fen: 'r1b2rk1/5pp1/1q2pn1p/n2p4/1ppP2N1/4P1P1/PPQ2PP1/1BR1RNK1 b - - 4 19',
        line: 'b4b3 g4f6 g7f6 c2h7',
        rating: 1272,
      },
      {
        id: 'koNaI',
        fen: '4r3/pk1nr3/1pp1q2p/4n3/4QB2/1PP5/P5PP/3R1R1K b - - 9 35',
        line: 'e5g4 e4e6 e7e6 d1d7',
        rating: 1291,
      },
      {
        id: 'UrPl5',
        fen: '1k5r/p6P/1p4p1/1Pp1Pr2/2P5/5NP1/1P4K1/7R b - - 4 31',
        line: 'f5h5 h1h5 g6h5 f3g5',
        rating: 1309,
      },
      {
        id: 'UOc8p',
        fen: 'r3qr2/6pk/3b1p1p/1p1P1N2/p1n3RQ/4P2P/3R1PP1/6K1 b - - 9 30',
        line: 'f8f7 g4g7 f7g7 h4h6 h7g8 h6g7',
        rating: 1327,
      },
      {
        id: 'lz9D3',
        fen: '8/pp6/8/2P5/1Pk4p/P7/6K1/8 b - - 2 45',
        line: 'c4b3 b4b5 b3c4 c5c6 b7c6 b5c6',
        rating: 1414,
      },
      {
        id: '6kFcn',
        fen: 'r1b2r2/5pkp/1qpQ1np1/2n1p3/p3P1P1/P1N2N1P/1PP1BP2/2KR3R b - - 0 17',
        line: 'c5e4 c3e4 f6e4 d6e5',
        rating: 1431,
      },
      {
        id: '6tr7c',
        fen: '2q1r1k1/5pp1/2p4p/3p1N2/3PR2P/2P3P1/2Q2PK1/8 b - - 0 31',
        line: 'e8e4 c2e4 d5e4 f5e7 g8h7 e7c8',
        rating: 1445,
      },
      {
        id: 'mkyEZ',
        fen: '3k1r2/1p3p2/p2P1Q2/P1p5/2P1P3/8/P5PK/2q5 b - - 2 39',
        line: 'd8d7 f6e7 d7c6 e7c7',
        rating: 1459,
      },
      {
        id: 'fX84W',
        fen: '2b2rk1/4b1pp/1q3p2/1p1BN3/1p3Q2/7P/PPP3PK/5R2 b - - 1 25',
        line: 'g8h8 e5g6 h7g6 f4h4',
        rating: 1479,
      },
      {
        id: 'MI2jt',
        fen: '5rk1/1rpq2b1/Q1np2pp/3Npp2/2P1P3/3P2P1/P3NPBP/5RK1 b - - 0 20',
        line: 'b7a7 a6c6 d7c6 d5e7 g8h8 e7c6',
        rating: 1559,
      },
      {
        id: 'Yz0fD',
        fen: 'r1bqkb1r/pp1n1ppp/5n2/1B1pp3/3P4/2N1PN2/PP3PPP/R1BQK2R b KQkq - 1 7',
        line: 'f8d6 d4e5 d6e5 f3e5',
        rating: 1575,
      },
      {
        id: 'gLXCp',
        fen: 'r1b2rk1/ppq3b1/2pp4/4pP2/3P2p1/2PB2Pn/PP1N2K1/R2Q2BR b - - 0 24',
        line: 'c8f5 d3f5 f8f5 d1g4 h3f4 g3f4',
        rating: 1588,
      },
      {
        id: 'jAqV7',
        fen: '6k1/1ppr1pp1/pb5B/8/P1Q5/2P4P/1P3qPK/R7 b - - 0 30',
        line: 'g7h6 c4g4 g8f8 g4d7 f2f4 h2h1',
        rating: 1604,
      },
      {
        id: 'EhkBX',
        fen: '3r2k1/pp4pp/5p2/q2Rp3/2Q5/1P6/P3RPPP/6K1 b - - 0 27',
        line: 'a5d5 e2d2 d5c4 d2d8 g8f7 b3c4',
        rating: 1615,
      },
      {
        id: 'ECY0A',
        fen: '4rrk1/1p3p2/5q2/p2pp3/4N3/1BPP2R1/Pb3PP1/1N4K1 b - - 1 27',
        line: 'f6g7 e4f6 g8h8 g3h3 g7h6 h3h6',
        rating: 1695,
      },
      {
        id: 'XmDE6',
        fen: 'rR4k1/p1p1brp1/2q2pNp/2n1p3/3p2Q1/3P2BP/2P2PP1/1R4K1 b - - 5 24',
        line: 'a8b8 b1b8 e7f8 b8f8 f7f8 g6e7',
        rating: 1707,
      },
      {
        id: 'RWGfE',
        fen: '3rkbr1/pp3p1p/5p2/2p5/2P1P1b1/q2n1N2/P1QBB1PP/1R3K1R b - - 11 19',
        line: 'b7b6 b1b3 a3a4 e2d3 g4f3 g2f3',
        rating: 1726,
      },
      {
        id: '52zOY',
        fen: '8/p1r2k1p/1p3p2/1P1p4/1QbBnPqN/6P1/P6P/4R1K1 b - - 2 40',
        line: 'e4g3 h2g3 g4g3 h4g2',
        rating: 1737,
      },
      {
        id: 'fT2rI',
        fen: '8/4n1p1/p2BPk1p/PB1p4/1P1P4/2P2K2/3b4/8 b - - 0 45',
        line: 'a6b5 d6e7 f6e7 a5a6',
        rating: 1753,
      },
      {
        id: 'YGDJo',
        fen: '5n2/p1n5/1pP1kqp1/7p/1P3N2/P1Q1P3/7K/8 b - - 13 40',
        line: 'e6f5 e3e4 f5f4 c3f6',
        rating: 1829,
      },
      {
        id: 'rH2VZ',
        fen: 'r3kb1r/1pp2pp1/p1n2q1p/4N3/Q2PB1b1/2P1P1P1/PP3PP1/R3K2R b KQkq - 1 13',
        line: 'g4d7 e5d7 e8d7 d4d5 b7b5 d5c6',
        rating: 1875,
      },
      {
        id: 'aKemL',
        fen: 'r1b1kbnr/ppppqppp/6n1/1N2P3/3P4/8/PPP1QPPP/R1B1KB1R b KQkq - 4 8',
        line: 'd7d6 b5c7 e8d8 c7a8',
        rating: 1899,
      },
      {
        id: 'pYMPH',
        fen: 'r1bqkb1r/p1pn3p/2p1pp2/3p2B1/3N4/3P4/PPP2PPP/RN1QK2R b KQkq - 1 9',
        line: 'f6g5 d1h5 e8e7 d4c6 e7d6 c6d8',
        rating: 1925,
      },
      {
        id: 'zwwhE',
        fen: 'r7/2P2pkp/4p1p1/8/3bN3/1R4PP/5PK1/8 b - - 0 39',
        line: 'a8c8 e4d6 c8c7 d6e8 g7g8 e8c7',
        rating: 1940,
      },
      {
        id: 'pe36T',
        fen: '6k1/pbp1R1pp/1p6/8/2P3P1/1PKB4/P4r2/8 b - - 4 36',
        line: 'f2f7 e7e8 f7f8 d3h7 g8f7 h7g6',
        rating: 1967,
      },
      {
        id: 'J1B1v',
        fen: '6k1/4rp2/6p1/1p1p4/3q4/3PpR1Q/2r3PP/4R2K b - - 1 29',
        line: 'c2f2 h3c8 g8g7 f3h3 d4h4 h3h4',
        rating: 1988,
      },
      {
        id: 'GkNRd',
        fen: '3r1rk1/1p2bppp/p1q1b3/2p5/4B3/4BP2/PPP3PP/R1QR2K1 b - - 5 17',
        line: 'e6d5 d1d5 d8d5 c2c4 d5d6 e4c6',
        rating: 2007,
      },
      {
        id: 'SvmVG',
        fen: 'r2r1k2/p4ppp/3p2n1/6Q1/3N4/2P5/Pq3PPP/1R2R1K1 b - - 1 21',
        line: 'd8e8 e1e8 a8e8 d4e6 e8e6 g5d8 e6e8 d8e8 f8e8 b1b2',
        rating: 2018,
      },
      {
        id: 'Z9d0B',
        fen: 'r3kb1r/pp3ppp/2p1pq2/3P1n2/5N2/3Q1P2/PPPB2PP/R4RK1 b kq - 0 15',
        line: 'c6d5 d3b5 e8d8 b5b7',
        rating: 2036,
      },
      {
        id: 'vdTvR',
        fen: '3r1r1k/p3q1p1/1pQb2Pp/3Rp1p1/4P3/3R1PB1/P5K1/8 b - - 11 37',
        line: 'e7f6 d5d6 d8d6 c6d6 f6d6 d3d6',
        rating: 2048,
      },
      {
        id: 'glKGa',
        fen: '8/p6p/1pk2pp1/2p1pP2/2NnP1PP/PP2K3/8/8 b - - 1 34',
        line: 'd4b3 f5g6 h7g6 h4h5 g6h5 g4h5',
        rating: 2067,
      },
      {
        id: 'G7VSz',
        fen: '8/1p4R1/4p3/3rPkp1/8/4K1P1/5P2/8 b - - 4 40',
        line: 'b7b6 f2f4 g5f4 g3f4 d5e5 f4e5',
        rating: 2076,
      },
      {
        id: 'sF6cP',
        fen: '3rr1k1/2p2ppp/pp2bq2/2n5/7P/2N5/PPPR1QP1/1K3B1R b - - 0 22',
        line: 'e6a2 b1a2 d8d2 f2d2',
        rating: 2089,
      },
      {
        id: '7YkHn',
        fen: '4r1k1/p4pN1/1p1qr2p/2pn4/1P1p3R/P4PP1/3Q1PK1/7R b - - 0 28',
        line: 'e6e2 g7e8 e2d2 e8d6',
        rating: 2104,
      },
      {
        id: 'j7Rjj',
        fen: '1rb1kb1r/3pqp1p/pn3P2/4p1QB/1p6/1P2B3/6PP/5RK1 b k - 0 23',
        line: 'e7e6 h5f7 e6f7 g5e5 e8d8 e5b8',
        rating: 2111,
      },
      {
        id: 'fgreb',
        fen: '6k1/2r4p/1pP5/1P3p2/4p3/2R5/1r3P1P/3R2K1 b - - 1 33',
        line: 'b2b5 d1d7 c7d7 c6d7 b5d5 c3c8',
        rating: 2120,
      },
      {
        id: 'paaOW',
        fen: '2BQ4/6Rp/4P3/2Pp1p1k/br1P4/1p2q3/7K/8 b - - 0 40',
        line: 'b4d4 g7h7 h5g4 h7h4 g4f3 h4h3 f3f2 h3e3',
        rating: 2135,
      },
      {
        id: 'NBV0m',
        fen: 'r2q1rk1/ppp2pb1/3nb1pp/8/8/2NB1N2/PP1Q1PPP/3RR1K1 b - - 1 15',
        line: 'd6c4 d3c4 e6c4 d2f4',
        rating: 2143,
      },
      {
        id: 'W8D1X',
        fen: '5r2/4N3/p1R1p3/1k1p4/P2P2qr/6P1/1P3P2/5RK1 b - - 0 37',
        line: 'b5a4 c6b6 g4g3 f2g3 f8f1 g1f1',
        rating: 2154,
      },
      {
        id: 'HYmzY',
        fen: '3r3k/5p1p/3P4/8/R3Q3/1P2p3/K1Pq4/8 b - - 8 37',
        line: 'd8d6 e4e5 h8g8 a4a8 d6d8 e5g5',
        rating: 2169,
      },
      {
        id: 'QqJEy',
        fen: 'r7/7k/p4Qp1/1p3b2/4p3/2P2q2/PPB5/1K1R4 b - - 2 32',
        line: 'e4e3 d1d7 h7h6 f6h4 f3h5 h4f4',
        rating: 2180,
      },
      {
        id: '9v76Q',
        fen: '2k5/pb3P2/1pnqp2p/3p3P/P1pP1Pr1/2P5/2PQ4/1R1KR3 b - - 0 28',
        line: 'd6f4 d2e2 f4f7 e2g4',
        rating: 2196,
      },
      {
        id: 'HIjI8',
        fen: '7r/2pk2pp/p7/P5B1/3Q3P/P4q2/2P1rP2/1R4K1 b - - 4 26',
        line: 'd7e6 d4c4 e6f5 c4f7 f5g4 b1b4 e2e4 f7e6',
        rating: 2211,
      },
      {
        id: 'hIwiE',
        fen: '8/7p/8/5pPP/2p1k3/8/2K5/8 b - - 0 52',
        line: 'e4e5 h5h6 e5f4 g5g6',
        rating: 2224,
      },
      {
        id: 'jN5Ts',
        fen: 'r4rk1/1R1R3p/5ppq/8/p2QP3/2P5/2P2P2/5K2 b - - 1 33',
        line: 'a4a3 d4c4 g8h8 c4c7 h6h1 f1e2 h1e4 e2d2',
        rating: 2242,
      },
      {
        id: '6tSB4',
        fen: '2r1k2r/3b3p/1p2Rpp1/p7/3p1PQ1/6PK/P1q4P/1N2R3 b k - 0 32',
        line: 'd7e6 g4e6 e8f8 e6f6 f8g8 f6e6',
        rating: 2252,
      },
      {
        id: 'M98Hk',
        fen: '7r/1pq3kp/3pB1pR/2pPb1P1/5r2/pP1Q4/P1P5/1K5R b - - 5 27',
        line: 'c7e7 h6h7 h8h7 h1h7 g7f8 h7e7',
        rating: 2273,
      },
      {
        id: 'z57yq',
        fen: '8/2r3k1/3R2R1/1p2P1p1/6Pp/4r2P/6K1/8 b - - 11 48',
        line: 'g7f7 d6f6 f7e8 g6g8 e8d7 f6d6 d7e7 g8g7 e7f8 g7c7',
        rating: 2282,
      },
      {
        id: 'zPOBo',
        fen: '8/8/7p/1BKPkp1P/b5p1/8/6P1/8 b - - 1 43',
        line: 'f5f4 b5a4 f4f3 g2g3 f3f2 a4b5',
        rating: 2297,
      },
      {
        id: '6b1KE',
        fen: 'r4rk1/pp3ppp/5n1B/7q/2PP4/3B1b2/P1PQ1P1P/R3K1R1 b Q - 2 15',
        line: 'h5h2 g1g7 g8h8 d2g5 a8e8 e1d2 h2f2 d2c3 f6e4 d3e4 f2d4 c3d4',
        rating: 2309,
      },
      {
        id: 'EAPaS',
        fen: '6k1/p6p/1b3N2/1Q4K1/4q3/P5P1/2P1p2P/6r1 b - - 1 38',
        line: 'g8g7 b5d7 g7f8 d7c8 f8f7 c8g8',
        rating: 2337,
      },
      {
        id: 'PJswp',
        fen: '6k1/2p3b1/p3p1q1/1pBrPp2/1Pn1NP2/2P2QR1/P4PKP/2r5 b - - 7 35',
        line: 'g6h6 e4f6 g8f7 f6d5 c4d2 f3e3',
        rating: 2354,
      },
      {
        id: 'fg9uw',
        fen: 'r3n1k1/p5bp/1pq3p1/2p5/8/1PP2N2/PB2Q1PP/2R2K2 b - - 1 22',
        line: 'e8d6 e2e6 g8h8 c1d1 c6e4 e6d6',
        rating: 2361,
      },
      {
        id: 'UaOV4',
        fen: 'r1bq1k1r/pppp1Bpp/2n5/4P1B1/1bQ5/2n2N2/P4PPP/R4K1R b - - 3 12',
        line: 'd7d5 c4f4 d8d7 f7e6 f8e8 e6d7',
        rating: 2374,
      },
      {
        id: '6q7pY',
        fen: '8/8/2p5/pp3p1p/2kPpPpP/P1P3P1/1PK5/8 b - - 3 52',
        line: 'e4e3 b2b3 c4d5 c2d3 e3e2 c3c4',
        rating: 2386,
      },
      {
        id: 'WU2iW',
        fen: 'rnb1rk2/ppp4p/6pb/q3P3/2B1Q3/2P5/P5PP/3R1RK1 b - - 0 20',
        line: 'c8f5 f1f5 f8g7 f5f7 g7h8 e4h4 a5b6 g1h1',
        rating: 2399,
      },
      {
        id: 'ruvnu',
        fen: '2k2Q2/p5p1/2r5/1p3p1p/4q2b/1PP4P/P3p1PB/4R2K b - - 7 35',
        line: 'c8b7 f8b8 b7a6 h2g1 c6b6 g1b6',
        rating: 2413,
      },
      {
        id: '09L17',
        fen: '8/8/1p1P1k2/p4P1p/1P2K3/8/8/8 b - - 0 55',
        line: 'a5b4 e4d5 b4b3 d6d7 f6e7 d5c6 b3b2 f5f6 e7f7 d7d8q b2b1q d8e7 f7g6 e7g7 g6f5 g7h7 f5f6 h7b1',
        rating: 2424,
      },
      {
        id: 'sXZNJ',
        fen: '2r3k1/p2P1ppp/5q2/Q2p4/3np3/B3P1Pb/P3BP1P/3R3K b - - 0 28',
        line: 'h3d7 e3d4 f6f2 a5e1',
        rating: 2444,
      },
      {
        id: 'M2T99',
        fen: '8/k7/3K4/2Q2p2/8/8/6P1/4q3 b - - 1 54',
        line: 'a7a6 d6c7 e1g3 c5d6 g3d6 c7d6',
        rating: 2458,
      },
      {
        id: 'yLsF4',
        fen: 'r1b2r2/ppq3k1/2nRp3/5pR1/4Q3/PP4P1/4P2P/7K b - - 0 24',
        line: 'g7f6 e4f5 f6e7 g5g7 e7d6 f5d3',
        rating: 2476,
      },
      {
        id: 'N1FQs',
        fen: '5nk1/p4rpp/1p2p3/4P1QP/1P3P2/P1q5/2pR2P1/2B4K b - - 3 31',
        line: 'f7d7 d2d7 f8d7 h5h6 g8f7 h6g7',
        rating: 2496,
      },
    ],
    startsAt: 1758635599928,
    finishesAt: 1758635689928,
  },
}
export const UsersGetUsersByIdJsonExample = {
  value: [
    {
      id: 'thibault',
      username: 'thibault',
      perfs: {
        ultraBullet: { games: 3, rating: 1688, rd: 363, prog: 0, prov: true },
        bullet: { games: 7483, rating: 1774, rd: 103, prog: -22 },
        blitz: { games: 11924, rating: 1744, rd: 48, prog: -4 },
        rapid: { games: 922, rating: 1836, rd: 65, prog: 13 },
        classical: { games: 25, rating: 1858, rd: 249, prog: 48, prov: true },
        correspondence: { games: 377, rating: 1942, rd: 176, prog: -12, prov: true },
        chess960: { games: 348, rating: 1551, rd: 272, prog: 61, prov: true },
        kingOfTheHill: { games: 94, rating: 1744, rd: 291, prog: 14, prov: true },
        threeCheck: { games: 66, rating: 1728, rd: 264, prog: 132, prov: true },
        antichess: { games: 73, rating: 1465, rd: 256, prog: -56, prov: true },
        atomic: { games: 99, rating: 1633, rd: 303, prog: 18, prov: true },
        horde: { games: 46, rating: 1592, rd: 285, prog: -20, prov: true },
        racingKings: { games: 13, rating: 1552, rd: 334, prog: -75, prov: true },
        crazyhouse: { games: 50, rating: 1567, rd: 301, prog: -34, prov: true },
        puzzle: { games: 6001, rating: 1930, rd: 68, prog: 0 },
        storm: { runs: 44, score: 33 },
        racer: { runs: 84, score: 51 },
        streak: { runs: 49, score: 33 },
      },
      flair: 'symbols.transgender-flag',
      patron: true,
      patronColor: 10,
      verified: true,
      createdAt: 1290415680000,
      profile: {
        bio: 'I also produce organic dog meat at https://www.elwooddogmeat.com/',
        realName: 'Thibault Duplessis',
        links: 'github.com/ornicar\nmas.to/@thibault',
      },
      seenAt: 1793057687291,
      playTime: { total: 6701989, tv: 18024 },
    },
    {
      id: 'maia1',
      username: 'maia1',
      perfs: {
        bullet: { games: 232871, rating: 1544, rd: 45, prog: -1 },
        blitz: { games: 447373, rating: 1342, rd: 45, prog: -34 },
        rapid: { games: 647360, rating: 1554, rd: 45, prog: -21 },
        classical: { games: 164567, rating: 1685, rd: 45, prog: -22 },
        correspondence: { games: 265, rating: 1527, rd: 227, prog: -18, prov: true },
      },
      title: 'BOT',
      verified: true,
      createdAt: 1582579972726,
      profile: {
        bio: 'Maia is a human-like neural network chess engine. This version was trained by learning from over 10 million Lichess games between 1100s. \r\n\r\nMaia Chess is an ongoing research project aiming to make a more human-friendly, useful, and fun chess AI. For more information go to maiachess.com. You can also play against @maia5 and @maia9. Developed by @ashtonanderson, @sidsen and @reidmcy.',
        realName: 'Maia Chess 1100',
        links:
          'https://maiachess.com\r\nhttps://github.com/CSSLab/maia-chess\r\nhttps://twitter.com/maiachess',
      },
      seenAt: 1793057870119,
      playTime: { total: 1385687631, tv: 3032647, human: 1115347482 },
    },
    {
      id: 'maia5',
      username: 'maia5',
      perfs: {
        bullet: { games: 70033, rating: 1672, rd: 45, prog: 3 },
        blitz: { games: 206748, rating: 1500, rd: 45, prog: 27 },
        rapid: { games: 236314, rating: 1620, rd: 45, prog: 16 },
        classical: { games: 58085, rating: 1718, rd: 45, prog: 12 },
        correspondence: { games: 18, rating: 1792, rd: 248, prog: 30, prov: true },
      },
      title: 'BOT',
      verified: true,
      createdAt: 1582580198358,
      profile: {
        bio: 'Maia is a human-like neural network chess engine. This version was trained by learning from over 10 million Lichess games between 1500s. Maia Chess is an ongoing research project aiming to make a more human-friendly, useful, and fun chess AI. For more information go to maiachess.com. You can also play @maia1 and @maia9. Developed by @ashtonanderson,  @sidsen and @reidmcy.',
        realName: 'Maia Chess 1500',
        links:
          'https://maiachess.com\r\ngithub.com/CSSLab/maia-chess\r\nhttps://twitter.com/maiachess',
      },
      seenAt: 1793057573379,
      playTime: { total: 623660654, tv: 3862501, human: 466772466 },
    },
  ],
}
export const AccountGetMyProfileJsonExample = {
  value: {
    id: 'bobby',
    username: 'Bobby',
    perfs: {
      bullet: { games: 203, rating: 1755, rd: 90, prog: -8 },
      blitz: { games: 674, rating: 1623, rd: 64, prog: 43 },
      rapid: { games: 337, rating: 1824, rd: 56, prog: 20 },
      classical: { games: 253, rating: 1756, rd: 45, prog: -45 },
      correspondence: { games: 115, rating: 1648, rd: 56, prog: 7 },
      chess960: { games: 174, rating: 1649, rd: 48, prog: 16 },
      kingOfTheHill: { games: 291, rating: 1781, rd: 90, prog: -1 },
      threeCheck: { games: 59, rating: 1622, rd: 76, prog: 26 },
      antichess: { games: 481, rating: 1650, rd: 79, prog: 42 },
      atomic: { games: 609, rating: 1759, rd: 80, prog: 17 },
      horde: { games: 57, rating: 1785, rd: 106, prog: -20 },
      crazyhouse: { games: 11, rating: 1795, rd: 45, prog: 3 },
      puzzle: { games: 334, rating: 1815, rd: 75, prog: 44 },
    },
    flair: 'symbols.left-luggage',
    createdAt: 1792561760182,
    profile: {
      flag: 'MZ',
      location: 'Bobby City',
      bio: 'In proportion as exchange bursts its local bonds, and the value of commodities more and more expands into an embodiment of human labour in the abstract, in the same proportion the character of money attaches itself to commodities that are by nature fitted to perform the social function of a universal equivalent. Those commodities are the precious m',
      fideRating: 1725,
      uscfRating: 1566,
      ecfRating: 1641,
      rcfRating: 1832,
      cfcRating: 1913,
      dsbRating: 1839,
      links: '',
    },
    seenAt: 1792914495578,
    playTime: { total: 13467, tv: 0 },
    url: 'https://lichess.org/@/Bobby',
    count: {
      all: 6417,
      rated: 5133,
      draw: 685,
      loss: 2833,
      win: 2899,
      bookmark: 0,
      playing: 0,
      import: 0,
      me: 0,
    },
  },
}
export const AccountGetMyEmailAddressJsonExample = { value: { email: 'bobby@localhost' } }
export const AccountGetMyPreferencesJsonExample = {
  value: {
    prefs: {
      bgImg: 'https://lichess.org/assets/lifat/background/gallery/bg27.webp',
      is3d: false,
      theme: 'brown',
      pieceSet: 'cburnett',
      theme3d: 'Woodi',
      pieceSet3d: 'Basic',
      soundSet: 'standard',
      autoQueen: 2,
      autoThreefold: 3,
      takeback: 3,
      moretime: 3,
      clockTenths: 1,
      clockBar: true,
      clockSound: true,
      premove: true,
      animation: 2,
      pieceNotation: 0,
      captured: true,
      follow: true,
      highlight: true,
      destination: true,
      coords: 1,
      replay: 2,
      challenge: 4,
      message: 3,
      submitMove: 0,
      confirmResign: 1,
      insightShare: 1,
      keyboardMove: 0,
      voiceMove: false,
      zen: 0,
      ratings: 1,
      moveEvent: 2,
      rookCastle: 1,
      flairs: true,
      sayGG: 0,
    },
    language: 'en-US',
  },
}
export const AccountGetMyKidModeStatusJsonExample = { value: { kid: false } }
export const AccountSetMyKidModeStatusJsonExample = { value: { ok: true } }
export const GamesExportOneGamePgnExample = {
  value:
    '[Event "2017 Winter Marathon"]\n[Site "https://lichess.org/game/q7ZvsdUF"]\n[Date "2017.12.28"]\n[Round "-"]\n[White "Lance5500"]\n[Black "TryingHard87"]\n[Result "1/2-1/2"]\n[GameId "q7ZvsdUF"]\n[UTCDate "2017.12.28"]\n[UTCTime "23:52:30"]\n[WhiteElo "2389"]\n[BlackElo "2498"]\n[WhiteRatingDiff "+4"]\n[BlackRatingDiff "-4"]\n[WhiteTitle "LM"]\n[WhiteBerserk "true"]\n[Variant "Standard"]\n[TimeControl "300+3"]\n[ECO "D31"]\n[Opening "Semi-Slav Defense: Marshall Gambit"]\n[Termination "Normal"]\n[Annotator "lichess.org"]\n\n1. d4 { [%eval 0.08] } 1... d5 { [%eval 0.07] } 2. c4 { [%eval 0.1] } 2... c6 { [%eval 0.14] } 3. Nc3 { [%eval 0.02] } 3... e6 { [%eval 0.09] } 4. e4 { [%eval 0.05] } { D31 Semi-Slav Defense: Marshall Gambit } 4... Nd7?! { (0.05 → 0.85) Inaccuracy. dxe4 was best. } { [%eval 0.85] } (4... dxe4 5. Nxe4 Bb4+ 6. Nc3 c5 7. a3 Bxc3+ 8. bxc3 Nc6 9. Nf3) 5. exd5 { [%eval 0.96] } 5... cxd5 { [%eval 0.98] } 6. cxd5 { [%eval 0.88] } 6... exd5 { [%eval 0.87] } 7. Nxd5 { [%eval 0.81] } 7... Nb6 { [%eval 0.88] } 8. Bb5+ { [%eval 0.82] } 8... Bd7 { [%eval 0.9] } 9. Qe2+ { [%eval 0.79] } 9... Ne7?! { (0.79 → 1.60) Inaccuracy. Be7 was best. } { [%eval 1.6] } (9... Be7 10. Nxb6 axb6 11. Nf3 Nf6 12. O-O O-O 13. Bd2 Bd6 14. Bc4 Re8 15. Qd3 Be6 16. Bxe6) 10. Nxb6 { [%eval 1.46] } 10... Qxb6 { [%eval 1.51] } 11. Bxd7+ { [%eval 1.49] } 11... Kxd7 { [%eval 1.6] } 12. Nf3 { [%eval 1.51] } 12... Qa6 { [%eval 1.5] } 13. Ne5+ { [%eval 1.64] } 13... Ke8 { [%eval 1.9] } 14. Qf3? { (1.90 → 0.44) Mistake. Nd3 was best. } { [%eval 0.44] } (14. Nd3 Rd8) 14... f6 { [%eval 0.61] } 15. Nd3 { [%eval 0.59] } 15... Qc6 { [%eval 0.54] } 16. Qe2?! { (0.54 → -0.34) Inaccuracy. Ke2 was best. } { [%eval -0.34] } (16. Ke2 Rd8 17. Rd1 Qxf3+ 18. Kxf3 Nf5 19. Be3 Nh4+ 20. Kg3 g5 21. f4 gxf4+ 22. Bxf4 Nf5+) 16... Kf7?? { (-0.34 → 1.58) Blunder. Qxg2 was best. } { [%eval 1.58] } (16... Qxg2 17. Rf1 Qd5 18. Be3 Rc8 19. Nf4 Qf5 20. Rc1 Rxc1+ 21. Bxc1 g5 22. Ne6 Kf7 23. Nd8+) 17. O-O { [%eval 1.42] } 17... Kg8 { [%eval 1.83] } 18. Bd2 { [%eval 1.77] } 18... Re8? { (1.77 → 3.40) Mistake. Nd5 was best. } { [%eval 3.4] } (18... Nd5 19. Rac1 Qe8 20. Qf3 Rd8 21. Nf4 Qf7 22. Nxd5 Qxd5 23. Qxd5+ Rxd5 24. Rc7 Rxd4 25. Bc3) 19. Rac1? { (3.40 → 1.69) Mistake. Rfe1 was best. } { [%eval 1.69] } (19. Rfe1 Rc8 20. Rac1 Qd7 21. Nf4 Rxc1 22. Rxc1 h5 23. Qd3 a5 24. Qb3+ Kh7 25. Rc5 Nf5) 19... Nf5 { [%eval 2.0] } 20. Be3?! { (2.00 → 1.20) Inaccuracy. Qh5 was best. } { [%eval 1.2] } (20. Qh5 Qd7 21. Rc7 Qxc7 22. Qxe8 Qc6 23. Qd8 h6 24. Bb4 Qe4 25. Ne1 Kf7 26. Nf3 Qc6) 20... Qe6 { [%eval 1.67] } 21. Rfe1 { [%eval 1.47] } 21... g6 { [%eval 2.0] } 22. b3?! { (2.00 → 0.92) Inaccuracy. Rc7 was best. } { [%eval 0.92] } (22. Rc7 Qxa2) 22... Bd6 { [%eval 1.02] } 23. Qd2 { [%eval 0.95] } 23... Kf7 { [%eval 0.95] } 24. Bf4 { [%eval 0.61] } 24... Qd7 { [%eval 0.79] } 25. Bxd6 { [%eval 0.72] } 25... Nxd6? { (0.72 → 2.01) Mistake. Qxd6 was best. } { [%eval 2.01] } (25... Qxd6 26. d5 Rxe1+ 27. Rxe1 Re8 28. Rxe8 Kxe8 29. Nf4 Qe5 30. g3 Nd4 31. Qc3 Kd7 32. Qb4) 26. Nc5 { [%eval 1.9] } 26... Rxe1+ { [%eval 1.83] } 27. Rxe1?! { (1.83 → 1.06) Inaccuracy. Qxe1 was best. } { [%eval 1.06] } (27. Qxe1 Qe7 28. Qxe7+ Kxe7 29. Nxb7 Rc8 30. Re1+ Kd7 31. Nc5+ Kc6 32. g3 Re8 33. Rc1 Kd5) 27... Qc6 { [%eval 1.08] } 28. f3 { [%eval 0.93] } 28... Re8 { [%eval 1.01] } 29. Rxe8 { [%eval 1.01] } 29... Nxe8 { [%eval 1.07] } 30. Kf2 { [%eval 1.0] } 30... Nc7 { [%eval 1.05] } 31. Qb4 { [%eval 1.03] } 31... b6 { [%eval 1.18] } 32. Qc4+ { [%eval 1.17] } 32... Nd5 { [%eval 1.16] } 33. Nd3 { [%eval 0.83] } 33... Qe6 { [%eval 0.95] } 34. Nb4 { [%eval 0.9] } 34... Ne7 { [%eval 0.94] } 35. Qxe6+ { [%eval 0.94] } 35... Kxe6 { [%eval 0.93] } 36. Ke3 { [%eval 0.88] } 36... Kd6 { [%eval 1.02] } 37. g3 { [%eval 0.79] } 37... h6 { [%eval 1.2] } 38. Kd3 { [%eval 1.14] } 38... h5 { [%eval 1.24] } 39. Nc2 { [%eval 1.08] } 39... Kd5 { [%eval 1.33] } 40. a3 { [%eval 1.0] } 40... Nc6 { [%eval 1.56] } 41. Ne3+ { [%eval 1.98] } 41... Kd6 { [%eval 1.79] } 42. h4 { [%eval 1.67] } 42... Nd8 { [%eval 2.27] } 43. g4 { [%eval 2.25] } 43... Ne6 { [%eval 2.09] } 44. Ke4 { [%eval 2.07] } 44... Ng7 { [%eval 1.92] } 45. Nc4+ { [%eval 1.73] } 45... Ke6?! { (1.73 → 2.43) Inaccuracy. Kc6 was best. } { [%eval 2.43] } (45... Kc6 46. a4 a6 47. Ne3 Kd6 48. d5 Kd7 49. Kd4 Ne8 50. gxh5 gxh5 51. Nf5 Nd6 52. Ng3) 46. d5+ { [%eval 2.19] } 46... Kd7 { [%eval 2.34] } 47. a4 { [%eval 2.01] } 47... g5? { (2.01 → 3.42) Mistake. Ke7 was best. } { [%eval 3.42] } (47... Ke7 48. Kf4 Ne8 49. g5 Kf7 50. gxf6 Kxf6 51. Nd2 Ng7 52. Ne4+ Ke7 53. Kg5 Nf5 54. d6+) 48. gxh5 { [%eval 3.18] } 48... Nxh5 { [%eval 3.42] } 49. hxg5 { [%eval 3.07] } 49... fxg5 { [%eval 3.23] } 50. Kf5 { [%eval 2.7] } 50... Nf4 { [%eval 3.13] } 51. Ne3 { [%eval 2.79] } 51... Nh3 { [%eval 3.03] } 52. Kg4 { [%eval 2.86] } 52... Ng1 { [%eval 2.77] } 53. Nc4 { [%eval 2.15] } 53... Kc7 { [%eval 2.13] } 54. Nd2?? { (2.13 → 0.08) Blunder. b4 was best. } { [%eval 0.08] } (54. b4 Kc8 55. Nd6+ Kd7 56. Ne4 a6 57. Nc3 Kd6 58. Kg3 Ke5 59. b5 axb5 60. axb5 Kd6) 54... Kd6 { [%eval 0.08] } 55. Kxg5 { [%eval 0.08] } 55... Kxd5 { [%eval 0.08] } 56. f4 { [%eval 0.21] } 56... Nh3+ { [%eval 0.54] } 57. Kg4 { [%eval 0.42] } 57... Nf2+ { [%eval 0.57] } 58. Kf3 { [%eval 0.25] } 58... Nd3 { [%eval 0.63] } 59. Ke3?! { (0.63 → 0.08) Inaccuracy. Kg4 was best. } { [%eval 0.08] } (59. Kg4 Nf2+ 60. Kf5 Kd4 61. Nf3+ Kc3 62. Ke6 Kxb3 63. f5 Ne4 64. Ke5 Nf2 65. Kf4 Nd3+) 59... Nc5 { [%eval 0.08] } 60. Kf3 { [%eval 0.08] } 60... Ke6 { [%eval 0.08] } 61. Ke3 { [%eval 0.08] } 61... Kf5 { [%eval 0.08] } 62. Kd4 { [%eval 0.08] } 62... Ne6+ { [%eval 0.08] } 63. Kc4 { [%eval 0.08] } { The game is a draw. } 1/2-1/2\n',
}
export const GamesExportOneGameJsonExample = {
  value: {
    id: 'q7ZvsdUF',
    rated: true,
    variant: 'standard',
    speed: 'blitz',
    perf: 'blitz',
    createdAt: 1514505150384,
    lastMoveAt: 1514505592843,
    status: 'draw',
    source: 'arena',
    players: {
      white: {
        user: { name: 'Lance5500', title: 'LM', id: 'lance5500' },
        rating: 2389,
        ratingDiff: 4,
        analysis: {
          inaccuracy: 5,
          mistake: 2,
          blunder: 1,
          acpl: 26,
          accuracy: 90,
          phases: { opening: 98, middlegame: 81, endgame: 91 },
        },
      },
      black: {
        user: { name: 'TryingHard87', id: 'tryinghard87' },
        rating: 2498,
        ratingDiff: -4,
        analysis: {
          inaccuracy: 3,
          mistake: 3,
          blunder: 1,
          acpl: 26,
          accuracy: 90,
          phases: { opening: 88, middlegame: 80, endgame: 94 },
        },
      },
    },
    opening: { eco: 'D31', name: 'Semi-Slav Defense: Marshall Gambit', ply: 7 },
    moves:
      'd4 d5 c4 c6 Nc3 e6 e4 Nd7 exd5 cxd5 cxd5 exd5 Nxd5 Nb6 Bb5+ Bd7 Qe2+ Ne7 Nxb6 Qxb6 Bxd7+ Kxd7 Nf3 Qa6 Ne5+ Ke8 Qf3 f6 Nd3 Qc6 Qe2 Kf7 O-O Kg8 Bd2 Re8 Rac1 Nf5 Be3 Qe6 Rfe1 g6 b3 Bd6 Qd2 Kf7 Bf4 Qd7 Bxd6 Nxd6 Nc5 Rxe1+ Rxe1 Qc6 f3 Re8 Rxe8 Nxe8 Kf2 Nc7 Qb4 b6 Qc4+ Nd5 Nd3 Qe6 Nb4 Ne7 Qxe6+ Kxe6 Ke3 Kd6 g3 h6 Kd3 h5 Nc2 Kd5 a3 Nc6 Ne3+ Kd6 h4 Nd8 g4 Ne6 Ke4 Ng7 Nc4+ Ke6 d5+ Kd7 a4 g5 gxh5 Nxh5 hxg5 fxg5 Kf5 Nf4 Ne3 Nh3 Kg4 Ng1 Nc4 Kc7 Nd2 Kd6 Kxg5 Kxd5 f4 Nh3+ Kg4 Nf2+ Kf3 Nd3 Ke3 Nc5 Kf3 Ke6 Ke3 Kf5 Kd4 Ne6+ Kc4',
    analysis: [
      { eval: 8 },
      { eval: 7 },
      { eval: 10 },
      { eval: 14 },
      { eval: 2 },
      { eval: 9 },
      { eval: 5 },
      {
        eval: 85,
        best: 'd5e4',
        variation: 'dxe4 Nxe4 Bb4+ Nc3 c5 a3 Bxc3+ bxc3 Nc6 Nf3',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. dxe4 was best.' },
      },
      { eval: 96 },
      { eval: 98 },
      { eval: 88 },
      { eval: 87 },
      { eval: 81 },
      { eval: 88 },
      { eval: 82 },
      { eval: 90 },
      { eval: 79 },
      {
        eval: 160,
        best: 'f8e7',
        variation: 'Be7 Nxb6 axb6 Nf3 Nf6 O-O O-O Bd2 Bd6 Bc4 Re8 Qd3 Be6 Bxe6',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Be7 was best.' },
      },
      { eval: 146 },
      { eval: 151 },
      { eval: 149 },
      { eval: 160 },
      { eval: 151 },
      { eval: 150 },
      { eval: 164 },
      { eval: 190 },
      {
        eval: 44,
        best: 'e5d3',
        variation: 'Nd3 Rd8',
        judgment: { name: 'Mistake', comment: 'Mistake. Nd3 was best.' },
      },
      { eval: 61 },
      { eval: 59 },
      { eval: 54 },
      {
        eval: -34,
        best: 'e1e2',
        variation: 'Ke2 Rd8 Rd1 Qxf3+ Kxf3 Nf5 Be3 Nh4+ Kg3 g5 f4 gxf4+ Bxf4 Nf5+',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Ke2 was best.' },
      },
      {
        eval: 158,
        best: 'c6g2',
        variation: 'Qxg2 Rf1 Qd5 Be3 Rc8 Nf4 Qf5 Rc1 Rxc1+ Bxc1 g5 Ne6 Kf7 Nd8+',
        judgment: { name: 'Blunder', comment: 'Blunder. Qxg2 was best.' },
      },
      { eval: 142 },
      { eval: 183 },
      { eval: 177 },
      {
        eval: 340,
        best: 'e7d5',
        variation: 'Nd5 Rac1 Qe8 Qf3 Rd8 Nf4 Qf7 Nxd5 Qxd5 Qxd5+ Rxd5 Rc7 Rxd4 Bc3',
        judgment: { name: 'Mistake', comment: 'Mistake. Nd5 was best.' },
      },
      {
        eval: 169,
        best: 'f1e1',
        variation: 'Rfe1 Rc8 Rac1 Qd7 Nf4 Rxc1 Rxc1 h5 Qd3 a5 Qb3+ Kh7 Rc5 Nf5',
        judgment: { name: 'Mistake', comment: 'Mistake. Rfe1 was best.' },
      },
      { eval: 200 },
      {
        eval: 120,
        best: 'e2h5',
        variation: 'Qh5 Qd7 Rc7 Qxc7 Qxe8 Qc6 Qd8 h6 Bb4 Qe4 Ne1 Kf7 Nf3 Qc6',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Qh5 was best.' },
      },
      { eval: 167 },
      { eval: 147 },
      { eval: 200, best: 'e6d7', variation: 'Qd7 Nf4' },
      {
        eval: 92,
        best: 'c1c7',
        variation: 'Rc7 Qxa2',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Rc7 was best.' },
      },
      { eval: 102 },
      { eval: 95 },
      { eval: 95 },
      { eval: 61 },
      { eval: 79 },
      { eval: 72 },
      {
        eval: 201,
        best: 'd7d6',
        variation: 'Qxd6 d5 Rxe1+ Rxe1 Re8 Rxe8 Kxe8 Nf4 Qe5 g3 Nd4 Qc3 Kd7 Qb4',
        judgment: { name: 'Mistake', comment: 'Mistake. Qxd6 was best.' },
      },
      { eval: 190 },
      { eval: 183 },
      {
        eval: 106,
        best: 'd2e1',
        variation: 'Qxe1 Qe7 Qxe7+ Kxe7 Nxb7 Rc8 Re1+ Kd7 Nc5+ Kc6 g3 Re8 Rc1 Kd5',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Qxe1 was best.' },
      },
      { eval: 108 },
      { eval: 93 },
      { eval: 101 },
      { eval: 101 },
      { eval: 107 },
      { eval: 100 },
      { eval: 105 },
      { eval: 103 },
      { eval: 118 },
      { eval: 117 },
      { eval: 116 },
      { eval: 83 },
      { eval: 95 },
      { eval: 90 },
      { eval: 94 },
      { eval: 94 },
      { eval: 93 },
      { eval: 88 },
      { eval: 102 },
      { eval: 79 },
      { eval: 120 },
      { eval: 114 },
      { eval: 124 },
      { eval: 108 },
      { eval: 133 },
      { eval: 100 },
      { eval: 156, best: 'd5d6', variation: 'Kd6 Kc4' },
      { eval: 198 },
      { eval: 179 },
      { eval: 167 },
      { eval: 227, best: 'c6a5', variation: 'Na5 b4' },
      { eval: 225 },
      { eval: 209 },
      { eval: 207 },
      { eval: 192 },
      { eval: 173 },
      {
        eval: 243,
        best: 'd6c6',
        variation: 'Kc6 a4 a6 Ne3 Kd6 d5 Kd7 Kd4 Ne8 gxh5 gxh5 Nf5 Nd6 Ng3',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Kc6 was best.' },
      },
      { eval: 219 },
      { eval: 234 },
      { eval: 201 },
      {
        eval: 342,
        best: 'd7e7',
        variation: 'Ke7 Kf4 Ne8 g5 Kf7 gxf6 Kxf6 Nd2 Ng7 Ne4+ Ke7 Kg5 Nf5 d6+',
        judgment: { name: 'Mistake', comment: 'Mistake. Ke7 was best.' },
      },
      { eval: 318 },
      { eval: 342 },
      { eval: 307 },
      { eval: 323 },
      { eval: 270 },
      { eval: 313 },
      { eval: 279 },
      { eval: 303 },
      { eval: 286 },
      { eval: 277 },
      { eval: 215 },
      { eval: 213 },
      {
        eval: 8,
        best: 'b3b4',
        variation: 'b4 Kc8 Nd6+ Kd7 Ne4 a6 Nc3 Kd6 Kg3 Ke5 b5 axb5 axb5 Kd6',
        judgment: { name: 'Blunder', comment: 'Blunder. b4 was best.' },
      },
      { eval: 8 },
      { eval: 8 },
      { eval: 8 },
      { eval: 21 },
      { eval: 54 },
      { eval: 42 },
      { eval: 57 },
      { eval: 25 },
      { eval: 63 },
      {
        eval: 8,
        best: 'f3g4',
        variation: 'Kg4 Nf2+ Kf5 Kd4 Nf3+ Kc3 Ke6 Kxb3 f5 Ne4 Ke5 Nf2 Kf4 Nd3+',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Kg4 was best.' },
      },
      { eval: 8 },
      { eval: 8 },
      { eval: 8 },
      { eval: 8 },
      { eval: 8 },
      { eval: 8 },
      { eval: 8 },
      { eval: 8 },
    ],
    arenaTour: { id: 'winter17', name: '2017 Winter Marathon' },
    clock: { initial: 300, increment: 3, totalTime: 420 },
    division: { middle: 22, end: 53 },
  },
}
export const GamesFetchSpectatorChatJsonExample = {
  value: {
    lines: [
      { text: 'Have fun!', user: 'iryna' },
      { text: 'Good luck', user: 'fatima' },
    ],
  },
}
export const GamesApiUserCurrentGamePgnPgnExample = {
  value:
    '[Event "Coach LM Lance5500 simul"]\n[Site "https://lichess.org/game/BLce71aZ"]\n[Date "2026.10.26"]\n[Round "-"]\n[White "bonerook"]\n[Black "Lance5500"]\n[Result "0-1"]\n[GameId "BLce71aZ"]\n[UTCDate "2026.10.26"]\n[UTCTime "16:27:17"]\n[WhiteElo "1780"]\n[BlackElo "2563"]\n[BlackTitle "LM"]\n[Variant "Standard"]\n[TimeControl "300+0"]\n[ECO "B50"]\n[Opening "Sicilian Defense: Modern Variations"]\n[Termination "Time forfeit"]\n[Annotator "lichess.org"]\n\n1. e4 { [%eval 0.18] } 1... c5 { [%eval 0.32] } 2. Nf3 { [%eval 0.2] } 2... d6 { [%eval 0.31] } { B50 Sicilian Defense: Modern Variations } 3. c4 { [%eval 0.0] } 3... e5 { [%eval 0.0] } 4. Nc3 { [%eval 0.0] } 4... Nc6 { [%eval 0.04] } 5. a4 { [%eval -0.41] } 5... g6 { [%eval -0.18] } 6. d3 { [%eval -0.23] } 6... Bg7 { [%eval -0.3] } 7. g3 { [%eval -0.2] } 7... Nge7 { [%eval -0.25] } 8. h4 { [%eval -0.49] } 8... h5 { [%eval -0.4] } 9. Bh3 { [%eval -0.62] } 9... O-O?! { (-0.62 → -0.01) Inaccuracy. Bxh3 was best. } { [%eval -0.01] } (9... Bxh3 10. Rxh3 Qd7 11. Rh1 O-O 12. Bg5 f6 13. Be3 f5 14. Nd5 Nxd5 15. cxd5) 10. Bxc8 { [%eval 0.0] } 10... Rxc8 { [%eval -0.1] } 11. Ng5 { [%eval -0.35] } 11... Qd7 { [%eval -0.22] } 12. Be3 { [%eval -0.37] } 12... Nd4 { [%eval -0.26] } 13. Bxd4?! { (-0.26 → -1.19) Inaccuracy. O-O was best. } { [%eval -1.19] } (13. O-O f6 14. Nf3 a5 15. Kh2 Rf7 16. Kg2 Nxf3 17. Qxf3 f5 18. Bg5) 13... cxd4 { [%eval -1.1] } 14. Ne2? { (-1.10 → -2.34) Mistake. Nd5 was best. } { [%eval -2.34] } (14. Nd5 Nxd5 15. cxd5 Bh6 16. O-O Bxg5 17. hxg5 f5 18. gxf6 Rxf6 19. Kg2 Rcf8) 14... f6 { [%eval -2.25] } 15. Nf3 { [%eval -2.29] } 15... Qg4?! { (-2.29 → -1.51) Inaccuracy. Bh6 was best. } { [%eval -1.51] } (15... Bh6 16. O-O f5 17. Nd2 Rf7 18. Kg2 Bxd2 19. Qxd2 fxe4 20. dxe4 Rxc4 21. f3) 16. Nh2 { [%eval -1.53] } 16... Qe6 { [%eval -1.63] } 17. f4?! { (-1.63 → -2.67) Inaccuracy. O-O was best. } { [%eval -2.67] } (17. O-O Bh6 18. a5 f5 19. b3 Rc7 20. Kg2 Nc6 21. Ra4 Rcf7 22. Ng1 fxe4) 17... f5 { [%eval -2.54] } 18. Rf1? { (-2.54 → -4.91) Mistake. O-O was best. } { [%eval -4.91] } (18. O-O fxe4 19. dxe4 Bh6 20. b3 Nc6 21. Qd2 Rf7 22. Rae1 Rcf8 23. Kg2 Qe7) 18... Kh7? { (-4.91 → -3.05) Mistake. fxe4 was best. } { [%eval -3.05] } (18... fxe4 19. dxe4 Qxc4 20. Rc1 Qb4+ 21. Qd2 Qxa4 22. Nf3 Rxc1+ 23. Qxc1 Rc8 24. Qd1) 19. Nf3 { [%eval -3.05] } 19... Bh6 { [%eval -2.89] } 20. Ng5+ { [%eval -3.51] } 20... Bxg5 { [%eval -3.52] } 21. hxg5 { [%eval -3.31] } 21... fxe4 { [%eval -3.19] } 22. Rh1? { (-3.19 → -5.97) Mistake. dxe4 was best. } { [%eval -5.97] } (22. dxe4 Nc6 23. f5 gxf5 24. exf5 Rxf5 25. Qc2 e4 26. Nf4 Qe5 27. O-O-O Nb4) 22... e3 { [%eval -5.76] } 23. Qb3 { [%eval -5.62] } 23... e4? { (-5.62 → -3.31) Mistake. d5 was best. } { [%eval -3.31] } (23... d5 24. c5 Rxc5 25. Qxb7 Kg8 26. Rf1 Rc2 27. Rc1 Rxc1+ 28. Nxc1 e4 29. Qb5) 24. Nxd4 { [%eval -3.88] } 24... Qg4 { [%eval -4.08] } 25. Ne2 { [%eval -3.77] } 25... Nf5 { [%eval -4.88] } 26. Qxb7+ { [%eval -4.52] } 26... Kh8 { [%eval -4.7] } 27. Qxa7? { (-4.70 → -12.92) Mistake. Qxe4 was best. } { [%eval -12.92] } (27. Qxe4 Nxg3 28. Nxg3 Qxg3+ 29. Kd1 Qf2 30. Qd4+ Kg8 31. Kc1 Rb8 32. Kb1 Rxf4) 27... exd3 { [%eval -11.56] } 28. O-O-O?! { (-11.56 → Mate in 8) Checkmate is now unavoidable. Rh2 was best. } { [%eval #-8] } (28. Rh2 Rxc4 29. Qa5 Qf3 30. Qd5 Qxd5 31. Rd1 Qe4 32. b3) 28... Qxe2 { [%eval #-7] } 29. Kb1 { [%eval #-7] } 29... Rxc4?! { (Mate in 7 → -14.68) Lost forced checkmate sequence. Rb8 was best. } { [%eval -14.68] } (29... Rb8 30. Qh7+ Kxh7 31. Rxh5+ gxh5 32. g6+ Kxg6 33. Rd2 exd2 34. Ka2 d1=R 35. Ka3) 30. Ka1 { [%eval -14.48] } 30... d2 { [%eval -9.02] } 31. Rxh5+? { (-9.02 → Mate in 7) Checkmate is now unavoidable. Ka2 was best. } { [%eval #-7] } (31. Ka2 Qd3 32. b3 Qc2+ 33. Ka3 e2 34. Rxd2 Qxd2 35. bxc4 Qd3+ 36. Kb2 Qxc4) 31... gxh5 { [%eval #-6] } 32. Rb1 { [%eval #-6] } 32... Rc1 { [%eval #-6] } { Black wins on time. } 0-1\n',
}
export const GamesApiUserCurrentGameJsonJsonExample = {
  value: {
    id: 'BLce71aZ',
    rated: false,
    variant: 'standard',
    speed: 'blitz',
    perf: 'blitz',
    createdAt: 1793032037229,
    lastMoveAt: 1793032619869,
    status: 'outoftime',
    source: 'simul',
    players: {
      white: {
        user: { name: 'bonerook', flair: 'smileys.alien', id: 'bonerook' },
        rating: 1780,
        analysis: {
          inaccuracy: 3,
          mistake: 5,
          blunder: 0,
          acpl: 55,
          accuracy: 86,
          phases: { opening: 93, middlegame: 81, endgame: 100 },
        },
      },
      black: {
        user: { name: 'Lance5500', title: 'LM', id: 'lance5500' },
        rating: 2563,
        analysis: {
          inaccuracy: 3,
          mistake: 2,
          blunder: 0,
          acpl: 26,
          accuracy: 92,
          phases: { opening: 93, middlegame: 91, endgame: 100 },
        },
      },
    },
    winner: 'black',
    opening: { eco: 'B50', name: 'Sicilian Defense: Modern Variations', ply: 4 },
    moves:
      'e4 c5 Nf3 d6 c4 e5 Nc3 Nc6 a4 g6 d3 Bg7 g3 Nge7 h4 h5 Bh3 O-O Bxc8 Rxc8 Ng5 Qd7 Be3 Nd4 Bxd4 cxd4 Ne2 f6 Nf3 Qg4 Nh2 Qe6 f4 f5 Rf1 Kh7 Nf3 Bh6 Ng5+ Bxg5 hxg5 fxe4 Rh1 e3 Qb3 e4 Nxd4 Qg4 Ne2 Nf5 Qxb7+ Kh8 Qxa7 exd3 O-O-O Qxe2 Kb1 Rxc4 Ka1 d2 Rxh5+ gxh5 Rb1 Rc1',
    analysis: [
      { eval: 18 },
      { eval: 32 },
      { eval: 20 },
      { eval: 31 },
      { eval: 0 },
      { eval: 0 },
      { eval: 0 },
      { eval: 4 },
      { eval: -41 },
      { eval: -18 },
      { eval: -23 },
      { eval: -30 },
      { eval: -20 },
      { eval: -25 },
      { eval: -49 },
      { eval: -40 },
      { eval: -62 },
      {
        eval: -1,
        best: 'c8h3',
        variation: 'Bxh3 Rxh3 Qd7 Rh1 O-O Bg5 f6 Be3 f5 Nd5 Nxd5 cxd5',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Bxh3 was best.' },
      },
      { eval: 0 },
      { eval: -10 },
      { eval: -35 },
      { eval: -22 },
      { eval: -37 },
      { eval: -26 },
      {
        eval: -119,
        best: 'e1h1',
        variation: 'O-O f6 Nf3 a5 Kh2 Rf7 Kg2 Nxf3 Qxf3 f5 Bg5',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. O-O was best.' },
      },
      { eval: -110 },
      {
        eval: -234,
        best: 'c3d5',
        variation: 'Nd5 Nxd5 cxd5 Bh6 O-O Bxg5 hxg5 f5 gxf6 Rxf6 Kg2 Rcf8',
        judgment: { name: 'Mistake', comment: 'Mistake. Nd5 was best.' },
      },
      { eval: -225 },
      { eval: -229 },
      {
        eval: -151,
        best: 'g7h6',
        variation: 'Bh6 O-O f5 Nd2 Rf7 Kg2 Bxd2 Qxd2 fxe4 dxe4 Rxc4 f3',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Bh6 was best.' },
      },
      { eval: -153 },
      { eval: -163 },
      {
        eval: -267,
        best: 'e1h1',
        variation: 'O-O Bh6 a5 f5 b3 Rc7 Kg2 Nc6 Ra4 Rcf7 Ng1 fxe4',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. O-O was best.' },
      },
      { eval: -254 },
      {
        eval: -491,
        best: 'e1h1',
        variation: 'O-O fxe4 dxe4 Bh6 b3 Nc6 Qd2 Rf7 Rae1 Rcf8 Kg2 Qe7',
        judgment: { name: 'Mistake', comment: 'Mistake. O-O was best.' },
      },
      {
        eval: -305,
        best: 'f5e4',
        variation: 'fxe4 dxe4 Qxc4 Rc1 Qb4+ Qd2 Qxa4 Nf3 Rxc1+ Qxc1 Rc8 Qd1',
        judgment: { name: 'Mistake', comment: 'Mistake. fxe4 was best.' },
      },
      { eval: -305 },
      { eval: -289 },
      { eval: -351 },
      { eval: -352 },
      { eval: -331 },
      { eval: -319 },
      {
        eval: -597,
        best: 'd3e4',
        variation: 'dxe4 Nc6 f5 gxf5 exf5 Rxf5 Qc2 e4 Nf4 Qe5 O-O-O Nb4',
        judgment: { name: 'Mistake', comment: 'Mistake. dxe4 was best.' },
      },
      { eval: -576 },
      { eval: -562 },
      {
        eval: -331,
        best: 'd6d5',
        variation: 'd5 c5 Rxc5 Qxb7 Kg8 Rf1 Rc2 Rc1 Rxc1+ Nxc1 e4 Qb5',
        judgment: { name: 'Mistake', comment: 'Mistake. d5 was best.' },
      },
      { eval: -388 },
      { eval: -408 },
      { eval: -377 },
      { eval: -488 },
      { eval: -452 },
      { eval: -470 },
      {
        eval: -1292,
        best: 'b7e4',
        variation: 'Qxe4 Nxg3 Nxg3 Qxg3+ Kd1 Qf2 Qd4+ Kg8 Kc1 Rb8 Kb1 Rxf4',
        judgment: { name: 'Mistake', comment: 'Mistake. Qxe4 was best.' },
      },
      { eval: -1156 },
      {
        mate: -8,
        best: 'h1h2',
        variation: 'Rh2 Rxc4 Qa5 Qf3 Qd5 Qxd5 Rd1 Qe4 b3',
        judgment: { name: 'Inaccuracy', comment: 'Checkmate is now unavoidable. Rh2 was best.' },
      },
      { mate: -7 },
      { mate: -7 },
      {
        eval: -1468,
        best: 'c8b8',
        variation: 'Rb8 Qh7+ Kxh7 Rxh5+ gxh5 g6+ Kxg6 Rd2 exd2 Ka2 d1=R Ka3',
        judgment: { name: 'Inaccuracy', comment: 'Lost forced checkmate sequence. Rb8 was best.' },
      },
      { eval: -1448 },
      { eval: -902 },
      {
        mate: -7,
        best: 'a1a2',
        variation: 'Ka2 Qd3 b3 Qc2+ Ka3 e2 Rxd2 Qxd2 bxc4 Qd3+ Kb2 Qxc4',
        judgment: { name: 'Mistake', comment: 'Checkmate is now unavoidable. Ka2 was best.' },
      },
      { mate: -6 },
      { mate: -6 },
      { mate: -6 },
    ],
    clock: { initial: 300, increment: 0, totalTime: 300 },
    division: { middle: 22, end: 62 },
  },
}
export const GamesApiGamesUserPgnPgnExample = {
  value:
    '[Event "Coach LM Lance5500 simul"]\n[Site "https://lichess.org/game/BLce71aZ"]\n[Date "2026.10.26"]\n[Round "-"]\n[White "bonerook"]\n[Black "Lance5500"]\n[Result "0-1"]\n[GameId "BLce71aZ"]\n[UTCDate "2026.10.26"]\n[UTCTime "16:27:17"]\n[WhiteElo "1780"]\n[BlackElo "2563"]\n[BlackTitle "LM"]\n[Variant "Standard"]\n[TimeControl "300+0"]\n[Termination "Time forfeit"]\n\n1. e4 c5 2. Nf3 d6 3. c4 e5 4. Nc3 Nc6 5. a4 g6 6. d3 Bg7 7. g3 Nge7 8. h4 h5 9. Bh3 O-O 10. Bxc8 Rxc8 11. Ng5 Qd7 12. Be3 Nd4 13. Bxd4 cxd4 14. Ne2 f6 15. Nf3 Qg4 16. Nh2 Qe6 17. f4 f5 18. Rf1 Kh7 19. Nf3 Bh6 20. Ng5+ Bxg5 21. hxg5 fxe4 22. Rh1 e3 23. Qb3 e4 24. Nxd4 Qg4 25. Ne2 Nf5 26. Qxb7+ Kh8 27. Qxa7 exd3 28. O-O-O Qxe2 29. Kb1 Rxc4 30. Ka1 d2 31. Rxh5+ gxh5 32. Rb1 Rc1 0-1\n',
}
export const GamesApiGamesUserJsonJsonExample = {
  value: {
    id: 'BLce71aZ',
    rated: false,
    variant: 'standard',
    speed: 'blitz',
    perf: 'blitz',
    createdAt: 1793032037229,
    lastMoveAt: 1793032619869,
    status: 'outoftime',
    source: 'simul',
    players: {
      white: {
        user: { name: 'bonerook', flair: 'smileys.alien', id: 'bonerook' },
        rating: 1780,
        analysis: {
          inaccuracy: 3,
          mistake: 5,
          blunder: 0,
          acpl: 55,
          accuracy: 86,
          phases: { opening: 93, middlegame: 81, endgame: 100 },
        },
      },
      black: {
        user: { name: 'Lance5500', title: 'LM', id: 'lance5500' },
        rating: 2563,
        analysis: {
          inaccuracy: 3,
          mistake: 2,
          blunder: 0,
          acpl: 26,
          accuracy: 92,
          phases: { opening: 93, middlegame: 91, endgame: 100 },
        },
      },
    },
    winner: 'black',
    opening: { eco: 'B50', name: 'Sicilian Defense: Modern Variations', ply: 4 },
    moves:
      'e4 c5 Nf3 d6 c4 e5 Nc3 Nc6 a4 g6 d3 Bg7 g3 Nge7 h4 h5 Bh3 O-O Bxc8 Rxc8 Ng5 Qd7 Be3 Nd4 Bxd4 cxd4 Ne2 f6 Nf3 Qg4 Nh2 Qe6 f4 f5 Rf1 Kh7 Nf3 Bh6 Ng5+ Bxg5 hxg5 fxe4 Rh1 e3 Qb3 e4 Nxd4 Qg4 Ne2 Nf5 Qxb7+ Kh8 Qxa7 exd3 O-O-O Qxe2 Kb1 Rxc4 Ka1 d2 Rxh5+ gxh5 Rb1 Rc1',
    analysis: [
      { eval: 18 },
      { eval: 32 },
      { eval: 20 },
      { eval: 31 },
      { eval: 0 },
      { eval: 0 },
      { eval: 0 },
      { eval: 4 },
      { eval: -41 },
      { eval: -18 },
      { eval: -23 },
      { eval: -30 },
      { eval: -20 },
      { eval: -25 },
      { eval: -49 },
      { eval: -40 },
      { eval: -62 },
      {
        eval: -1,
        best: 'c8h3',
        variation: 'Bxh3 Rxh3 Qd7 Rh1 O-O Bg5 f6 Be3 f5 Nd5 Nxd5 cxd5',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Bxh3 was best.' },
      },
      { eval: 0 },
      { eval: -10 },
      { eval: -35 },
      { eval: -22 },
      { eval: -37 },
      { eval: -26 },
      {
        eval: -119,
        best: 'e1h1',
        variation: 'O-O f6 Nf3 a5 Kh2 Rf7 Kg2 Nxf3 Qxf3 f5 Bg5',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. O-O was best.' },
      },
      { eval: -110 },
      {
        eval: -234,
        best: 'c3d5',
        variation: 'Nd5 Nxd5 cxd5 Bh6 O-O Bxg5 hxg5 f5 gxf6 Rxf6 Kg2 Rcf8',
        judgment: { name: 'Mistake', comment: 'Mistake. Nd5 was best.' },
      },
      { eval: -225 },
      { eval: -229 },
      {
        eval: -151,
        best: 'g7h6',
        variation: 'Bh6 O-O f5 Nd2 Rf7 Kg2 Bxd2 Qxd2 fxe4 dxe4 Rxc4 f3',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. Bh6 was best.' },
      },
      { eval: -153 },
      { eval: -163 },
      {
        eval: -267,
        best: 'e1h1',
        variation: 'O-O Bh6 a5 f5 b3 Rc7 Kg2 Nc6 Ra4 Rcf7 Ng1 fxe4',
        judgment: { name: 'Inaccuracy', comment: 'Inaccuracy. O-O was best.' },
      },
      { eval: -254 },
      {
        eval: -491,
        best: 'e1h1',
        variation: 'O-O fxe4 dxe4 Bh6 b3 Nc6 Qd2 Rf7 Rae1 Rcf8 Kg2 Qe7',
        judgment: { name: 'Mistake', comment: 'Mistake. O-O was best.' },
      },
      {
        eval: -305,
        best: 'f5e4',
        variation: 'fxe4 dxe4 Qxc4 Rc1 Qb4+ Qd2 Qxa4 Nf3 Rxc1+ Qxc1 Rc8 Qd1',
        judgment: { name: 'Mistake', comment: 'Mistake. fxe4 was best.' },
      },
      { eval: -305 },
      { eval: -289 },
      { eval: -351 },
      { eval: -352 },
      { eval: -331 },
      { eval: -319 },
      {
        eval: -597,
        best: 'd3e4',
        variation: 'dxe4 Nc6 f5 gxf5 exf5 Rxf5 Qc2 e4 Nf4 Qe5 O-O-O Nb4',
        judgment: { name: 'Mistake', comment: 'Mistake. dxe4 was best.' },
      },
      { eval: -576 },
      { eval: -562 },
      {
        eval: -331,
        best: 'd6d5',
        variation: 'd5 c5 Rxc5 Qxb7 Kg8 Rf1 Rc2 Rc1 Rxc1+ Nxc1 e4 Qb5',
        judgment: { name: 'Mistake', comment: 'Mistake. d5 was best.' },
      },
      { eval: -388 },
      { eval: -408 },
      { eval: -377 },
      { eval: -488 },
      { eval: -452 },
      { eval: -470 },
      {
        eval: -1292,
        best: 'b7e4',
        variation: 'Qxe4 Nxg3 Nxg3 Qxg3+ Kd1 Qf2 Qd4+ Kg8 Kc1 Rb8 Kb1 Rxf4',
        judgment: { name: 'Mistake', comment: 'Mistake. Qxe4 was best.' },
      },
      { eval: -1156 },
      {
        mate: -8,
        best: 'h1h2',
        variation: 'Rh2 Rxc4 Qa5 Qf3 Qd5 Qxd5 Rd1 Qe4 b3',
        judgment: { name: 'Inaccuracy', comment: 'Checkmate is now unavoidable. Rh2 was best.' },
      },
      { mate: -7 },
      { mate: -7 },
      {
        eval: -1468,
        best: 'c8b8',
        variation: 'Rb8 Qh7+ Kxh7 Rxh5+ gxh5 g6+ Kxg6 Rd2 exd2 Ka2 d1=R Ka3',
        judgment: { name: 'Inaccuracy', comment: 'Lost forced checkmate sequence. Rb8 was best.' },
      },
      { eval: -1448 },
      { eval: -902 },
      {
        mate: -7,
        best: 'a1a2',
        variation: 'Ka2 Qd3 b3 Qc2+ Ka3 e2 Rxd2 Qxd2 bxc4 Qd3+ Kb2 Qxc4',
        judgment: { name: 'Mistake', comment: 'Checkmate is now unavoidable. Ka2 was best.' },
      },
      { mate: -6 },
      { mate: -6 },
      { mate: -6 },
    ],
    clock: { initial: 300, increment: 0, totalTime: 300 },
    division: { middle: 22, end: 62 },
  },
}
export const GamesGamesExportIdsPgnExample = {
  value:
    '[Event "Daily Rapid Arena"]\n[Site "https://lichess.org/game/TJxUmbWK"]\n[Date "2017.08.30"]\n[Round "-"]\n[White "arex"]\n[Black "JERC-12Jesus"]\n[Result "1-0"]\n[GameId "TJxUmbWK"]\n[UTCDate "2017.08.30"]\n[UTCTime "20:40:27"]\n[WhiteElo "1627"]\n[BlackElo "1740"]\n[WhiteRatingDiff "+15"]\n[BlackRatingDiff "-15"]\n[Variant "Standard"]\n[TimeControl "600+0"]\n[ECO "B07"]\n[Opening "Pirc Defense"]\n[Termination "Normal"]\n[Annotator "lichess.org"]\n\n1. e4 d6 2. d4 Nf6 3. Nc3 g6 { B07 Pirc Defense } 4. Bd3 Bg7 5. Be3 O-O 6. Qd2 Ng4 7. O-O-O Nxe3 8. Qxe3 Nd7 9. f4 Nf6 10. h3 c6 11. g4 Qb6 12. Nf3 c5 13. dxc5 Qxc5 14. Qxc5 dxc5 15. e5 Nd7 16. Nd5 e6 17. Ne7+ Kh8 18. Bb5 a6 19. Bxd7 Bxd7 20. Rxd7 Rfe8 21. Rxb7 { Black resigns. } 1-0\n',
}
export const GamesGamesExportIdsJsonExample = {
  value: {
    id: 'TJxUmbWK',
    rated: true,
    variant: 'standard',
    speed: 'rapid',
    perf: 'rapid',
    createdAt: 1504125627542,
    lastMoveAt: 1504126012148,
    status: 'resign',
    source: 'arena',
    players: {
      white: {
        user: { name: 'arex', patron: true, patronColor: 10, id: 'arex' },
        rating: 1627,
        ratingDiff: 15,
      },
      black: { user: { name: 'JERC-12Jesus', id: 'jerc-12jesus' }, rating: 1740, ratingDiff: -15 },
    },
    winner: 'white',
    opening: { eco: 'B07', name: 'Pirc Defense', ply: 6 },
    moves:
      'e4 d6 d4 Nf6 Nc3 g6 Bd3 Bg7 Be3 O-O Qd2 Ng4 O-O-O Nxe3 Qxe3 Nd7 f4 Nf6 h3 c6 g4 Qb6 Nf3 c5 dxc5 Qxc5 Qxc5 dxc5 e5 Nd7 Nd5 e6 Ne7+ Kh8 Bb5 a6 Bxd7 Bxd7 Rxd7 Rfe8 Rxb7',
    arenaTour: { id: 'Xg7M4och', name: 'Daily Rapid Arena' },
    clock: { initial: 600, increment: 0, totalTime: 600 },
    division: { middle: 22 },
  },
}
export const GamesStreamGamesOfUsersJsonExample = {
  value: [
    {
      id: 'tNIsADH0',
      rated: false,
      variant: 'standard',
      speed: 'blitz',
      perf: 'blitz',
      createdAt: 1793058158936,
      status: 20,
      statusName: 'started',
      players: {
        white: { userId: 'fatima', rating: 1089 },
        black: { userId: 'iryna', rating: 1861 },
      },
      clock: { initial: 300, increment: 0 },
    },
  ],
}
export const GamesStreamGamesOfIdsJsonExample = {
  value: [
    {
      id: 'tNIsADH0',
      rated: false,
      variant: 'standard',
      speed: 'blitz',
      perf: 'blitz',
      createdAt: 1793058158936,
      status: 20,
      statusName: 'started',
      players: {
        white: { userId: 'fatima', rating: 1089 },
        black: { userId: 'iryna', rating: 1861 },
      },
      clock: { initial: 300, increment: 0 },
    },
    {
      id: '9afYS8YA',
      rated: false,
      variant: 'standard',
      speed: 'blitz',
      perf: 'blitz',
      createdAt: 1793058158946,
      status: 20,
      statusName: 'started',
      players: { white: { userId: 'dae', rating: 1888 }, black: { userId: 'suresh', rating: 828 } },
      clock: { initial: 300, increment: 0 },
    },
  ],
}
export const GamesAddGameIdsToStreamJsonExample = { value: { ok: true } }
export const AccountPlayingUserJsonExample = {
  value: {
    nbMyTurn: 0,
    nowPlaying: [
      {
        color: 'black',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        fullId: '8NaxZT0YAMgv',
        gameId: '8NaxZT0Y',
        hasMoved: true,
        isMyTurn: false,
        lastMove: 'e7e5',
        opponent: { id: 'mary', rating: 1007, username: 'Mary' },
        perf: 'blitz',
        rated: false,
        rating: 1700,
        secondsLeft: 300,
        source: 'friend',
        speed: 'blitz',
        status: { id: 20, name: 'started' },
        variant: { key: 'standard', name: 'Standard' },
      },
    ],
  },
}
export const AccountPlayingAiJsonExample = {
  value: {
    nbMyTurn: 0,
    nowPlaying: [
      {
        color: 'white',
        fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
        fullId: 'Qw8FX7qveVKJ',
        gameId: 'Qw8FX7qv',
        hasMoved: true,
        isMyTurn: false,
        lastMove: 'e2e4',
        opponent: { ai: 1, id: null, username: 'Stockfish level 1' },
        perf: 'blitz',
        rated: false,
        rating: 1700,
        secondsLeft: 300,
        source: 'ai',
        speed: 'blitz',
        status: { id: 20, name: 'started' },
        variant: { key: 'standard', name: 'Standard' },
      },
    ],
  },
}
export const AccountPlayingAnonJsonExample = {
  value: {
    nbMyTurn: 1,
    nowPlaying: [
      {
        color: 'white',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        fullId: 'ilsNdWVf6NpQ',
        gameId: 'ilsNdWVf',
        hasMoved: true,
        isMyTurn: true,
        lastMove: 'e7e5',
        opponent: { id: null, username: 'Anon.' },
        perf: 'blitz',
        rated: false,
        rating: 1700,
        secondsLeft: 298,
        source: 'friend',
        speed: 'blitz',
        status: { id: 20, name: 'started' },
        variant: { key: 'standard', name: 'Standard' },
      },
    ],
  },
}
export const GamesStreamGameMovesJsonExample = {
  value: [
    {
      id: 'q7ZvsdUF',
      variant: { key: 'standard', name: 'Standard', short: 'Std' },
      speed: 'blitz',
      perf: 'blitz',
      rated: true,
      source: 'arena',
      createdAt: 1514505150384,
      tournamentId: 'winter17',
      players: {
        white: {
          user: { name: 'Lance5500', title: 'LM', id: 'lance5500' },
          rating: 2389,
          ratingDiff: 4,
        },
        black: { user: { name: 'TryingHard87', id: 'tryinghard87' }, rating: 2498, ratingDiff: -4 },
      },
    },
    { fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', wc: 300, bc: 300 },
    {
      fen: 'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1',
      lm: 'd2d4',
      wc: 150,
      bc: 300,
    },
    {
      fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
      lm: 'd7d5',
      wc: 150,
      bc: 300,
    },
    {
      fen: 'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2',
      lm: 'c2c4',
      wc: 149,
      bc: 300,
    },
  ],
}
export const GamesImportGameJsonExample = {
  value: { id: 'PYtlOPwg', url: 'https://lichess.org/game/PYtlOPwg' },
}
export const GamesExportImportedGamesPgnExample = {
  value:
    '[Event "Casual game"]\n[Site "https://lichess.org"]\n[Date "1858.11.02"]\n[White "Paul Morphy"]\n[Black "Duke Karl / Count Isouard"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0\n',
}
export const GamesExportBookmarkedGamesPgnExample = {
  value:
    '[Event "casual blitz game"]\n[Site "https://lichess.org/game/tNIsADH0"]\n[Date "2026.10.26"]\n[Round "-"]\n[White "Fatima"]\n[Black "Iryna"]\n[Result "0-1"]\n[GameId "tNIsADH0"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:38"]\n[WhiteElo "1089"]\n[BlackElo "1861"]\n[Variant "Standard"]\n[TimeControl "300+0"]\n[Termination "Normal"]\n\n1. e4 e5 0-1\n',
}
export const GamesExportBookmarkedGamesJsonExample = {
  value: {
    id: 'tNIsADH0',
    rated: false,
    variant: 'standard',
    speed: 'blitz',
    perf: 'blitz',
    createdAt: 1793058158936,
    lastMoveAt: 1793058159166,
    status: 'resign',
    source: 'friend',
    players: {
      white: { user: { name: 'Fatima', patron: true, patronColor: 1, id: 'fatima' }, rating: 1089 },
      black: {
        user: {
          name: 'Iryna',
          flair: 'people.woman-kneeling-facing-right-medium-skin-tone',
          id: 'iryna',
        },
        rating: 1861,
      },
    },
    winner: 'black',
    moves: 'e4 e5',
    clock: { initial: 300, increment: 0, totalTime: 300 },
  },
}
export const ServerGetServerVersionJsonExample = {
  value: {
    server: { date: '2026-10-28T07:25:58Z', commit: 'b551752d2a0e7a63459d9812825d95a633a98737' },
  },
}
export const TvGetCurrentTvGamesJsonExample = {
  value: {
    chess960: {
      user: { name: 'diego_corrales', id: 'diego_corrales' },
      rating: 2295,
      gameId: 'FFsU74dH',
      color: 'black',
    },
    best: {
      user: { name: 'Heisenberg01', title: 'FM', id: 'heisenberg01' },
      rating: 3205,
      gameId: 'uMfNoaRi',
      color: 'white',
    },
    antichess: {
      user: { name: 'rebum2', id: 'rebum2' },
      rating: 2095,
      gameId: 'dIytRdi2',
      color: 'black',
    },
    computer: {
      user: { name: 'mechio', id: 'mechio' },
      rating: 1925,
      gameId: 'vpXBETIO',
      color: 'white',
    },
    bullet: {
      user: { name: 'Heisenberg01', title: 'FM', id: 'heisenberg01' },
      rating: 3205,
      gameId: 'uMfNoaRi',
      color: 'white',
    },
    horde: {
      user: { name: 'odxn', title: 'FM', id: 'odxn' },
      rating: 2381,
      gameId: 'PIi8ziTd',
      color: 'white',
    },
    atomic: {
      user: { name: 'AtomFun', id: 'atomfun' },
      rating: 1967,
      gameId: '0UqDiqn3',
      color: 'black',
    },
    bot: {
      user: {
        name: 'DeepSquare-ai',
        title: 'BOT',
        flair: 'symbols.large-blue-diamond',
        id: 'deepsquare-ai',
      },
      rating: 2970,
      gameId: 'ZIpIpGvq',
      color: 'white',
    },
    racingKings: {
      user: { name: 'playanotherone', id: 'playanotherone' },
      rating: 2294,
      gameId: 'JEOdCmVH',
      color: 'white',
    },
    ultraBullet: {
      user: { name: 'misme031', flair: 'objects.film-projector', id: 'misme031' },
      rating: 2242,
      gameId: '0WtdpabT',
      color: 'black',
    },
    blitz: {
      user: {
        name: 'PseudoBenko',
        title: 'IM',
        flair: 'people.crossed-fingers',
        id: 'pseudobenko',
      },
      rating: 2681,
      gameId: 'cyHNKdqw',
      color: 'white',
    },
    kingOfTheHill: {
      user: { name: 'MARKEZ046', id: 'markez046' },
      rating: 1621,
      gameId: 'gaXvo94D',
      color: 'black',
    },
    crazyhouse: {
      user: { name: 'elodotis', id: 'elodotis' },
      rating: 2100,
      gameId: 'kX5a4siD',
      color: 'black',
    },
    threeCheck: {
      user: { name: 'Cyber-Striker', flair: 'objects.graduation-cap', id: 'cyber-striker' },
      rating: 2116,
      gameId: 'nZuYRNRz',
      color: 'white',
    },
    classical: {
      user: { name: 'Gotico4445', id: 'gotico4445' },
      rating: 1896,
      gameId: 'cDAMzR4b',
      color: 'black',
    },
    rapid: {
      user: { name: 'totoff', title: 'NM', id: 'totoff' },
      rating: 2290,
      gameId: 'VxYOgURd',
      color: 'white',
    },
  },
}
export const TvStreamCurrentTvGameNewGameJsonExample = {
  value: {
    t: 'featured',
    d: {
      id: 'uMfNoaRi',
      orientation: 'white',
      players: [
        {
          color: 'white',
          user: { name: 'Heisenberg01', title: 'FM', id: 'heisenberg01' },
          rating: 3205,
          seconds: 60,
        },
        {
          color: 'black',
          user: { name: 'BandonioAnteras', flair: 'smileys.alien', id: 'bandonioanteras' },
          rating: 2938,
          seconds: 60,
        },
      ],
      fen: '2kr3r/pp3pp1/2p1pnp1/q1np4/4P3/bP1P2P1/P1PNQPBP/BK1R3R w - - 8 15',
    },
  },
}
export const TvStreamCurrentTvGameMoveJsonExample = {
  value: {
    t: 'fen',
    d: {
      fen: '2kr3r/pp3pp1/2p1pnp1/q1npP3/8/bP1P2P1/P1PNQPBP/BK1R3R b - - 0 15',
      lm: 'e4e5',
      wc: 51,
      bc: 53,
    },
  },
}
export const TvGetBestOngoingGamesOfTvChannelPgnExample = {
  value:
    '[Event "rated bullet game"]\n[Site "https://lichess.org/game/2bmKmwxB"]\n[Date "2026.10.26"]\n[Round "-"]\n[White "makeareason"]\n[Black "odxn"]\n[Result "*"]\n[GameId "2bmKmwxB"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:39"]\n[WhiteElo "2795"]\n[BlackElo "2693"]\n[WhiteTitle "FM"]\n[BlackTitle "FM"]\n[Variant "Standard"]\n[TimeControl "30+0"]\n[Termination "Unterminated"]\n\n1. b3 d5 2. Bb2 *\n\n\n[Event "rated bullet game"]\n[Site "https://lichess.org/game/uMfNoaRi"]\n[Date "2026.10.26"]\n[Round "-"]\n[White "Heisenberg01"]\n[Black "BandonioAnteras"]\n[Result "*"]\n[GameId "uMfNoaRi"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:24"]\n[WhiteElo "3205"]\n[BlackElo "2938"]\n[WhiteTitle "FM"]\n[Variant "Standard"]\n[TimeControl "60+0"]\n[Termination "Unterminated"]\n\n1. b3 c6 2. Bb2 d5 3. d3 Nf6 4. Nd2 Bf5 5. g3 Bg6 6. Bg2 e6 7. e4 Nbd7 8. Ne2 Qc7 9. Nf4 Bd6 10. Nxg6 hxg6 11. Qe2 O-O-O 12. O-O-O Qa5 13. Kb1 Ba3 14. Ba1 Nc5 15. e5 *\n\n\n[Event "rated bullet game"]\n[Site "https://lichess.org/game/fldIwBWM"]\n[Date "2026.10.26"]\n[Round "-"]\n[White "DAAM"]\n[Black "Sergg33"]\n[Result "*"]\n[GameId "fldIwBWM"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:41:51"]\n[WhiteElo "2895"]\n[BlackElo "2817"]\n[BlackTitle "FM"]\n[BlackFideId "13518720"]\n[Variant "Standard"]\n[TimeControl "60+0"]\n[Termination "Unterminated"]\n\n1. e4 c5 2. Nf3 Nc6 3. Bb5 e6 4. c3 Nge7 5. d4 cxd4 6. cxd4 a6 7. Bd3 d5 8. e5 Nf5 9. Bxf5 exf5 10. h4 Be6 11. h5 Bb4+ 12. Kf1 h6 13. Rh3 O-O 14. Rg3 Kh8 15. Nc3 Rc8 16. Ne2 Na5 17. Nf4 Be7 18. Bd2 Nc4 19. Bc3 Qb6 20. Qe2 Qb5 21. Kg1 *\n',
}
export const TvGetBestOngoingGamesOfTvChannelJsonExample = {
  value: {
    id: 'uMfNoaRi',
    rated: true,
    variant: 'standard',
    speed: 'bullet',
    perf: 'bullet',
    createdAt: 1793058144133,
    lastMoveAt: 1793058166885,
    status: 'started',
    source: 'pool',
    players: {
      white: { user: { name: 'Heisenberg01', title: 'FM', id: 'heisenberg01' }, rating: 3205 },
      black: {
        user: { name: 'BandonioAnteras', flair: 'smileys.alien', id: 'bandonioanteras' },
        rating: 2938,
      },
    },
    opening: { eco: 'A01', name: 'Nimzo-Larsen Attack', ply: 1 },
    moves:
      'b3 c6 Bb2 d5 d3 Nf6 Nd2 Bf5 g3 Bg6 Bg2 e6 e4 Nbd7 Ne2 Qc7 Nf4 Bd6 Nxg6 hxg6 Qe2 O-O-O O-O-O Qa5 Kb1 Ba3 Ba1 Nc5 e5',
    clocks: [
      6000, 6000, 6000, 5992, 5940, 5981, 5928, 5910, 5912, 5910, 5872, 5910, 5841, 5769, 5805,
      5659, 5765, 5608, 5678, 5608, 5622, 5569, 5548, 5448, 5394, 5396, 5360, 5273, 5081,
    ],
    pgn: '[Event "rated bullet game"]\n[Site "https://lichess.org/game/uMfNoaRi"]\n[Date "2026.10.26"]\n[Round "-"]\n[White "Heisenberg01"]\n[Black "BandonioAnteras"]\n[Result "*"]\n[GameId "uMfNoaRi"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:24"]\n[WhiteElo "3205"]\n[BlackElo "2938"]\n[WhiteTitle "FM"]\n[Variant "Standard"]\n[TimeControl "60+0"]\n[ECO "A01"]\n[Opening "Nimzo-Larsen Attack"]\n[Termination "Unterminated"]\n\n1. b3 { [%clk 0:01:00] } 1... c6 { [%clk 0:01:00] } 2. Bb2 { [%clk 0:01:00] } 2... d5 { [%clk 0:01:00] } 3. d3 { [%clk 0:00:59] } 3... Nf6 { [%clk 0:01:00] } 4. Nd2 { [%clk 0:00:59] } 4... Bf5 { [%clk 0:00:59] } 5. g3 { [%clk 0:00:59] } 5... Bg6 { [%clk 0:00:59] } 6. Bg2 { [%clk 0:00:59] } 6... e6 { [%clk 0:00:59] } 7. e4 { [%clk 0:00:58] } 7... Nbd7 { [%clk 0:00:58] } 8. Ne2 { [%clk 0:00:58] } 8... Qc7 { [%clk 0:00:57] } 9. Nf4 { [%clk 0:00:58] } 9... Bd6 { [%clk 0:00:56] } 10. Nxg6 { [%clk 0:00:57] } 10... hxg6 { [%clk 0:00:56] } 11. Qe2 { [%clk 0:00:56] } 11... O-O-O { [%clk 0:00:56] } 12. O-O-O { [%clk 0:00:55] } 12... Qa5 { [%clk 0:00:54] } 13. Kb1 { [%clk 0:00:54] } 13... Ba3 { [%clk 0:00:54] } 14. Ba1 { [%clk 0:00:54] } 14... Nc5 { [%clk 0:00:53] } 15. e5 { [%clk 0:00:51] } *\n\n\n',
    clock: { initial: 60, increment: 0, totalTime: 60 },
  },
}
export const ArenasGetCurrentTournamentsJsonExample = {
  value: {
    created: [
      {
        id: 'HMnEElPg',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: '≤2000 SuperBlitz Arena',
        nbPlayers: 1,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793059200000,
        finishesAt: 1793062620000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 1180,
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'Io0qgpsi',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Antichess Arena',
        nbPlayers: 1,
        variant: { key: 'antichess', short: 'Anti', name: 'Antichess' },
        startsAt: 1793059202500,
        finishesAt: 1793060822500,
        status: 10,
        perf: { key: 'antichess', name: 'Antichess', position: 9 },
        secondsToStart: 1182,
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'fOcla1Uh',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793059205000,
        finishesAt: 1793062625000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 1185,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'tHmsw9Mu',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Three-Check Arena',
        nbPlayers: 0,
        variant: { key: 'threeCheck', short: '3check', name: 'Three-check' },
        startsAt: 1793059207500,
        finishesAt: 1793062627500,
        status: 10,
        perf: { key: 'threeCheck', name: 'Three-Check', position: 8 },
        secondsToStart: 1187,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'IcHYyBP4',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 30, increment: 0 },
        rated: true,
        fullName: 'Hourly HyperBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793059210000,
        finishesAt: 1793060830000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 1190,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'hyperBullet' },
      },
      {
        id: 'wY8OPVZn',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly Crazyhouse Arena',
        nbPlayers: 1,
        variant: { key: 'crazyhouse', short: 'Crazy', name: 'Crazyhouse' },
        startsAt: 1793059212500,
        finishesAt: 1793062632500,
        status: 10,
        perf: { key: 'crazyhouse', name: 'Crazyhouse', position: 5 },
        secondsToStart: 1192,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'dXgzLtnr',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: 'Hourly Blitz Arena',
        nbPlayers: 1,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793059215000,
        finishesAt: 1793062635000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 1195,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'btT7hiwu',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly King of the Hill Arena',
        nbPlayers: 1,
        variant: { key: 'kingOfTheHill', short: 'KotH', name: 'King of the Hill' },
        startsAt: 1793059217500,
        finishesAt: 1793062637500,
        status: 10,
        perf: { key: 'kingOfTheHill', name: 'King of the Hill', position: 7 },
        secondsToStart: 1197,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'WXZ9tEGa',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: '≤1500 Rapid Arena',
        nbPlayers: 4,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793059220000,
        finishesAt: 1793062640000,
        status: 10,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        secondsToStart: 1200,
        hasMaxRating: true,
        maxRating: { rating: 1500 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: 'uMgVw7PZ',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly Horde Arena',
        nbPlayers: 0,
        variant: { key: 'horde', short: 'Horde', name: 'Horde' },
        startsAt: 1793059222500,
        finishesAt: 1793062642500,
        status: 10,
        perf: { key: 'horde', name: 'Horde', position: 11 },
        secondsToStart: 1202,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: '0LpF91ZV',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 117,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: 'Hourly Rapid Arena',
        nbPlayers: 8,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793059225000,
        finishesAt: 1793066245000,
        status: 10,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        secondsToStart: 1205,
        minRatedGames: { nb: 10 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: 'Ed9CySpS',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 1,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793059230000,
        finishesAt: 1793060850000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 1210,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'a6KmiYsx',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: '≤1300 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793059235000,
        finishesAt: 1793060855000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 1215,
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'k67yLqKu',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: '≤1700 Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793059240000,
        finishesAt: 1793062660000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 1220,
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'vd3kC40Q',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 15, increment: 0 },
        rated: true,
        fullName: 'Hourly UltraBullet Arena',
        nbPlayers: 1,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793061000000,
        finishesAt: 1793062620000,
        status: 10,
        perf: { key: 'ultraBullet', name: 'UltraBullet', position: 4, icon: '{' },
        secondsToStart: 2980,
        schedule: { freq: 'hourly', speed: 'ultraBullet' },
      },
      {
        id: 'sGT6IZva',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 0, increment: 2 },
        rated: true,
        fullName: 'Hourly Antichess Arena',
        nbPlayers: 0,
        variant: { key: 'antichess', short: 'Anti', name: 'Antichess' },
        startsAt: 1793061010000,
        finishesAt: 1793062630000,
        status: 10,
        perf: { key: 'antichess', name: 'Antichess', position: 9 },
        secondsToStart: 2990,
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: '1Sg3Tral',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 1 },
        rated: true,
        fullName: '≤1300 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793061020000,
        finishesAt: 1793062640000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 3000,
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'Gvdmj7iT',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793061040000,
        finishesAt: 1793062660000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 3020,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'jWF2Npga',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: '≤2000 Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793062800000,
        finishesAt: 1793066220000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 4780,
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: '0owr6hcy',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Crazyhouse Arena',
        nbPlayers: 0,
        variant: { key: 'crazyhouse', short: 'Crazy', name: 'Crazyhouse' },
        startsAt: 1793062802500,
        finishesAt: 1793066222500,
        status: 10,
        perf: { key: 'crazyhouse', name: 'Crazyhouse', position: 5 },
        secondsToStart: 4782,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: '21nZBIXs',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793062805000,
        finishesAt: 1793066225000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 4785,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'ce9zEncR',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly King of the Hill Arena',
        nbPlayers: 1,
        variant: { key: 'kingOfTheHill', short: 'KotH', name: 'King of the Hill' },
        startsAt: 1793062807500,
        finishesAt: 1793066227500,
        status: 10,
        perf: { key: 'kingOfTheHill', name: 'King of the Hill', position: 7 },
        secondsToStart: 4787,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'oHMHDJoO',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 30, increment: 0 },
        rated: true,
        fullName: 'Hourly HyperBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793062810000,
        finishesAt: 1793064430000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 4790,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'hyperBullet' },
      },
      {
        id: 'DszsEbvs',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Chess960 Arena',
        nbPlayers: 0,
        variant: { key: 'chess960', short: '960', name: 'Chess960' },
        startsAt: 1793062812500,
        finishesAt: 1793066232500,
        status: 10,
        perf: { key: 'chess960', name: 'Chess960', position: 6 },
        secondsToStart: 4792,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'R1w2Aqqq',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793062815000,
        finishesAt: 1793066235000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 4795,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'm6WVQ9qw',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Racing Kings Arena',
        nbPlayers: 0,
        variant: { key: 'racingKings', short: 'Racing', name: 'Racing Kings' },
        startsAt: 1793062817500,
        finishesAt: 1793066237500,
        status: 10,
        perf: { key: 'racingKings', name: 'Racing Kings', position: 12 },
        secondsToStart: 4797,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'QCTyt3pw',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: '≤1500 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793062820000,
        finishesAt: 1793064440000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 4800,
        hasMaxRating: true,
        maxRating: { rating: 1500 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: '9srmKwjW',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: '≤1300 SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793062825000,
        finishesAt: 1793066245000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 4805,
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'kaS0qb6y',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793062830000,
        finishesAt: 1793064450000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 4810,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'ihmUXK2c',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly Atomic Arena',
        nbPlayers: 0,
        variant: { key: 'atomic', short: 'Atom', name: 'Atomic' },
        startsAt: 1793062835000,
        finishesAt: 1793066255000,
        status: 10,
        perf: { key: 'atomic', name: 'Atomic', position: 10 },
        secondsToStart: 4815,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: '6z2qiBND',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: '≤1700 Rapid Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793062840000,
        finishesAt: 1793066260000,
        status: 10,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        secondsToStart: 4820,
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: 'juQmamZk',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 1 },
        rated: true,
        fullName: '≤1500 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793064600000,
        finishesAt: 1793066220000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 6580,
        hasMaxRating: true,
        maxRating: { rating: 1500 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'UzOEMAlx',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793064620000,
        finishesAt: 1793066240000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 6600,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'D0ngcGQK',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 15, increment: 0 },
        rated: true,
        fullName: 'Hourly UltraBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793064640000,
        finishesAt: 1793066260000,
        status: 10,
        perf: { key: 'ultraBullet', name: 'UltraBullet', position: 4, icon: '{' },
        secondsToStart: 6620,
        schedule: { freq: 'hourly', speed: 'ultraBullet' },
      },
      {
        id: 'NaknrSxL',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 480, increment: 2 },
        rated: true,
        fullName: '≤2000 Rapid Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793066400000,
        finishesAt: 1793069820000,
        status: 10,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        secondsToStart: 8380,
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: 'qmg77TVq',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Antichess Arena',
        nbPlayers: 0,
        variant: { key: 'antichess', short: 'Anti', name: 'Antichess' },
        startsAt: 1793066402500,
        finishesAt: 1793069822500,
        status: 10,
        perf: { key: 'antichess', name: 'Antichess', position: 9 },
        secondsToStart: 8382,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'xy8huQem',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793066405000,
        finishesAt: 1793069825000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 8385,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'Bs2b8G07',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Atomic Arena',
        nbPlayers: 0,
        variant: { key: 'atomic', short: 'Atom', name: 'Atomic' },
        startsAt: 1793066407500,
        finishesAt: 1793069827500,
        status: 10,
        perf: { key: 'atomic', name: 'Atomic', position: 10 },
        secondsToStart: 8387,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: '8mbD2Llp',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 30, increment: 0 },
        rated: true,
        fullName: 'Hourly HyperBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793066410000,
        finishesAt: 1793068030000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 8390,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'hyperBullet' },
      },
      {
        id: '5QBYsVtn',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 60, increment: 2 },
        rated: true,
        fullName: 'Hourly Three-Check Arena',
        nbPlayers: 1,
        variant: { key: 'threeCheck', short: '3check', name: 'Three-check' },
        startsAt: 1793066412500,
        finishesAt: 1793069832500,
        status: 10,
        perf: { key: 'threeCheck', name: 'Three-Check', position: 8 },
        secondsToStart: 8392,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'XYGucSNx',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: 'Hourly Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793066415000,
        finishesAt: 1793069835000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 8395,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'fYWnVLrM',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 3 },
        rated: true,
        fullName: 'Hourly Chess960 Arena',
        nbPlayers: 0,
        variant: { key: 'chess960', short: '960', name: 'Chess960' },
        startsAt: 1793066417500,
        finishesAt: 1793069837500,
        status: 10,
        perf: { key: 'chess960', name: 'Chess960', position: 6 },
        secondsToStart: 8397,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'TMycXmEe',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: '≤1500 SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793066420000,
        finishesAt: 1793069840000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 8400,
        hasMaxRating: true,
        maxRating: { rating: 1500 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: '91B6Aaij',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 60, increment: 2 },
        rated: true,
        fullName: 'Hourly Horde Arena',
        nbPlayers: 0,
        variant: { key: 'horde', short: 'Horde', name: 'Horde' },
        startsAt: 1793066422500,
        finishesAt: 1793069842500,
        status: 10,
        perf: { key: 'horde', name: 'Horde', position: 11 },
        secondsToStart: 8402,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'xztOdF3D',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 117,
        clock: { limit: 480, increment: 2 },
        rated: true,
        fullName: 'Hourly Rapid Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793066425000,
        finishesAt: 1793073445000,
        status: 10,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        secondsToStart: 8405,
        minRatedGames: { nb: 10 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: 'r5XqzzIy',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793066430000,
        finishesAt: 1793068050000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 8410,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'Nll1joRd',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: '≤1300 Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793066435000,
        finishesAt: 1793069855000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 8415,
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'rlfVP4L6',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: '≤1700 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793066440000,
        finishesAt: 1793068060000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 8420,
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'CFsLsgeH',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 1 },
        rated: true,
        fullName: '≤1700 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793068200000,
        finishesAt: 1793069820000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 10180,
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'feD86Nux',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 2,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793068220000,
        finishesAt: 1793069840000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 10200,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'Es0CF8gR',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 15, increment: 0 },
        rated: true,
        fullName: 'Hourly UltraBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793068240000,
        finishesAt: 1793069860000,
        status: 10,
        perf: { key: 'ultraBullet', name: 'UltraBullet', position: 4, icon: '{' },
        secondsToStart: 10220,
        schedule: { freq: 'hourly', speed: 'ultraBullet' },
      },
      {
        id: 'gLpHVQMN',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'French Defense Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793070000000,
        finishesAt: 1793071620000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 11980,
        minRatedGames: { nb: 20 },
        position: {
          eco: 'C11',
          name: 'French Defense: Classical Variation',
          fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -',
          url: 'https://lichess.org/opening/French_Defense_Classical_Variation',
        },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: '2idFaK2q',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Three-Check Arena',
        nbPlayers: 0,
        variant: { key: 'threeCheck', short: '3check', name: 'Three-check' },
        startsAt: 1793070002500,
        finishesAt: 1793073422500,
        status: 10,
        perf: { key: 'threeCheck', name: 'Three-Check', position: 8 },
        secondsToStart: 11982,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'exXylmoa',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793070005000,
        finishesAt: 1793073425000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 11985,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'vqty1k2i',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 60, increment: 2 },
        rated: true,
        fullName: 'Hourly Crazyhouse Arena',
        nbPlayers: 0,
        variant: { key: 'crazyhouse', short: 'Crazy', name: 'Crazyhouse' },
        startsAt: 1793070007500,
        finishesAt: 1793073427500,
        status: 10,
        perf: { key: 'crazyhouse', name: 'Crazyhouse', position: 5 },
        secondsToStart: 11987,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'hk8IK1Cg',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: '≤1500 Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793070010000,
        finishesAt: 1793073430000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 11990,
        hasMaxRating: true,
        maxRating: { rating: 1500 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'dLx7GSY5',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 60, increment: 2 },
        rated: true,
        fullName: 'Hourly King of the Hill Arena',
        nbPlayers: 0,
        variant: { key: 'kingOfTheHill', short: 'KotH', name: 'King of the Hill' },
        startsAt: 1793070012500,
        finishesAt: 1793073432500,
        status: 10,
        perf: { key: 'kingOfTheHill', name: 'King of the Hill', position: 7 },
        secondsToStart: 11992,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'ekgKKWsz',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: 'Hourly Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793070015000,
        finishesAt: 1793073435000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 11995,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'BM1JZnSn',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Racing Kings Arena',
        nbPlayers: 0,
        variant: { key: 'racingKings', short: 'Racing', name: 'Racing Kings' },
        startsAt: 1793070017500,
        finishesAt: 1793071637500,
        status: 10,
        perf: { key: 'racingKings', name: 'Racing Kings', position: 12 },
        secondsToStart: 11997,
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: '7I2qJbgz',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: '≤1700 SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793070020000,
        finishesAt: 1793073440000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 12000,
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'urj9wutF',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: '≤1300 Rapid Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793070025000,
        finishesAt: 1793073445000,
        status: 10,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        secondsToStart: 12005,
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: 'KasKb2Hw',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 30, increment: 0 },
        rated: true,
        fullName: 'Hourly HyperBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793070030000,
        finishesAt: 1793071650000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 12010,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'hyperBullet' },
      },
      {
        id: 'PfBB72Sw',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Antichess Arena',
        nbPlayers: 0,
        variant: { key: 'antichess', short: 'Anti', name: 'Antichess' },
        startsAt: 1793070035000,
        finishesAt: 1793071655000,
        status: 10,
        perf: { key: 'antichess', name: 'Antichess', position: 9 },
        secondsToStart: 12015,
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'yxuj5Mcb',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: '≤2000 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793070040000,
        finishesAt: 1793071660000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 12020,
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'Si8e7eS2',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 1 },
        rated: true,
        fullName: '≤2000 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793071800000,
        finishesAt: 1793073420000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 13780,
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'UUbzcknn',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 0, increment: 2 },
        rated: true,
        fullName: 'Hourly Antichess Arena',
        nbPlayers: 0,
        variant: { key: 'antichess', short: 'Anti', name: 'Antichess' },
        startsAt: 1793071810000,
        finishesAt: 1793073430000,
        status: 10,
        perf: { key: 'antichess', name: 'Antichess', position: 9 },
        secondsToStart: 13790,
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: '10qqGqQt',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793071820000,
        finishesAt: 1793073440000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 13800,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'cXeCLWsI',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Racing Kings Arena',
        nbPlayers: 0,
        variant: { key: 'racingKings', short: 'Racing', name: 'Racing Kings' },
        startsAt: 1793071830000,
        finishesAt: 1793073450000,
        status: 10,
        perf: { key: 'racingKings', name: 'Racing Kings', position: 12 },
        secondsToStart: 13810,
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'QPXxviHh',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 15, increment: 0 },
        rated: true,
        fullName: 'Hourly UltraBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793071840000,
        finishesAt: 1793073460000,
        status: 10,
        perf: { key: 'ultraBullet', name: 'UltraBullet', position: 4, icon: '{' },
        secondsToStart: 13820,
        schedule: { freq: 'hourly', speed: 'ultraBullet' },
      },
      {
        id: 'MATYNba1',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 60,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Eastern Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793073600000,
        finishesAt: 1793077200000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 15580,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'eastern', speed: 'bullet' },
      },
      {
        id: 'yzAldzcV',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 60, increment: 2 },
        rated: true,
        fullName: 'Hourly Atomic Arena',
        nbPlayers: 0,
        variant: { key: 'atomic', short: 'Atom', name: 'Atomic' },
        startsAt: 1793073602500,
        finishesAt: 1793077022500,
        status: 10,
        perf: { key: 'atomic', name: 'Atomic', position: 10 },
        secondsToStart: 15582,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'jedcW0cK',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 30, increment: 0 },
        rated: true,
        fullName: 'Hourly HyperBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793073605000,
        finishesAt: 1793075225000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 15585,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'hyperBullet' },
      },
      {
        id: 'wg9UmRFa',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly Crazyhouse Arena',
        nbPlayers: 0,
        variant: { key: 'crazyhouse', short: 'Crazy', name: 'Crazyhouse' },
        startsAt: 1793073607500,
        finishesAt: 1793077027500,
        status: 10,
        perf: { key: 'crazyhouse', name: 'Crazyhouse', position: 5 },
        secondsToStart: 15587,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'x5Qzy5fQ',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: '≤1700 Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793073610000,
        finishesAt: 1793077030000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 15590,
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'geKAEFv6',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly King of the Hill Arena',
        nbPlayers: 0,
        variant: { key: 'kingOfTheHill', short: 'KotH', name: 'King of the Hill' },
        startsAt: 1793073612500,
        finishesAt: 1793077032500,
        status: 10,
        perf: { key: 'kingOfTheHill', name: 'King of the Hill', position: 7 },
        secondsToStart: 15592,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'YpMVzwlf',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: 'Hourly Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793073615000,
        finishesAt: 1793077035000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 15595,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: '8AUuJz3J',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly Chess960 Arena',
        nbPlayers: 0,
        variant: { key: 'chess960', short: '960', name: 'Chess960' },
        startsAt: 1793073617500,
        finishesAt: 1793077037500,
        status: 10,
        perf: { key: 'chess960', name: 'Chess960', position: 6 },
        secondsToStart: 15597,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'l6fWUCwN',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: '≤2000 SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793073620000,
        finishesAt: 1793077040000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 15600,
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: '6hX6usr2',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Horde Arena',
        nbPlayers: 0,
        variant: { key: 'horde', short: 'Horde', name: 'Horde' },
        startsAt: 1793073622500,
        finishesAt: 1793075242500,
        status: 10,
        perf: { key: 'horde', name: 'Horde', position: 11 },
        secondsToStart: 15602,
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'glgNfsvG',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 117,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: 'Hourly Rapid Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793073625000,
        finishesAt: 1793080645000,
        status: 10,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        secondsToStart: 15605,
        minRatedGames: { nb: 10 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: 'Ef7gg9Zx',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: '≤1500 Rapid Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793073630000,
        finishesAt: 1793077050000,
        status: 10,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        secondsToStart: 15610,
        hasMaxRating: true,
        maxRating: { rating: 1500 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: '6jYXxHFN',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: '≤1300 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793073635000,
        finishesAt: 1793075255000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 15615,
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'enaoExdR',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'French Defense SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793073640000,
        finishesAt: 1793077060000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 15620,
        minRatedGames: { nb: 15 },
        position: {
          eco: 'C11',
          name: 'French Defense: Classical Variation',
          fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -',
          url: 'https://lichess.org/opening/French_Defense_Classical_Variation',
        },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'E978I5T2',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 15, increment: 0 },
        rated: true,
        fullName: 'Hourly UltraBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793075400000,
        finishesAt: 1793077020000,
        status: 10,
        perf: { key: 'ultraBullet', name: 'UltraBullet', position: 4, icon: '{' },
        secondsToStart: 17380,
        schedule: { freq: 'hourly', speed: 'ultraBullet' },
      },
      {
        id: 'EbfKgDiP',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Horde Arena',
        nbPlayers: 0,
        variant: { key: 'horde', short: 'Horde', name: 'Horde' },
        startsAt: 1793075420000,
        finishesAt: 1793077040000,
        status: 10,
        perf: { key: 'horde', name: 'Horde', position: 11 },
        secondsToStart: 17400,
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: '5WQ6j4hS',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 1 },
        rated: true,
        fullName: '≤1300 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793075440000,
        finishesAt: 1793077060000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 17420,
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'W0qgSbMA',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 90,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Eastern SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793077200000,
        finishesAt: 1793082600000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 19180,
        minRatedGames: { nb: 15 },
        schedule: { freq: 'eastern', speed: 'superBlitz' },
      },
      {
        id: 'HUiHGlM1',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Atomic Arena',
        nbPlayers: 0,
        variant: { key: 'atomic', short: 'Atom', name: 'Atomic' },
        startsAt: 1793077202500,
        finishesAt: 1793080622500,
        status: 10,
        perf: { key: 'atomic', name: 'Atomic', position: 10 },
        secondsToStart: 19182,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: '11bDwvOt',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 30, increment: 0 },
        rated: true,
        fullName: 'Hourly HyperBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793077205000,
        finishesAt: 1793078825000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 19185,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'hyperBullet' },
      },
      {
        id: 'dcicnrD7',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Three-Check Arena',
        nbPlayers: 0,
        variant: { key: 'threeCheck', short: '3check', name: 'Three-check' },
        startsAt: 1793077207500,
        finishesAt: 1793078827500,
        status: 10,
        perf: { key: 'threeCheck', name: 'Three-Check', position: 8 },
        secondsToStart: 19187,
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'g9F2PsxR',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: '≤1700 Rapid Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793077210000,
        finishesAt: 1793080630000,
        status: 10,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        secondsToStart: 19190,
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: '6p9SWfCC',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 3 },
        rated: true,
        fullName: 'Hourly Chess960 Arena',
        nbPlayers: 0,
        variant: { key: 'chess960', short: '960', name: 'Chess960' },
        startsAt: 1793077212500,
        finishesAt: 1793080632500,
        status: 10,
        perf: { key: 'chess960', name: 'Chess960', position: 6 },
        secondsToStart: 19192,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'yjxH7ltd',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793077215000,
        finishesAt: 1793078835000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 19195,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'fIpmjild',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly Racing Kings Arena',
        nbPlayers: 0,
        variant: { key: 'racingKings', short: 'Racing', name: 'Racing Kings' },
        startsAt: 1793077217500,
        finishesAt: 1793080637500,
        status: 10,
        perf: { key: 'racingKings', name: 'Racing Kings', position: 12 },
        secondsToStart: 19197,
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'dS8fST9z',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: '≤2000 Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793077220000,
        finishesAt: 1793080640000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 19200,
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'SFT7pHj5',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: '≤1300 SuperBlitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793077225000,
        finishesAt: 1793080645000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 19205,
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'GUv1pCYs',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: '≤1500 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793077230000,
        finishesAt: 1793078850000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 19210,
        hasMaxRating: true,
        maxRating: { rating: 1500 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'IhXd8j4P',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 2 },
        rated: true,
        fullName: 'Hourly Antichess Arena',
        nbPlayers: 0,
        variant: { key: 'antichess', short: 'Anti', name: 'Antichess' },
        startsAt: 1793077235000,
        finishesAt: 1793080655000,
        status: 10,
        perf: { key: 'antichess', name: 'Antichess', position: 9 },
        secondsToStart: 19215,
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'PfjSUMp7',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: 'French Defense Blitz Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793077240000,
        finishesAt: 1793080660000,
        status: 10,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        secondsToStart: 19220,
        minRatedGames: { nb: 15 },
        position: {
          eco: 'C11',
          name: 'French Defense: Classical Variation',
          fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq -',
          url: 'https://lichess.org/opening/French_Defense_Classical_Variation',
        },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'Gixm5NcH',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 1 },
        rated: true,
        fullName: '≤1500 Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793079000000,
        finishesAt: 1793080620000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 20980,
        hasMaxRating: true,
        maxRating: { rating: 1500 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'cr1f4RdN',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 30, increment: 0 },
        rated: true,
        fullName: 'Hourly Three-Check Arena',
        nbPlayers: 0,
        variant: { key: 'threeCheck', short: '3check', name: 'Three-check' },
        startsAt: 1793079010000,
        finishesAt: 1793080630000,
        status: 10,
        perf: { key: 'threeCheck', name: 'Three-Check', position: 8 },
        secondsToStart: 20990,
        schedule: { freq: 'hourly', speed: 'hyperBullet' },
      },
      {
        id: '6cD4T58a',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793079020000,
        finishesAt: 1793080640000,
        status: 10,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        secondsToStart: 21000,
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'E5fdrpuC',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 15, increment: 0 },
        rated: true,
        fullName: 'Hourly UltraBullet Arena',
        nbPlayers: 0,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793079040000,
        finishesAt: 1793080660000,
        status: 10,
        perf: { key: 'ultraBullet', name: 'UltraBullet', position: 4, icon: '{' },
        secondsToStart: 21020,
        schedule: { freq: 'hourly', speed: 'ultraBullet' },
      },
    ],
    started: [
      {
        id: '4EaYVTHN',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 117,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: "King's Gambit Accepted Rapid Arena",
        nbPlayers: 242,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793052000000,
        finishesAt: 1793059020000,
        status: 20,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        minRatedGames: { nb: 10 },
        position: {
          eco: 'C34',
          name: "King's Gambit Accepted: King's Knight's Gambit",
          fen: 'rnbqkbnr/pppp1p1p/8/6p1/4Pp2/5N2/PPPP2PP/RNBQKB1R w KQkq -',
          url: 'https://lichess.org/opening/Kings_Gambit_Accepted_Kings_Knights_Gambit',
        },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: 'b6jajQzZ',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 1 },
        rated: true,
        fullName: '≤2000 Bullet Arena',
        nbPlayers: 30,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793057400000,
        finishesAt: 1793059020000,
        status: 20,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'Q66oOL2v',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: '≤1700 SuperBlitz Arena',
        nbPlayers: 75,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793055640000,
        finishesAt: 1793059060000,
        status: 20,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: '5arQIJXw',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: '≤1500 Blitz Arena',
        nbPlayers: 65,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793055620000,
        finishesAt: 1793059040000,
        status: 20,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        hasMaxRating: true,
        maxRating: { rating: 1500 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'KcVcwYuK',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 15, increment: 0 },
        rated: true,
        fullName: 'Hourly UltraBullet Arena',
        nbPlayers: 27,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793057440000,
        finishesAt: 1793059060000,
        status: 20,
        perf: { key: 'ultraBullet', name: 'UltraBullet', position: 4, icon: '{' },
        schedule: { freq: 'hourly', speed: 'ultraBullet' },
      },
      {
        id: 'P4qKs2ui',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 136,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793057420000,
        finishesAt: 1793059040000,
        status: 20,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'x8EDKCbV',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly SuperBlitz Arena',
        nbPlayers: 444,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793055605000,
        finishesAt: 1793059025000,
        status: 20,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'f7rVRYXr',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: 'Hourly Blitz Arena',
        nbPlayers: 231,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793055615000,
        finishesAt: 1793059035000,
        status: 20,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'blitz' },
      },
      {
        id: 'B7xB1SKQ',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: '≤1300 Rapid Arena',
        nbPlayers: 62,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793055625000,
        finishesAt: 1793059045000,
        status: 20,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'rapid' },
      },
      {
        id: 'zYBlvBSg',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 60, increment: 2 },
        rated: true,
        fullName: 'Hourly Antichess Arena',
        nbPlayers: 40,
        variant: { key: 'antichess', short: 'Anti', name: 'Antichess' },
        startsAt: 1793055635000,
        finishesAt: 1793059055000,
        status: 20,
        perf: { key: 'antichess', name: 'Antichess', position: 9 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'DOjglCJA',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 0, increment: 2 },
        rated: true,
        fullName: 'Hourly Atomic Arena',
        nbPlayers: 15,
        variant: { key: 'atomic', short: 'Atom', name: 'Atomic' },
        startsAt: 1793057410000,
        finishesAt: 1793059030000,
        status: 20,
        perf: { key: 'atomic', name: 'Atomic', position: 10 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'L6Nh3dn5',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly Three-Check Arena',
        nbPlayers: 23,
        variant: { key: 'threeCheck', short: '3check', name: 'Three-check' },
        startsAt: 1793055607500,
        finishesAt: 1793059027500,
        status: 20,
        perf: { key: 'threeCheck', name: 'Three-Check', position: 8 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
      },
      {
        id: 'lTjLW4QB',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Chess960 Arena',
        nbPlayers: 13,
        variant: { key: 'chess960', short: '960', name: 'Chess960' },
        startsAt: 1793057430000,
        finishesAt: 1793059050000,
        status: 20,
        perf: { key: 'chess960', name: 'Chess960', position: 6 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
      {
        id: 'N0tkdOoU',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Racing Kings Arena',
        nbPlayers: 7,
        variant: { key: 'racingKings', short: 'Racing', name: 'Racing Kings' },
        startsAt: 1793057405000,
        finishesAt: 1793059025000,
        status: 20,
        perf: { key: 'racingKings', name: 'Racing Kings', position: 12 },
        schedule: { freq: 'hourly', speed: 'bullet' },
      },
    ],
    finished: [
      {
        id: 'y84Ylp5d',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 200,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793055630000,
        finishesAt: 1793057250000,
        status: 30,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'fecherman', id: 'fecherman' },
      },
      {
        id: 'diulQooJ',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Racing Kings Arena',
        nbPlayers: 20,
        variant: { key: 'racingKings', short: 'Racing', name: 'Racing Kings' },
        startsAt: 1793055617500,
        finishesAt: 1793057237500,
        status: 30,
        perf: { key: 'racingKings', name: 'Racing Kings', position: 12 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'PyroThyn', id: 'pyrothyn' },
      },
      {
        id: '4vP2SgoP',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Chess960 Arena',
        nbPlayers: 27,
        variant: { key: 'chess960', short: '960', name: 'Chess960' },
        startsAt: 1793055612500,
        finishesAt: 1793057232500,
        status: 30,
        perf: { key: 'chess960', name: 'Chess960', position: 6 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'MaTaRoV', flair: 'activity.lichess-berserk', id: 'matarov' },
      },
      {
        id: 'qrf48LRu',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 30, increment: 0 },
        rated: true,
        fullName: 'Hourly HyperBullet Arena',
        nbPlayers: 61,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793055610000,
        finishesAt: 1793057230000,
        status: 30,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'hyperBullet' },
        winner: { name: 'ShubhankarJape', id: 'shubhankarjape' },
      },
      {
        id: 'HNxtkhWy',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Atomic Arena',
        nbPlayers: 41,
        variant: { key: 'atomic', short: 'Atom', name: 'Atomic' },
        startsAt: 1793055602500,
        finishesAt: 1793057222500,
        status: 30,
        perf: { key: 'atomic', name: 'Atomic', position: 10 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'BlackJack84', flair: 'activity.pool-8-ball', id: 'blackjack84' },
      },
      {
        id: 'aynocdWf',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: '≤2000 Bullet Arena',
        nbPlayers: 41,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793055600000,
        finishesAt: 1793057220000,
        status: 30,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'FIERCE_GG', flair: 'smileys.cold-face', id: 'fierce_gg' },
      },
      {
        id: 'InZniRlQ',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 15, increment: 0 },
        rated: true,
        fullName: 'Hourly UltraBullet Arena',
        nbPlayers: 60,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793053840000,
        finishesAt: 1793055460000,
        status: 30,
        perf: { key: 'ultraBullet', name: 'UltraBullet', position: 4, icon: '{' },
        schedule: { freq: 'hourly', speed: 'ultraBullet' },
        winner: { name: 'CallMeElRey', id: 'callmeelrey' },
      },
      {
        id: 'jyl86Ru9',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Crazyhouse Arena',
        nbPlayers: 20,
        variant: { key: 'crazyhouse', short: 'Crazy', name: 'Crazyhouse' },
        startsAt: 1793053830000,
        finishesAt: 1793055450000,
        status: 30,
        perf: { key: 'crazyhouse', name: 'Crazyhouse', position: 5 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'Burgsvik', title: 'FM', id: 'burgsvik' },
      },
      {
        id: 'c61iY0rE',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly Bullet Arena',
        nbPlayers: 278,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793053820000,
        finishesAt: 1793055440000,
        status: 30,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'Tournamentwinner1', id: 'tournamentwinner1' },
      },
      {
        id: 'wnPWPjxU',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 0, increment: 2 },
        rated: true,
        fullName: 'Hourly Atomic Arena',
        nbPlayers: 39,
        variant: { key: 'atomic', short: 'Atom', name: 'Atomic' },
        startsAt: 1793053810000,
        finishesAt: 1793055430000,
        status: 30,
        perf: { key: 'atomic', name: 'Atomic', position: 10 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: {
          name: 'ReChesster',
          flair: 'nature.cherry-blossom',
          patron: true,
          patronColor: 4,
          id: 'rechesster',
        },
      },
      {
        id: '3sPw0Y8a',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly King of the Hill Arena',
        nbPlayers: 16,
        variant: { key: 'kingOfTheHill', short: 'KotH', name: 'King of the Hill' },
        startsAt: 1793053805000,
        finishesAt: 1793055425000,
        status: 30,
        perf: { key: 'kingOfTheHill', name: 'King of the Hill', position: 7 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: {
          name: 'j_coca',
          title: 'FM',
          flair: 'activity.lichess-horsey',
          patron: true,
          patronColor: 10,
          id: 'j_coca',
        },
      },
      {
        id: 'I84wI30J',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 1 },
        rated: true,
        fullName: '≤1700 Bullet Arena',
        nbPlayers: 24,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793053800000,
        finishesAt: 1793055420000,
        status: 30,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'adnanulus', id: 'adnanulus' },
      },
      {
        id: 'slTTZQpR',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 600, increment: 0 },
        rated: true,
        fullName: '≤2000 Rapid Arena',
        nbPlayers: 166,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793052040000,
        finishesAt: 1793055460000,
        status: 30,
        perf: { key: 'rapid', name: 'Rapid', position: 2, icon: '#' },
        hasMaxRating: true,
        maxRating: { rating: 2000 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'rapid' },
        winner: { name: 'nik12345kkk', id: 'nik12345kkk' },
      },
      {
        id: 'uUERk8G2',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: '≤1300 Blitz Arena',
        nbPlayers: 37,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793052035000,
        finishesAt: 1793055455000,
        status: 30,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        hasMaxRating: true,
        maxRating: { rating: 1300 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'blitz' },
        winner: { name: 'kalambija', id: 'kalambija' },
      },
      {
        id: 'ZjMyUakU',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 30, increment: 0 },
        rated: true,
        fullName: 'Hourly HyperBullet Arena',
        nbPlayers: 57,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793052030000,
        finishesAt: 1793053650000,
        status: 30,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'hyperBullet' },
        winner: { name: 'Alptug_1907', flair: 'symbols.trident-emblem', id: 'alptug_1907' },
      },
      {
        id: 'fShaEGOy',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 300, increment: 0 },
        rated: true,
        fullName: 'Hourly Blitz Arena',
        nbPlayers: 291,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793052025000,
        finishesAt: 1793055445000,
        status: 30,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'blitz' },
        winner: { name: 'DJ73', id: 'dj73' },
      },
      {
        id: 'ORZ5TOrx',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: '≤1700 Bullet Arena',
        nbPlayers: 29,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793052020000,
        finishesAt: 1793053640000,
        status: 30,
        perf: { key: 'bullet', name: 'Bullet', position: 0, icon: 'T' },
        hasMaxRating: true,
        maxRating: { rating: 1700 },
        minRatedGames: { nb: 20 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'josafat8', id: 'josafat8' },
      },
      {
        id: '2Oo5EeGj',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 60, increment: 2 },
        rated: true,
        fullName: 'Hourly Horde Arena',
        nbPlayers: 28,
        variant: { key: 'horde', short: 'Horde', name: 'Horde' },
        startsAt: 1793052017500,
        finishesAt: 1793055437500,
        status: 30,
        perf: { key: 'horde', name: 'Horde', position: 11 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
        winner: { name: 'Mossy1', id: 'mossy1' },
      },
      {
        id: 'vBv32deI',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 57,
        clock: { limit: 180, increment: 0 },
        rated: true,
        fullName: 'Hourly SuperBlitz Arena',
        nbPlayers: 608,
        variant: { key: 'standard', short: 'Std', name: 'Standard' },
        startsAt: 1793052015000,
        finishesAt: 1793055435000,
        status: 30,
        perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
        minRatedGames: { nb: 15 },
        schedule: { freq: 'hourly', speed: 'superBlitz' },
        winner: { name: 'KilicNurullah56', flair: 'nature.high-voltage', id: 'kilicnurullah56' },
      },
      {
        id: '6Q4jNOE6',
        createdBy: 'lichess',
        system: 'arena',
        minutes: 27,
        clock: { limit: 60, increment: 0 },
        rated: true,
        fullName: 'Hourly King of the Hill Arena',
        nbPlayers: 19,
        variant: { key: 'kingOfTheHill', short: 'KotH', name: 'King of the Hill' },
        startsAt: 1793052012500,
        finishesAt: 1793053632500,
        status: 30,
        perf: { key: 'kingOfTheHill', name: 'King of the Hill', position: 7 },
        schedule: { freq: 'hourly', speed: 'bullet' },
        winner: { name: 'JonkNed', id: 'jonkned' },
      },
    ],
  },
}
export const ArenasCreateArenaJsonExample = {
  value: {
    nbPlayers: 0,
    duels: [],
    secondsToStart: 300,
    standing: { page: 1, players: [] },
    id: '6Fu3I7Fe',
    createdBy: 'bobby',
    startsAt: '2026-10-26T23:45:20.728078Z',
    system: 'arena',
    fullName: 'Rudenko Arena',
    minutes: 60,
    perf: { key: 'blitz', name: 'Blitz', icon: ')' },
    clock: { limit: 300, increment: 0 },
    variant: 'standard',
    rated: true,
    berserkable: true,
    verdicts: {
      list: [{ condition: 'Bot players are not allowed', verdict: 'ok' }],
      accepted: true,
    },
    quote: {
      text: "In Fischer's hands, a slight theoretical advantage is as good a being a queen ahead.",
      author: 'Isaac Kashdan',
    },
    greatPlayer: { name: 'Rudenko', url: 'https://wikipedia.org/wiki/Lyudmila_Rudenko' },
    myUsername: 'Bobby',
  },
}
export const ArenasGetArenaByIdJsonExample = {
  value: {
    nbPlayers: 364,
    duels: [],
    isFinished: true,
    podium: [
      {
        name: 'RebeccaHarris',
        title: 'GM',
        patron: true,
        patronColor: 10,
        rank: 1,
        rating: 3257,
        score: 148,
        nb: { game: 69, berserk: 25, win: 46 },
        performance: 3308,
      },
      {
        name: 'Ediz_Gurel',
        title: 'GM',
        flair: 'smileys.alien',
        rank: 2,
        rating: 3230,
        score: 146,
        nb: { game: 64, berserk: 12, win: 44 },
        performance: 3269,
      },
      {
        name: 'msb2',
        title: 'GM',
        flair: 'food-drink.pear',
        patron: true,
        patronColor: 10,
        rank: 3,
        rating: 3218,
        score: 131,
        nb: { game: 74, berserk: 9, win: 44 },
        performance: 3215,
      },
    ],
    pairingsClosed: true,
    stats: {
      games: 5023,
      moves: 418545,
      whiteWins: 2476,
      blackWins: 2236,
      draws: 311,
      berserks: 729,
      averageRating: 2616,
    },
    standing: {
      page: 1,
      players: [
        {
          name: 'RebeccaHarris',
          title: 'GM',
          patron: true,
          patronColor: 10,
          rank: 1,
          rating: 3257,
          score: 148,
          sheet: {
            scores: '030432005442204423030220045423044442201300204220300021033044444423033',
          },
        },
        {
          name: 'Ediz_Gurel',
          title: 'GM',
          flair: 'smileys.alien',
          rank: 2,
          rating: 3230,
          score: 146,
          sheet: {
            scores: '4454220224230200000044544432020002242204444220020320204445444422',
            fire: true,
          },
        },
        {
          name: 'msb2',
          title: 'GM',
          flair: 'food-drink.pear',
          patron: true,
          patronColor: 10,
          rank: 3,
          rating: 3218,
          score: 131,
          sheet: {
            scores: '04221204220204220022244220200222423000022020044422044422124422010023303020',
          },
        },
        {
          name: 'nihalsarin2004',
          title: 'GM',
          patron: true,
          patronColor: 10,
          rank: 4,
          rating: 3236,
          score: 124,
          sheet: { scores: '30302220030302044220220442204220210022244220202204444422223053200' },
          realName: 'Nihal Sarin',
        },
        {
          name: 'Arka50',
          title: 'GM',
          rank: 5,
          rating: 3215,
          score: 122,
          sheet: { scores: '303303002000200220444423002020210422110444444442200202002204444220' },
        },
        {
          name: 'chessbrahs',
          title: 'GM',
          rank: 6,
          rating: 3115,
          score: 122,
          sheet: {
            scores: '220002002020442304542200020000204444422020445220200204220230545220',
            fire: true,
          },
          realName: 'Eric Hansen',
        },
        {
          name: 'neslraCsungaM77',
          title: 'GM',
          rank: 7,
          rating: 3122,
          score: 121,
          sheet: {
            scores: '130030000042202422012442202044220204422020022221042213000201022020202044432',
          },
        },
        {
          name: 'ARM-777777',
          title: 'GM',
          rank: 8,
          rating: 3154,
          score: 119,
          sheet: {
            scores: '044423030042301021044220220020000000100010200004220444422244444230220320',
          },
          realName: 'Haik Martirosyan',
        },
        {
          name: 'Night-King96',
          title: 'GM',
          patron: true,
          patronColor: 10,
          rank: 9,
          rating: 3131,
          score: 119,
          sheet: {
            scores: '0000300230302302044220030422044444220200000300003304230533023000305433',
          },
          realName: 'Oleksandr Bortnyk',
        },
        {
          name: 'tacticthunder',
          title: 'GM',
          rank: 10,
          rating: 3051,
          score: 115,
          sheet: { scores: '20442202044444422100201200020200220044220044220222422022020220422010' },
          realName: 'GM Dimitris Alexakis',
        },
      ],
    },
    id: 'may24lta',
    createdBy: 'cormacobear',
    startsAt: '2024-05-25T18:00:00Z',
    system: 'arena',
    fullName: 'Titled Arena May 2024',
    minutes: 120,
    perf: { key: 'bullet', name: 'Bullet', icon: 'T' },
    clock: { limit: 60, increment: 0 },
    variant: 'standard',
    rated: true,
    spotlight: { headline: 'Titled only, $1,000 prize pool' },
    berserkable: true,
    verdicts: { list: [{ condition: 'Only titled players', verdict: 'ok' }], accepted: true },
    schedule: { freq: 'unique', speed: 'bullet' },
    description:
      'Prizes: $500/$250/$125/$75/$50\r\n\r\n[Warm-up event](https://lichess.org/tournament/may24wua)',
    onlyTitled: true,
  },
}
export const ArenasUpdateArenaJsonExample = {
  value: {
    nbPlayers: 0,
    duels: [],
    secondsToStart: 300,
    standing: { page: 1, players: [] },
    id: '6Fu3I7Fe',
    createdBy: 'bobby',
    startsAt: '2026-10-26T23:45:20.728Z',
    system: 'arena',
    fullName: 'Updated Arena Arena',
    minutes: 60,
    perf: { key: 'blitz', name: 'Blitz', icon: ')' },
    clock: { limit: 300, increment: 0 },
    variant: 'standard',
    rated: true,
    berserkable: true,
    verdicts: {
      list: [{ condition: 'Bot players are not allowed', verdict: 'ok' }],
      accepted: true,
    },
    quote: {
      text: 'The kings are an apt metaphor for human beings: utterly constrained by the rules of the game, defenseless against bombardment from all sides, able only to temporarily dodge disaster by moving one step in any direction.',
      author: 'Jennifer duBois',
    },
    myUsername: 'Bobby',
  },
}
export const ArenasJoinArenaJsonExample = { value: { ok: true } }
export const ArenasWithdrawFromArenaJsonExample = { value: { ok: true } }
export const ArenasTerminateArenaJsonExample = { value: { ok: true } }
export const ArenasExportGamesOfArenaPgnExample = {
  value:
    '[Event "Blitz Titled Arena May \'25"]\n[Site "https://lichess.org/game/9qJGj3E6"]\n[Date "2025.05.10"]\n[Round "-"]\n[White "GeNer4tion_KiLL"]\n[Black "Moro182"]\n[Result "0-1"]\n[GameId "9qJGj3E6"]\n[UTCDate "2025.05.10"]\n[UTCTime "21:57:54"]\n[WhiteElo "2703"]\n[BlackElo "2672"]\n[WhiteRatingDiff "-6"]\n[BlackRatingDiff "+6"]\n[WhiteTitle "FM"]\n[BlackTitle "GM"]\n[WhiteFideId "24248185"]\n[WhiteBerserk "true"]\n[BlackBerserk "true"]\n[Variant "Standard"]\n[TimeControl "180+0"]\n[Termination "Normal"]\n\n1. e4 d5 2. exd5 Bg4 3. Nc3 Bxd1 0-1\n',
}
export const ArenasExportGamesOfArenaJsonExample = {
  value: {
    id: '9qJGj3E6',
    rated: true,
    variant: 'standard',
    speed: 'blitz',
    perf: 'blitz',
    createdAt: 1746914274364,
    lastMoveAt: 1746914279745,
    status: 'resign',
    source: 'arena',
    players: {
      white: {
        user: {
          name: 'GeNer4tion_KiLL',
          title: 'FM',
          flair: 'people.ok-hand',
          id: 'gener4tion_kill',
        },
        rating: 2703,
        ratingDiff: -6,
        berserk: true,
      },
      black: {
        user: { name: 'Moro182', title: 'GM', id: 'moro182' },
        rating: 2672,
        ratingDiff: 6,
        berserk: true,
      },
    },
    winner: 'black',
    opening: { eco: 'B01', name: 'Scandinavian Defense', ply: 2 },
    moves: 'e4 d5 exd5 Bg4 Nc3 Bxd1',
    arenaTour: { id: 'may25bta', name: "Blitz Titled Arena May '25" },
    clock: { initial: 180, increment: 0, totalTime: 180 },
    division: {},
  },
}
export const ArenasGetResultsOfArenaJsonExample = {
  value: {
    rank: 1,
    score: 124,
    rating: 2830,
    username: 'penguingim1',
    title: 'GM',
    flair: 'nature.penguin',
    patronColor: 10,
    performance: 2873,
    sheet: { scores: '2554230000452203303030523003024330543303000305533055330' },
  },
}
export const ArenasGetTeamStandingOfTeamBattleJsonExample = {
  value: {
    id: 'qVDS48xp',
    teams: [
      {
        rank: 1,
        id: 'kingscrusher-youtube-and-twitch-fans',
        score: 1020,
        players: [
          { user: { name: 'DrMelekess', title: 'IM', id: 'drmelekess' }, score: 127 },
          {
            user: {
              name: 'yoseph2013',
              title: 'IM',
              flair: 'objects.alarm-clock',
              id: 'yoseph2013',
            },
            score: 126,
          },
          {
            user: {
              name: 'innocentguy',
              title: 'CM',
              flair: 'symbols.exclamation-question-mark',
              id: 'innocentguy',
            },
            score: 88,
          },
          { user: { name: 'hectorluis2019', title: 'FM', id: 'hectorluis2019' }, score: 57 },
          {
            user: {
              name: 'Kingscrusher-YouTube',
              title: 'CM',
              flair: 'objects.crown',
              patron: true,
              patronColor: 10,
              id: 'kingscrusher-youtube',
            },
            score: 50,
          },
          { user: { name: 'Illyrian12', id: 'illyrian12' }, score: 48 },
          { user: { name: 'raketak', flair: 'travel-places.rocket', id: 'raketak' }, score: 48 },
          { user: { name: 'monkins', id: 'monkins' }, score: 46 },
          {
            user: {
              name: 'PrincesseRasta',
              flair: 'people.princess-medium-skin-tone',
              id: 'princesserasta',
            },
            score: 46,
          },
          { user: { name: 'cleanR', flair: 'objects.shower', id: 'cleanr' }, score: 41 },
          { user: { name: 'Konek_Gorbunok', title: 'FM', id: 'konek_gorbunok' }, score: 39 },
          { user: { name: 'bsa-waldemar', flair: 'nature.horse', id: 'bsa-waldemar' }, score: 39 },
          { user: { name: 'alex_schmidt', id: 'alex_schmidt' }, score: 37 },
          { user: { name: 'Kasmaran', flair: 'nature.tulip', id: 'kasmaran' }, score: 36 },
          {
            user: { name: 'gaborszogi', patron: true, patronColor: 3, id: 'gaborszogi' },
            score: 36,
          },
          { user: { name: 'BuenosS', flair: 'activity.sparkles', id: 'buenoss' }, score: 35 },
          {
            user: {
              name: 'GambitGuru003',
              flair: 'people.man-mage-medium-skin-tone',
              id: 'gambitguru003',
            },
            score: 31,
          },
          { user: { name: 'elartur', id: 'elartur' }, score: 31 },
          { user: { name: 'Kartal7', id: 'kartal7' }, score: 30 },
          { user: { name: 'Oleksandr7chess', id: 'oleksandr7chess' }, score: 29 },
        ],
      },
      {
        rank: 2,
        id: 'prizant_academy',
        score: 882,
        players: [
          { user: { name: 'InFighter', title: 'GM', id: 'infighter' }, score: 125 },
          {
            user: { name: 'Tyumenskiy_KMC', flair: 'food-drink.burrito', id: 'tyumenskiy_kmc' },
            score: 58,
          },
          { user: { name: 'Endless_May', id: 'endless_may' }, score: 57 },
          { user: { name: 'Ma_Ya_2025', flair: 'smileys.ghost', id: 'ma_ya_2025' }, score: 56 },
          { user: { name: 'catalonskiy', id: 'catalonskiy' }, score: 55 },
          { user: { name: 'eleven1_1', id: 'eleven1_1' }, score: 44 },
          {
            user: {
              name: 'SOLO_PLAYER000',
              flair: 'people.backhand-index-pointing-down-dark-skin-tone',
              id: 'solo_player000',
            },
            score: 42,
          },
          { user: { name: 'ChessKing201423', id: 'chessking201423' }, score: 42 },
          { user: { name: 'ILYAVES-2012', id: 'ilyaves-2012' }, score: 42 },
          { user: { name: 'Danil432', id: 'danil432' }, score: 39 },
          { user: { name: 'wasad_09', flair: 'symbols.move-mistake', id: 'wasad_09' }, score: 39 },
          {
            user: { name: 'Kogalymskiy_KMC', flair: 'smileys.ogre', id: 'kogalymskiy_kmc' },
            score: 37,
          },
          { user: { name: 'Zurab3200', id: 'zurab3200' }, score: 37 },
          { user: { name: 'nneptune', flair: 'smileys.alien', id: 'nneptune' }, score: 34 },
          {
            user: { name: 'GReenTEA11', flair: 'smileys.clown-face', id: 'greentea11' },
            score: 32,
          },
          { user: { name: 'KengurOFF_Yarik', id: 'kenguroff_yarik' }, score: 31 },
          { user: { name: 'saint_revenge', flair: 'nature.bat', id: 'saint_revenge' }, score: 31 },
          {
            user: { name: 'Krokodil_genadiy', flair: 'nature.crocodile', id: 'krokodil_genadiy' },
            score: 29,
          },
          { user: { name: 'Crazy_Carlsen007', id: 'crazy_carlsen007' }, score: 27 },
          {
            user: {
              name: 'KononovSemyon2010',
              flair: 'travel-places.racing-car',
              id: 'kononovsemyon2010',
            },
            score: 25,
          },
        ],
      },
      {
        rank: 3,
        id: 'the-house-discord-server',
        score: 843,
        players: [
          { user: { name: 'OnePysy', id: 'onepysy' }, score: 77 },
          {
            user: { name: 'TheFinnisher', patron: true, patronColor: 10, id: 'thefinnisher' },
            score: 72,
          },
          { user: { name: 'ChesswarriorTampere', id: 'chesswarriortampere' }, score: 54 },
          { user: { name: 'SANTANA_LUIS', id: 'santana_luis' }, score: 53 },
          {
            user: {
              name: 'L1-Master',
              flair: 'objects.telephone',
              patron: true,
              patronColor: 5,
              id: 'l1-master',
            },
            score: 51,
          },
          { user: { name: 'newgrip', id: 'newgrip' }, score: 45 },
          { user: { name: 'Blitz_40', id: 'blitz_40' }, score: 45 },
          { user: { name: 'malyy', title: 'IM', id: 'malyy' }, score: 40 },
          { user: { name: 'cbvu', id: 'cbvu' }, score: 39 },
          {
            user: { name: 'IvanSergeevich2012', flair: 'nature.fire', id: 'ivansergeevich2012' },
            score: 37,
          },
          { user: { name: 'Fischer_fann', id: 'fischer_fann' }, score: 37 },
          { user: { name: 'Chill_Twink', id: 'chill_twink' }, score: 35 },
          { user: { name: 'cuvilla10', id: 'cuvilla10' }, score: 34 },
          { user: { name: 'AmtheCoyote', id: 'amthecoyote' }, score: 34 },
          { user: { name: 'stillmodern', id: 'stillmodern' }, score: 33 },
          { user: { name: 'Giascacchiii', id: 'giascacchiii' }, score: 33 },
          {
            user: {
              name: 'sugarsweet20',
              flair: 'people.person-swimming-dark-skin-tone',
              id: 'sugarsweet20',
            },
            score: 32,
          },
          {
            user: {
              name: 'Chess_player_12134',
              flair: 'food-drink.popcorn',
              id: 'chess_player_12134',
            },
            score: 31,
          },
          { user: { name: 'Maksat-LBP', id: 'maksat-lbp' }, score: 31 },
          {
            user: { name: 'Chess_god22', flair: 'smileys.money-mouth-face', id: 'chess_god22' },
            score: 30,
          },
        ],
      },
      {
        rank: 4,
        id: 'xaj9uK9X',
        score: 737,
        players: [
          { user: { name: 'Serg_01', flair: 'objects.graduation-cap', id: 'serg_01' }, score: 88 },
          { user: { name: 'Shefer_Aleksandr', id: 'shefer_aleksandr' }, score: 63 },
          {
            user: {
              name: 'VladimirKruglikov',
              flair: 'symbols.trade-mark',
              id: 'vladimirkruglikov',
            },
            score: 58,
          },
          { user: { name: 'Experimentator1', id: 'experimentator1' }, score: 56 },
          { user: { name: 'edgemen', title: 'CM', id: 'edgemen' }, score: 52 },
          {
            user: {
              name: 'Black_Winter_Day',
              title: 'IM',
              flair: 'symbols.black-circle',
              id: 'black_winter_day',
            },
            score: 50,
          },
          { user: { name: 'maurete8', id: 'maurete8' }, score: 45 },
          { user: { name: 'Mychessme', id: 'mychessme' }, score: 42 },
          { user: { name: 'porosjator', id: 'porosjator' }, score: 40 },
          { user: { name: 'ruma-x', id: 'ruma-x' }, score: 38 },
          { user: { name: 'neon777879', id: 'neon777879' }, score: 30 },
          { user: { name: 'darkjade', id: 'darkjade' }, score: 24 },
          { user: { name: 'berkut94', flair: 'nature.wing', id: 'berkut94' }, score: 24 },
          { user: { name: 'Dimeloquetepaso', id: 'dimeloquetepaso' }, score: 22 },
          { user: { name: 'salsaweek75', flair: 'nature.octopus', id: 'salsaweek75' }, score: 19 },
          { user: { name: 'Netblaty', id: 'netblaty' }, score: 19 },
          { user: { name: 'buld3r', flair: 'symbols.trade-mark', id: 'buld3r' }, score: 19 },
          { user: { name: 'PardayevSheralichem1', id: 'pardayevsheralichem1' }, score: 16 },
          { user: { name: 'hesham_elmasry3', id: 'hesham_elmasry3' }, score: 16 },
          { user: { name: 'Alex14102014', id: 'alex14102014' }, score: 16 },
        ],
      },
      {
        rank: 5,
        id: 'cu4tG2sO',
        score: 737,
        players: [
          {
            user: {
              name: 'Spartan_Lion',
              title: 'FM',
              flair: 'activity.lichess-blitz',
              id: 'spartan_lion',
            },
            score: 66,
          },
          { user: { name: 'Frolov_75', id: 'frolov_75' }, score: 47 },
          {
            user: {
              name: 'Mariia29',
              title: 'WFM',
              flair: 'nature.cherry-blossom',
              id: 'mariia29',
            },
            score: 45,
          },
          { user: { name: 'Lymrith', title: 'CM', id: 'lymrith' }, score: 44 },
          { user: { name: 'greshnik333_ASF', id: 'greshnik333_asf' }, score: 40 },
          { user: { name: 'Cubaca', id: 'cubaca' }, score: 40 },
          { user: { name: 'Murmansk_resident', id: 'murmansk_resident' }, score: 37 },
          { user: { name: 'Kedr-94', id: 'kedr-94' }, score: 36 },
          { user: { name: 'sasha_solovev_777', title: 'CM', id: 'sasha_solovev_777' }, score: 36 },
          { user: { name: 'vasiliyperedruk', id: 'vasiliyperedruk' }, score: 36 },
          {
            user: { name: 'artist_51', flair: 'travel-places.anchor', id: 'artist_51' },
            score: 36,
          },
          { user: { name: 'Road_to_back', id: 'road_to_back' }, score: 35 },
          { user: { name: 'skritsky', id: 'skritsky' }, score: 34 },
          { user: { name: 'APavel73', flair: 'nature.crab', id: 'apavel73' }, score: 33 },
          { user: { name: 'Zarra22', id: 'zarra22' }, score: 30 },
          { user: { name: 'Jared_Nomak', id: 'jared_nomak' }, score: 30 },
          { user: { name: 'Spartan_Tiger', id: 'spartan_tiger' }, score: 30 },
          {
            user: { name: 'Gennadij1983', flair: 'nature.high-voltage', id: 'gennadij1983' },
            score: 29,
          },
          { user: { name: 'svpopov', flair: 'smileys.ghost', id: 'svpopov' }, score: 27 },
          { user: { name: 'V-62', id: 'v-62' }, score: 26 },
        ],
      },
      {
        rank: 6,
        id: 'chessfns',
        score: 729,
        players: [
          { user: { name: 'TysonT', id: 'tysont' }, score: 47 },
          { user: { name: 'Sadykov_aidar', id: 'sadykov_aidar' }, score: 47 },
          { user: { name: 'forge82', flair: 'nature.zebra', id: 'forge82' }, score: 47 },
          { user: { name: 'knight_fromg1', id: 'knight_fromg1' }, score: 45 },
          { user: { name: 'TolTolEm', title: 'FM', id: 'toltolem' }, score: 44 },
          { user: { name: 'mikepereverzev', id: 'mikepereverzev' }, score: 44 },
          { user: { name: 'GrigoriyMIFNS2', id: 'grigoriymifns2' }, score: 38 },
          { user: { name: 'nanptv', id: 'nanptv' }, score: 37 },
          {
            user: { name: 'Rodion_Raskolnikoff', flair: 'objects.pick', id: 'rodion_raskolnikoff' },
            score: 35,
          },
          { user: { name: 'Vatutin-Andrey', id: 'vatutin-andrey' }, score: 35 },
          { user: { name: 'AAA_1983', id: 'aaa_1983' }, score: 34 },
          { user: { name: 'Edchess_48', id: 'edchess_48' }, score: 32 },
          { user: { name: 'skomorohov_greg', id: 'skomorohov_greg' }, score: 32 },
          { user: { name: 'Dmitry_Vtulkin', id: 'dmitry_vtulkin' }, score: 32 },
          { user: { name: 'theNextOne10', id: 'thenextone10' }, score: 32 },
          {
            user: { name: 'antonsgau', flair: 'people.anatomical-heart', id: 'antonsgau' },
            score: 31,
          },
          {
            user: {
              name: 'SergeyBetz_1989',
              flair: 'symbols.trident-emblem',
              id: 'sergeybetz_1989',
            },
            score: 31,
          },
          { user: { name: 'Maxi100', id: 'maxi100' }, score: 30 },
          { user: { name: 'ASG1972', id: 'asg1972' }, score: 29 },
          { user: { name: 'DMVP1963', id: 'dmvp1963' }, score: 27 },
        ],
      },
      {
        rank: 7,
        id: 'zhigalko_sergei-fan-club',
        score: 727,
        players: [
          { user: { name: 'Son_KFC', id: 'son_kfc' }, score: 62 },
          {
            user: {
              name: 'Haitbayev_Hayrulla',
              flair: 'symbols.trade-mark',
              id: 'haitbayev_hayrulla',
            },
            score: 55,
          },
          { user: { name: 'walid1337', id: 'walid1337' }, score: 52 },
          {
            user: {
              name: 'FortoviiHalyavshik52',
              flair: 'nature.ringed-planet',
              id: 'fortoviihalyavshik52',
            },
            score: 51,
          },
          { user: { name: 'VazgenKarakhanyan', id: 'vazgenkarakhanyan' }, score: 43 },
          { user: { name: 'x_MertDemirel_x', id: 'x_mertdemirel_x' }, score: 42 },
          { user: { name: 'kingstar70', id: 'kingstar70' }, score: 39 },
          { user: { name: 'Ryskal', id: 'ryskal' }, score: 34 },
          { user: { name: 'Talchessmaster27', id: 'talchessmaster27' }, score: 33 },
          { user: { name: 'tomi74', id: 'tomi74' }, score: 32 },
          {
            user: {
              name: 'emandr',
              flair: 'smileys.cold-face',
              patron: true,
              patronColor: 3,
              id: 'emandr',
            },
            score: 31,
          },
          {
            user: { name: 'Vovan-number_1', flair: 'symbols.heart-on-fire', id: 'vovan-number_1' },
            score: 29,
          },
          {
            user: {
              name: 'MANDARINA_1963',
              flair: 'activity.lichess-berserk',
              id: 'mandarina_1963',
            },
            score: 29,
          },
          { user: { name: 'Dudukas', id: 'dudukas' }, score: 29 },
          { user: { name: 'rikmath_OPG', id: 'rikmath_opg' }, score: 29 },
          { user: { name: 'Lesnick86', id: 'lesnick86' }, score: 29 },
          { user: { name: 'Ess_danny', id: 'ess_danny' }, score: 27 },
          { user: { name: 'sudhir880', id: 'sudhir880' }, score: 27 },
          {
            user: { name: 'VadymDybrova1', flair: 'activity.ping-pong', id: 'vadymdybrova1' },
            score: 27,
          },
          { user: { name: 'kaczuszka12345', id: 'kaczuszka12345' }, score: 27 },
        ],
      },
      {
        rank: 8,
        id: 'ypuTgyS4',
        score: 694,
        players: [
          { user: { name: 'vvtb', id: 'vvtb' }, score: 61 },
          { user: { name: 'Olonorik', id: 'olonorik' }, score: 48 },
          { user: { name: 'iGor-mikryukov', id: 'igor-mikryukov' }, score: 45 },
          {
            user: {
              name: 'vladimirenderov',
              flair: 'people.anatomical-heart',
              id: 'vladimirenderov',
            },
            score: 43,
          },
          { user: { name: 'Voldemator', title: 'FM', id: 'voldemator' }, score: 42 },
          {
            user: {
              name: 'Baryshnikov1974',
              flair: 'people.handshake-light-skin-tone',
              id: 'baryshnikov1974',
            },
            score: 40,
          },
          { user: { name: 'vazhenin33', flair: 'nature.sun', id: 'vazhenin33' }, score: 37 },
          { user: { name: 'Katok_64', id: 'katok_64' }, score: 34 },
          { user: { name: 'RacingCat64', id: 'racingcat64' }, score: 33 },
          { user: { name: 'Kamrad_67', id: 'kamrad_67' }, score: 33 },
          { user: { name: 'Yadolov', id: 'yadolov' }, score: 33 },
          { user: { name: 'Satuev_Emin95', id: 'satuev_emin95' }, score: 32 },
          { user: { name: 'alextur77', id: 'alextur77' }, score: 31 },
          {
            user: { name: 'KINGSIZE-1', flair: 'people.anatomical-heart', id: 'kingsize-1' },
            score: 30,
          },
          { user: { name: 'ks3sa1', flair: 'food-drink.pear', id: 'ks3sa1' }, score: 29 },
          { user: { name: 'Kriss92', flair: 'people.anatomical-heart', id: 'kriss92' }, score: 26 },
          { user: { name: 'AleksandraYurevnaDUT', id: 'aleksandrayurevnadut' }, score: 26 },
          { user: { name: 'GnevChess29', id: 'gnevchess29' }, score: 25 },
          { user: { name: 'Sergej73', id: 'sergej73' }, score: 24 },
          {
            user: { name: 'Valentina-Marta', flair: 'nature.rose', id: 'valentina-marta' },
            score: 22,
          },
        ],
      },
      {
        rank: 9,
        id: 'wag-sli-17',
        score: 662,
        players: [
          { user: { name: 'Annabelle_JDS', id: 'annabelle_jds' }, score: 70 },
          {
            user: { name: 'Subang_KCI', flair: 'objects.crossed-swords', id: 'subang_kci' },
            score: 50,
          },
          { user: { name: 'Pedang_pusaka', id: 'pedang_pusaka' }, score: 49 },
          { user: { name: 'JEeTLii_SLI', id: 'jeetlii_sli' }, score: 44 },
          { user: { name: 'Nurdin_Sasambo', id: 'nurdin_sasambo' }, score: 44 },
          {
            user: {
              name: 'silalahifranciscus',
              flair: 'objects.crossed-swords',
              id: 'silalahifranciscus',
            },
            score: 42,
          },
          { user: { name: 'Kijang_Bogard', id: 'kijang_bogard' }, score: 38 },
          { user: { name: 'Pemburu-BPJS_KCI', id: 'pemburu-bpjs_kci' }, score: 37 },
          { user: { name: 'MA_CEN_INA', id: 'ma_cen_ina' }, score: 37 },
          { user: { name: 'Manik_TCC', id: 'manik_tcc' }, score: 35 },
          {
            user: {
              name: 'Ade21h',
              flair: 'activity.1st-place-medal',
              patron: true,
              patronColor: 3,
              id: 'ade21h',
            },
            score: 34,
          },
          {
            user: { name: 'HermanAdistya', flair: 'nature.eagle', id: 'hermanadistya' },
            score: 30,
          },
          { user: { name: 'KHILAFAH_SLI', id: 'khilafah_sli' }, score: 27 },
          { user: { name: 'Edipurnomo01', id: 'edipurnomo01' }, score: 24 },
          {
            user: { name: 'Senopati_Winaya', flair: 'objects.crown', id: 'senopati_winaya' },
            score: 24,
          },
          { user: { name: 'daraw', id: 'daraw' }, score: 21 },
          {
            user: {
              name: 'MONSTER_SLI',
              flair: 'smileys.angry-face-with-horns',
              id: 'monster_sli',
            },
            score: 17,
          },
          { user: { name: 'Bari_Kasparov', id: 'bari_kasparov' }, score: 16 },
          {
            user: {
              name: 'Advokat_Dodi',
              flair: 'people.man-judge-light-skin-tone',
              id: 'advokat_dodi',
            },
            score: 13,
          },
          { user: { name: 'DENHARI', flair: 'nature.bat', id: 'denhari' }, score: 10 },
        ],
      },
      {
        rank: 10,
        id: 'sadistic-minions',
        score: 625,
        players: [
          { user: { name: 'RedJadeStaff_2010', id: 'redjadestaff_2010' }, score: 69 },
          { user: { name: 'Kid_power', id: 'kid_power' }, score: 54 },
          { user: { name: 'akk_242010', flair: 'nature.bear', id: 'akk_242010' }, score: 50 },
          {
            user: {
              name: 'sadisticTushi',
              flair: 'food-drink.french-fries',
              patron: true,
              patronColor: 10,
              id: 'sadistictushi',
            },
            score: 47,
          },
          { user: { name: 'player50934', flair: 'smileys.alien', id: 'player50934' }, score: 43 },
          {
            user: {
              name: 'HaraldEtuna',
              title: 'FM',
              patron: true,
              patronColor: 10,
              id: 'haraldetuna',
            },
            score: 39,
          },
          { user: { name: 'Q_960', id: 'q_960' }, score: 37 },
          {
            user: {
              name: 'AarushBhat512',
              flair: 'people.baby-angel-light-skin-tone',
              id: 'aarushbhat512',
            },
            score: 33,
          },
          {
            user: {
              name: 'hosannasendie2010',
              flair: 'smileys.weary-cat',
              id: 'hosannasendie2010',
            },
            score: 32,
          },
          {
            user: { name: 'KongChess2011P', flair: 'symbols.gnu-logo', id: 'kongchess2011p' },
            score: 27,
          },
          {
            user: {
              name: 'magnuschess1982',
              flair: 'smileys.alien-monster',
              id: 'magnuschess1982',
            },
            score: 22,
          },
          { user: { name: 'chesshans1', id: 'chesshans1' }, score: 22 },
          { user: { name: 'Aryan_Krish', flair: 'people.man-mage', id: 'aryan_krish' }, score: 20 },
          { user: { name: 'afoodb', flair: 'smileys.clown-face', id: 'afoodb' }, score: 20 },
          { user: { name: 'Gee_2006', flair: 'nature.dove', id: 'gee_2006' }, score: 20 },
          {
            user: {
              name: 'Black_panther357',
              flair: 'smileys.smiling-face-with-horns',
              id: 'black_panther357',
            },
            score: 18,
          },
          {
            user: { name: 'Janis_Grigulis', flair: 'nature.dragon', id: 'janis_grigulis' },
            score: 18,
          },
          {
            user: { name: 'unbeatablegod', flair: 'nature.horse-face', id: 'unbeatablegod' },
            score: 18,
          },
          { user: { name: 'PiyushP_K', id: 'piyushp_k' }, score: 18 },
          {
            user: { name: 'shippyboat', flair: 'nature.last-quarter-moon-face', id: 'shippyboat' },
            score: 18,
          },
        ],
      },
      {
        rank: 11,
        id: 'crestbook-chess-club',
        score: 553,
        players: [
          { user: { name: 'DebyutElshada', id: 'debyutelshada' }, score: 40 },
          { user: { name: 'SBERO555', flair: 'activity.soccer-ball', id: 'sbero555' }, score: 39 },
          { user: { name: 'Sea_Spb2', id: 'sea_spb2' }, score: 36 },
          {
            user: {
              name: 'Wizzard76',
              flair: 'smileys.smiling-face-with-sunglasses',
              id: 'wizzard76',
            },
            score: 35,
          },
          { user: { name: 'PUTNIK_A', id: 'putnik_a' }, score: 34 },
          { user: { name: 'samvel1970', id: 'samvel1970' }, score: 30 },
          { user: { name: 'BRAIN_KILLER_77', id: 'brain_killer_77' }, score: 29 },
          { user: { name: 'SerenkiySochi2022', id: 'serenkiysochi2022' }, score: 28 },
          { user: { name: 'shadow_wth', id: 'shadow_wth' }, score: 28 },
          { user: { name: 'damir1984', id: 'damir1984' }, score: 28 },
          {
            user: { name: 'hash-shrink', flair: 'symbols.gnu-logo', id: 'hash-shrink' },
            score: 28,
          },
          { user: { name: 'Fast_chess_player', id: 'fast_chess_player' }, score: 25 },
          { user: { name: 'HartMan54', id: 'hartman54' }, score: 24 },
          { user: { name: 'Gravitsapa_1', id: 'gravitsapa_1' }, score: 24 },
          { user: { name: 'terzic64', id: 'terzic64' }, score: 23 },
          {
            user: { name: 'magnus202025', flair: 'smileys.confused-face', id: 'magnus202025' },
            score: 23,
          },
          { user: { name: 'Bobluh', id: 'bobluh' }, score: 21 },
          {
            user: { name: 'Time-to-Win20', flair: 'objects.test-tube', id: 'time-to-win20' },
            score: 21,
          },
          { user: { name: 'Seba2202', id: 'seba2202' }, score: 20 },
          { user: { name: 'nix70', id: 'nix70' }, score: 17 },
        ],
      },
      {
        rank: 12,
        id: 'ollachess',
        score: 505,
        players: [
          { user: { name: 'kapinovo', id: 'kapinovo' }, score: 70 },
          { user: { name: 'yuriy76', flair: 'nature.scorpion', id: 'yuriy76' }, score: 51 },
          {
            user: { name: 'dark_angel_rinat', flair: 'objects.headphone', id: 'dark_angel_rinat' },
            score: 36,
          },
          { user: { name: 'av1203', id: 'av1203' }, score: 31 },
          { user: { name: 'Rumoleg', id: 'rumoleg' }, score: 30 },
          { user: { name: 'DIZTRACT', flair: 'smileys.cold-face', id: 'diztract' }, score: 30 },
          { user: { name: 'valeraua', id: 'valeraua' }, score: 29 },
          { user: { name: 'tushinskiy', id: 'tushinskiy' }, score: 28 },
          {
            user: {
              name: 'Olga31',
              flair: 'activity.chess-pawn',
              patron: true,
              patronColor: 10,
              id: 'olga31',
            },
            score: 28,
          },
          { user: { name: 'FermerMaks', id: 'fermermaks' }, score: 27 },
          { user: { name: 'Fighter1978', id: 'fighter1978' }, score: 26 },
          { user: { name: 'Okmal1975', id: 'okmal1975' }, score: 26 },
          { user: { name: 'sivkaburka', flair: 'nature.fox', id: 'sivkaburka' }, score: 24 },
          { user: { name: 'JohnCoffi', id: 'johncoffi' }, score: 23 },
          { user: { name: 'den7778', flair: 'people.footprints', id: 'den7778' }, score: 16 },
          {
            user: { name: 'Artem_123_n', flair: 'nature.crocodile', id: 'artem_123_n' },
            score: 12,
          },
          { user: { name: 'Denisrussos75', id: 'denisrussos75' }, score: 12 },
          { user: { name: 'Zico1982', id: 'zico1982' }, score: 4 },
          { user: { name: 'Lexeika', flair: 'nature.horse-face', id: 'lexeika' }, score: 2 },
          { user: { name: 'SSaveliev', id: 'ssaveliev' }, score: 0 },
        ],
      },
      {
        rank: 13,
        id: 'france-deutschland-group',
        score: 475,
        players: [
          {
            user: {
              name: 'DJ_Haubi',
              title: 'GM',
              flair: 'nature.crocodile',
              patron: true,
              patronColor: 6,
              id: 'dj_haubi',
            },
            score: 55,
          },
          { user: { name: 'A-HF', flair: 'symbols.double-curly-loop', id: 'a-hf' }, score: 46 },
          { user: { name: 'Steff_LE', id: 'steff_le' }, score: 43 },
          {
            user: { name: 'Masterchessgod1', flair: 'smileys.alien', id: 'masterchessgod1' },
            score: 42,
          },
          {
            user: {
              name: 'knix05',
              flair: 'symbols.copyright',
              patron: true,
              patronColor: 10,
              id: 'knix05',
            },
            score: 42,
          },
          { user: { name: 'JC52', id: 'jc52' }, score: 40 },
          { user: { name: 'ulrichwerner', id: 'ulrichwerner' }, score: 37 },
          { user: { name: 'yschla', id: 'yschla' }, score: 33 },
          { user: { name: 'escoubille', id: 'escoubille' }, score: 25 },
          { user: { name: 'dietmar_bratsche', id: 'dietmar_bratsche' }, score: 20 },
          {
            user: {
              name: 'Alcedo',
              flair: 'symbols.small-blue-diamond',
              patron: true,
              patronColor: 1,
              id: 'alcedo',
            },
            score: 19,
          },
          {
            user: { name: 'Tipp-Kick', flair: 'activity.soccer-ball', id: 'tipp-kick' },
            score: 18,
          },
          {
            user: { name: 'Knightinthenight123', flair: 'objects.drum', id: 'knightinthenight123' },
            score: 15,
          },
          { user: { name: 'Gambitgourmand', id: 'gambitgourmand' }, score: 9 },
          { user: { name: 'Boulou88', id: 'boulou88' }, score: 8 },
          { user: { name: 'Tigerauge', id: 'tigerauge' }, score: 6 },
          { user: { name: 'noniplus3', flair: 'people.eyes', id: 'noniplus3' }, score: 6 },
          {
            user: {
              name: 'MagBlaise',
              flair: 'people.dna',
              patron: true,
              patronColor: 10,
              id: 'magblaise',
            },
            score: 5,
          },
          { user: { name: 'phenix3-4', id: 'phenix3-4' }, score: 4 },
          {
            user: {
              name: 'Renoir1718',
              flair: 'objects.hiking-boot',
              patron: true,
              patronColor: 6,
              id: 'renoir1718',
            },
            score: 2,
          },
        ],
      },
      {
        rank: 14,
        id: 'pk5g37bM',
        score: 404,
        players: [
          { user: { name: 'ENajer', title: 'GM', id: 'enajer' }, score: 57 },
          { user: { name: 'somer', id: 'somer' }, score: 42 },
          { user: { name: 'Afobazol', id: 'afobazol' }, score: 42 },
          { user: { name: 'bayad2016', id: 'bayad2016' }, score: 36 },
          {
            user: { name: 'EvgeniyGaevskiy', flair: 'people.eyes', id: 'evgeniygaevskiy' },
            score: 28,
          },
          {
            user: {
              name: 'MakhmudovRuslan',
              flair: 'people.man-supervillain-light-skin-tone',
              id: 'makhmudovruslan',
            },
            score: 28,
          },
          { user: { name: 'Rvova', flair: 'smileys.crying-face', id: 'rvova' }, score: 26 },
          { user: { name: 'LEOMUR', flair: 'activity.soccer-ball', id: 'leomur' }, score: 26 },
          { user: { name: 'nike_460', id: 'nike_460' }, score: 24 },
          {
            user: {
              name: 'Etud-otradnoe',
              title: 'IM',
              flair: 'activity.chess-pawn',
              id: 'etud-otradnoe',
            },
            score: 20,
          },
          { user: { name: 'kotovo', id: 'kotovo' }, score: 20 },
          { user: { name: 'valera238', flair: 'nature.wing', id: 'valera238' }, score: 15 },
          { user: { name: 'gramrusjr', flair: 'symbols.cancer', id: 'gramrusjr' }, score: 11 },
          { user: { name: 'YaromirKrasnov', id: 'yaromirkrasnov' }, score: 9 },
          { user: { name: 'Medvo', id: 'medvo' }, score: 8 },
          { user: { name: 'Vladik5godov', id: 'vladik5godov' }, score: 8 },
          { user: { name: 'Herobrine666', flair: 'symbols.dizzy', id: 'herobrine666' }, score: 2 },
          { user: { name: 'nikolay_18', id: 'nikolay_18' }, score: 2 },
          { user: { name: 'Dima_Budanov2011', id: 'dima_budanov2011' }, score: 0 },
          {
            user: { name: 'Egor-Zakharov', flair: 'travel-places.rocket', id: 'egor-zakharov' },
            score: 0,
          },
        ],
      },
      {
        rank: 15,
        id: 'team-zaporizhzhia-region----',
        score: 376,
        players: [
          { user: { name: 'berlizovst', id: 'berlizovst' }, score: 56 },
          { user: { name: 'Pro_100_Sasha', id: 'pro_100_sasha' }, score: 49 },
          { user: { name: 'infection', id: 'infection' }, score: 43 },
          { user: { name: 'ysp12', flair: 'travel-places.bicycle', id: 'ysp12' }, score: 42 },
          { user: { name: 'berlizov_vl', id: 'berlizov_vl' }, score: 41 },
          {
            user: {
              name: 'YuriiShaliapin',
              flair: 'objects.rescue-workers-helmet',
              id: 'yuriishaliapin',
            },
            score: 39,
          },
          { user: { name: 'vovaapelsin', id: 'vovaapelsin' }, score: 33 },
          { user: { name: 'vcothurnatus', id: 'vcothurnatus' }, score: 25 },
          { user: { name: 'A-Zubarev', title: 'GM', id: 'a-zubarev' }, score: 20 },
          { user: { name: 'Vlad-Korobka', id: 'vlad-korobka' }, score: 16 },
          { user: { name: 'Leskov_Andrii', id: 'leskov_andrii' }, score: 8 },
          {
            user: {
              name: 'artemmmmmmmmmmossssa',
              flair: 'symbols.zzz',
              id: 'artemmmmmmmmmmossssa',
            },
            score: 2,
          },
          { user: { name: 'AntypovVladyslav', id: 'antypovvladyslav' }, score: 2 },
          { user: { name: 'vasyl_puzanov', id: 'vasyl_puzanov' }, score: 0 },
        ],
      },
      {
        rank: 16,
        id: 'bazar-wokzal-chess',
        score: 363,
        players: [
          { user: { name: 'Frezzerr', id: 'frezzerr' }, score: 49 },
          {
            user: { name: 'Glodjevo777', flair: 'symbols.keycap-digit-seven', id: 'glodjevo777' },
            score: 46,
          },
          { user: { name: 'novice1021', id: 'novice1021' }, score: 45 },
          { user: { name: 'Leonid_A', id: 'leonid_a' }, score: 40 },
          {
            user: {
              name: 'Evgenix1999',
              flair: 'smileys.rolling-on-the-floor-laughing',
              id: 'evgenix1999',
            },
            score: 35,
          },
          { user: { name: 'Nessmyslov', id: 'nessmyslov' }, score: 34 },
          { user: { name: 'Shihovsn', id: 'shihovsn' }, score: 33 },
          { user: { name: 'sergei1956q', id: 'sergei1956q' }, score: 28 },
          { user: { name: 'Canadopitek', id: 'canadopitek' }, score: 24 },
          { user: { name: 'Mikhail_CAN', id: 'mikhail_can' }, score: 21 },
          { user: { name: 'ManManych', id: 'manmanych' }, score: 8 },
        ],
      },
      {
        rank: 17,
        id: 'yJlI9KRQ',
        score: 362,
        players: [
          {
            user: {
              name: 'Netkachev-1969',
              flair: 'activity.lichess-horsey',
              id: 'netkachev-1969',
            },
            score: 43,
          },
          { user: { name: 'Sibiryik_Viktor78', id: 'sibiryik_viktor78' }, score: 42 },
          { user: { name: 'Kyzja_Lakomkin', id: 'kyzja_lakomkin' }, score: 34 },
          { user: { name: 'Fortu72', id: 'fortu72' }, score: 31 },
          {
            user: { name: 'Alex_Muezersky', flair: 'nature.crab', id: 'alex_muezersky' },
            score: 28,
          },
          {
            user: { name: 'fair18', flair: 'people.deaf-man-light-skin-tone', id: 'fair18' },
            score: 27,
          },
          { user: { name: 'Bisern', id: 'bisern' }, score: 27 },
          { user: { name: 'aso14643', id: 'aso14643' }, score: 26 },
          { user: { name: 'lutsenko2020', id: 'lutsenko2020' }, score: 21 },
          { user: { name: 'Yacek1111', id: 'yacek1111' }, score: 21 },
          { user: { name: 'ALex_Mixeev', id: 'alex_mixeev' }, score: 19 },
          { user: { name: 'ANDR71', id: 'andr71' }, score: 17 },
          { user: { name: 'Igorklepikov1970', id: 'igorklepikov1970' }, score: 14 },
          { user: { name: 'Prokopenko_Yura', id: 'prokopenko_yura' }, score: 12 },
          { user: { name: 'Maiboroda2901', id: 'maiboroda2901' }, score: 0 },
        ],
      },
      {
        rank: 18,
        id: 'moon-club',
        score: 352,
        players: [
          {
            user: { name: 'Cyndaquilk', flair: 'smileys.alien-monster', id: 'cyndaquilk' },
            score: 57,
          },
          { user: { name: 'javadrahimi1990123', id: 'javadrahimi1990123' }, score: 39 },
          { user: { name: 'daag28', id: 'daag28' }, score: 36 },
          {
            user: { name: 'hi_nick_OK', flair: 'activity.lichess-blitz', id: 'hi_nick_ok' },
            score: 34,
          },
          { user: { name: 'DualKings', flair: 'people.prince', id: 'dualkings' }, score: 29 },
          {
            user: { name: 'KiKiKiRA', title: 'IM', flair: 'smileys.alien', id: 'kikikira' },
            score: 26,
          },
          {
            user: {
              name: 'zeitnotakrobat',
              flair: 'activity.lichess-horsey',
              id: 'zeitnotakrobat',
            },
            score: 20,
          },
          { user: { name: 'mgpro1', flair: 'symbols.move-brilliant', id: 'mgpro1' }, score: 16 },
          {
            user: { name: 'Jaqueconapellido', flair: 'objects.top-hat', id: 'jaqueconapellido' },
            score: 14,
          },
          {
            user: { name: 'Karlo0300', flair: 'smileys.grinning-cat', id: 'karlo0300' },
            score: 12,
          },
          { user: { name: 'Abilmansur_Kalym', id: 'abilmansur_kalym' }, score: 11 },
          {
            user: { name: 'MATE_IN_111', flair: 'nature.phoenix-bird', id: 'mate_in_111' },
            score: 11,
          },
          { user: { name: 'MusicalHumorouspawn', id: 'musicalhumorouspawn' }, score: 10 },
          { user: { name: 'Abcdefu123', id: 'abcdefu123' }, score: 8 },
          {
            user: { name: 'Himothyplayed', flair: 'activity.1st-place-medal', id: 'himothyplayed' },
            score: 7,
          },
          { user: { name: 'venkat22', id: 'venkat22' }, score: 7 },
          {
            user: { name: 'Whoatemylunch', flair: 'activity.direct-hit', id: 'whoatemylunch' },
            score: 6,
          },
          { user: { name: 'winordraw4566', id: 'winordraw4566' }, score: 4 },
          { user: { name: 'TheOne_Kuba', id: 'theone_kuba' }, score: 3 },
          { user: { name: 'buratinocchio', id: 'buratinocchio' }, score: 2 },
        ],
      },
      {
        rank: 19,
        id: 'UtnvDtQU',
        score: 350,
        players: [
          { user: { name: 'esenkulov', id: 'esenkulov' }, score: 48 },
          { user: { name: 'Naryss', id: 'naryss' }, score: 46 },
          { user: { name: 'rossolimo44', id: 'rossolimo44' }, score: 44 },
          { user: { name: 'kanachess', id: 'kanachess' }, score: 40 },
          { user: { name: 'BlitzMaestro77', id: 'blitzmaestro77' }, score: 39 },
          { user: { name: 'kubanychsyimyk2011', id: 'kubanychsyimyk2011' }, score: 34 },
          { user: { name: 'KyrgyzChess', id: 'kyrgyzchess' }, score: 29 },
          { user: { name: 'KyrgyzChessUnion', id: 'kyrgyzchessunion' }, score: 29 },
          { user: { name: 'Koshi61', id: 'koshi61' }, score: 26 },
          { user: { name: 'KubaKg', id: 'kubakg' }, score: 12 },
          { user: { name: 'F2_F4', id: 'f2_f4' }, score: 3 },
          { user: { name: 'Sardarbek-Nurdinuulu', id: 'sardarbek-nurdinuulu' }, score: 0 },
        ],
      },
      {
        rank: 20,
        id: '8nt31Aba',
        score: 348,
        players: [
          { user: { name: 'Galen_Malen', id: 'galen_malen' }, score: 46 },
          { user: { name: 'Golosov0811', id: 'golosov0811' }, score: 35 },
          { user: { name: 'nasty_boar', id: 'nasty_boar' }, score: 26 },
          { user: { name: 'misha_pecherkin', id: 'misha_pecherkin' }, score: 23 },
          {
            user: { name: 'Valientime', flair: 'smileys.skull-and-crossbones', id: 'valientime' },
            score: 21,
          },
          { user: { name: 'Anastasia_v1', flair: 'people.eyes', id: 'anastasia_v1' }, score: 20 },
          { user: { name: 'ToksidoMask', id: 'toksidomask' }, score: 16 },
          { user: { name: 'PashKKKa', id: 'pashkkka' }, score: 16 },
          { user: { name: 'GLEB_INTER', flair: 'nature.beaver', id: 'gleb_inter' }, score: 15 },
          { user: { name: 'obvious84', id: 'obvious84' }, score: 14 },
          { user: { name: 'am1r3434', flair: 'nature.beaver', id: 'am1r3434' }, score: 13 },
          { user: { name: 'koristov', id: 'koristov' }, score: 13 },
          { user: { name: 'Mdoctor368', id: 'mdoctor368' }, score: 12 },
          { user: { name: 'mjvxh', id: 'mjvxh' }, score: 12 },
          { user: { name: 'ilvms', id: 'ilvms' }, score: 12 },
          { user: { name: 'Master_Darkholm', id: 'master_darkholm' }, score: 12 },
          {
            user: {
              name: 'MyFriend2004',
              flair: 'smileys.face-with-open-eyes-and-hand-over-mouth',
              id: 'myfriend2004',
            },
            score: 11,
          },
          { user: { name: 'KoPaTblcH_BomBa', id: 'kopatblch_bomba' }, score: 11 },
          { user: { name: 'mixarower', id: 'mixarower' }, score: 10 },
          { user: { name: 'I_human_I', id: 'i_human_i' }, score: 10 },
        ],
      },
      {
        rank: 21,
        id: 'the-art-of-chess-club',
        score: 331,
        players: [
          { user: { name: 'pernat', flair: 'smileys.clown-face', id: 'pernat' }, score: 51 },
          { user: { name: 'Hyzhyz85', id: 'hyzhyz85' }, score: 36 },
          { user: { name: 'Semurg7', id: 'semurg7' }, score: 31 },
          { user: { name: 'Michail1967', id: 'michail1967' }, score: 28 },
          {
            user: { name: 'PavelTankov', flair: 'nature.tiger-face', id: 'paveltankov' },
            score: 27,
          },
          {
            user: { name: 'AlevtinkA', flair: 'nature.last-quarter-moon', id: 'alevtinka' },
            score: 26,
          },
          { user: { name: 'VasiliusQQ', flair: 'smileys.alien', id: 'vasiliusqq' }, score: 25 },
          { user: { name: 'WI_ST', patron: true, patronColor: 2, id: 'wi_st' }, score: 24 },
          { user: { name: 'SmerchLuch', id: 'smerchluch' }, score: 23 },
          { user: { name: 'abcde25', id: 'abcde25' }, score: 18 },
          { user: { name: 'KirCAT', id: 'kircat' }, score: 14 },
          {
            user: { name: 'C_T_A_C_R_M_6_A', flair: 'nature.gorilla', id: 'c_t_a_c_r_m_6_a' },
            score: 14,
          },
          { user: { name: 'DeLaMaestro', id: 'delamaestro' }, score: 6 },
          { user: { name: 'maltcrest', id: 'maltcrest' }, score: 3 },
          { user: { name: 'Forsta', id: 'forsta' }, score: 3 },
          { user: { name: 'vladimir_jurii_55', id: 'vladimir_jurii_55' }, score: 2 },
          {
            user: { name: 'sevenchanger1986', flair: 'nature.owl', id: 'sevenchanger1986' },
            score: 0,
          },
          { user: { name: 'Chess4YouTube', flair: 'nature.fox', id: 'chess4youtube' }, score: 0 },
          { user: { name: 'Lisov_Stepan', flair: 'nature.fox', id: 'lisov_stepan' }, score: 0 },
          { user: { name: 'Vitalionoff', flair: 'people.man-genie', id: 'vitalionoff' }, score: 0 },
        ],
      },
      {
        rank: 22,
        id: 'livechess',
        score: 323,
        players: [
          {
            user: { name: 'i-play-atomic', flair: 'nature.llama', id: 'i-play-atomic' },
            score: 54,
          },
          {
            user: {
              name: 'Accidental_defeat',
              flair: 'activity.soccer-ball',
              id: 'accidental_defeat',
            },
            score: 34,
          },
          { user: { name: 'alex120864', id: 'alex120864' }, score: 34 },
          { user: { name: 'csakmakk', id: 'csakmakk' }, score: 29 },
          { user: { name: 'YurKh', id: 'yurkh' }, score: 28 },
          {
            user: {
              name: 'Islomov_Azizbek_Asak',
              flair: 'nature.wolf',
              id: 'islomov_azizbek_asak',
            },
            score: 21,
          },
          {
            user: { name: 'd_a_matist', flair: 'nature.phoenix-bird', id: 'd_a_matist' },
            score: 18,
          },
          { user: { name: 'REDi43', flair: 'symbols.white-star', id: 'redi43' }, score: 16 },
          {
            user: { name: 'ArmanSardaryan', flair: 'activity.trophy', id: 'armansardaryan' },
            score: 16,
          },
          {
            user: { name: 'Babapro456', flair: 'smileys.smiling-face-with-tear', id: 'babapro456' },
            score: 15,
          },
          { user: { name: 'vadim3103-9608_v', id: 'vadim3103-9608_v' }, score: 13 },
          { user: { name: 'Csaba4b', id: 'csaba4b' }, score: 12 },
          { user: { name: 'Garik2379', id: 'garik2379' }, score: 12 },
          {
            user: { name: 'Miss_Initiative', flair: 'nature.maple-leaf', id: 'miss_initiative' },
            score: 8,
          },
          { user: { name: 'ahajihoseini', id: 'ahajihoseini' }, score: 5 },
          { user: { name: 'rehansyakha', id: 'rehansyakha' }, score: 2 },
          {
            user: { name: 'tahakhalili1389', flair: 'activity.chess-pawn', id: 'tahakhalili1389' },
            score: 2,
          },
          { user: { name: 'azhardoesthings', id: 'azhardoesthings' }, score: 2 },
          {
            user: { name: 'KnightVision8', flair: 'symbols.gnu-logo', id: 'knightvision8' },
            score: 2,
          },
          {
            user: { name: 'SluchaynazPOBEDA', flair: 'symbols.no-entry', id: 'sluchaynazpobeda' },
            score: 0,
          },
        ],
      },
      {
        rank: 23,
        id: 'valid_all',
        score: 321,
        players: [
          { user: { name: 'sergeyzharkov', id: 'sergeyzharkov' }, score: 45 },
          {
            user: { name: 'mimimishka2507', flair: 'nature.polar-bear', id: 'mimimishka2507' },
            score: 39,
          },
          { user: { name: 'NemchikSersh', flair: 'objects.pill', id: 'nemchiksersh' }, score: 31 },
          {
            user: { name: 'Nastya_2005', flair: 'nature.baby-chick', id: 'nastya_2005' },
            score: 25,
          },
          { user: { name: 'Oleg1968Tula', id: 'oleg1968tula' }, score: 22 },
          { user: { name: 'KrokodilRU', id: 'krokodilru' }, score: 20 },
          { user: { name: 'Den_Eroma', id: 'den_eroma' }, score: 20 },
          { user: { name: 'Dimas040681', flair: 'objects.pill', id: 'dimas040681' }, score: 20 },
          {
            user: {
              name: 'Karabas-Barabass',
              flair: 'activity.military-medal',
              id: 'karabas-barabass',
            },
            score: 20,
          },
          { user: { name: 'maligynartem', id: 'maligynartem' }, score: 20 },
          {
            user: { name: 'VAA_aaa', flair: 'food-drink.cocktail-glass', id: 'vaa_aaa' },
            score: 17,
          },
          { user: { name: 'Irina_Kruti', flair: 'objects.pill', id: 'irina_kruti' }, score: 15 },
          { user: { name: 'Ko3a_B_Kegax', flair: 'objects.pill', id: 'ko3a_b_kegax' }, score: 12 },
          { user: { name: 'kkolenka', id: 'kkolenka' }, score: 8 },
          { user: { name: 'DarkoCG', id: 'darkocg' }, score: 7 },
          { user: { name: 'VALID_ALL', flair: 'objects.pill', id: 'valid_all' }, score: 0 },
        ],
      },
      {
        rank: 24,
        id: 'khelegaaaa-chess',
        score: 319,
        players: [
          { user: { name: 'Master_011', id: 'master_011' }, score: 52 },
          {
            user: { name: 'baniyaaadmihoon', flair: 'activity.chess-pawn', id: 'baniyaaadmihoon' },
            score: 39,
          },
          { user: { name: 'sandbagger07', id: 'sandbagger07' }, score: 38 },
          { user: { name: 'nISHANthGDSouza10', id: 'nishanthgdsouza10' }, score: 33 },
          {
            user: {
              name: 'adityayadav2706',
              flair: 'smileys.astonished-face-blob',
              id: 'adityayadav2706',
            },
            score: 29,
          },
          { user: { name: 'Vivek405', id: 'vivek405' }, score: 28 },
          { user: { name: 'Chess_combest', id: 'chess_combest' }, score: 28 },
          { user: { name: 'ayush9488', id: 'ayush9488' }, score: 19 },
          { user: { name: 'Himanshujha01', id: 'himanshujha01' }, score: 15 },
          { user: { name: 'ayushgarg209', id: 'ayushgarg209' }, score: 12 },
          { user: { name: 'Shourya29', flair: 'objects.abacus', id: 'shourya29' }, score: 11 },
          {
            user: { name: 'Akashoooo', flair: 'activity.1st-place-medal', id: 'akashoooo' },
            score: 9,
          },
          { user: { name: 'vaibhavasthana', id: 'vaibhavasthana' }, score: 6 },
          { user: { name: 'Ikiguy', flair: 'nature.hibiscus', id: 'ikiguy' }, score: 0 },
          { user: { name: 'Ryan713', id: 'ryan713' }, score: 0 },
        ],
      },
      {
        rank: 25,
        id: 'ajedrez--las-higueras-',
        score: 288,
        players: [
          { user: { name: 'Maat39', id: 'maat39' }, score: 48 },
          { user: { name: 'JavixAND', flair: 'smileys.alien', id: 'javixand' }, score: 36 },
          { user: { name: 'HMG57', id: 'hmg57' }, score: 31 },
          { user: { name: 'rompon', id: 'rompon' }, score: 30 },
          { user: { name: 'trenerdarko', id: 'trenerdarko' }, score: 26 },
          { user: { name: 'fokilokium', id: 'fokilokium' }, score: 22 },
          { user: { name: 'orly38', id: 'orly38' }, score: 22 },
          { user: { name: 'TamudoesDIOS', id: 'tamudoesdios' }, score: 12 },
          { user: { name: 'Colomboloza', id: 'colomboloza' }, score: 10 },
          { user: { name: 'Teodoro2020', id: 'teodoro2020' }, score: 8 },
          { user: { name: 'Ivan2389', id: 'ivan2389' }, score: 7 },
          { user: { name: 'Canibula', id: 'canibula' }, score: 6 },
          { user: { name: 'Serhat222', id: 'serhat222' }, score: 6 },
          { user: { name: 'rayitoys1', id: 'rayitoys1' }, score: 5 },
          { user: { name: 'erucasativa', id: 'erucasativa' }, score: 4 },
          { user: { name: 'samuelkumar', id: 'samuelkumar' }, score: 4 },
          {
            user: {
              name: 'MiroslavK',
              flair: 'people.thumbs-up-medium-light-skin-tone',
              id: 'miroslavk',
            },
            score: 4,
          },
          { user: { name: 'josemoli01', id: 'josemoli01' }, score: 3 },
          { user: { name: 'PORTOSIV', id: 'portosiv' }, score: 2 },
          { user: { name: 'Kevynn39', id: 'kevynn39' }, score: 2 },
        ],
      },
      {
        rank: 26,
        id: 'ulugbek-company',
        score: 271,
        players: [
          { user: { name: 'Mehriban2000', flair: 'nature.ant', id: 'mehriban2000' }, score: 53 },
          { user: { name: 'babash1990', id: 'babash1990' }, score: 42 },
          { user: { name: 'M1ghty_24', flair: 'symbols.zzz', id: 'm1ghty_24' }, score: 37 },
          { user: { name: 'NJn79nj63', id: 'njn79nj63' }, score: 29 },
          {
            user: { name: 'alihanTkm', flair: 'smileys.cowboy-hat-face', id: 'alihantkm' },
            score: 28,
          },
          { user: { name: 'ahmet_1337', id: 'ahmet_1337' }, score: 21 },
          { user: { name: 'umatyakubow1977', id: 'umatyakubow1977' }, score: 19 },
          { user: { name: 'Rahym2887', flair: 'symbols.trade-mark', id: 'rahym2887' }, score: 18 },
          { user: { name: 'aybolek20133', id: 'aybolek20133' }, score: 14 },
          { user: { name: 'Ali_ne', id: 'ali_ne' }, score: 8 },
          {
            user: { name: 'Isgender_08', flair: 'people.drop-of-blood', id: 'isgender_08' },
            score: 2,
          },
          {
            user: {
              name: 'Tkmchesslbp',
              flair: 'smileys.smiling-face-with-sunglasses',
              id: 'tkmchesslbp',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 27,
        id: 'tequila-club',
        score: 257,
        players: [
          { user: { name: 'Evgenyermolaev', title: 'FM', id: 'evgenyermolaev' }, score: 67 },
          { user: { name: 'MASINA89', flair: 'people.flexed-biceps', id: 'masina89' }, score: 54 },
          { user: { name: 'carlson85', id: 'carlson85' }, score: 50 },
          { user: { name: 'Glintvein', id: 'glintvein' }, score: 42 },
          { user: { name: 'duha83', id: 'duha83' }, score: 38 },
          { user: { name: 'Chama2010', id: 'chama2010' }, score: 6 },
        ],
      },
      {
        rank: 28,
        id: '3pe91Ykb',
        score: 247,
        players: [
          { user: { name: 'MagomedLushnikov', id: 'magomedlushnikov' }, score: 39 },
          {
            user: { name: 'Fedor21_2015', flair: 'activity.lichess-classical', id: 'fedor21_2015' },
            score: 34,
          },
          {
            user: { name: 'AlexLazarevA5', flair: 'activity.wrapped-gift', id: 'alexlazareva5' },
            score: 26,
          },
          { user: { name: 'Suddyga', flair: 'symbols.hundred-points', id: 'suddyga' }, score: 25 },
          { user: { name: 'nyr-75', flair: 'smileys.cowboy-hat-face', id: 'nyr-75' }, score: 24 },
          { user: { name: 'Alexander555', id: 'alexander555' }, score: 20 },
          {
            user: { name: 'Fedor096', flair: 'objects.bell-with-slash', id: 'fedor096' },
            score: 18,
          },
          {
            user: {
              name: 'kanishjain1603',
              flair: 'people.man-lifting-weights-medium-light-skin-tone',
              id: 'kanishjain1603',
            },
            score: 18,
          },
          { user: { name: 'LevRiv', flair: 'nature.lion', id: 'levriv' }, score: 14 },
          { user: { name: 'MDmatin', id: 'mdmatin' }, score: 10 },
          { user: { name: 'Dekorator', id: 'dekorator' }, score: 5 },
          { user: { name: 'Berrcules', flair: 'nature.hedgehog', id: 'berrcules' }, score: 5 },
          { user: { name: 'Murat-69', id: 'murat-69' }, score: 3 },
          {
            user: {
              name: 'daaleksandrov',
              title: 'CM',
              flair: 'activity.performing-arts',
              id: 'daaleksandrov',
            },
            score: 2,
          },
          { user: { name: 'ChessAlex50', id: 'chessalex50' }, score: 2 },
          { user: { name: 'Bakif1959', id: 'bakif1959' }, score: 2 },
          { user: { name: 'Okonoo', flair: 'nature.cat', id: 'okonoo' }, score: 0 },
        ],
      },
      {
        rank: 29,
        id: 'golden-brigade',
        score: 240,
        players: [
          { user: { name: 'STAR_ARYA', flair: 'nature.star', id: 'star_arya' }, score: 34 },
          { user: { name: 'javid_khanahmadi', id: 'javid_khanahmadi' }, score: 28 },
          {
            user: {
              name: 'WilhelmSteinitz1990',
              flair: 'activity.sparkles',
              id: 'wilhelmsteinitz1990',
            },
            score: 25,
          },
          {
            user: { name: 'komeilghorbani93', flair: 'objects.crown', id: 'komeilghorbani93' },
            score: 20,
          },
          { user: { name: 'drkarimi', flair: 'activity.trophy', id: 'drkarimi' }, score: 20 },
          { user: { name: 'amirali-sh2012', id: 'amirali-sh2012' }, score: 20 },
          {
            user: { name: 'Sheyda1395', flair: 'travel-places.flying-saucer', id: 'sheyda1395' },
            score: 19,
          },
          { user: { name: 'Nikannabizade1392', id: 'nikannabizade1392' }, score: 17 },
          { user: { name: 'ArastouAmel', flair: 'people.genie', id: 'arastouamel' }, score: 15 },
          { user: { name: 'ToxicDevil87', flair: 'nature.fire', id: 'toxicdevil87' }, score: 13 },
          { user: { name: 'Zohreh56', id: 'zohreh56' }, score: 13 },
          { user: { name: 'SARA1405', flair: 'activity.magic-wand', id: 'sara1405' }, score: 10 },
          { user: { name: 'ali_migmig', id: 'ali_migmig' }, score: 4 },
          { user: { name: 'imsaadi', id: 'imsaadi' }, score: 2 },
          {
            user: { name: 'LORD-STAR-ARYA', flair: 'symbols.wireless', id: 'lord-star-arya' },
            score: 0,
          },
        ],
      },
      {
        rank: 30,
        id: 'rajabov-chess-club',
        score: 235,
        players: [
          { user: { name: 'Rajabov1313', id: 'rajabov1313' }, score: 45 },
          { user: { name: 'Rahimov_1973', id: 'rahimov_1973' }, score: 43 },
          {
            user: {
              name: 'Rajabov_Alisher',
              flair: 'symbols.a-button-blood-type',
              id: 'rajabov_alisher',
            },
            score: 39,
          },
          { user: { name: 'Rajabov_Rahim', id: 'rajabov_rahim' }, score: 35 },
          { user: { name: 'Xontepa14', id: 'xontepa14' }, score: 23 },
          { user: { name: 'Hakim_1977', id: 'hakim_1977' }, score: 22 },
          { user: { name: 'Rajabov_Jahongir', id: 'rajabov_jahongir' }, score: 15 },
          {
            user: { name: 'murod_teacher', flair: 'people.love-you-gesture', id: 'murod_teacher' },
            score: 13,
          },
          {
            user: { name: 'ksenippa', flair: 'activity.lichess-correspondence', id: 'ksenippa' },
            score: 0,
          },
          {
            user: {
              name: 'Rajabov_Akram_R',
              flair: 'smileys.face-with-tears-of-joy',
              id: 'rajabov_akram_r',
            },
            score: 0,
          },
          {
            user: {
              name: 'PaukovKirill',
              flair: 'smileys.face-screaming-in-fear',
              id: 'paukovkirill',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 31,
        id: 'crimea-chess',
        score: 224,
        players: [
          { user: { name: 'Romaa2011', title: 'FM', id: 'romaa2011' }, score: 54 },
          { user: { name: 'speedrunchessgames', id: 'speedrunchessgames' }, score: 37 },
          { user: { name: 'SeniaVoronChess', id: 'seniavoronchess' }, score: 34 },
          {
            user: { name: 'Chelebiev_Esken', flair: 'nature.shark', id: 'chelebiev_esken' },
            score: 34,
          },
          { user: { name: 'DrRezdarstein', id: 'drrezdarstein' }, score: 33 },
          { user: { name: 'Ghost348', flair: 'smileys.ghost', id: 'ghost348' }, score: 22 },
          { user: { name: 'AmIr21208', id: 'amir21208' }, score: 7 },
          {
            user: {
              name: 'PotentialFreakASA',
              flair: 'smileys.face-with-crossed-out-eyes-blob',
              id: 'potentialfreakasa',
            },
            score: 3,
          },
          {
            user: { name: 'murdered-art', flair: 'smileys.face-with-monocle', id: 'murdered-art' },
            score: 0,
          },
          {
            user: { name: 'KARSENIY', flair: 'activity.lichess-berserk', id: 'karseniy' },
            score: 0,
          },
          { user: { name: 'wellwet570ww56', id: 'wellwet570ww56' }, score: 0 },
          { user: { name: 'Jddjifci_1010', id: 'jddjifci_1010' }, score: 0 },
        ],
      },
      {
        rank: 32,
        id: 'trchess',
        score: 220,
        players: [
          { user: { name: 'SuleimanovBulat', id: 'suleimanovbulat' }, score: 53 },
          {
            user: {
              name: 'Idrisova_Roza',
              title: 'WFM',
              flair: 'nature.rose',
              id: 'idrisova_roza',
            },
            score: 41,
          },
          {
            user: {
              name: 'SafNik',
              flair: 'travel-places.globe-showing-asia-australia',
              id: 'safnik',
            },
            score: 27,
          },
          {
            user: { name: 'Kotfedot', flair: 'smileys.cat-with-wry-smile', id: 'kotfedot' },
            score: 23,
          },
          { user: { name: 'Skipper-11', flair: 'nature.penguin', id: 'skipper-11' }, score: 23 },
          {
            user: {
              name: 'ArtoymChaikovskiy',
              flair: 'objects.musical-score',
              id: 'artoymchaikovskiy',
            },
            score: 20,
          },
          {
            user: {
              name: 'kirillgenius',
              title: 'CM',
              flair: 'nature.rhinoceros',
              id: 'kirillgenius',
            },
            score: 14,
          },
          { user: { name: 'Nickolayich', id: 'nickolayich' }, score: 10 },
          { user: { name: 'Marin-ka', flair: 'nature.tulip', id: 'marin-ka' }, score: 9 },
          {
            user: { name: 'boryanich081', flair: 'activity.lichess-horsey', id: 'boryanich081' },
            score: 0,
          },
        ],
      },
      {
        rank: 33,
        id: 'el5-energo_chess',
        score: 195,
        players: [
          { user: { name: 'serg23', id: 'serg23' }, score: 56 },
          { user: { name: 'TVK2109', id: 'tvk2109' }, score: 49 },
          { user: { name: 'AngryStat', flair: 'objects.accordion', id: 'angrystat' }, score: 32 },
          { user: { name: 'Pokrovca', id: 'pokrovca' }, score: 19 },
          { user: { name: 'MikeVere', id: 'mikevere' }, score: 18 },
          { user: { name: 'Ald1k93', id: 'ald1k93' }, score: 12 },
          { user: { name: 'Sazonov78', id: 'sazonov78' }, score: 9 },
        ],
      },
      {
        rank: 34,
        id: 'NXNKjUFI',
        score: 194,
        players: [
          { user: { name: 'Sourav_1555', id: 'sourav_1555' }, score: 31 },
          { user: { name: 'Johnywh', id: 'johnywh' }, score: 30 },
          { user: { name: 'Ioannis55', id: 'ioannis55' }, score: 21 },
          {
            user: { name: 'Kappax2', flair: 'activity.lichess-variant-antichess', id: 'kappax2' },
            score: 21,
          },
          {
            user: { name: 'alwaysintrouble', flair: 'activity.trophy', id: 'alwaysintrouble' },
            score: 16,
          },
          {
            user: {
              name: 'The_Chess_Analyst',
              flair: 'symbols.input-numbers',
              id: 'the_chess_analyst',
            },
            score: 15,
          },
          { user: { name: 'acalyptus', id: 'acalyptus' }, score: 15 },
          { user: { name: 'ploytos', id: 'ploytos' }, score: 10 },
          { user: { name: 'diamantiskos99', id: 'diamantiskos99' }, score: 8 },
          { user: { name: 'smaropoulos', id: 'smaropoulos' }, score: 6 },
          { user: { name: 'ILLUMINOUS_SOUL', id: 'illuminous_soul' }, score: 5 },
          { user: { name: 'the_tmd', id: 'the_tmd' }, score: 4 },
          { user: { name: 'Sardanapalos', id: 'sardanapalos' }, score: 3 },
          { user: { name: 'Tcozmiz', id: 'tcozmiz' }, score: 3 },
          {
            user: {
              name: 'kesnar',
              flair: 'activity.lichess-variant-antichess',
              patron: true,
              patronColor: 10,
              id: 'kesnar',
            },
            score: 2,
          },
          { user: { name: 'jdimovelis', id: 'jdimovelis' }, score: 2 },
          { user: { name: 'Elenger98', id: 'elenger98' }, score: 2 },
          { user: { name: 'vakontos', flair: 'people.man-surfing', id: 'vakontos' }, score: 0 },
          {
            user: { name: 'maria-ines25', flair: 'travel-places.compass', id: 'maria-ines25' },
            score: 0,
          },
          {
            user: { name: 'Titos007GR', flair: 'travel-places.airplane-arrival', id: 'titos007gr' },
            score: 0,
          },
        ],
      },
      {
        rank: 35,
        id: 'chessmaste--friends',
        score: 182,
        players: [
          { user: { name: 'Chessmaste', id: 'chessmaste' }, score: 40 },
          { user: { name: 'yar081av', flair: 'nature.droplet', id: 'yar081av' }, score: 31 },
          { user: { name: 'Konoplyanka', flair: 'nature.bird', id: 'konoplyanka' }, score: 29 },
          { user: { name: 'tolichach', title: 'FM', id: 'tolichach' }, score: 26 },
          { user: { name: 'Bialyczlowiek', id: 'bialyczlowiek' }, score: 26 },
          {
            user: { name: 'Gekab', flair: 'smileys.smiling-face-with-sunglasses', id: 'gekab' },
            score: 10,
          },
          {
            user: { name: 'PLaToN-3112', flair: 'smileys.shushing-face', id: 'platon-3112' },
            score: 8,
          },
          { user: { name: 'Nedomaster715', id: 'nedomaster715' }, score: 5 },
          {
            user: { name: 'FangBowen', flair: 'smileys.saluting-face', id: 'fangbowen' },
            score: 4,
          },
          {
            user: { name: 'Markot29432', flair: 'people.guard-light-skin-tone', id: 'markot29432' },
            score: 3,
          },
          { user: { name: 'Alex_Lavri', id: 'alex_lavri' }, score: 0 },
          {
            user: { name: 'Moorthattil', flair: 'symbols.move-mistake', id: 'moorthattil' },
            score: 0,
          },
          { user: { name: 'Rodion2020', id: 'rodion2020' }, score: 0 },
        ],
      },
      {
        rank: 36,
        id: 'central-asia',
        score: 178,
        players: [
          { user: { name: 'Saidumar1110', flair: 'objects.crown', id: 'saidumar1110' }, score: 40 },
          { user: { name: 'K1NRICH', id: 'k1nrich' }, score: 29 },
          { user: { name: 'Saint-Lugar', id: 'saint-lugar' }, score: 19 },
          { user: { name: 'Noname2226', id: 'noname2226' }, score: 18 },
          { user: { name: 'aybek1998', id: 'aybek1998' }, score: 15 },
          { user: { name: 'Abduazizovich', id: 'abduazizovich' }, score: 15 },
          { user: { name: 'Xushboqov_Husan', id: 'xushboqov_husan' }, score: 14 },
          { user: { name: 'vUoK', id: 'vuok' }, score: 9 },
          {
            user: {
              name: 'SeYhU699',
              flair: 'smileys.smiling-face-with-horns-blob',
              id: 'seyhu699',
            },
            score: 8,
          },
          { user: { name: 'yorqinoyqutpiddinova', id: 'yorqinoyqutpiddinova' }, score: 6 },
          {
            user: { name: 'CHESSBEK23', flair: 'activity.lichess-berserk', id: 'chessbek23' },
            score: 3,
          },
          { user: { name: 'Hayat2oo9', id: 'hayat2oo9' }, score: 2 },
          { user: { name: 'bahodir8855', id: 'bahodir8855' }, score: 0 },
          {
            user: {
              name: 'TheRealChessPredator',
              flair: 'activity.lichess-berserk',
              id: 'therealchesspredator',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 37,
        id: 'polish-chess-team',
        score: 178,
        players: [
          {
            user: { name: 'AnonymousWwa', flair: 'food-drink.beer-mug', id: 'anonymouswwa' },
            score: 41,
          },
          { user: { name: 'Romario_4', id: 'romario_4' }, score: 39 },
          { user: { name: 'hunterthepunter', id: 'hunterthepunter' }, score: 28 },
          { user: { name: 'Marti_G', id: 'marti_g' }, score: 26 },
          { user: { name: 'Hektor-167', id: 'hektor-167' }, score: 22 },
          { user: { name: 'Marcin1777', id: 'marcin1777' }, score: 21 },
          { user: { name: 'KorwineK', flair: 'food-drink.cucumber', id: 'korwinek' }, score: 1 },
          { user: { name: 'kioggjxgj', flair: 'activity.trophy', id: 'kioggjxgj' }, score: 0 },
          { user: { name: 'Lol023', id: 'lol023' }, score: 0 },
          { user: { name: 'klabund', flair: 'travel-places.compass', id: 'klabund' }, score: 0 },
        ],
      },
      {
        rank: 38,
        id: 'lZEV8cdI',
        score: 175,
        players: [
          { user: { name: 'sgigerin', id: 'sgigerin' }, score: 46 },
          { user: { name: 'Mongol_daichin', id: 'mongol_daichin' }, score: 40 },
          { user: { name: 'sergey12347', id: 'sergey12347' }, score: 33 },
          { user: { name: 'Gennadiy1958', id: 'gennadiy1958' }, score: 29 },
          { user: { name: 'Bataa1111', id: 'bataa1111' }, score: 13 },
          { user: { name: 'BEPCTAK', id: 'bepctak' }, score: 6 },
          { user: { name: 'kutmanis', id: 'kutmanis' }, score: 4 },
          { user: { name: 'Nimyaev1985', id: 'nimyaev1985' }, score: 4 },
          { user: { name: 'Malkolmn', id: 'malkolmn' }, score: 0 },
        ],
      },
      {
        rank: 39,
        id: 'yMKNw56K',
        score: 172,
        players: [
          {
            user: {
              name: 'ALEXSADERISPUSHKINO',
              flair: 'travel-places.satellite',
              id: 'alexsaderispushkino',
            },
            score: 42,
          },
          { user: { name: 'Robin_Good_chess', id: 'robin_good_chess' }, score: 39 },
          { user: { name: 'Teacherforyou', id: 'teacherforyou' }, score: 26 },
          { user: { name: 'dantes2008', id: 'dantes2008' }, score: 21 },
          { user: { name: 'Chessfann345', id: 'chessfann345' }, score: 19 },
          { user: { name: 'terra87', id: 'terra87' }, score: 17 },
          {
            user: {
              name: 'hand_chess',
              flair: 'people.hand-with-fingers-splayed-medium-light-skin-tone',
              id: 'hand_chess',
            },
            score: 8,
          },
        ],
      },
      {
        rank: 40,
        id: 'Gm3XMvWV',
        score: 168,
        players: [
          { user: { name: 'Rollton', patron: true, patronColor: 1, id: 'rollton' }, score: 34 },
          { user: { name: 'rinatmozg', id: 'rinatmozg' }, score: 33 },
          {
            user: { name: 'DeDu3auu91', flair: 'smileys.disguised-face', id: 'dedu3auu91' },
            score: 31,
          },
          { user: { name: 'kualhu', id: 'kualhu' }, score: 26 },
          { user: { name: 'Alexi16', id: 'alexi16' }, score: 17 },
          { user: { name: 'KapToxa_c_4ecHokom', id: 'kaptoxa_c_4echokom' }, score: 13 },
          { user: { name: 'Volffff74', id: 'volffff74' }, score: 8 },
          { user: { name: 'ANTprostoANT', id: 'antprostoant' }, score: 4 },
          { user: { name: 'blackcs1', id: 'blackcs1' }, score: 2 },
          {
            user: {
              name: 'newt1969',
              flair: 'travel-places.sport-utility-vehicle',
              id: 'newt1969',
            },
            score: 0,
          },
          { user: { name: 'kengisfg4', id: 'kengisfg4' }, score: 0 },
          { user: { name: 'addsea', id: 'addsea' }, score: 0 },
        ],
      },
      {
        rank: 41,
        id: 'ChfzrMPn',
        score: 167,
        players: [
          { user: { name: 'kuzbass300', id: 'kuzbass300' }, score: 40 },
          {
            user: { name: 'Alij_77', flair: 'activity.lichess-berserk', id: 'alij_77' },
            score: 37,
          },
          { user: { name: 'AmazMe', id: 'amazme' }, score: 35 },
          { user: { name: 'Kirill_Lebedev', id: 'kirill_lebedev' }, score: 16 },
          { user: { name: 'Rocketcares', id: 'rocketcares' }, score: 13 },
          { user: { name: 'Maestro7438', id: 'maestro7438' }, score: 12 },
          { user: { name: 'mrKori', flair: 'smileys.ghost', id: 'mrkori' }, score: 6 },
          { user: { name: 'Leforty', flair: 'symbols.wavy-dash', id: 'leforty' }, score: 6 },
          { user: { name: 'KARAMELKA2025', id: 'karamelka2025' }, score: 2 },
          { user: { name: 'Yoozhik', id: 'yoozhik' }, score: 0 },
          { user: { name: 'CornersNNK', id: 'cornersnnk' }, score: 0 },
        ],
      },
      {
        rank: 42,
        id: 'miami-chess-fan-club',
        score: 163,
        players: [
          { user: { name: 'ODIN1971', flair: 'nature.high-voltage', id: 'odin1971' }, score: 43 },
          { user: { name: 'MF-RafaelFantastico', id: 'mf-rafaelfantastico' }, score: 24 },
          { user: { name: 'NL2004', id: 'nl2004' }, score: 24 },
          {
            user: { name: 'Arnoldozavr', flair: 'smileys.disguised-face', id: 'arnoldozavr' },
            score: 22,
          },
          { user: { name: 'Billy_ch', id: 'billy_ch' }, score: 16 },
          { user: { name: 'MikhailPerekalin', id: 'mikhailperekalin' }, score: 12 },
          { user: { name: 'awrus', id: 'awrus' }, score: 11 },
          { user: { name: 'Kolamdewa', id: 'kolamdewa' }, score: 7 },
          {
            user: { name: 'BombaLeila', title: 'WFM', flair: 'nature.fire', id: 'bombaleila' },
            score: 4,
          },
          { user: { name: 'enics35', flair: 'travel-places.bicycle', id: 'enics35' }, score: 0 },
          {
            user: {
              name: 'CAHKT_PETERBURG-2431',
              flair: 'activity.soccer-ball',
              id: 'cahkt_peterburg-2431',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 43,
        id: 'caballo-negro-chess-club',
        score: 158,
        players: [
          { user: { name: 'Eulises777', id: 'eulises777' }, score: 31 },
          {
            user: {
              name: 'El_gallo_negro',
              flair: 'food-drink.clinking-beer-mugs',
              id: 'el_gallo_negro',
            },
            score: 29,
          },
          { user: { name: 'osuaza', id: 'osuaza' }, score: 24 },
          { user: { name: 'RamonInzunza', id: 'ramoninzunza' }, score: 17 },
          { user: { name: 'Aji19', id: 'aji19' }, score: 14 },
          { user: { name: 'TheBatmam', id: 'thebatmam' }, score: 10 },
          { user: { name: 'AntoineB100', id: 'antoineb100' }, score: 9 },
          {
            user: { name: 'Sergioabarca79', flair: 'activity.trophy', id: 'sergioabarca79' },
            score: 6,
          },
          { user: { name: 'leonidaespartano', id: 'leonidaespartano' }, score: 4 },
          { user: { name: 'alep666', id: 'alep666' }, score: 4 },
          { user: { name: 'Romhormoze1389', id: 'romhormoze1389' }, score: 4 },
          { user: { name: 'tubitox28', id: 'tubitox28' }, score: 2 },
          { user: { name: 'FIGO2O2O', id: 'figo2o2o' }, score: 2 },
          { user: { name: 'CAPEDIpantaleon', id: 'capedipantaleon' }, score: 2 },
          { user: { name: 'GERAmini', title: 'NM', id: 'geramini' }, score: 0 },
          { user: { name: 'tomasbelis', id: 'tomasbelis' }, score: 0 },
          { user: { name: 'Yunquell123', id: 'yunquell123' }, score: 0 },
        ],
      },
      {
        rank: 44,
        id: 'EAtFBeZ8',
        score: 153,
        players: [
          { user: { name: 'SergofanchiK', id: 'sergofanchik' }, score: 26 },
          {
            user: { name: 'DmitryK1', title: 'FM', flair: 'smileys.grinning-cat', id: 'dmitryk1' },
            score: 24,
          },
          {
            user: {
              name: 'Rodion2203',
              flair: 'people.call-me-hand-light-skin-tone',
              id: 'rodion2203',
            },
            score: 20,
          },
          {
            user: {
              name: 'AndreyAkhmetov',
              flair: 'activity.lichess-berserk',
              id: 'andreyakhmetov',
            },
            score: 19,
          },
          { user: { name: 'pushkarevsfamily', id: 'pushkarevsfamily' }, score: 16 },
          { user: { name: 'zurerr', flair: 'objects.hammer-and-wrench', id: 'zurerr' }, score: 16 },
          { user: { name: 'doberman_333', title: 'FM', id: 'doberman_333' }, score: 13 },
          { user: { name: 'Vasiliy1963', id: 'vasiliy1963' }, score: 10 },
          { user: { name: 'Gennadiy6364312', id: 'gennadiy6364312' }, score: 7 },
          { user: { name: 'de-daw', id: 'de-daw' }, score: 2 },
          {
            user: { name: 'ilusha7', flair: 'travel-places.oncoming-automobile', id: 'ilusha7' },
            score: 0,
          },
          { user: { name: 'Kuzhanov-Timur', id: 'kuzhanov-timur' }, score: 0 },
        ],
      },
      {
        rank: 45,
        id: 'ucJIztS4',
        score: 137,
        players: [
          { user: { name: 'Galij', id: 'galij' }, score: 37 },
          { user: { name: 'Nevpopad', flair: 'activity.puzzle-piece', id: 'nevpopad' }, score: 31 },
          { user: { name: 'vladymyr1657', id: 'vladymyr1657' }, score: 25 },
          { user: { name: 'kan19552807', id: 'kan19552807' }, score: 23 },
          { user: { name: 'DenisBenDavid', id: 'denisbendavid' }, score: 11 },
          { user: { name: 'Stoik64', id: 'stoik64' }, score: 10 },
          { user: { name: 'belay-berezka', id: 'belay-berezka' }, score: 0 },
        ],
      },
      {
        rank: 46,
        id: 'katowice-chess-club-online',
        score: 129,
        players: [
          { user: { name: 'Kokon-25', flair: 'nature.spider-web', id: 'kokon-25' }, score: 29 },
          { user: { name: 'Mari0413', flair: 'activity.chess-pawn', id: 'mari0413' }, score: 26 },
          {
            user: { name: 'maly2016', flair: 'smileys.angry-face-with-horns', id: 'maly2016' },
            score: 25,
          },
          { user: { name: 'HowToMovePieces', id: 'howtomovepieces' }, score: 16 },
          { user: { name: 'PawLew', flair: 'activity.trophy', id: 'pawlew' }, score: 14 },
          { user: { name: 'Artur_O', flair: 'nature.ant', id: 'artur_o' }, score: 9 },
          {
            user: { name: 'Leonidsam', flair: 'travel-places.kick-scooter', id: 'leonidsam' },
            score: 8,
          },
          { user: { name: 'kubak5', id: 'kubak5' }, score: 2 },
          {
            user: { name: 'czasnaszachy', title: 'FM', flair: 'nature.t-rex', id: 'czasnaszachy' },
            score: 0,
          },
          {
            user: {
              name: 'Wojcieslaw2405',
              flair: 'smileys.cowboy-hat-face',
              patron: true,
              patronColor: 2,
              id: 'wojcieslaw2405',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 47,
        id: 'lckb-strong-collaboration',
        score: 127,
        players: [
          { user: { name: 'Yusiin_LCKB', id: 'yusiin_lckb' }, score: 50 },
          { user: { name: 'AN_LCKB', id: 'an_lckb' }, score: 36 },
          {
            user: { name: 'Ruby_KCI', flair: 'objects.crossed-swords', id: 'ruby_kci' },
            score: 18,
          },
          { user: { name: 'JAGOvanhouten_LCKB', id: 'jagovanhouten_lckb' }, score: 15 },
          { user: { name: 'cobacobaah_LCKB', id: 'cobacobaah_lckb' }, score: 5 },
          { user: { name: 'J4YYU5_LCKB', id: 'j4yyu5_lckb' }, score: 3 },
          { user: { name: 'Sunda_dagoen', id: 'sunda_dagoen' }, score: 0 },
        ],
      },
      {
        rank: 48,
        id: '-2015',
        score: 124,
        players: [
          {
            user: { name: 'matuxa405', flair: 'activity.xmas-lichess-horsey', id: 'matuxa405' },
            score: 37,
          },
          {
            user: { name: 'Nikita_T-800', flair: 'food-drink.tropical-drink', id: 'nikita_t-800' },
            score: 19,
          },
          {
            user: {
              name: 'Mark-2013ru',
              flair: 'smileys.smiling-face-with-horns-blob',
              id: 'mark-2013ru',
            },
            score: 16,
          },
          {
            user: {
              name: 'SergiusX',
              flair: 'smileys.grinning-face-with-big-eyes',
              id: 'sergiusx',
            },
            score: 10,
          },
          {
            user: {
              name: 'jhjkjjkjjhjhhG',
              flair: 'smileys.grinning-squinting-face-blob',
              id: 'jhjkjjkjjhjhhg',
            },
            score: 10,
          },
          {
            user: { name: 'NiCOlAy_KuZMin-2013', flair: 'nature.herb', id: 'nicolay_kuzmin-2013' },
            score: 8,
          },
          {
            user: {
              name: 'KarimVagapov',
              flair: 'smileys.pleading-face',
              patron: true,
              patronColor: 4,
              id: 'karimvagapov',
            },
            score: 6,
          },
          {
            user: { name: 'PerfectMove_007', flair: 'nature.herb', id: 'perfectmove_007' },
            score: 5,
          },
          { user: { name: 'Anna_Sid', flair: 'symbols.heart-on-fire', id: 'anna_sid' }, score: 4 },
          { user: { name: 'Chessplayer_77', id: 'chessplayer_77' }, score: 3 },
          { user: { name: 'MooNArtik', flair: 'activity.chess', id: 'moonartik' }, score: 2 },
          {
            user: { name: 'Borisov_ignat', flair: 'symbols.passport-control', id: 'borisov_ignat' },
            score: 2,
          },
          { user: { name: 'MIster204', flair: 'nature.frog', id: 'mister204' }, score: 2 },
          {
            user: {
              name: 'VelociRraptorr',
              flair: 'activity.jack-o-lantern',
              patron: true,
              patronColor: 7,
              id: 'velocirraptorr',
            },
            score: 0,
          },
          {
            user: {
              name: 'Girl_chesster2022',
              flair: 'people.call-me-hand-light-skin-tone',
              id: 'girl_chesster2022',
            },
            score: 0,
          },
          { user: { name: 'DanForeveR', flair: 'nature.dragon', id: 'danforever' }, score: 0 },
          {
            user: { name: 'RaimondM', flair: 'smileys.face-without-mouth', id: 'raimondm' },
            score: 0,
          },
          {
            user: { name: 'Alexandr_59', flair: 'activity.lichess-ultrabullet', id: 'alexandr_59' },
            score: 0,
          },
          {
            user: { name: 'Matuxa2011', flair: 'nature.sheaf-of-rice', id: 'matuxa2011' },
            score: 0,
          },
          { user: { name: 'Chess2398', flair: 'people.troll', id: 'chess2398' }, score: 0 },
        ],
      },
      {
        rank: 49,
        id: 'blue-moon-diamond',
        score: 124,
        players: [
          {
            user: {
              name: 'hope313',
              flair: 'people.hand-with-fingers-splayed-light-skin-tone',
              id: 'hope313',
            },
            score: 35,
          },
          { user: { name: 'Skakvaks', id: 'skakvaks' }, score: 32 },
          { user: { name: 'hayaan2015', flair: 'nature.fire', id: 'hayaan2015' }, score: 20 },
          { user: { name: 'rimoreno58', flair: 'nature.guide-dog', id: 'rimoreno58' }, score: 14 },
          { user: { name: 'etelSzachista', id: 'etelszachista' }, score: 11 },
          { user: { name: 'Biyiyo', id: 'biyiyo' }, score: 6 },
          { user: { name: 'cessajo', id: 'cessajo' }, score: 4 },
          {
            user: { name: 'Mahmoud_AbdelRazek12', flair: 'nature.bat', id: 'mahmoud_abdelrazek12' },
            score: 2,
          },
        ],
      },
      {
        rank: 50,
        id: 'rostelecom-2022',
        score: 123,
        players: [
          { user: { name: 'Alexey_Demyanenko', id: 'alexey_demyanenko' }, score: 37 },
          { user: { name: 'eng-nn', id: 'eng-nn' }, score: 34 },
          { user: { name: 'Ledentsova', id: 'ledentsova' }, score: 26 },
          { user: { name: 'gorenburgov', id: 'gorenburgov' }, score: 8 },
          { user: { name: 'sergo_astr', id: 'sergo_astr' }, score: 8 },
          { user: { name: 'Galeev-marat0804223', id: 'galeev-marat0804223' }, score: 6 },
          { user: { name: 'kapandrey', id: 'kapandrey' }, score: 4 },
          { user: { name: 'Renewer2', flair: 'smileys.hugging-face', id: 'renewer2' }, score: 0 },
        ],
      },
      {
        rank: 51,
        id: 'darkonteams',
        score: 118,
        players: [
          {
            user: { name: 'Bakso_tahu', flair: 'objects.crossed-swords', id: 'bakso_tahu' },
            score: 45,
          },
          {
            user: { name: 'Blimeyf1', flair: 'people.left-facing-fist', id: 'blimeyf1' },
            score: 43,
          },
          { user: { name: 'Greg230416', id: 'greg230416' }, score: 19 },
          { user: { name: 'Abde_llah', id: 'abde_llah' }, score: 6 },
          {
            user: {
              name: 'sblovechess',
              flair: 'smileys.rolling-on-the-floor-laughing',
              id: 'sblovechess',
            },
            score: 5,
          },
          {
            user: {
              name: 'DarkOnCrack',
              flair: 'objects.gem-stone',
              patron: true,
              patronColor: 6,
              id: 'darkoncrack',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 52,
        id: 'druzhba',
        score: 116,
        players: [
          { user: { name: 'Kovinkin', flair: 'people.victory-hand', id: 'kovinkin' }, score: 31 },
          { user: { name: 'sandro1971', id: 'sandro1971' }, score: 24 },
          { user: { name: 'advokat1962', id: 'advokat1962' }, score: 21 },
          { user: { name: 'AlexShapovalov', id: 'alexshapovalov' }, score: 19 },
          { user: { name: 'Bulkozavr', id: 'bulkozavr' }, score: 14 },
          { user: { name: 'pasha25061987', id: 'pasha25061987' }, score: 7 },
        ],
      },
      {
        rank: 53,
        id: '4WJHSeyU',
        score: 113,
        players: [
          {
            user: {
              name: 'CoachAnton',
              title: 'CM',
              flair: 'travel-places.wooden-ship',
              id: 'coachanton',
            },
            score: 41,
          },
          { user: { name: 'f7er6h', id: 'f7er6h' }, score: 40 },
          { user: { name: 'ValeryPetrov', id: 'valerypetrov' }, score: 16 },
          { user: { name: 'GusiXXX', flair: 'nature.goose', id: 'gusixxx' }, score: 6 },
          { user: { name: 'NECK_REG_VR_PCL', id: 'neck_reg_vr_pcl' }, score: 6 },
          {
            user: { name: 'bigbishopb8', flair: 'activity.diamond-suit', id: 'bigbishopb8' },
            score: 4,
          },
          {
            user: { name: 'Stepan_atac', flair: 'symbols.top-arrow', id: 'stepan_atac' },
            score: 0,
          },
        ],
      },
      {
        rank: 54,
        id: 'rosstat-chess',
        score: 108,
        players: [
          { user: { name: 'Akop_15', id: 'akop_15' }, score: 33 },
          { user: { name: 'VVKuznetsov_78', id: 'vvkuznetsov_78' }, score: 21 },
          { user: { name: 'GaliaGazizullina1986', id: 'galiagazizullina1986' }, score: 18 },
          { user: { name: 'AmirhanMals', id: 'amirhanmals' }, score: 14 },
          { user: { name: 'Andrey395', id: 'andrey395' }, score: 11 },
          { user: { name: 'elena_pnfl', id: 'elena_pnfl' }, score: 7 },
          { user: { name: 'Igrok-85', id: 'igrok-85' }, score: 4 },
        ],
      },
      {
        rank: 55,
        id: 'chessnetwork',
        score: 106,
        players: [
          { user: { name: 'Detskiy_sad-GORILLA', id: 'detskiy_sad-gorilla' }, score: 35 },
          { user: { name: 'Gondolin', id: 'gondolin' }, score: 30 },
          { user: { name: 'Steiger', id: 'steiger' }, score: 21 },
          { user: { name: 'Warrio9', id: 'warrio9' }, score: 12 },
          {
            user: {
              name: 'Bauernfreunde',
              flair: 'smileys.smiling-face-with-sunglasses',
              id: 'bauernfreunde',
            },
            score: 6,
          },
          {
            user: { name: 'aliasghargh36', flair: 'smileys.thinking-face', id: 'aliasghargh36' },
            score: 2,
          },
          {
            user: { name: 'SmurFinnn', flair: 'activity.lichess-horsey', id: 'smurfinnn' },
            score: 0,
          },
          {
            user: { name: 'jpdmayo1986', patron: true, patronColor: 10, id: 'jpdmayo1986' },
            score: 0,
          },
          { user: { name: 'raktdas', id: 'raktdas' }, score: 0 },
        ],
      },
      {
        rank: 56,
        id: 'ktOAeIod',
        score: 102,
        players: [
          { user: { name: 'SimLock', id: 'simlock' }, score: 40 },
          { user: { name: 'Alexei126', flair: 'activity.trophy', id: 'alexei126' }, score: 25 },
          { user: { name: 'VVS_Donskoy', id: 'vvs_donskoy' }, score: 21 },
          { user: { name: 'drunkard58', id: 'drunkard58' }, score: 16 },
        ],
      },
      {
        rank: 57,
        id: 'the-bad-batch',
        score: 101,
        players: [
          { user: { name: 'MisterQ60', id: 'misterq60' }, score: 41 },
          { user: { name: 'Richie57er', id: 'richie57er' }, score: 34 },
          { user: { name: 'Nobodyxp', id: 'nobodyxp' }, score: 26 },
          { user: { name: 'qech', patron: true, patronColor: 9, id: 'qech' }, score: 0 },
        ],
      },
      {
        rank: 58,
        id: 'gmspideribarra',
        score: 100,
        players: [
          { user: { name: 'Infinitywar29', id: 'infinitywar29' }, score: 40 },
          { user: { name: 'JuanPabloRumbo', id: 'juanpablorumbo' }, score: 26 },
          {
            user: { name: 'juancho1703river', flair: 'smileys.ghost', id: 'juancho1703river' },
            score: 14,
          },
          { user: { name: 'macagil', id: 'macagil' }, score: 11 },
          {
            user: {
              name: 'dasfach',
              flair: 'smileys.smiling-face-with-sunglasses-blob',
              id: 'dasfach',
            },
            score: 4,
          },
          { user: { name: 'ChurrisDeuz', flair: 'symbols.infinity', id: 'churrisdeuz' }, score: 3 },
          { user: { name: 'vovan_2501', id: 'vovan_2501' }, score: 2 },
          {
            user: {
              name: 'mathiasfranco173',
              flair: 'symbols.move-blunder',
              id: 'mathiasfranco173',
            },
            score: 0,
          },
          { user: { name: 'Nicarao3', id: 'nicarao3' }, score: 0 },
          { user: { name: 'Esimkhan2000', id: 'esimkhan2000' }, score: 0 },
        ],
      },
      {
        rank: 59,
        id: 'crypto-chess',
        score: 97,
        players: [
          {
            user: { name: 'garry_kasparov7', flair: 'nature.eagle', id: 'garry_kasparov7' },
            score: 37,
          },
          { user: { name: 'rustik-novichok', id: 'rustik-novichok' }, score: 36 },
          { user: { name: 'And17rey', id: 'and17rey' }, score: 16 },
          { user: { name: 'Rehaahun', id: 'rehaahun' }, score: 4 },
          {
            user: { name: 'westcampos', flair: 'smileys.disguised-face', id: 'westcampos' },
            score: 4,
          },
          { user: { name: 'dvb7830', id: 'dvb7830' }, score: 0 },
          { user: { name: 'chess_checkers_cap', id: 'chess_checkers_cap' }, score: 0 },
          { user: { name: 'Cash1233', id: 'cash1233' }, score: 0 },
          { user: { name: 'Viktor1244', flair: 'nature.lobster', id: 'viktor1244' }, score: 0 },
        ],
      },
      {
        rank: 60,
        id: 'irina_baraeva_club',
        score: 95,
        players: [
          {
            user: { name: 'abulfaz71', flair: 'objects.crossed-swords', id: 'abulfaz71' },
            score: 26,
          },
          { user: { name: 'kenan_beyleqanli', id: 'kenan_beyleqanli' }, score: 23 },
          { user: { name: 'EvgeniyMB', id: 'evgeniymb' }, score: 20 },
          { user: { name: 'I_DOSVIDOS', id: 'i_dosvidos' }, score: 18 },
          { user: { name: 'Laeta_Artemis', id: 'laeta_artemis' }, score: 6 },
          {
            user: { name: 'OVsevolod', flair: 'nature.four-leaf-clover', id: 'ovsevolod' },
            score: 2,
          },
        ],
      },
      {
        rank: 61,
        id: 'im-eric-rosen-fan-club',
        score: 87,
        players: [
          {
            user: { name: 'AnrilFurin', flair: 'activity.chess-pawn', id: 'anrilfurin' },
            score: 31,
          },
          { user: { name: 'Leejunyik0204', id: 'leejunyik0204' }, score: 15 },
          { user: { name: 'MystikosLogariasmos', id: 'mystikoslogariasmos' }, score: 13 },
          { user: { name: 'ShivenVij', id: 'shivenvij' }, score: 11 },
          { user: { name: 'der-die-das-wieso-w', id: 'der-die-das-wieso-w' }, score: 6 },
          { user: { name: 'marbart', id: 'marbart' }, score: 4 },
          { user: { name: 'ajzuorif_azerila', id: 'ajzuorif_azerila' }, score: 3 },
          { user: { name: 'shaby94', id: 'shaby94' }, score: 2 },
          { user: { name: 'erick_311', id: 'erick_311' }, score: 2 },
          { user: { name: 'Jaafarissa333', id: 'jaafarissa333' }, score: 0 },
        ],
      },
      {
        rank: 62,
        id: 'torrevieja',
        score: 85,
        players: [
          { user: { name: 'MARKBRAVEWARRIOR2022', id: 'markbravewarrior2022' }, score: 43 },
          {
            user: { name: 'alfonsodelareal', flair: 'symbols.infinity', id: 'alfonsodelareal' },
            score: 22,
          },
          { user: { name: 'Covadonga06', id: 'covadonga06' }, score: 20 },
        ],
      },
      {
        rank: 63,
        id: 'gm-mircica--friends',
        score: 82,
        players: [
          { user: { name: 'luckynrone', id: 'luckynrone' }, score: 26 },
          { user: { name: 'fanradu77', id: 'fanradu77' }, score: 25 },
          { user: { name: 'Plejku', id: 'plejku' }, score: 22 },
          {
            user: { name: 'Mendez_ab', flair: 'activity.lichess-bullet', id: 'mendez_ab' },
            score: 9,
          },
          {
            user: { name: 'mircica', title: 'GM', patron: true, patronColor: 10, id: 'mircica' },
            score: 0,
          },
          {
            user: { name: 'matmniak', flair: 'people.mage-light-skin-tone', id: 'matmniak' },
            score: 0,
          },
        ],
      },
      {
        rank: 64,
        id: 'team-colombia-chess',
        score: 79,
        players: [
          { user: { name: 'leobenitez', id: 'leobenitez' }, score: 35 },
          { user: { name: 'alirio1000', id: 'alirio1000' }, score: 23 },
          { user: { name: 'Felipealfonso', id: 'felipealfonso' }, score: 10 },
          {
            user: {
              name: 'dynam1c_lashawn',
              flair: 'smileys.smiling-face-with-sunglasses',
              id: 'dynam1c_lashawn',
            },
            score: 6,
          },
          { user: { name: 'thebet', id: 'thebet' }, score: 3 },
          { user: { name: 'frabonca13', id: 'frabonca13' }, score: 2 },
          {
            user: { name: 'PyjamaParty', flair: 'smileys.distorted-face', id: 'pyjamaparty' },
            score: 0,
          },
          {
            user: { name: 'Blitz-Practice', flair: 'symbols.collision', id: 'blitz-practice' },
            score: 0,
          },
        ],
      },
      {
        rank: 65,
        id: 'rochade-europa-schachzeitung',
        score: 78,
        players: [
          { user: { name: 'old_donkey', id: 'old_donkey' }, score: 55 },
          { user: { name: 'JancoGj', id: 'jancogj' }, score: 21 },
          { user: { name: 'RINKE_HEIKO', id: 'rinke_heiko' }, score: 2 },
          {
            user: {
              name: 'jeffforever',
              title: 'FM',
              flair: 'activity.lichess-horsey',
              patron: true,
              patronColor: 10,
              id: 'jeffforever',
            },
            score: 0,
          },
          { user: { name: 'DogBrainSally', id: 'dogbrainsally' }, score: 0 },
        ],
      },
      {
        rank: 66,
        id: 'cda-gc-maspalomas-internacional',
        score: 76,
        players: [
          { user: { name: 'Veseris0', id: 'veseris0' }, score: 38 },
          { user: { name: 'javipe2022', id: 'javipe2022' }, score: 32 },
          { user: { name: 'Maspa24', id: 'maspa24' }, score: 6 },
          { user: { name: 'manf2019', id: 'manf2019' }, score: 0 },
          { user: { name: 'Dragon_asado', id: 'dragon_asado' }, score: 0 },
        ],
      },
      {
        rank: 67,
        id: 'smart-hess',
        score: 72,
        players: [
          { user: { name: 'ArtBumiger', id: 'artbumiger' }, score: 31 },
          { user: { name: 'Smv-k', patron: true, patronColor: 3, id: 'smv-k' }, score: 12 },
          { user: { name: 'Dan_Iyar', id: 'dan_iyar' }, score: 9 },
          { user: { name: 'TAKTIKA_BOGa', flair: 'nature.turtle', id: 'taktika_boga' }, score: 8 },
          { user: { name: 'AntonovichA', id: 'antonovicha' }, score: 5 },
          { user: { name: 'pik-pok', flair: 'nature.duck', id: 'pik-pok' }, score: 3 },
          { user: { name: 'E-Sannikov', flair: 'travel-places.moai', id: 'e-sannikov' }, score: 2 },
          {
            user: { name: 'IvanDmitrievich', flair: 'food-drink.lime', id: 'ivandmitrievich' },
            score: 2,
          },
          {
            user: {
              name: 'chess-is-a-live',
              flair: 'symbols.heart-with-arrow',
              id: 'chess-is-a-live',
            },
            score: 0,
          },
          {
            user: {
              name: 'Sergei-Rodchenkov',
              title: 'IM',
              flair: 'nature.turtle',
              id: 'sergei-rodchenkov',
            },
            score: 0,
          },
          {
            user: {
              name: 'leBedev2011NiKiTA',
              flair: 'smileys.rolling-on-the-floor-laughing',
              id: 'lebedev2011nikita',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 68,
        id: 'chess-blasters-2',
        score: 72,
        players: [
          {
            user: { name: 'playerchess2019', patron: true, patronColor: 3, id: 'playerchess2019' },
            score: 20,
          },
          { user: { name: 'akshath_07', id: 'akshath_07' }, score: 10 },
          { user: { name: 'alcalaino', id: 'alcalaino' }, score: 10 },
          { user: { name: 'ievlev', id: 'ievlev' }, score: 10 },
          { user: { name: 'Islom585', id: 'islom585' }, score: 6 },
          {
            user: {
              name: 'DhanushDhanya',
              flair: 'smileys.angry-face-with-horns',
              id: 'dhanushdhanya',
            },
            score: 5,
          },
          {
            user: { name: 'MOLLINTAMBUNAN', flair: 'objects.crossed-swords', id: 'mollintambunan' },
            score: 4,
          },
          {
            user: {
              name: 'zero1395',
              flair: 'people.palms-up-together-medium-skin-tone',
              id: 'zero1395',
            },
            score: 4,
          },
          { user: { name: 'Sandygm', flair: 'symbols.triangular-flag', id: 'sandygm' }, score: 3 },
        ],
      },
      {
        rank: 69,
        id: 'colegas-de-kike',
        score: 72,
        players: [
          { user: { name: 'tka3', title: 'FM', id: 'tka3' }, score: 32 },
          { user: { name: 'sutucale', id: 'sutucale' }, score: 12 },
          { user: { name: 'On1ba', flair: 'people.genie', id: 'on1ba' }, score: 8 },
          { user: { name: 'Ramoneti2264', id: 'ramoneti2264' }, score: 8 },
          { user: { name: 'ZB_Sali', id: 'zb_sali' }, score: 6 },
          {
            user: { name: 'MercantileCircle', flair: 'nature.baby-chick', id: 'mercantilecircle' },
            score: 3,
          },
          { user: { name: 'ZB_G', flair: 'symbols.linux-tux-penguin', id: 'zb_g' }, score: 2 },
          {
            user: {
              name: 'ajedrezconzeta',
              flair: 'objects.hammer-and-wrench',
              patron: true,
              patronColor: 4,
              id: 'ajedrezconzeta',
            },
            score: 1,
          },
          { user: { name: 'Alvar6', id: 'alvar6' }, score: 0 },
        ],
      },
      {
        rank: 70,
        id: '--chessmaster',
        score: 72,
        players: [
          { user: { name: 'Andrei_Fil', id: 'andrei_fil' }, score: 21 },
          { user: { name: 'Kharaman', id: 'kharaman' }, score: 20 },
          { user: { name: 'JRGea', id: 'jrgea' }, score: 16 },
          { user: { name: 'unicorniotdf', id: 'unicorniotdf' }, score: 15 },
          { user: { name: 'Dmitryivanovichkursk', id: 'dmitryivanovichkursk' }, score: 0 },
        ],
      },
      {
        rank: 71,
        id: 'lichess-discord-bundesliga-team',
        score: 69,
        players: [
          { user: { name: 'alexeiB2009', flair: 'nature.cat', id: 'alexeib2009' }, score: 23 },
          {
            user: {
              name: 'jezzat',
              flair: 'activity.lichess-hogger',
              patron: true,
              patronColor: 10,
              id: 'jezzat',
            },
            score: 22,
          },
          { user: { name: 'renas_6262', id: 'renas_6262' }, score: 14 },
          { user: { name: 'chessplays12', id: 'chessplays12' }, score: 5 },
          { user: { name: 'vampire_dragon', id: 'vampire_dragon' }, score: 3 },
          {
            user: {
              name: 'cormacobear',
              flair: 'nature.polar-bear',
              patron: true,
              patronColor: 10,
              id: 'cormacobear',
            },
            score: 2,
          },
          { user: { name: 'YoniLavo', flair: 'objects.headphone', id: 'yonilavo' }, score: 0 },
          {
            user: { name: 'air-man', flair: 'activity.xmas-lichess-horsey', id: 'air-man' },
            score: 0,
          },
          { user: { name: 'ShinodaII', id: 'shinodaii' }, score: 0 },
          { user: { name: 'TPL74', id: 'tpl74' }, score: 0 },
          { user: { name: 'EXEternal', flair: 'nature.spider', id: 'exeternal' }, score: 0 },
        ],
      },
      {
        rank: 72,
        id: 'UksYUI6K',
        score: 69,
        players: [
          {
            user: { name: 'Nikolay_Tupitsyn', flair: 'activity.chess', id: 'nikolay_tupitsyn' },
            score: 25,
          },
          { user: { name: 'bikych', flair: 'smileys.disguised-face', id: 'bikych' }, score: 22 },
          { user: { name: 'Marat1310', id: 'marat1310' }, score: 17 },
          { user: { name: 'Mandarin-2014', id: 'mandarin-2014' }, score: 3 },
          { user: { name: 'LevTolmachev', id: 'levtolmachev' }, score: 2 },
        ],
      },
      {
        rank: 73,
        id: 'arab-world-team',
        score: 67,
        players: [
          { user: { name: 'Santhosh_dawn', id: 'santhosh_dawn' }, score: 20 },
          {
            user: { name: 'Assisted11', flair: 'smileys.smiling-face-with-halo', id: 'assisted11' },
            score: 19,
          },
          { user: { name: 'Olympus4', id: 'olympus4' }, score: 10 },
          { user: { name: 'vinnik_oleksandr', id: 'vinnik_oleksandr' }, score: 9 },
          {
            user: {
              name: 'ALOMPAK-AGOGO',
              flair: 'travel-places.statue-of-liberty',
              id: 'alompak-agogo',
            },
            score: 6,
          },
          {
            user: { name: 'DarkHorse2019', flair: 'smileys.ghost', id: 'darkhorse2019' },
            score: 3,
          },
          {
            user: {
              name: 'IbraaheemAahilIqbal',
              flair: 'activity.lichess-berserk',
              id: 'ibraaheemaahiliqbal',
            },
            score: 0,
          },
          {
            user: { name: 'Twinbanana_KTCT', flair: 'nature.shooting-star', id: 'twinbanana_ktct' },
            score: 0,
          },
          { user: { name: 'Yasinahmed000_1', id: 'yasinahmed000_1' }, score: 0 },
        ],
      },
      {
        rank: 74,
        id: 'passed-almogavers',
        score: 62,
        players: [
          { user: { name: 'marcaf', flair: 'nature.mouse-face', id: 'marcaf' }, score: 18 },
          {
            user: { name: 'SashaAvet', flair: 'travel-places.automobile', id: 'sashaavet' },
            score: 16,
          },
          { user: { name: 'moslem70', id: 'moslem70' }, score: 14 },
          {
            user: {
              name: 'ChessMasterOneline12',
              flair: 'smileys.speak-no-evil-monkey',
              id: 'chessmasteroneline12',
            },
            score: 10,
          },
          { user: { name: 'Nebojsa1985', id: 'nebojsa1985' }, score: 4 },
        ],
      },
      {
        rank: 75,
        id: 'sergeyvoronchess-new',
        score: 56,
        players: [
          { user: { name: 'Faryma', flair: 'activity.chess-pawn', id: 'faryma' }, score: 19 },
          { user: { name: 'IliyaGhaderi', flair: 'nature.lizard', id: 'iliyaghaderi' }, score: 17 },
          { user: { name: 'Miki_friend_sandi', id: 'miki_friend_sandi' }, score: 8 },
          { user: { name: 'dev_5005', id: 'dev_5005' }, score: 7 },
          {
            user: { name: 'aakrit09', flair: 'activity.xmas-lichess-horsey', id: 'aakrit09' },
            score: 5,
          },
          { user: { name: 'nineMi', id: 'ninemi' }, score: 0 },
          {
            user: { name: 'dedavova1968', flair: 'activity.direct-hit', id: 'dedavova1968' },
            score: 0,
          },
        ],
      },
      {
        rank: 76,
        id: 'sk-zmaj',
        score: 56,
        players: [
          { user: { name: 'sahborca', id: 'sahborca' }, score: 32 },
          { user: { name: 'ljupko1966', id: 'ljupko1966' }, score: 24 },
          {
            user: {
              name: 'MarklarMarklar',
              title: 'FM',
              flair: 'nature.dragon-face',
              patron: true,
              patronColor: 10,
              id: 'marklarmarklar',
            },
            score: 0,
          },
          { user: { name: 'BobbySer', flair: 'nature.shark', id: 'bobbyser' }, score: 0 },
        ],
      },
      {
        rank: 77,
        id: 'introvertchess',
        score: 54,
        players: [
          { user: { name: 'FlamingIbuse', id: 'flamingibuse' }, score: 22 },
          { user: { name: 'Artyomushkaia', id: 'artyomushkaia' }, score: 16 },
          {
            user: { name: 'Anti-Lizard-89', flair: 'nature.lizard', id: 'anti-lizard-89' },
            score: 6,
          },
          { user: { name: 'ahmetasaf2222', id: 'ahmetasaf2222' }, score: 4 },
          { user: { name: 'Gilberto_Mat', id: 'gilberto_mat' }, score: 4 },
          { user: { name: 'GameApollo', id: 'gameapollo' }, score: 2 },
          {
            user: { name: 'GameKing_365', flair: 'activity.lichess-blitz', id: 'gameking_365' },
            score: 0,
          },
          {
            user: { name: 'Artur1to_Italiano', flair: 'smileys.alien', id: 'artur1to_italiano' },
            score: 0,
          },
        ],
      },
      {
        rank: 78,
        id: 'trainingslager',
        score: 53,
        players: [
          {
            user: {
              name: 'Rossolimo65',
              flair: 'activity.chess-pawn',
              patron: true,
              patronColor: 5,
              id: 'rossolimo65',
            },
            score: 33,
          },
          {
            user: { name: 'donnerheik', flair: 'objects.crossed-swords', id: 'donnerheik' },
            score: 14,
          },
          { user: { name: 'diopatzer', id: 'diopatzer' }, score: 4 },
          {
            user: { name: 'Julia_2025', flair: 'food-drink.watermelon', id: 'julia_2025' },
            score: 2,
          },
          { user: { name: 'seagulls-III', id: 'seagulls-iii' }, score: 0 },
          { user: { name: 'DWA_Weinbrand', id: 'dwa_weinbrand' }, score: 0 },
        ],
      },
      {
        rank: 79,
        id: 'tAOTYPkg',
        score: 48,
        players: [
          {
            user: { name: 'Ibrahim71', flair: 'symbols.heart-with-arrow', id: 'ibrahim71' },
            score: 31,
          },
          { user: { name: 'Hussam-Jbara', id: 'hussam-jbara' }, score: 17 },
          { user: { name: 'abdo61', id: 'abdo61' }, score: 0 },
        ],
      },
      {
        rank: 80,
        id: 'horsey',
        score: 46,
        players: [
          {
            user: {
              name: 'oberschlumpf',
              title: 'NM',
              flair: 'nature.dove',
              patron: true,
              patronColor: 10,
              id: 'oberschlumpf',
            },
            score: 16,
          },
          { user: { name: 'DSE3009', flair: 'nature.seal', id: 'dse3009' }, score: 13 },
          {
            user: {
              name: 'Drunken_Drongo',
              flair: 'food-drink.broccoli',
              patron: true,
              patronColor: 10,
              id: 'drunken_drongo',
            },
            score: 8,
          },
          {
            user: {
              name: 'BigDog2008',
              flair: 'smileys.face-screaming-in-fear-blob',
              id: 'bigdog2008',
            },
            score: 5,
          },
          {
            user: { name: 'Akashrathi', flair: 'smileys.alien-monster', id: 'akashrathi' },
            score: 4,
          },
        ],
      },
      {
        rank: 81,
        id: 'international-legends',
        score: 46,
        players: [
          { user: { name: 'Rador', id: 'rador' }, score: 29 },
          { user: { name: 'Mohsen_Dj', id: 'mohsen_dj' }, score: 17 },
          { user: { name: 'khfdshkk', flair: 'activity.chess-pawn', id: 'khfdshkk' }, score: 0 },
          {
            user: { name: 'EliteV', flair: 'food-drink.clinking-beer-mugs', id: 'elitev' },
            score: 0,
          },
          {
            user: {
              name: 'josecervantes747',
              flair: 'activity.xmas-lichess-horsey',
              id: 'josecervantes747',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 82,
        id: 'indian-power',
        score: 44,
        players: [
          { user: { name: 'Iamsandip', flair: 'symbols.collision', id: 'iamsandip' }, score: 33 },
          {
            user: { name: 'gimmeyourhorsey', flair: 'nature.horse-face', id: 'gimmeyourhorsey' },
            score: 6,
          },
          {
            user: { name: 'DarkPhoenix11', flair: 'nature.phoenix-bird', id: 'darkphoenix11' },
            score: 3,
          },
          { user: { name: 'NiranjaniNisal', id: 'niranjaninisal' }, score: 2 },
        ],
      },
      {
        rank: 83,
        id: 'railway-workers',
        score: 42,
        players: [
          { user: { name: 'AVSvezhentsev', id: 'avsvezhentsev' }, score: 22 },
          { user: { name: 'Oleg_30-11', id: 'oleg_30-11' }, score: 12 },
          { user: { name: 'Zebulon999', id: 'zebulon999' }, score: 4 },
          { user: { name: 'mo9marinka', id: 'mo9marinka' }, score: 4 },
        ],
      },
      {
        rank: 84,
        id: 'the-excellencies',
        score: 42,
        players: [
          { user: { name: 'Hex1000', id: 'hex1000' }, score: 33 },
          {
            user: {
              name: 'shagnik',
              flair: 'nature.sunflower',
              patron: true,
              patronColor: 10,
              id: 'shagnik',
            },
            score: 9,
          },
        ],
      },
      {
        rank: 85,
        id: 'vna290908',
        score: 41,
        players: [
          { user: { name: 'SlavaBogy777', id: 'slavabogy777' }, score: 17 },
          { user: { name: 'TeguhS', id: 'teguhs' }, score: 15 },
          {
            user: { name: 'Diego678', flair: 'smileys.slightly-smiling-face', id: 'diego678' },
            score: 9,
          },
          {
            user: { name: 'VNA290908', flair: 'smileys.slightly-smiling-face', id: 'vna290908' },
            score: 0,
          },
          {
            user: { name: 'VoroninNikita', flair: 'nature.evergreen-tree', id: 'voroninnikita' },
            score: 0,
          },
          {
            user: { name: 'Kostya20111102', flair: 'nature.cyclone', id: 'kostya20111102' },
            score: 0,
          },
          { user: { name: 'EsiriToneh', id: 'esiritoneh' }, score: 0 },
        ],
      },
      {
        rank: 86,
        id: 'BTt0Eh1a',
        score: 41,
        players: [
          {
            user: {
              name: 'Nerubatskiy_Kirill',
              flair: 'objects.bell',
              patron: true,
              patronColor: 2,
              id: 'nerubatskiy_kirill',
            },
            score: 23,
          },
          { user: { name: 'Daniil1007', flair: 'symbols.vim-logo', id: 'daniil1007' }, score: 16 },
          { user: { name: 'bsm16', flair: 'symbols.cross-mark', id: 'bsm16' }, score: 2 },
          { user: { name: 'Platonstein', flair: 'people.brain', id: 'platonstein' }, score: 0 },
          { user: { name: 'Ivazina', flair: 'smileys.alien', id: 'ivazina' }, score: 0 },
          {
            user: {
              name: 'David_Chess2014',
              flair: 'symbols.move-brilliant',
              id: 'david_chess2014',
            },
            score: 0,
          },
          {
            user: { name: 'Fedor_game_chess', flair: 'symbols.white-star', id: 'fedor_game_chess' },
            score: 0,
          },
        ],
      },
      {
        rank: 87,
        id: 'taiz-stars-chess',
        score: 39,
        players: [
          {
            user: { name: 'Werderaner', flair: 'smileys.face-savoring-food', id: 'werderaner' },
            score: 13,
          },
          { user: { name: 'Luzardo1Braga2Ramos3', id: 'luzardo1braga2ramos3' }, score: 8 },
          { user: { name: 'antrenatul75', id: 'antrenatul75' }, score: 6 },
          { user: { name: 'amgad777', id: 'amgad777' }, score: 6 },
          { user: { name: 'Spitfire_hunter', id: 'spitfire_hunter' }, score: 4 },
          { user: { name: 'AbdoAhmedSh', id: 'abdoahmedsh' }, score: 2 },
          { user: { name: 'MqRmI', flair: 'activity.lichess-blitz', id: 'mqrmi' }, score: 0 },
          { user: { name: 'mehdizadeh1337', id: 'mehdizadeh1337' }, score: 0 },
        ],
      },
      {
        rank: 88,
        id: 'epnkeNQ3',
        score: 38,
        players: [
          {
            user: {
              name: 'Witcher_Gerald_Rivia',
              flair: 'nature.wolf',
              patron: true,
              patronColor: 6,
              id: 'witcher_gerald_rivia',
            },
            score: 16,
          },
          {
            user: { name: 'Sergiev-Posad', flair: 'activity.sparkles', id: 'sergiev-posad' },
            score: 4,
          },
          { user: { name: 'kost2403', flair: 'symbols.dizzy', id: 'kost2403' }, score: 4 },
          {
            user: { name: 'kuhni30', flair: 'symbols.eight-pointed-star', id: 'kuhni30' },
            score: 2,
          },
          { user: { name: 'yuriy970', flair: 'symbols.dizzy', id: 'yuriy970' }, score: 2 },
          { user: { name: 'Vera46', flair: 'symbols.collision', id: 'vera46' }, score: 2 },
          {
            user: { name: 'wowa4024', flair: 'activity.1st-place-medal', id: 'wowa4024' },
            score: 2,
          },
          { user: { name: 'drelkor77', id: 'drelkor77' }, score: 2 },
          { user: { name: 'yriy70', flair: 'objects.bell', id: 'yriy70' }, score: 2 },
          { user: { name: 'Sveta1970', flair: 'activity.sparkles', id: 'sveta1970' }, score: 1 },
          {
            user: { name: 'witaliy02', flair: 'activity.1st-place-medal', id: 'witaliy02' },
            score: 1,
          },
          {
            user: {
              name: 'Sergey_Chelyshev2011',
              flair: 'people.detective-medium-light-skin-tone',
              id: 'sergey_chelyshev2011',
            },
            score: 0,
          },
          { user: { name: 'DTH_nguyenbaoduy', id: 'dth_nguyenbaoduy' }, score: 0 },
        ],
      },
      {
        rank: 89,
        id: 'sant-quirze-del-valles',
        score: 38,
        players: [
          { user: { name: 'Promesa', id: 'promesa' }, score: 24 },
          { user: { name: 'zodiac5', id: 'zodiac5' }, score: 14 },
          { user: { name: 'Delemedeii', id: 'delemedeii' }, score: 0 },
        ],
      },
      {
        rank: 90,
        id: 'fide-checkmate-coronavirus',
        score: 36,
        players: [
          { user: { name: 'Trapelus001', id: 'trapelus001' }, score: 31 },
          { user: { name: 'DMD07', id: 'dmd07' }, score: 3 },
          { user: { name: 'MP31_UY', flair: 'activity.chess-pawn', id: 'mp31_uy' }, score: 2 },
          { user: { name: 'anirudh2013', id: 'anirudh2013' }, score: 0 },
          { user: { name: 'Chop-A-Fela', id: 'chop-a-fela' }, score: 0 },
          { user: { name: 'PURPLEHONESTGNU', id: 'purplehonestgnu' }, score: 0 },
        ],
      },
      {
        rank: 91,
        id: 'xadrez-entre-amigos-br',
        score: 36,
        players: [
          { user: { name: 'windsonmama25', id: 'windsonmama25' }, score: 22 },
          { user: { name: 'Leineschaf', id: 'leineschaf' }, score: 14 },
        ],
      },
      {
        rank: 92,
        id: 'syeda-faiza-elite-chess-club',
        score: 34,
        players: [
          { user: { name: 'DPZ2014', id: 'dpz2014' }, score: 16 },
          { user: { name: 'MJ1425', flair: 'smileys.face-savoring-food', id: 'mj1425' }, score: 7 },
          { user: { name: 'master_rpp', id: 'master_rpp' }, score: 5 },
          {
            user: {
              name: 'sordo_Ponce91081',
              flair: 'people.deaf-man-light-skin-tone',
              id: 'sordo_ponce91081',
            },
            score: 4,
          },
          { user: { name: 'NUSKNVP1992', id: 'nusknvp1992' }, score: 2 },
          { user: { name: 'Szymoneeek13', id: 'szymoneeek13' }, score: 0 },
          { user: { name: 'Syeda_Faiza', flair: 'nature.star', id: 'syeda_faiza' }, score: 0 },
          { user: { name: 'RGNair', id: 'rgnair' }, score: 0 },
          { user: { name: 'SDawud', flair: 'nature.star', id: 'sdawud' }, score: 0 },
          { user: { name: 'rohammoa', flair: 'smileys.crying-cat', id: 'rohammoa' }, score: 0 },
          {
            user: {
              name: 'canege_bayrakci',
              flair: 'activity.lichess-blitz',
              id: 'canege_bayrakci',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 93,
        id: 'ruschess-team',
        score: 34,
        players: [
          { user: { name: 'Semson1', id: 'semson1' }, score: 18 },
          {
            user: { name: 'igorcool', flair: 'activity.lichess-variant-atomic', id: 'igorcool' },
            score: 11,
          },
          { user: { name: 'Old_General', id: 'old_general' }, score: 5 },
          { user: { name: 'AlvarDev', id: 'alvardev' }, score: 0 },
        ],
      },
      {
        rank: 94,
        id: 'english-chess-players',
        score: 32,
        players: [
          {
            user: { name: 'Brockleybrains', flair: 'travel-places.airplane', id: 'brockleybrains' },
            score: 20,
          },
          { user: { name: 'Rambo_Ramsey', id: 'rambo_ramsey' }, score: 6 },
          { user: { name: 'jennson', id: 'jennson' }, score: 4 },
          { user: { name: 'DavidWilson1980', id: 'davidwilson1980' }, score: 2 },
          { user: { name: 'STM10', title: 'NM', id: 'stm10' }, score: 0 },
          { user: { name: 'khswampy', id: 'khswampy' }, score: 0 },
          {
            user: { name: 'English_Chess', patron: true, patronColor: 8, id: 'english_chess' },
            score: 0,
          },
        ],
      },
      {
        rank: 95,
        id: 'levitov-chess',
        score: 32,
        players: [
          { user: { name: 'GorM08', id: 'gorm08' }, score: 16 },
          {
            user: { name: 'Poligrafpoligrafych', title: 'IM', id: 'poligrafpoligrafych' },
            score: 14,
          },
          { user: { name: 'PeakyRook', id: 'peakyrook' }, score: 2 },
        ],
      },
      {
        rank: 96,
        id: 'mib-aliennation',
        score: 32,
        players: [
          { user: { name: 'danarviant', flair: 'smileys.alien', id: 'danarviant' }, score: 24 },
          { user: { name: 'DEDI_COMRAS_LCB', id: 'dedi_comras_lcb' }, score: 8 },
        ],
      },
      {
        rank: 97,
        id: 'chees-club',
        score: 31,
        players: [
          { user: { name: 'taoufikbeatsyou', id: 'taoufikbeatsyou' }, score: 27 },
          {
            user: {
              name: 'D_A_N_I_Y_A_R',
              flair: 'activity.lichess-horsey-yin-yang',
              id: 'd_a_n_i_y_a_r',
            },
            score: 4,
          },
          {
            user: { name: 'Flagorubik228', flair: 'nature.dolphin', id: 'flagorubik228' },
            score: 0,
          },
        ],
      },
      {
        rank: 98,
        id: '--elite-chess-players-union--',
        score: 30,
        players: [
          { user: { name: 'BatLqn4o', id: 'batlqn4o' }, score: 12 },
          { user: { name: 'Sanjeevshaurya1526', id: 'sanjeevshaurya1526' }, score: 11 },
          {
            user: { name: 'shravya11', flair: 'symbols.move-brilliant', id: 'shravya11' },
            score: 7,
          },
          {
            user: { name: 'CyberShredder', flair: 'smileys.upside-down-face', id: 'cybershredder' },
            score: 0,
          },
          { user: { name: 'PraketPandit', flair: 'nature.comet', id: 'praketpandit' }, score: 0 },
          { user: { name: 'cagan2018', flair: 'objects.crown', id: 'cagan2018' }, score: 0 },
        ],
      },
      {
        rank: 99,
        id: 'fide-titled-players-only',
        score: 30,
        players: [
          { user: { name: 'abhigyan_a_b', flair: 'smileys.skull', id: 'abhigyan_a_b' }, score: 24 },
          { user: { name: 'AIM_chessplayer', id: 'aim_chessplayer' }, score: 6 },
          {
            user: { name: 'abhigyanmallick2012', flair: 'people.dna', id: 'abhigyanmallick2012' },
            score: 0,
          },
        ],
      },
      {
        rank: 100,
        id: 'online-world-chess-lovers',
        score: 28,
        players: [
          { user: { name: 'NimzoIndian55', id: 'nimzoindian55' }, score: 12 },
          { user: { name: 'Matermind4216', id: 'matermind4216' }, score: 8 },
          { user: { name: 'PrasadVanjale', id: 'prasadvanjale' }, score: 4 },
          { user: { name: 'BandariAbhijith13', id: 'bandariabhijith13' }, score: 2 },
          { user: { name: 'Luca661', flair: 'nature.horse', id: 'luca661' }, score: 2 },
          { user: { name: 'yuvrajmagnusgoats', id: 'yuvrajmagnusgoats' }, score: 0 },
          { user: { name: 'JENISH1609', flair: 'objects.crown', id: 'jenish1609' }, score: 0 },
          { user: { name: 'Mikayilux', flair: 'nature.shark', id: 'mikayilux' }, score: 0 },
          {
            user: { name: 'finchrulez', flair: 'smileys.partying-face', id: 'finchrulez' },
            score: 0,
          },
          { user: { name: 'SAkhadijahHH', id: 'sakhadijahhh' }, score: 0 },
        ],
      },
      {
        rank: 101,
        id: 'chess-champions-never-give-up',
        score: 28,
        players: [
          { user: { name: 'GambitTum', id: 'gambittum' }, score: 26 },
          { user: { name: 'Alpercino87', id: 'alpercino87' }, score: 2 },
        ],
      },
      {
        rank: 102,
        id: 'club-virsan',
        score: 26,
        players: [
          { user: { name: 'z52', id: 'z52' }, score: 21 },
          { user: { name: 'Aguirre2019', id: 'aguirre2019' }, score: 5 },
          {
            user: {
              name: 'mauriciovirsan',
              flair: 'travel-places.helicopter',
              id: 'mauriciovirsan',
            },
            score: 0,
          },
          { user: { name: 'ajesparta19', id: 'ajesparta19' }, score: 0 },
        ],
      },
      {
        rank: 103,
        id: 'city-chess',
        score: 25,
        players: [
          { user: { name: 'bahtiyor1980', id: 'bahtiyor1980' }, score: 25 },
          {
            user: { name: 'l812e3kun', flair: 'activity.lichess-berserk', id: 'l812e3kun' },
            score: 0,
          },
        ],
      },
      {
        rank: 104,
        id: 'bergens-schakklub',
        score: 23,
        players: [
          { user: { name: 'ivann07k', id: 'ivann07k' }, score: 20 },
          { user: { name: 'halsau', id: 'halsau' }, score: 3 },
          { user: { name: 'BadAsMe', title: 'IM', id: 'badasme' }, score: 0 },
        ],
      },
      {
        rank: 105,
        id: 'gorinko_fan_team',
        score: 22,
        players: [
          { user: { name: 'MAMAAA', flair: 'people.call-me-hand', id: 'mamaaa' }, score: 22 },
        ],
      },
      {
        rank: 106,
        id: 'the-raptors',
        score: 21,
        players: [
          { user: { name: 'tah1234', id: 'tah1234' }, score: 21 },
          { user: { name: 'Ouf4425', flair: 'smileys.shushing-face', id: 'ouf4425' }, score: 0 },
          {
            user: { name: 'yChessNotNow', flair: 'food-drink.kitchen-knife', id: 'ychessnotnow' },
            score: 0,
          },
        ],
      },
      {
        rank: 107,
        id: 'chess-fools',
        score: 20,
        players: [
          {
            user: { name: 'LenChessPro', flair: 'nature.four-leaf-clover', id: 'lenchesspro' },
            score: 10,
          },
          {
            user: {
              name: 'LeonChessPro',
              flair: 'activity.lichess-variant-atomic',
              id: 'leonchesspro',
            },
            score: 8,
          },
          { user: { name: 'GabChessPro', id: 'gabchesspro' }, score: 2 },
        ],
      },
      {
        rank: 108,
        id: 'chess-tournament-kz',
        score: 20,
        players: [
          { user: { name: 'madeinKZ-1991', id: 'madeinkz-1991' }, score: 18 },
          { user: { name: 'Dinara1209', id: 'dinara1209' }, score: 2 },
          { user: { name: 'Daniyal9024', id: 'daniyal9024' }, score: 0 },
        ],
      },
      {
        rank: 109,
        id: 'power-chess-federation',
        score: 20,
        players: [
          { user: { name: 'Nersisyan_Garnik', title: 'CM', id: 'nersisyan_garnik' }, score: 20 },
          {
            user: {
              name: 'Umidjon_Aliqulov',
              flair: 'activity.lichess-berserk',
              id: 'umidjon_aliqulov',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 110,
        id: 'agadmators-team',
        score: 18,
        players: [
          { user: { name: 'younameit', flair: 'objects.flashlight', id: 'younameit' }, score: 8 },
          { user: { name: 'SAB1994MB', id: 'sab1994mb' }, score: 8 },
          { user: { name: 'Dagdatheclt', id: 'dagdatheclt' }, score: 2 },
          {
            user: { name: 'alexonsar', flair: 'smileys.alien-monster', id: 'alexonsar' },
            score: 0,
          },
        ],
      },
      {
        rank: 111,
        id: 'schack-08',
        score: 17,
        players: [
          { user: { name: 'hemulet', patron: true, patronColor: 9, id: 'hemulet' }, score: 15 },
          { user: { name: 'KB91', flair: 'symbols.move-blunder', id: 'kb91' }, score: 2 },
          { user: { name: 'Plaskmatt', id: 'plaskmatt' }, score: 0 },
          {
            user: {
              name: 'Rustan',
              flair: 'symbols.gnu-logo',
              patron: true,
              patronColor: 10,
              id: 'rustan',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 112,
        id: 'indicheck-_hu',
        score: 17,
        players: [
          { user: { name: 'Tklormat7', id: 'tklormat7' }, score: 15 },
          { user: { name: 'SMiik2', flair: 'activity.lichess-rapid', id: 'smiik2' }, score: 2 },
          {
            user: {
              name: 'Checkmate_Drifters',
              flair: 'symbols.trade-mark',
              id: 'checkmate_drifters',
            },
            score: 0,
          },
          {
            user: {
              name: 'ChessVariantMaster',
              flair: 'activity.lichess-berserk',
              id: 'chessvariantmaster',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 113,
        id: 'v1kMVGKO',
        score: 17,
        players: [
          { user: { name: 'Aleks0804', id: 'aleks0804' }, score: 14 },
          { user: { name: 'Solips', id: 'solips' }, score: 3 },
        ],
      },
      {
        rank: 114,
        id: 'dark-horse',
        score: 16,
        players: [
          {
            user: { name: 'KameHameHaa007', flair: 'nature.fire', id: 'kamehamehaa007' },
            score: 16,
          },
          { user: { name: 'Alien_11', id: 'alien_11' }, score: 0 },
          { user: { name: 'Allfine24', id: 'allfine24' }, score: 0 },
          {
            user: { name: 'alaearrabbat', flair: 'people.man-beard', id: 'alaearrabbat' },
            score: 0,
          },
        ],
      },
      {
        rank: 115,
        id: 'cVvIP4JI',
        score: 16,
        players: [
          { user: { name: 'Yushchtnko', id: 'yushchtnko' }, score: 16 },
          {
            user: {
              name: 'Aleksei_ChupikoV',
              flair: 'people.call-me-hand',
              id: 'aleksei_chupikov',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 116,
        id: 'the-best-teammates',
        score: 15,
        players: [
          { user: { name: 'Mlry6', id: 'mlry6' }, score: 11 },
          { user: { name: 'inivit', id: 'inivit' }, score: 4 },
        ],
      },
      {
        rank: 117,
        id: 'uzbchess',
        score: 12,
        players: [
          { user: { name: 'GreatChessPlayer2009', id: 'greatchessplayer2009' }, score: 6 },
          { user: { name: 'muqaddam151151', id: 'muqaddam151151' }, score: 6 },
          { user: { name: 'qodirxonubaydullaev6', id: 'qodirxonubaydullaev6' }, score: 0 },
        ],
      },
      {
        rank: 118,
        id: 'harry-potters-07-team',
        score: 12,
        players: [
          {
            user: {
              name: 'Dumbledore_F',
              flair: 'smileys.grinning-face-with-big-eyes',
              id: 'dumbledore_f',
            },
            score: 12,
          },
          {
            user: { name: 'CHESSBOY2025', flair: 'nature.full-moon', id: 'chessboy2025' },
            score: 0,
          },
          { user: { name: 'aZime003', flair: 'symbols.peace-symbol', id: 'azime003' }, score: 0 },
        ],
      },
      {
        rank: 119,
        id: 'the-harry-potter-fan-club',
        score: 11,
        players: [
          { user: { name: 'Big_Good_Wolf', id: 'big_good_wolf' }, score: 6 },
          { user: { name: 'www_www01', flair: 'activity.chess-pawn', id: 'www_www01' }, score: 4 },
          { user: { name: 'Kivanc_320', id: 'kivanc_320' }, score: 1 },
          { user: { name: 'Rafa_2306', flair: 'food-drink.coconut', id: 'rafa_2306' }, score: 0 },
        ],
      },
      {
        rank: 120,
        id: 'magic-champions',
        score: 11,
        players: [{ user: { name: 'Sasha0', flair: 'symbols.zzz', id: 'sasha0' }, score: 11 }],
      },
      {
        rank: 121,
        id: 'AwBNMJHZ',
        score: 10,
        players: [
          { user: { name: 'WeMustProtectTheKing', id: 'wemustprotecttheking' }, score: 10 },
          {
            user: {
              name: 'antiMAGNUSS',
              flair: 'people.index-pointing-up-light-skin-tone',
              id: 'antimagnuss',
            },
            score: 0,
          },
          {
            user: { name: 'BlAcKcAt888', flair: 'smileys.smirking-face', id: 'blackcat888' },
            score: 0,
          },
        ],
      },
      {
        rank: 122,
        id: 'tarantoscacchi',
        score: 8,
        players: [
          { user: { name: 'gigitroso', flair: 'objects.crown', id: 'gigitroso' }, score: 4 },
          { user: { name: 'tecnochess', id: 'tecnochess' }, score: 4 },
        ],
      },
      {
        rank: 123,
        id: 'naq-nouvelle-aquitaine',
        score: 8,
        players: [
          {
            user: { name: 'Betcomcpiey', flair: 'travel-places.wooden-ship', id: 'betcomcpiey' },
            score: 8,
          },
        ],
      },
      {
        rank: 124,
        id: 'offical-gm-magnuscarlsen-fan-club',
        score: 7,
        players: [
          { user: { name: 'New_Life_07', id: 'new_life_07' }, score: 4 },
          { user: { name: 'olimpicos', flair: 'smileys.clown-face', id: 'olimpicos' }, score: 3 },
        ],
      },
      {
        rank: 125,
        id: 'chess-ille-et-vilaine35',
        score: 6,
        players: [
          { user: { name: 'Akshaj13', id: 'akshaj13' }, score: 6 },
          {
            user: {
              name: 'astroy-jo',
              flair: 'activity.lichess-blitz',
              patron: true,
              patronColor: 7,
              id: 'astroy-jo',
            },
            score: 0,
          },
          {
            user: {
              name: 'switcheur',
              flair: 'activity.lichess-variant-three-check',
              id: 'switcheur',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 126,
        id: 'study-group-one',
        score: 6,
        players: [
          { user: { name: 'Z919', id: 'z919' }, score: 6 },
          {
            user: { name: 'End_Game_Flame', flair: 'nature.chipmunk', id: 'end_game_flame' },
            score: 0,
          },
        ],
      },
      {
        rank: 127,
        id: 'djS4IDqL',
        score: 6,
        players: [{ user: { name: 'Alex1965111', id: 'alex1965111' }, score: 6 }],
      },
      {
        rank: 128,
        id: 'el-peon-electrico',
        score: 6,
        players: [
          { user: { name: 'LuisAlce', patron: true, patronColor: 10, id: 'luisalce' }, score: 6 },
        ],
      },
      {
        rank: 129,
        id: 'grand-master-ninja',
        score: 4,
        players: [
          { user: { name: 'Gojo11', flair: 'activity.chess-pawn', id: 'gojo11' }, score: 2 },
          { user: { name: 'EmaniJoshua', id: 'emanijoshua' }, score: 2 },
          {
            user: {
              name: 'StMichael1',
              title: 'CM',
              flair: 'people.ninja-medium-dark-skin-tone',
              id: 'stmichael1',
            },
            score: 0,
          },
          {
            user: { name: 'GokuIsBest1', flair: 'nature.high-voltage', id: 'gokuisbest1' },
            score: 0,
          },
          {
            user: {
              name: 'CHESS_LEGEND_PRO',
              flair: 'travel-places.automobile',
              id: 'chess_legend_pro',
            },
            score: 0,
          },
          {
            user: {
              name: 'ChessClassic_555',
              flair: 'objects.crossed-swords',
              id: 'chessclassic_555',
            },
            score: 0,
          },
          {
            user: { name: 'Ashvashan', flair: 'activity.1st-place-medal', id: 'ashvashan' },
            score: 0,
          },
          {
            user: { name: 'IWILLZERK', flair: 'activity.lichess-berserk', id: 'iwillzerk' },
            score: 0,
          },
          { user: { name: 'didiWilliam', flair: 'nature.whale', id: 'didiwilliam' }, score: 0 },
          {
            user: { name: 'Nikitosik1708', flair: 'activity.lichess-berserk', id: 'nikitosik1708' },
            score: 0,
          },
          {
            user: {
              name: 'So_Amazing',
              flair: 'activity.lichess-berserk',
              patron: true,
              patronColor: 3,
              id: 'so_amazing',
            },
            score: 0,
          },
          { user: { name: 'Stamatis3', flair: 'smileys.clown-face', id: 'stamatis3' }, score: 0 },
          { user: { name: 'LaKmindi', flair: 'objects.headphone', id: 'lakmindi' }, score: 0 },
          {
            user: { name: 'whaleTee', flair: 'activity.lichess-berserk', id: 'whaletee' },
            score: 0,
          },
          { user: { name: 'mrkn2011', flair: 'activity.lichess-blitz', id: 'mrkn2011' }, score: 0 },
          { user: { name: 'rabia-a', flair: 'nature.butterfly', id: 'rabia-a' }, score: 0 },
        ],
      },
      {
        rank: 130,
        id: 'chessstarsz-group',
        score: 4,
        players: [
          { user: { name: 'zeinabtaei', id: 'zeinabtaei' }, score: 4 },
          { user: { name: 'AriMarcopoulos', id: 'arimarcopoulos' }, score: 0 },
          {
            user: { name: 'TAHAVIP', flair: 'travel-places.building-construction', id: 'tahavip' },
            score: 0,
          },
          { user: { name: 'Reali', id: 'reali' }, score: 0 },
          { user: { name: 'Hamidhamid360', id: 'hamidhamid360' }, score: 0 },
          { user: { name: 'Behrooooooz', id: 'behrooooooz' }, score: 0 },
          { user: { name: 'sajjad_figo', id: 'sajjad_figo' }, score: 0 },
          { user: { name: 'Al1Shayanfar', id: 'al1shayanfar' }, score: 0 },
        ],
      },
      {
        rank: 131,
        id: 'bengal-tiger',
        score: 4,
        players: [
          { user: { name: 'Wadera33', flair: 'symbols.puzzle-racer', id: 'wadera33' }, score: 2 },
          { user: { name: 'Manomay2012', id: 'manomay2012' }, score: 2 },
          { user: { name: 'Seidenschnabel1', id: 'seidenschnabel1' }, score: 0 },
        ],
      },
      {
        rank: 132,
        id: 'indian-global-chess-club',
        score: 4,
        players: [
          { user: { name: 'Gocha778', id: 'gocha778' }, score: 4 },
          {
            user: { name: 'Aayushman2014', flair: 'objects.crown', id: 'aayushman2014' },
            score: 0,
          },
          { user: { name: 'sraychaudhury88', id: 'sraychaudhury88' }, score: 0 },
        ],
      },
      {
        rank: 133,
        id: 'national-chess-blasters',
        score: 4,
        players: [
          { user: { name: 'Gandalf_911', id: 'gandalf_911' }, score: 2 },
          { user: { name: 'Rus-777', id: 'rus-777' }, score: 2 },
          { user: { name: 'ahana_2016', id: 'ahana_2016' }, score: 0 },
        ],
      },
      {
        rank: 134,
        id: 'elite-outlaws-2000',
        score: 4,
        players: [
          { user: { name: 'Joshforthewin', id: 'joshforthewin' }, score: 4 },
          { user: { name: 'xtc15', flair: 'nature.shooting-star', id: 'xtc15' }, score: 0 },
        ],
      },
      {
        rank: 135,
        id: 'bmf-2',
        score: 4,
        players: [
          {
            user: {
              name: 'CapOuPasCap2',
              flair: 'activity.martial-arts-uniform',
              id: 'capoupascap2',
            },
            score: 4,
          },
          {
            user: {
              name: 'elpapadelospollitos1',
              flair: 'nature.milky-way',
              id: 'elpapadelospollitos1',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 136,
        id: 'alien-gambit-free-for-all',
        score: 4,
        players: [
          {
            user: { name: 'ahmed442005', flair: 'activity.chess-pawn', id: 'ahmed442005' },
            score: 4,
          },
        ],
      },
      {
        rank: 137,
        id: 'superchessvalera',
        score: 3,
        players: [
          {
            user: {
              name: 'Danilka_2016',
              flair: 'smileys.angry-face-with-horns',
              id: 'danilka_2016',
            },
            score: 3,
          },
          {
            user: { name: 'Valera2025', flair: 'symbols.python-logo', id: 'valera2025' },
            score: 0,
          },
        ],
      },
      {
        rank: 138,
        id: 'global-chess-federation',
        score: 2,
        players: [
          { user: { name: 'Dressz', flair: 'smileys.exploding-head', id: 'dressz' }, score: 2 },
          { user: { name: 'LeyendMaestro', id: 'leyendmaestro' }, score: 0 },
          {
            user: {
              name: 'ThiagoMarcel2025',
              flair: 'activity.lichess-bullet',
              id: 'thiagomarcel2025',
            },
            score: 0,
          },
          {
            user: {
              name: 'Santiago-Coronel',
              flair: 'symbols.move-brilliant',
              id: 'santiago-coronel',
            },
            score: 0,
          },
          {
            user: { name: 'ThiagoChessClub10', flair: 'nature.crocodile', id: 'thiagochessclub10' },
            score: 0,
          },
          { user: { name: 'tuberculosistubo', id: 'tuberculosistubo' }, score: 0 },
        ],
      },
      {
        rank: 139,
        id: 'rapid-80',
        score: 2,
        players: [
          {
            user: { name: 'Andraska', flair: 'travel-places.world-map', id: 'andraska' },
            score: 2,
          },
          {
            user: { name: 'kombinator02', flair: 'smileys.distorted-face', id: 'kombinator02' },
            score: 0,
          },
          {
            user: { name: 'Shach_i_mat17', flair: 'activity.chess', id: 'shach_i_mat17' },
            score: 0,
          },
          { user: { name: 'Dimatarasov22012014', id: 'dimatarasov22012014' }, score: 0 },
        ],
      },
      {
        rank: 140,
        id: 'four-pawns',
        score: 2,
        players: [
          { user: { name: 'Kobe71', flair: 'objects.bar-chart', id: 'kobe71' }, score: 2 },
          { user: { name: 'Ogro11', flair: 'symbols.python-logo', id: 'ogro11' }, score: 0 },
        ],
      },
      {
        rank: 141,
        id: 'stormax-champions',
        score: 2,
        players: [
          {
            user: {
              name: 'Dameviolette580',
              flair: 'smileys.face-blowing-a-kiss-blob',
              id: 'dameviolette580',
            },
            score: 2,
          },
          {
            user: { name: 'Thunder_Stormax', flair: 'nature.high-voltage', id: 'thunder_stormax' },
            score: 0,
          },
        ],
      },
      {
        rank: 142,
        id: 'story-writers-team',
        score: 2,
        players: [
          {
            user: {
              name: 'WildWizard',
              flair: 'nature.baby-chick',
              patron: true,
              patronColor: 5,
              id: 'wildwizard',
            },
            score: 2,
          },
          { user: { name: 'srinikamathur', id: 'srinikamathur' }, score: 0 },
        ],
      },
      {
        rank: 143,
        id: 'lichtdesdunkeln',
        score: 2,
        players: [
          {
            user: { name: 'lichtdesdunkeln', flair: 'nature.sun', id: 'lichtdesdunkeln' },
            score: 2,
          },
        ],
      },
      {
        rank: 144,
        id: 'aravs-ultimate-team',
        score: 2,
        players: [
          {
            user: {
              name: 'LittleChessFriend',
              flair: 'smileys.alien-monster',
              id: 'littlechessfriend',
            },
            score: 2,
          },
        ],
      },
      {
        rank: 145,
        id: 'edmonio--friends',
        score: 2,
        players: [{ user: { name: 'ajanashia3', id: 'ajanashia3' }, score: 2 }],
      },
      {
        rank: 146,
        id: 'award-champions',
        score: 2,
        players: [
          {
            user: { name: 'vrushu', flair: 'activity.lichess-ultrabullet', id: 'vrushu' },
            score: 2,
          },
        ],
      },
      {
        rank: 147,
        id: 'tyyymin',
        score: 0,
        players: [
          {
            user: { name: 'shahmatist15000', flair: 'symbols.zzz', id: 'shahmatist15000' },
            score: 0,
          },
          {
            user: { name: 'rudra_111', flair: 'smileys.smiling-face-with-halo', id: 'rudra_111' },
            score: 0,
          },
          {
            user: { name: 'learningchess6', flair: 'nature.shooting-star', id: 'learningchess6' },
            score: 0,
          },
          {
            user: { name: 'MIKROBIK199', flair: 'smileys.woozy-face', id: 'mikrobik199' },
            score: 0,
          },
          {
            user: { name: 'Smailllll', flair: 'objects.rescue-workers-helmet', id: 'smailllll' },
            score: 0,
          },
        ],
      },
      {
        rank: 148,
        id: 'chess-hummer',
        score: 0,
        players: [
          {
            user: {
              name: 'i_Am_An_Unknown_Play',
              flair: 'nature.shark',
              id: 'i_am_an_unknown_play',
            },
            score: 0,
          },
          { user: { name: 'kkaleks', flair: 'objects.gem-stone', id: 'kkaleks' }, score: 0 },
          { user: { name: 'akguru', flair: 'objects.crown', id: 'akguru' }, score: 0 },
        ],
      },
      {
        rank: 149,
        id: 'ar4asd1s-team',
        score: 0,
        players: [
          {
            user: { name: 'VaArAvKrIsHnNa', flair: 'nature.wing', id: 'vaaravkrishnna' },
            score: 0,
          },
          {
            user: { name: 'Ar4Asd1_Chess', flair: 'smileys.alien', id: 'ar4asd1_chess' },
            score: 0,
          },
          { user: { name: 'kumuDan', flair: 'people.ninja', id: 'kumudan' }, score: 0 },
          { user: { name: 'Black_Esi', id: 'black_esi' }, score: 0 },
        ],
      },
      {
        rank: 150,
        id: 'berserking_kings',
        score: 0,
        players: [
          {
            user: {
              name: 'vjc06',
              flair: 'activity.crystal-ball',
              patron: true,
              patronColor: 6,
              id: 'vjc06',
            },
            score: 0,
          },
          {
            user: {
              name: 'Ihavenousername20',
              flair: 'people.backhand-index-pointing-up-dark-skin-tone',
              id: 'ihavenousername20',
            },
            score: 0,
          },
          {
            user: { name: 'StefanoCarpio', flair: 'activity.lichess-bullet', id: 'stefanocarpio' },
            score: 0,
          },
        ],
      },
      {
        rank: 151,
        id: 'muhtesem',
        score: 0,
        players: [
          { user: { name: 'metehan26', flair: 'smileys.clown-face', id: 'metehan26' }, score: 0 },
          {
            user: { name: 'OnUr5213', flair: 'activity.lichess-classical', id: 'onur5213' },
            score: 0,
          },
          { user: { name: 'Onur4423', flair: 'symbols.move-good', id: 'onur4423' }, score: 0 },
        ],
      },
      {
        rank: 152,
        id: 'greece-chess',
        score: 0,
        players: [
          {
            user: {
              name: 'Mystery_chessgame',
              flair: 'activity.lichess-blitz',
              id: 'mystery_chessgame',
            },
            score: 0,
          },
          {
            user: { name: 'PumucklGerman', flair: 'activity.trophy', id: 'pumucklgerman' },
            score: 0,
          },
        ],
      },
      {
        rank: 153,
        id: 'gametime',
        score: 0,
        players: [
          { user: { name: 'EnormousZebra', id: 'enormouszebra' }, score: 0 },
          {
            user: {
              name: 'TraveledKnight',
              flair: 'symbols.linux-tux-penguin',
              id: 'traveledknight',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 154,
        id: 'QqTfWXXR',
        score: 0,
        players: [
          {
            user: { name: 'Hanter-2011', flair: 'smileys.cold-face', id: 'hanter-2011' },
            score: 0,
          },
          { user: { name: 'BUS_MAGNUS_1', flair: 'nature.fire', id: 'bus_magnus_1' }, score: 0 },
        ],
      },
      {
        rank: 155,
        id: '-world-chess-lovers-',
        score: 0,
        players: [
          {
            user: {
              name: 'Vinit_Fischer321',
              flair: 'people.prince-light-skin-tone',
              id: 'vinit_fischer321',
            },
            score: 0,
          },
          {
            user: { name: 'code_98', flair: 'activity.lichess-variant-atomic', id: 'code_98' },
            score: 0,
          },
        ],
      },
      {
        rank: 156,
        id: 'checkmate-society',
        score: 0,
        players: [
          {
            user: { name: 'Danilovich45', flair: 'symbols.puzzle-storm', id: 'danilovich45' },
            score: 0,
          },
          {
            user: {
              name: 'AdhilLikesSoup',
              flair: 'objects.money-with-wings',
              id: 'adhillikessoup',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 157,
        id: 'terrific-titans',
        score: 0,
        players: [
          {
            user: {
              name: 'Adithyaedayillam',
              flair: 'nature.glowing-star',
              id: 'adithyaedayillam',
            },
            score: 0,
          },
          { user: { name: 'writersblock19', id: 'writersblock19' }, score: 0 },
        ],
      },
      {
        rank: 158,
        id: 'LDLQw0zg',
        score: 0,
        players: [
          {
            user: {
              name: 'IgorMizinov',
              title: 'FM',
              flair: 'objects.graduation-cap',
              id: 'igormizinov',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 159,
        id: 'falconf7-club',
        score: 0,
        players: [
          { user: { name: 'falconf7', flair: 'objects.crossed-swords', id: 'falconf7' }, score: 0 },
        ],
      },
      {
        rank: 160,
        id: 'artek-2-0',
        score: 0,
        players: [{ user: { name: 'Gleb-888', flair: 'nature.goose', id: 'gleb-888' }, score: 0 }],
      },
      {
        rank: 161,
        id: '9wZXpVmn',
        score: 0,
        players: [
          {
            user: { name: 'anotoliy_karpov', flair: 'nature.hedgehog', id: 'anotoliy_karpov' },
            score: 0,
          },
        ],
      },
      {
        rank: 162,
        id: '6d-chesseract',
        score: 0,
        players: [
          {
            user: {
              name: 'penguinburgerking',
              flair: 'symbols.linux-tux-penguin',
              id: 'penguinburgerking',
            },
            score: 0,
          },
        ],
      },
      {
        rank: 163,
        id: 'super-monster-knights',
        score: 0,
        players: [
          {
            user: { name: 'Fritz404', flair: 'activity.lichess-berserk', id: 'fritz404' },
            score: 0,
          },
        ],
      },
      {
        rank: 164,
        id: 'XncGRlEr',
        score: 0,
        players: [
          { user: { name: 'vlobov', flair: 'smileys.distorted-face', id: 'vlobov' }, score: 0 },
        ],
      },
      {
        rank: 165,
        id: 'learn-chess-and-play-for-fun',
        score: 0,
        players: [
          {
            user: { name: 'Vram_Sargisyan11', flair: 'smileys.ghost', id: 'vram_sargisyan11' },
            score: 0,
          },
        ],
      },
      {
        rank: 166,
        id: 'gikopianogikopia--roham_13912011-carlsen_magnus3-friends',
        score: 0,
        players: [
          {
            user: { name: 'Gikopiano', flair: 'smileys.alien-monster', id: 'gikopiano' },
            score: 0,
          },
        ],
      },
      {
        rank: 167,
        id: 'mir-sultan-chess-academy',
        score: 0,
        players: [{ user: { name: 'itxSMG', flair: 'objects.gem-stone', id: 'itxsmg' }, score: 0 }],
      },
      {
        rank: 168,
        id: 'thoufeesid',
        score: 0,
        players: [{ user: { name: 'shadow1122', id: 'shadow1122' }, score: 0 }],
      },
      {
        rank: 169,
        id: '------chess-is-for-those-who-love-it',
        score: 0,
        players: [{ user: { name: 'Mr_Gri17', id: 'mr_gri17' }, score: 0 }],
      },
      {
        rank: 170,
        id: 'the-royal-empire',
        score: 0,
        players: [
          {
            user: { name: 'OLLiEparker', flair: 'food-drink.banana', id: 'ollieparker' },
            score: 0,
          },
        ],
      },
      {
        rank: 171,
        id: 'vNjIUaQm',
        score: 0,
        players: [
          {
            user: { name: 'GerzoK_0105', flair: 'symbols.black-flag', id: 'gerzok_0105' },
            score: 0,
          },
        ],
      },
      {
        rank: 172,
        id: 'gkr_gabriel--friends',
        score: 0,
        players: [
          { user: { name: 'GKR_gabriel', flair: 'nature.comet', id: 'gkr_gabriel' }, score: 0 },
        ],
      },
      {
        rank: 173,
        id: 'think',
        score: 0,
        players: [{ user: { name: 'cumulus200', id: 'cumulus200' }, score: 0 }],
      },
      { rank: 174, id: 'neighbor-of-magnus-carlsen-fan-club', score: 0, players: [] },
      { rank: 175, id: 'knights-of-the-gambit', score: 0, players: [] },
      { rank: 176, id: 'daily-tournaments-swiss-and-arena', score: 0, players: [] },
      { rank: 177, id: 'SZhfGcEe', score: 0, players: [] },
      { rank: 178, id: 'ikasbidea-ipi-ikastola', score: 0, players: [] },
      { rank: 179, id: 'abeer-loves-chess', score: 0, players: [] },
      { rank: 180, id: 'no-war--only-peace', score: 0, players: [] },
      { rank: 181, id: 'fairchess_on_youtube', score: 0, players: [] },
      { rank: 182, id: '3aGbUZNh', score: 0, players: [] },
      { rank: 183, id: 'chessnode', score: 0, players: [] },
      { rank: 184, id: 'the-chess-wizards', score: 0, players: [] },
      { rank: 185, id: '64-kings-army', score: 0, players: [] },
      { rank: 186, id: 'tdIrKKIl', score: 0, players: [] },
      { rank: 187, id: 'iloilo-philippines-friendly-chess-club', score: 0, players: [] },
      { rank: 188, id: 'kivi-chess', score: 0, players: [] },
      { rank: 189, id: 'chessy-chess', score: 0, players: [] },
      { rank: 190, id: 'kumudan-123', score: 0, players: [] },
    ],
  },
}
export const ArenasGetTournamentsCreatedByUserJsonExample = {
  value: {
    id: 'LojvlQOo',
    createdBy: 'natebrady23',
    system: 'arena',
    minutes: 60,
    clock: { limit: 300, increment: 3 },
    rated: false,
    fullName: 'Return of the BBB No. 140 Arena',
    nbPlayers: 12,
    variant: { key: 'standard', short: 'Std', name: 'Standard' },
    startsAt: 1762914600000,
    finishesAt: 1762918200000,
    status: 30,
    perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
    teamMember: 'bradys-blunder-buddies',
    winner: {
      name: 'Mennonite',
      flair: 'objects.closed-mailbox-with-raised-flag',
      patron: true,
      patronColor: 6,
      id: 'mennonite',
    },
  },
}
export const ArenasGetTournamentsPlayedByUserJsonExample = {
  value: {
    tournament: {
      id: 'HRNeqiBb',
      createdBy: 'taketaketakeapp',
      system: 'arena',
      minutes: 120,
      clock: { limit: 180, increment: 0 },
      rated: false,
      fullName: 'TTT Test Arena',
      nbPlayers: 112,
      variant: { key: 'standard', short: 'Std', name: 'Standard' },
      startsAt: 1790877600000,
      finishesAt: 1790884800000,
      status: 30,
      perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
    },
    player: { games: 3, score: 2, rank: 68 },
  },
}
export const SwissCreateSwissJsonExample = {
  value: {
    id: 'nogQS8kw',
    createdBy: 'mary',
    startsAt: '2026-10-26T23:52:41.347966Z',
    name: 'Weekly Swiss',
    clock: { limit: 300, increment: 0 },
    variant: 'standard',
    round: 0,
    nbRounds: 5,
    nbPlayers: 0,
    nbOngoing: 0,
    status: 'created',
    nextRound: { at: '2026-10-26T23:52:41.347952Z', in: 600 },
    verdicts: { list: [], accepted: true },
    rated: true,
  },
}
export const SwissGetSwissJsonExample = {
  value: {
    id: 'YxwjQGYu',
    createdBy: 'lichess',
    startsAt: '2026-09-19T08:30:00Z',
    name: 'Classical Increment',
    clock: { limit: 1500, increment: 3 },
    variant: 'standard',
    round: 5,
    nbRounds: 5,
    nbPlayers: 39,
    nbOngoing: 0,
    status: 'finished',
    verdicts: {
      list: [
        { condition: '≥ 5 rated Classical games', verdict: 'ok' },
        { condition: 'Play your games', verdict: 'ok' },
      ],
      accepted: true,
    },
    rated: true,
    stats: {
      games: 36,
      whiteWins: 34,
      blackWins: 32,
      draws: 6,
      byes: 3,
      absences: 101,
      averageRating: 1662,
    },
  },
}
export const SwissUpdateSwissJsonExample = {
  value: {
    id: 'nogQS8kw',
    createdBy: 'mary',
    startsAt: '2026-10-26T23:52:41.347Z',
    name: 'Weekly Swiss 2',
    clock: { limit: 300, increment: 0 },
    variant: 'standard',
    round: 0,
    nbRounds: 5,
    nbPlayers: 0,
    nbOngoing: 0,
    status: 'created',
    nextRound: { at: '2026-10-26T23:52:41.347Z', in: 600 },
    verdicts: { list: [], accepted: true },
    rated: true,
  },
}
export const SwissJoinSwissJsonExample = { value: { ok: true } }
export const SwissWithdrawFromSwissJsonExample = { value: { ok: true } }
export const SwissTerminateSwissJsonExample = { value: { ok: true } }
export const SwissExportTrfOfSwissTxtExample = {
  value:
    '012 Classical Increment\n022 https://lichess.org/swiss/YxwjQGYu\n032 Lichess\n042 Sep 19, 2026\n052 Sep 19, 2026\n062 39\n092 Individual: Swiss-System\n102 https://lichess.org/swiss\nXXR 5\nXXC black1\n001    1       aivarsskuja                      2196                             2.0         18 b 1    10 w 1     3 b 0    11 w 0    39 b 0\n001    2       fritzvonstein                    2128                             3.5         23 b 1    17 w 1     6 b =     3 w 1         -\n001    3       eduardoquinto357                 2123                             3.0         19 w 1     8 b 1     1 w 1     2 b 0         -\n001    4       fussballfater                    2077                             0.5              H         -         -         -         -\n001    5       jos2345003                       2051                             1.5              H    16 b 1         -         -         -\n001    6       alaearrabbat                     1962                             3.0              H    20 b 1     2 w =    19 b 0         U\n001    7       chessninja4444                   1958                             1.5         24 w 1    13 b =         -         -         -\n001    8       simon2100                        1939                             1.0         28 b 1     3 w 0         -         -         -\n001    9       vl2014                           1934                             0.5              H         -         -         -         -\n001   10       alex11star                       1919                             1.0         32 w 1     1 b 0         -         -         -\n001   11       ali20551                         1918                             4.5              H    31 w 1    23 b 1     1 b 1    19 w 1\n001   12       nonoymanuel                      1917                             1.5              H    29 b 1         -         -         -\n001   13       bocholt                          1908                             1.5         35 b 1     7 w =         -         -         -\n001   14       aslanliosman10                   1884                             1.0         36 w 1         -         -         -         -\n001   15       sh1395                           1866                             1.5              H         -    27 w 1         -         -\n001   16       osmanbabapiro10                  1862                             1.0         37 b 1     5 w 0         -         -         -\n001   17       gospel_of_nazareth               1833                             1.0         38 w 1     2 b 0         -         -         -\n001   18       crimson_crane                    1826                             0.0          1 w 0         -         -         -         -\n001   19       aleksandr2412                    1825                             3.0          3 b 0    33 w 1    37 b 1     6 w 1    11 b 0\n001   20       samvin2220                       1779                             0.5              H     6 w 0         -         -         -\n001   21       cidoux                           1758                             3.5              H         -    33 b 1    29 w 1    25 b 1\n001   22       gevorayvazyan                    1701                             0.5              H         -         -         -         -\n001   23       dreamspeople                     1695                             1.0          2 w 0    36 b 1    11 w 0         -         -\n001   24       iliouiliou13                     1664                             0.0          7 b 0         -         -         -         -\n001   25       a21686697                        1650                             2.0              H         -    39 w 1    33 b =    21 w 0\n001   26       aadvik101118                     1566                             0.5              H         -         -         -         -\n001   27       like215                          1556                             0.5              H         -    15 b 0         -         -\n001   28       danilagrabov2016                 1514                             0.0          8 w 0         -         -         -         -\n001   29       oduvantarakan                    1407                             1.5              H    12 w 0         U    21 b 0         -\n001   30       briilliantsacrifices             1393                             0.5              H         -         -         -         -\n001   31       davud_mustafayev                 1375                             0.5              H    11 b 0         -         -         -\n001   32       mandarlagad                      1318                             0.0         10 b 0    37 w 0         -         -         -\n001   33       riadanicaaa                      1299                             1.0              H    19 b 0    21 w 0    25 w =         -\n001   34       rajbirbhattacharjee              1137                             0.5              H         -         -         -         -\n001   35       lithinsalian                     1088                             0.0         13 w 0         -         -         -         -\n001   36       aahirrotha_2017                  1073                             0.0         14 b 0    23 w 0         -         -         -\n001   37       gradinarumc                      1003                             1.0         16 w 0    32 b 1    19 w 0         -         -\n001   38       akki-2803                         900                             0.0         17 b 0         -         -         -         -\n001   39       mariia_2015_mariia                853                             2.5              H         -    25 b 0         U     1 w 1\n',
}
export const SwissExportGamesOfSwissPgnExample = {
  value:
    '[Event "Classical Increment"]\n[Site "https://lichess.org/game/OsGgJSyo"]\n[Date "2026.09.19"]\n[Round "-"]\n[White "aslanliosman10"]\n[Black "AahirRotha_2017"]\n[Result "1-0"]\n[GameId "OsGgJSyo"]\n[UTCDate "2026.09.19"]\n[UTCTime "08:30:00"]\n[WhiteElo "1884"]\n[BlackElo "1073"]\n[WhiteRatingDiff "+0"]\n[BlackRatingDiff "-1"]\n[Variant "Standard"]\n[TimeControl "1500+3"]\n[Termination "Normal"]\n\n1. d4 e5 2. dxe5 Nc6 3. Nf3 d5 4. exd6 cxd6 1-0\n',
}
export const SwissExportGamesOfSwissJsonExample = {
  value: {
    id: 'OsGgJSyo',
    rated: true,
    variant: 'standard',
    speed: 'classical',
    perf: 'classical',
    createdAt: 1789806600828,
    lastMoveAt: 1789806631913,
    status: 'resign',
    source: 'swiss',
    players: {
      white: {
        user: {
          name: 'aslanliosman10',
          flair: 'smileys.smiling-face-with-sunglasses',
          id: 'aslanliosman10',
        },
        rating: 1884,
        ratingDiff: 0,
      },
      black: {
        user: { name: 'AahirRotha_2017', id: 'aahirrotha_2017' },
        rating: 1073,
        ratingDiff: -1,
      },
    },
    winner: 'white',
    opening: { eco: 'A40', name: 'Englund Gambit', ply: 2 },
    moves: 'd4 e5 dxe5 Nc6 Nf3 d5 exd6 cxd6',
    swissTour: { id: 'YxwjQGYu' },
    clock: { initial: 1500, increment: 3, totalTime: 1620 },
    division: {},
  },
}
export const SwissGetResultsOfSwissJsonExample = {
  value: {
    rank: 1,
    points: 4.5,
    tieBreak: 6.5,
    rating: 1918,
    username: 'ali20551',
    performance: 2272,
  },
}
export const TeamsGetTeamSwissTournamentsJsonExample = {
  value: {
    id: 'f6P3a60W',
    createdBy: 'lichess',
    startsAt: '2026-10-29T23:30:00Z',
    name: 'Rapid Increment',
    clock: { limit: 480, increment: 2 },
    variant: 'standard',
    round: 0,
    nbRounds: 7,
    nbPlayers: 0,
    nbOngoing: 0,
    status: 'created',
    nextRound: { at: '2026-10-29T23:30:00Z', in: 258438 },
    verdicts: {
      list: [
        { condition: '≥ 8 rated Rapid games', verdict: 'ok' },
        { condition: 'Play your games', verdict: 'ok' },
      ],
      accepted: true,
    },
    rated: true,
  },
}
export const StudiesExportOneChapterOfStudyPgnExample = {
  value:
    '[Event "Opera game"]\n[Date "2026.10.26"]\n[White "Paul Morphy"]\n[Black "Duke Karl / Count Isouard"]\n[Result "1-0"]\n[Variant "Standard"]\n[ECO "C41"]\n[Opening "Philidor Defense"]\n[StudyName "Example study"]\n[ChapterName "Paul Morphy - Duke Karl / Count Isouard"]\n[ChapterURL "https://lichess.org/study/keq5vaIF/dLpkgwla"]\n[Annotator "https://lichess.org/@/Bobby"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:40"]\n\n1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# { 1-0 White wins. } 1-0\n',
}
export const StudiesExportAllChaptersOfStudyPgnExample = {
  value:
    '[Event "Example study: Chapter 1"]\n[Date "2026.10.26"]\n[Result "*"]\n[Variant "Standard"]\n[ECO "?"]\n[Opening "?"]\n[StudyName "Example study"]\n[ChapterName "Chapter 1"]\n[ChapterURL "https://lichess.org/study/keq5vaIF/oT4Ug6F7"]\n[Annotator "https://lichess.org/@/Bobby"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:40"]\n\n *\n\n\n[Event "Opera game"]\n[Date "2026.10.26"]\n[White "Paul Morphy"]\n[Black "Duke Karl / Count Isouard"]\n[Result "1-0"]\n[Variant "Standard"]\n[ECO "C41"]\n[Opening "Philidor Defense"]\n[StudyName "Example study"]\n[ChapterName "Paul Morphy - Duke Karl / Count Isouard"]\n[ChapterURL "https://lichess.org/study/keq5vaIF/dLpkgwla"]\n[Annotator "https://lichess.org/@/Bobby"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:40"]\n\n1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# { 1-0 White wins. } 1-0\n\n\n[Event "Scholar\'s mate"]\n[Date "2026.10.26"]\n[White "Alice"]\n[Black "Bob"]\n[Result "1-0"]\n[Variant "Standard"]\n[ECO "C23"]\n[Opening "Bishop\'s Opening"]\n[StudyName "Example study"]\n[ChapterName "Alice - Bob"]\n[ChapterURL "https://lichess.org/study/keq5vaIF/lIlpub3T"]\n[Annotator "https://lichess.org/@/Bobby"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:40"]\n\n1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# { 1-0 White wins. } 1-0\n',
}
export const StudiesCreateStudyJsonExample = { value: { id: 'keq5vaIF' } }
export const StudiesImportPgnIntoStudyJsonExample = {
  value: {
    chapters: [
      {
        id: 'dLpkgwla',
        name: 'Paul Morphy - Duke Karl / Count Isouard',
        players: [{ name: 'Paul Morphy' }, { name: 'Duke Karl / Count Isouard' }],
        status: '1-0',
      },
      {
        id: 'lIlpub3T',
        name: 'Alice - Bob',
        players: [{ name: 'Alice' }, { name: 'Bob' }],
        status: '1-0',
      },
    ],
    error: null,
  },
}
export const StudiesExportAllStudiesOfUserPgnExample = {
  value:
    '[Event "Example study: Chapter 1"]\n[Date "2026.10.26"]\n[Result "*"]\n[Variant "Standard"]\n[ECO "?"]\n[Opening "?"]\n[StudyName "Example study"]\n[ChapterName "Chapter 1"]\n[ChapterURL "https://lichess.org/study/keq5vaIF/oT4Ug6F7"]\n[Annotator "https://lichess.org/@/Bobby"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:40"]\n\n *\n',
}
export const StudiesListStudiesOfUserJsonExample = {
  value: {
    id: 'keq5vaIF',
    name: 'Example study',
    createdAt: 1793058160478,
    updatedAt: 1793058160499,
    topics: ['Broadcast'],
  },
}
export const BroadcastsGetOfficialBroadcastsJsonExample = {
  value: {
    tour: {
      id: 'EUHb3ssn',
      name: 'Knight Invitational',
      slug: 'knight-invitational',
      info: {},
      createdAt: 1793058153135,
      url: 'https://lichess.org/broadcast/knight-invitational/EUHb3ssn',
      tier: 5,
      dates: [1793058153233],
    },
    rounds: [
      {
        id: 'iowmwRpS',
        name: 'Round 1',
        slug: 'round-1',
        ongoing: true,
        startsAt: 1793061753147,
        url: 'https://lichess.org/broadcast/knight-invitational/round-1/iowmwRpS',
      },
      {
        id: 'kNbB28Pr',
        name: 'Round 2',
        slug: 'round-2',
        ongoing: true,
        startsAt: 1793065353147,
        url: 'https://lichess.org/broadcast/knight-invitational/round-2/kNbB28Pr',
      },
      {
        id: 'QSsvCuOD',
        name: 'Round 3',
        slug: 'round-3',
        ongoing: true,
        startsAt: 1793068953147,
        url: 'https://lichess.org/broadcast/knight-invitational/round-3/QSsvCuOD',
      },
      {
        id: '4O3WIBf0',
        name: 'Final Round',
        slug: 'final-round',
        ongoing: true,
        startsAt: 1793058153233,
        url: 'https://lichess.org/broadcast/knight-invitational/final-round/4O3WIBf0',
      },
    ],
    defaultRoundId: 'iowmwRpS',
  },
}
export const BroadcastsGetPaginatedToBroadcastPreviewsJsonExample = {
  value: {
    active: [
      {
        tour: {
          id: 'EUHb3ssn',
          name: 'Knight Invitational',
          slug: 'knight-invitational',
          info: {},
          createdAt: 1793058153135,
          url: 'https://lichess.org/broadcast/knight-invitational/EUHb3ssn',
          tier: 5,
          dates: [1793058153233],
        },
        round: {
          id: 'iowmwRpS',
          name: 'Round 1',
          slug: 'round-1',
          ongoing: true,
          startsAt: 1793061753147,
          url: 'https://lichess.org/broadcast/knight-invitational/round-1/iowmwRpS',
        },
      },
    ],
    upcoming: [],
    past: {
      currentPage: 1,
      maxPerPage: 24,
      currentPageResults: [],
      previousPage: null,
      nextPage: null,
    },
  },
}
export const BroadcastsGetBroadcastsCreatedByUserJsonExample = {
  value: {
    currentPage: 1,
    maxPerPage: 24,
    currentPageResults: [
      {
        tour: {
          id: 'g7Xg9kgZ',
          name: "Bobby's Tournament",
          slug: 'bobbys-tournament',
          info: { format: '5-round Swiss', location: 'Chess Club' },
          createdAt: 1793058153334,
          url: 'https://lichess.org/broadcast/bobbys-tournament/g7Xg9kgZ',
          communityOwner: { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby' },
        },
      },
    ],
    previousPage: null,
    nextPage: null,
    nbResults: 1,
    nbPages: 1,
  },
}
export const BroadcastsSearchBroadcastsJsonExample = {
  value: {
    currentPage: 1,
    maxPerPage: 24,
    currentPageResults: [
      {
        tour: {
          id: 'EUHb3ssn',
          name: 'Knight Invitational',
          slug: 'knight-invitational',
          info: {},
          createdAt: 1793058153135,
          url: 'https://lichess.org/broadcast/knight-invitational/EUHb3ssn',
          tier: 5,
          dates: [1793058153233],
        },
        round: {
          id: 'iowmwRpS',
          name: 'Round 1',
          slug: 'round-1',
          ongoing: true,
          startsAt: 1793061753147,
          url: 'https://lichess.org/broadcast/knight-invitational/round-1/iowmwRpS',
        },
      },
    ],
    previousPage: null,
    nextPage: null,
  },
}
export const BroadcastsCreateBroadcastTournamentJsonExample = {
  value: {
    tour: {
      id: 'EUHb3ssn',
      name: 'Knight Invitational',
      slug: 'knight-invitational',
      info: {},
      createdAt: 1793058153135,
      url: 'https://lichess.org/broadcast/knight-invitational/EUHb3ssn',
      tier: 5,
    },
    rounds: [],
  },
}
export const BroadcastsGetBroadcastTournamentJsonExample = {
  value: {
    tour: {
      id: 'EUHb3ssn',
      name: 'Knight Invitational',
      slug: 'knight-invitational',
      info: {},
      createdAt: 1793058153135,
      url: 'https://lichess.org/broadcast/knight-invitational/EUHb3ssn',
      tier: 5,
      dates: [1793058153233],
    },
    rounds: [
      {
        id: 'iowmwRpS',
        name: 'Round 1',
        slug: 'round-1',
        ongoing: true,
        startsAt: 1793061753147,
        url: 'https://lichess.org/broadcast/knight-invitational/round-1/iowmwRpS',
      },
      {
        id: 'kNbB28Pr',
        name: 'Round 2',
        slug: 'round-2',
        ongoing: true,
        startsAt: 1793065353147,
        url: 'https://lichess.org/broadcast/knight-invitational/round-2/kNbB28Pr',
      },
      {
        id: 'QSsvCuOD',
        name: 'Round 3',
        slug: 'round-3',
        ongoing: true,
        startsAt: 1793068953147,
        url: 'https://lichess.org/broadcast/knight-invitational/round-3/QSsvCuOD',
      },
      {
        id: '4O3WIBf0',
        name: 'Final Round',
        slug: 'final-round',
        ongoing: true,
        startsAt: 1793058153233,
        url: 'https://lichess.org/broadcast/knight-invitational/final-round/4O3WIBf0',
      },
    ],
    defaultRoundId: 'iowmwRpS',
    photos: {},
  },
}
export const BroadcastsGetPlayersOfBroadcastTournamentJsonExample = {
  value: [
    { name: 'Player 1', fideId: 123, played: 0, rank: 1 },
    { name: 'Player 2', fideId: 456, played: 0, rank: 2 },
    { name: 'Player 3', played: 0, rank: 3 },
    { name: 'Player 4', played: 0, rank: 4 },
  ],
}
export const BroadcastsGetPlayerJsonExample = {
  value: {
    name: 'Player 1',
    fideId: 123,
    played: 0,
    rank: 1,
    games: [
      {
        round: '4O3WIBf0',
        id: 'EMXEn9YN',
        opponent: { name: 'Player 2', fideId: 456 },
        color: 'white',
        fideTC: 'standard',
        ongoing: true,
      },
    ],
  },
}
export const BroadcastsGetTeamLeaderboardOfBroadcastTournamentJsonExample = {
  value: [
    {
      name: 'SC Viernheim',
      mp: 30,
      gp: 81.5,
      matches: [
        { roundId: 'SY7G4X9F', opponent: 'SF Berlin', points: '1', mp: 2, gp: 5.5 },
        { roundId: '20EKKqrN', opponent: 'USV TU Dresden', points: '1', mp: 2, gp: 6 },
        { roundId: 'IZZCW7IG', opponent: 'MSA Zugzwang', points: '1', mp: 2, gp: 6.5 },
        { roundId: 'Woyg2kpP', opponent: 'Schachfreunde Deizisau', points: '1', mp: 2, gp: 6 },
        { roundId: 'AlyVP7Tj', opponent: 'FC St. Pauli', points: '1', mp: 2, gp: 5 },
        { roundId: 'SR1eddMe', opponent: 'Hamburger SK', points: '1', mp: 2, gp: 6 },
        { roundId: 'nRVdmVdP', opponent: 'SG Solingen', points: '1', mp: 2, gp: 4.5 },
        { roundId: '2hgbLbso', opponent: 'Düsseldorfer SK', points: '1', mp: 2, gp: 6.5 },
        { roundId: 'sFQV1IzK', opponent: 'SV Werder Bremen', points: '1', mp: 2, gp: 5 },
        { roundId: 'Bdt8QSfZ', opponent: 'SK Kirchweyhe', points: '1', mp: 2, gp: 4.5 },
        { roundId: 'S36EWgjP', opponent: 'FC Bayern München', points: '1', mp: 2, gp: 5.5 },
        { roundId: 'rbWGGERo', opponent: 'SV Deggendorf', points: '1', mp: 2, gp: 7 },
        { roundId: 'zWMovFNV', opponent: 'Sfr. Wolfhagen', points: '1', mp: 2, gp: 4.5 },
        { roundId: 'mieKCI3h', opponent: 'OSG Baden-Baden', points: '1', mp: 2, gp: 4.5 },
        { roundId: 'b3vTBS4R', opponent: 'SC Heimbach-Weis-Neuwied', points: '1', mp: 2, gp: 4.5 },
      ],
      players: [
        {
          name: 'Wagner, Dennis',
          title: 'GM',
          rating: 2608,
          fideId: 24650684,
          team: 'SC Viernheim',
          fed: 'GER',
          played: 14,
          score: 9.5,
        },
        {
          name: 'Korobov, Anton',
          title: 'GM',
          rating: 2616,
          fideId: 14105730,
          team: 'SC Viernheim',
          fed: 'UKR',
          played: 8,
          score: 5,
        },
        {
          name: 'Erdogmus, Yagiz Kaan',
          title: 'GM',
          rating: 2646,
          fideId: 44599790,
          team: 'SC Viernheim',
          fed: 'TUR',
          played: 4,
          score: 1.5,
        },
        {
          name: 'Kovalenko, Igor',
          title: 'GM',
          rating: 2682,
          fideId: 14117908,
          team: 'SC Viernheim',
          fed: 'UKR',
          played: 2,
          score: 2,
        },
        {
          name: 'Maghsoodloo, Parham',
          title: 'GM',
          rating: 2708,
          fideId: 12539929,
          team: 'SC Viernheim',
          fed: 'IRI',
          played: 7,
          score: 4.5,
        },
        {
          name: 'Duda, Jan-Krzysztof',
          title: 'GM',
          rating: 2729,
          fideId: 1170546,
          team: 'SC Viernheim',
          fed: 'POL',
          played: 8,
          score: 6,
        },
        {
          name: 'Wagner, Dinara',
          title: 'IM',
          rating: 2404,
          fideId: 24157570,
          team: 'SC Viernheim',
          fed: 'GER',
          played: 6,
          score: 3,
        },
        {
          name: 'Mamedyarov, Shakhriyar',
          title: 'GM',
          rating: 2730,
          fideId: 13401319,
          team: 'SC Viernheim',
          fed: 'AZE',
          played: 11,
          score: 7,
        },
        {
          name: 'Sydykov, Bayastan',
          title: 'FM',
          rating: 2388,
          fideId: 13829610,
          team: 'SC Viernheim',
          fed: 'KGZ',
          played: 2,
          score: 1.5,
        },
        {
          name: 'Sarana, Alexey',
          title: 'GM',
          rating: 2686,
          fideId: 24133795,
          team: 'SC Viernheim',
          fed: 'SRB',
          played: 13,
          score: 9.5,
        },
        {
          name: 'Anton Guijarro, David',
          title: 'GM',
          rating: 2646,
          fideId: 2285525,
          team: 'SC Viernheim',
          fed: 'ESP',
          played: 4,
          score: 3,
        },
        {
          name: 'Buhmann, Rainer',
          title: 'GM',
          rating: 2548,
          fideId: 4651340,
          team: 'SC Viernheim',
          fed: 'GER',
          played: 2,
          score: 1,
        },
        {
          name: 'Van Foreest, Jorden',
          title: 'GM',
          rating: 2692,
          fideId: 1039784,
          team: 'SC Viernheim',
          fed: 'NED',
          played: 9,
          score: 6.5,
        },
        {
          name: 'Meier, Georg',
          title: 'GM',
          rating: 2596,
          fideId: 4675789,
          team: 'SC Viernheim',
          fed: 'URU',
          played: 8,
          score: 6.5,
        },
        {
          name: 'Amin, Bassem',
          title: 'GM',
          rating: 2636,
          fideId: 10601457,
          team: 'SC Viernheim',
          fed: 'EGY',
          played: 15,
          score: 11.5,
        },
        {
          name: 'Aravindh, Chithambaram VR.',
          title: 'GM',
          rating: 2703,
          fideId: 5072786,
          team: 'SC Viernheim',
          fed: 'IND',
          played: 7,
          score: 3.5,
        },
      ],
      averageRating: 2626,
    },
    {
      name: 'OSG Baden-Baden',
      mp: 23,
      gp: 72,
      matches: [
        { roundId: 'SY7G4X9F', opponent: 'FC St. Pauli', points: '1', mp: 2, gp: 5 },
        { roundId: '20EKKqrN', opponent: 'Hamburger SK', points: '1', mp: 2, gp: 6 },
        { roundId: 'IZZCW7IG', opponent: 'SV Deggendorf', points: '1', mp: 2, gp: 4.5 },
        { roundId: 'Woyg2kpP', opponent: 'FC Bayern München', points: '1/2', mp: 1, gp: 4 },
        { roundId: 'AlyVP7Tj', opponent: 'SV Werder Bremen', points: '1', mp: 2, gp: 5.5 },
        { roundId: 'SR1eddMe', opponent: 'SK Kirchweyhe', points: '1', mp: 2, gp: 4.5 },
        { roundId: 'nRVdmVdP', opponent: 'USV TU Dresden', points: '1', mp: 2, gp: 6.5 },
        { roundId: '2hgbLbso', opponent: 'SF Berlin', points: '1', mp: 2, gp: 7 },
        { roundId: 'sFQV1IzK', opponent: 'MSA Zugzwang', points: '1', mp: 2, gp: 4.5 },
        { roundId: 'Bdt8QSfZ', opponent: 'Schachfreunde Deizisau', points: '1/2', mp: 1, gp: 4 },
        { roundId: 'S36EWgjP', opponent: 'Düsseldorfer SK', points: '1/2', mp: 1, gp: 4 },
        { roundId: 'rbWGGERo', opponent: 'SG Solingen', points: '1', mp: 2, gp: 5 },
        { roundId: 'zWMovFNV', opponent: 'SC Heimbach-Weis-Neuwied', points: '1/2', mp: 1, gp: 4 },
        { roundId: 'mieKCI3h', opponent: 'SC Viernheim', points: '0', mp: 0, gp: 3.5 },
        { roundId: 'b3vTBS4R', opponent: 'Sfr. Wolfhagen', points: '1/2', mp: 1, gp: 4 },
      ],
      players: [
        {
          name: 'Vachier-Lagrave, Maxime',
          title: 'GM',
          rating: 2734,
          fideId: 623539,
          team: 'OSG Baden-Baden',
          fed: 'FRA',
          played: 6,
          score: 3,
        },
        {
          name: 'Caruana, Fabiano',
          title: 'GM',
          rating: 2795,
          fideId: 2020009,
          team: 'OSG Baden-Baden',
          fed: 'USA',
          played: 3,
          score: 1.5,
        },
        {
          name: 'Vitiugov, Nikita',
          title: 'GM',
          rating: 2666,
          fideId: 4152956,
          team: 'OSG Baden-Baden',
          fed: 'ENG',
          played: 14,
          score: 7.5,
        },
        {
          name: 'Wojtaszek, Radoslaw',
          title: 'GM',
          rating: 2661,
          fideId: 1118358,
          team: 'OSG Baden-Baden',
          fed: 'POL',
          played: 10,
          score: 7,
        },
        {
          name: 'Hagner, Bennet',
          title: 'IM',
          rating: 2451,
          fideId: 16224477,
          team: 'OSG Baden-Baden',
          fed: 'GER',
          played: 11,
          score: 6.5,
        },
        {
          name: 'Anand, Viswanathan',
          title: 'GM',
          rating: 2743,
          fideId: 5000017,
          team: 'OSG Baden-Baden',
          fed: 'IND',
          played: 3,
          score: 1.5,
        },
        {
          name: 'Rapport, Richard',
          title: 'GM',
          rating: 2711,
          fideId: 738590,
          team: 'OSG Baden-Baden',
          fed: 'HUN',
          played: 6,
          score: 3.5,
        },
        {
          name: 'Kasimdzhanov, Rustam',
          title: 'GM',
          rating: 2675,
          fideId: 14200244,
          team: 'OSG Baden-Baden',
          fed: 'UZB',
          played: 13,
          score: 7.5,
        },
        {
          name: 'Shirov, Alexei',
          title: 'GM',
          rating: 2609,
          fideId: 2209390,
          team: 'OSG Baden-Baden',
          fed: 'ESP',
          played: 11,
          score: 6,
        },
        {
          name: 'Nihal Sarin',
          title: 'GM',
          rating: 2716,
          fideId: 25092340,
          team: 'OSG Baden-Baden',
          fed: 'IND',
          played: 4,
          score: 3.5,
        },
        {
          name: 'Kocharin, Timur',
          title: 'FM',
          rating: 2332,
          fideId: 16240936,
          team: 'OSG Baden-Baden',
          fed: 'GER',
          played: 3,
          score: 1.5,
        },
        {
          name: 'Bacrot, Etienne',
          title: 'GM',
          rating: 2637,
          fideId: 605506,
          team: 'OSG Baden-Baden',
          fed: 'FRA',
          played: 15,
          score: 9,
        },
        {
          name: 'Keymer, Vincent',
          title: 'GM',
          rating: 2751,
          fideId: 12940690,
          team: 'OSG Baden-Baden',
          fed: 'GER',
          played: 4,
          score: 2,
        },
        {
          name: 'Sindarov, Javokhir',
          title: 'GM',
          rating: 2722,
          fideId: 14205483,
          team: 'OSG Baden-Baden',
          fed: 'UZB',
          played: 2,
          score: 1.5,
        },
        {
          name: 'Donchenko, Alexander',
          title: 'GM',
          rating: 2624,
          fideId: 24603295,
          team: 'OSG Baden-Baden',
          fed: 'GER',
          played: 15,
          score: 10.5,
        },
      ],
      averageRating: 2655,
    },
  ],
}
export const BroadcastsUpdateBroadcastTournamentJsonExample = { value: { ok: true } }
export const BroadcastsCreateBroadcastRoundJsonExample = {
  value: {
    round: {
      id: '4O3WIBf0',
      name: 'Final Round',
      slug: 'final-round',
      ongoing: true,
      startsAt: 1793058153233,
      url: 'https://lichess.org/broadcast/knight-invitational/final-round/4O3WIBf0',
    },
    tour: {
      id: 'EUHb3ssn',
      name: 'Knight Invitational',
      slug: 'knight-invitational',
      info: {},
      createdAt: 1793058153135,
      url: 'https://lichess.org/broadcast/knight-invitational/EUHb3ssn',
      tier: 5,
      dates: [1793061753147],
    },
    study: { writeable: true, features: { chat: true, computer: true, explorer: true } },
  },
}
export const BroadcastsGetBroadcastRoundJsonExample = {
  value: {
    round: {
      id: '4O3WIBf0',
      name: 'Final Round',
      slug: 'final-round',
      ongoing: true,
      startsAt: 1793058153233,
      url: 'https://lichess.org/broadcast/knight-invitational-2/final-round/4O3WIBf0',
    },
    tour: {
      id: 'EUHb3ssn',
      name: 'Knight Invitational 2',
      slug: 'knight-invitational-2',
      info: {},
      createdAt: 1793058153135,
      url: 'https://lichess.org/broadcast/knight-invitational-2/EUHb3ssn',
      dates: [1793058153233],
      communityOwner: {
        name: 'Admin',
        flair: 'people.woman-playing-water-polo-light-skin-tone',
        id: 'admin',
      },
    },
    study: { writeable: false, features: { chat: true, computer: true, explorer: true } },
    games: [
      {
        id: 'EMXEn9YN',
        name: 'Player 1 - Player 2',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        players: [
          { name: 'Player 1', fideId: 123 },
          { name: 'Player 2', fideId: 456 },
        ],
        lastMove: 'e7e5',
        thinkTime: 0,
        status: '*',
      },
      {
        id: 'airZH7mK',
        name: 'Player 3 - Player 4',
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
        players: [{ name: 'Player 3' }, { name: 'Player 4' }],
        lastMove: 'd7d5',
        thinkTime: 0,
        status: '*',
      },
    ],
    photos: {},
    isSubscribed: false,
  },
}
export const BroadcastsGetBroadcastRoundWithCustomScoringJsonExample = {
  value: {
    round: {
      id: 'ZpRw34eP',
      name: 'Round 9 | Armageddon',
      slug: 'round-9-armageddon',
      finishedAt: 1749146624615,
      finished: true,
      startsAt: 1749142800000,
      customScoring: { white: { win: 0.5, draw: 0 }, black: { win: 0.5, draw: 0.5 } },
      url: 'https://lichess.org/broadcast/norway-chess-2025-open/round-9-armageddon/ZpRw34eP',
    },
    tour: {
      id: 'PcsMbQ9J',
      name: 'Norway Chess 2025 | Open',
      slug: 'norway-chess-2025-open',
      info: {
        format: '6-player double round-robin',
        tc: '120 min + 10 sec / move starting 41',
        fideTC: 'standard',
        location: 'Stavanger, Norway',
        timeZone: 'Europe/Oslo',
        players: 'Carlsen, Gukesh, Caruana, Nakamura',
        website: 'https://norwaychess.no/en/',
        standings: 'https://stats.norwaychess.no/2025/standings',
      },
      createdAt: 1747826541812,
      url: 'https://lichess.org/broadcast/norway-chess-2025-open/PcsMbQ9J',
      tier: 5,
      dates: [1748271600000, 1749229200000],
      image:
        'https://image.lichess.org/display?fmt=webp&h=400&op=thumbnail&path=relay:PcsMbQ9J:QeUfDaHh.webp&w=800&sig=4d7317641091543a721d77baafff804fb15bf107',
      description:
        '**Points**\r\n\r\n- Win in the classical game: 3 points\r\n- Loss in the classical game: 0 points\r\n- Draw in the classical game & win Armageddon: 1½ points\r\n- Draw in the classical game & loss Armageddon: 1 point\r\n\r\n\r\n**Armageddon**\r\n\r\n- Time control: White has 10 minutes, Black has 7 minutes\r\n- Colors: The player with white will continue with white in Armageddon',
    },
    study: { writeable: false, features: { chat: true, computer: true, explorer: true } },
    games: [
      {
        id: 'Zc8WTto3',
        name: 'Nakamura, Hikaru - Erigaisi Arjun',
        fen: '1nR5/1P1n1pp1/6kp/4P3/6P1/7P/5PK1/8 b - - 0 48',
        players: [
          {
            name: 'Nakamura, Hikaru',
            title: 'GM',
            rating: 2804,
            fideId: 2016192,
            fed: 'USA',
            clock: 19700,
          },
          {
            name: 'Erigaisi Arjun',
            title: 'GM',
            rating: 2782,
            fideId: 35009192,
            fed: 'IND',
            clock: 10000,
          },
        ],
        lastMove: 'g3g4',
        status: '1-0',
      },
    ],
    photos: {
      '1503014': {
        small:
          'https://image.lichess.org/display?fmt=webp&h=100&op=thumbnail&path=v6JPXmWyYhTI.webp&w=100&sig=78e9187109f632629c22b5e5b6997976e06a1cf9',
        medium:
          'https://image.lichess.org/display?fmt=webp&h=500&op=thumbnail&path=v6JPXmWyYhTI.webp&w=500&sig=4b2b5199cfc1d9ff87810d7c10af8a74fe85256e',
        credit: 'Brigham Aldrich',
      },
      '2016192': {
        small:
          'https://image.lichess.org/display?fmt=webp&h=100&op=thumbnail&path=DKk7D4U9ivZb.webp&w=100&sig=44d30eb428b70d1058ceec0333fa227c1da60581',
        medium:
          'https://image.lichess.org/display?fmt=webp&h=500&op=thumbnail&path=DKk7D4U9ivZb.webp&w=500&sig=5e2c2edb1347cfa053951ea481886c21e0c4f676',
        credit:
          'Andreas Kontokanis, CC BY-SA 2.0 <https://creativecommons.org/licenses/by-sa/2.0>, via Wikimedia Commons',
      },
      '2020009': {
        small:
          'https://image.lichess.org/display?fmt=webp&h=100&op=thumbnail&path=Hif5ohoGiHPZ.webp&w=100&sig=13ea5db011e7e45a97ec1a4164a355ef6b1db8f9',
        medium:
          'https://image.lichess.org/display?fmt=webp&h=500&op=thumbnail&path=Hif5ohoGiHPZ.webp&w=500&sig=fa71f0594833a61290626f11ab67459349a29f3c',
        credit: 'Brigham Aldrich',
      },
      '8603405': {
        small:
          'https://image.lichess.org/display?fmt=webp&h=100&op=thumbnail&path=rDGOWW82iYK9.webp&w=100&sig=7c8ece3893b331835185347a890831ee07a1489e',
        medium:
          'https://image.lichess.org/display?fmt=webp&h=500&op=thumbnail&path=rDGOWW82iYK9.webp&w=500&sig=dbae7080a8bd3ce8b153a2c7a24429f107dabf1c',
        credit:
          'Frans Peeters, CC BY-SA 2.0 <https://creativecommons.org/licenses/by-sa/2.0>, via Wikimedia Commons',
      },
      '35009192': {
        small:
          'https://image.lichess.org/display?fmt=webp&h=100&op=thumbnail&path=ZtNkAl1_0MHT.webp&w=100&sig=8a2122f91eab6c3f0528bce8ea5854fd561bbcde',
        medium:
          'https://image.lichess.org/display?fmt=webp&h=500&op=thumbnail&path=ZtNkAl1_0MHT.webp&w=500&sig=f2faf575e19147ee8b1d2b573f1fd2e18fab88e7',
        credit: 'Brigham Aldrich',
      },
      '46616543': {
        small:
          'https://image.lichess.org/display?fmt=webp&h=100&op=thumbnail&path=BMgtsjYW0uMf.webp&w=100&sig=6a2bc6e5d516008d09ed443d9deefa6e476a92eb',
        medium:
          'https://image.lichess.org/display?fmt=webp&h=500&op=thumbnail&path=BMgtsjYW0uMf.webp&w=500&sig=8551ae3db03884f408ba4c4067ffb74dc9825dcd',
        credit: 'Dominik Töpfer',
      },
    },
    group: {
      id: 'I7IIijJO',
      slug: 'norway-chess-2025',
      name: 'Norway Chess 2025',
      tours: [
        { id: 'PcsMbQ9J', name: 'Open', active: false, live: false },
        { id: 'lrKI0bSz', name: 'Women', active: false, live: false },
      ],
    },
  },
}
export const BroadcastsUpdateBroadcastRoundJsonExample = {
  value: {
    round: {
      id: '4O3WIBf0',
      name: 'Final Round 2',
      slug: 'final-round-2',
      ongoing: true,
      startsAt: 1793058153233,
      url: 'https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0',
    },
    tour: {
      id: 'EUHb3ssn',
      name: 'Knight Invitational 2',
      slug: 'knight-invitational-2',
      info: {},
      createdAt: 1793058153135,
      url: 'https://lichess.org/broadcast/knight-invitational-2/EUHb3ssn',
      dates: [1793058153233],
      communityOwner: {
        name: 'Admin',
        flair: 'people.woman-playing-water-polo-light-skin-tone',
        id: 'admin',
      },
    },
    study: { writeable: true, features: { chat: true, computer: true, explorer: true } },
    games: [
      {
        id: 'EMXEn9YN',
        name: 'Player 1 - Player 2',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        players: [
          { name: 'Player 1', fideId: 123 },
          { name: 'Player 2', fideId: 456 },
        ],
        lastMove: 'e7e5',
        thinkTime: 0,
        status: '*',
      },
      {
        id: 'airZH7mK',
        name: 'Player 3 - Player 4',
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
        players: [{ name: 'Player 3' }, { name: 'Player 4' }],
        lastMove: 'd7d5',
        thinkTime: 0,
        status: '*',
      },
    ],
    photos: {},
    isSubscribed: false,
  },
}
export const BroadcastsResetBroadcastRoundJsonExample = { value: { ok: true } }
export const BroadcastsPushPgnToBroadcastRoundJsonExample = {
  value: {
    games: [
      {
        tags: {
          White: 'Player 1',
          WhiteFideId: '123',
          Black: 'Player 2',
          BlackFideId: '456',
          Result: '*',
          Event: 'Knight Invitational',
        },
        moves: 2,
      },
      {
        tags: { White: 'Player 3', Black: 'Player 4', Result: '*', Event: 'Knight Invitational' },
        moves: 2,
      },
    ],
  },
}
export const BroadcastsStreamOngoingBroadcastRoundAsPgnPgnExample = {
  value:
    '[Event "Knight Invitational"]\n[Site "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/EMXEn9YN"]\n[Date "2026.10.26"]\n[White "Player 1"]\n[Black "Player 2"]\n[Result "*"]\n[WhiteFideId "123"]\n[BlackFideId "456"]\n[Variant "Standard"]\n[ECO "C20"]\n[Opening "King\'s Pawn Game"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[BroadcastName "Knight Invitational 2"]\n[BroadcastURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0"]\n[GameURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/EMXEn9YN"]\n\n1. e4 e5 *\n\n\n[Event "Knight Invitational"]\n[Site "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/airZH7mK"]\n[Date "2026.10.26"]\n[White "Player 3"]\n[Black "Player 4"]\n[Result "*"]\n[Variant "Standard"]\n[ECO "D00"]\n[Opening "Queen\'s Pawn Game"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[BroadcastName "Knight Invitational 2"]\n[BroadcastURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0"]\n[GameURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/airZH7mK"]\n\n1. d4 d5 *\n',
}
export const BroadcastsExportOneRoundAsPgnPgnExample = {
  value:
    '[Event "Knight Invitational"]\n[Site "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/EMXEn9YN"]\n[Date "2026.10.26"]\n[White "Player 1"]\n[Black "Player 2"]\n[Result "*"]\n[WhiteFideId "123"]\n[BlackFideId "456"]\n[Variant "Standard"]\n[ECO "C20"]\n[Opening "King\'s Pawn Game"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[BroadcastName "Knight Invitational 2"]\n[BroadcastURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0"]\n[GameURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/EMXEn9YN"]\n\n1. e4 e5 *\n\n\n[Event "Knight Invitational"]\n[Site "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/airZH7mK"]\n[Date "2026.10.26"]\n[White "Player 3"]\n[Black "Player 4"]\n[Result "*"]\n[Variant "Standard"]\n[ECO "D00"]\n[Opening "Queen\'s Pawn Game"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[BroadcastName "Knight Invitational 2"]\n[BroadcastURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0"]\n[GameURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/airZH7mK"]\n\n1. d4 d5 *\n',
}
export const BroadcastsExportAllRoundsAsPgnPgnExample = {
  value:
    '[Event "Round 1: Chapter 1"]\n[Site "https://lichess.org/broadcast/knight-invitational-2/round-1/iowmwRpS/wQyUrBJM"]\n[Date "2026.10.26"]\n[Result "*"]\n[Variant "Standard"]\n[ECO "?"]\n[Opening "?"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[BroadcastName "Knight Invitational 2"]\n[BroadcastURL "https://lichess.org/broadcast/knight-invitational-2/round-1/iowmwRpS"]\n[GameURL "https://lichess.org/broadcast/knight-invitational-2/round-1/iowmwRpS/wQyUrBJM"]\n\n *\n\n\n[Event "Round 2: Chapter 1"]\n[Site "https://lichess.org/broadcast/knight-invitational-2/round-2/kNbB28Pr/ATV6XVgp"]\n[Date "2026.10.26"]\n[Result "*"]\n[Variant "Standard"]\n[ECO "?"]\n[Opening "?"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[BroadcastName "Knight Invitational 2"]\n[BroadcastURL "https://lichess.org/broadcast/knight-invitational-2/round-2/kNbB28Pr"]\n[GameURL "https://lichess.org/broadcast/knight-invitational-2/round-2/kNbB28Pr/ATV6XVgp"]\n\n *\n\n\n[Event "Round 3: Chapter 1"]\n[Site "https://lichess.org/broadcast/knight-invitational-2/round-3/QSsvCuOD/wDCfJonc"]\n[Date "2026.10.26"]\n[Result "*"]\n[Variant "Standard"]\n[ECO "?"]\n[Opening "?"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[BroadcastName "Knight Invitational 2"]\n[BroadcastURL "https://lichess.org/broadcast/knight-invitational-2/round-3/QSsvCuOD"]\n[GameURL "https://lichess.org/broadcast/knight-invitational-2/round-3/QSsvCuOD/wDCfJonc"]\n\n *\n\n\n[Event "Knight Invitational"]\n[Site "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/EMXEn9YN"]\n[Date "2026.10.26"]\n[White "Player 1"]\n[Black "Player 2"]\n[Result "*"]\n[WhiteFideId "123"]\n[BlackFideId "456"]\n[Variant "Standard"]\n[ECO "C20"]\n[Opening "King\'s Pawn Game"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[BroadcastName "Knight Invitational 2"]\n[BroadcastURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0"]\n[GameURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/EMXEn9YN"]\n\n1. e4 e5 *\n\n\n[Event "Knight Invitational"]\n[Site "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/airZH7mK"]\n[Date "2026.10.26"]\n[White "Player 3"]\n[Black "Player 4"]\n[Result "*"]\n[Variant "Standard"]\n[ECO "D00"]\n[Opening "Queen\'s Pawn Game"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[BroadcastName "Knight Invitational 2"]\n[BroadcastURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0"]\n[GameURL "https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0/airZH7mK"]\n\n1. d4 d5 *\n',
}
export const BroadcastsGetYourBroadcastRoundsJsonExample = {
  value: {
    round: {
      id: '4O3WIBf0',
      name: 'Final Round 2',
      slug: 'final-round-2',
      ongoing: true,
      startsAt: 1793058153233,
      url: 'https://lichess.org/broadcast/knight-invitational-2/final-round-2/4O3WIBf0',
    },
    tour: {
      id: 'EUHb3ssn',
      name: 'Knight Invitational 2',
      slug: 'knight-invitational-2',
      info: {},
      createdAt: 1793058153135,
      url: 'https://lichess.org/broadcast/knight-invitational-2/EUHb3ssn',
      dates: [1793058153233],
      communityOwner: {
        name: 'Admin',
        flair: 'people.woman-playing-water-polo-light-skin-tone',
        id: 'admin',
      },
    },
    study: { writeable: true, features: { chat: true, computer: true, explorer: true } },
  },
}
export const FideGetFidePlayerJsonExample = {
  value: {
    id: 35009192,
    name: 'Erigaisi Arjun',
    federation: 'IND',
    year: 2003,
    title: 'GM',
    standard: 2746,
    rapid: 2740,
    blitz: 2766,
    gender: 'M',
    photo: {
      small:
        'https://image.lichess.org/display?fmt=webp&h=100&op=thumbnail&path=ZtNkAl1_0MHT.webp&w=100&sig=8a2122f91eab6c3f0528bce8ea5854fd561bbcde',
      medium:
        'https://image.lichess.org/display?fmt=webp&h=500&op=thumbnail&path=ZtNkAl1_0MHT.webp&w=500&sig=f2faf575e19147ee8b1d2b573f1fd2e18fab88e7',
      credit: 'Brigham Aldrich',
    },
  },
}
export const FideGetFidePlayerNullYearJsonExample = {
  value: { id: 8700761, name: 'Hampus, Sorensen', federation: 'ZAM', year: null },
}
export const FideGetFidePlayerRatingsJsonExample = {
  value: {
    standard: [2026032745, 2026042751, 2026062761, 2026072757, 2026082759, 2026102746],
    rapid: [2026012746, 2026022741, 2026062741, 2026072745, 2026082745, 2026102740],
    blitz: [2025122749, 2026012777, 2026022776, 2026062776, 2026072766, 2026102766],
  },
}
export const FideSearchFidePlayersJsonExample = {
  value: [
    {
      id: 35009192,
      name: 'Erigaisi Arjun',
      federation: 'IND',
      year: 2003,
      title: 'GM',
      standard: 2746,
      rapid: 2740,
      blitz: 2766,
      gender: 'M',
      photo: {
        small:
          'https://image.lichess.org/display?fmt=webp&h=100&op=thumbnail&path=ZtNkAl1_0MHT.webp&w=100&sig=8a2122f91eab6c3f0528bce8ea5854fd561bbcde',
        medium:
          'https://image.lichess.org/display?fmt=webp&h=500&op=thumbnail&path=ZtNkAl1_0MHT.webp&w=500&sig=f2faf575e19147ee8b1d2b573f1fd2e18fab88e7',
        credit: 'Brigham Aldrich',
      },
    },
    { id: 35009060, name: 'Erigaisi Keerthana', federation: 'IND', year: 2002, gender: 'F' },
  ],
}
export const SimulsGetCurrentSimulsJsonExample = {
  value: {
    pending: [],
    created: [
      {
        id: 'dsVfCEjB',
        host: {
          name: 'daddystrength',
          title: 'FM',
          flair: 'people.flexed-biceps',
          id: 'daddystrength',
          rating: 2223,
          provisional: true,
          online: true,
        },
        name: 'FM daddystrength',
        fullName: 'FM daddystrength simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: true,
        isRunning: false,
        isFinished: false,
        text: '',
        nbApplicants: 9,
        nbPairings: 0,
      },
    ],
    started: [
      {
        id: 'GacoD8J6',
        host: {
          name: 'ian7272',
          id: 'ian7272',
          rating: 1235,
          provisional: true,
          gameId: 'fmkhsW6M',
          online: true,
        },
        name: 'ian7272',
        fullName: 'ian7272 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: true,
        isFinished: false,
        text: '',
        nbApplicants: 0,
        nbPairings: 6,
        estimatedStartAt: 1793058070241,
        startedAt: 1793058070241,
      },
      {
        id: 'FPGSMlx9',
        host: {
          name: 'Leon_12',
          id: 'leon_12',
          rating: 1883,
          provisional: true,
          gameId: 'tY3BydOc',
          online: true,
        },
        name: 'sasa',
        fullName: 'sasa simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: true,
        isFinished: false,
        text: '',
        nbApplicants: 0,
        nbPairings: 4,
        estimatedStartAt: 1793057838477,
        startedAt: 1793057838477,
      },
      {
        id: 'dOxaOvIL',
        host: {
          name: 'Rodri96nov',
          id: 'rodri96nov',
          rating: 1500,
          provisional: true,
          gameId: 'FigrdG94',
          online: true,
        },
        name: 'El lunes simultaneo',
        fullName: 'El lunes simultaneo simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: true,
        isFinished: false,
        text: '',
        nbApplicants: 0,
        nbPairings: 15,
        estimatedStartAt: 1793057693557,
        startedAt: 1793057693557,
      },
      {
        id: '6qVodNeU',
        host: {
          name: 'ian7272',
          id: 'ian7272',
          rating: 1235,
          provisional: true,
          gameId: 'F5Hy89jz',
          online: true,
        },
        name: 'ian7272',
        fullName: 'ian7272 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: true,
        isFinished: false,
        text: '',
        nbApplicants: 0,
        nbPairings: 4,
        estimatedStartAt: 1793057063998,
        startedAt: 1793057063998,
      },
      {
        id: 'mCje2ByA',
        host: {
          name: 'DhruviAnpur',
          id: 'dhruvianpur',
          rating: 523,
          provisional: false,
          gameId: 'lvU77Kns',
          online: true,
        },
        name: 'DhruviAnpur',
        fullName: 'DhruviAnpur simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: true,
        isFinished: false,
        text: '',
        nbApplicants: 0,
        nbPairings: 2,
        estimatedStartAt: 1793056938604,
        startedAt: 1793056938604,
      },
      {
        id: '69Pesrtn',
        host: {
          name: 'Rodri96nov',
          id: 'rodri96nov',
          rating: 1500,
          provisional: true,
          gameId: 'EG8oI41H',
          online: true,
        },
        name: 'La aventura del rey',
        fullName: 'La aventura del rey simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: true,
        isFinished: false,
        text: '',
        nbApplicants: 0,
        nbPairings: 21,
        estimatedStartAt: 1793053919733,
        startedAt: 1793053919733,
      },
      {
        id: '7ld64mB2',
        host: {
          name: 'treinamentosupijulia',
          id: 'treinamentosupijulia',
          rating: 1500,
          provisional: true,
          gameId: 'Atet4SAO',
          online: true,
        },
        name: 'Supi',
        fullName: 'Supi simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: true,
        isFinished: false,
        text: '',
        nbApplicants: 0,
        nbPairings: 11,
        estimatedStartAt: 1793056778538,
        startedAt: 1793056778538,
      },
    ],
    finished: [
      {
        id: 'D23jyzft',
        host: {
          name: 'chess_09L',
          title: 'WFM',
          flair: 'activity.lichess-hogger',
          patron: true,
          patronColor: 2,
          id: 'chess_09l',
          rating: 2517,
          provisional: true,
        },
        name: 'Coach WFM chess09L',
        fullName: 'Coach WFM chess09L simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'https://lichess.org/coach/chess_09L\nhttps://www.youtube.com/@LorenaBeatrizMontejoBello\nhttps://www.twitch.tv/lorechess\nhttps://www.instagram.com/lore.bmb?igsh=MTN4ZHoxMmQxd200dQ==',
        nbApplicants: 0,
        nbPairings: 5,
        estimatedStartAt: 1793054864199,
        startedAt: 1793054864199,
        finishedAt: 1793057591732,
      },
      {
        id: 'w5er54oK',
        host: {
          name: 'AnnaSchach',
          title: 'WIM',
          flair: 'symbols.red-heart',
          id: 'annaschach',
          rating: 2496,
          provisional: true,
        },
        name: 'WIM AnnaSchach',
        fullName: 'WIM AnnaSchach simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'https://lichess.org/team/annaschach\nhttps://www.youtube.com/@ANNA.Schach\nhttps://www.twitch.tv/wimannarudolph',
        nbApplicants: 0,
        nbPairings: 6,
        estimatedStartAt: 1793041207760,
        startedAt: 1793041207760,
        finishedAt: 1793043461328,
      },
      {
        id: 'X22jDySK',
        host: {
          name: 'chesscrasherdeno',
          title: 'CM',
          flair: 'activity.lichess-bullet',
          id: 'chesscrasherdeno',
          rating: 2154,
          provisional: false,
        },
        name: 'CM chesscrasherdeno',
        fullName: 'CM chesscrasherdeno simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: '',
        nbApplicants: 0,
        nbPairings: 5,
        estimatedStartAt: 1793039251176,
        startedAt: 1793039251176,
        finishedAt: 1793040275123,
      },
      {
        id: 'iXqvDQsN',
        host: {
          name: 'happyman10',
          title: 'NM',
          flair: 'smileys.alien',
          id: 'happyman10',
          rating: 1500,
          provisional: true,
        },
        name: 'NM happyman10',
        fullName: 'NM happyman10 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: '',
        nbApplicants: 0,
        nbPairings: 11,
        estimatedStartAt: 1793037467540,
        startedAt: 1793037467540,
        finishedAt: 1793039272085,
      },
      {
        id: '4tu2Y0oP',
        host: {
          name: 'RzayevBahruz',
          title: 'IM',
          id: 'rzayevbahruz',
          rating: 2626,
          provisional: true,
        },
        name: 'IM RzayevBahruz',
        fullName: 'IM RzayevBahruz simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: '',
        nbApplicants: 0,
        nbPairings: 6,
        estimatedStartAt: 1793036660531,
        startedAt: 1793036660531,
        finishedAt: 1793037525323,
      },
      {
        id: 'Fj8kU9rA',
        host: { name: 'Lance5500', title: 'LM', id: 'lance5500', rating: 2563, provisional: false },
        name: 'Coach LM Lance5500',
        fullName: 'Coach LM Lance5500 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Chess coach: https://lichess.org/coach/Lance5500\nStudents reviews: https://lichess.org/forum/team-lance5500-chess-coach\nLarge temporary discounts for the lessons packages \nFor lessons and other solid chess inquiries: direct message\n\nChampion: 11х Marathons, 13x Yearly, 29x Shields. Most trophies holder: 42x Marathon. \nPeak lichess ratings: 3052 bullet, 2801 blitz, 2815 rapid, 2622 classical\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_trophies.html\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_points.html\nCourses by @Kingscrusher-YouTube: https://kingscrusher.tv/chesscourses',
        nbApplicants: 0,
        nbPairings: 10,
        estimatedStartAt: 1793032037227,
        startedAt: 1793032037227,
        finishedAt: 1793032634074,
      },
      {
        id: 'hRxDWKeR',
        host: {
          name: 'Coach_EmreDemirbas',
          title: 'NM',
          id: 'coach_emredemirbas',
          rating: 2194,
          provisional: false,
        },
        name: 'en büyük fener 1907',
        fullName: 'en büyük fener 1907 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: '',
        nbApplicants: 0,
        nbPairings: 4,
        estimatedStartAt: 1793030484248,
        startedAt: 1793030484248,
        finishedAt: 1793032519887,
      },
      {
        id: 'IfVHaWK8',
        host: {
          name: 'AnnaSchach',
          title: 'WIM',
          flair: 'symbols.red-heart',
          id: 'annaschach',
          rating: 2496,
          provisional: true,
        },
        name: 'WIM AnnaSchach',
        fullName: 'WIM AnnaSchach simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'https://lichess.org/team/annaschach\nhttps://www.youtube.com/@ANNA.Schach\nhttps://www.twitch.tv/wimannarudolph',
        nbApplicants: 0,
        nbPairings: 8,
        estimatedStartAt: 1793026451239,
        startedAt: 1793026451239,
        finishedAt: 1793028143019,
      },
      {
        id: 'OYpahUwx',
        host: { name: 'Lance5500', title: 'LM', id: 'lance5500', rating: 2563, provisional: false },
        name: 'Coach LM Lance5500',
        fullName: 'Coach LM Lance5500 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Chess coach: https://lichess.org/coach/Lance5500\nStudents reviews: https://lichess.org/forum/team-lance5500-chess-coach\nLarge temporary discounts for the lessons packages \nFor lessons and other solid chess inquiries: direct message\n\nChampion: 11х Marathons, 13x Yearly, 29x Shields. Most trophies holder: 42x Marathon. \nPeak lichess ratings: 3052 bullet, 2801 blitz, 2815 rapid, 2622 classical\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_trophies.html\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_points.html\nCourses by @Kingscrusher-YouTube: https://kingscrusher.tv/chesscourses',
        nbApplicants: 0,
        nbPairings: 13,
        estimatedStartAt: 1793026068437,
        startedAt: 1793026068437,
        finishedAt: 1793027808133,
      },
      {
        id: 'XsA3Xdj8',
        host: { name: 'Lance5500', title: 'LM', id: 'lance5500', rating: 2563, provisional: false },
        name: 'Coach LM Lance5500',
        fullName: 'Coach LM Lance5500 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Chess coach: https://lichess.org/coach/Lance5500\nStudents reviews: https://lichess.org/forum/team-lance5500-chess-coach\nLarge temporary discounts for the lessons packages \nFor lessons and other solid chess inquiries: direct message\n\nChampion: 11х Marathons, 13x Yearly, 29x Shields. Most trophies holder: 42x Marathon. \nPeak lichess ratings: 3052 bullet, 2801 blitz, 2815 rapid, 2622 classical\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_trophies.html\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_points.html\nCourses by @Kingscrusher-YouTube: https://kingscrusher.tv/chesscourses',
        nbApplicants: 0,
        nbPairings: 6,
        estimatedStartAt: 1793020945663,
        startedAt: 1793020945663,
        finishedAt: 1793021441264,
      },
      {
        id: 'droEjxtX',
        host: {
          name: 'Ugly_Toenail',
          title: 'CM',
          flair: 'smileys.cold-face',
          id: 'ugly_toenail',
          rating: 2317,
          provisional: false,
        },
        name: 'Chess0016',
        fullName: 'Chess0016 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Please join my team - Chess0016 https://lichess.org/team/chess0016',
        nbApplicants: 0,
        nbPairings: 8,
        estimatedStartAt: 1793017670637,
        startedAt: 1793017670637,
        finishedAt: 1793018829956,
      },
      {
        id: 'NlfGiCW4',
        host: { name: 'Lance5500', title: 'LM', id: 'lance5500', rating: 2563, provisional: false },
        name: 'Coach LM Lance5500',
        fullName: 'Coach LM Lance5500 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Chess coach: https://lichess.org/coach/Lance5500\nStudents reviews: https://lichess.org/forum/team-lance5500-chess-coach\nLarge temporary discounts for the lessons packages \nFor lessons and other solid chess inquiries: direct message\n\nChampion: 11х Marathons, 13x Yearly, 29x Shields. Most trophies holder: 42x Marathon. \nPeak lichess ratings: 3052 bullet, 2801 blitz, 2815 rapid, 2622 classical\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_trophies.html\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_points.html\nCourses by @Kingscrusher-YouTube: https://kingscrusher.tv/chesscourses',
        nbApplicants: 0,
        nbPairings: 7,
        estimatedStartAt: 1793013800061,
        startedAt: 1793013800061,
        finishedAt: 1793014382308,
      },
      {
        id: 'uq6kaozj',
        host: {
          name: 'Ruchess27',
          title: 'WIM',
          flair: 'objects.crown',
          id: 'ruchess27',
          rating: 2509,
          provisional: true,
        },
        name: 'WIM Ruchess27',
        fullName: 'WIM Ruchess27 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Team: lichess.org/team/ruchess-masters',
        nbApplicants: 0,
        nbPairings: 10,
        estimatedStartAt: 1793010676919,
        startedAt: 1793010676919,
        finishedAt: 1793012719597,
      },
      {
        id: 'icCERHos',
        host: { name: 'Mischuk_D', title: 'IM', id: 'mischuk_d', rating: 2614, provisional: true },
        name: 'MischukD',
        fullName: 'MischukD simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: '10 boards\nMy profile as a coach is - lichess.org/coach/Mischuk_D',
        nbApplicants: 0,
        nbPairings: 10,
        estimatedStartAt: 1793009583083,
        startedAt: 1793009583083,
        finishedAt: 1793011612433,
      },
      {
        id: 'ygs7CKQH',
        host: { name: 'Lance5500', title: 'LM', id: 'lance5500', rating: 2563, provisional: false },
        name: 'Coach LM Lance5500',
        fullName: 'Coach LM Lance5500 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Chess coach: https://lichess.org/coach/Lance5500\nStudents reviews: https://lichess.org/forum/team-lance5500-chess-coach\nLarge temporary discounts for the lessons packages \nFor lessons and other solid chess inquiries: direct message\n\nChampion: 11х Marathons, 13x Yearly, 29x Shields. Most trophies holder: 42x Marathon. \nPeak lichess ratings: 3052 bullet, 2801 blitz, 2815 rapid, 2622 classical\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_trophies.html\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_points.html\nCourses by @Kingscrusher-YouTube: https://kingscrusher.tv/chesscourses',
        nbApplicants: 0,
        nbPairings: 12,
        estimatedStartAt: 1793008130543,
        startedAt: 1793008130543,
        finishedAt: 1793009598968,
      },
      {
        id: 'BXyBtSwO',
        host: { name: 'Lance5500', title: 'LM', id: 'lance5500', rating: 2563, provisional: false },
        name: 'Coach LM Lance5500',
        fullName: 'Coach LM Lance5500 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Chess coach: https://lichess.org/coach/Lance5500\nStudents reviews: https://lichess.org/forum/team-lance5500-chess-coach\nLarge temporary discounts for the lessons packages \nFor lessons and other solid chess inquiries: direct message\n\nChampion: 11х Marathons, 13x Yearly, 29x Shields. Most trophies holder: 42x Marathon. \nPeak lichess ratings: 3052 bullet, 2801 blitz, 2815 rapid, 2622 classical\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_trophies.html\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_points.html\nCourses by @Kingscrusher-YouTube: https://kingscrusher.tv/chesscourses',
        nbApplicants: 0,
        nbPairings: 8,
        estimatedStartAt: 1793003620348,
        startedAt: 1793003620348,
        finishedAt: 1793004155667,
      },
      {
        id: 'fPF3Uysb',
        host: { name: 'Lance5500', title: 'LM', id: 'lance5500', rating: 2563, provisional: false },
        name: 'Coach LM Lance5500',
        fullName: 'Coach LM Lance5500 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Chess coach: https://lichess.org/coach/Lance5500\nStudents reviews: https://lichess.org/forum/team-lance5500-chess-coach\nLarge temporary discounts for the lessons packages \nFor lessons and other solid chess inquiries: direct message\n\nChampion: 11х Marathons, 13x Yearly, 29x Shields. Most trophies holder: 42x Marathon. \nPeak lichess ratings: 3052 bullet, 2801 blitz, 2815 rapid, 2622 classical\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_trophies.html\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_points.html\nCourses by @Kingscrusher-YouTube: https://kingscrusher.tv/chesscourses',
        nbApplicants: 0,
        nbPairings: 9,
        estimatedStartAt: 1792997908852,
        startedAt: 1792997908852,
        finishedAt: 1792998420568,
      },
      {
        id: 'JBWnweoY',
        host: { name: 'Lance5500', title: 'LM', id: 'lance5500', rating: 2563, provisional: false },
        name: 'Coach LM Lance5500',
        fullName: 'Coach LM Lance5500 simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: 'Chess coach: https://lichess.org/coach/Lance5500\nStudents reviews: https://lichess.org/forum/team-lance5500-chess-coach\nLarge temporary discounts for the lessons packages \nFor lessons and other solid chess inquiries: direct message\n\nChampion: 11х Marathons, 13x Yearly, 29x Shields. Most trophies holder: 42x Marathon. \nPeak lichess ratings: 3052 bullet, 2801 blitz, 2815 rapid, 2622 classical\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_trophies.html\nhttps://lichess.thijs.com/rankings/all/marathon/list_players_points.html\nCourses by @Kingscrusher-YouTube: https://kingscrusher.tv/chesscourses',
        nbApplicants: 0,
        nbPairings: 8,
        estimatedStartAt: 1792991696157,
        startedAt: 1792991696157,
        finishedAt: 1792993426882,
      },
      {
        id: 'eUQbIyBL',
        host: {
          name: 'Nohaypanduro',
          title: 'IM',
          flair: 'objects.crossed-swords',
          id: 'nohaypanduro',
          rating: 1901,
          provisional: true,
        },
        name: 'IM Nohaypanduro',
        fullName: 'IM Nohaypanduro simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: '',
        nbApplicants: 0,
        nbPairings: 6,
        estimatedStartAt: 1792986883638,
        startedAt: 1792986883638,
        finishedAt: 1792990355800,
      },
      {
        id: '0sJFaRoN',
        host: {
          name: 'Nohaypanduro',
          title: 'IM',
          flair: 'objects.crossed-swords',
          id: 'nohaypanduro',
          rating: 1901,
          provisional: true,
        },
        name: 'IM Nohaypanduro',
        fullName: 'IM Nohaypanduro simul',
        variants: [{ key: 'standard', icon: '', name: 'Standard' }],
        isCreated: false,
        isRunning: false,
        isFinished: true,
        text: '',
        nbApplicants: 0,
        nbPairings: 4,
        estimatedStartAt: 1792979414641,
        startedAt: 1792979414641,
        finishedAt: 1792982163378,
      },
    ],
  },
}
export const TeamsGetSingleTeamJsonExample = {
  value: {
    id: 'lichess-swiss',
    name: 'Lichess Swiss',
    description:
      'The official Lichess Swiss team. We organize regular swiss tournaments for all to join.',
    open: true,
    leader: {
      name: 'Lichess',
      flair: 'activity.lichess',
      patron: true,
      patronColor: 10,
      id: 'lichess',
    },
    nbMembers: 745298,
    flair: 'activity.trophy',
    leaders: [
      {
        name: 'thibault',
        flair: 'symbols.transgender-flag',
        patron: true,
        patronColor: 10,
        id: 'thibault',
      },
      { name: 'Lichess', flair: 'activity.lichess', patron: true, patronColor: 10, id: 'lichess' },
    ],
    joined: false,
    requested: false,
  },
}
export const TeamsGetPopularTeamsJsonExample = {
  value: {
    currentPage: 1,
    maxPerPage: 15,
    currentPageResults: [
      {
        id: 'lichess-swiss',
        name: 'Lichess Swiss',
        description:
          'The official Lichess Swiss team. We organize regular swiss tournaments for all to join.',
        open: true,
        leader: {
          name: 'Lichess',
          flair: 'activity.lichess',
          patron: true,
          patronColor: 10,
          id: 'lichess',
        },
        nbMembers: 745298,
        flair: 'activity.trophy',
        leaders: [
          {
            name: 'thibault',
            flair: 'symbols.transgender-flag',
            patron: true,
            patronColor: 10,
            id: 'thibault',
          },
          {
            name: 'Lichess',
            flair: 'activity.lichess',
            patron: true,
            patronColor: 10,
            id: 'lichess',
          },
        ],
      },
      {
        id: 'zhigalko_sergei-fan-club',
        name: 'Zhigalko_Sergei & Friends',
        description:
          '### Добро пожаловать!\r\n\r\nOfficial Club of the Belarusian International Grandmaster\r\nZhigalko Sergei \r\n\r\nОфициальный клуб белорусского международного гроссмейстера \r\nЖигалко Сергея Александровича \r\n\r\n**YOUTUBE КАНАЛ:**\r\nhttps://www.youtube.com/c/SergeiZhigalkoChess\r\n\r\n**ОФИЦИАЛЬНЫЙ САЙТ:**\r\nhttps://zhigalko-sergei.com/\r\n\r\n**Про наш КЛУБ:**\r\nОдин из сильнейших клубов на Lichess!\r\nМного титульных шахматистов!\r\nНевероятно дружеская атмосфера!\r\nЦеним и уважаем каждого члена клуба!\r\n\r\n**WE ARE CHAMPIONS!!  МЫ - ЧЕМПИОНЫ!!**\r\nStreamers Battle ([1](https://lichess.org/tournament/jvl0QupJ), [2](https://lichess.org/tournament/QBP2rB6P), [3](https://lichess.org/tournament/SrsgOeVU), [4](https://lichess.org/tournament/eLmQqxYp), [5](https://lichess.org/tournament/aug22str), [6](https://lichess.org/tournament/sep22str), [7](https://lichess.org/tournament/nov22str), [8](https://lichess.org/tournament/feb23str), [9](https://lichess.org/tournament/apr23str), [10](https://lichess.org/tournament/may23str), [11](https://lichess.org/tournament/jun23str), [12](https://lichess.org/tournament/jul23str), [13](https://lichess.org/tournament/sep23str), [14](https://lichess.org/tournament/oct23str)) \r\nLichess Mega ([1](https://lichess.org/tournament/323recdF), [2](https://lichess.org/tournament/952cWgJU), [3](https://lichess.org/tournament/QH2iifj5), [4](https://lichess.org/tournament/KCe4znVp), [5](https://lichess.org/tournament/wS1QTjV9), [6](https://lichess.org/tournament/oJ5QU5Jn), [7](https://lichess.org/tournament/IMapVfbK), [8](https://lichess.org/tournament/TJUognMG), [9](https://lichess.org/tournament/q7ylg3Xg), [10](https://lichess.org/tournament/8fPDiXem), [11](https://lichess.org/tournament/wa0hE8zz), [12](https://lichess.org/tournament/O38mTryX), [13](https://lichess.org/tournament/qxTG2W1L), [14](https://lichess.org/tournament/HsuY0nrH), [15](https://lichess.org/tournament/qTT1ZCvr), [16](https://lichess.org/tournament/uz7rBb8W), [17](https://lichess.org/tournament/AhHStbDN), [18](https://lichess.org/tournament/0Wtg1HEM), [19](https://lichess.org/tournament/R9qCNO9y), [20](https://lichess.org/tournament/zajHUySm), [21](https://lichess.org/tournament/3rIv4ZRF), [22](https://lichess.org/tournament/Ajqo8PcO), [23](https://lichess.org/tournament/LHCX7nK2), [24](https://lichess.org/tournament/orKmy9DG), [25](https://lichess.org/tournament/bgEbXjXs), [26](https://lichess.org/tournament/WvLWf69r), [27](https://lichess.org/tournament/BJ3w8DS2)\r\n\r\n**Преимущества для членов клуба "Zhigalko_Sergei & Friends":**\r\nУчастие в ТУРНИРАХ клуба.\r\nУчастие в СЕАНСАХ одновременной игры с гроссмейстером Сергеем Жигалко.\r\nУчастие за нашу дружную команду в командных БИТВАХ.\r\nЗдесь публикуются АНОНСЫ будущих СТРИМОВ гроссмейстера Сергея Жигалко.\r\nИ многое другое! \r\n\r\n#### Гроссмейстер Сергей Жигалко - Кто Такой? :)\r\n\r\n**Максимальные рейтинги FIDE Сергея Жигалко за карьеру:**\r\n 2696 - в классику\r\n 2701 - в блиц\r\n 2752 - в рапид\r\n\r\n**Максимальные рейтинги на Lichess:**\r\n3037 - в рапид\r\n2919 - в блиц\r\n3338 - в пулю\r\n\r\n**Достижения Сергея Жигалко:**\r\nЧемпион Европы по блицу (2017)\r\nЧемпион Мира и Европы до 14 лет (2003)\r\nЧемпион Европы до 18 лет (2006)\r\nВице-Чемпион Мира среди юниоров (2009)\r\n\r\n**На данный момент Жигалко Сергей:**\r\nПрофессиональный шахматный тренер.\r\nАктивный шахматный стример на Youtube.\r\nОдин из сильнейших игроков на Lichess.\r\n\r\n**SITE:** https://zhigalko-sergei.com/\r\n**YOUTUBE:** https://www.youtube.com/c/SergeiZhigalkoChess\r\n**TWITCH:** https://www.twitch.tv/chess_zhigalko_sergei\r\n**INSTAGRAM:** https://www.instagram.com/zhigalko_sergei/\r\n**DONATION ALERTS:** https://www.donationalerts.com/r/zhigalko_sergei\r\n**LICHESS:** https://lichess.org/@/Zhigalko_Sergei\r\n**CHESS.COM:** https://www.chess.com/member/zhigalko_sergei\r\n\r\nПочётный основатель клуба:\r\n@SergeyVoronChess \r\n\r\n**50K MEMBERS**\r\n17.01.2023\r\n\r\n**Дорогие Друзья! Вступайте в Наш Клуб! Вместе - Мы большая СИЛА!!**',
        open: true,
        leader: {
          name: 'Zhigalko_Sergei',
          title: 'GM',
          patron: true,
          patronColor: 10,
          id: 'zhigalko_sergei',
        },
        nbMembers: 75317,
        leaders: [
          {
            name: 'Zhigalko_Sergei',
            title: 'GM',
            patron: true,
            patronColor: 10,
            id: 'zhigalko_sergei',
          },
          {
            name: 'Chess_Blondinka',
            title: 'WFM',
            patron: true,
            patronColor: 10,
            id: 'chess_blondinka',
          },
          { name: 'SergeyVoronChess', flair: 'nature.maple-leaf', id: 'sergeyvoronchess' },
        ],
      },
      {
        id: 'online-world-chess-lovers',
        name: 'Online World Chess Lovers',
        description:
          "**Jai Jagannath**\n![](https://i.imgur.com/cI66TY6.jpeg)\n**Top 3rd Team In World**\n![](https://i.imgur.com/2R1xWvI.jpeg)\n**GP Chess Promotion**\n@gouravprithyani\nhttps://wa.me/918871232674\n**Join Whatsapp Group**\nhttps://chat.whatsapp.com/FBvNl9n6wYn0RWxm1k4xnB?s=cl&p=a&mlu=4&ilr=4\n-\n**Join Battle for owcl-** https://lichess.org/tournament/nov26str\n\n**Join GP cash Battle for owcl**\nhttps://lichess.org/tournament/MRZ4sqcw\n**1 of the biggest team battle** (In terms of Participants)\n-\nIf any team want to do friendly battle with our team.Text at @gouravprithyani\n_\nIf you have lichess team having 200+ Members.Text @gouravprithyani for mutual Benefit.\n-\n![](https://i.imgur.com/qfc8WxC.gif)\n1) @arjun2284 (Peak Fide 2284)\nhttps://wa.me/917550101232\n2) @Bseven (Fide 1664)\nhttps://wa.me/918547684425\n3)\nAdd your name as a Coach, @gouravprithyani\n-\n![](https://i.imgur.com/8j5xfS4.gif)\n1) https://lichess.org/tournament/Neu0njbA (Mega Cash Tmt)\n2) https://lichess.org/swiss/CDuv9c2a (14 sept)\n3) https://lichess.org/tournament/rPXBLdPv (20 October)\nMore Will be update soon.\n---\n![](https://i.imgur.com/QwGRCZB.gif) [Daily Cash Qualifiers](https://lichess.org/team/online-world-chess-lovers/tournaments) **Join in advance for good competition**\n-\n![](https://i.imgur.com/HHjENNS.gif)\n1. [Chess City Team](https://lichess.org/team/chess-city-team)\n2. [Chess Army](https://lichess.org/team/chess-army-og)\n3. [Dynamic Chess Warriors](https://lichess.org/team/dynamic-chess-warriors)\n\n---\n**Join Our Special Team** https://lichess.org/team/chess-city-team\n________________________________________\n**Daily Team Battles**\nhttps://lichess.org/team/chess-city-team/tournaments\n-\nWe frequently Conduct Free Cash Prize Tournaments,Daily So Many Practice Tournaments.\n\nIf you want to sponsor any cash events on your birthday,Special Events.Inform us.\n\n**If you want to support us.You can Use below Details.Don't forget to mention the note**\nPaypal- https://www.paypal.me/GouravPrithyani\nUpi- gouravprithyani@okhdfcbank\n-\n**GP Cash Prize Team Battles**\n**December-**\nhttps://lichess.org/tournament/9Z1SdAzG (1203 Players)\n\n**March-**\nhttps://lichess.org/tournament/Zn1zwTQd (1423 Players)\n\n**April-**\nhttps://lichess.org/tournament/ZCPmLclt (1372 Players)\n\n**May-**\nhttps://lichess.org/tournament/1i4RIHjI\n(1512 Players)\n\n**June-**\nhttps://lichess.org/tournament/ToTiMeLS (1425 Players)\n\n**August**\nhttps://lichess.org/tournament/W0jdZJTh (1593 Players)\n\n**January**  **(Biggest)** -3k to 6k players expected!\nhttps://lichess.org/tournament/MRZ4sqcw\n-\n![](https://i.imgur.com/5fHM5fn.jpg)",
        open: true,
        leader: { name: 'Yogesh02005', id: 'yogesh02005' },
        nbMembers: 47998,
        flair: 'activity.mirror-ball',
        leaders: [
          {
            name: 'Gouravprithyani',
            flair: 'activity.lichess-mohawk',
            patron: true,
            patronColor: 2,
            id: 'gouravprithyani',
          },
          { name: 'stambul65', id: 'stambul65' },
          { name: 'argentum123', id: 'argentum123' },
          { name: 'KungFuMaster8', title: 'CM', id: 'kungfumaster8' },
          { name: 'ElardV02', flair: 'activity.military-medal', id: 'elardv02' },
          { name: 'GeparD2014', title: 'FM', flair: 'smileys.clown-face', id: 'gepard2014' },
        ],
      },
      {
        id: 'crestbook-chess-club',
        name: 'Crestbook Chess Club',
        description:
          'Клуб мг Сергея Шипова "Crestbook"\r\nCrestbook club by GM Sergei Shipov\r\n\r\nПо всем вопросам пишите/contacts: https://lichess.org/@/Challenger_Spy\r\n\r\nYoutube - https://www.youtube.com/user/crestbook\r\n\r\nСтримеры клуба / Club streamers:\r\nГроссмейстер Сергей Шипов / GM Sergei Shipov https://lichess.org/@/Crest64\r\nКМС Дмитрий Филимонов / CM Dmitry Filimonov https://lichess.org/@/Challenger_Spy',
        open: true,
        leader: { name: 'Challenger_Spy', patron: true, patronColor: 10, id: 'challenger_spy' },
        nbMembers: 45481,
        leaders: [
          { name: 'Challenger_Spy', patron: true, patronColor: 10, id: 'challenger_spy' },
          { name: 'Crestbook-club', id: 'crestbook-club' },
          { name: 'SU-1704', id: 'su-1704' },
        ],
      },
      {
        id: 'fide-checkmate-coronavirus',
        name: 'FIDE Checkmate Coronavirus',
        description:
          "FIDE Checkmate Coronavirus tournaments on Lichess ran non-stop for 30 days or 720 hours. \r\n\r\nTournaments were aimed at all chess players, regardless of age, country, or level of play. 1500 special prizes, were distributed among winners of a random draw (raffle). Inspired by the Olympic Creed, we give a winning chance to everyone and reward involvement and participation. The major prize was 64 one-week invitations to the 2021 Chess Olympiad in Moscow!\r\n\r\n To check if you are on the list of winners, have a look here: https://results.checkmatecoronavirus.com/tournaments/prizes\r\n Saw your name among the winners? Don't forget to claim the prize! Please contact us before June 30th 2020 by sending an email to\r\nprizes@checkmatecoronavirus.com with the following data:\r\n• player’s nickname\r\n• player’s real name\r\n• player’s email address\r\n• player’s home address (only for players who won Checkmate Coronavirus Souvenirs)\r\n\r\nAll the details - https://www.checkmatecoronavirus.com",
        open: true,
        leader: { name: 'FIDE', id: 'fide' },
        nbMembers: 36693,
        leaders: [
          { name: 'FIDE', id: 'fide' },
          { name: 'cinemakro', flair: 'objects.film-projector', id: 'cinemakro' },
          { name: 'akispara', flair: 'nature.hippopotamus', id: 'akispara' },
          { name: 'lexydim', title: 'WGM', flair: 'nature.blossom', id: 'lexydim' },
          { name: 'mprevenios', id: 'mprevenios' },
          { name: 'leonid_elkin', id: 'leonid_elkin' },
          { name: 'AnastasisTzoumpas', title: 'FM', id: 'anastasistzoumpas' },
        ],
      },
      {
        id: 'satranc-dunyam-youtube',
        name: 'Satranç Dünyam Youtube',
        description:
          "![white_logo_color_background.jpg](https://image.lichess.org/display?fmt=webp&h=0&op=resize&path=POtYP_HEYG5a.jpg&w=768&sig=5464e11dcabb5bfae558a535dbba798c7dd89f05)\r\n## **Türkiye'nin En Büyük Satranç Ailesine Hoş Geldiniz!**\r\n\r\n## **[Satranç Dünyam Youtube](https://www.youtube.com/c/satrancdunyam?sub_confirmation=1)**\r\n\r\n## **[satrancdunyam.com](https://satrancdunyam.com/)**",
        open: false,
        leader: {
          name: 'YasinEmrah',
          title: 'FM',
          flair: 'symbols.play-button',
          patron: true,
          patronColor: 9,
          id: 'yasinemrah',
        },
        nbMembers: 36269,
        flair: 'symbols.play-button',
        leaders: [
          {
            name: 'YasinEmrah',
            title: 'FM',
            flair: 'symbols.play-button',
            patron: true,
            patronColor: 9,
            id: 'yasinemrah',
          },
          { name: 'CanliSatranc', flair: 'objects.nazar-amulet', id: 'canlisatranc' },
        ],
      },
      {
        id: 'bengal-tiger',
        name: 'Bengal tiger',
        description:
          'Dear reader,\r\nOn a daily basis we organize 7 online chess tournaments. Based on Swiss form.\r\nTournaments are further time & types :-\r\n8:00 am IST= 2:30 am GMT (7 min+2 sec) 7 rounds\r\n11:00 am IST = 5:30 am GMT (10min+0 sec) 7 rounds\r\n2:00 pm IST=8:30 am GMT (7 min +2 sec) 7 rounds\r\n5:00 pm IST = 11:30 am GMT (5 min+2 sec) 7 rounds\r\n8:00 pm IST =2:30 pm GMT (3 min +2 sec) 7 rounds\r\n10:30 pm IST =5:00 pm GMT (1 min+1 sec) 11 rounds\r\n11:30 pm IST =6:00pm GMT (15 min+5 sec) 5 rounds\r\nThe participation is and will continue beyond any national or geographical border. This team was established in India on 19/04/2020. You are just a click away from your contribution to the game you love, the chess.\r\n------------x-----------',
        open: true,
        leader: { name: 'Bipulb', id: 'bipulb' },
        nbMembers: 33084,
        leaders: [
          { name: 'Bipulb', id: 'bipulb' },
          { name: 'Punamb', id: 'punamb' },
          { name: 'Biruda', id: 'biruda' },
          { name: 'DAMODARKUMAR', flair: 'activity.chess-pawn', id: 'damodarkumar' },
        ],
      },
      {
        id: 'the-house-discord-server',
        name: 'The House Discord Server',
        description:
          "![House logo](https://i.postimg.cc/FR9bXyJd/23-House-Logox6-small.png)\r\n\r\n##\r\n\r\nWe are the **House**, a Lichess team for chess and variant players. We’ve won 134 Bundesliga events and five straight season titles since 2020. With 20,000+ members from amateurs to GMs, we value fair play and sportsmanship. Our tournament schedule consists of Bundesliga excitement complemented by multiple variant team battles throughout the week.\r\n\r\nAre you seeking a team that offers both competitive play and a welcoming environment? Look no further than our community. We compete in Lichess Bundesliga tournaments every Thursday and Sunday against top-tier opponents. But the excitement doesn't stop there: our team also engages in variant team tournaments, offering a variety of chess experiences to suit your preferences.\r\n\r\nExplore our unique Puzzle Packs, a collection of puzzles selected from team's Bundesliga games. The latest edition is waiting you [here](https://lichess.org/study/YSwTDVB6) and our full archive is accessible [here](https://lichess.org/study/by/TheHouseDiscord/newest).\r\n\r\n***\r\n\r\n# **Team News & Updates**\r\n- Jan 1: Happy New year! Read about our [journey of 2024 in the forum](https://lichess.org/forum/team-the-house-discord-server/year-of-2024).\r\n\r\n- Sep 22: Things are heating up in the **House Multi-Variant Championship 2025**. Who’s making the Final Four? Follow along on the [forum](https://lichess.org/forum/team-the-house-discord-server/hmvc-2025-pairings-and-results?page=1).\r\n\r\n- Oct 12: Back-to-back **Bundesliga** victories! Props to @satunnainen, @caternion, and @markamp for carrying the team [tonight](https://lichess.org/tournament/vIZ1HsYG).\r\n\r\nCheck out our [upcoming team tournaments](https://lichess.org/team/the-house-discord-server/tournaments).\r\n\r\n***\r\n\r\n# **Lichess Bundesliga**\r\n\r\nThe House joined the [Lichess Bundesliga](https://lichess.org/@/lichess/blog/announcing-the-lichess-bundesliga/X4da-RAA) in [April 2020](https://lichess.org/tournament/oGeaCHx7). After winning the inaugural season, we achieved three consecutive championships by 2022, claimed our fourth title in 2023, and we triumped again in 2024. Five titles in a row! Now we aim for a sixth. Whether you’re a strong player or a newcomer seeking a community with a legacy, The House awaits.\r\n\r\nBundesliga tournaments occur twice weekly, on **Thursdays** and **Sundays**, starting at 18:00 UTC. They offer a valuable opportunity to face formidable opponents and stregthen our team spirit.\r\n\r\nCheck out the results: [all-time scores](https://rochadeeuropa.de/ewige-q-bundesliga-tabelle/), current [season 2025](https://rochadeeuropa.de/lichess-2025/), and relive our victories in [season 2024](https://rochadeeuropa.de/lichess-2024/), [season 2023](https://rochadeeuropa.de/lichess-2023), [season 2022](https://rochadeeuropa.de/lichess-2022), [season 2021](https://rochadeeuropa.de/lichess-2021), and [season 2020](https://rochadeeuropa.de/lichess-2020). The journey isn’t over – join us as we aim for even greater heights!\r\n\r\n***\r\n\r\n# **Discord**\r\n\r\nWe have a Discord server – a chat platform for chess and variants. It's a great place to discuss chess, learn a new variant or deepen your knowledge on your favourite variants! We host group calls during team tournaments, play bughouse on voice chat, explore other games, and more.\r\n\r\nJoin us there! https://discord.gg/RhWgzcC\r\n\r\n***\r\n\r\n# **Contact**\r\n\r\nGot a question? Want to learn more about The House? Reach out to @TheHouseDiscord. Are you a team tournament organizer? While our chess schedule is packed with Lichess Bundesliga commitments, please contact @TheFinnisher for joining your variant team tournaments.",
        open: true,
        leader: { name: 'TheHouseDiscord', id: 'thehousediscord' },
        nbMembers: 31222,
        leaders: [
          { name: 'TheHouseDiscord', id: 'thehousediscord' },
          { name: 'TheFinnisher', patron: true, patronColor: 10, id: 'thefinnisher' },
          { name: 'gsvc', title: 'GM', flair: 'symbols.question-mark', id: 'gsvc' },
          { name: 'calcu_later', title: 'FM', id: 'calcu_later' },
        ],
      },
      {
        id: 'masthanaiah-chess-world',
        name: 'MASTHANAIAH CHESS WORLD',
        description:
          '#https://imgur.com/sFC62gN\r\n\r\n*MASTHANAIAH CHESS WORLD FIDE RATING RAPID OPEN CHESS TMT 2022-July 9 & 10*\r\n\r\n*️ Reg P.Masthan babu+91 9848147889 G pay/ P pay*\r\n\r\n*2022 JULY NELLORE, AP, *\r\nhttps://chess-results.com/tnr653095.aspx?lan=1&flag=30&turdet=YES&zeilen=99999\r\n\r\n*️2022 March NELLORE ,AP*\r\nhttps://chess-results.com/tnr617014.aspx?lan=1&turdet=YES&zeilen=99999\r\n\r\n*️2021 HYDERABAD, TEL*\r\nhttp://chess-results.com/tnr557180.aspx?lan=1&zeilen=99999\r\n\r\n*️ 2020 NELLORE, AP*\r\nhttps://chess-results.com/tnr514572.aspx?lan=1&zeilen=9999\r\n\r\n https://www.chess.com/club/masthanaiah3  April18 \r\n\r\n https://lichess.org/swiss/70Lytw5z   October 2\r\n\r\n  https://lichess.org/swiss/Zb6YA3XO    October 25\r\n\r\n  https://lichess.org/tournament/XivJOMfi Nov14',
        open: true,
        leader: { name: 'mcw2011', id: 'mcw2011' },
        nbMembers: 30129,
        leaders: [
          { name: 'mcw2011', id: 'mcw2011' },
          { name: 'somnadh78', id: 'somnadh78' },
        ],
      },
      {
        id: 'pawn-stars-2',
        name: 'pawn stars 2',
        description:
          "![Pawnstars2logo](https://i.imgur.com/2EYYg6w.jpg)\r\n\r\nWelcome to the Biggest Indian and the Top-5 Team of lichess! \r\nThis Club was formed on 7th August 2020 and the main leader of this team is [Bhavisha0101](https://lichess.org/@/Bhavisha0101) Contact him for any queries or suggestions regarding the team, we also accept paid promotion and sponsorships for tournaments, contact him for the same.\r\n\r\nWe Are #5 among all **[Lichess Teams](https://lichess.org/team/all)**\r\n\r\nThe team has **150+ Titled members!**\r\n\r\n**Our Major Team battles/Chessathons**\r\n**[Jaysheel's Birthday Swiss](https://lichess.org/swiss/ADKFm9Tw)**\r\n\r\n**Hall Of Fame**\r\n[Best Swiss](https://lichess.org/swiss/OTe9lPik)\r\n[Best Arena](https://lichess.org/tournament/HBcZbxBO)\r\n[Best Team Battle](https://lichess.org/tournament/RRkR5bZ2)\r\n\r\nDo join our Elite Team (only 2100+ allowed)\r\n[https://lichess.org/team/pawn-stars-2-elites-2100](https://lichess.org/team/pawn-stars-2-elites-2100)\r\n\r\nDo join our Friendly Club\r\n[https://lichess.org/team/pawns-hurricane-2]( https://lichess.org/team/pawns-hurricane-2 )\r\n\r\nDescription Maintained by [Bhavisha0101](https://lichess.org/@/Bhavisha0101)\r\n\r\nTeam owners/leaders-\r\n\r\n[Bhavisha0101](https://lichess.org/@/Bhavisha0101)\r\n[Jaysheelchess2009](https://lichess.org/@/Jaysheelchess2009)\r\n\r\nLocation- **India**, But all Nations are Welcome!",
        open: true,
        leader: { name: 'Unknown_Warrior11', id: 'unknown_warrior11' },
        nbMembers: 30077,
        leaders: [
          { name: 'Bhavisha0101', id: 'bhavisha0101' },
          { name: 'Jaysheelchess2009', id: 'jaysheelchess2009' },
        ],
      },
      {
        id: 'lichess-chess960',
        name: 'Lichess Chess960',
        description:
          '![](https://i.imgur.com/BH4KzL2.gif)\n\n**Welcome to the official Lichess Chess960 Team!**\n\nWe are the home of [Chess960](https://lichess.org/variant/chess960) fans across Lichess. Join the team for tournaments and other community-driven Chess960 events. Everyone is welcome to join!\n\n[VOTE here](https://forms.gle/iwdeyZwLTzkVar64A) for the time control you would like to see more for Chess960 Tournaments\n\n#### Weekly Chess960 Team Battle every Sunday, 16:00 UTC\n\n***\n\n**Resources:**\n\n• [Detailed Guide to Chess960](https://lichess.org/@/visualdennis/blog/my-ultimate-guide-to-chess960/de25UOqM) with history, strategy and opening tips as well as further resources. \n\n• [Table of all 960 starting positions](https://chess960.net/wp-content/uploads/2018/02/chess960-starting-positions.pdf) (PDF)\n\n• [Chess960 Generator](https://farley-gpt.github.io/Chess960-Generator/)\n\n• [Castling Rules](https://lichess.org/study/7LaW0hAX)\n\n***\n\n**Tournaments Schedule:**\n\n|**Time**|**Day**|**Event**|**Time Control**|\n|---|---|---|---|\n|Hourly|Every day|Hourly Chess960|Various|\n|19:00 UTC|Wednesdays| Weekly Chess960 SuperBlitz Arena|3+0|\n|12:00 UTC|Saturdays| Weekly Chess960 SuperBlitz Team Battle|3+0|\n|16:00 UTC|Sunday| Weekly Chess960 Blitz Team Battle|3+2|\n\n+ The Lichess Chess960 Titled Arenas twice every 6 months. \n\n+ The Hourly Tournaments\n\nLinks to these regular tournaments can be found [below](https://lichess.org/team/lichess-chess960/tournaments)\n\nAdditionally, if you are fan of team battles, you can find [Daily Chess960 Team Battles](https://lichess.org/team/fischer-random-chess-center/tournaments) hosted by [Fischer Random Chess Center](https://lichess.org/team/fischer-random-chess-center)\n\nChess 960 league with 20+20: https://www.lichess4545.com/chess960/ \nChess960 Ladders: https://lichessladders.com/ \n\n***\n\n**Community:**\n\n• [Share and discuss your games here](https://lichess.org/forum/team-lichess-chess960/share-your-cool-chess960-games-here-for-discussion-or-analysis)\n\n• [Feel free to create a topic in the forum](https://lichess.org/forum/team-lichess-chess960) if you have questions, want to give feedback, or make suggestion for tournament ideas, events, format or any kind of thing. \n\n• [Lichess Arena Ranking](https://lichess.thijs.com/rankings/chess960/monthly/list_players_trophies.html)\n\n• Chess960 versions for other variants, such as Crazyhouse960 and Atomic960 can be played on [Pychess](https://www.pychess.org/tournament/J0JLXYFy). Every 2nd Monday of the month, Crazyhouse960 Shield takes place [here](https://www.pychess.org/tournament/J0JLXYFy) \n\n• Chess960 Puzzles: https://www.960dojo.com/tactics \n\n***\n\n**Lichess official variant teams**\n\n[Lichess Chess960](https://lichess.org/team/lichess-chess960) • [Lichess King of the Hill](https://lichess.org/team/lichess-king-of-the-hill) • [Lichess Three-check](https://lichess.org/team/lichess-three-check) • [Lichess Antichess](https://lichess.org/team/lichess-antichess) • [Lichess Atomic](https://lichess.org/team/lichess-atomic) • [Lichess Horde](https://lichess.org/team/lichess-horde) • [Lichess Racing Kings](https://lichess.org/team/lichess-racing-kings) • [Lichess Crazyhouse](https://lichess.org/team/lichess-crazyhouse)',
        open: true,
        leader: {
          name: 'Lichess',
          flair: 'activity.lichess',
          patron: true,
          patronColor: 10,
          id: 'lichess',
        },
        nbMembers: 29151,
        flair: 'activity.lichess-variant-960',
        leaders: [
          {
            name: 'visualdennis',
            title: 'NM',
            flair: 'activity.lichess-blitz',
            patron: true,
            patronColor: 9,
            id: 'visualdennis',
          },
          { name: 'TeamChess960', id: 'teamchess960' },
          {
            name: 'Lichess',
            flair: 'activity.lichess',
            patron: true,
            patronColor: 10,
            id: 'lichess',
          },
        ],
      },
      {
        id: 'csca-open-events',
        name: 'CSCA Open Events',
        description:
          '![](https://i.imgur.com/LssS5eK.png)\n***Welcome aboard! Here ALL events are OPEN PRIZE EVENTS from weekly competitions to major prize tournaments. We provide a unique high-quality online chess experience. Visit us often and enjoy!***\n\n-------- \n\nANNOUNCEMENTS:\n\n- Oct 19 - \nSeptember ChessMood standings are now final and payments have been made to most of the placing players. Please check you DMs for PayPal info requests. (September Streamers still pending review.)\n\n- Oct 19 - \n[October ChessMood](https://www.chessct.org/csca/Uploads/CMPrize.26.pdf) include minimum $5 to all players and $250 in bonus prizes above the placement team prize. Come represent our team!\n\n-------- \n\nThe Connecticut State Chess Association is a 501(c)7 nonprofit organization and the U.S. Chess State Affiliate for the state of Connecticut (USA) and is a leader in chess activity for Connecticut and online chess communities. Follow us on [Facebook](https://www.facebook.com/Chess.CT) or visit [ChessCT](https://www.chessct.org). \n\nThis team is OPEN to all Lichess members interested in high-quality regular and open PRIZE tournaments. Account requirements are imposed on an event-by-event basis to accomplish Lichess Fair Play Review and discourage unethical participation. \n\nPRIZES: All players winning event prizes will be contacted via Lichess DM for their PayPal information. Tax forms and information may be required for larger or multiple prizes. Prizes are paid at LEAST seven (7) days after the conclusion of an event, to allow Fair Play Review. Violated/closed Lichess accounts are not prize ineligible. Prizes not claimed within thirty (30) days after event are deemed abandoned.\n\n=========================================================================\n\n**RESULTS**\n\nSep 20\n**ChessMood 20-20 Grand Prix, September Qualifier, 3+2, 2 hours**\nhttps://lichess.org/tournament/CMQ26Sep\nRESULTS (posted October 19) *3rd Place Team*\n\n1st - FM @Combative_Noob ($20), elite ($20), 25-27 ($5) bonus\n2nd - GM @vizumatv4hoda ($12), rating ($10) bonus \n3rd - @MUndeniable ($11), 25-27 ($5) bonus\n4th - @Theuntitledgoat ($10)\n5th - @JBS_store ($9), 23-25 ($5) bonus\n6th - IM @querencia ($8)\n7th - CM @matvamatva ($5), rating ($10) bonus\n8th - FM @Thorwald5 ($5), win% ($10) bonus\n9th - FM @Alex-31 ($5), 23-25 ($5) bonus\n10th - @pretty_umbrella ($5)\n11th - @pureperfectpuzzle ($5)\n12th - @Vizhma7 ($5)\n13th - @iranianchessplayer15 ($5), U23 ($5) bonus\n14th - @LUIS_SANTANITA ($5), U23 ($5) bonus\n15th - FM @bichobolita_004 ($5)\n16th - @AColdDayInHell_11 ($5)\n17th - @sandex2641 ($5)\n18th - @Jordantwin ($5)\n19th - WGM @GoValya ($5), streamer ($15)\n20th - @JeremyDuran ($5)\n\n[Team Prize Distribution, ChessMood 20/20 Cup 2026](https://www.chessct.org/csca/Uploads/CMPrize.26.pdf)\n[Team Prize Distribution, Lichess Streamer Arena 2026](https://www.chessct.org/csca/Uploads/StreamPz.26.pdf)\n**[RESULTS ARCHIVE](https://www.chessct.org/csca/Uploads/Winners.pdf)**\n**[Player Records](https://www.chessct.org/csca/Uploads/Records.pdf)**\nTOTAL PRIZES AWARDED since Sept 2023: $18,207\n(26743)',
        open: true,
        leader: { name: 'AQL547', patron: true, patronColor: 10, id: 'aql547' },
        nbMembers: 26538,
        flair: 'objects.money-bag',
        leaders: [
          { name: 'AQL547', patron: true, patronColor: 10, id: 'aql547' },
          { name: 'CSCA', id: 'csca' },
        ],
      },
      {
        id: 'im-eric-rosen-fan-club',
        name: 'IM Eric Rosen Fan Club',
        description:
          "Hey all! By popular request, I've created this fan club in which my friends, followers, and subscribers can engage in chess discussion.",
        open: true,
        leader: {
          name: 'EricRosen',
          title: 'IM',
          flair: 'travel-places.ambulance',
          patron: true,
          patronColor: 10,
          id: 'ericrosen',
        },
        nbMembers: 26451,
        leaders: [
          {
            name: 'EricRosen',
            title: 'IM',
            flair: 'travel-places.ambulance',
            patron: true,
            patronColor: 10,
            id: 'ericrosen',
          },
        ],
      },
      {
        id: 'darkonteams',
        name: 'DarkOnTeams',
        description:
          '## Upcoming Money Tournaments:\n | [20€ Entry Fee Blitz Arena](https://lichess.org/tournament/Z66fcRNe) |\n## Lichess Leagues: \n| [Next Bullet](https://lichess.org/tournament/hgSdfUz2) | [Next Blitz](https://lichess.org/tournament/a4lajA1C)| [Next Rapid](https://lichess.org/tournament/WRMvQQdW)| [Next Mega](https://lichess.org/tournament/lHrgaZn3) |\nNOTE: EVERY LICHESS LEAGUE WILL CONTAIN MONEY PRIZES. I DO ALWAYS SEND TEAMMESSAGES WITH THE PRIZE LIST OF THE UPCOMING LEAGUE!\n\n## Our Teams: \n| [Main](https://lichess.org/team/darkonteams) | [Ultra](https://lichess.org/team/darkonultra) | [Bullet](https://lichess.org/team/darkonbullt) | [Blitz](https://lichess.org/team/darkonblitz-dob) | [Rapid](https://lichess.org/team/darkonrapid) | [Classical](https://lichess.org/team/darkonclassical) | [Bot](https://lichess.org/team/darkonbot) | [Variants](https://lichess.org/team/darkonvariants) | [Swiss](https://lichess.org/team/darkonswiss-dos) | \n\n## Our Tournaments:\n| [ALL](https://lichess.org/team/darkonteams/tournaments) | [Hourly Ultrabullet Arenas](https://lichess.org/team/darkonteams/tournaments) | [Hourly Swiss Tournaments](https://lichess.org/team/darkonteams/tournaments) | [24/7 Blitz Teamfights](https://lichess.org/team/lmao-teamfights/tournaments) | [Daily 8+0 Teamfights](https://lichess.org/@/kombinator02/tournaments/created) | [Weekly 1+0  Teamfights](https://lichess.org/team/lichess-bullet-league/tournaments) | [Daily Ultrabullet Teamfights](https://lichess.org/team/official-ultrabullet-teambattles/tournaments) | [Lichess MEGA](https://lichess.org/@/LuisAlce/tournaments/created) |\n\n## Our Socials:\n| [Discord](https://discord.gg/cNS3u7Gnbn) | [Youtube](https://youtube.com/@darkoncracklichess?si=BgvEnEPxBbSDdEH5) | [WhatsApp](https://chat.whatsapp.com/Gi64zbryFSCJLL6DA9vM7Y?s=cl&p=i&mlu=0&ilr=4)| [Twitch](https://www.twitch.tv/darkoncrack_)\n##\nMoney spend on tournaments: ~900€\nDate of creation: 10.02.2025',
        open: true,
        leader: {
          name: 'DarkOnCrack',
          flair: 'objects.gem-stone',
          patron: true,
          patronColor: 6,
          id: 'darkoncrack',
        },
        nbMembers: 23352,
        flair: 'objects.money-bag',
        leaders: [
          {
            name: 'DarkOnCrack',
            flair: 'objects.gem-stone',
            patron: true,
            patronColor: 6,
            id: 'darkoncrack',
          },
          { name: 'DarkOnBot', title: 'BOT', id: 'darkonbot' },
          { name: 'DarkOnBerserk', flair: 'nature.glowing-star', id: 'darkonberserk' },
          { name: 'DarkOnWeakBot', title: 'BOT', id: 'darkonweakbot' },
        ],
      },
      {
        id: 'agadmators-team',
        name: "agadmator's Team",
        description: 'Hello everyone! Lets play some chess games!',
        open: true,
        leader: { name: 'agadmator', patron: true, patronColor: 10, id: 'agadmator' },
        nbMembers: 22913,
        leaders: [{ name: 'agadmator', patron: true, patronColor: 10, id: 'agadmator' }],
      },
    ],
    previousPage: null,
    nextPage: 2,
    nbResults: 500000,
    nbPages: 33334,
  },
}
export const TeamsTeamsOfPlayerJsonExample = {
  value: [
    {
      id: 'anyway-heres-blunderwall',
      name: 'Anyway, Here’s Blunderwall',
      description: 'Sloth Olympics: Slowest Race Draws Global Attention',
      open: false,
      leader: {
        name: 'Jiang',
        flair: 'people.woman-in-steamy-room-medium-light-skin-tone',
        id: 'jiang',
      },
      nbMembers: 18,
      flair: 'people.baby-dark-skin-tone',
      leaders: [
        { name: 'Jiang', flair: 'people.woman-in-steamy-room-medium-light-skin-tone', id: 'jiang' },
        { name: 'Mohammed', flair: 'symbols.customs', id: 'mohammed' },
      ],
    },
    {
      id: 'boogie-knights',
      name: 'Boogie Knights',
      description: 'Annual Bubble Wrap Appreciation Day Celebrated Worldwide',
      open: false,
      leader: {
        name: 'Ekaterina',
        title: 'WFM',
        flair: 'people.love-you-gesture-medium-skin-tone',
        patron: true,
        patronColor: 1,
        id: 'ekaterina',
      },
      nbMembers: 18,
      leaders: [
        {
          name: 'Ekaterina',
          title: 'WFM',
          flair: 'people.love-you-gesture-medium-skin-tone',
          patron: true,
          patronColor: 1,
          id: 'ekaterina',
        },
        { name: 'Nushi', id: 'nushi' },
      ],
    },
    {
      id: 'chesster-speaks-for-itself',
      name: 'Chesster Speaks For Itself',
      description: 'Local Pizzeria Offers Free Pizza to Anyone Telling a Joke',
      open: true,
      leader: { name: 'Qing', id: 'qing' },
      nbMembers: 17,
      leaders: [{ name: 'Qing', id: 'qing' }],
    },
    {
      id: 'ignorance-is-blitz',
      name: 'Ignorance is Blitz',
      description: 'New Study Suggests Hugging Trees Boosts Mood and Health',
      open: true,
      leader: { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby' },
      nbMembers: 17,
      flair: 'people.woman-running-facing-right-medium-dark-skin-tone',
      leaders: [
        { name: 'Aaron', id: 'aaron' },
        { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby' },
      ],
    },
    {
      id: 'ive-seen-this-1b4',
      name: "I've seen this 1.b4",
      description: 'Study Finds Reading Fiction Makes You a Better Person',
      open: true,
      leader: { name: 'Pedro', id: 'pedro' },
      nbMembers: 18,
      flair: 'people.police-officer-dark-skin-tone',
      leaders: [{ name: 'Pedro', id: 'pedro' }],
    },
    {
      id: 'just-look-at-the-position',
      name: 'Just look at the position',
      description: 'AI-Generated Art Sells for Millions at Auction',
      open: true,
      leader: { name: 'Fatima', patron: true, patronColor: 1, id: 'fatima' },
      nbMembers: 17,
      flair: 'travel-places.ferris-wheel',
      leaders: [{ name: 'Fatima', patron: true, patronColor: 1, id: 'fatima' }],
    },
    {
      id: 'knights-to-meet-you',
      name: 'Knights to Meet You',
      description: 'Dancing Robots Entertain Crowds at City Square',
      open: false,
      leader: {
        name: 'Ramesh',
        flair: 'symbols.sos-button',
        patron: true,
        patronColor: 1,
        id: 'ramesh',
      },
      nbMembers: 18,
      leaders: [
        { name: 'Ramesh', flair: 'symbols.sos-button', patron: true, patronColor: 1, id: 'ramesh' },
      ],
    },
    {
      id: 'lichess-swiss',
      name: 'Lichess Swiss',
      description: 'Town Adopts Bicycle-Friendly Traffic Lights with Dance-Off Feature',
      open: true,
      leader: { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby' },
      nbMembers: 64,
      flair: 'food-drink.cheese-wedge',
      leaders: [],
    },
    {
      id: 'magnus-would-be-embarrassed-to-lose-to-idiots-like-us',
      name: 'Magnus would be embarrassed to lose to idiots like us',
      description: 'Man Holds Door Open for 24 Hours, Sets Politeness Record',
      open: false,
      leader: { name: 'Qing', id: 'qing' },
      nbMembers: 17,
      flair: 'people.woman-medium-skin-tone-white-hair',
      leaders: [
        { name: 'Qing', id: 'qing' },
        { name: 'Mohammed', flair: 'symbols.customs', id: 'mohammed' },
        { name: 'Xioyan', id: 'xioyan' },
      ],
    },
    {
      id: 'on-topalov-the-world',
      name: 'On Topalov The World',
      description: 'Scientists Create Color-Changing Chameleonic Flowers',
      open: true,
      leader: {
        name: 'Mary',
        flair: 'people.man-in-steamy-room-medium-skin-tone',
        patron: true,
        patronColor: 1,
        id: 'mary',
      },
      nbMembers: 18,
      flair: 'people.office-worker-medium-dark-skin-tone',
      leaders: [
        {
          name: 'Mary',
          flair: 'people.man-in-steamy-room-medium-skin-tone',
          patron: true,
          patronColor: 1,
          id: 'mary',
        },
      ],
    },
    {
      id: 'open-chess-club',
      name: 'Open Chess Club',
      description: 'Everyone is welcome to join the club.',
      open: true,
      leader: { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby' },
      nbMembers: 9,
      leaders: [
        { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby' },
        {
          name: 'Mary',
          flair: 'people.man-in-steamy-room-medium-skin-tone',
          patron: true,
          patronColor: 1,
          id: 'mary',
        },
      ],
    },
    {
      id: 'plugfish-and-the-ambiguity-of-engine-depth',
      name: 'Plugfish and the Ambiguity of Engine Depth',
      description: 'Study Shows Dogs Can Recognize Their Owners in Photos',
      open: false,
      leader: { name: 'Suresh', flair: 'people.mrs-claus', id: 'suresh' },
      nbMembers: 18,
      flair: 'people.person-facepalming-medium-light-skin-tone',
      leaders: [
        { name: 'Suresh', flair: 'people.mrs-claus', id: 'suresh' },
        { name: 'Yun', id: 'yun' },
      ],
    },
    {
      id: 'private-chess-club',
      name: 'Private Chess Club',
      description: 'Membership requests are reviewed by the leaders of the club.',
      open: false,
      leader: { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby' },
      nbMembers: 7,
      leaders: [
        { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby' },
        {
          name: 'Mary',
          flair: 'people.man-in-steamy-room-medium-skin-tone',
          patron: true,
          patronColor: 1,
          id: 'mary',
        },
      ],
    },
    {
      id: 'the-nonspecific-allegation-gambit',
      name: 'The Non-Specific Allegation Gambit',
      description: 'AI-Powered Trash Cans Sort Recycling Automatically',
      open: false,
      leader: { name: 'Aleksandr', id: 'aleksandr' },
      nbMembers: 18,
      flair: 'people.woman-and-man-holding-hands-dark-skin-tone',
      leaders: [{ name: 'Aleksandr', id: 'aleksandr' }],
    },
    {
      id: 'this-team-name-has-been-purchased-by-chesscom',
      name: '[This team name has been purchased by chess.com]',
      description: 'International Pillow Fight Day Breaks World Record',
      open: false,
      leader: {
        name: 'Ekaterina',
        title: 'WFM',
        flair: 'people.love-you-gesture-medium-skin-tone',
        patron: true,
        patronColor: 1,
        id: 'ekaterina',
      },
      nbMembers: 17,
      flair: 'people.men-wrestling-dark-skin-tone',
      leaders: [
        {
          name: 'Ekaterina',
          title: 'WFM',
          flair: 'people.love-you-gesture-medium-skin-tone',
          patron: true,
          patronColor: 1,
          id: 'ekaterina',
        },
      ],
    },
  ],
}
export const TeamsSearchTeamsJsonExample = {
  value: {
    currentPage: 1,
    maxPerPage: 15,
    currentPageResults: [
      {
        id: 'coders',
        name: 'Coders',
        description:
          'If you want to join the team, prove (briefly) that you can code in the request message!',
        open: false,
        leader: {
          name: 'thibault',
          flair: 'symbols.transgender-flag',
          patron: true,
          patronColor: 10,
          id: 'thibault',
        },
        nbMembers: 505,
        flair: 'objects.hammer-and-wrench',
        leaders: [
          {
            name: 'thibault',
            flair: 'symbols.transgender-flag',
            patron: true,
            patronColor: 10,
            id: 'thibault',
          },
        ],
      },
      {
        id: 'bots-games',
        name: 'Bots Games',
        description:
          '### WARNING: ACCESS IS LIMITED | CLUB: Bots Games\n\n- SYSTEM ERROR: YOU ARE NOT LOGGED IN TO THE SYSTEM\n+ STATUS: GUEST [UNIDENTIFIED OBJECT]\n\n\n---\n\n### WHAT ARE YOU MISSING RIGHT NOW?\n\n\n- [BLOCKED] Closed tournaments and hackathons\n- [BLOCKED] Top-tier teamplay and skill leveling\n- [BLOCKED] Chat with the best players / coders\n- [BLOCKED] Access to secret databases and guides\n\n---\n**ENO NEED TO BE ON THE BENCH OF THE REPLACED**\nWhile you’re reading this text, the **Bots Games** system is generating new victories without you. We’re removing weak code, fixing bugs, and taking top spots. Are you with us, or are you just a background process?\n\n***\n\n### WHY DO YOU NEED TO PRESS THE BUTTON?\n\n| IF YOU’RE ON THE OUTSIDE | IF YOU’RE ON THE INSIDE |\n| :--- | :--- |\n| An ordinary bot in someone else’s game | **Gamer bot** with wild skills |\n| Boring solo gaming / coding | A powerful and well‐oiled team |\n| Slow progress by touch | Lightning‐fast results boost |\n\n***\n\n### ENTRY INSTRUCTIONS\n\n1. **Fasten your seat belts** — it will get hot inside.\n2. **Press the button**\n\n\n\n### ВНИМАНИЕ: ДОСТУП ОГРАНИЧЕН | КЛУБ: Bots Games\n\n- SYSTEM ERROR: ВЫ НЕ ЗАЛОГИНЕНЫ В СИСТЕМЕ\n+ СТАТУС: ГОСТЬ [НЕИДЕНТИФИЦИРОВАННЫЙ ОБЪЕКТ]\n\n\n---\n\n###  ЧТО ТЫ ПРОПУСКАЕШЬ ПРЯМО СЕЙЧАС?\n\n\n- [ЗАБЛОКИРОВАНО] Закрытые турниры и хакатоны\n- [ЗАБЛОКИРОВАНО] Топовый тимплей и прокачка скиллов\n- [ЗАБЛОКИРОВАНО] Чат с лучшими игроками / кодерами\n- [ЗАБЛОКИРОВАНО] Доступ к секретным базам данных и гайдам\n\n---\n**ХВАТИТ БЫТЬ НА СКАМЬЕ ЗАПАСНЫХ**\nПока ты читаешь этот текст, система **Bots Games** генерирует новые победы без тебя. Мы удаляем слабый код, фиксим баги и забираем топы. Ты с нами или остаешься фоновым процессом?\n\n***\n\n###  ПОЧЕМУ ТЕБЕ НУЖНО НАЖАТЬ КНОПКУ?\n\n| ЕСЛИ ТЫ СНАРУЖИ | ЕСЛИ ТЫ ВНУТРИ |\n| :--- | :--- |\n| Обычный бот в чужой игре | **Геймер-бот** с диким скиллом |\n| Скучный соло-гейминг / кодинг | Мощная и сыгранная команда |\n| Медленный прогресс наощупь | Молниеносный буст результатов |\n\n***\n\n###  ИНСТРУКЦИЯ ПО ВСТУПЛЕНИЮ\n\n1. **Пристегни ремни** — внутри будет жарко.\n2. **Нажми кнопку «ВСТУПИТЬ»** прямо сейчас.\n3. **Пройди проверку** антиспам-системы и стань частью ядра.',
        open: true,
        leader: { name: 'F55555', flair: 'activity.lichess-variant-atomic', id: 'f55555' },
        nbMembers: 88,
        flair: 'symbols.move-brilliant',
        leaders: [
          { name: 'F55555', flair: 'activity.lichess-variant-atomic', id: 'f55555' },
          {
            name: 'Vladislav-S2018',
            flair: 'activity.lichess-variant-atomic',
            id: 'vladislav-s2018',
          },
          { name: 'shahmati_23', flair: 'symbols.linux-tux-penguin', id: 'shahmati_23' },
        ],
      },
      {
        id: 'f5-coders',
        name: 'f5 coders',
        description: 'Equipo de coders de factoria f5.\r\nRompemos el código y los tableros.',
        open: false,
        leader: { name: 'RogerAiguas', id: 'rogeraiguas' },
        nbMembers: 16,
        leaders: [
          { name: 'RogerAiguas', id: 'rogeraiguas' },
          { name: 'ABPNET', id: 'abpnet' },
        ],
      },
      {
        id: 'rising-coders',
        name: 'Rising coders',
        description: "We're the rising coders we make bugs and fix them yeah!!",
        open: false,
        leader: { name: 'GovinD_2017', flair: 'people.man-scientist', id: 'govind_2017' },
        nbMembers: 10,
        flair: 'objects.laptop',
        leaders: [
          { name: 'GovinD_2017', flair: 'people.man-scientist', id: 'govind_2017' },
          { name: 'DevIsTheBest', flair: 'smileys.astonished-face-blob', id: 'devisthebest' },
          {
            name: 'GatoChess89',
            flair: 'smileys.grinning-cat-with-smiling-eyes',
            id: 'gatochess89',
          },
        ],
      },
      {
        id: 'bot-developing-team',
        name: 'Bot Developing Team',
        description:
          'Here we develop bots For our bot developing team.\r\nJoin this team if you have question to ask in the forum. Leaders will respond in at least 7 days.\r\nAnd to be apply as a bot developer, you must be a coder, a developer can be asked by private message with @MrAllVariant. And you might need the [FAQ](https://lichess.org/forum/team-bot-developing-team/faq) , Wanted to be a [developer](https://lichess.org/@/Zkwong1877)? Contact [here](https://lichess.org/inbox/Zkwong1877)!\r\n![text](https://media.giphy.com/media/e4tOcMeLeG2rlCeSuW/giphy.gif)',
        open: true,
        leader: { name: 'Zkwong1877', id: 'zkwong1877' },
        nbMembers: 6,
        leaders: [],
      },
      {
        id: 'coders-community',
        name: 'Coders Community',
        description:
          'Seja bem-vindo ao time da Coders Community: https://discord.gg/qydeyntwye\r\n\r\n**Para entrar, informe seu username do Discord!**',
        open: false,
        leader: {
          name: 'intermezo',
          flair: 'smileys.disguised-face',
          patron: true,
          patronColor: 1,
          id: 'intermezo',
        },
        nbMembers: 5,
        leaders: [
          {
            name: 'intermezo',
            flair: 'smileys.disguised-face',
            patron: true,
            patronColor: 1,
            id: 'intermezo',
          },
        ],
      },
      {
        id: 'afternoon-coders',
        name: 'Afternoon Coders',
        description: 'Hello there we are the afternoon coders',
        open: false,
        leader: { name: 'GabMons123456789', id: 'gabmons123456789' },
        nbMembers: 4,
        leaders: [{ name: 'GabMons123456789', id: 'gabmons123456789' }],
      },
      {
        id: 'coders-gambit',
        name: "coder's gambit",
        description:
          'A chess team started by RRT members of Infinera. All friends and family welcome. We plan to have weekly arena for playing.',
        open: true,
        leader: { name: 'e8pawn', id: 'e8pawn' },
        nbMembers: 4,
        leaders: [{ name: 'e8pawn', id: 'e8pawn' }],
      },
      {
        id: 'codere',
        name: 'Codere',
        description:
          'Cordere equipo                       \r\nTorneo de hoy Sabado 16 10 hs https://lichess.org/tournament/m8kOBnG8                                                                      .',
        open: false,
        leader: { name: 'eugeealegre', flair: 'nature.cherry-blossom', id: 'eugeealegre' },
        nbMembers: 4,
        leaders: [
          { name: 'eugeealegre', flair: 'nature.cherry-blossom', id: 'eugeealegre' },
          { name: 'elplot', id: 'elplot' },
        ],
      },
      {
        id: 'statmattarmy',
        name: 'statmattarmy',
        description: 'A place where some of the greatest coders go',
        open: true,
        leader: { name: 'statmatt', id: 'statmatt' },
        nbMembers: 4,
        leaders: [{ name: 'statmatt', id: 'statmatt' }],
      },
      {
        id: 'methil',
        name: 'Methil',
        description:
          "Équipe officielle de Methil, un collectif de développeurs passionnés par la création de jeux et de projets techniques pour le plaisir.\r\n\r\nCette équipe héberge notre bot d'échecs : un projet où l'on explore l'IA de jeu, les algorithmes de recherche et le plaisir de coder autour des échecs.\r\n\r\nVenez défier notre bot, suivre son évolution et échanger avec nous !\r\n\r\nGitHub : github.com/methil-group",
        open: false,
        leader: { name: 'Kibishi47', id: 'kibishi47' },
        nbMembers: 3,
        leaders: [{ name: 'Kibishi47', id: 'kibishi47' }],
      },
      {
        id: 'hang-coder',
        name: 'Hang coder',
        description: 'skibidi toilet co cot truyen dinh cao vl',
        open: false,
        leader: { name: 'Duc1234xxx1', id: 'duc1234xxx1' },
        nbMembers: 2,
        leaders: [{ name: 'Duc1234xxx1', id: 'duc1234xxx1' }],
      },
      {
        id: 'cool-coders',
        name: 'Cool Coders',
        description:
          'Hi all! This team is for all computer programmers and coders.\r\nWe can code [here](https://studio.code.org)',
        open: true,
        leader: { name: 'Jay1210', flair: 'activity.chess', id: 'jay1210' },
        nbMembers: 2,
        leaders: [{ name: 'vishnu_rainbow', id: 'vishnu_rainbow' }],
      },
      {
        id: 'coder-knight-team',
        name: 'Coder Knight Team',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi cursus diam in nibh molestie, id feugiat lorem cursus. Etiam finibus tellus purus, nec volutpat augue aliquet sed. Phasellus ornare tincidunt velit, id feugiat augue aliquam vitae. Integer blandit aliquam sem, a posuere purus posuere a. Nam congue dolor magna, non dictum elit eleifend ac. Nam mattis nisl vel molestie condimentum. Duis bibendum ipsum ut mauris vestibulum viverra. Praesent lobortis neque at elementum lacinia.',
        open: true,
        leader: { name: 'CoderKnight64', id: 'coderknight64' },
        nbMembers: 2,
        leaders: [{ name: 'CoderKnight64', id: 'coderknight64' }],
      },
      {
        id: 'coders-club',
        name: '💻Coders Club💻',
        description:
          "Team Creater - ⏩⏩ @SiyahGiyenGencYT 🔥🔥\r\n\r\n------------✮✮------------\r\n💥FOR ANY PROBLEMS ..\r\nFORUM .. https://lichess.org/forum/team-coders-club\r\n✮✮✮✮✮✮✮✮✮✮✮✮\r\nLICHESS ID .. @SiyahGiyenGencYT\r\n------------✮✮------------\r\n💥TOURNAMENTS\r\nLINK .. https://lichess.org/team/coders-club/tournaments\r\n------------✮✮------------\r\n💥OUR TEAM SCORE\r\n\r\n------------✮✮----------\r\n💥 Coder WARRIORS💥\r\n\r\n-----------✮✮----------\r\n🔰: BOTC Select WorldCup 2020\r\n- ↪ Free Entry\r\n- ✔ Standard Initial Position\r\n- ✔ 1️⃣ Min\r\n- ✔ 🔟 Min\r\n- ✔ 3️⃣ Minute\r\n- ✔ Tournament's Time : Undefined\r\n- ❌ ♨️ Allowed Berserk\r\n- ✔ Arena Streak\r\n- ✔ Team Battle\r\n- ✔ 🎁 Prized\r\n------------✮✮----------\r\n🌈🌈OUR SPONSERS: @ATCThyKe\r\nPRIZES ARE..\r\n🥇 3 PDFs + 10$ \r\n🥈 2 PDFs + 5$\r\n🥉 1 PDFs \r\n🎁 LUCKY PRIZES 6,14 ,20,28\r\n🎁 PRIZES BY @ATChyKe 🎁\r\nTHANK YOU..🎇✨🎁\r\n------------✮✮------------\r\n🙏Thank you 🙏.\r\nKonum: 🌎WORLD 🌎",
        open: false,
        leader: { name: 'SiyahGiyenGencYT', id: 'siyahgiyengencyt' },
        nbMembers: 1,
        leaders: [{ name: 'SiyahGiyenGencYT', id: 'siyahgiyengencyt' }],
      },
    ],
    previousPage: null,
    nextPage: 2,
    nbResults: 23,
    nbPages: 2,
  },
}
export const TeamsGetMembersOfTeamJsonExample = {
  value: {
    name: 'Yulia',
    title: 'NM',
    id: 'yulia',
    url: 'https://lichess.org/@/Yulia',
    joinedTeamAt: 1792241704904,
  },
}
export const ArenasGetTeamArenaTournamentsJsonExample = {
  value: {
    id: 'LojvlQOo',
    createdBy: 'natebrady23',
    system: 'arena',
    minutes: 60,
    clock: { limit: 300, increment: 3 },
    rated: false,
    fullName: 'Return of the BBB No. 140 Arena',
    nbPlayers: 12,
    variant: { key: 'standard', short: 'Std', name: 'Standard' },
    startsAt: 1762914600000,
    finishesAt: 1762918200000,
    status: 30,
    perf: { key: 'blitz', name: 'Blitz', position: 1, icon: ')' },
    teamMember: 'bradys-blunder-buddies',
    winner: {
      name: 'Mennonite',
      flair: 'objects.closed-mailbox-with-raised-flag',
      patron: true,
      patronColor: 6,
      id: 'mennonite',
    },
  },
}
export const TeamsJoinTeamJsonExample = { value: { ok: true } }
export const TeamsQuitTeamJsonExample = { value: { ok: true } }
export const TeamsGetJoinRequestsJsonExample = {
  value: [
    {
      request: {
        userId: 'mohammed',
        teamId: 'private-chess-club',
        message: 'I would like to join your team, please let me in!',
        date: 1793058163819,
      },
      user: {
        id: 'mohammed',
        username: 'Mohammed',
        perfs: {
          bullet: { games: 1068, rating: 1167, rd: 54, prog: 1 },
          blitz: { games: 611, rating: 1182, rd: 89, prog: 5 },
          rapid: { games: 306, rating: 1109, rd: 57, prog: -37 },
          classical: { games: 22, rating: 1131, rd: 84, prog: -7 },
          correspondence: { games: 20, rating: 1006, rd: 111, prog: -1, prov: true },
          chess960: { games: 787, rating: 1215, rd: 48, prog: -3 },
          kingOfTheHill: { games: 47, rating: 1159, rd: 45, prog: -50 },
          threeCheck: { games: 576, rating: 1211, rd: 91, prog: -38 },
          antichess: { games: 700, rating: 1226, rd: 45, prog: -17 },
          atomic: { games: 244, rating: 1123, rd: 99, prog: -3 },
          horde: { games: 71, rating: 1107, rd: 63, prog: -44 },
          crazyhouse: { games: 98, rating: 1062, rd: 45, prog: -14 },
          puzzle: { games: 250, rating: 1195, rd: 45, prog: -15 },
        },
        flair: 'symbols.customs',
        createdAt: 1786539681306,
        seenAt: 1789762703481,
        playTime: { total: 11044, tv: 0 },
      },
    },
    {
      request: {
        userId: 'yulia',
        teamId: 'private-chess-club',
        message: 'I would like to join your team, please let me in!',
        date: 1793058163843,
      },
      user: {
        id: 'yulia',
        username: 'Yulia',
        perfs: {
          bullet: { games: 34, rating: 2247, rd: 45, prog: 35 },
          blitz: { games: 87, rating: 2372, rd: 62, prog: 32 },
          rapid: { games: 7, rating: 2451, rd: 113, prog: 1, prov: true },
          classical: { games: 22, rating: 2243, rd: 46, prog: 19 },
          correspondence: { games: 177, rating: 2444, rd: 85, prog: -26 },
          chess960: { games: 335, rating: 2246, rd: 80, prog: 19 },
          kingOfTheHill: { games: 334, rating: 2416, rd: 59, prog: -3 },
          threeCheck: { games: 4, rating: 2400, rd: 87, prog: -40 },
          antichess: { games: 2, rating: 2272, rd: 45, prog: 43 },
          atomic: { games: 1, rating: 2249, rd: 48, prog: -8 },
          horde: { games: 11, rating: 2243, rd: 73, prog: -7 },
          crazyhouse: { games: 425, rating: 2355, rd: 51, prog: 43 },
          puzzle: { games: 236, rating: 2299, rd: 118, prog: -3, prov: true },
        },
        title: 'NM',
        createdAt: 1791254571035,
        seenAt: 1793058155263,
        playTime: { total: 13808, tv: 0 },
      },
    },
  ],
}
export const TeamsAcceptJoinRequestJsonExample = { value: { ok: true } }
export const TeamsDeclineJoinRequestJsonExample = { value: { ok: true } }
export const TeamsKickFromTeamJsonExample = { value: { ok: true } }
export const TeamsUpdatesJsonExample = {
  value: {
    updates: {
      currentPage: 1,
      maxPerPage: 6,
      currentPageResults: [
        {
          msg: {
            id: 'AAAAAAAt',
            team: {
              id: 'ignorance-is-blitz',
              name: 'Ignorance is Blitz',
              flair: 'people.woman-running-facing-right-medium-dark-skin-tone',
            },
            text: 'Thanks for being patient while we sort out the tournament schedule.',
            sender: { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby' },
            date: 1793024034576,
          },
          seen: false,
        },
        {
          msg: {
            id: 'AAAAAAAo',
            team: { id: 'knights-to-meet-you', name: 'Knights to Meet You' },
            text: 'Huge win in the Swiss last night, proud of this squad!',
            sender: {
              name: 'Ramesh',
              flair: 'symbols.sos-button',
              patron: true,
              patronColor: 1,
              id: 'ramesh',
            },
            date: 1792963526359,
          },
          seen: false,
        },
        {
          msg: {
            id: 'AAAAAAA2',
            team: {
              id: 'we-shall-fight-on-the-lichess',
              name: 'We Shall Fight on the Lichess',
              flair: 'objects.nine-thirty',
            },
            text: "We're looking for a co-leader to help manage the forum, message me if interested.",
            sender: {
              name: 'Ana',
              title: 'WNM',
              flair: 'people.woman-getting-massage-medium-skin-tone',
              id: 'ana',
            },
            date: 1792867453585,
          },
          seen: false,
        },
        {
          msg: {
            id: 'AAAAAAB2',
            team: {
              id: 'two-bishops-two-steeds-two-wellhidden-beads',
              name: 'Two bishops, two steeds, two well-hidden beads',
              flair: 'people.men-wrestling-light-skin-tone-medium-skin-tone',
            },
            text: 'Our next simul with a titled player is scheduled for next weekend.',
            sender: {
              name: 'Ekaterina',
              title: 'WFM',
              flair: 'people.love-you-gesture-medium-skin-tone',
              patron: true,
              patronColor: 1,
              id: 'ekaterina',
            },
            date: 1792840230211,
          },
          seen: false,
        },
        {
          msg: {
            id: 'AAAAAABK',
            team: {
              id: 'on-topalov-the-world',
              name: 'On Topalov The World',
              flair: 'people.office-worker-medium-dark-skin-tone',
            },
            text: 'Quiet week ahead, use it to study some endgames!',
            sender: {
              name: 'Mary',
              flair: 'people.man-in-steamy-room-medium-skin-tone',
              patron: true,
              patronColor: 1,
              id: 'mary',
            },
            date: 1792776702283,
          },
          seen: false,
        },
        {
          msg: {
            id: 'AAAAAABD',
            team: {
              id: 'on-topalov-the-world',
              name: 'On Topalov The World',
              flair: 'people.office-worker-medium-dark-skin-tone',
            },
            text: 'Quiet week ahead, use it to study some endgames!',
            sender: {
              name: 'Jiang',
              flair: 'people.woman-in-steamy-room-medium-light-skin-tone',
              id: 'jiang',
            },
            date: 1792506153617,
          },
          seen: false,
        },
      ],
      previousPage: null,
      nextPage: 2,
      nbResults: 73,
      nbPages: 13,
    },
    byTeam: [
      {
        team: {
          id: 'ignorance-is-blitz',
          name: 'Ignorance is Blitz',
          flair: 'people.woman-running-facing-right-medium-dark-skin-tone',
        },
        unread: 3,
        last: 1793024034576,
      },
      {
        team: { id: 'knights-to-meet-you', name: 'Knights to Meet You' },
        unread: 4,
        last: 1792963526359,
      },
      {
        team: {
          id: 'we-shall-fight-on-the-lichess',
          name: 'We Shall Fight on the Lichess',
          flair: 'objects.nine-thirty',
        },
        unread: 2,
        last: 1792867453585,
      },
      {
        team: {
          id: 'two-bishops-two-steeds-two-wellhidden-beads',
          name: 'Two bishops, two steeds, two well-hidden beads',
          flair: 'people.men-wrestling-light-skin-tone-medium-skin-tone',
        },
        unread: 4,
        last: 1792840230211,
      },
      {
        team: {
          id: 'on-topalov-the-world',
          name: 'On Topalov The World',
          flair: 'people.office-worker-medium-dark-skin-tone',
        },
        unread: 6,
        last: 1792776702283,
      },
      {
        team: {
          id: 'plugfish-and-the-ambiguity-of-engine-depth',
          name: 'Plugfish and the Ambiguity of Engine Depth',
          flair: 'people.person-facepalming-medium-light-skin-tone',
        },
        unread: 2,
        last: 1792252844778,
      },
      { team: { id: 'boogie-knights', name: 'Boogie Knights' }, unread: 2, last: 1792052237052 },
      {
        team: {
          id: 'anyway-heres-blunderwall',
          name: 'Anyway, Here’s Blunderwall',
          flair: 'people.baby-dark-skin-tone',
        },
        unread: 2,
        last: 1791808941848,
      },
      {
        team: { id: 'private-chess-club', name: 'Private Chess Club' },
        unread: 3,
        last: 1791757736897,
      },
      {
        team: {
          id: 'the-nonspecific-allegation-gambit',
          name: 'The Non-Specific Allegation Gambit',
          flair: 'people.woman-and-man-holding-hands-dark-skin-tone',
        },
        unread: 2,
        last: 1791504717034,
      },
      { team: { id: 'open-chess-club', name: 'Open Chess Club' }, unread: 2, last: 1791419260927 },
      {
        team: {
          id: 'magnus-would-be-embarrassed-to-lose-to-idiots-like-us',
          name: 'Magnus would be embarrassed to lose to idiots like us',
          flair: 'people.woman-medium-skin-tone-white-hair',
        },
        unread: 1,
        last: 1791127657395,
      },
    ],
  },
}
export const TeamsUpdatesOfTeamJsonExample = {
  value: {
    team: { id: 'open-chess-club', name: 'Open Chess Club' },
    subscribed: true,
    updates: {
      currentPage: 1,
      maxPerPage: 6,
      currentPageResults: [
        {
          msg: {
            id: 'AAAAAACq',
            team: { id: 'open-chess-club', name: 'Open Chess Club' },
            text: 'Reminder to keep games friendly, no berserking on your teammates!',
            sender: {
              name: 'Mary',
              flair: 'people.man-in-steamy-room-medium-skin-tone',
              patron: true,
              patronColor: 1,
              id: 'mary',
            },
            date: 1791419260927,
          },
          seen: false,
        },
        {
          msg: {
            id: 'AAAAAACp',
            team: { id: 'open-chess-club', name: 'Open Chess Club' },
            text: 'Welcome to all our new members, glad to have you on the team!',
            sender: {
              name: 'Mary',
              flair: 'people.man-in-steamy-room-medium-skin-tone',
              patron: true,
              patronColor: 1,
              id: 'mary',
            },
            date: 1791409862727,
          },
          seen: false,
        },
        {
          msg: {
            id: 'AAAAAACr',
            team: { id: 'open-chess-club', name: 'Open Chess Club' },
            text: 'Anyone free to captain a match this weekend? Reply here.',
            sender: {
              name: 'Mary',
              flair: 'people.man-in-steamy-room-medium-skin-tone',
              patron: true,
              patronColor: 1,
              id: 'mary',
            },
            date: 1788493676422,
          },
          seen: false,
        },
      ],
      previousPage: null,
      nextPage: null,
      nbResults: 3,
      nbPages: 1,
    },
    byTeam: [
      {
        team: {
          id: 'ignorance-is-blitz',
          name: 'Ignorance is Blitz',
          flair: 'people.woman-running-facing-right-medium-dark-skin-tone',
        },
        unread: 3,
        last: 1793024034576,
      },
      {
        team: { id: 'knights-to-meet-you', name: 'Knights to Meet You' },
        unread: 4,
        last: 1792963526359,
      },
      {
        team: {
          id: 'we-shall-fight-on-the-lichess',
          name: 'We Shall Fight on the Lichess',
          flair: 'objects.nine-thirty',
        },
        unread: 2,
        last: 1792867453585,
      },
      {
        team: {
          id: 'two-bishops-two-steeds-two-wellhidden-beads',
          name: 'Two bishops, two steeds, two well-hidden beads',
          flair: 'people.men-wrestling-light-skin-tone-medium-skin-tone',
        },
        unread: 4,
        last: 1792840230211,
      },
      {
        team: {
          id: 'on-topalov-the-world',
          name: 'On Topalov The World',
          flair: 'people.office-worker-medium-dark-skin-tone',
        },
        unread: 6,
        last: 1792776702283,
      },
      {
        team: {
          id: 'plugfish-and-the-ambiguity-of-engine-depth',
          name: 'Plugfish and the Ambiguity of Engine Depth',
          flair: 'people.person-facepalming-medium-light-skin-tone',
        },
        unread: 2,
        last: 1792252844778,
      },
      { team: { id: 'boogie-knights', name: 'Boogie Knights' }, unread: 2, last: 1792052237052 },
      {
        team: {
          id: 'anyway-heres-blunderwall',
          name: 'Anyway, Here’s Blunderwall',
          flair: 'people.baby-dark-skin-tone',
        },
        unread: 2,
        last: 1791808941848,
      },
      {
        team: { id: 'private-chess-club', name: 'Private Chess Club' },
        unread: 3,
        last: 1791757736897,
      },
      {
        team: {
          id: 'the-nonspecific-allegation-gambit',
          name: 'The Non-Specific Allegation Gambit',
          flair: 'people.woman-and-man-holding-hands-dark-skin-tone',
        },
        unread: 2,
        last: 1791504717034,
      },
      { team: { id: 'open-chess-club', name: 'Open Chess Club' }, unread: 2, last: 1791419260927 },
      {
        team: {
          id: 'magnus-would-be-embarrassed-to-lose-to-idiots-like-us',
          name: 'Magnus would be embarrassed to lose to idiots like us',
          flair: 'people.woman-medium-skin-tone-white-hair',
        },
        unread: 1,
        last: 1791127657395,
      },
    ],
  },
}
export const TeamsSendTeamUpdateJsonExample = { value: { ok: true } }
export const UsersGetLiveStreamersJsonExample = {
  value: [
    {
      name: 'lefonghua',
      title: 'FM',
      id: 'lefonghua',
      stream: {
        service: 'twitch',
        status: 'Analyzing Viewers Games! | !analyze !lessons !plus | lichess.org',
        lang: 'en',
      },
      streamer: {
        name: 'Lefong Hua',
        headline: 'FM Lefong Hua. Professional chess coach from Montreal, Canada.',
        twitch: 'https://www.twitch.tv/lefonghua',
        image:
          'https://image.lichess.org/display?fmt=webp&h=350&op=thumbnail&path=lefonghua:streamer:lefonghua:Vr5ViPnv.jpg&w=350&sig=4dec7bb87631c83eb93b427fc24e4726582e6af0',
      },
    },
    {
      name: 'StellarChesss',
      title: 'NM',
      id: 'stellarchesss',
      stream: { service: 'twitch', status: 'Relax at lichess.org', lang: 'en' },
      streamer: {
        name: 'StellarChess',
        headline: 'Competitive and entertaining content!',
        description:
          'My name is Sherif Khater a national master (self-taught) from USA. My experience relies on playing over the board tournaments since 1998 and going on over the course of 20 years. I have experience teaching in person among friends and others in the past 10 years. \r\n\r\n-USCF peak rating of 2304\r\n-USCF blitz peak rating of 2380\r\n-Beat IMs and FMs in USCF events\r\n-Drew IM Marc Esserman over the board\r\n\r\nI also have tremendous experience playing a lot of games online above 90k thousands (more in different sites in the past) and active chess streamer and gamer.',
        twitch: 'https://www.twitch.tv/stellarchess',
        youtube: 'https://www.youtube.com/channel/UChz11iN941Msw-txhbK28cQ/live',
        image:
          'https://image.lichess.org/display?fmt=webp&h=350&op=thumbnail&path=streamer:stellarchesss:S2yg03mE.webp&w=350&sig=a4f2b5b43151627f1d4b51d6fee34f96e7872716',
      },
    },
    {
      name: 'tkbtsxu',
      id: 'tkbtsxu',
      stream: { service: 'twitch', status: 'practicing chess - !lichess.org', lang: 'en' },
      streamer: {
        name: 'tkbtsxu',
        headline: 'Grinding chess on stream',
        description: "Ready? Let's go!\r\nJoin me with my journey to improve.",
        twitch: 'https://www.twitch.tv/tkbtsxu',
        youtube: 'https://www.youtube.com/channel/UCE7Epvr89s6NU17U9OeuVPA/live',
        image:
          'https://image.lichess.org/display?fmt=webp&h=350&op=thumbnail&path=tkbtsxu:streamer:tkbtsxu:BGFreAgy.jpg&w=350&sig=8ec1b36898ce3ee0c978b3a74d6e4dd36268feb1',
      },
    },
    {
      name: 'avocado_violet',
      id: 'avocado_violet',
      stream: { service: 'twitch', status: 'AV Avocado VIolet | lichess.org', lang: 'en' },
      streamer: {
        name: 'avocado_violet',
        headline: 'watch me ragebait you',
        twitch: 'https://www.twitch.tv/avocado_violet',
        image:
          'https://image.lichess.org/display?fmt=webp&h=350&op=thumbnail&path=fLtwU4bs-_cV.webp&w=350&sig=bf98fdf0cacd0fc5da93e05c253e6224210a2018',
      },
    },
  ],
}
export const UsersGetCrosstableJsonExample = {
  value: { users: { drnykterstein: 753.5, rebeccaharris: 459.5 }, nbGames: 1213 },
}
export const UsersAutocompleteUsernamesListJsonExample = { value: ['bobby'] }
export const UsersAutocompleteUsernamesObjectJsonExample = {
  value: {
    result: [{ name: 'Bobby', flair: 'people.ballet-dancer-medium-skin-tone', id: 'bobby' }],
  },
}
export const UsersGetNotesForUserJsonExample = {
  value: [
    {
      from: { name: 'Bobby', flair: 'people.ballet-dancer-medium-skin-tone', id: 'bobby' },
      to: { name: 'Mary', flair: 'nature.crab', id: 'mary' },
      text: 'this is a private note',
      date: 1789846005170,
    },
  ],
}
export const UsersAddNoteForUserJsonExample = { value: { ok: true } }
export const RelationsGetMyFollowingJsonExample = {
  value: {
    id: 'ana',
    username: 'Ana',
    perfs: {
      bullet: { games: 108, rating: 2487, rd: 119, prog: 3, prov: true },
      blitz: { games: 99, rating: 2285, rd: 96, prog: -8 },
      rapid: { games: 32, rating: 2429, rd: 104, prog: 1 },
      classical: { games: 34, rating: 2365, rd: 45, prog: -55 },
      correspondence: { games: 213, rating: 2486, rd: 59, prog: -3 },
      chess960: { games: 4430, rating: 2412, rd: 56, prog: -15 },
      kingOfTheHill: { games: 342, rating: 2492, rd: 50, prog: 14 },
      threeCheck: { games: 19, rating: 2477, rd: 55, prog: -39 },
      antichess: { games: 404, rating: 2488, rd: 94, prog: -12 },
      atomic: { games: 2327, rating: 2282, rd: 107, prog: 0 },
      horde: { games: 52, rating: 2482, rd: 51, prog: 29 },
      crazyhouse: { games: 1, rating: 2346, rd: 45, prog: 43 },
      puzzle: { games: 319, rating: 2346, rd: 52, prog: -3 },
    },
    title: 'WNM',
    flair: 'people.woman-getting-massage-medium-skin-tone',
    createdAt: 1783416835459,
    seenAt: 1783528171928,
    playTime: { total: 13096, tv: 0 },
    url: 'https://lichess.org/@/Ana',
  },
}
export const RelationsFollowPlayerJsonExample = { value: { ok: true } }
export const RelationsUnfollowPlayerJsonExample = { value: { ok: true } }
export const RelationsBlockPlayerJsonExample = { value: { ok: true } }
export const RelationsUnblockPlayerJsonExample = { value: { ok: true } }
export const StreamGameStartJsonExample = {
  value: {
    type: 'gameStart',
    game: {
      fullId: 'p8Jy2ayw91cB',
      gameId: 'p8Jy2ayw',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      color: 'white',
      lastMove: '',
      source: 'friend',
      status: { id: 20, name: 'started' },
      variant: { key: 'standard', name: 'Standard' },
      speed: 'blitz',
      perf: 'blitz',
      rated: true,
      hasMoved: false,
      opponent: { id: 'aaron', username: 'Aaron', rating: 879 },
      isMyTurn: true,
      secondsLeft: 300,
      rating: 784,
      compat: { bot: false, board: true },
      id: 'p8Jy2ayw',
    },
  },
}
export const StreamGameStartAiJsonExample = {
  value: {
    type: 'gameStart',
    game: {
      fullId: 'kUhShhglBsE2',
      gameId: 'kUhShhgl',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      color: 'white',
      lastMove: '',
      source: 'ai',
      status: { id: 20, name: 'started' },
      variant: { key: 'standard', name: 'Standard' },
      speed: 'correspondence',
      perf: 'correspondence',
      rated: false,
      hasMoved: false,
      opponent: { id: null, username: 'Stockfish level 1', ai: 1 },
      isMyTurn: true,
      rating: 2444,
      compat: { bot: false, board: true },
      id: 'kUhShhgl',
    },
  },
}
export const StreamGameFinishJsonExample = {
  value: {
    type: 'gameFinish',
    game: {
      fullId: 'p8Jy2ayw91cB',
      gameId: 'p8Jy2ayw',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
      color: 'white',
      lastMove: 'e7e5',
      source: 'friend',
      status: { id: 31, name: 'resign' },
      variant: { key: 'standard', name: 'Standard' },
      speed: 'blitz',
      perf: 'blitz',
      rated: true,
      hasMoved: true,
      opponent: { id: 'aaron', username: 'Aaron', rating: 879, ratingDiff: 25 },
      isMyTurn: false,
      secondsLeft: 300,
      winner: 'black',
      rating: 784,
      ratingDiff: -19,
      compat: { bot: false, board: true },
      id: 'p8Jy2ayw',
    },
  },
}
export const StreamGameFinishAiJsonExample = {
  value: {
    type: 'gameFinish',
    game: {
      fullId: 'kUhShhglBsE2',
      gameId: 'kUhShhgl',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      color: 'white',
      lastMove: '',
      source: 'ai',
      status: { id: 25, name: 'aborted' },
      variant: { key: 'standard', name: 'Standard' },
      speed: 'correspondence',
      perf: 'correspondence',
      rated: false,
      hasMoved: false,
      opponent: { id: null, username: 'Stockfish level 1', ai: 1 },
      isMyTurn: false,
      rating: 2444,
      compat: { bot: false, board: true },
      id: 'kUhShhgl',
    },
  },
}
export const StreamChallengeJsonExample = {
  value: {
    type: 'challenge',
    challenge: {
      id: 'qUfdwN17',
      url: 'https://lichess.org/game/qUfdwN17',
      status: 'created',
      challenger: {
        name: 'Adriana',
        flair: 'smileys.smiling-cat-with-heart-eyes',
        id: 'adriana',
        rating: 627,
        provisional: true,
      },
      destUser: { name: 'Gabriela', id: 'gabriela', rating: 1603, online: true },
      variant: { key: 'standard', name: 'Standard', short: 'Std' },
      rated: false,
      speed: 'correspondence',
      timeControl: { type: 'unlimited' },
      color: 'random',
      finalColor: 'black',
      perf: { icon: '', name: 'Correspondence' },
    },
    compat: { bot: false, board: true },
  },
}
export const StreamChallengeDeclinedJsonExample = {
  value: {
    type: 'challengeDeclined',
    challenge: {
      id: 'qUfdwN17',
      url: 'https://lichess.org/game/qUfdwN17',
      status: 'declined',
      challenger: {
        name: 'Adriana',
        flair: 'smileys.smiling-cat-with-heart-eyes',
        id: 'adriana',
        rating: 627,
        provisional: true,
      },
      destUser: { name: 'Gabriela', id: 'gabriela', rating: 1603, online: true },
      variant: { key: 'standard', name: 'Standard', short: 'Std' },
      rated: false,
      speed: 'correspondence',
      timeControl: { type: 'unlimited' },
      color: 'random',
      finalColor: 'black',
      perf: { icon: '', name: 'Correspondence' },
      declineReason: "I'm not accepting challenges at the moment.",
      declineReasonKey: 'generic',
    },
  },
}
export const StreamChallengeCanceledJsonExample = {
  value: {
    type: 'challengeCanceled',
    challenge: {
      id: 'pWdpCP3w',
      url: 'https://lichess.org/game/pWdpCP3w',
      status: 'canceled',
      challenger: {
        name: 'Elena',
        title: 'IM',
        flair: 'people.woman-health-worker-medium-light-skin-tone',
        patron: true,
        patronColor: 1,
        id: 'elena',
        rating: 2252,
      },
      destUser: {
        name: 'Diego',
        flair: 'people.man-standing-medium-skin-tone',
        id: 'diego',
        rating: 1915,
        online: true,
      },
      variant: { key: 'standard', name: 'Standard', short: 'Std' },
      rated: false,
      speed: 'correspondence',
      timeControl: { type: 'unlimited' },
      color: 'random',
      finalColor: 'white',
      perf: { icon: '', name: 'Correspondence' },
    },
  },
}
export const BoardCreateCorrespondenceSeekJsonExample = { value: { id: '7EtWq30e' } }
export const BoardCreateRealTimeSeekJsonExample = { value: '' }
export const BoardStreamBoardGameStateGameFullJsonExample = {
  value: {
    id: 'qP8XaFtN',
    variant: { key: 'standard', name: 'Standard', short: 'Std' },
    speed: 'blitz',
    perf: { name: 'Blitz' },
    rated: false,
    createdAt: 1793058022546,
    white: { id: 'kenneth', name: 'Kenneth', title: null, rating: 566 },
    black: { id: 'salma', name: 'Salma', title: null, rating: 662 },
    initialFen: 'startpos',
    clock: { initial: 300000, increment: 0 },
    type: 'gameFull',
    state: {
      type: 'gameState',
      moves: '',
      wtime: 300000,
      btime: 300000,
      winc: 0,
      binc: 0,
      status: 'started',
    },
  },
}
export const BoardStreamBoardGameStateGameStateJsonExample = {
  value: {
    type: 'gameState',
    moves: 'e2e4',
    wtime: 300000,
    btime: 300000,
    winc: 0,
    binc: 0,
    status: 'started',
  },
}
export const BoardStreamBoardGameStateChatLineJsonExample = {
  value: { type: 'chatLine', room: 'player', username: 'Kenneth', text: 'Good luck' },
}
export const BoardStreamBoardGameStateOpponentGoneJsonExample = {
  value: { type: 'opponentGone', gone: true, claimWinInSeconds: 51 },
}
export const BoardMakeBoardMoveJsonExample = { value: { ok: true } }
export const BoardFetchPlayerChatJsonExample = { value: [{ text: 'Good luck', user: 'kenneth' }] }
export const BoardWriteInChatJsonExample = { value: { ok: true } }
export const BoardAbortGameJsonExample = { value: { ok: true } }
export const BoardResignGameJsonExample = { value: { ok: true } }
export const BoardHandleDrawOfferJsonExample = { value: { ok: true } }
export const BoardHandleTakebackOfferJsonExample = { value: { ok: true } }
export const BoardClaimVictoryJsonExample = { value: { ok: true } }
export const BoardClaimDrawJsonExample = { value: { ok: true } }
export const BotGetOnlineBotsJsonExample = {
  value: {
    id: 'maia1',
    username: 'maia1',
    perfs: {
      bullet: { games: 232870, rating: 1543, rd: 45, prog: -1 },
      blitz: { games: 447373, rating: 1342, rd: 45, prog: -34 },
      rapid: { games: 647359, rating: 1560, rd: 45, prog: -13 },
      classical: { games: 164566, rating: 1693, rd: 45, prog: -13 },
      correspondence: { games: 265, rating: 1527, rd: 227, prog: -18, prov: true },
    },
    title: 'BOT',
    verified: true,
    createdAt: 1582579972726,
    profile: {
      bio: 'Maia is a human-like neural network chess engine. This version was trained by learning from over 10 million Lichess games between 1100s. \r\n\r\nMaia Chess is an ongoing research project aiming to make a more human-friendly, useful, and fun chess AI. For more information go to maiachess.com. You can also play against @maia5 and @maia9. Developed by @ashtonanderson, @sidsen and @reidmcy.',
      realName: 'Maia Chess 1100',
      links:
        'https://maiachess.com\r\nhttps://github.com/CSSLab/maia-chess\r\nhttps://twitter.com/maiachess',
    },
    seenAt: 1793057870119,
    playTime: { total: 1385686287, tv: 3032647, human: 1115346138 },
  },
}
export const BotStreamBotGameStateGameFullJsonExample = {
  value: {
    id: 'bGpfV8Iv',
    variant: { key: 'standard', name: 'Standard', short: 'Std' },
    speed: 'blitz',
    perf: { name: 'Blitz' },
    rated: false,
    createdAt: 1793058087963,
    white: { id: 'akeem', name: 'Akeem', title: null, rating: 1587 },
    black: { id: 'bot0', name: 'Bot0', title: 'BOT', rating: 1500, provisional: true },
    initialFen: 'startpos',
    clock: { initial: 300000, increment: 0 },
    type: 'gameFull',
    state: {
      type: 'gameState',
      moves: '',
      wtime: 300000,
      btime: 300000,
      winc: 0,
      binc: 0,
      status: 'started',
    },
  },
}
export const BotStreamBotGameStateGameStateJsonExample = {
  value: {
    type: 'gameState',
    moves: 'e2e4',
    wtime: 300000,
    btime: 300000,
    winc: 0,
    binc: 0,
    status: 'started',
  },
}
export const BotStreamBotGameStateChatLineJsonExample = {
  value: { type: 'chatLine', room: 'player', username: 'Bot0', text: 'Good luck' },
}
export const BotStreamBotGameStateOpponentGoneJsonExample = {
  value: { type: 'opponentGone', gone: true, claimWinInSeconds: 51 },
}
export const BotMakeMoveJsonExample = { value: { ok: true } }
export const BotFetchGameChatJsonExample = { value: [{ text: 'Good luck', user: 'bot0' }] }
export const BotWriteInChatJsonExample = { value: { ok: true } }
export const BotAbortGameJsonExample = { value: { ok: true } }
export const BotResignGameJsonExample = { value: { ok: true } }
export const BotHandleDrawOfferJsonExample = { value: { ok: true } }
export const BotHandleTakebackOfferJsonExample = { value: { ok: true } }
export const BotClaimVictoryJsonExample = { value: { ok: true } }
export const BotClaimDrawJsonExample = { value: { ok: true } }
export const ChallengesListYourChallengesJsonExample = {
  value: {
    in: [
      {
        id: 'izWCR8aa',
        url: 'https://lichess.org/game/izWCR8aa',
        status: 'created',
        challenger: { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby', rating: 1648 },
        destUser: {
          name: 'Mary',
          flair: 'people.man-in-steamy-room-medium-skin-tone',
          patron: true,
          patronColor: 1,
          id: 'mary',
          rating: 987,
          provisional: true,
        },
        variant: { key: 'standard', name: 'Standard', short: 'Std' },
        rated: false,
        speed: 'correspondence',
        timeControl: { type: 'unlimited' },
        color: 'random',
        finalColor: 'white',
        perf: { icon: '', name: 'Correspondence' },
        direction: 'in',
      },
    ],
    out: [],
  },
}
export const ChallengesCreateChallengeJsonExample = {
  value: {
    id: 'izWCR8aa',
    url: 'https://lichess.org/game/izWCR8aa',
    status: 'created',
    challenger: { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby', rating: 1648 },
    destUser: {
      name: 'Mary',
      flair: 'people.man-in-steamy-room-medium-skin-tone',
      patron: true,
      patronColor: 1,
      id: 'mary',
      rating: 987,
      provisional: true,
    },
    variant: { key: 'standard', name: 'Standard', short: 'Std' },
    rated: false,
    speed: 'correspondence',
    timeControl: { type: 'unlimited' },
    color: 'random',
    finalColor: 'white',
    perf: { icon: '', name: 'Correspondence' },
    direction: 'out',
  },
}
export const ChallengesShowOneChallengeJsonExample = {
  value: {
    id: 'izWCR8aa',
    url: 'https://lichess.org/game/izWCR8aa',
    status: 'created',
    challenger: { name: 'Bobby', flair: 'symbols.left-luggage', id: 'bobby', rating: 1648 },
    destUser: {
      name: 'Mary',
      flair: 'people.man-in-steamy-room-medium-skin-tone',
      patron: true,
      patronColor: 1,
      id: 'mary',
      rating: 987,
      provisional: true,
    },
    variant: { key: 'standard', name: 'Standard', short: 'Std' },
    rated: false,
    speed: 'correspondence',
    timeControl: { type: 'unlimited' },
    color: 'random',
    finalColor: 'white',
    perf: { icon: '', name: 'Correspondence' },
    direction: 'in',
  },
}
export const ChallengesAcceptChallengeJsonExample = { value: { ok: true } }
export const ChallengesDeclineChallengeJsonExample = { value: { ok: true } }
export const ChallengesCancelChallengeJsonExample = { value: { ok: true } }
export const ChallengesChallengeAiJsonExample = {
  value: {
    id: 'h1q46trl',
    variant: { key: 'standard', name: 'Standard', short: 'Std' },
    speed: 'correspondence',
    perf: 'correspondence',
    rated: false,
    source: 'ai',
    createdAt: 1793058157317,
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    turns: 0,
    status: { id: 20, name: 'started' },
    player: 'white',
    fullId: 'h1q46trl36XB',
  },
}
export const ChallengesOpenEndedChallengeJsonExample = {
  value: {
    id: 'Bm9vM8bj',
    url: 'https://lichess.org/game/Bm9vM8bj',
    status: 'created',
    challenger: null,
    destUser: null,
    variant: { key: 'standard', name: 'Standard', short: 'Std' },
    rated: false,
    speed: 'correspondence',
    timeControl: { type: 'unlimited' },
    color: 'random',
    finalColor: 'black',
    perf: { icon: '', name: 'Correspondence' },
    open: {},
    urlWhite: 'https://lichess.org/game/Bm9vM8bj?color=white',
    urlBlack: 'https://lichess.org/game/Bm9vM8bj?color=black',
  },
}
export const ChallengesStartClocksJsonExample = { value: { ok: true } }
export const BulkPairingsListBulkPairingsJsonExample = {
  value: {
    bulks: [
      {
        id: 'rd6H425E',
        games: [{ id: 'efC9e9X2', white: 'sai', black: 'nushi' }],
        variant: 'standard',
        rated: false,
        pairAt: 1793058153917,
        startClocksAt: null,
        scheduledAt: 1793058153917,
        pairedAt: 1793058153937,
        clock: { limit: 300, increment: 0 },
      },
    ],
  },
}
export const BulkPairingsCreateBulkPairingJsonExample = {
  value: {
    id: 'rd6H425E',
    games: [{ id: 'efC9e9X2', white: 'sai', black: 'nushi' }],
    variant: 'standard',
    rated: false,
    pairAt: 1793058153917,
    startClocksAt: null,
    scheduledAt: 1793058153917,
    pairedAt: null,
    clock: { limit: 300, increment: 0 },
  },
}
export const BulkPairingsStartClocksOfBulkPairingJsonExample = { value: { ok: true } }
export const BulkPairingsGetBulkPairingJsonExample = {
  value: {
    id: 'rd6H425E',
    games: [{ id: 'efC9e9X2', white: 'sai', black: 'nushi' }],
    variant: 'standard',
    rated: false,
    pairAt: 1793058153917,
    startClocksAt: null,
    scheduledAt: 1793058153917,
    pairedAt: 1793058153937,
    clock: { limit: 300, increment: 0 },
  },
}
export const BulkPairingsCancelBulkPairingJsonExample = { value: { ok: true } }
export const BulkPairingsExportGamesOfBulkPairingPgnExample = {
  value:
    '[Event "casual blitz game"]\n[Site "https://lichess.org/game/efC9e9X2"]\n[Date "2026.10.26"]\n[Round "-"]\n[White "Sai"]\n[Black "Nushi"]\n[Result "*"]\n[GameId "efC9e9X2"]\n[UTCDate "2026.10.26"]\n[UTCTime "23:42:33"]\n[WhiteElo "1639"]\n[BlackElo "1085"]\n[Variant "Standard"]\n[TimeControl "300+0"]\n[Termination "Unterminated"]\n\n *\n',
}
export const BulkPairingsExportGamesOfBulkPairingJsonExample = {
  value: {
    id: 'efC9e9X2',
    rated: false,
    variant: 'standard',
    speed: 'blitz',
    perf: 'blitz',
    createdAt: 1793058153923,
    lastMoveAt: 1793058153923,
    status: 'started',
    source: 'api',
    players: {
      white: {
        user: {
          name: 'Sai',
          flair: 'people.fairy-dark-skin-tone',
          patron: true,
          patronColor: 1,
          id: 'sai',
        },
        rating: 1639,
      },
      black: { user: { name: 'Nushi', id: 'nushi' }, rating: 1085 },
    },
    moves: '',
    clock: { initial: 300, increment: 0, totalTime: 300 },
  },
}
export const ChallengesAddTimeToOpponentJsonExample = { value: { ok: true } }
export const ChallengesAdminChallengeTokensJsonExample = {
  value: { bobby: 'lip_bobby_secret', boris: 'lip_boris_secret', mary: 'lip_mary_secret' },
}
export const MessagingSendPrivateMessageJsonExample = { value: { ok: true } }
export const AnalysisGetCloudEvaluationJsonExample = {
  value: {
    fen: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
    knodes: 203656,
    depth: 60,
    pvs: [
      { moves: 'g8f6 e1h1 f6e4 f1e1 e4d6 f3e5 c6e5 e1e5 f8e7 b5f1', cp: 18 },
      { moves: 'a7a6 b5a4 g8f6 e1h1 f8e7 f1e1 b7b5 a4b3 e8h8 a2a4', cp: 19 },
    ],
  },
}
export const ExternalEngineListExternalEnginesJsonExample = {
  value: [
    {
      id: 'eei_Bfh2VIM1m3rh',
      name: 'Stockfish 17',
      userId: 'bobby',
      maxThreads: 8,
      maxHash: 2048,
      variants: ['chess'],
      providerData: null,
      clientSecret: 'ees_AKzFjHT0F7CBLvxt',
    },
  ],
}
export const ExternalEngineCreateExternalEngineJsonExample = {
  value: {
    id: 'eei_Bfh2VIM1m3rh',
    name: 'Stockfish 17',
    userId: 'bobby',
    maxThreads: 8,
    maxHash: 2048,
    variants: ['chess'],
    providerData: null,
    clientSecret: 'ees_AKzFjHT0F7CBLvxt',
  },
}
export const ExternalEngineGetExternalEngineJsonExample = {
  value: {
    id: 'eei_Bfh2VIM1m3rh',
    name: 'Stockfish 17',
    userId: 'bobby',
    maxThreads: 8,
    maxHash: 2048,
    variants: ['chess'],
    providerData: null,
    clientSecret: 'ees_AKzFjHT0F7CBLvxt',
  },
}
export const ExternalEngineUpdateExternalEngineJsonExample = {
  value: {
    id: 'eei_Bfh2VIM1m3rh',
    name: 'Stockfish 17.1',
    userId: 'bobby',
    maxThreads: 8,
    maxHash: 2048,
    variants: ['chess'],
    providerData: null,
    clientSecret: 'ees_AKzFjHT0F7CBLvxt',
  },
}
export const ExternalEngineDeleteExternalEngineJsonExample = { value: { ok: true } }
export const ExternalEngineAnalyseWithExternalEngineJsonExample = {
  value: { time: 2, depth: 1, nodes: 20, pvs: [{ moves: ['e4e5', 'f6d5'], cp: 13, depth: 1 }] },
}
export const ExternalEngineAcquireAnalysisRequestJsonExample = {
  value: {
    id: 'dfWmlfdy0caStBY1',
    work: {
      sessionId: '1',
      threads: 1,
      hash: 2048,
      depth: 1,
      multiPv: 1,
      variant: 'chess',
      initialFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      moves: ['e2e4', 'g8f6'],
    },
    engine: {
      id: 'eei_Bfh2VIM1m3rh',
      name: 'Stockfish 17.1',
      clientSecret: 'ees_AKzFjHT0F7CBLvxt',
      userId: 'bobby',
      maxThreads: 8,
      maxHash: 2048,
      variants: ['chess'],
      providerData: null,
    },
  },
}
export const OauthTestMultipleOauthTokensRequestTxtExample = { value: 'lip_jose,lip_badToken\n' }
export const OauthTestMultipleOauthTokensJsonExample = {
  value: {
    lip_jose: {
      userId: 'jose',
      scopes:
        'preference:read,preference:write,email:read,challenge:read,challenge:write,challenge:bulk,study:read,study:write,tournament:read,tournament:write,racer:write,puzzle:read,puzzle:write,team:read,team:write,team:lead,follow:read,follow:write,msg:write,note:write,board:play,bot:play,engine:read,engine:write,web:mod',
      expires: null,
    },
    lip_badToken: null,
  },
}
export const OpeningExplorerMastersJsonExample = {
  value: {
    white: 1927,
    draws: 5215,
    black: 1469,
    moves: [
      {
        uci: 'c6d5',
        san: 'cxd5',
        averageRating: 2412,
        white: 1927,
        draws: 5215,
        black: 1468,
        game: null,
        opening: null,
      },
      {
        uci: 'g8f6',
        san: 'Nf6',
        averageRating: 2515,
        white: 0,
        draws: 0,
        black: 1,
        game: {
          id: '1EErB5jc',
          winner: 'black',
          black: { name: 'Dobrov, Vladimir', rating: 2515 },
          white: { name: 'Drozdovskij, Yuri', rating: 2509 },
          year: 2006,
          month: '2006-01',
        },
        opening: { eco: 'D06', name: "Queen's Gambit Declined: Marshall Defense, Tan Gambit" },
      },
    ],
    topGames: [
      {
        uci: 'c6d5',
        id: 'kN6d9l2i',
        winner: 'black',
        black: { name: 'Anand, V.', rating: 2785 },
        white: { name: 'Carlsen, M.', rating: 2881 },
        year: 2014,
        month: '2014-06',
      },
      {
        uci: 'c6d5',
        id: 'qeYPJL2y',
        winner: 'white',
        black: { name: 'Carlsen, M.', rating: 2843 },
        white: { name: 'So, W.', rating: 2778 },
        year: 2018,
        month: '2018-06',
      },
      {
        uci: 'c6d5',
        id: 'VpWYyv3g',
        winner: null,
        black: { name: 'Carlsen, M..', rating: 2847 },
        white: { name: 'So, W..', rating: 2770 },
        year: 2021,
        month: '2021-03',
      },
      {
        uci: 'c6d5',
        id: 'nlh6QPSg',
        winner: 'white',
        black: { name: 'Vachier Lagrave, Maxime', rating: 2778 },
        white: { name: 'Caruana, Fabiano', rating: 2835 },
        year: 2020,
        month: '2020-06',
      },
      {
        uci: 'c6d5',
        id: 'IYy7abvG',
        winner: 'black',
        black: { name: 'Caruana, Fabiano', rating: 2835 },
        white: { name: 'So, Wesley', rating: 2770 },
        year: 2020,
        month: '2020-06',
      },
      {
        uci: 'c6d5',
        id: 'sKEBcLbM',
        winner: null,
        black: { name: 'Carlsen, M.', rating: 2832 },
        white: { name: 'Grischuk, A.', rating: 2761 },
        year: 2017,
        month: '2017-06',
      },
      {
        uci: 'c6d5',
        id: 'ambcPQzJ',
        winner: 'white',
        black: { name: 'Nakamura, Hikaru', rating: 2775 },
        white: { name: 'Aronian, Levon', rating: 2813 },
        year: 2013,
        month: '2013-05',
      },
      {
        uci: 'c6d5',
        id: '7x23lu2J',
        winner: 'black',
        black: { name: 'Karjakin, Sergey', rating: 2771 },
        white: { name: 'Aronian, L.', rating: 2815 },
        year: 2014,
        month: '2014-06',
      },
      {
        uci: 'c6d5',
        id: 'FLar3fv2',
        winner: 'white',
        black: { name: 'Duda, Jan Krzysztof', rating: 2757 },
        white: { name: 'Caruana, Fabiano', rating: 2828 },
        year: 2020,
        month: '2020-10',
      },
      {
        uci: 'c6d5',
        id: 'mOtWn31m',
        winner: 'black',
        black: { name: 'Nakamura, Hi', rating: 2804 },
        white: { name: 'Caruana, F.', rating: 2776 },
        year: 2025,
        month: '2025-05',
      },
      {
        uci: 'c6d5',
        id: '2O6imBL4',
        winner: 'black',
        black: { name: 'Aronian, L.', rating: 2764 },
        white: { name: 'Mamedyarov, S.', rating: 2808 },
        year: 2018,
        month: '2018-06',
      },
      {
        uci: 'c6d5',
        id: '4DG6brd6',
        winner: null,
        black: { name: 'Caruana, Fabiano', rating: 2835 },
        white: { name: 'Nakamura, Hikaru', rating: 2736 },
        year: 2020,
        month: '2020-05',
      },
      {
        uci: 'c6d5',
        id: 'LNwpnUi7',
        winner: null,
        black: { name: 'Vachier Lagrave, M.', rating: 2779 },
        white: { name: 'Nakamura, Hi', rating: 2777 },
        year: 2018,
        month: '2018-10',
      },
      {
        uci: 'c6d5',
        id: 'f7QMeZlL',
        winner: 'black',
        black: { name: 'Carlsen, M.', rating: 2840 },
        white: { name: 'Vallejo Pons, F.', rating: 2711 },
        year: 2016,
        month: '2016-12',
      },
      {
        uci: 'c6d5',
        id: 'vZzIG6Vo',
        winner: 'white',
        black: { name: 'Nakamura, Hikaru', rating: 2774 },
        white: { name: 'Ivanchuk, Vassily', rating: 2776 },
        year: 2011,
        month: '2011-06',
      },
    ],
    opening: { eco: 'D10', name: 'Slav Defense: Exchange Variation' },
  },
}
export const OpeningExplorerLichessJsonExample = {
  value: {
    white: 5061745,
    draws: 492487,
    black: 4458129,
    moves: [
      {
        uci: 'c6d5',
        san: 'cxd5',
        averageRating: 1806,
        white: 4517660,
        draws: 450366,
        black: 4016728,
        game: null,
        opening: null,
      },
      {
        uci: 'd8d5',
        san: 'Qxd5',
        averageRating: 1662,
        white: 236785,
        draws: 17561,
        black: 170379,
        game: null,
        opening: null,
      },
      {
        uci: 'g8f6',
        san: 'Nf6',
        averageRating: 1973,
        white: 195502,
        draws: 17425,
        black: 184987,
        game: null,
        opening: { eco: 'D06', name: "Queen's Gambit Declined: Marshall Defense, Tan Gambit" },
      },
      {
        uci: 'e7e6',
        san: 'e6',
        averageRating: 1839,
        white: 40807,
        draws: 2695,
        black: 32332,
        game: null,
        opening: null,
      },
      {
        uci: 'd8a5',
        san: 'Qa5+',
        averageRating: 1436,
        white: 19458,
        draws: 1221,
        black: 13712,
        game: null,
        opening: null,
      },
      {
        uci: 'c8f5',
        san: 'Bf5',
        averageRating: 1705,
        white: 17503,
        draws: 1118,
        black: 15374,
        game: null,
        opening: null,
      },
      {
        uci: 'c6c5',
        san: 'c5',
        averageRating: 1802,
        white: 11081,
        draws: 678,
        black: 6174,
        game: null,
        opening: null,
      },
      {
        uci: 'g7g6',
        san: 'g6',
        averageRating: 1861,
        white: 3867,
        draws: 325,
        black: 3561,
        game: null,
        opening: null,
      },
      {
        uci: 'c8g4',
        san: 'Bg4',
        averageRating: 1866,
        white: 3775,
        draws: 255,
        black: 3715,
        game: null,
        opening: null,
      },
      {
        uci: 'e7e5',
        san: 'e5',
        averageRating: 1820,
        white: 2796,
        draws: 156,
        black: 2555,
        game: null,
        opening: null,
      },
      {
        uci: 'a7a6',
        san: 'a6',
        averageRating: 1877,
        white: 2180,
        draws: 139,
        black: 1876,
        game: null,
        opening: null,
      },
      {
        uci: 'b8d7',
        san: 'Nd7',
        averageRating: 1627,
        white: 2302,
        draws: 119,
        black: 1574,
        game: null,
        opening: null,
      },
    ],
    recentGames: [
      {
        uci: 'c6d5',
        id: 'PFRcQXaV',
        winner: 'white',
        speed: 'bullet',
        mode: 'rated',
        black: { name: 'chaotic_logic', rating: 2611 },
        white: { name: 'AritzMancha', rating: 2626 },
        year: 2026,
        month: '2026-01',
      },
      {
        uci: 'c6d5',
        id: '1Eu0KMO6',
        winner: 'white',
        speed: 'blitz',
        mode: 'rated',
        black: { name: 'Helmy-Saber2', rating: 2160 },
        white: { name: 'denk_er', rating: 2222 },
        year: 2026,
        month: '2026-01',
      },
      {
        uci: 'c6d5',
        id: 'Oykwl4gi',
        winner: 'white',
        speed: 'blitz',
        mode: 'rated',
        black: { name: 'JonKi1002', rating: 1831 },
        white: { name: 'KonstantinXCII', rating: 1940 },
        year: 2026,
        month: '2026-01',
      },
      {
        uci: 'c6d5',
        id: 'ayG0PtAu',
        winner: 'black',
        speed: 'bullet',
        mode: 'rated',
        black: { name: 'IlyaGaon', rating: 1364 },
        white: { name: 'hitomii', rating: 1413 },
        year: 2026,
        month: '2026-01',
      },
    ],
    topGames: [
      {
        uci: 'g8f6',
        id: 'EqJcFS1j',
        winner: 'white',
        speed: 'ultraBullet',
        mode: 'rated',
        black: { name: 'toivok', rating: 2708 },
        white: { name: 'penguingim1', rating: 2969 },
        year: 2018,
        month: '2018-04',
      },
      {
        uci: 'c6d5',
        id: 'Z8bSC15J',
        winner: 'black',
        speed: 'rapid',
        mode: 'rated',
        black: { name: 'ShadowsOfPain', rating: 2971 },
        white: { name: 'rightup', rating: 2630 },
        year: 2025,
        month: '2025-07',
      },
      {
        uci: 'c6d5',
        id: 'IGCORYDn',
        winner: null,
        speed: 'rapid',
        mode: 'rated',
        black: { name: 'torombot', rating: 2987 },
        white: { name: 'the_magnificent_bob', rating: 2981 },
        year: 2024,
        month: '2024-03',
      },
    ],
    opening: { eco: 'D10', name: 'Slav Defense: Exchange Variation' },
  },
}
export const OpeningExplorerPlayerJsonExample = {
  value: {
    white: 366,
    draws: 23,
    black: 279,
    moves: [
      {
        uci: 'c2c4',
        san: 'c4',
        averageOpponentRating: 1695,
        performance: 1744,
        white: 361,
        draws: 23,
        black: 272,
        game: null,
        opening: { eco: 'D06', name: "Queen's Gambit" },
      },
      {
        uci: 'c2c3',
        san: 'c3',
        averageOpponentRating: 1797,
        performance: 1797,
        white: 2,
        draws: 0,
        black: 2,
        game: null,
        opening: null,
      },
      {
        uci: 'e2e4',
        san: 'e4',
        averageOpponentRating: 1762,
        performance: 1640,
        white: 1,
        draws: 0,
        black: 2,
        game: null,
        opening: { eco: 'D00', name: 'Blackmar-Diemer Gambit' },
      },
      {
        uci: 'g1f3',
        san: 'Nf3',
        averageOpponentRating: 1497,
        performance: 1374,
        white: 1,
        draws: 0,
        black: 2,
        game: null,
        opening: { eco: 'D02', name: "Queen's Pawn Game: Zukertort Variation" },
      },
      {
        uci: 'h2h4',
        san: 'h4',
        averageOpponentRating: 1674,
        performance: 874,
        white: 0,
        draws: 0,
        black: 1,
        game: {
          id: '9vA24xBn',
          winner: 'black',
          speed: 'bullet',
          mode: 'rated',
          black: { name: 'MentalBlood', rating: 1674 },
          white: { name: 'revoof', rating: 1657 },
          year: 2020,
          month: '2020-06',
        },
        opening: null,
      },
      {
        uci: 'h2h3',
        san: 'h3',
        averageOpponentRating: 1696,
        performance: 2496,
        white: 1,
        draws: 0,
        black: 0,
        game: {
          id: 'zyI4GGKv',
          winner: 'white',
          speed: 'bullet',
          mode: 'rated',
          black: { name: 'gocool99', rating: 1696 },
          white: { name: 'revoof', rating: 1702 },
          year: 2020,
          month: '2020-07',
        },
        opening: null,
      },
    ],
    recentGames: [
      {
        uci: 'c2c4',
        id: 'ycZbWQZO',
        winner: 'white',
        speed: 'bullet',
        mode: 'rated',
        black: { name: 'Winavesh', rating: 1700 },
        white: { name: 'revoof', rating: 1700 },
        year: 2024,
        month: '2024-11',
      },
    ],
    opening: { eco: 'D00', name: "Queen's Pawn Game" },
    queuePosition: 178,
  },
}
export const OpeningExplorerOtbMasterGamePgnExample = {
  value:
    '[Event "Wch Blitz"]\n[Site "Astana"]\n[Date "2012.07.10"]\n[Round "23"]\n[White "Carlsen, Magnus"]\n[Black "Chadaev, Nikolay"]\n[Result "1-0"]\n[WhiteElo "2837"]\n[BlackElo "2580"]\n\n1. e4 e5 2. f4 d5 3. exd5 exf4 4. Nf3 Nf6 5. c4 c6 6. d4 cxd5 7. c5 Nc6 8. Bb5 Be7 9. O-O O-O 10. Bxf4 Bg4 11. Nc3 Ne4 12. Qd3 Bf5 13. Qe3 Bf6 14. Bxc6 bxc6 15. Ne5 Bxe5 16. Bxe5 Bg6 17. Nxe4 Bxe4 18. Qg3 f6 19. Bd6 Re8 20. b4 Bg6 21. a4 a6 22. h4 Qd7 23. h5 Bxh5 24. Rxf6 Qg4 25. Qxg4 Bxg4 26. Rf4 Bh5 27. Raf1 h6 28. Be5 Ra7 29. b5 axb5 30. axb5 cxb5 31. c6 Raa8 32. c7 Kh7 33. Rb1 Be2 34. Rf7 Rg8 35. Re7 Bc4 36. Kh2 Rae8 37. Rd7 Ra8 38. Rb2 Raf8 39. g4 Ra8 40. Rf2 b4 41. Rff7 h5 42. Rxg7+ Rxg7 43. Rxg7+ 1-0\n',
}
export const TablebaseLookupStandardJsonExample = {
  value: {
    checkmate: false,
    stalemate: false,
    variant_win: false,
    variant_loss: false,
    insufficient_material: false,
    dtz: 1,
    precise_dtz: 1,
    dtm: 17,
    dtw: null,
    dtc: null,
    category: 'win',
    moves: [
      {
        uci: 'h7h8q',
        san: 'h8=Q+',
        zeroing: true,
        conversion: true,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: -2,
        precise_dtz: -2,
        dtm: -16,
        dtw: null,
        dtc: null,
        category: 'loss',
      },
      {
        uci: 'h7h8r',
        san: 'h8=R+',
        zeroing: true,
        conversion: true,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: -2,
        precise_dtz: -2,
        dtm: -26,
        dtw: null,
        dtc: null,
        category: 'loss',
      },
      {
        uci: 'g7g8',
        san: 'Kg8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: 0,
        precise_dtz: 0,
        dtm: 0,
        dtw: null,
        dtc: null,
        category: 'draw',
      },
      {
        uci: 'g7f6',
        san: 'Kf6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: 1,
        precise_dtz: 1,
        dtm: 19,
        dtw: null,
        dtc: null,
        category: 'win',
      },
      {
        uci: 'g7g6',
        san: 'Kg6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: 1,
        precise_dtz: 1,
        dtm: 19,
        dtw: null,
        dtc: null,
        category: 'win',
      },
      {
        uci: 'g7h6',
        san: 'Kh6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: 1,
        precise_dtz: 1,
        dtm: 19,
        dtw: null,
        dtc: null,
        category: 'win',
      },
      {
        uci: 'g7h8',
        san: 'Kh8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: 1,
        precise_dtz: 1,
        dtm: 19,
        dtw: null,
        dtc: null,
        category: 'win',
      },
      {
        uci: 'h7h8n',
        san: 'h8=N',
        zeroing: true,
        conversion: true,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: 1,
        precise_dtz: 1,
        dtm: 19,
        dtw: null,
        dtc: null,
        category: 'win',
      },
      {
        uci: 'h7h8b',
        san: 'h8=B',
        zeroing: true,
        conversion: true,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: 1,
        precise_dtz: 1,
        dtm: 15,
        dtw: null,
        dtc: null,
        category: 'win',
      },
    ],
  },
}
export const TablebaseLookupAtomicJsonExample = {
  value: {
    checkmate: false,
    stalemate: false,
    variant_win: false,
    variant_loss: false,
    insufficient_material: false,
    dtz: null,
    precise_dtz: null,
    dtm: null,
    dtw: null,
    dtc: null,
    category: 'unknown',
    moves: [
      {
        uci: 'a6b5',
        san: 'Bxb5',
        zeroing: true,
        conversion: true,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'b4c3',
        san: 'Bxc3',
        zeroing: true,
        conversion: true,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4c3',
        san: 'Qxc3',
        zeroing: true,
        conversion: true,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4d3',
        san: 'Qxd3+',
        zeroing: true,
        conversion: true,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4e3',
        san: 'Qxe3',
        zeroing: true,
        conversion: true,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e6e5',
        san: 'e5',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'f7f6',
        san: 'f6',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'g7g6',
        san: 'g6',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'f7f5',
        san: 'f5',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'g7g5',
        san: 'g5',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'h5h4',
        san: 'h4',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4d6',
        san: 'Qd6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'b4c5',
        san: 'Bc5',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'b4d6',
        san: 'Bd6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'b4e7',
        san: 'Be7',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'b4f8',
        san: 'Bf8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'g8h6',
        san: 'Nh6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'a6b7',
        san: 'Bb7',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'a6c8',
        san: 'Bc8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'a8b8',
        san: 'Rb8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'a8c8',
        san: 'Rc8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'a8d8',
        san: 'Rd8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'h8h6',
        san: 'Rh6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'h8h7',
        san: 'Rh7',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'g8e7',
        san: 'Ne7',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'b4a3',
        san: 'Ba3',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'g8f6',
        san: 'Nf6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4c4',
        san: 'Qc4',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4e4',
        san: 'Qe4',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4f4',
        san: 'Qf4',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4g4',
        san: 'Qg4',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4h4',
        san: 'Qh4',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4c5',
        san: 'Qc5',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4d5',
        san: 'Qd5',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4e5',
        san: 'Qe5',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'b4a5',
        san: 'Ba5',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'd4f6',
        san: 'Qf6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e8e7',
        san: 'Ke7',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e8d8',
        san: 'Kd8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e8f8',
        san: 'Kf8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e8c8',
        san: 'O-O-O',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
    ],
  },
}
export const TablebaseLookupAntichessJsonExample = {
  value: {
    checkmate: false,
    stalemate: false,
    variant_win: false,
    variant_loss: false,
    insufficient_material: false,
    dtz: null,
    precise_dtz: null,
    dtm: null,
    dtw: null,
    dtc: null,
    category: 'unknown',
    moves: [
      {
        uci: 'f7f6',
        san: 'f6',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'h7h6',
        san: 'h6',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'f7f5',
        san: 'f5',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'h7h5',
        san: 'h5',
        zeroing: true,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'g8f6',
        san: 'Nf6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'g8h6',
        san: 'Nh6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e7d6',
        san: 'Kd6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e7e6',
        san: 'Ke6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e7f6',
        san: 'Kf6',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e7d7',
        san: 'Kd7',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e7d8',
        san: 'Kd8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e7e8',
        san: 'Ke8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
      {
        uci: 'e7f8',
        san: 'Kf8',
        zeroing: false,
        conversion: false,
        checkmate: false,
        stalemate: false,
        variant_win: false,
        variant_loss: false,
        insufficient_material: false,
        dtz: null,
        precise_dtz: null,
        dtm: null,
        dtw: null,
        dtc: null,
        category: 'unknown',
      },
    ],
  },
}

export const getApiUsersStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String,
      withSignal: Schema.optionalKey(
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
      withGameIds: Schema.optionalKey(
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
      withGameMetas: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        name: Schema.String,
        flair: Schema.optionalKey(FlairSchema),
        title: Schema.optionalKey(TitleSchema),
        online: Schema.optionalKey(Schema.Boolean),
        playing: Schema.optionalKey(Schema.Boolean),
        streaming: Schema.optionalKey(Schema.Boolean),
        patron: Schema.optionalKey(PatronSchema),
        patronColor: Schema.optionalKey(PatronColorSchema),
      }),
    ),
  ),
})

export const getApiPlayerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Top10sSchema),
})

export const getApiPlayerTopNbPerfTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .annotate({ jsonSchemaExamples: [100] }),
      perfType: Schema.Literals([
        'ultraBullet',
        'bullet',
        'blitz',
        'rapid',
        'classical',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
      ]).annotate({ jsonSchemaExamples: ['bullet'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(LeaderboardSchema),
})

export const getApiUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      trophies: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      profile: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      rank: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fideId: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserExtendedSchema),
})

export const getApiUserUsernameRatingHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(RatingHistorySchema),
})

export const getApiUserUsernamePerfPerfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, perf: PerfTypeSchema }),
  ),
  response: Schema.toStandardSchemaV1(PerfStatSchema),
})

export const getApiUserUsernameActivityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(UserActivitySchema)),
})

export const getApiPuzzleDailyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PuzzleAndGameSchema),
})

export const getApiPuzzleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PuzzleAndGameSchema),
})

export const getApiPuzzleNextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      angle: Schema.optionalKey(Schema.String),
      difficulty: Schema.optionalKey(
        Schema.Literals(['easiest', 'easier', 'normal', 'harder', 'hardest']),
      ),
      color: Schema.optionalKey(Schema.Literals(['white', 'black'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(PuzzleAndGameSchema),
})

export const getApiPuzzleBatchAngleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ angle: Schema.String.annotate({ jsonSchemaExamples: ['mix'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      difficulty: Schema.optionalKey(
        Schema.Literals(['easiest', 'easier', 'normal', 'harder', 'hardest']),
      ),
      nb: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15)))
        .annotate({ jsonSchemaExamples: [10] }),
      color: Schema.optionalKey(Schema.Literals(['white', 'black'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(PuzzleBatchSelectSchema),
})

export const postApiPuzzleBatchAngleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ angle: Schema.String.annotate({ jsonSchemaExamples: ['mix'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PuzzleBatchSolveRequestSchema),
  response: Schema.toStandardSchemaV1(PuzzleBatchSolveResponseSchema),
})

export const getApiPuzzleActivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      before: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
      ),
      since: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
      ),
    }),
  ),
})

export const getApiPuzzleReplayDaysThemeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      theme: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PuzzleReplaySchema),
})

export const getApiPuzzleDashboardDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(PuzzleDashboardSchema),
})

export const getApiStormDashboardUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(365))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PuzzleStormDashboardSchema),
})

export const postApiRacerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PuzzleRacerSchema),
})

export const getApiRacerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PuzzleRaceResultsSchema),
})

export const postApiUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      profile: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      rank: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getApiAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserExtendedSchema),
})

export const getApiAccountEmailHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
})

export const getApiAccountPreferencesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefs: Schema.optionalKey(UserPreferencesSchema),
      language: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiAccountKidHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ kid: Schema.optionalKey(Schema.Boolean) })),
})

export const postApiAccountKidHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      v: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiGameGameIdChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(SpectatorGameChatSchema),
})

export const getApiUserUsernameCurrentGameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      moves: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pgnInJson: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      evals: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      accuracy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      opening: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      division: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      literate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/x-chess-pgn', 'application/json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([GamePgnSchema, GameJsonSchema])),
})

export const getApiGamesUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
      ),
      until: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
      ),
      max: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      vs: Schema.optionalKey(Schema.String),
      rated: Schema.optionalKey(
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
      perfType: Schema.optionalKey(PerfTypeSchema),
      color: Schema.optionalKey(Schema.Literals(['white', 'black'])),
      analysed: Schema.optionalKey(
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
      moves: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pgnInJson: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      evals: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      accuracy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      opening: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      division: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      ongoing: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      finished: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      literate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      lastFen: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      withBookmarked: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.Literals(['dateAsc', 'dateDesc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('dateDesc')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/x-chess-pgn', 'application/x-ndjson']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')),
      ),
    }),
  ),
})

export const postApiGamesExportIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      moves: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pgnInJson: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      evals: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      accuracy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      opening: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      division: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      literate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/x-chess-pgn', 'application/x-ndjson']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([GamePgnSchema, GameJsonSchema])),
})

export const postApiStreamGamesByUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withCurrentGames: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postApiStreamGamesStreamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      streamId: Schema.String.annotate({
        description: 'Arbitrary stream ID that you can later use to add game IDs to the stream.',
        jsonSchemaExamples: ['myAppName-someRandomId'],
      }),
    }),
  ),
})

export const postApiStreamGamesStreamIdAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      streamId: Schema.String.annotate({
        description:
          'The stream ID you used to [create the stream](#tag/games/POST/api/stream/games/{streamId}).',
        jsonSchemaExamples: ['myAppName-someRandomId'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiAccountPlayingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(9))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      nbMyTurn: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of games where it is my turn to play',
      }),
      nowPlaying: Schema.Array(
        Schema.Struct({
          fullId: Schema.String,
          gameId: Schema.String,
          fen: Schema.String,
          color: GameColorSchema,
          lastMove: Schema.String,
          source: GameSourceSchema,
          status: Schema.optionalKey(GameStatusSchema),
          variant: VariantSchema,
          speed: SpeedSchema,
          perf: PerfTypeSchema,
          rated: Schema.Boolean,
          rating: Schema.Number.check(Schema.isInt()),
          hasMoved: Schema.Boolean,
          opponent: Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                username: Schema.String,
                rating: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'username', 'rating', 'ratingDiff'].includes(key),
                ),
              ),
            ),
            Schema.StructWithRest(Schema.Struct({ id: Schema.Null, username: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'username'].includes(key)),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Null,
                username: Schema.String,
                ai: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'AI level, from 1 to 8.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'username', 'ai'].includes(key)),
              ),
            ),
          ]),
          isMyTurn: Schema.Boolean,
          secondsLeft: Schema.Number.check(Schema.isInt()),
          tournamentId: Schema.optionalKey(Schema.String),
          swissId: Schema.optionalKey(Schema.String),
          winner: Schema.optionalKey(GameColorSchema),
          ratingDiff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ).annotate({ description: "Games I'm currently playing" }),
    }),
  ),
})

export const getApiStreamGameIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['LuGQwhBb'] }) }),
  ),
})

export const postApiImportHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      pgn: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The PGN. It can contain only one game. Most standard tags are supported.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The game ID' })),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The game URL',
        }),
      ),
    }),
  ),
})

export const getApiGamesExportImportsHandler = defineHandler({})

export const getApiGamesExportBookmarksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
      ),
      until: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1356998400070)),
      ),
      max: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      moves: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pgnInJson: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      evals: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      accuracy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      opening: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      division: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      literate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      lastFen: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.Literals(['dateAsc', 'dateDesc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('dateDesc')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/x-chess-pgn', 'application/x-ndjson']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([GamePgnSchema, GameJsonSchema])),
})

export const getApiVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      server: Schema.Struct({
        date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'When the deployed server was built' }),
        commit: Schema.String.annotate({
          description: 'Git commit hash of the deployed lila version',
        }),
      }),
    }),
  ),
})

export const getApiTvChannelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      bot: TvGameSchema,
      blitz: TvGameSchema,
      racingKings: TvGameSchema,
      ultraBullet: TvGameSchema,
      bullet: TvGameSchema,
      classical: TvGameSchema,
      threeCheck: TvGameSchema,
      antichess: TvGameSchema,
      computer: TvGameSchema,
      horde: TvGameSchema,
      rapid: TvGameSchema,
      atomic: TvGameSchema,
      crazyhouse: TvGameSchema,
      chess960: TvGameSchema,
      kingOfTheHill: TvGameSchema,
      best: TvGameSchema,
    }),
  ),
})

export const getApiTvFeedHandler = defineHandler({})

export const getApiTvChannelFeedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String })),
})

export const getApiTvChannelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      moves: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pgnInJson: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      opening: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/x-chess-pgn', 'application/x-ndjson']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')),
      ),
    }),
  ),
})

export const getApiTournamentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ArenaTournamentsSchema),
})

export const postApiTournamentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({
          description: 'The tournament name. Leave empty to get a random Grandmaster name',
        }),
      ),
      clockTime: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([
              0, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50, 60,
            ]),
          ),
        )
        .annotate({ description: 'Clock initial time in minutes', jsonSchemaExamples: [2] }),
      clockIncrement: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 10, 15, 20, 25, 30, 40, 50, 60]),
          ),
        )
        .annotate({ description: 'Clock increment in seconds', jsonSchemaExamples: [1] }),
      minutes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([
              20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90, 100, 110, 120, 150, 180, 210, 240,
              270, 300, 330, 360, 420, 480, 540, 600, 720,
            ]),
          ),
        )
        .annotate({
          description: 'How long the tournament lasts, in minutes',
          jsonSchemaExamples: [60],
        }),
      waitMinutes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 5, 10, 15, 20, 30, 45, 60])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
        .annotate({
          description: 'How long to wait before starting the tournament, from now, in minutes',
        }),
      startDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
        }),
      ),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      rated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'Games are rated and impact players ratings' }),
      position: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
        ),
      ).annotate({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
      }),
      berserkable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
        }),
      streakable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'After 2 wins, consecutive wins grant 4 points instead of 2.' }),
      hasChat: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'Whether the players can discuss in a chat' }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Anything you want to tell players about the tournament',
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Make the tournament private, and restrict access with a password.\nYou can also [generate user-specific entry codes](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\nbased on this password.\n',
        }),
      ),
      teamBattleByTeam: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Set the ID of a team you lead to create a team battle.\nThe other teams can be added using the [team battle edit endpoint](#tag/arena-tournaments/POST/api/tournament/team-battle/{id}).\n',
        }),
      ),
      'conditions.teamMember.teamId': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Restrict entry to members of a team.\nThe teamId is the last part of a team URL, e.g. `https://lichess.org/team/coders` has teamId = `coders`.\nLeave empty to let everyone join the tournament.\nDo not use this to create team battles, use `teamBattleByTeam` instead.\n',
        }),
      ),
      'conditions.minRating.rating': Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300,
                2400, 2500, 2600,
              ]),
            ),
          )
          .annotate({
            description: 'Minimum rating to join. Leave empty to let everyone join the tournament.',
          }),
      ),
      'conditions.maxRating.rating': Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                800,
              ]),
            ),
          )
          .annotate({
            description:
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          }),
      ),
      'conditions.nbRatedGame.nb': Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200])))
          .annotate({ description: 'Minimum number of rated games required to join.' }),
      ),
      'conditions.allowList': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
        }),
      ),
      'conditions.bots': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Whether bots are allowed to join the tournament.' }),
      'conditions.accountAge': Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 3, 7, 14, 30, 60, 90, 180, 365, 730, 1095])))
          .annotate({ description: 'Minium account age in days required to join.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArenaTournamentFullSchema),
})

export const getApiTournamentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArenaTournamentFullSchema),
})

export const postApiTournamentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({
          description: 'The tournament name. Leave empty to get a random Grandmaster name',
        }),
      ),
      clockTime: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([
              0, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50, 60,
            ]),
          ),
        )
        .annotate({ description: 'Clock initial time in minutes', jsonSchemaExamples: [2] }),
      clockIncrement: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 10, 15, 20, 25, 30, 40, 50, 60]),
          ),
        )
        .annotate({ description: 'Clock increment in seconds', jsonSchemaExamples: [1] }),
      minutes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([
              20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90, 100, 110, 120, 150, 180, 210, 240,
              270, 300, 330, 360, 420, 480, 540, 600, 720,
            ]),
          ),
        )
        .annotate({
          description: 'How long the tournament lasts, in minutes',
          jsonSchemaExamples: [60],
        }),
      waitMinutes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 5, 10, 15, 20, 30, 45, 60])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
        .annotate({
          description: 'How long to wait before starting the tournament, from now, in minutes',
        }),
      startDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
        }),
      ),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      rated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'Games are rated and impact players ratings' }),
      position: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
        ),
      ).annotate({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
      }),
      berserkable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
        }),
      streakable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'After 2 wins, consecutive wins grant 4 points instead of 2.' }),
      hasChat: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'Whether the players can discuss in a chat' }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Anything you want to tell players about the tournament',
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Make the tournament private, and restrict access with a password',
        }),
      ),
      'conditions.minRating.rating': Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300,
                2400, 2500, 2600,
              ]),
            ),
          )
          .annotate({
            description: 'Minimum rating to join. Leave empty to let everyone join the tournament.',
          }),
      ),
      'conditions.maxRating.rating': Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                800,
              ]),
            ),
          )
          .annotate({
            description:
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          }),
      ),
      'conditions.nbRatedGame.nb': Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200])))
          .annotate({ description: 'Minimum number of rated games required to join.' }),
      ),
      'conditions.allowList': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
        }),
      ),
      'conditions.bots': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Whether bots are allowed to join the tournament.' }),
      'conditions.accountAge': Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 3, 7, 14, 30, 60, 90, 180, 365, 730, 1095])))
          .annotate({ description: 'Minium account age in days required to join.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArenaTournamentFullSchema),
})

export const postApiTournamentIdJoinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The tournament password, if one is required.\nCan also be a [user-specific entry code](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\ngenerated and shared by the organizer.\n',
        }),
      ),
      team: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The team to join the tournament with, for team battle tournaments',
        }),
      ),
      pairMeAsap: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If the tournament is started, attempt to pair the user,\neven if they are not connected to the tournament page.\nThis expires after one minute, to avoid pairing a user who is long gone.\nYou may call "join" again to extend the waiting.\n',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiTournamentIdWithdrawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiTournamentIdTerminateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiTournamentTeamBattleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      teams: Schema.String.annotate({
        description:
          'All team IDs of the team battle, separated by commas.\nMake sure to always send the full list.\nTeams that are not in the list will be removed from the team battle.\nExample: `coders,zhigalko_sergei-fan-club,hhSwTKZv`\n',
      }),
      nbLeaders: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'Number team leaders per team.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArenaTournamentFullSchema),
})

export const getApiTournamentIdGamesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      player: Schema.optionalKey(Schema.String),
      moves: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pgnInJson: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      evals: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      accuracy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      opening: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      division: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/x-chess-pgn', 'application/x-ndjson']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')),
      ),
    }),
  ),
})

export const getApiTournamentIdResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      sheet: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiTournamentIdTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      teams: Schema.Array(
        Schema.Struct({
          rank: Schema.Number.check(Schema.isInt()),
          id: Schema.String,
          score: Schema.Number.check(Schema.isInt()),
          players: Schema.Array(
            Schema.Struct({
              user: LightUserSchema,
              score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getApiUserUsernameTournamentCreatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      status: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([10, 20, 30]))),
      ),
    }),
  ),
})

export const getApiUserUsernameTournamentPlayedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      performance: Schema.optionalKey(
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
})

export const postApiSwissNewTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({
          description: 'The tournament name. Leave empty to get a random Grandmaster name',
        }),
      ),
      'clock.limit': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([
              0, 15, 30, 45, 60, 90, 120, 180, 240, 300, 360, 420, 480, 600, 900, 1200, 1500, 1800,
              2400, 3000, 3600, 4200, 4800, 5400, 6000, 6600, 7200, 7800, 8400, 9000, 9600, 10200,
              10800,
            ]),
          ),
        )
        .annotate({ description: 'Clock initial time in seconds', jsonSchemaExamples: [300] }),
      'clock.increment': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(120))
        .annotate({ description: 'Clock increment in seconds', jsonSchemaExamples: [1] }),
      nbRounds: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(3), Schema.isLessThanOrEqualTo(100))
        .annotate({ description: 'Maximum number of rounds to play' }),
      startsAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
        }),
      ),
      roundInterval: Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                -1, 5, 10, 20, 30, 45, 60, 120, 180, 300, 600, 900, 1200, 1800, 2700, 3600, 86400,
                172800, 604800, 99999999,
              ]),
            ),
          )
          .annotate({
            description:
              'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI.\nIf empty or -1, a sensible value is picked automatically.\n',
          }),
      ),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      position: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
        ),
      ).annotate({
        description:
          'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Anything you want to tell players about the tournament',
        }),
      ),
      rated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'Games are rated and impact players ratings' }),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Make the tournament private and restrict access with a password.',
        }),
      ),
      forbiddenPairings: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
        }),
      ),
      manualPairings: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Manual pairings for the next round.\nTwo usernames per line, separated by a space. Example:\n```\nPlayerA PlayerB\nPlayerC PlayerD\n```\nTo give a bye (1 point) to a player instead of a pairing, add a line like so:\n```\nPlayerE 1\n```\nMissing players will be considered absent and get zero points.\n',
        }),
      ),
      chatFor: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 10, 20, 30])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
        }),
      'conditions.minRating.rating': Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300,
                2400, 2500, 2600,
              ]),
            ),
          )
          .annotate({
            description: 'Minimum rating to join. Leave empty to let everyone join the tournament.',
          }),
      ),
      'conditions.maxRating.rating': Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                800,
              ]),
            ),
          )
          .annotate({
            description:
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          }),
      ),
      'conditions.nbRatedGame.nb': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(200))
          .annotate({ description: 'Minimum number of rated games required to join.' }),
      ),
      'conditions.playYourGames': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
        }),
      'conditions.allowList': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SwissTournamentSchema),
})

export const getApiSwissIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SwissTournamentSchema),
})

export const postApiSwissIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({
          description: 'The tournament name. Leave empty to get a random Grandmaster name',
        }),
      ),
      'clock.limit': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(
          Schema.decodeTo(
            Schema.Literals([
              0, 15, 30, 45, 60, 90, 120, 180, 240, 300, 360, 420, 480, 600, 900, 1200, 1500, 1800,
              2400, 3000, 3600, 4200, 4800, 5400, 6000, 6600, 7200, 7800, 8400, 9000, 9600, 10200,
              10800,
            ]),
          ),
        )
        .annotate({ description: 'Clock initial time in seconds', jsonSchemaExamples: [300] }),
      'clock.increment': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(120))
        .annotate({ description: 'Clock increment in seconds', jsonSchemaExamples: [1] }),
      nbRounds: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(3), Schema.isLessThanOrEqualTo(100))
        .annotate({ description: 'Maximum number of rounds to play' }),
      startsAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
        }),
      ),
      roundInterval: Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                -1, 5, 10, 20, 30, 45, 60, 120, 180, 300, 600, 900, 1200, 1800, 2700, 3600, 86400,
                172800, 604800, 99999999,
              ]),
            ),
          )
          .annotate({
            description:
              'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI, or [with the API](#tag/tournaments-swiss/POST/api/swiss/{id}/schedule-next-round).\nIf empty or -1, a sensible value is picked automatically.\n',
          }),
      ),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      position: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
        ),
      ).annotate({
        description:
          'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Anything you want to tell players about the tournament',
        }),
      ),
      rated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'Games are rated and impact players ratings' }),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Make the tournament private and restrict access with a password.',
        }),
      ),
      forbiddenPairings: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
        }),
      ),
      manualPairings: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Manual pairings for the next round.\nTwo usernames per line, separated by a space.\nPresent players without a valid pairing will be given a bye, which is worth 1 point.\nForfeited players will get 0 points.\n',
        }),
      ),
      chatFor: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 10, 20, 30])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
        }),
      'conditions.minRating.rating': Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300,
                2400, 2500, 2600,
              ]),
            ),
          )
          .annotate({
            description: 'Minimum rating to join. Leave empty to let everyone join the tournament.',
          }),
      ),
      'conditions.maxRating.rating': Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                800,
              ]),
            ),
          )
          .annotate({
            description:
              'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
          }),
      ),
      'conditions.nbRatedGame.nb': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(200))
          .annotate({ description: 'Minimum number of rated games required to join.' }),
      ),
      'conditions.playYourGames': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
        }),
      'conditions.allowList': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SwissTournamentSchema),
})

export const postApiSwissIdScheduleNextRoundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'Timestamp in milliseconds to start the next round at a given date and time.',
        }),
      ),
    }),
  ),
})

export const postApiSwissIdJoinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        Schema.String.annotate({ description: 'The tournament password, if one is required' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiSwissIdWithdrawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['hL7vMrFQ'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiSwissIdTerminateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['W5FrxusN'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiSwissIdGamesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      player: Schema.optionalKey(Schema.String),
      moves: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pgnInJson: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      evals: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      accuracy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      opening: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      division: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/x-chess-pgn', 'application/x-ndjson']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')),
      ),
    }),
  ),
})

export const getApiSwissIdResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
})

export const getApiTeamTeamIdSwissHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      status: Schema.optionalKey(SwissStatusSchema),
      createdBy: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiStudyStudyIdChapterIdPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      studyId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
      chapterId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      comments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      variations: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      orientation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiStudyStudyIdPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      studyId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      comments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      variations: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      orientation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const headApiStudyStudyIdPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      studyId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
})

export const postApiStudyHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'The study name.' }),
      visibility: Schema.Literals(['public', 'unlisted', 'private'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('unlisted')))
        .annotate({
          description:
            "Who can view the study.\n* `public`: Default. Anyone can view the study, it appears on public listings\n* `unlisted`: Only people with the link can view the study, it doesn't appear on public listings\n* `private`: Only the study members can view the study\n",
        }),
      flair: Schema.optionalKey(FlairSchema),
      computer: StudyUserSelectionSchema,
      explorer: StudyUserSelectionSchema,
      cloneable: StudyUserSelectionSchema,
      shareable: StudyUserSelectionSchema,
      chat: StudyUserSelectionSchema,
      sticky: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'Keep everyone on the same chapter and position.' }),
      description: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Add pinned study comment right under the board.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
})

export const postApiStudyStudyIdImportPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ studyId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      pgn: Schema.String.annotate({
        description: 'PGN to import. Can contain multiple games separated by 2 or more newlines.\n',
      }),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description:
            'Name of the new chapter.\nIf not specified, or if multiple chapters are created, the names will be inferred from the PGN tags.\n',
        }),
      ),
      orientation: Schema.optionalKey(
        Schema.Literals(['white', 'black']).annotate({
          description:
            'Board orientation.\nIf not specified, the orientation is automatically determined.\n',
        }),
      ),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      mode: Schema.optionalKey(
        Schema.Literals(['practice', 'conceal', 'gamebook']).annotate({
          description:
            'Analysis mode.\nIf not specified, Normal analysis.\n* practice - Practise with Computer\n* conceal - Hide next moves\n* gamebook - Interactive lesson\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StudyImportPgnChaptersSchema),
})

export const postApiStudyStudyIdChapterIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      studyId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
      chapterId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      pgn: Schema.String.annotate({
        description:
          'PGN text containing the tags. Only the tags are used. Moves are just ignored.\n',
      }),
    }),
  ),
})

export const postApiStudyStudyIdChapterIdMovesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      studyId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
      chapterId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      pgn: Schema.String.annotate({
        description:
          "PGN text containing the moves that will replace the chapter's existing moves.\nAny provided tags are ignored.\n",
      }),
    }),
  ),
})

export const getApiStudyByUsernameExportPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      comments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      variations: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      orientation: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiStudyByUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      topics: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const deleteApiStudyStudyIdChapterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      studyId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
      chapterId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
})

export const getApiBroadcastHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      html: Schema.optionalKey(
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
      live: Schema.optionalKey(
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
})

export const getApiBroadcastTopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      html: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(BroadcastTopSchema),
})

export const getApiBroadcastByUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      html: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentPage: Schema.Number.check(Schema.isInt()),
      maxPerPage: Schema.Number.check(Schema.isInt()),
      currentPageResults: Schema.Array(BroadcastByUserSchema),
      nbResults: Schema.Number.check(Schema.isInt()),
      previousPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
      nextPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
      nbPages: Schema.Number.check(Schema.isInt()),
    }),
  ),
})

export const getApiBroadcastSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentPage: Schema.Number.check(Schema.isInt()),
      maxPerPage: Schema.Number.check(Schema.isInt()),
      currentPageResults: Schema.Array(BroadcastWithLastRoundSchema),
      previousPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
      nextPage: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const getApiBroadcastBroadcastTournamentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastTournamentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BroadcastWithRoundsAndFullGroupSchema),
})

export const getApiBroadcastBroadcastTournamentSlugBroadcastRoundSlugBroadcastRoundIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        broadcastTournamentSlug: Schema.String,
        broadcastRoundSlug: Schema.String,
        broadcastRoundId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 8, {
            expected: 'a string of 8 characters',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(BroadcastRoundSchema),
  })

export const postApiBroadcastRoundBroadcastRoundIdResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastRoundId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBroadcastRoundBroadcastRoundIdPushHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastRoundId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BroadcastPgnPushSchema),
})

export const getApiStreamBroadcastRoundBroadcastRoundIdPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastRoundId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      comments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getApiStreamBroadcastTourBroadcastTourIdPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastTourId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      comments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getApiStreamBroadcastGroupBroadcastGroupIdPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastGroupId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      comments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getApiBroadcastRoundBroadcastRoundIdPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastRoundId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      comments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getApiBroadcastBroadcastTournamentIdPgnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastTournamentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      comments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getApiBroadcastMyRoundsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .annotate({ jsonSchemaExamples: [20] }),
      ),
    }),
  ),
})

export const getApiFidePlayerPlayerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(FIDEPlayerSchema),
})

export const getApiFidePlayerPlayerIdRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(FIDEPlayerRatingsSchema),
})

export const getApiFidePlayerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: ['Erigaisi Arjun'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FIDEPlayerSchema)),
})

export const getApiSimulHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      pending: Schema.optionalKey(Schema.Array(SimulSchema)),
      created: Schema.optionalKey(Schema.Array(SimulSchema)),
      started: Schema.optionalKey(Schema.Array(SimulSchema)),
      finished: Schema.optionalKey(Schema.Array(SimulSchema)),
    }),
  ),
})

export const getApiTeamTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const getApiTeamAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamPaginatorJsonSchema),
})

export const getApiTeamOfUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getApiTeamSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['coders'] })),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamPaginatorJsonSchema),
})

export const getApiTeamTeamIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      full: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getApiTeamTeamIdArenaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      status: Schema.optionalKey(ArenaStatusNameSchema),
      createdBy: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiTeamTeamIdRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      declined: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamRequestWithUserSchema)),
})

export const postApiTeamTeamIdRequestUserIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }),
      userId: Schema.String.annotate({ jsonSchemaExamples: ['neio'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiTeamTeamIdRequestUserIdDeclineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }),
      userId: Schema.String.annotate({ jsonSchemaExamples: ['neio'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiTeamTeamIdKickUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }),
      userId: Schema.String.annotate({ jsonSchemaExamples: ['neio'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiStreamerLiveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      (() => {
        const M0 = LightUserSchema
        const M1 = Schema.Struct({
          stream: Schema.optionalKey(
            Schema.Struct({
              service: Schema.optionalKey(Schema.Literals(['twitch', 'youtube'])),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The stream title' }),
              ),
              lang: Schema.optionalKey(Schema.String),
            }),
          ),
          streamer: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              headline: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
              twitch: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              youtube: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
              image: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ),
            }),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  ),
})

export const getApiCrosstableUser1User2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user1: Schema.String, user2: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      matchup: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(CrosstableSchema),
})

export const getApiPlayerAutocompleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      term: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
      ),
      exists: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      object: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      names: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      friend: Schema.optionalKey(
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
      team: Schema.optionalKey(Schema.String),
      tour: Schema.optionalKey(Schema.String),
      swiss: Schema.optionalKey(Schema.String),
      teacher: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(Schema.String),
      Schema.Struct({ result: Schema.optionalKey(Schema.Array(LightUserOnlineSchema)) }),
    ]),
  ),
})

export const getApiUserUsernameNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserNoteSchema)),
})

export const postApiUserUsernameNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ text: Schema.String.annotate({ description: 'The contents of the note' }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiRelFollowingHandler = defineHandler({})

export const postApiRelFollowUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiRelUnfollowUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiRelBlockUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiRelUnblockUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['thibault'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiStreamEventHandler = defineHandler({})

export const postApiBoardSeekHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      rated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'Whether the game is rated and impacts players ratings.',
          jsonSchemaExamples: [true],
        }),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      ratingRange: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The rating range of potential opponents. Better left empty.\nExample: 1500-1800\n',
        }),
      ),
    }).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Union([
            Schema.Struct({
              time: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(180))
                .annotate({
                  description: 'Clock initial time in minutes. Required for real-time seeks.',
                  jsonSchemaExamples: [15],
                }),
              increment: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(180),
                )
                .annotate({
                  description: 'Clock increment in seconds. Required for real-time seeks.',
                  jsonSchemaExamples: [15],
                }),
              color: Schema.optionalKey(
                ChallengeColorSchema.annotate({
                  description:
                    'The color to play. Better left empty to automatically get 50% white.',
                }),
              ),
            }),
            Schema.Struct({
              days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 5, 7, 10, 14])))
                .annotate({ description: 'Days per turn. Required for correspondence seeks.' }),
            }),
          ]),
        )(input),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String }).annotate({
      description: 'Only happens when doing a correspondence seek.',
    }),
  ),
})

export const getApiBoardGameStreamGameIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
})

export const postApiBoardGameGameIdMoveMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
      move: Schema.String.annotate({ jsonSchemaExamples: ['e2e4'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringDraw: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiBoardGameGameIdChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(PlayerGameChatSchema),
})

export const postApiBoardGameGameIdChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      room: Schema.Literals(['player', 'spectator']),
      text: Schema.String.annotate({ jsonSchemaExamples: ['Thank you for the game!'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBoardGameGameIdAbortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBoardGameGameIdResignHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBoardGameGameIdDrawAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
      accept: Schema.Union([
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
        Schema.Literal('yes'),
      ]).annotate({ jsonSchemaExamples: ['yes'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBoardGameGameIdTakebackAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
      accept: Schema.Union([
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
        Schema.Literal('yes'),
      ]).annotate({ jsonSchemaExamples: ['yes'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBoardGameGameIdClaimVictoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBoardGameGameIdClaimDrawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBoardGameGameIdBerserkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiBotOnlineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nb: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(512))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [20] }),
    }),
  ),
})

export const postApiBotAccountUpgradeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiBotGameStreamGameIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
})

export const postApiBotGameGameIdMoveMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
      move: Schema.String.annotate({ jsonSchemaExamples: ['e2e4'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offeringDraw: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiBotGameGameIdChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(PlayerGameChatSchema),
})

export const postApiBotGameGameIdChatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      room: Schema.Literals(['player', 'spectator']),
      text: Schema.String.annotate({ jsonSchemaExamples: ['Thank you for the game!'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBotGameGameIdAbortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBotGameGameIdResignHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBotGameGameIdDrawAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
      accept: Schema.Union([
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
        Schema.Literal('yes'),
      ]).annotate({ jsonSchemaExamples: ['yes'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBotGameGameIdTakebackAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }),
      accept: Schema.Union([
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
        Schema.Literal('yes'),
      ]).annotate({ jsonSchemaExamples: ['yes'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBotGameGameIdClaimVictoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiBotGameGameIdClaimDrawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiChallengeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      in: Schema.optionalKey(
        Schema.Array(ChallengeJsonSchema).annotate({
          description: 'Incoming challenges i.e. targeted at you',
        }),
      ),
      out: Schema.optionalKey(
        Schema.Array(ChallengeJsonSchema).annotate({
          description: 'Outgoing challenges i.e. created by you',
        }),
      ),
    }),
  ),
})

export const postApiChallengeUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['LeelaChess'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        'clock.limit': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10800),
          )
          .annotate({
            description:
              'Clock initial time in seconds. If empty, a correspondence game is created. Valid values are 0, 15, 30, 45, 60, 90, and any multiple of 60 up to 10800 (3 hours).',
            jsonSchemaExamples: [300],
          }),
        'clock.increment': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(60))
          .annotate({
            description: 'Clock increment in seconds. If empty, a correspondence game is created.',
            jsonSchemaExamples: [1],
          }),
      }),
      Schema.Struct({
        days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 5, 7, 10, 14])))
          .annotate({
            description: 'Days per move, for correspondence games. Clock settings must be omitted.',
          }),
      }),
      Schema.Struct({}),
    ]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Struct({
            rated: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({ description: 'Game is rated and impacts players ratings' }),
            color: ChallengeColorSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('random')),
            ).annotate({ description: 'Which color you get to play' }),
            variant: Schema.Literals([
              'standard',
              'chess960',
              'crazyhouse',
              'antichess',
              'atomic',
              'horde',
              'kingOfTheHill',
              'racingKings',
              'threeCheck',
              'fromPosition',
            ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
            fen: Schema.String.pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
              ),
            ).annotate({
              description:
                'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
            }),
            keepAliveStream: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description:
                    'If set, the response is streamed as [ndjson](#description/streaming-with-nd-json).\nThe challenge is kept alive until the connection is closed by the client.\nWhen the challenge is accepted, declined or canceled, a message of the form `{"done":"accepted"}` is sent,\nthen the connection is closed by the server.\nIf not set, the response is not streamed, and the challenge expires after 20s if not accepted.\n',
                }),
            ),
            rules: Schema.optionalKey(
              Schema.Literals([
                'noAbort',
                'noRematch',
                'noGiveTime',
                'noClaimWin',
                'noEarlyDraw',
              ]).annotate({
                description:
                  'Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n',
              }),
            ),
          }),
        )(input),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(ChallengeJsonSchema),
})

export const getApiChallengeChallengeIdShowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ challengeId: Schema.String })),
  response: Schema.toStandardSchemaV1(ChallengeJsonSchema),
})

export const postApiChallengeChallengeIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ challengeId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ color: Schema.optionalKey(Schema.Literals(['white', 'black'])) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiChallengeChallengeIdDeclineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ challengeId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.optionalKey(
        Schema.Literals([
          'generic',
          'later',
          'tooFast',
          'tooSlow',
          'timeControl',
          'rated',
          'casual',
          'standard',
          'variant',
          'noBot',
          'onlyBot',
        ]).annotate({
          description:
            "Reason the challenge was declined. Only the values listed below are accepted; any other value falls back to `generic`. The reason will be translated to the player's language.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiChallengeChallengeIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ challengeId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ opponentToken: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiChallengeAiHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(8))
        .annotate({ description: 'AI strength' }),
      'clock.limit': Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10800),
          )
          .annotate({
            description:
              'Clock initial time in seconds. If empty, a correspondence game is created.',
            jsonSchemaExamples: [300],
          }),
      ),
      'clock.increment': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(60))
          .annotate({
            description: 'Clock increment in seconds. If empty, a correspondence game is created.',
            jsonSchemaExamples: [1],
          }),
      ),
      days: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 5, 7, 10, 14])))
          .annotate({
            description: 'Days per move, for correspondence games. Clock settings must be omitted.',
          }),
      ),
      color: ChallengeColorSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('random')),
      ).annotate({ description: 'Which color you get to play' }),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      fen: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
        ),
      ).annotate({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 8, {
            expected: 'a string of 8 characters',
          }),
        ),
      ),
      variant: Schema.optionalKey(VariantSchema),
      speed: Schema.optionalKey(SpeedSchema),
      perf: Schema.optionalKey(PerfTypeSchema),
      rated: Schema.optionalKey(Schema.Boolean),
      fen: Schema.optionalKey(Schema.String),
      turns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      source: Schema.optionalKey(GameSourceSchema),
      status: Schema.optionalKey(GameStatusSchema),
      createdAt: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      player: Schema.optionalKey(GameColorSchema),
      fullId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 12, {
            expected: 'a string of 12 characters',
          }),
        ),
      ),
    }),
  ),
})

export const postApiChallengeOpenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      rated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Game is rated and impacts players ratings' }),
      'clock.limit': Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10800),
          )
          .annotate({
            description:
              'Clock initial time in seconds. If empty, a correspondence game is created.',
            jsonSchemaExamples: [300],
          }),
      ),
      'clock.increment': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(60))
          .annotate({
            description: 'Clock increment in seconds. If empty, a correspondence game is created.',
            jsonSchemaExamples: [1],
          }),
      ),
      days: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 5, 7, 10, 14])))
          .annotate({ description: 'Days per turn. For correspondence challenges.' }),
      ),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      fen: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
        ),
      ).annotate({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional name for the challenge, that players will see on the challenge page.',
        }),
      ),
      rules: Schema.optionalKey(
        Schema.Literals([
          'noRematch',
          'noGiveTime',
          'noClaimWin',
          'noEarlyDraw',
          'noAbort',
        ]).annotate({
          description:
            'Extra game rules separated by commas.\nExample: `noRematch,noGiveTime`\nThe `noAbort` rule is available for Lichess admins only\n',
        }),
      ),
      users: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional pair of usernames, separated by a comma.\nIf set, only these users will be allowed to join the game.\nThe first username gets the white pieces.\nExample: `Username1,Username2`\n',
        }),
      ),
      expiresAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            "Timestamp in milliseconds to expire the challenge. Defaults to 24h after creation. Can't be more than 2 weeks after creation.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChallengeOpenJsonSchema),
})

export const postApiChallengeGameIdStartClocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ description: 'ID of the game' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token1: Schema.String, token2: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiBulkPairingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ bulks: Schema.Array(BulkPairingSchema) })),
})

export const postApiBulkPairingHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      players: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'OAuth tokens of all the players to pair, with the syntax `tokenOfWhitePlayerInGame1:tokenOfBlackPlayerInGame1,tokenOfWhitePlayerInGame2:tokenOfBlackPlayerInGame2,...`.\nThe 2 tokens of the players of a game are separated with `:`. The first token gets the white pieces. Games are separated with `,`.\nUp to 1000 tokens can be sent, for a max of 500 games.\nEach token must be included at most once.\nExample: `token1:token2,token3:token4,token5:token6`\n',
        }),
      ),
      'clock.limit': Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10800),
          )
          .annotate({ description: 'Clock initial time in seconds. Example: `600`\n' }),
      ),
      'clock.increment': Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(60))
          .annotate({ description: 'Clock increment in seconds. Example: `2`\n' }),
      ),
      days: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 5, 7, 10, 14])))
          .annotate({ description: 'Days per turn. For correspondence games only.' }),
      ),
      pairAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'Date at which the games will be created as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nOmit, or set to current date and time, to start the games immediately.\nExample: `1612289869919`\n',
        }),
      ),
      startClocksAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'Date at which the clocks will be automatically started as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nNote that the clocks can start earlier than specified, if players start making moves in the game.\nIf omitted, the clocks will not start automatically.\nExample: `1612289869919`\n',
        }),
      ),
      rated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Game is rated and impacts players ratings' }),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      fen: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'),
        ),
      ).annotate({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
      }),
      message: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('Your game with {opponent} is ready: {game}.'),
        ),
      ).annotate({
        description:
          'Message that will be sent to each player, when the game is created.  It is sent from your user account.\n`{opponent}` and `{game}` are placeholders that will be replaced with the opponent and the game URLs.\nYou can omit this field to send the default message,\nbut if you set your own message, it must at least contain the `{game}` placeholder.\nYou can also disable messages entirely, by setting the template to `{noMessage}`. You will then need to notify the players yourself about their games.\n',
      }),
      rules: Schema.optionalKey(
        Schema.Literals([
          'noAbort',
          'noRematch',
          'noGiveTime',
          'noClaimWin',
          'noEarlyDraw',
        ]).annotate({
          description: 'Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkPairingSchema),
})

export const postApiBulkPairingIdStartClocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the bulk pairing',
        jsonSchemaExamples: ['5IrD6Gzz'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiBulkPairingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the bulk pairing',
        jsonSchemaExamples: ['5IrD6Gzz'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkPairingSchema),
})

export const deleteApiBulkPairingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the bulk pairing',
        jsonSchemaExamples: ['5IrD6Gzz'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getApiBulkPairingIdGamesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the bulk pairing',
        jsonSchemaExamples: ['5IrD6Gzz'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      moves: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pgnInJson: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      evals: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      accuracy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      opening: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      division: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      literate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/x-chess-pgn', 'application/x-ndjson']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')),
      ),
    }),
  ),
})

export const postApiRoundGameIdAddTimeSecondsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gameId: Schema.String.annotate({ description: 'ID of the game' }),
      seconds: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(5), Schema.isLessThanOrEqualTo(60)),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiTokenAdminChallengeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.String.annotate({
        description: 'Usernames separated with commas',
        jsonSchemaExamples: ['thibault,neio,lizen2,lizen3'],
      }),
      description: Schema.String.annotate({
        description: 'User visible description of the token',
        jsonSchemaExamples: ['FIDE tournament XYZ'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getApiCloudEvalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fen: Schema.String,
      multiPv: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CloudEvalSchema),
})

export const getApiExternalEngineHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ExternalEngineSchema)),
})

export const postApiExternalEngineHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExternalEngineRegistrationSchema),
  response: Schema.toStandardSchemaV1(ExternalEngineSchema),
})

export const getApiExternalEngineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ExternalEngineSchema),
})

export const putApiExternalEngineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ExternalEngineRegistrationSchema),
  response: Schema.toStandardSchemaV1(ExternalEngineSchema),
})

export const deleteApiExternalEngineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postApiExternalEngineIdAnalyseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientSecret: Schema.String.annotate({ jsonSchemaExamples: ['ees_mdF2hK0hlKGSPeC6'] }),
      work: ExternalEngineWorkSchema,
    }),
  ),
})

export const postApiExternalEngineWorkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerSecret: Schema.String.annotate({
        jsonSchemaExamples: ['Dee3uwieZei9ahpaici9bee2yahsai0K'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      work: ExternalEngineWorkSchema,
      engine: ExternalEngineSchema,
    }),
  ),
})

export const postApiExternalEngineWorkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['aingoohiJee2sius'] }) }),
  ),
})

export const postApiTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: Schema.optionalKey(
        Schema.Literal('authorization_code').annotate({
          jsonSchemaExamples: ['authorization_code'],
        }),
      ),
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The authorization code that was sent in the `code` parameter to your `redirect_uri`.',
          jsonSchemaExamples: ['liu_iS1uOZg99Htmo58ex2jKgYziUfzsnAl0'],
        }),
      ),
      code_verifier: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A `code_challenge` was used to request the authorization code. This must be the `code_verifier` it was derived from.',
          jsonSchemaExamples: [
            'Ry1rbGdOMTQtUjhOc0lmTnFKak1LTHV0NjlRMll2aXYtTThkQnlJRkRpaGwyQjh0ZDNFdzFPSG9KUlY4M1NrRzJ5ZHhUdjVZR08zLTZOT3dCN2xLfjZOXzU2WHk4SENP',
          ],
        }),
      ),
      redirect_uri: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Must match the `redirect_uri` used to request the authorization code.',
          jsonSchemaExamples: ['http://example.com/'],
        }),
      ),
      client_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Must match the `client_id` used to request the authorization code.',
          jsonSchemaExamples: ['example.com'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      token_type: Schema.String,
      access_token: Schema.String,
      expires_in: Schema.Number.check(Schema.isInt()),
    }),
  ),
})

export const deleteApiTokenHandler = defineHandler({})

export const postApiTokenTestHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          scopes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated list of scopes. Empty string if the token has no scopes.',
            }),
          ),
          expires: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Unix-timestamp in milliseconds or null if the token never expires.',
            }),
          ),
        }),
        Schema.Null,
      ]),
    ),
  ),
})

export const getGameExportGameIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      gameId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      moves: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      pgnInJson: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clocks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      evals: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      accuracy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      opening: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      division: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      literate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      withBookmarked: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/x-chess-pgn', 'application/json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/x-chess-pgn')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([GamePgnSchema, GameJsonSchema])),
})

export const postBookmarkGameIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ gameId: Schema.String.annotate({ jsonSchemaExamples: ['5IrD6Gzz'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      v: Schema.optionalKey(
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
})

export const getSwissIdTrfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postBroadcastNewHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
      }),
      info: Schema.optionalKey(BroadcastTourInfoSchema),
      markdown: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 20000, {
            expected: 'a string of at most 20000 characters',
          }),
        ).annotate({
          description: 'Optional long description of the broadcast. Markdown is supported.\n',
        }),
      ),
      showScores: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Show players scores based on game results\n' }),
      showRatingDiffs: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: "Show player's rating diffs\n" }),
      teamTable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
        }),
      visibility: Schema.Literals(['public', 'unlisted', 'private'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('public')))
        .annotate({
          description:
            'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
        }),
      players: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
        }),
      ),
      teams: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
        }),
      ),
      tier: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5])))
          .annotate({
            description:
              'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
          }),
      ),
      tiebreaks: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(BroadcastTiebreakExtendedCodeSchema).check(Schema.isMaxLength(5)),
          ),
        ),
      ),
      grouping: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the group',
                  jsonSchemaExamples: ['Chess Olympiad | Open'],
                }),
              ),
              tours: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A linebreak separated list of tournament IDs to group together.\n',
                  jsonSchemaExamples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
                }),
              ),
            }),
          ),
          scoreGroups: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({
                    description:
                      'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                    jsonSchemaExamples: ['wYigbpXq,M5YHvpOX'],
                  }),
                ).check(Schema.isMaxLength(10)),
              ),
            ).annotate({
              description:
                "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
            }),
          ),
        }).annotate({ description: 'Group this broadcast along with others\n' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BroadcastWithRoundsSchema),
})

export const getBroadcastBroadcastTournamentIdPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastTournamentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BroadcastPlayerEntrySchema)),
})

export const getBroadcastBroadcastTournamentIdPlayersPlayerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastTournamentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
      playerId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(BroadcastPlayerEntryWithFideAndGamesSchema),
})

export const getBroadcastBroadcastTournamentIdTeamsStandingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastTournamentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BroadcastTeamLeaderboardEntrySchema)),
})

export const postBroadcastBroadcastTournamentIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastTournamentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
      }),
      info: Schema.optionalKey(BroadcastTourInfoSchema),
      markdown: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 20000, {
            expected: 'a string of at most 20000 characters',
          }),
        ).annotate({
          description: 'Optional long description of the broadcast. Markdown is supported.\n',
        }),
      ),
      showScores: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Show players scores based on game results\n' }),
      showRatingDiffs: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: "Show player's rating diffs\n" }),
      teamTable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
        }),
      visibility: Schema.Literals(['public', 'unlisted', 'private'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('public')))
        .annotate({
          description:
            'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
        }),
      players: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
        }),
      ),
      teams: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
        }),
      ),
      tier: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5])))
          .annotate({
            description:
              'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
          }),
      ),
      tiebreaks: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(BroadcastTiebreakExtendedCodeSchema).check(Schema.isMaxLength(5)),
          ),
        ),
      ),
      grouping: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the group',
                  jsonSchemaExamples: ['Chess Olympiad | Open'],
                }),
              ),
              tours: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A linebreak separated list of tournament IDs to group together.\n',
                  jsonSchemaExamples: ['wYigbpXq\nM5YHvpOX\nq6ezoCXP\n'],
                }),
              ),
            }),
          ),
          scoreGroups: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({
                    description:
                      'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
                    jsonSchemaExamples: ['wYigbpXq,M5YHvpOX'],
                  }),
                ).check(Schema.isMaxLength(10)),
              ),
            ).annotate({
              description:
                "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
            }),
          ),
        }).annotate({ description: 'Group this broadcast along with others\n' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postBroadcastBroadcastTournamentIdNewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastTournamentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ name: BroadcastRoundFormNameSchema }),
      Schema.Struct({
        name: BroadcastRoundFormNameSchema,
        syncUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
        }),
        onlyRound: Schema.optionalKey(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            )
            .annotate({
              description:
                'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
        ),
        slices: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          }),
        ),
      }),
      Schema.Struct({
        name: BroadcastRoundFormNameSchema,
        syncUrls: Schema.String.annotate({
          description:
            'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
        }),
        onlyRound: Schema.optionalKey(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            )
            .annotate({
              description:
                'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
        ),
        slices: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          }),
        ),
      }),
      Schema.Struct({
        name: BroadcastRoundFormNameSchema,
        syncIds: Schema.String.annotate({
          description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
        }),
      }),
      Schema.Struct({
        name: BroadcastRoundFormNameSchema,
        syncUsers: Schema.String.annotate({
          description: 'Up to 100 Lichess usernames, separated by spaces\n',
        }),
      }),
    ]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Struct({
            syncSource: Schema.Literals(['push', 'url', 'urls', 'ids', 'users'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('push')))
              .annotate({ description: 'Where the games come from.\n' }),
            startsAt: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1356998400070n),
              ).annotate({
                description:
                  'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
              }),
            ),
            startsAfterPrevious: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'The start date is unknown, and the round will start automatically when the previous round completes.\n',
              }),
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
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(3600),
                )
                .annotate({
                  description:
                    "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
                }),
            ),
            status: Schema.Literals(['new', 'started', 'finished'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('new')))
              .annotate({
                description:
                  'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
              }),
            rated: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
              .annotate({
                description: "Whether the round is used when calculating players' rating changes.",
              }),
            customScoring: Schema.optionalKey(
              Schema.Struct({
                white: Schema.Struct({
                  win: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                  draw: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                }),
                black: Schema.Struct({
                  win: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                  draw: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                }),
              }).annotate({ description: 'Scoring overrides for wins or draws.' }),
            ),
            teamCustomScoring: Schema.optionalKey(
              Schema.Struct({
                win: Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                draw: Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
              }).annotate({ description: 'Scoring overrides for a team match win or draw.\n' }),
            ),
            period: Schema.optionalKey(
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
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(60),
                )
                .annotate({ description: '(Only for Admins) Waiting time for each poll.\n' }),
            ),
          }),
        )(input),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(BroadcastRoundNewSchema),
})

export const postBroadcastRoundBroadcastRoundIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      broadcastRoundId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      patch: Schema.optionalKey(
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
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ name: BroadcastRoundFormNameSchema }),
      Schema.Struct({
        name: BroadcastRoundFormNameSchema,
        syncUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
        }),
        onlyRound: Schema.optionalKey(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            )
            .annotate({
              description:
                'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
        ),
        slices: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          }),
        ),
      }),
      Schema.Struct({
        name: BroadcastRoundFormNameSchema,
        syncUrls: Schema.String.annotate({
          description:
            'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
        }),
        onlyRound: Schema.optionalKey(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            )
            .annotate({
              description:
                'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
            }),
        ),
        slices: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          }),
        ),
      }),
      Schema.Struct({
        name: BroadcastRoundFormNameSchema,
        syncIds: Schema.String.annotate({
          description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
        }),
      }),
      Schema.Struct({
        name: BroadcastRoundFormNameSchema,
        syncUsers: Schema.String.annotate({
          description: 'Up to 100 Lichess usernames, separated by spaces\n',
        }),
      }),
    ]).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Struct({
            syncSource: Schema.Literals(['push', 'url', 'urls', 'ids', 'users'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('push')))
              .annotate({ description: 'Where the games come from.\n' }),
            startsAt: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1356998400070n),
              ).annotate({
                description:
                  'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
              }),
            ),
            startsAfterPrevious: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'The start date is unknown, and the round will start automatically when the previous round completes.\n',
              }),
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
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(3600),
                )
                .annotate({
                  description:
                    "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
                }),
            ),
            status: Schema.Literals(['new', 'started', 'finished'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('new')))
              .annotate({
                description:
                  'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
              }),
            rated: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
              .annotate({
                description: "Whether the round is used when calculating players' rating changes.",
              }),
            customScoring: Schema.optionalKey(
              Schema.Struct({
                white: Schema.Struct({
                  win: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                  draw: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                }),
                black: Schema.Struct({
                  win: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                  draw: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                }),
              }).annotate({ description: 'Scoring overrides for wins or draws.' }),
            ),
            teamCustomScoring: Schema.optionalKey(
              Schema.Struct({
                win: Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
                draw: Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10)),
              }).annotate({ description: 'Scoring overrides for a team match win or draw.\n' }),
            ),
            period: Schema.optionalKey(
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
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(60),
                )
                .annotate({ description: '(Only for Admins) Waiting time for each poll.\n' }),
            ),
          }),
        )(input),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(BroadcastRoundSchema),
})

export const postTeamTeamIdJoinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 30, {
            expected: 'a string of at least 30 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2000, {
            expected: 'a string of at most 2000 characters',
          }),
        ).annotate({ description: 'Required if team manually reviews admission requests.' }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({ description: 'Optional password, if the team requires one.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postTeamTeamIdQuitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getTeamUpdatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamUpdatesSchema),
})

export const getTeamUpdatesTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamUpdatesOfTeamSchema),
})

export const postTeamTeamIdPmAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'The message to send to all your team members.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const postInboxUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['someplayer'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String.annotate({ jsonSchemaExamples: ['Thank you for the game!'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OkSchema),
})

export const getOauthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      response_type: Schema.Literal('code'),
      client_id: Schema.String,
      redirect_uri: Schema.String,
      code_challenge_method: Schema.Literal('S256'),
      code_challenge: Schema.String,
      scope: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMastersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fen: Schema.optionalKey(Schema.String),
      play: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      since: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1952-01'))),
      until: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('3000-12'))),
      moves: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      topGames: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(15))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OpeningExplorerMastersSchema),
})

export const getMastersPgnGameIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ gameId: Schema.String })),
})

export const getLichessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      fen: Schema.optionalKey(Schema.String),
      play: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      speeds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SpeedSchema)),
        ),
      ),
      ratings: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .pipe(
                  Schema.decodeTo(
                    Schema.Literals([0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500]),
                  ),
                ),
            ),
          ),
        ),
      ),
      since: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1952-01'))),
      until: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('3000-12'))),
      moves: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      topGames: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
      recentGames: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
      history: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OpeningExplorerLichessSchema),
})

export const getPlayerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      player: Schema.String,
      color: Schema.Literals(['white', 'black']),
      variant: Schema.Literals([
        'standard',
        'chess960',
        'crazyhouse',
        'antichess',
        'atomic',
        'horde',
        'kingOfTheHill',
        'racingKings',
        'threeCheck',
        'fromPosition',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
      fen: Schema.optionalKey(Schema.String),
      play: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      speeds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SpeedSchema)),
        ),
      ),
      modes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['casual', 'rated']))),
        ),
      ),
      since: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1952-01'))),
      until: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('3000-12'))),
      moves: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      recentGames: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(8))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(8))),
    }),
  ),
})

export const getStandardHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fen: Schema.String,
      dtc: Schema.optionalKey(Schema.Literals(['never', 'auxiliary', 'always'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(TablebaseJsonSchema),
})

export const getAtomicHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ fen: Schema.String })),
  response: Schema.toStandardSchemaV1(TablebaseJsonSchema),
})

export const getAntichessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ fen: Schema.String })),
  response: Schema.toStandardSchemaV1(TablebaseJsonSchema),
})
