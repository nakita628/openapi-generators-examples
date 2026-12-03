import { t } from 'elysia'

export const FlairSchema = t.String({
  description:
    'See [available flair list and images](https://github.com/lichess-org/lila/tree/master/public/flair)',
})

export const TitleSchema = t.UnionEnum(
  ['GM', 'WGM', 'IM', 'WIM', 'FM', 'WFM', 'NM', 'CM', 'WCM', 'WNM', 'LM', 'BOT'],
  { description: 'only appears if the user is a titled player or a bot user', default: undefined },
)

export const PatronSchema = t.Boolean({
  description: 'Use patronColor value instead to determine if player is a patron.\n',
  deprecated: true,
})

export const PatronColorSchema = t.Integer({
  minimum: 1,
  maximum: 10,
  description:
    'Players can choose a color for their Patron wings.\nSee [here for the color mappings](https://github.com/lichess-org/lila/blob/master/ui/lib/css/abstract/_patron-colors.scss).\n\nThe presence of this field indicates the player is an active Patron.\n',
})

export const TopUserSchema = t.Object({
  id: t.String(),
  username: t.String(),
  perfs: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        rating: t.Integer({ maximum: 9007199254740991 }),
        progress: t.Integer({ maximum: 9007199254740991 }),
      }),
    ),
  ),
  title: t.Optional(TitleSchema),
  patron: t.Optional(PatronSchema),
  patronColor: t.Optional(PatronColorSchema),
  online: t.Optional(t.Boolean()),
})

export const PerfTop10Schema = t.Array(TopUserSchema, { minItems: 10, maxItems: 10 })

export const Top10sSchema = t.Object({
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

export const LeaderboardSchema = t.Object({ users: t.Array(TopUserSchema) })

export const PerfSchema = t.Object({
  games: t.Integer({ maximum: 9007199254740991 }),
  rating: t.Integer({ maximum: 9007199254740991 }),
  rd: t.Integer({ maximum: 9007199254740991, description: 'rating deviation' }),
  prog: t.Integer({ maximum: 9007199254740991 }),
  prov: t.Optional(
    t.Boolean({
      description:
        "only appears if a user's perf rating are [provisional](https://lichess.org/faq#provisional)",
    }),
  ),
  rank: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'global lichess ranking, only appears for recently active players',
    }),
  ),
})

export const PuzzleModePerfSchema = t.Object({
  runs: t.Integer({ maximum: 9007199254740991 }),
  score: t.Integer({ maximum: 9007199254740991 }),
})

export const PerfsSchema = t.Object({
  chess960: t.Optional(PerfSchema),
  atomic: t.Optional(PerfSchema),
  racingKings: t.Optional(PerfSchema),
  ultraBullet: t.Optional(PerfSchema),
  blitz: t.Optional(PerfSchema),
  kingOfTheHill: t.Optional(PerfSchema),
  threeCheck: t.Optional(PerfSchema),
  antichess: t.Optional(PerfSchema),
  crazyhouse: t.Optional(PerfSchema),
  bullet: t.Optional(PerfSchema),
  correspondence: t.Optional(PerfSchema),
  horde: t.Optional(PerfSchema),
  puzzle: t.Optional(PerfSchema),
  classical: t.Optional(PerfSchema),
  rapid: t.Optional(PerfSchema),
  storm: t.Optional(PuzzleModePerfSchema),
  racer: t.Optional(PuzzleModePerfSchema),
  streak: t.Optional(PuzzleModePerfSchema),
})

export const ProfileSchema = t.Object({
  flag: t.Optional(t.String()),
  location: t.Optional(t.String()),
  bio: t.Optional(t.String()),
  realName: t.Optional(t.String()),
  fideRating: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'only appears if a user has set them' }),
  ),
  uscfRating: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'only appears if a user has set them' }),
  ),
  ecfRating: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'only appears if a user has set them' }),
  ),
  cfcRating: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'only appears if a user has set them' }),
  ),
  rcfRating: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'only appears if a user has set them' }),
  ),
  dsbRating: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'only appears if a user has set them' }),
  ),
  links: t.Optional(t.String()),
})

export const PlayTimeSchema = t.Object({
  total: t.Integer({ maximum: 9007199254740991 }),
  tv: t.Integer({ maximum: 9007199254740991 }),
  human: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const UserSchema = t.Object({
  id: t.String(),
  username: t.String(),
  perfs: t.Optional(PerfsSchema),
  title: t.Optional(TitleSchema),
  flair: t.Optional(FlairSchema),
  createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  disabled: t.Optional(t.Boolean({ description: "only appears if a user's account is closed" })),
  tosViolation: t.Optional(
    t.Boolean({
      description:
        "only appears if a user's account is marked for the violation of [Lichess TOS](https://lichess.org/terms-of-service)",
    }),
  ),
  profile: t.Optional(ProfileSchema),
  seenAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  playTime: t.Optional(PlayTimeSchema),
  patron: t.Optional(PatronSchema),
  patronColor: t.Optional(PatronColorSchema),
  verified: t.Optional(t.Boolean()),
})

export const CountSchema = t.Object({
  all: t.Integer({ maximum: 9007199254740991 }),
  rated: t.Integer({ maximum: 9007199254740991 }),
  ai: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  draw: t.Integer({ maximum: 9007199254740991 }),
  drawH: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  loss: t.Integer({ maximum: 9007199254740991 }),
  lossH: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  win: t.Integer({ maximum: 9007199254740991 }),
  winH: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  bookmark: t.Integer({ maximum: 9007199254740991 }),
  playing: t.Integer({ maximum: 9007199254740991 }),
  import: t.Integer({ maximum: 9007199254740991 }),
  me: t.Integer({ maximum: 9007199254740991 }),
})

export const UserStreamerSchema = t.Object({
  twitch: t.Optional(t.Object({ channel: t.Optional(t.String({ format: 'uri' })) })),
  youtube: t.Optional(t.Object({ channel: t.Optional(t.String({ format: 'uri' })) })),
})

export const UserExtendedSchema = t.Intersect([
  UserSchema,
  t.Object({
    url: t.String({ format: 'uri' }),
    playing: t.Optional(t.String({ format: 'uri' })),
    count: t.Optional(CountSchema),
    streaming: t.Optional(t.Boolean()),
    streamer: t.Optional(UserStreamerSchema),
    followable: t.Optional(
      t.Boolean({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      }),
    ),
    following: t.Optional(
      t.Boolean({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      }),
    ),
    blocking: t.Optional(
      t.Boolean({
        description:
          'only appears if the request is [authenticated with OAuth2](#description/authentication)',
      }),
    ),
    fideId: t.Optional(t.Number()),
  }),
])

export const PerfTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const RatingHistoryEntrySchema = t.Object({
  name: t.Optional(t.Union([t.Literal('puzzle'), PerfTypeSchema])),
  points: t.Optional(
    t.Array(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        minItems: 4,
        maxItems: 4,
        description: '[year, month, day, rating]',
      }),
    ),
  ),
})

export const RatingHistorySchema = t.Array(RatingHistoryEntrySchema)

export const LightUserSchema = t.Object({
  id: t.String(),
  name: t.String(),
  flair: t.Optional(FlairSchema),
  title: t.Optional(TitleSchema),
  patron: t.Optional(PatronSchema),
  patronColor: t.Optional(PatronColorSchema),
})

export const PerfStatSchema = t.Object({
  user: t.Object({ name: t.String() }),
  perf: t.Object({
    glicko: t.Optional(
      t.Object({
        rating: t.Optional(t.Number()),
        deviation: t.Optional(t.Number()),
        provisional: t.Optional(t.Boolean()),
      }),
    ),
    nb: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  rank: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  percentile: t.Number(),
  stat: t.Object({
    highest: t.Optional(
      t.Object({ int: t.Integer({ maximum: 9007199254740991 }), at: t.Date(), gameId: t.String() }),
    ),
    lowest: t.Optional(
      t.Object({ int: t.Integer({ maximum: 9007199254740991 }), at: t.Date(), gameId: t.String() }),
    ),
    bestWins: t.Object({
      results: t.Array(
        t.Object({
          opRating: t.Integer({ maximum: 9007199254740991 }),
          opId: LightUserSchema,
          at: t.Date(),
          gameId: t.String(),
        }),
      ),
    }),
    worstLosses: t.Object({
      results: t.Array(
        t.Object({
          opRating: t.Integer({ maximum: 9007199254740991 }),
          opId: LightUserSchema,
          at: t.Date(),
          gameId: t.String(),
        }),
      ),
    }),
    count: t.Object({
      all: t.Integer({ maximum: 9007199254740991 }),
      rated: t.Integer({ maximum: 9007199254740991 }),
      win: t.Integer({ maximum: 9007199254740991 }),
      loss: t.Integer({ maximum: 9007199254740991 }),
      draw: t.Integer({ maximum: 9007199254740991 }),
      tour: t.Integer({ maximum: 9007199254740991 }),
      berserk: t.Integer({ maximum: 9007199254740991 }),
      opAvg: t.Number(),
      seconds: t.Integer({ maximum: 9007199254740991 }),
      disconnects: t.Integer({ maximum: 9007199254740991 }),
    }),
    resultStreak: t.Object({
      win: t.Object({
        cur: t.Object({
          v: t.Integer({ maximum: 9007199254740991 }),
          from: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
          to: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
        }),
        max: t.Object({
          v: t.Integer({ maximum: 9007199254740991 }),
          from: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
          to: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
        }),
      }),
      loss: t.Object({
        cur: t.Object({
          v: t.Integer({ maximum: 9007199254740991 }),
          from: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
          to: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
        }),
        max: t.Object({
          v: t.Integer({ maximum: 9007199254740991 }),
          from: t.Optional(t.Object({ at: t.String(), gameId: t.String() })),
          to: t.Optional(t.Object({ at: t.String(), gameId: t.String() })),
        }),
      }),
    }),
    playStreak: t.Object({
      nb: t.Object({
        cur: t.Object({
          v: t.Integer({ maximum: 9007199254740991 }),
          from: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
          to: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
        }),
        max: t.Object({
          v: t.Integer({ maximum: 9007199254740991 }),
          from: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
          to: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
        }),
      }),
      time: t.Object({
        cur: t.Object({
          v: t.Integer({ maximum: 9007199254740991 }),
          from: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
          to: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
        }),
        max: t.Object({
          v: t.Integer({ maximum: 9007199254740991 }),
          from: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
          to: t.Optional(t.Object({ at: t.Date(), gameId: t.String() })),
        }),
      }),
      lastDate: t.Optional(t.Date()),
    }),
  }),
})

export const UserActivityScoreSchema = t.Object({
  win: t.Integer({ maximum: 9007199254740991 }),
  loss: t.Integer({ maximum: 9007199254740991 }),
  draw: t.Integer({ maximum: 9007199254740991 }),
  rp: t.Object({
    before: t.Integer({ maximum: 9007199254740991 }),
    after: t.Integer({ maximum: 9007199254740991 }),
  }),
})

export const GameColorSchema = t.UnionEnum(['white', 'black'], { default: undefined })

export const VariantKeySchema = t.UnionEnum(
  [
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
  ],
  { default: 'standard' },
)

export const UserActivityCorrespondenceGameSchema = t.Object({
  id: t.String(),
  color: GameColorSchema,
  url: t.String({ format: 'uri' }),
  variant: t.Optional(VariantKeySchema),
  speed: t.Optional(t.Literal('correspondence')),
  perf: t.Optional(t.Literal('correspondence')),
  rated: t.Optional(t.Boolean()),
  opponent: t.Union([
    t.Object({ aiLevel: t.Integer({ maximum: 9007199254740991 }) }),
    t.Object({ user: t.String(), rating: t.Integer({ maximum: 9007199254740991 }) }),
  ]),
})

export const UserActivityFollowListSchema = t.Object({
  ids: t.Array(t.String()),
  nb: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const UserActivitySchema = t.Object({
  interval: t.Object({
    start: t.Integer({ maximum: 9007199254740991 }),
    end: t.Integer({ maximum: 9007199254740991 }),
  }),
  games: t.Optional(
    t.Object({
      chess960: t.Optional(UserActivityScoreSchema),
      atomic: t.Optional(UserActivityScoreSchema),
      racingKings: t.Optional(UserActivityScoreSchema),
      ultraBullet: t.Optional(UserActivityScoreSchema),
      blitz: t.Optional(UserActivityScoreSchema),
      kingOfTheHill: t.Optional(UserActivityScoreSchema),
      bullet: t.Optional(UserActivityScoreSchema),
      correspondence: t.Optional(UserActivityScoreSchema),
      horde: t.Optional(UserActivityScoreSchema),
      puzzle: t.Optional(UserActivityScoreSchema),
      classical: t.Optional(UserActivityScoreSchema),
      rapid: t.Optional(UserActivityScoreSchema),
    }),
  ),
  puzzles: t.Optional(t.Object({ score: t.Optional(UserActivityScoreSchema) })),
  storm: t.Optional(PuzzleModePerfSchema),
  racer: t.Optional(PuzzleModePerfSchema),
  streak: t.Optional(PuzzleModePerfSchema),
  tournaments: t.Optional(
    t.Object({
      nb: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      best: t.Optional(
        t.Array(
          t.Object({
            tournament: t.Object({ id: t.String(), name: t.String() }),
            nbGames: t.Integer({ maximum: 9007199254740991 }),
            score: t.Integer({ maximum: 9007199254740991 }),
            rank: t.Integer({ maximum: 9007199254740991 }),
            rankPercent: t.Integer({ maximum: 9007199254740991 }),
          }),
        ),
      ),
    }),
  ),
  practice: t.Optional(
    t.Array(
      t.Object({
        url: t.String(),
        name: t.String(),
        nbPositions: t.Integer({ maximum: 9007199254740991 }),
      }),
    ),
  ),
  simuls: t.Optional(t.Array(t.String())),
  correspondenceMoves: t.Optional(
    t.Object({
      nb: t.Integer({ maximum: 9007199254740991 }),
      games: t.Array(UserActivityCorrespondenceGameSchema),
    }),
  ),
  correspondenceEnds: t.Optional(
    t.Object({
      correspondence: t.Object({
        score: UserActivityScoreSchema,
        games: t.Array(UserActivityCorrespondenceGameSchema),
      }),
    }),
  ),
  follows: t.Optional(
    t.Object({
      in: t.Optional(UserActivityFollowListSchema),
      out: t.Optional(UserActivityFollowListSchema),
    }),
  ),
  studies: t.Optional(t.Array(t.Object({ id: t.String(), name: t.String() }))),
  teams: t.Optional(
    t.Array(
      t.Object({
        url: t.String({ format: 'uri' }),
        name: t.String(),
        flair: t.Optional(FlairSchema),
      }),
    ),
  ),
  posts: t.Optional(
    t.Array(
      t.Object({
        topicUrl: t.String(),
        topicName: t.String(),
        posts: t.Array(t.Object({ url: t.String(), text: t.String() })),
      }),
    ),
  ),
  patron: t.Optional(t.Object({ months: t.Integer({ maximum: 9007199254740991 }) })),
  stream: t.Optional(t.Boolean()),
})

export const PuzzleAndGameSchema = t.Object({
  game: t.Object(
    {
      clock: t.String(),
      id: t.String(),
      perf: t.Object({ key: PerfTypeSchema, name: t.String() }),
      pgn: t.String(),
      players: t.Array(
        t.Object({
          color: GameColorSchema,
          flair: t.Optional(FlairSchema),
          id: t.String(),
          name: t.String(),
          patron: t.Optional(PatronSchema),
          patronColor: t.Optional(PatronColorSchema),
          rating: t.Integer({ maximum: 9007199254740991 }),
          title: t.Optional(TitleSchema),
        }),
        { minItems: 2, maxItems: 2 },
      ),
      rated: t.Boolean(),
    },
    { additionalProperties: false },
  ),
  puzzle: t.Object(
    {
      id: t.String(),
      initialPly: t.Integer({ maximum: 9007199254740991 }),
      plays: t.Integer({ maximum: 9007199254740991 }),
      rating: t.Integer({ maximum: 9007199254740991 }),
      fen: t.Optional(t.String()),
      lastMove: t.Optional(t.String({ description: 'In UCI format, e.g. "e2e4"' })),
      solution: t.Array(t.String()),
      themes: t.Array(t.String()),
    },
    { additionalProperties: false },
  ),
})

export const PuzzleGlickoSchema = t.Object({
  rating: t.Optional(t.Number()),
  deviation: t.Optional(t.Number()),
  provisional: t.Optional(t.Boolean()),
})

export const PuzzleBatchSelectSchema = t.Object({
  puzzles: t.Optional(t.Array(PuzzleAndGameSchema)),
  glicko: t.Optional(PuzzleGlickoSchema),
})

export const PuzzleBatchSolveRequestSchema = t.Object({
  solutions: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String()),
        win: t.Optional(t.Boolean()),
        rated: t.Optional(t.Boolean()),
      }),
    ),
  ),
})

export const PuzzleBatchSolveResponseSchema = t.Object({
  puzzles: t.Optional(t.Array(PuzzleAndGameSchema)),
  glicko: t.Optional(PuzzleGlickoSchema),
  rounds: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String()),
        win: t.Optional(t.Boolean()),
        ratingDiff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
})

export const PuzzleActivitySchema = t.Object({
  date: t.Integer({ maximum: 9007199254740991 }),
  puzzle: t.Object({
    fen: t.String(),
    id: t.String(),
    lastMove: t.String(),
    plays: t.Integer({ maximum: 9007199254740991 }),
    rating: t.Integer({ maximum: 9007199254740991 }),
    solution: t.Array(t.String()),
    themes: t.Array(t.String()),
  }),
  win: t.Boolean(),
})

export const PuzzleReplaySchema = t.Object({
  replay: t.Object({
    days: t.Integer({ maximum: 9007199254740991 }),
    theme: t.String(),
    nb: t.Integer({ maximum: 9007199254740991 }),
    remaining: t.Array(t.String()),
  }),
  angle: t.Object({ key: t.String(), name: t.String(), desc: t.String() }),
})

export const PuzzlePerformanceSchema = t.Object({
  firstWins: t.Integer({ maximum: 9007199254740991 }),
  nb: t.Integer({ maximum: 9007199254740991 }),
  performance: t.Integer({ maximum: 9007199254740991 }),
  puzzleRatingAvg: t.Integer({ maximum: 9007199254740991 }),
  replayWins: t.Integer({ maximum: 9007199254740991 }),
})

export const PuzzleDashboardSchema = t.Object({
  days: t.Integer({ maximum: 9007199254740991 }),
  global: PuzzlePerformanceSchema,
  themes: t.Record(t.String(), t.Object({ results: PuzzlePerformanceSchema, theme: t.String() })),
})

export const PuzzleStormDashboardSchema = t.Object({
  days: t.Array(
    t.Object({
      _id: t.String(),
      combo: t.Integer({ maximum: 9007199254740991 }),
      errors: t.Integer({ maximum: 9007199254740991 }),
      highest: t.Integer({ maximum: 9007199254740991 }),
      moves: t.Integer({ maximum: 9007199254740991 }),
      runs: t.Integer({ maximum: 9007199254740991 }),
      score: t.Integer({ maximum: 9007199254740991 }),
      time: t.Integer({ maximum: 9007199254740991 }),
    }),
  ),
  high: t.Object({
    allTime: t.Integer({ maximum: 9007199254740991 }),
    day: t.Integer({ maximum: 9007199254740991 }),
    month: t.Integer({ maximum: 9007199254740991 }),
    week: t.Integer({ maximum: 9007199254740991 }),
  }),
})

export const PuzzleRacerSchema = t.Object({ id: t.String(), url: t.String({ format: 'uri' }) })

export const PuzzleRaceResultsSchema = t.Object({
  id: t.String({ description: 'Unique identifier of the puzzle race' }),
  owner: t.String({ description: 'Owner of the puzzle race' }),
  players: t.Array(
    t.Object({
      name: t.String({ description: 'Player username' }),
      score: t.Integer({
        maximum: 9007199254740991,
        description: "Player's current score in the race",
      }),
      id: t.Optional(t.String({ description: 'User ID. Missing if player is anonymous.' })),
      flair: t.Optional(t.String({ description: "User's flair icon" })),
      patron: t.Optional(PatronSchema),
      patronColor: t.Optional(PatronColorSchema),
    }),
    { description: 'List of players participating in the race' },
  ),
  puzzles: t.Array(
    t.Object({
      id: t.String({ description: 'Puzzle ID' }),
      fen: t.String({ description: 'X-FEN position of the puzzle' }),
      line: t.String({ description: 'Solution moves sequence' }),
      rating: t.Integer({ maximum: 9007199254740991, description: 'Puzzle Glicko2 rating' }),
    }),
    { description: 'List of puzzles in the race' },
  ),
  finishesAt: t.Integer({
    maximum: 9007199254740991,
    description: 'Timestamp in milliseconds when the race finishes',
  }),
  startsAt: t.Integer({
    maximum: 9007199254740991,
    description: 'Timestamp in milliseconds when the race started',
  }),
})

export const NotFoundSchema = t.Object({ error: t.String() })

export const UserPreferencesSchema = t.Object({
  bgImg: t.Optional(t.String({ format: 'uri' })),
  is3d: t.Optional(t.Boolean()),
  theme: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  pieceSet: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  theme3d: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  pieceSet3d: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  soundSet: t.Optional(
    t.UnionEnum(
      ['silent', 'standard', 'piano', 'nes', 'sfx', 'futuristic', 'robot', 'music', 'speech'],
      { default: undefined },
    ),
  ),
  blindfold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoQueen: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '1 = Never, 2 = When premoving, 3 = Always',
    }),
  ),
  autoThreefold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '0 = Never, 2 = When time remaining < 30 seconds,  3 = Always',
    }),
  ),
  takeback: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '1 = Never, 2 = In casual games only, 3 = Always',
    }),
  ),
  moretime: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '1 = Never, 2 = In casual games only, 3 = Always',
    }),
  ),
  clockTenths: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '0 = Never, 1 = When remaining time less than 10 seconds, 2 = Always',
    }),
  ),
  clockBar: t.Optional(t.Boolean()),
  clockSound: t.Optional(t.Boolean()),
  premove: t.Optional(t.Boolean()),
  animation: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '0 = None, 1 = Fast, 2 = Normal, 3 = Slow',
    }),
  ),
  pieceNotation: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '0 = Chess piece symbol, 1 = KQRBN Letter',
    }),
  ),
  captured: t.Optional(t.Boolean()),
  follow: t.Optional(t.Boolean()),
  highlight: t.Optional(t.Boolean()),
  destination: t.Optional(t.Boolean()),
  coords: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '0 = No, 1 = Inside the board, 2 = Outside the board, 3 = All squares',
    }),
  ),
  replay: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  challenge: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  message: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  submitMove: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  confirmResign: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '1 = Confirm resignation and draw offers, 0 = Do not confirm',
    }),
  ),
  insightShare: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  keyboardMove: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: '1 = input moves with the keyboard' }),
  ),
  voiceMove: t.Optional(t.Boolean()),
  zen: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: '0 = No, 1 = yes, 2 = in-game only' }),
  ),
  ratings: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '0 = Hide ratings, 1 = Show ratings, 2 = Show ratings except in-game',
    }),
  ),
  moveEvent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rookCastle: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: '0 = Move king two squares, 1 = Move king onto rook',
    }),
  ),
  flairs: t.Optional(t.Boolean({ description: 'Show player flairs' })),
  sayGG: t.Optional(
    t.UnionEnum([0, 1, 2], {
      description: '0 = No, 1 = When losing, 2 = When losing or drawing',
      default: undefined,
    }),
  ),
})

export const OkSchema = t.Object({ ok: t.Boolean() })

export const GamePgnSchema = t.String()

export const SpeedSchema = t.UnionEnum(
  ['ultraBullet', 'bullet', 'blitz', 'rapid', 'classical', 'correspondence'],
  { default: undefined },
)

export const GameStatusNameSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const GamePlayerUserSchema = t.Object({
  user: LightUserSchema,
  rating: t.Integer({ maximum: 9007199254740991 }),
  ratingDiff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  provisional: t.Optional(t.Boolean()),
  analysis: t.Optional(
    t.Object({
      inaccuracy: t.Integer({ maximum: 9007199254740991 }),
      mistake: t.Integer({ maximum: 9007199254740991 }),
      blunder: t.Integer({ maximum: 9007199254740991 }),
      acpl: t.Integer({ maximum: 9007199254740991 }),
      accuracy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      phases: t.Optional(
        t.Object({
          opening: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          middlegame: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          endgame: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    }),
  ),
  team: t.Optional(t.String()),
  berserk: t.Optional(
    t.Boolean({
      description: 'Whether the player berserked. Only present in Arena tournament games.',
    }),
  ),
})

export const GamePlayerAiSchema = t.Object(
  {
    aiLevel: t.Integer({ maximum: 9007199254740991 }),
    analysis: t.Optional(
      t.Object({
        inaccuracy: t.Integer({ maximum: 9007199254740991 }),
        mistake: t.Integer({ maximum: 9007199254740991 }),
        blunder: t.Integer({ maximum: 9007199254740991 }),
        acpl: t.Integer({ maximum: 9007199254740991 }),
        accuracy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  },
  {
    description:
      'One side of a game played by the Stockfish AI. AI sides carry the\nstrength level instead of `user` and `rating`.\n',
  },
)

export const GamePlayersSchema = t.Object({
  white: t.Union([GamePlayerUserSchema, GamePlayerAiSchema]),
  black: t.Union([GamePlayerUserSchema, GamePlayerAiSchema]),
})

export const GameOpeningSchema = t.Object({
  eco: t.String(),
  name: t.String(),
  ply: t.Integer({ maximum: 9007199254740991 }),
})

export const GameMoveAnalysisSchema = t.Object({
  eval: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Evaluation in centipawns' }),
  ),
  mate: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of moves until forced mate' }),
  ),
  best: t.Optional(
    t.String({ description: 'Best move in UCI notation (only if played move was inaccurate)' }),
  ),
  variation: t.Optional(
    t.String({
      description: 'Best variation in SAN notation (only if played move was inaccurate)',
    }),
  ),
  judgment: t.Optional(
    t.Object(
      {
        name: t.Optional(t.UnionEnum(['Inaccuracy', 'Mistake', 'Blunder'], { default: undefined })),
        comment: t.Optional(t.String()),
      },
      { description: 'Judgment annotation (only if played move was inaccurate)' },
    ),
  ),
})

export const GameJsonSchema = t.Object({
  id: t.String(),
  rated: t.Boolean(),
  variant: VariantKeySchema,
  speed: SpeedSchema,
  perf: t.String(),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  lastMoveAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  status: GameStatusNameSchema,
  source: t.Optional(t.String()),
  players: GamePlayersSchema,
  initialFen: t.Optional(t.String()),
  winner: t.Optional(GameColorSchema),
  opening: t.Optional(GameOpeningSchema),
  moves: t.Optional(t.String()),
  pgn: t.Optional(t.String()),
  daysPerTurn: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  analysis: t.Optional(t.Array(GameMoveAnalysisSchema)),
  arenaTour: t.Optional(
    t.Object(
      { id: t.Optional(t.String()), name: t.Optional(t.String()) },
      { description: 'The arena tournament the game is from' },
    ),
  ),
  swissTour: t.Optional(
    t.Object(
      { id: t.Optional(t.String()) },
      { description: 'The swiss tournament the game is from' },
    ),
  ),
  clock: t.Optional(
    t.Object({
      initial: t.Integer({ maximum: 9007199254740991 }),
      increment: t.Integer({ maximum: 9007199254740991 }),
      totalTime: t.Integer({ maximum: 9007199254740991 }),
    }),
  ),
  clocks: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  division: t.Optional(
    t.Object({
      middle: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Ply at which the middlegame begins' }),
      ),
      end: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Ply at which the endgame begins' }),
      ),
    }),
  ),
})

export const SpectatorGameChatSchema = t.Object({
  lines: t.Array(t.Object({ text: t.String(), user: t.String() })),
})

export const GameStatusIdSchema = t.UnionEnum(
  [10, 20, 25, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 60],
  { default: undefined },
)

export const GameStreamGameSchema = t.Object({
  id: t.String(),
  rated: t.Optional(t.Boolean()),
  variant: t.Optional(VariantKeySchema),
  speed: t.Optional(SpeedSchema),
  perf: t.Optional(PerfTypeSchema),
  createdAt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(GameStatusIdSchema),
  statusName: t.Optional(GameStatusNameSchema),
  clock: t.Optional(
    t.Object({
      initial: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      increment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      totalTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  players: t.Optional(
    t.Object({
      white: t.Optional(
        t.Object({
          userId: t.Optional(t.String()),
          rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          provisional: t.Optional(t.Boolean()),
        }),
      ),
      black: t.Optional(
        t.Object({
          userId: t.Optional(t.String()),
          rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          provisional: t.Optional(t.Boolean()),
        }),
      ),
    }),
  ),
  winner: t.Optional(GameColorSchema),
})

export const GameStreamSchema = t.Array(GameStreamGameSchema)

export const GameSourceSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const GameStatusSchema = t.Object({ id: GameStatusIdSchema, name: GameStatusNameSchema })

export const VariantSchema = t.Object({
  key: VariantKeySchema,
  name: t.String(),
  short: t.Optional(t.String()),
})

export const MoveStreamEntrySchema = t.Union([
  t.Object({
    id: t.String(),
    variant: t.Optional(VariantSchema),
    speed: t.Optional(SpeedSchema),
    perf: t.Optional(PerfTypeSchema),
    rated: t.Optional(t.Boolean()),
    initialFen: t.Optional(t.String()),
    fen: t.Optional(t.String()),
    player: t.Optional(GameColorSchema),
    turns: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startedAtTurn: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    source: t.Optional(GameSourceSchema),
    status: t.Optional(GameStatusSchema),
    createdAt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lastMove: t.Optional(t.String()),
    players: t.Optional(GamePlayersSchema),
  }),
  t.Object({
    fen: t.String(),
    lm: t.Optional(t.String()),
    wc: t.Integer({ maximum: 9007199254740991 }),
    bc: t.Integer({ maximum: 9007199254740991 }),
  }),
])

export const MoveStreamSchema = t.Array(MoveStreamEntrySchema)

export const TvGameSchema = t.Object({
  user: LightUserSchema,
  rating: t.Integer({ maximum: 9007199254740991 }),
  gameId: t.String(),
  color: GameColorSchema,
})

export const TvFeedFeaturedSchema = t.Object(
  {
    t: t.Literal('featured', {
      description:
        'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
    }),
    d: t.Object(
      {
        id: t.String({ description: 'The game ID' }),
        orientation: GameColorSchema,
        players: t.Array(
          t.Object({
            color: GameColorSchema,
            user: LightUserSchema,
            rating: t.Integer({ maximum: 9007199254740991 }),
            seconds: t.Integer({
              maximum: 9007199254740991,
              description: "The player's remaining time in seconds",
            }),
          }),
          { minItems: 2, maxItems: 2 },
        ),
        fen: t.String({ description: 'The X-FEN of the current position' }),
      },
      { title: 'featured', description: 'The data of the message' },
    ),
  },
  { title: 'featured' },
)

export const TvFeedFenSchema = t.Object(
  {
    t: t.Literal('fen', {
      description:
        'The type of message.\nA summary of the game is sent as the first message and when the featured game changes.\nSubsequent messages are just the X-FEN, last move, and clocks.\n',
    }),
    d: t.Object(
      {
        fen: t.String({ description: 'The X-FEN of the current position' }),
        lm: t.String({
          description:
            'The last move in UCI format (King to rook for Chess960-compatible\ncastling notation)\n',
        }),
        wc: t.Integer({ maximum: 9007199254740991, description: "White's clock in seconds" }),
        bc: t.Integer({ maximum: 9007199254740991, description: "Black's clock in seconds" }),
      },
      { title: 'fen', description: 'The data of the message' },
    ),
  },
  { title: 'fen' },
)

export const TvFeedSchema = t.Union([TvFeedFeaturedSchema, TvFeedFenSchema])

export const ClockSchema = t.Object({
  limit: t.Integer({ maximum: 9007199254740991 }),
  increment: t.Integer({ maximum: 9007199254740991 }),
})

export const ArenaStatusSchema = t.UnionEnum([10, 20, 30], {
  description: '10: created, 20: started, 30: finished\n',
  default: undefined,
})

export const ArenaPerfSchema = t.Object({
  key: PerfTypeSchema,
  name: t.String(),
  position: t.Integer({ maximum: 9007199254740991 }),
  icon: t.Optional(t.String()),
})

export const ArenaRatingObjSchema = t.Object({
  perf: t.Optional(PerfTypeSchema),
  rating: t.Integer({ maximum: 9007199254740991 }),
})

export const ArenaPositionSchema = t.Union([
  t.Object(
    { eco: t.String(), name: t.String(), fen: t.String(), url: t.String({ format: 'uri' }) },
    { additionalProperties: false, title: 'Thematic' },
  ),
  t.Object(
    { name: t.Literal('Custom position'), fen: t.String() },
    { additionalProperties: false, title: 'Custom position' },
  ),
])

export const ArenaTournamentSchema = t.Object({
  id: t.String(),
  createdBy: t.String(),
  system: t.Literal('arena'),
  minutes: t.Integer({ maximum: 9007199254740991 }),
  clock: ClockSchema,
  rated: t.Boolean(),
  fullName: t.String(),
  nbPlayers: t.Integer({ maximum: 9007199254740991 }),
  variant: VariantSchema,
  startsAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  finishesAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  status: ArenaStatusSchema,
  perf: ArenaPerfSchema,
  secondsToStart: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hasMaxRating: t.Optional(t.Boolean()),
  maxRating: t.Optional(ArenaRatingObjSchema),
  minRating: t.Optional(ArenaRatingObjSchema),
  minRatedGames: t.Optional(t.Object({ nb: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
  botsAllowed: t.Optional(t.Boolean()),
  minAccountAgeInDays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  onlyTitled: t.Optional(t.Boolean()),
  teamMember: t.Optional(t.String()),
  private: t.Optional(t.Boolean()),
  position: t.Optional(ArenaPositionSchema),
  schedule: t.Optional(t.Object({ freq: t.Optional(t.String()), speed: t.Optional(t.String()) })),
  teamBattle: t.Optional(
    t.Object({
      teams: t.Optional(t.Array(t.String())),
      nbLeaders: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  winner: t.Optional(LightUserSchema),
})

export const ArenaTournamentsSchema = t.Object({
  created: t.Array(ArenaTournamentSchema),
  started: t.Array(ArenaTournamentSchema),
  finished: t.Array(ArenaTournamentSchema),
})

export const FromPositionFENSchema = t.String({
  description:
    'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
  default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
})

export const VerdictSchema = t.Object({ condition: t.String(), verdict: t.String() })

export const VerdictsSchema = t.Object({ accepted: t.Boolean(), list: t.Array(VerdictSchema) })

export const ArenaSheetSchema = t.Object({ scores: t.String(), fire: t.Optional(t.Boolean()) })

export const ArenaTournamentFullSchema = t.Object({
  id: t.String(),
  fullName: t.String(),
  rated: t.Optional(t.Boolean()),
  spotlight: t.Optional(t.Object({ headline: t.Optional(t.String()) })),
  berserkable: t.Optional(t.Boolean()),
  onlyTitled: t.Optional(t.Boolean()),
  clock: ClockSchema,
  minutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  createdBy: t.Optional(t.String()),
  system: t.Optional(t.String()),
  secondsToStart: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  secondsToFinish: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  isFinished: t.Optional(t.Boolean()),
  isRecentlyFinished: t.Optional(t.Boolean()),
  pairingsClosed: t.Optional(t.Boolean()),
  startsAt: t.Optional(t.String()),
  nbPlayers: t.Integer({ maximum: 9007199254740991 }),
  verdicts: t.Optional(VerdictsSchema),
  quote: t.Optional(
    t.Object(
      { text: t.Optional(t.String()), author: t.Optional(t.String()) },
      { description: 'The quote displayed on the tournament page' },
    ),
  ),
  greatPlayer: t.Optional(
    t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String({ format: 'uri' })) }),
  ),
  allowList: t.Optional(
    t.Array(t.String(), { description: 'List of usernames allowed to join the tournament' }),
  ),
  hasMaxRating: t.Optional(t.Boolean()),
  maxRating: t.Optional(ArenaRatingObjSchema),
  minRating: t.Optional(ArenaRatingObjSchema),
  minRatedGames: t.Optional(t.Object({ nb: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
  botsAllowed: t.Optional(t.Boolean()),
  minAccountAgeInDays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  perf: t.Optional(t.Object({ icon: t.String(), key: t.String(), name: t.String() })),
  schedule: t.Optional(t.Object({ freq: t.String(), speed: t.String() })),
  description: t.Optional(t.String()),
  variant: t.Optional(t.String()),
  duels: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String()),
        p: t.Optional(
          t.Array(
            t.Object({
              n: t.Optional(t.String()),
              r: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              k: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
            { minItems: 2, maxItems: 2 },
          ),
        ),
      }),
    ),
  ),
  standing: t.Optional(
    t.Object({
      page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      players: t.Optional(
        t.Array(
          t.Object({
            name: t.Optional(t.String()),
            title: t.Optional(TitleSchema),
            patron: t.Optional(PatronSchema),
            patronColor: t.Optional(PatronColorSchema),
            flair: t.Optional(FlairSchema),
            rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            sheet: t.Optional(ArenaSheetSchema),
            realName: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
  featured: t.Optional(
    t.Object({
      id: t.Optional(t.String()),
      fen: t.Optional(t.String()),
      orientation: t.Optional(t.String()),
      color: t.Optional(t.String()),
      lastMove: t.Optional(t.String()),
      white: t.Optional(
        t.Object({
          name: t.Optional(t.String()),
          id: t.Optional(t.String()),
          rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
      black: t.Optional(
        t.Object({
          name: t.Optional(t.String()),
          id: t.Optional(t.String()),
          rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
      c: t.Optional(
        t.Object({
          white: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: "white's clock in seconds" }),
          ),
          black: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: "black's clock in seconds" }),
          ),
        }),
      ),
    }),
  ),
  podium: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(t.String()),
        title: t.Optional(TitleSchema),
        patron: t.Optional(PatronSchema),
        patronColor: t.Optional(PatronColorSchema),
        flair: t.Optional(FlairSchema),
        rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        nb: t.Optional(
          t.Object({
            game: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            berserk: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            win: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        performance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  stats: t.Optional(
    t.Object({
      games: t.Integer({ maximum: 9007199254740991 }),
      moves: t.Integer({ maximum: 9007199254740991 }),
      whiteWins: t.Integer({ maximum: 9007199254740991 }),
      blackWins: t.Integer({ maximum: 9007199254740991 }),
      draws: t.Integer({ maximum: 9007199254740991 }),
      berserks: t.Integer({ maximum: 9007199254740991 }),
      averageRating: t.Integer({ maximum: 9007199254740991 }),
    }),
  ),
  myUsername: t.Optional(t.String()),
})

export const ErrorSchema = t.Object({ error: t.String({ description: 'The cause of the error.' }) })

export const ArenaTournamentPlayerSchema = t.Object({
  games: t.Integer({ maximum: 9007199254740991 }),
  score: t.Integer({ maximum: 9007199254740991 }),
  rank: t.Integer({ maximum: 9007199254740991 }),
  performance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ArenaTournamentPlayedSchema = t.Object({
  tournament: ArenaTournamentSchema,
  player: ArenaTournamentPlayerSchema,
})

export const SwissFromPositionFENSchema = t.String({
  description:
    'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
  default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
})

export const SwissStatusSchema = t.UnionEnum(['created', 'started', 'finished'], {
  description: 'The current state of the swiss tournament',
  default: undefined,
})

export const SwissTournamentSchema = t.Object({
  id: t.String(),
  createdBy: t.String(),
  startsAt: t.String(),
  name: t.String(),
  clock: t.Object({ limit: t.Number(), increment: t.Number() }),
  variant: t.String(),
  round: t.Number(),
  nbRounds: t.Number(),
  nbPlayers: t.Number(),
  nbOngoing: t.Number(),
  status: SwissStatusSchema,
  stats: t.Optional(
    t.Object({
      games: t.Number(),
      whiteWins: t.Number(),
      blackWins: t.Number(),
      draws: t.Number(),
      byes: t.Number(),
      absences: t.Number(),
      averageRating: t.Number(),
    }),
  ),
  rated: t.Boolean(),
  verdicts: VerdictsSchema,
  nextRound: t.Optional(
    t.Object({
      at: t.Optional(t.Date()),
      in: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of seconds until the next round starts.',
        }),
      ),
    }),
  ),
})

export const SwissUnauthorisedEditSchema = t.Object({ error: t.Optional(t.String()) })

export const StudyPgnSchema = t.String()

export const StudyUserSelectionSchema = t.UnionEnum(
  ['nobody', 'owner', 'contributor', 'member', 'everyone'],
  { default: undefined },
)

export const StudyImportPgnChaptersSchema = t.Object({
  chapters: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'The chapter ID' })),
        name: t.Optional(t.String({ description: 'The chapter name' })),
        players: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.Union([t.String({ description: 'The player name' }), t.Null()])),
              rating: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'The player rating' }),
              ),
            }),
            { minItems: 2, maxItems: 2 },
          ),
        ),
        status: t.Optional(t.String({ description: 'The chapter status' })),
      }),
    ),
  ),
  error: t.Optional(
    t.Union([
      t.String({ description: 'An error message, if some of the games could not be imported.' }),
      t.Null(),
    ]),
  ),
})

export const StudyMetadataSchema = t.Object({
  id: t.String({ description: 'The study ID' }),
  name: t.String({ description: 'The study name' }),
  createdAt: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The study creation date',
  }),
  updatedAt: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The study last update date',
  }),
  topics: t.Optional(t.Array(t.String(), { description: 'The list of topics for the study' })),
})

export const FideTimeControlSchema = t.UnionEnum(['standard', 'rapid', 'blitz'], {
  description: 'FIDE rating category\n',
  default: undefined,
})

export const BroadcastTourInfoSchema = t.Object(
  {
    format: t.Optional(
      t.String({
        maxLength: 80,
        description: 'Tournament format.\nExample: `"8-player round-robin" or "5-round Swiss"`\n',
      }),
    ),
    tc: t.Optional(
      t.String({
        description: 'Time control.\nExample: `"Classical" or "Rapid" or "Rapid & Blitz"`\n',
      }),
    ),
    fideTC: t.Optional(FideTimeControlSchema),
    timeZone: t.Optional(
      t.String({
        description:
          'Timezone of the tournament. Example: `America/New_York`.\nSee [list of possible timezone identifiers](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) for more.\n',
      }),
    ),
    location: t.Optional(t.String({ maxLength: 80, description: 'Tournament location' })),
    players: t.Optional(
      t.String({
        maxLength: 120,
        description: 'Mentioning up to 4 of the best players participating.\n',
      }),
    ),
    website: t.Optional(
      t.String({ format: 'uri', description: 'Official website. External website URL' }),
    ),
    standings: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Official standings website. External website URL, e.g. chess-results.com, info64.org\n',
      }),
    ),
    regulations: t.Optional(
      t.String({
        format: 'uri',
        description: 'External URL to the official tournament regulations.\n',
      }),
    ),
  },
  { description: 'Additional display information about the tournament' },
)

export const BroadcastTourSchema = t.Object({
  id: t.String(),
  name: t.String(),
  slug: t.String(),
  createdAt: t.Integer({ maximum: 9007199254740991 }),
  dates: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      minItems: 1,
      maxItems: 2,
      description: 'Start and end dates of the tournament, as Unix timestamps in milliseconds',
    }),
  ),
  info: t.Optional(BroadcastTourInfoSchema),
  tier: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Used to designate featured tournaments on Lichess',
    }),
  ),
  image: t.Optional(t.String({ format: 'uri' })),
  description: t.Optional(
    t.String({
      description:
        'Full tournament description in markdown format, or in HTML if the html=1 query parameter is set.',
    }),
  ),
  teamTable: t.Optional(t.Boolean()),
  showTeamScores: t.Optional(t.Boolean()),
  url: t.String({ format: 'uri' }),
  communityOwner: t.Optional(LightUserSchema),
})

export const BroadcastCustomPointsSchema = t.Number({ minimum: 0, maximum: 10 })

export const BroadcastCustomPointsPerColorSchema = t.Object({
  win: BroadcastCustomPointsSchema,
  draw: BroadcastCustomPointsSchema,
})

export const BroadcastCustomScoringSchema = t.Object(
  { white: BroadcastCustomPointsPerColorSchema, black: BroadcastCustomPointsPerColorSchema },
  { description: 'Scoring overrides for wins or draws.' },
)

export const BroadcastRoundInfoSchema = t.Object({
  id: t.String(),
  name: t.String(),
  slug: t.String(),
  createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ongoing: t.Optional(t.Boolean()),
  startsAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  startsAfterPrevious: t.Optional(
    t.Boolean({
      description:
        'The start date/time is unknown and the round will start automatically when the previous round completes',
    }),
  ),
  finishedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  finished: t.Optional(t.Boolean({ description: 'Use finishedAt instead', deprecated: true })),
  url: t.String({ format: 'uri' }),
  rated: t.Optional(
    t.Boolean({ description: 'Whether the round is used for rating calculations' }),
  ),
  customScoring: t.Optional(BroadcastCustomScoringSchema),
})

export const BroadcastPhotosSchema = t.Record(
  t.String(),
  t.Object({
    small: t.String({ description: 'URL of a small (100x100) thumbnail of the photo' }),
    medium: t.String({ description: 'URL of a medium (500x500) version of the photo' }),
    credit: t.Optional(
      t.String({ description: 'If set, then you should make it appear next to the photo' }),
    ),
  }),
  { description: 'Photos of players, when available. The object keys are FIDE IDs' },
)

export const BroadcastWithRoundsSchema = t.Object({
  tour: BroadcastTourSchema,
  group: t.Optional(t.String()),
  rounds: t.Array(BroadcastRoundInfoSchema),
  defaultRoundId: t.Optional(t.String()),
  photos: t.Optional(BroadcastPhotosSchema),
})

export const BroadcastWithLastRoundSchema = t.Object({
  group: t.Optional(t.String()),
  tour: t.Optional(BroadcastTourSchema),
  round: t.Optional(BroadcastRoundInfoSchema),
})

export const BroadcastTopSchema = t.Object({
  active: t.Optional(t.Array(BroadcastWithLastRoundSchema)),
  upcoming: t.Optional(
    t.Array(BroadcastWithLastRoundSchema, { minItems: 0, maxItems: 0, deprecated: true }),
  ),
  past: t.Optional(
    t.Object({
      currentPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      maxPerPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      currentPageResults: t.Optional(t.Array(BroadcastWithLastRoundSchema)),
      previousPage: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      nextPage: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    }),
  ),
})

export const BroadcastByUserSchema = t.Object({ tour: BroadcastTourSchema })

export const BroadcastTiebreakExtendedCodeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Extended tiebreak code', default: undefined },
)

export const BroadcastFormSchema = t.Object({
  name: t.String({
    minLength: 3,
    maxLength: 80,
    description: 'Name of the broadcast tournament.\n\nExample: `Sinquefield Cup`\n',
  }),
  info: t.Optional(BroadcastTourInfoSchema),
  markdown: t.Optional(
    t.String({
      maxLength: 20000,
      description: 'Optional long description of the broadcast. Markdown is supported.\n',
    }),
  ),
  showScores: t.Optional(
    t.Boolean({ description: 'Show players scores based on game results\n', default: false }),
  ),
  showRatingDiffs: t.Optional(
    t.Boolean({ description: "Show player's rating diffs\n", default: false }),
  ),
  teamTable: t.Optional(
    t.Boolean({
      description: 'Show a team leaderboard. Requires WhiteTeam and BlackTeam PGN tags.\n',
      default: false,
    }),
  ),
  visibility: t.Optional(
    t.UnionEnum(['public', 'unlisted', 'private'], {
      description:
        'Who can view the broadcast.\n* `public`: Default. Anyone can view the broadcast\n* `unlisted`: Only people with the link can view the broadcast\n* `private`: Only the broadcast owner(s) can view the broadcast\n',
      default: 'public',
    }),
  ),
  players: t.Optional(
    t.String({
      description:
        'Optional replace player names, ratings and titles.\n\nOne line per player, formatted as such:\n\n```txt\nplayer name / FIDE ID\n```\n\nExample:\n\n```txt\nMagnus Carlsen / 1503014\n```\n\nPlayer names ignore case and punctuation, and match all possible combinations of 2 words: "Jorge Rick Vito" will match "Jorge Rick", "jorge vito", "Rick, Vito", etc.\n\nIf the player is NM or WNM, you can:\n\n```txt\nplayer name / FIDE ID / title\n```\n\nAlternatively, you may set tags manually, like so:\n\n```txt\nplayer name / rating / title / new name\n```\n\nAll values are optional. Example:\n```txt\nMagnus Carlsen / 2863 / GM\nYouGotLittUp / 1890 / / Louis Litt\n```\n',
    }),
  ),
  teams: t.Optional(
    t.String({
      description:
        'Optional: assign players to teams\n\nOne line per player, formatted as such:\n```txt\nTeam name; Fide Id or Player name\n```\n\nExample:\n```txt\nTeam Cats ; 3408230\nTeam Dogs ; Scooby Doo\n```\n\nBy default the PGN tags WhiteTeam and BlackTeam are used.\n',
    }),
  ),
  tier: t.Optional(
    t.UnionEnum([3, 4, 5], {
      description:
        'Optional, for Lichess admins only, used to feature on /broadcast.\n\n* `3` for Official: normal tier\n* `4` for Official: high tier\n* `5` for Official: best tier\n',
      default: undefined,
    }),
  ),
  tiebreaks: t.Optional(t.Array(BroadcastTiebreakExtendedCodeSchema, { maxItems: 5 })),
  grouping: t.Optional(
    t.Object(
      {
        info: t.Optional(
          t.Object({
            name: t.Optional(
              t.String({ example: 'Chess Olympiad | Open', description: 'Name of the group' }),
            ),
            tours: t.Optional(
              t.String({
                example: 'wYigbpXq\nM5YHvpOX\nq6ezoCXP\n',
                description: 'A linebreak separated list of tournament IDs to group together.\n',
              }),
            ),
          }),
        ),
        scoreGroups: t.Optional(
          t.Array(
            t.String({
              example: 'wYigbpXq,M5YHvpOX',
              description:
                'A comma separated list of tournament IDs to group together for scoring purposes\nCannot overlap with other score groups.\nCan only use groups mentioned in `info.tours`.\n',
            }),
            {
              maxItems: 10,
              description:
                "This parameter is repeated with an index for each score group, like 'grouping.scoreGroups[0]=wYigbpXq,M5YHvpOX'",
            },
          ),
        ),
      },
      { description: 'Group this broadcast along with others\n' },
    ),
  ),
})

export const BroadcastGroupTourSchema = t.Object({
  id: t.String(),
  name: t.String(),
  active: t.Boolean(),
  live: t.Boolean(),
})

export const BroadcastGroupSchema = t.Object({
  id: t.String(),
  slug: t.String(),
  name: t.String(),
  tours: t.Array(BroadcastGroupTourSchema),
})

export const BroadcastWithRoundsAndFullGroupSchema = t.Object({
  tour: BroadcastTourSchema,
  group: t.Optional(BroadcastGroupSchema),
  rounds: t.Array(BroadcastRoundInfoSchema),
  defaultRoundId: t.Optional(t.String()),
  photos: t.Optional(BroadcastPhotosSchema),
})

export const BroadcastPlayerWithFedSchema = t.Object({
  name: t.String(),
  title: t.Optional(TitleSchema),
  rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  fideId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  team: t.Optional(t.String()),
  fed: t.Optional(t.String()),
})

export const StatByFideTCSchema = t.Object({
  standard: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rapid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  blitz: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const BroadcastPlayerPerformanceSchema = t.Record(
  t.String(),
  t.Object({ rating: t.Integer({ maximum: 9007199254740991 }), isUncertain: t.Boolean() }),
)

export const BroadcastPlayerTiebreakSchema = t.Object({
  extendedCode: BroadcastTiebreakExtendedCodeSchema,
  description: t.String(),
  points: t.Number(),
})

export const BroadcastPlayerEntrySchema = t.Intersect([
  BroadcastPlayerWithFedSchema,
  t.Object({
    score: t.Optional(t.Number()),
    played: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ratingDiffs: t.Optional(StatByFideTCSchema),
    ratingsMap: t.Optional(StatByFideTCSchema),
    performances: t.Optional(BroadcastPlayerPerformanceSchema),
    tiebreaks: t.Optional(t.Array(BroadcastPlayerTiebreakSchema, { maxItems: 5 })),
    rank: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
])

export const BroadcastPointStrSchema = t.UnionEnum(['1', '1/2', '0'], { default: undefined })

export const BroadcastGameEntrySchema = t.Object({
  round: t.String({ description: 'ID of the round' }),
  id: t.String({ description: 'The game ID. Analogous to chapterId.' }),
  opponent: BroadcastPlayerWithFedSchema,
  color: GameColorSchema,
  points: t.Optional(BroadcastPointStrSchema),
  customPoints: t.Optional(BroadcastCustomPointsSchema),
  ratingDiff: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The change in rating for the player as a result of this game',
    }),
  ),
  fideTC: FideTimeControlSchema,
  ongoing: t.Optional(t.Boolean()),
})

export const BroadcastPlayerEntryWithFideAndGamesSchema = t.Intersect([
  BroadcastPlayerEntrySchema,
  t.Object({
    fide: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Year of birth' })),
        ratings: t.Optional(StatByFideTCSchema),
      }),
    ),
    games: t.Optional(
      t.Array(BroadcastGameEntrySchema, {
        description: 'List of games played by the player in the broadcast tournament',
      }),
    ),
  }),
])

export const BroadcastTeamPOVMatchEntrySchema = t.Object({
  roundId: t.String(),
  opponent: t.String({ description: 'The name of the opposing team' }),
  mp: t.Optional(t.Number({ description: 'Match points scored in this match' })),
  gp: t.Optional(t.Number({ description: 'Game points scored in this match' })),
  points: t.Optional(BroadcastPointStrSchema),
})

export const BroadcastTeamLeaderboardEntrySchema = t.Object({
  name: t.String({ description: 'The name of the team' }),
  mp: t.Number({ description: 'Total match points scored' }),
  gp: t.Number({ description: 'Total game points scored' }),
  averageRating: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: "The average rating of the team's players",
    }),
  ),
  matches: t.Array(BroadcastTeamPOVMatchEntrySchema),
  players: t.Array(BroadcastPlayerEntrySchema, {
    description: 'Players who have played for the team and their overall score',
  }),
})

export const BroadcastRoundFormNameSchema = t.String({
  minLength: 3,
  maxLength: 80,
  description: 'Name of the broadcast round.\nExample: `Round 1`\n',
})

export const BroadcastRoundFormSchema = t.Intersect([
  t.Union([
    t.Object({ name: BroadcastRoundFormNameSchema }, { title: 'send games via push' }),
    t.Object(
      {
        name: BroadcastRoundFormNameSchema,
        syncUrl: t.String({
          format: 'uri',
          description:
            'URL that Lichess will poll to get updates about the games. It must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/games.pgn\n```\n',
        }),
        onlyRound: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 999,
            description:
              'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          }),
        ),
        slices: t.Optional(
          t.String({
            description:
              'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          }),
        ),
      },
      { title: 'retrieve games via PGN url' },
    ),
    t.Object(
      {
        name: BroadcastRoundFormNameSchema,
        syncUrls: t.String({
          description:
            'URLs that Lichess will poll to get updates about the games, separated by newlines. They must be publicly accessible from the Internet.\n\nExample:\n```txt\nhttps://myserver.org/myevent/round-10/game-1.pgn\nhttps://myserver.org/myevent/round-10/game-2.pgn\n```\n',
        }),
        onlyRound: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 999,
            description:
              'Filter games by round number\n\nOptional, only keep games from the source that match a round number.\nIt uses the PGN **Round** tag. These would match round 3:\n```txt\n[Round "3"]\n[Round "3.1"]\n```\nIf you set a round number, then games without a **Round** tag are dropped.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          }),
        ),
        slices: t.Optional(
          t.String({
            description:
              'Select slices of the games\n\nOptional. Select games based on their position in the source.\n```txt\n1           only select the first board\n1-4         only select the first 4 boards\n1,2,3,4     same as above, first 4 boards\n11-15,21-25 boards 11 to 15, and boards 21 to 25\n2,3,7-9     boards 2, 3, 7, 8, and 9\n```\nSlicing is done after filtering by round number.\n\nIt only works if you chose `syncUrl` or `syncUrls` as the source.\n',
          }),
        ),
      },
      { title: 'retrieve games via mutiple PGN urls' },
    ),
    t.Object(
      {
        name: BroadcastRoundFormNameSchema,
        syncIds: t.String({
          description: 'Lichess game IDs - Up to 100 Lichess game IDs, separated by spaces.\n',
        }),
      },
      { title: 'retrieve games via Lichess game IDs' },
    ),
    t.Object(
      {
        name: BroadcastRoundFormNameSchema,
        syncUsers: t.String({ description: 'Up to 100 Lichess usernames, separated by spaces\n' }),
      },
      { title: 'retrieve games via Lichess usernames' },
    ),
  ]),
  t.Object({
    syncSource: t.Optional(
      t.UnionEnum(['push', 'url', 'urls', 'ids', 'users'], {
        description: 'Where the games come from.\n',
        default: 'push',
      }),
    ),
    startsAt: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1356998400070,
        maximum: 9007199254740991,
        description:
          'Timestamp in milliseconds of broadcast round start. Leave empty to manually start the broadcast round.\nExample: `1356998400070`\n',
      }),
    ),
    startsAfterPrevious: t.Optional(
      t.Boolean({
        description:
          'The start date is unknown, and the round will start automatically when the previous round completes.\n',
        default: false,
      }),
    ),
    delay: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 3600,
        description:
          "Delay in seconds for movements to appear on the broadcast. Leave it empty if you don't need it.\nExample: `900` (15 min)\n",
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['new', 'started', 'finished'], {
        description:
          'Lichess can usually detect the round status, but you can also set it manually if needed.\n',
        default: 'new',
      }),
    ),
    rated: t.Optional(
      t.Boolean({
        description: "Whether the round is used when calculating players' rating changes.",
        default: true,
      }),
    ),
    customScoring: t.Optional(BroadcastCustomScoringSchema),
    teamCustomScoring: t.Optional(BroadcastCustomPointsPerColorSchema),
    period: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 60,
        description: '(Only for Admins) Waiting time for each poll.\n',
      }),
    ),
  }),
])

export const BroadcastRoundStudyInfoSchema = t.Object({
  writeable: t.Optional(
    t.Boolean({
      description: 'Whether the currently authenticated user has permission to update the study',
    }),
  ),
  features: t.Optional(
    t.Object({
      chat: t.Optional(
        t.Boolean({ description: 'Whether chat is enabled for the currently authenticated user' }),
      ),
      computer: t.Optional(
        t.Boolean({
          description: 'Whether engine analysis is enabled for the currently authenticated user',
        }),
      ),
      explorer: t.Optional(
        t.Boolean({
          description:
            'Whether the opening explorer + tablebase is enabled for the currently authenticated user',
        }),
      ),
    }),
  ),
})

export const BroadcastRoundNewSchema = t.Object({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export const BroadcastRoundGameSchema = t.Object({
  id: t.String(),
  name: t.String(),
  fen: t.Optional(t.String()),
  players: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(t.String()),
        title: t.Optional(TitleSchema),
        rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        fideId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        fed: t.Optional(t.String()),
        clock: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  lastMove: t.Optional(t.String()),
  check: t.Optional(t.UnionEnum(['+', '#'], { default: undefined })),
  thinkTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(
    t.UnionEnum(['*', '1-0', '0-1', '½-½'], {
      description: 'The result of the game',
      default: undefined,
    }),
  ),
})

export const BroadcastRoundSchema = t.Object({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
  games: t.Array(BroadcastRoundGameSchema),
  group: t.Optional(BroadcastGroupSchema),
  isSubscribed: t.Optional(
    t.Boolean({
      description: 'Indicates if the user making the request is subscribed to the broadcast',
    }),
  ),
  photos: BroadcastPhotosSchema,
})

export const BroadcastPgnPushTagsSchema = t.Record(t.String(), t.String())

export const BroadcastPgnPushSchema = t.Object({
  games: t.Array(
    t.Object({
      tags: BroadcastPgnPushTagsSchema,
      moves: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      error: t.Optional(t.String()),
    }),
  ),
})

export const BroadcastPgnSchema = t.String()

export const BroadcastMyRoundSchema = t.Object({
  round: BroadcastRoundInfoSchema,
  tour: BroadcastTourSchema,
  study: BroadcastRoundStudyInfoSchema,
})

export const FIDEPlayerPhotoSchema = t.Object({
  small: t.String({ description: 'URL of a small (100x100) thumbnail of the photo' }),
  medium: t.String({ description: 'URL of a medium (500x500) version of the photo' }),
  credit: t.Optional(
    t.String({ description: 'If set, then you should make it appear next to the photo' }),
  ),
})

export const FIDEPlayerSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  name: t.String(),
  title: t.Optional(TitleSchema),
  federation: t.String(),
  year: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  inactive: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  standard: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rapid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  blitz: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  gender: t.Optional(
    t.UnionEnum(['M', 'F'], {
      description: 'FIDE uses mandatory binary gender.',
      default: undefined,
    }),
  ),
  photo: t.Optional(FIDEPlayerPhotoSchema),
})

export const FIDEPlayerRatingsSchema = t.Object(
  { standard: t.Array(t.Number()), rapid: t.Array(t.Number()), blitz: t.Array(t.Number()) },
  {
    description:
      "Data points are encoded. Each number contains a year, a month, and an elo rating.\n\n`2015081568` -> `August 2015: 1568`\n\nHere's an example decoding implementation in JS:\n\n```js\n  const decodePoint = point => {\n    const elo = point % 10000;\n    const dateNum = Math.floor(point / 10000);\n    const year = Math.floor(dateNum / 100);\n    const month = dateNum % 100;\n    return [year, month, elo];\n  };\n```\n\nConsecutive months with same elo are omitted. For a given elo, only the first and last month are provided.\n",
  },
)

export const SimulSchema = t.Object({
  id: t.String(),
  host: t.Intersect([
    LightUserSchema,
    t.Object({
      rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      provisional: t.Optional(t.Boolean()),
      gameId: t.Optional(t.String()),
      online: t.Optional(t.Boolean()),
    }),
  ]),
  name: t.String(),
  fullName: t.String(),
  variants: t.Array(
    t.Object({
      key: t.Optional(VariantKeySchema),
      icon: t.Optional(t.String()),
      name: t.Optional(t.String()),
    }),
  ),
  isCreated: t.Boolean(),
  isFinished: t.Boolean(),
  isRunning: t.Boolean(),
  text: t.Optional(t.String()),
  estimatedStartAt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  startedAt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  finishedAt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  nbApplicants: t.Integer({ maximum: 9007199254740991 }),
  nbPairings: t.Integer({ maximum: 9007199254740991 }),
})

export const TeamSchema = t.Object({
  id: t.String(),
  name: t.String(),
  description: t.Optional(t.String()),
  flair: t.Optional(FlairSchema),
  leader: t.Optional(LightUserSchema),
  leaders: t.Optional(t.Array(LightUserSchema)),
  nbMembers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  open: t.Optional(t.Boolean()),
  joined: t.Optional(t.Boolean()),
  requested: t.Optional(t.Boolean()),
})

export const TeamPaginatorJsonSchema = t.Object({
  currentPage: t.Integer({ maximum: 9007199254740991 }),
  maxPerPage: t.Integer({ maximum: 9007199254740991 }),
  currentPageResults: t.Array(TeamSchema),
  previousPage: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  nextPage: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  nbResults: t.Integer({ maximum: 9007199254740991 }),
  nbPages: t.Integer({ maximum: 9007199254740991 }),
})

export const ArenaStatusNameSchema = t.UnionEnum(['created', 'started', 'finished'], {
  description: 'The current state of the arena tournament',
  default: undefined,
})

export const TeamRequestSchema = t.Object({
  teamId: t.String(),
  userId: t.String(),
  date: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
})

export const TeamRequestWithUserSchema = t.Object({ request: TeamRequestSchema, user: UserSchema })

export const LightTeamSchema = t.Object({
  id: t.String(),
  name: t.String(),
  flair: t.Optional(FlairSchema),
})

export const TeamUpdateSchema = t.Object({
  msg: t.Object({
    id: t.String(),
    date: t.Integer({ maximum: 9007199254740991 }),
    sender: LightUserSchema,
    team: t.Optional(LightTeamSchema),
    text: t.String(),
  }),
  seen: t.Boolean(),
})

export const TeamUpdatesPagerSchema = t.Object({
  currentPage: t.Integer({ maximum: 9007199254740991 }),
  maxPerPage: t.Integer({ maximum: 9007199254740991 }),
  currentPageResults: t.Array(TeamUpdateSchema),
  previousPage: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  nextPage: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  nbResults: t.Integer({ maximum: 9007199254740991 }),
  nbPages: t.Integer({ maximum: 9007199254740991 }),
})

export const TeamUpdatesByTeamSchema = t.Array(
  t.Object({
    team: LightTeamSchema,
    last: t.Number(),
    unread: t.Integer({ maximum: 9007199254740991 }),
  }),
)

export const TeamUpdatesSchema = t.Object({
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export const TeamUpdatesOfTeamSchema = t.Object({
  team: LightTeamSchema,
  subscribed: t.Boolean(),
  updates: TeamUpdatesPagerSchema,
  byTeam: TeamUpdatesByTeamSchema,
})

export const CrosstableSchema = t.Object({
  users: t.Record(t.String(), t.Number()),
  nbGames: t.Integer({ maximum: 9007199254740991 }),
})

export const LightUserOnlineSchema = t.Intersect([
  LightUserSchema,
  t.Object({ online: t.Optional(t.Boolean()) }),
])

export const UserNoteSchema = t.Object({
  from: t.Optional(LightUserSchema),
  to: t.Optional(LightUserSchema),
  text: t.Optional(t.String()),
  date: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const GameEventOpponentSchema = t.Union([
  t.Object(
    {
      id: t.String(),
      username: t.String(),
      rating: t.Integer({ maximum: 9007199254740991 }),
      ratingDiff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    },
    { title: 'Player' },
  ),
  t.Object(
    {
      id: t.Null(),
      username: t.String(),
      ai: t.Integer({
        maximum: 9007199254740991,
        description: 'AI level, from 1 to 8, where 1 is the weakest and 8 is the strongest.',
      }),
    },
    { title: 'AI Opponent' },
  ),
])

export const GameCompatSchema = t.Object({
  bot: t.Optional(t.Boolean({ description: 'Compatible with Bot API' })),
  board: t.Optional(t.Boolean({ description: 'Compatible with Board API' })),
})

export const GameEventInfoSchema = t.Object({
  fullId: t.String(),
  gameId: t.String(),
  fen: t.Optional(t.String()),
  color: t.Optional(GameColorSchema),
  lastMove: t.Optional(t.String()),
  source: t.Optional(GameSourceSchema),
  status: t.Optional(GameStatusSchema),
  variant: t.Optional(VariantSchema),
  speed: t.Optional(SpeedSchema),
  perf: t.Optional(t.String()),
  rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rated: t.Optional(t.Boolean()),
  hasMoved: t.Optional(t.Boolean()),
  opponent: t.Optional(GameEventOpponentSchema),
  isMyTurn: t.Optional(t.Boolean()),
  secondsLeft: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  winner: t.Optional(GameColorSchema),
  ratingDiff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  compat: t.Optional(GameCompatSchema),
  id: t.Optional(t.String()),
  tournamentId: t.Optional(t.String()),
})

export const GameStartEventSchema = t.Object({
  type: t.Literal('gameStart'),
  game: GameEventInfoSchema,
})

export const GameFinishEventSchema = t.Object({
  type: t.Literal('gameFinish'),
  game: GameEventInfoSchema,
})

export const ChallengeStatusSchema = t.UnionEnum(
  ['created', 'offline', 'canceled', 'declined', 'accepted'],
  { default: undefined },
)

export const ChallengeUserSchema = t.Object({
  id: t.String(),
  name: t.String(),
  rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.Optional(TitleSchema),
  flair: t.Optional(FlairSchema),
  patron: t.Optional(PatronSchema),
  patronColor: t.Optional(PatronColorSchema),
  provisional: t.Optional(t.Boolean()),
  online: t.Optional(t.Boolean()),
  lag: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TimeControlSchema = t.Union([
  t.Object(
    {
      type: t.Literal('clock'),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      increment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      show: t.Optional(t.String()),
    },
    { additionalProperties: false, title: 'Real-time' },
  ),
  t.Object(
    {
      type: t.Literal('correspondence'),
      daysPerTurn: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    },
    { additionalProperties: false, title: 'Correspondence' },
  ),
  t.Object({ type: t.Literal('unlimited') }, { additionalProperties: false, title: 'Unlimited' }),
])

export const ChallengeColorSchema = t.UnionEnum(['white', 'black', 'random'], {
  default: undefined,
})

export const ChallengeJsonSchema = t.Object({
  id: t.String(),
  url: t.String({ format: 'uri' }),
  status: ChallengeStatusSchema,
  challenger: ChallengeUserSchema,
  destUser: t.Union([ChallengeUserSchema, t.Null()]),
  variant: VariantSchema,
  rated: t.Boolean(),
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: t.Optional(GameColorSchema),
  perf: t.Object({ icon: t.String(), name: t.String() }),
  direction: t.Optional(t.UnionEnum(['in', 'out'], { default: undefined })),
  initialFen: t.Optional(t.String()),
  rematchOf: t.Optional(t.String()),
})

export const ChallengeEventSchema = t.Object({
  type: t.Literal('challenge'),
  challenge: ChallengeJsonSchema,
  compat: t.Optional(GameCompatSchema),
})

export const ChallengeCanceledEventSchema = t.Object({
  type: t.Literal('challengeCanceled'),
  challenge: ChallengeJsonSchema,
})

export const ChallengeDeclinedJsonSchema = t.Intersect([
  ChallengeJsonSchema,
  t.Object({
    declineReason: t.String({
      description: 'Human readable, possibly translated reason why the challenge was declined.',
    }),
    declineReasonKey: t.UnionEnum(
      [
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
      ],
      {
        description: 'Untranslated, computer-matchable reason why the challenge was declined.',
        default: undefined,
      },
    ),
  }),
])

export const ChallengeDeclinedEventSchema = t.Object({
  type: t.Literal('challengeDeclined'),
  challenge: ChallengeDeclinedJsonSchema,
})

export const GameEventPlayerSchema = t.Object({
  aiLevel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.String(),
  name: t.String(),
  title: t.Optional(t.Union([TitleSchema, t.Null()])),
  rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ratingDiff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  provisional: t.Optional(t.Boolean()),
})

export const GameStateEventSchema = t.Object({
  type: t.Literal('gameState'),
  moves: t.String({
    description:
      'Current moves in UCI format (King to rook for Chess690-compatible castling\nnotation)\n',
  }),
  wtime: t.Integer({
    maximum: 9007199254740991,
    description: 'Integer of milliseconds White has left on the clock',
  }),
  btime: t.Integer({
    maximum: 9007199254740991,
    description: 'Integer of milliseconds Black has left on the clock',
  }),
  winc: t.Integer({ maximum: 9007199254740991, description: 'Integer of White Fisher increment.' }),
  binc: t.Integer({ maximum: 9007199254740991, description: 'Integer of Black Fisher increment.' }),
  status: GameStatusNameSchema,
  winner: t.Optional(GameColorSchema),
  wdraw: t.Optional(t.Boolean({ description: 'true if white is offering draw, else omitted' })),
  bdraw: t.Optional(t.Boolean({ description: 'true if black is offering draw, else omitted' })),
  wtakeback: t.Optional(
    t.Boolean({ description: 'true if white is proposing takeback, else omitted' }),
  ),
  btakeback: t.Optional(
    t.Boolean({ description: 'true if black is proposing takeback, else omitted' }),
  ),
  expiration: t.Optional(
    t.Object(
      {
        idleMillis: t.Integer({
          maximum: 9007199254740991,
          description: 'Milliseconds since the last move was played, or since the game started',
        }),
        millisToMove: t.Integer({
          maximum: 9007199254740991,
          description: 'Time each player has to make their first move, before the game is aborted',
        }),
      },
      { description: "A game may be aborted if a player doesn't make their first move in time" },
    ),
  ),
})

export const GameFullEventSchema = t.Object({
  type: t.Literal('gameFull'),
  id: t.String(),
  variant: VariantSchema,
  clock: t.Optional(
    t.Object({
      initial: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Initial time in milliseconds',
        }),
      ),
      increment: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Increment time in milliseconds',
        }),
      ),
    }),
  ),
  speed: SpeedSchema,
  perf: t.Object({
    name: t.Optional(
      t.String({ description: 'Translated perf name (e.g. "Classical" or "Blitz")' }),
    ),
  }),
  rated: t.Boolean(),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  white: GameEventPlayerSchema,
  black: GameEventPlayerSchema,
  initialFen: t.String({ default: 'startpos' }),
  state: GameStateEventSchema,
  daysPerTurn: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'If the game is correspondence' }),
  ),
  tournamentId: t.Optional(t.String()),
})

export const ChatLineEventSchema = t.Object({
  type: t.Literal('chatLine'),
  room: t.UnionEnum(['player', 'spectator'], { default: undefined }),
  username: t.String(),
  text: t.String(),
})

export const OpponentGoneEventSchema = t.Object({
  type: t.Literal('opponentGone'),
  gone: t.Boolean(),
  claimWinInSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PlayerGameChatSchema = t.Array(t.Object({ text: t.String(), user: t.String() }))

export const ChallengeOpenJsonSchema = t.Object({
  id: t.String(),
  url: t.String({ format: 'uri' }),
  status: ChallengeStatusSchema,
  challenger: t.Null(),
  destUser: t.Null(),
  variant: VariantSchema,
  rated: t.Boolean(),
  speed: SpeedSchema,
  timeControl: TimeControlSchema,
  color: ChallengeColorSchema,
  finalColor: t.Optional(GameColorSchema),
  perf: t.Object({ icon: t.Optional(t.String()), name: t.Optional(t.String()) }),
  initialFen: t.Optional(t.String()),
  urlWhite: t.String({ format: 'uri' }),
  urlBlack: t.String({ format: 'uri' }),
  open: t.Object({
    userIds: t.Optional(
      t.Array(t.String(), {
        minItems: 2,
        maxItems: 2,
        description:
          'An optional array of two user ids. If set, only these users will be allowed to join the game. The first username gets the white pieces.',
      }),
    ),
  }),
})

export const BulkPairingSchema = t.Object({
  id: t.String(),
  games: t.Array(
    t.Object({
      id: t.Optional(t.String()),
      black: t.Optional(t.String()),
      white: t.Optional(t.String()),
    }),
  ),
  variant: VariantKeySchema,
  clock: ClockSchema,
  pairAt: t.Integer({ maximum: 9007199254740991 }),
  pairedAt: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  rated: t.Boolean(),
  startClocksAt: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  scheduledAt: t.Integer({ maximum: 9007199254740991 }),
})

export const CloudEvalSchema = t.Object({
  depth: t.Integer({ maximum: 9007199254740991 }),
  fen: t.String(),
  knodes: t.Integer({ maximum: 9007199254740991 }),
  pvs: t.Array(
    t.Union([
      t.Object(
        {
          cp: t.Integer({
            maximum: 9007199254740991,
            description: "Evaluation in centi-pawns, from White's point of view",
          }),
          moves: t.String({
            description:
              'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
          }),
        },
        { title: 'Non-mate variation' },
      ),
      t.Object(
        {
          mate: t.Integer({
            maximum: 9007199254740991,
            description: "Evaluation in moves to mate, from White's point of view",
          }),
          moves: t.String({
            description:
              'Variation in UCI notation (King to rook for Chess960-compatible\ncastling notation)\n',
          }),
        },
        { title: 'Mate variation' },
      ),
    ]),
  ),
})

export const UciVariantSchema = t.UnionEnum(
  ['chess', 'crazyhouse', 'antichess', 'atomic', 'horde', 'kingofthehill', 'racingkings', '3check'],
  { default: 'chess' },
)

export const ExternalEngineSchema = t.Object({
  id: t.String({ description: 'Unique engine registration ID.' }),
  name: t.String({ minLength: 3, maxLength: 200, description: 'Display name of the engine.' }),
  clientSecret: t.String({
    description:
      'A secret token that can be used to\n[*request* analysis](#tag/external-engine/POST/api/external-engine/{id}/analyse)\nfrom this external engine.\n',
  }),
  userId: t.String({ description: 'The user this engine has been registered for.' }),
  maxThreads: t.Integer({
    minimum: 1,
    maximum: 65536,
    description: 'Maximum number of available threads.',
  }),
  maxHash: t.Integer({
    minimum: 1,
    maximum: 1048576,
    description: 'Maximum available hash table size, in MiB.',
  }),
  variants: t.Array(UciVariantSchema, { description: 'List of supported chess variants.' }),
  providerData: t.Optional(
    t.Union([
      t.String({
        description:
          'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
      }),
      t.Null(),
    ]),
  ),
})

export const ExternalEngineRegistrationSchema = t.Object({
  name: t.String({
    minLength: 3,
    maxLength: 200,
    example: 'Stockfish 15',
    description: 'Display name of the engine.',
  }),
  maxThreads: t.Integer({
    minimum: 1,
    maximum: 65536,
    example: 8,
    description: 'Maximum number of available threads.',
  }),
  maxHash: t.Integer({
    minimum: 1,
    maximum: 1048576,
    example: 2048,
    description: 'Maximum available hash table size, in MiB.',
  }),
  variants: t.Optional(
    t.Array(UciVariantSchema, { description: 'Optional list of supported chess variants.' }),
  ),
  providerSecret: t.String({
    minLength: 16,
    maxLength: 1024,
    example: 'Dee3uwieZei9ahpaici9bee2yahsai0K',
    description:
      'A random token that can be used to\n[wait for analysis requests](#tag/external-engine/POST/api/external-engine/work)\nand provide analysis.\n\nThe engine provider should securely generate a random string.\n\nThe token will not be readable again, even by the user.\n\nThe analysis provider can register multiple engines with the same\ntoken, even for different users, and wait for analysis requests\nfrom any of them. In this case, the request must not be made via\nCORS, so that the token is not revealed to any of the users.\n',
  }),
  providerData: t.Optional(
    t.String({
      description:
        'Arbitrary data that the engine provider can use for identification\nor bookkeeping.\n\nUsers can read this information, but updating it requires knowing\nor changing the `providerSecret`.\n',
    }),
  ),
})

export const ExternalEngineWorkCommonSchema = t.Object({
  sessionId: t.String({
    description:
      'Arbitary string that identifies the analysis session.\nProviders may wish to clear the hash table between sessions.\n',
  }),
  threads: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Number of threads to use for analysis.',
  }),
  hash: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Hash table size to use for analysis, in MiB.',
  }),
  multiPv: t.Integer({
    minimum: 1,
    maximum: 5,
    description: 'Requested number of principal variations.',
  }),
  variant: UciVariantSchema,
  initialFen: t.String({ description: 'Initial position of the game.' }),
  moves: t.Array(t.String(), {
    description: 'List of moves played from the initial position, in UCI notation.',
  }),
})

export const ExternalEngineWorkSchema = t.Union([
  t.Intersect([
    t.Object(
      {
        movetime: t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Amount of time to analyse the position, in milliseconds.',
        }),
      },
      { title: 'Search by movetime' },
    ),
    ExternalEngineWorkCommonSchema,
  ]),
  t.Intersect([
    t.Object(
      {
        depth: t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Analysis target depth',
        }),
      },
      { title: 'Search by depth' },
    ),
    ExternalEngineWorkCommonSchema,
  ]),
  t.Intersect([
    t.Object(
      {
        nodes: t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Number of nodes to analyse in the position',
        }),
      },
      { title: 'Search by nodes' },
    ),
    ExternalEngineWorkCommonSchema,
  ]),
])

export const OAuthErrorSchema = t.Object({
  error: t.String({ description: 'The cause of the error.' }),
  error_description: t.Optional(
    t.String({ description: 'The reason why the request was rejected.' }),
  ),
})

export const OpeningExplorerOpeningSchema = t.Object({ eco: t.String(), name: t.String() })

export const OpeningExplorerGamePlayerSchema = t.Object({
  name: t.String(),
  title: t.Optional(t.String({ description: 'Title of the player, if any' })),
  rating: t.Integer({ maximum: 9007199254740991 }),
})

export const OpeningExplorerMastersGameSchema = t.Object({
  id: t.String(),
  winner: t.Union([GameColorSchema, t.Null()]),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: t.Integer({ maximum: 9007199254740991 }),
  month: t.Union([t.String({ description: 'Month of the game, if known' }), t.Null()]),
})

export const OpeningExplorerMastersSchema = t.Object({
  opening: t.Union([OpeningExplorerOpeningSchema, t.Null()]),
  white: t.Integer({ maximum: 9007199254740991 }),
  draws: t.Integer({ maximum: 9007199254740991 }),
  black: t.Integer({ maximum: 9007199254740991 }),
  moves: t.Array(
    t.Object({
      uci: t.String(),
      san: t.String(),
      averageRating: t.Integer({ maximum: 9007199254740991 }),
      white: t.Integer({ maximum: 9007199254740991 }),
      draws: t.Integer({ maximum: 9007199254740991 }),
      black: t.Integer({ maximum: 9007199254740991 }),
      game: t.Union([OpeningExplorerMastersGameSchema, t.Null()]),
      opening: t.Union([OpeningExplorerOpeningSchema, t.Null()]),
    }),
  ),
  topGames: t.Array(t.Intersect([t.Object({ uci: t.String() }), OpeningExplorerMastersGameSchema])),
})

export const OpeningExplorerLichessGameSchema = t.Object({
  id: t.String(),
  winner: t.Union([GameColorSchema, t.Null()]),
  speed: t.Optional(SpeedSchema),
  mode: t.UnionEnum(['rated', 'casual'], { default: undefined }),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: t.Integer({ maximum: 9007199254740991 }),
  month: t.String(),
})

export const OpeningExplorerLichessSchema = t.Object({
  opening: t.Union([OpeningExplorerOpeningSchema, t.Null()]),
  white: t.Integer({ maximum: 9007199254740991 }),
  draws: t.Integer({ maximum: 9007199254740991 }),
  black: t.Integer({ maximum: 9007199254740991 }),
  moves: t.Array(
    t.Object({
      uci: t.String(),
      san: t.String(),
      averageRating: t.Integer({ maximum: 9007199254740991 }),
      white: t.Integer({ maximum: 9007199254740991 }),
      draws: t.Integer({ maximum: 9007199254740991 }),
      black: t.Integer({ maximum: 9007199254740991 }),
      game: t.Union([OpeningExplorerLichessGameSchema, t.Null()]),
      opening: t.Union([OpeningExplorerOpeningSchema, t.Null()]),
    }),
  ),
  topGames: t.Array(t.Intersect([t.Object({ uci: t.String() }), OpeningExplorerLichessGameSchema])),
  recentGames: t.Array(
    t.Intersect([t.Object({ uci: t.String() }), OpeningExplorerLichessGameSchema]),
  ),
  history: t.Optional(
    t.Array(
      t.Object({
        month: t.String(),
        white: t.Integer({ maximum: 9007199254740991 }),
        draws: t.Integer({ maximum: 9007199254740991 }),
        black: t.Integer({ maximum: 9007199254740991 }),
      }),
      { description: 'Only with `history=true`' },
    ),
  ),
})

export const OpeningExplorerPlayerGameSchema = t.Object({
  id: t.String(),
  winner: t.Union([GameColorSchema, t.Null()]),
  speed: SpeedSchema,
  mode: t.UnionEnum(['rated', 'casual'], { default: undefined }),
  white: OpeningExplorerGamePlayerSchema,
  black: OpeningExplorerGamePlayerSchema,
  year: t.Integer({ maximum: 9007199254740991 }),
  month: t.String(),
})

export const OpeningExplorerPlayerSchema = t.Object({
  opening: t.Union([OpeningExplorerOpeningSchema, t.Null()]),
  queuePosition: t.Integer({
    maximum: 9007199254740991,
    description: 'Waiting for other players to be indexed first',
  }),
  white: t.Integer({ maximum: 9007199254740991 }),
  draws: t.Integer({ maximum: 9007199254740991 }),
  black: t.Integer({ maximum: 9007199254740991 }),
  moves: t.Array(
    t.Object({
      uci: t.String(),
      san: t.String(),
      averageOpponentRating: t.Integer({ maximum: 9007199254740991 }),
      performance: t.Integer({ maximum: 9007199254740991 }),
      white: t.Integer({ maximum: 9007199254740991 }),
      draws: t.Integer({ maximum: 9007199254740991 }),
      black: t.Integer({ maximum: 9007199254740991 }),
      game: t.Union([OpeningExplorerPlayerGameSchema, t.Null()]),
      opening: t.Union([OpeningExplorerOpeningSchema, t.Null()]),
    }),
  ),
  recentGames: t.Array(
    t.Intersect([t.Object({ uci: t.String() }), OpeningExplorerPlayerGameSchema]),
  ),
})

export const TablebaseMoveSchema = t.Object({
  uci: t.String(),
  san: t.String(),
  category: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  dtz: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  precise_dtz: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  dtc: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  dtm: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  dtw: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  zeroing: t.Optional(t.Boolean()),
  conversion: t.Optional(t.Boolean()),
  checkmate: t.Optional(t.Boolean()),
  stalemate: t.Optional(t.Boolean()),
  variant_win: t.Optional(t.Boolean()),
  variant_loss: t.Optional(t.Boolean()),
  insufficient_material: t.Optional(t.Boolean()),
})

export const TablebaseJsonSchema = t.Object({
  category: t.UnionEnum(
    [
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
    ],
    {
      description:
        '`cursed-win` and `blessed-loss` means the 50-move rule prevents\nthe decisive result.\n\n`syzygy-win` and `syzygy-loss` means exact result is unknown due to\n[DTZ rounding](https://syzygy-tables.info/metrics#dtz), i.e., the\nwin or loss could also be prevented by the 50-move rule if\nthe user has deviated from the tablebase recommendation since the\nlast pawn move or capture.\n\n`maybe-win` and `maybe-loss` means the result with regard to the\n50-move rule is unknown, because DTZ is unknown and the DTC tablebase\ndoes not guarantee to reach a zeroing move as soon as possible.\n',
      default: undefined,
    },
  ),
  dtz: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "[DTZ50'' with rounding](https://syzygy-tables.info/metrics#dtz) in plies\n(for Standard chess positions with not more than 7 pieces and variant\npositions not more than 6 pieces)\n",
      }),
      t.Null(),
    ]),
  ),
  precise_dtz: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "DTZ50'' in plies, only if guaranteed to not be rounded, or absent if unknown\n",
      }),
      t.Null(),
    ]),
  ),
  dtc: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Depth to Conversion: Moves to next capture, promotion,\nor checkmate. Available for:\n* Standard chess positions with 8 pieces, more than one pawn of material\n  value for each side, and at least one pair of opposing pawns,\n  short *op1*, if query parameter `dtc` is `auxiliary` or `always`.\n* Some standard chess positions with up to 7 pieces, if query parameter\n  `dtc` is `always`. Work in progress.\n',
      }),
      t.Null(),
    ]),
  ),
  dtm: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Depth To Mate: Plies to mate (available only for Standard positions\nwith not more than 6 pieces)\n',
      }),
      t.Null(),
    ]),
  ),
  dtw: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Depth To Win: Plies to win (available only for Antichess positions\nwith not more than 4 pieces)\n',
      }),
      t.Null(),
    ]),
  ),
  checkmate: t.Optional(t.Boolean()),
  stalemate: t.Optional(t.Boolean()),
  variant_win: t.Optional(t.Boolean({ description: 'Only in chess variants' })),
  variant_loss: t.Optional(t.Boolean({ description: 'Only in chess variants' })),
  insufficient_material: t.Optional(t.Boolean()),
  moves: t.Array(TablebaseMoveSchema, { description: 'Information about legal moves, best first' }),
})
