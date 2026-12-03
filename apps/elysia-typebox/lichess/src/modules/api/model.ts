import { t, type UnwrapSchema } from 'elysia'
import {
  BroadcastByUserSchema,
  BroadcastWithLastRoundSchema,
  BulkPairingSchema,
  ChallengeColorSchema,
  ChallengeJsonSchema,
  ExternalEngineSchema,
  ExternalEngineWorkSchema,
  FIDEPlayerSchema,
  FlairSchema,
  FromPositionFENSchema,
  GameColorSchema,
  GameJsonSchema,
  GamePgnSchema,
  GameSourceSchema,
  GameStatusSchema,
  LightUserSchema,
  LightUserOnlineSchema,
  PatronSchema,
  PatronColorSchema,
  PerfTypeSchema,
  SimulSchema,
  SpeedSchema,
  TeamSchema,
  TeamRequestWithUserSchema,
  TitleSchema,
  TvGameSchema,
  UserSchema,
  UserActivitySchema,
  UserNoteSchema,
  UserPreferencesSchema,
  VariantSchema,
  VariantKeySchema,
} from '../../components/schemas'

export const ApiModel = {
  apiUsersStatusQuery: t.Object({
    ids: t.String(),
    withSignal: t.Optional(t.Boolean()),
    withGameIds: t.Optional(t.Boolean()),
    withGameMetas: t.Optional(t.Boolean()),
  }),
  apiUsersStatusResponse200: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      flair: t.Optional(FlairSchema),
      title: t.Optional(TitleSchema),
      online: t.Optional(t.Boolean()),
      playing: t.Optional(t.Boolean()),
      streaming: t.Optional(t.Boolean()),
      patron: t.Optional(PatronSchema),
      patronColor: t.Optional(PatronColorSchema),
    }),
  ),
  playerTopNbPerfTypeParams: t.Object({
    nb: t.Integer({ minimum: 1, maximum: 100, example: 100 }),
    perfType: t.UnionEnum(
      [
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
      ],
      { example: 'bullet', default: undefined },
    ),
  }),
  apiUserParams: t.Object({ username: t.String() }),
  apiUserQuery: t.Object({
    trophies: t.Optional(t.Boolean({ default: false })),
    profile: t.Optional(t.Boolean({ default: true })),
    rank: t.Optional(t.Boolean({ default: false })),
    fideId: t.Optional(t.Boolean({ default: false })),
  }),
  apiUserRatingHistoryParams: t.Object({ username: t.String() }),
  apiUserPerfParams: t.Object({
    username: t.String(),
    perf: t.UnionEnum(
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
    ),
  }),
  apiUserActivityParams: t.Object({ username: t.String() }),
  apiUserActivityResponse200: t.Array(UserActivitySchema),
  apiPuzzleIdParams: t.Object({ id: t.String() }),
  apiPuzzleNextQuery: t.Object({
    angle: t.Optional(t.String()),
    difficulty: t.Optional(
      t.UnionEnum(['easiest', 'easier', 'normal', 'harder', 'hardest'], { default: undefined }),
    ),
    color: t.Optional(t.UnionEnum(['white', 'black'], { default: undefined })),
  }),
  apiPuzzleBatchSelectParams: t.Object({ angle: t.String({ example: 'mix' }) }),
  apiPuzzleBatchSelectQuery: t.Object({
    difficulty: t.Optional(
      t.UnionEnum(['easiest', 'easier', 'normal', 'harder', 'hardest'], { default: undefined }),
    ),
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 50, example: 10, default: 15 })),
    color: t.Optional(t.UnionEnum(['white', 'black'], { default: undefined })),
  }),
  apiPuzzleBatchSolveParams: t.Object({ angle: t.String({ example: 'mix' }) }),
  apiPuzzleBatchSolveQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 0, maximum: 50, example: 1, default: 0 })),
  }),
  apiPuzzleActivityQuery: t.Object({
    max: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    before: t.Optional(t.Integer({ minimum: 1356998400070, maximum: 9007199254740991 })),
    since: t.Optional(t.Integer({ minimum: 1356998400070, maximum: 9007199254740991 })),
  }),
  apiPuzzleReplayParams: t.Object({
    days: t.Integer({ maximum: 9007199254740991 }),
    theme: t.String(),
  }),
  apiPuzzleReplayResponse404: t.Object({ error: t.Optional(t.String()) }),
  apiPuzzleDashboardParams: t.Object({
    days: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  apiStormDashboardParams: t.Object({ username: t.String() }),
  apiStormDashboardQuery: t.Object({
    days: t.Optional(t.Integer({ minimum: 0, maximum: 365, default: 30 })),
  }),
  racerGetParams: t.Object({ id: t.String() }),
  apiUsersQuery: t.Object({
    profile: t.Optional(t.Boolean({ default: true })),
    rank: t.Optional(t.Boolean({ default: false })),
  }),
  apiUsersResponse200: t.Array(UserSchema),
  accountEmailResponse200: t.Object({ email: t.Optional(t.String()) }),
  accountResponse200: t.Object({
    prefs: t.Optional(UserPreferencesSchema),
    language: t.Optional(t.String()),
  }),
  accountKidResponse200: t.Object({ kid: t.Optional(t.Boolean()) }),
  accountKidPostQuery: t.Object({ v: t.Boolean() }),
  gameChatGetParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  apiUserCurrentGameParams: t.Object({ username: t.String() }),
  apiUserCurrentGameQuery: t.Object({
    moves: t.Optional(t.Boolean({ default: true })),
    pgnInJson: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: true })),
    clocks: t.Optional(t.Boolean({ default: true })),
    evals: t.Optional(t.Boolean({ default: true })),
    accuracy: t.Optional(t.Boolean({ default: false })),
    opening: t.Optional(t.Boolean({ default: true })),
    division: t.Optional(t.Boolean({ default: false })),
    literate: t.Optional(t.Boolean({ default: false })),
  }),
  apiUserCurrentGameHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/x-chess-pgn', 'application/json'], {
        default: 'application/x-chess-pgn',
      }),
    ),
  }),
  apiUserCurrentGameResponse200: t.Union([GamePgnSchema, GameJsonSchema]),
  apiGamesUserParams: t.Object({ username: t.String() }),
  apiGamesUserQuery: t.Object({
    since: t.Optional(t.Integer({ minimum: 1356998400070, maximum: 9007199254740991 })),
    until: t.Optional(t.Integer({ minimum: 1356998400070, maximum: 9007199254740991 })),
    max: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    vs: t.Optional(t.String()),
    rated: t.Optional(t.Boolean()),
    perfType: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    color: t.Optional(t.UnionEnum(['white', 'black'], { default: undefined })),
    analysed: t.Optional(t.Boolean()),
    moves: t.Optional(t.Boolean({ default: true })),
    pgnInJson: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: true })),
    clocks: t.Optional(t.Boolean({ default: false })),
    evals: t.Optional(t.Boolean({ default: false })),
    accuracy: t.Optional(t.Boolean({ default: false })),
    opening: t.Optional(t.Boolean({ default: false })),
    division: t.Optional(t.Boolean({ default: false })),
    ongoing: t.Optional(t.Boolean({ default: false })),
    finished: t.Optional(t.Boolean({ default: true })),
    literate: t.Optional(t.Boolean({ default: false })),
    lastFen: t.Optional(t.Boolean({ default: false })),
    withBookmarked: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.UnionEnum(['dateAsc', 'dateDesc'], { default: 'dateDesc' })),
  }),
  apiGamesUserHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/x-chess-pgn', 'application/x-ndjson'], {
        default: 'application/x-chess-pgn',
      }),
    ),
  }),
  gamesExportIdsQuery: t.Object({
    moves: t.Optional(t.Boolean({ default: true })),
    pgnInJson: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: true })),
    clocks: t.Optional(t.Boolean({ default: false })),
    evals: t.Optional(t.Boolean({ default: false })),
    accuracy: t.Optional(t.Boolean({ default: false })),
    opening: t.Optional(t.Boolean({ default: false })),
    division: t.Optional(t.Boolean({ default: false })),
    literate: t.Optional(t.Boolean({ default: false })),
  }),
  gamesExportIdsHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/x-chess-pgn', 'application/x-ndjson'], {
        default: 'application/x-chess-pgn',
      }),
    ),
  }),
  gamesExportIdsResponse200: t.Union([GamePgnSchema, GameJsonSchema]),
  gamesByUsersQuery: t.Object({ withCurrentGames: t.Optional(t.Boolean({ default: false })) }),
  gamesByIdsParams: t.Object({
    streamId: t.String({
      example: 'myAppName-someRandomId',
      description: 'Arbitrary stream ID that you can later use to add game IDs to the stream.',
    }),
  }),
  gamesByIdsAddParams: t.Object({
    streamId: t.String({
      example: 'myAppName-someRandomId',
      description:
        'The stream ID you used to [create the stream](#tag/games/POST/api/stream/games/{streamId}).',
    }),
  }),
  apiAccountPlayingQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 9 })),
  }),
  apiAccountPlayingResponse200: t.Object({
    nbMyTurn: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of games where it is my turn to play',
    }),
    nowPlaying: t.Array(
      t.Object({
        fullId: t.String(),
        gameId: t.String(),
        fen: t.String(),
        color: GameColorSchema,
        lastMove: t.String(),
        source: GameSourceSchema,
        status: t.Optional(GameStatusSchema),
        variant: VariantSchema,
        speed: SpeedSchema,
        perf: PerfTypeSchema,
        rated: t.Boolean(),
        rating: t.Integer({ maximum: 9007199254740991 }),
        hasMoved: t.Boolean(),
        opponent: t.Union([
          t.Object(
            {
              id: t.String(),
              username: t.String(),
              rating: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              ratingDiff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            },
            { additionalProperties: false, title: 'Player' },
          ),
          t.Object(
            { id: t.Null(), username: t.String() },
            { additionalProperties: false, title: 'Anonymous opponent' },
          ),
          t.Object(
            {
              id: t.Null(),
              username: t.String(),
              ai: t.Integer({ maximum: 9007199254740991, description: 'AI level, from 1 to 8.' }),
            },
            { additionalProperties: false, title: 'AI opponent' },
          ),
        ]),
        isMyTurn: t.Boolean(),
        secondsLeft: t.Integer({ maximum: 9007199254740991 }),
        tournamentId: t.Optional(t.String()),
        swissId: t.Optional(t.String()),
        winner: t.Optional(GameColorSchema),
        ratingDiff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      { description: "Games I'm currently playing" },
    ),
  }),
  streamGameParams: t.Object({ id: t.String({ example: 'LuGQwhBb' }) }),
  streamGameResponse429: t.Object({ error: t.Optional(t.String()) }),
  gameImportBody: t.Object({
    pgn: t.Optional(
      t.String({
        description: 'The PGN. It can contain only one game. Most standard tags are supported.',
      }),
    ),
  }),
  gameImportResponse200: t.Object({
    id: t.Optional(t.String({ description: 'The game ID' })),
    url: t.Optional(t.String({ format: 'uri', description: 'The game URL' })),
  }),
  apiExportBookmarksQuery: t.Object({
    since: t.Optional(t.Integer({ minimum: 1356998400070, maximum: 9007199254740991 })),
    until: t.Optional(t.Integer({ minimum: 1356998400070, maximum: 9007199254740991 })),
    max: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    moves: t.Optional(t.Boolean({ default: true })),
    pgnInJson: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: true })),
    clocks: t.Optional(t.Boolean({ default: false })),
    evals: t.Optional(t.Boolean({ default: false })),
    accuracy: t.Optional(t.Boolean({ default: false })),
    opening: t.Optional(t.Boolean({ default: false })),
    division: t.Optional(t.Boolean({ default: false })),
    literate: t.Optional(t.Boolean({ default: false })),
    lastFen: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.UnionEnum(['dateAsc', 'dateDesc'], { default: 'dateDesc' })),
  }),
  apiExportBookmarksHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/x-chess-pgn', 'application/x-ndjson'], {
        default: 'application/x-chess-pgn',
      }),
    ),
  }),
  apiExportBookmarksResponse200: t.Union([GamePgnSchema, GameJsonSchema]),
  apiVersionResponse200: t.Object({
    server: t.Object({
      date: t.Date({ description: 'When the deployed server was built' }),
      commit: t.String({ description: 'Git commit hash of the deployed lila version' }),
    }),
  }),
  tvChannelsResponse200: t.Object({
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
  tvChannelFeedParams: t.Object({ channel: t.String() }),
  tvChannelGamesParams: t.Object({ channel: t.String() }),
  tvChannelGamesQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 30, default: 10 })),
    moves: t.Optional(t.Boolean({ default: true })),
    pgnInJson: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: true })),
    clocks: t.Optional(t.Boolean({ default: false })),
    opening: t.Optional(t.Boolean({ default: false })),
  }),
  tvChannelGamesHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/x-chess-pgn', 'application/x-ndjson'], {
        default: 'application/x-chess-pgn',
      }),
    ),
  }),
  apiTournamentPostBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 30,
        description: 'The tournament name. Leave empty to get a random Grandmaster name',
      }),
    ),
    clockTime: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('0'),
            t.Literal('0.25'),
            t.Literal('0.5'),
            t.Literal('0.75'),
            t.Literal('1'),
            t.Literal('1.5'),
            t.Literal('2'),
            t.Literal('3'),
            t.Literal('4'),
            t.Literal('5'),
            t.Literal('6'),
            t.Literal('7'),
            t.Literal('8'),
            t.Literal('10'),
            t.Literal('15'),
            t.Literal('20'),
            t.Literal('25'),
            t.Literal('30'),
            t.Literal('40'),
            t.Literal('50'),
            t.Literal('60'),
          ]),
          t.UnionEnum(
            [0, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50, 60],
            { example: 2, description: 'Clock initial time in minutes', default: undefined },
          ),
        ]),
      )
      .Decode(
        (
          v,
        ):
          | 0
          | 0.25
          | 0.5
          | 0.75
          | 1
          | 1.5
          | 2
          | 3
          | 4
          | 5
          | 6
          | 7
          | 8
          | 10
          | 15
          | 20
          | 25
          | 30
          | 40
          | 50
          | 60 => (typeof v === 'string' ? JSON.parse(v) : v),
      )
      .Encode((v) => v),
    clockIncrement: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('0'),
            t.Literal('1'),
            t.Literal('2'),
            t.Literal('3'),
            t.Literal('4'),
            t.Literal('5'),
            t.Literal('6'),
            t.Literal('7'),
            t.Literal('10'),
            t.Literal('15'),
            t.Literal('20'),
            t.Literal('25'),
            t.Literal('30'),
            t.Literal('40'),
            t.Literal('50'),
            t.Literal('60'),
          ]),
          t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 10, 15, 20, 25, 30, 40, 50, 60], {
            example: 1,
            description: 'Clock increment in seconds',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 10 | 15 | 20 | 25 | 30 | 40 | 50 | 60 =>
        typeof v === 'string' ? JSON.parse(v) : v,
      )
      .Encode((v) => v),
    minutes: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('20'),
            t.Literal('25'),
            t.Literal('30'),
            t.Literal('35'),
            t.Literal('40'),
            t.Literal('45'),
            t.Literal('50'),
            t.Literal('55'),
            t.Literal('60'),
            t.Literal('70'),
            t.Literal('80'),
            t.Literal('90'),
            t.Literal('100'),
            t.Literal('110'),
            t.Literal('120'),
            t.Literal('150'),
            t.Literal('180'),
            t.Literal('210'),
            t.Literal('240'),
            t.Literal('270'),
            t.Literal('300'),
            t.Literal('330'),
            t.Literal('360'),
            t.Literal('420'),
            t.Literal('480'),
            t.Literal('540'),
            t.Literal('600'),
            t.Literal('720'),
          ]),
          t.UnionEnum(
            [
              20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90, 100, 110, 120, 150, 180, 210, 240,
              270, 300, 330, 360, 420, 480, 540, 600, 720,
            ],
            {
              example: 60,
              description: 'How long the tournament lasts, in minutes',
              default: undefined,
            },
          ),
        ]),
      )
      .Decode(
        (
          v,
        ):
          | 20
          | 25
          | 30
          | 35
          | 40
          | 45
          | 50
          | 55
          | 60
          | 70
          | 80
          | 90
          | 100
          | 110
          | 120
          | 150
          | 180
          | 210
          | 240
          | 270
          | 300
          | 330
          | 360
          | 420
          | 480
          | 540
          | 600
          | 720 => (typeof v === 'string' ? JSON.parse(v) : v),
      )
      .Encode((v) => v),
    waitMinutes: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('5'),
              t.Literal('10'),
              t.Literal('15'),
              t.Literal('20'),
              t.Literal('30'),
              t.Literal('45'),
              t.Literal('60'),
            ]),
            t.UnionEnum([1, 2, 3, 5, 10, 15, 20, 30, 45, 60], {
              description: 'How long to wait before starting the tournament, from now, in minutes',
              default: 5,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 5 | 10 | 15 | 20 | 30 | 45 | 60 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    startDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
      }),
    ),
    variant: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    rated: t.Optional(
      t.BooleanString({ description: 'Games are rated and impact players ratings', default: true }),
    ),
    position: t.Optional(
      t.String({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
        default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      }),
    ),
    berserkable: t.Optional(
      t.BooleanString({
        description:
          'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
        default: true,
      }),
    ),
    streakable: t.Optional(
      t.BooleanString({
        description: 'After 2 wins, consecutive wins grant 4 points instead of 2.',
        default: true,
      }),
    ),
    hasChat: t.Optional(
      t.BooleanString({ description: 'Whether the players can discuss in a chat', default: true }),
    ),
    description: t.Optional(
      t.String({ description: 'Anything you want to tell players about the tournament' }),
    ),
    password: t.Optional(
      t.String({
        description:
          'Make the tournament private, and restrict access with a password.\nYou can also [generate user-specific entry codes](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\nbased on this password.\n',
      }),
    ),
    teamBattleByTeam: t.Optional(
      t.String({
        description:
          'Set the ID of a team you lead to create a team battle.\nThe other teams can be added using the [team battle edit endpoint](#tag/arena-tournaments/POST/api/tournament/team-battle/{id}).\n',
      }),
    ),
    'conditions.teamMember.teamId': t.Optional(
      t.String({
        description:
          'Restrict entry to members of a team.\nThe teamId is the last part of a team URL, e.g. `https://lichess.org/team/coders` has teamId = `coders`.\nLeave empty to let everyone join the tournament.\nDo not use this to create team battles, use `teamBattleByTeam` instead.\n',
      }),
    ),
    'conditions.minRating.rating': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1000'),
              t.Literal('1100'),
              t.Literal('1200'),
              t.Literal('1300'),
              t.Literal('1400'),
              t.Literal('1500'),
              t.Literal('1600'),
              t.Literal('1700'),
              t.Literal('1800'),
              t.Literal('1900'),
              t.Literal('2000'),
              t.Literal('2100'),
              t.Literal('2200'),
              t.Literal('2300'),
              t.Literal('2400'),
              t.Literal('2500'),
              t.Literal('2600'),
            ]),
            t.UnionEnum(
              [
                1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300,
                2400, 2500, 2600,
              ],
              {
                description:
                  'Minimum rating to join. Leave empty to let everyone join the tournament.',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 1000
            | 1100
            | 1200
            | 1300
            | 1400
            | 1500
            | 1600
            | 1700
            | 1800
            | 1900
            | 2000
            | 2100
            | 2200
            | 2300
            | 2400
            | 2500
            | 2600 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    'conditions.maxRating.rating': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('2200'),
              t.Literal('2100'),
              t.Literal('2000'),
              t.Literal('1900'),
              t.Literal('1800'),
              t.Literal('1700'),
              t.Literal('1600'),
              t.Literal('1500'),
              t.Literal('1400'),
              t.Literal('1300'),
              t.Literal('1200'),
              t.Literal('1100'),
              t.Literal('1000'),
              t.Literal('900'),
              t.Literal('800'),
            ]),
            t.UnionEnum(
              [
                2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                800,
              ],
              {
                description:
                  'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 2200
            | 2100
            | 2000
            | 1900
            | 1800
            | 1700
            | 1600
            | 1500
            | 1400
            | 1300
            | 1200
            | 1100
            | 1000
            | 900
            | 800 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    'conditions.nbRatedGame.nb': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('5'),
              t.Literal('10'),
              t.Literal('15'),
              t.Literal('20'),
              t.Literal('30'),
              t.Literal('40'),
              t.Literal('50'),
              t.Literal('75'),
              t.Literal('100'),
              t.Literal('150'),
              t.Literal('200'),
            ]),
            t.UnionEnum([0, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200], {
              description: 'Minimum number of rated games required to join.',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 5 | 10 | 15 | 20 | 30 | 40 | 50 | 75 | 100 | 150 | 200 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    'conditions.allowList': t.Optional(
      t.String({
        description:
          'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
      }),
    ),
    'conditions.bots': t.Optional(
      t.BooleanString({
        description: 'Whether bots are allowed to join the tournament.',
        default: false,
      }),
    ),
    'conditions.accountAge': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('3'),
              t.Literal('7'),
              t.Literal('14'),
              t.Literal('30'),
              t.Literal('60'),
              t.Literal('90'),
              t.Literal('180'),
              t.Literal('365'),
              t.Literal('730'),
              t.Literal('1095'),
            ]),
            t.UnionEnum([1, 3, 7, 14, 30, 60, 90, 180, 365, 730, 1095], {
              description: 'Minium account age in days required to join.',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 3 | 7 | 14 | 30 | 60 | 90 | 180 | 365 | 730 | 1095 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  tournamentParams: t.Object({ id: t.String() }),
  tournamentQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 200, example: 1, default: 1 })),
  }),
  apiTournamentUpdateParams: t.Object({ id: t.String() }),
  apiTournamentUpdateBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 30,
        description: 'The tournament name. Leave empty to get a random Grandmaster name',
      }),
    ),
    clockTime: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('0'),
            t.Literal('0.25'),
            t.Literal('0.5'),
            t.Literal('0.75'),
            t.Literal('1'),
            t.Literal('1.5'),
            t.Literal('2'),
            t.Literal('3'),
            t.Literal('4'),
            t.Literal('5'),
            t.Literal('6'),
            t.Literal('7'),
            t.Literal('8'),
            t.Literal('10'),
            t.Literal('15'),
            t.Literal('20'),
            t.Literal('25'),
            t.Literal('30'),
            t.Literal('40'),
            t.Literal('50'),
            t.Literal('60'),
          ]),
          t.UnionEnum(
            [0, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50, 60],
            { example: 2, description: 'Clock initial time in minutes', default: undefined },
          ),
        ]),
      )
      .Decode(
        (
          v,
        ):
          | 0
          | 0.25
          | 0.5
          | 0.75
          | 1
          | 1.5
          | 2
          | 3
          | 4
          | 5
          | 6
          | 7
          | 8
          | 10
          | 15
          | 20
          | 25
          | 30
          | 40
          | 50
          | 60 => (typeof v === 'string' ? JSON.parse(v) : v),
      )
      .Encode((v) => v),
    clockIncrement: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('0'),
            t.Literal('1'),
            t.Literal('2'),
            t.Literal('3'),
            t.Literal('4'),
            t.Literal('5'),
            t.Literal('6'),
            t.Literal('7'),
            t.Literal('10'),
            t.Literal('15'),
            t.Literal('20'),
            t.Literal('25'),
            t.Literal('30'),
            t.Literal('40'),
            t.Literal('50'),
            t.Literal('60'),
          ]),
          t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 10, 15, 20, 25, 30, 40, 50, 60], {
            example: 1,
            description: 'Clock increment in seconds',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 10 | 15 | 20 | 25 | 30 | 40 | 50 | 60 =>
        typeof v === 'string' ? JSON.parse(v) : v,
      )
      .Encode((v) => v),
    minutes: t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('20'),
            t.Literal('25'),
            t.Literal('30'),
            t.Literal('35'),
            t.Literal('40'),
            t.Literal('45'),
            t.Literal('50'),
            t.Literal('55'),
            t.Literal('60'),
            t.Literal('70'),
            t.Literal('80'),
            t.Literal('90'),
            t.Literal('100'),
            t.Literal('110'),
            t.Literal('120'),
            t.Literal('150'),
            t.Literal('180'),
            t.Literal('210'),
            t.Literal('240'),
            t.Literal('270'),
            t.Literal('300'),
            t.Literal('330'),
            t.Literal('360'),
            t.Literal('420'),
            t.Literal('480'),
            t.Literal('540'),
            t.Literal('600'),
            t.Literal('720'),
          ]),
          t.UnionEnum(
            [
              20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90, 100, 110, 120, 150, 180, 210, 240,
              270, 300, 330, 360, 420, 480, 540, 600, 720,
            ],
            {
              example: 60,
              description: 'How long the tournament lasts, in minutes',
              default: undefined,
            },
          ),
        ]),
      )
      .Decode(
        (
          v,
        ):
          | 20
          | 25
          | 30
          | 35
          | 40
          | 45
          | 50
          | 55
          | 60
          | 70
          | 80
          | 90
          | 100
          | 110
          | 120
          | 150
          | 180
          | 210
          | 240
          | 270
          | 300
          | 330
          | 360
          | 420
          | 480
          | 540
          | 600
          | 720 => (typeof v === 'string' ? JSON.parse(v) : v),
      )
      .Encode((v) => v),
    waitMinutes: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('5'),
              t.Literal('10'),
              t.Literal('15'),
              t.Literal('20'),
              t.Literal('30'),
              t.Literal('45'),
              t.Literal('60'),
            ]),
            t.UnionEnum([1, 2, 3, 5, 10, 15, 20, 30, 45, 60], {
              description: 'How long to wait before starting the tournament, from now, in minutes',
              default: 5,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 5 | 10 | 15 | 20 | 30 | 45 | 60 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    startDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Timestamp (in milliseconds) to start the tournament at a given date and time. Overrides the `waitMinutes` setting',
      }),
    ),
    variant: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    rated: t.Optional(
      t.BooleanString({ description: 'Games are rated and impact players ratings', default: true }),
    ),
    position: t.Optional(
      t.String({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
        default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      }),
    ),
    berserkable: t.Optional(
      t.BooleanString({
        description:
          'Whether the players can use berserk. Only allowed if clockIncrement <= clockTime * 2',
        default: true,
      }),
    ),
    streakable: t.Optional(
      t.BooleanString({
        description: 'After 2 wins, consecutive wins grant 4 points instead of 2.',
        default: true,
      }),
    ),
    hasChat: t.Optional(
      t.BooleanString({ description: 'Whether the players can discuss in a chat', default: true }),
    ),
    description: t.Optional(
      t.String({ description: 'Anything you want to tell players about the tournament' }),
    ),
    password: t.Optional(
      t.String({ description: 'Make the tournament private, and restrict access with a password' }),
    ),
    'conditions.minRating.rating': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1000'),
              t.Literal('1100'),
              t.Literal('1200'),
              t.Literal('1300'),
              t.Literal('1400'),
              t.Literal('1500'),
              t.Literal('1600'),
              t.Literal('1700'),
              t.Literal('1800'),
              t.Literal('1900'),
              t.Literal('2000'),
              t.Literal('2100'),
              t.Literal('2200'),
              t.Literal('2300'),
              t.Literal('2400'),
              t.Literal('2500'),
              t.Literal('2600'),
            ]),
            t.UnionEnum(
              [
                1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300,
                2400, 2500, 2600,
              ],
              {
                description:
                  'Minimum rating to join. Leave empty to let everyone join the tournament.',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 1000
            | 1100
            | 1200
            | 1300
            | 1400
            | 1500
            | 1600
            | 1700
            | 1800
            | 1900
            | 2000
            | 2100
            | 2200
            | 2300
            | 2400
            | 2500
            | 2600 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    'conditions.maxRating.rating': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('2200'),
              t.Literal('2100'),
              t.Literal('2000'),
              t.Literal('1900'),
              t.Literal('1800'),
              t.Literal('1700'),
              t.Literal('1600'),
              t.Literal('1500'),
              t.Literal('1400'),
              t.Literal('1300'),
              t.Literal('1200'),
              t.Literal('1100'),
              t.Literal('1000'),
              t.Literal('900'),
              t.Literal('800'),
            ]),
            t.UnionEnum(
              [
                2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                800,
              ],
              {
                description:
                  'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 2200
            | 2100
            | 2000
            | 1900
            | 1800
            | 1700
            | 1600
            | 1500
            | 1400
            | 1300
            | 1200
            | 1100
            | 1000
            | 900
            | 800 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    'conditions.nbRatedGame.nb': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('5'),
              t.Literal('10'),
              t.Literal('15'),
              t.Literal('20'),
              t.Literal('30'),
              t.Literal('40'),
              t.Literal('50'),
              t.Literal('75'),
              t.Literal('100'),
              t.Literal('150'),
              t.Literal('200'),
            ]),
            t.UnionEnum([0, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200], {
              description: 'Minimum number of rated games required to join.',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 5 | 10 | 15 | 20 | 30 | 40 | 50 | 75 | 100 | 150 | 200 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    'conditions.allowList': t.Optional(
      t.String({
        description:
          'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
      }),
    ),
    'conditions.bots': t.Optional(
      t.BooleanString({
        description: 'Whether bots are allowed to join the tournament.',
        default: false,
      }),
    ),
    'conditions.accountAge': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('3'),
              t.Literal('7'),
              t.Literal('14'),
              t.Literal('30'),
              t.Literal('60'),
              t.Literal('90'),
              t.Literal('180'),
              t.Literal('365'),
              t.Literal('730'),
              t.Literal('1095'),
            ]),
            t.UnionEnum([1, 3, 7, 14, 30, 60, 90, 180, 365, 730, 1095], {
              description: 'Minium account age in days required to join.',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 3 | 7 | 14 | 30 | 60 | 90 | 180 | 365 | 730 | 1095 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
  }),
  apiTournamentJoinParams: t.Object({ id: t.String({ example: 'hL7vMrFQ' }) }),
  apiTournamentJoinBody: t.Object({
    password: t.Optional(
      t.String({
        description:
          'The tournament password, if one is required.\nCan also be a [user-specific entry code](https://github.com/lichess-org/api-demo/tree/master/example/tournament-entry-code)\ngenerated and shared by the organizer.\n',
      }),
    ),
    team: t.Optional(
      t.String({
        description: 'The team to join the tournament with, for team battle tournaments',
      }),
    ),
    pairMeAsap: t.Optional(
      t.BooleanString({
        description:
          'If the tournament is started, attempt to pair the user,\neven if they are not connected to the tournament page.\nThis expires after one minute, to avoid pairing a user who is long gone.\nYou may call "join" again to extend the waiting.\n',
        default: false,
      }),
    ),
  }),
  apiTournamentWithdrawParams: t.Object({ id: t.String({ example: 'hL7vMrFQ' }) }),
  apiTournamentTerminateParams: t.Object({ id: t.String({ example: 'hL7vMrFQ' }) }),
  apiTournamentTeamBattlePostParams: t.Object({ id: t.String({ minLength: 8, maxLength: 8 }) }),
  apiTournamentTeamBattlePostBody: t.Object({
    teams: t.String({
      description:
        'All team IDs of the team battle, separated by commas.\nMake sure to always send the full list.\nTeams that are not in the list will be removed from the team battle.\nExample: `coders,zhigalko_sergei-fan-club,hhSwTKZv`\n',
    }),
    nbLeaders: t.Integer({
      maximum: 9007199254740991,
      description: 'Number team leaders per team.',
    }),
  }),
  gamesByTournamentParams: t.Object({ id: t.String() }),
  gamesByTournamentQuery: t.Object({
    player: t.Optional(t.String()),
    moves: t.Optional(t.Boolean({ default: true })),
    pgnInJson: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: true })),
    clocks: t.Optional(t.Boolean({ default: false })),
    evals: t.Optional(t.Boolean({ default: false })),
    accuracy: t.Optional(t.Boolean({ default: false })),
    opening: t.Optional(t.Boolean({ default: false })),
    division: t.Optional(t.Boolean({ default: false })),
  }),
  gamesByTournamentHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/x-chess-pgn', 'application/x-ndjson'], {
        default: 'application/x-chess-pgn',
      }),
    ),
  }),
  resultsByTournamentParams: t.Object({ id: t.String() }),
  resultsByTournamentQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    sheet: t.Optional(t.Boolean({ default: false })),
  }),
  teamsByTournamentParams: t.Object({ id: t.String() }),
  teamsByTournamentResponse200: t.Object({
    id: t.String(),
    teams: t.Array(
      t.Object({
        rank: t.Integer({ maximum: 9007199254740991 }),
        id: t.String(),
        score: t.Integer({ maximum: 9007199254740991 }),
        players: t.Array(
          t.Object({
            user: LightUserSchema,
            score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      }),
    ),
  }),
  apiUserNameTournamentCreatedParams: t.Object({ username: t.String() }),
  apiUserNameTournamentCreatedQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    status: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('10'), t.Literal('20'), t.Literal('30')]),
            t.UnionEnum([10, 20, 30], { default: undefined }),
          ]),
        )
        .Decode((v): 10 | 20 | 30 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  apiUserNameTournamentPlayedParams: t.Object({ username: t.String() }),
  apiUserNameTournamentPlayedQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    performance: t.Optional(t.Boolean()),
  }),
  apiSwissNewParams: t.Object({ teamId: t.String() }),
  apiSwissNewBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 30,
        description: 'The tournament name. Leave empty to get a random Grandmaster name',
      }),
    ),
    'clock.limit': t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('0'),
            t.Literal('15'),
            t.Literal('30'),
            t.Literal('45'),
            t.Literal('60'),
            t.Literal('90'),
            t.Literal('120'),
            t.Literal('180'),
            t.Literal('240'),
            t.Literal('300'),
            t.Literal('360'),
            t.Literal('420'),
            t.Literal('480'),
            t.Literal('600'),
            t.Literal('900'),
            t.Literal('1200'),
            t.Literal('1500'),
            t.Literal('1800'),
            t.Literal('2400'),
            t.Literal('3000'),
            t.Literal('3600'),
            t.Literal('4200'),
            t.Literal('4800'),
            t.Literal('5400'),
            t.Literal('6000'),
            t.Literal('6600'),
            t.Literal('7200'),
            t.Literal('7800'),
            t.Literal('8400'),
            t.Literal('9000'),
            t.Literal('9600'),
            t.Literal('10200'),
            t.Literal('10800'),
          ]),
          t.UnionEnum(
            [
              0, 15, 30, 45, 60, 90, 120, 180, 240, 300, 360, 420, 480, 600, 900, 1200, 1500, 1800,
              2400, 3000, 3600, 4200, 4800, 5400, 6000, 6600, 7200, 7800, 8400, 9000, 9600, 10200,
              10800,
            ],
            { example: 300, description: 'Clock initial time in seconds', default: undefined },
          ),
        ]),
      )
      .Decode(
        (
          v,
        ):
          | 0
          | 15
          | 30
          | 45
          | 60
          | 90
          | 120
          | 180
          | 240
          | 300
          | 360
          | 420
          | 480
          | 600
          | 900
          | 1200
          | 1500
          | 1800
          | 2400
          | 3000
          | 3600
          | 4200
          | 4800
          | 5400
          | 6000
          | 6600
          | 7200
          | 7800
          | 8400
          | 9000
          | 9600
          | 10200
          | 10800 => (typeof v === 'string' ? JSON.parse(v) : v),
      )
      .Encode((v) => v),
    'clock.increment': t.Integer({
      minimum: 0,
      maximum: 120,
      example: 1,
      description: 'Clock increment in seconds',
    }),
    nbRounds: t.Integer({
      minimum: 3,
      maximum: 100,
      description: 'Maximum number of rounds to play',
    }),
    startsAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
      }),
    ),
    roundInterval: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('-1'),
              t.Literal('5'),
              t.Literal('10'),
              t.Literal('20'),
              t.Literal('30'),
              t.Literal('45'),
              t.Literal('60'),
              t.Literal('120'),
              t.Literal('180'),
              t.Literal('300'),
              t.Literal('600'),
              t.Literal('900'),
              t.Literal('1200'),
              t.Literal('1800'),
              t.Literal('2700'),
              t.Literal('3600'),
              t.Literal('86400'),
              t.Literal('172800'),
              t.Literal('604800'),
              t.Literal('99999999'),
            ]),
            t.UnionEnum(
              [
                -1, 5, 10, 20, 30, 45, 60, 120, 180, 300, 600, 900, 1200, 1800, 2700, 3600, 86400,
                172800, 604800, 99999999,
              ],
              {
                description:
                  'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI.\nIf empty or -1, a sensible value is picked automatically.\n',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | -1
            | 5
            | 10
            | 20
            | 30
            | 45
            | 60
            | 120
            | 180
            | 300
            | 600
            | 900
            | 1200
            | 1800
            | 2700
            | 3600
            | 86400
            | 172800
            | 604800
            | 99999999 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    variant: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    position: t.Optional(
      t.String({
        description:
          'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
        default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Anything you want to tell players about the tournament' }),
    ),
    rated: t.Optional(
      t.BooleanString({ description: 'Games are rated and impact players ratings', default: true }),
    ),
    password: t.Optional(
      t.String({ description: 'Make the tournament private and restrict access with a password.' }),
    ),
    forbiddenPairings: t.Optional(
      t.String({
        description:
          'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
      }),
    ),
    manualPairings: t.Optional(
      t.String({
        description:
          'Manual pairings for the next round.\nTwo usernames per line, separated by a space. Example:\n```\nPlayerA PlayerB\nPlayerC PlayerD\n```\nTo give a bye (1 point) to a player instead of a pairing, add a line like so:\n```\nPlayerE 1\n```\nMissing players will be considered absent and get zero points.\n',
      }),
    ),
    chatFor: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('10'), t.Literal('20'), t.Literal('30')]),
            t.UnionEnum([0, 10, 20, 30], {
              description:
                'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
              default: 20,
            }),
          ]),
        )
        .Decode((v): 0 | 10 | 20 | 30 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    'conditions.minRating.rating': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1000'),
              t.Literal('1100'),
              t.Literal('1200'),
              t.Literal('1300'),
              t.Literal('1400'),
              t.Literal('1500'),
              t.Literal('1600'),
              t.Literal('1700'),
              t.Literal('1800'),
              t.Literal('1900'),
              t.Literal('2000'),
              t.Literal('2100'),
              t.Literal('2200'),
              t.Literal('2300'),
              t.Literal('2400'),
              t.Literal('2500'),
              t.Literal('2600'),
            ]),
            t.UnionEnum(
              [
                1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300,
                2400, 2500, 2600,
              ],
              {
                description:
                  'Minimum rating to join. Leave empty to let everyone join the tournament.',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 1000
            | 1100
            | 1200
            | 1300
            | 1400
            | 1500
            | 1600
            | 1700
            | 1800
            | 1900
            | 2000
            | 2100
            | 2200
            | 2300
            | 2400
            | 2500
            | 2600 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    'conditions.maxRating.rating': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('2200'),
              t.Literal('2100'),
              t.Literal('2000'),
              t.Literal('1900'),
              t.Literal('1800'),
              t.Literal('1700'),
              t.Literal('1600'),
              t.Literal('1500'),
              t.Literal('1400'),
              t.Literal('1300'),
              t.Literal('1200'),
              t.Literal('1100'),
              t.Literal('1000'),
              t.Literal('900'),
              t.Literal('800'),
            ]),
            t.UnionEnum(
              [
                2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                800,
              ],
              {
                description:
                  'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 2200
            | 2100
            | 2000
            | 1900
            | 1800
            | 1700
            | 1600
            | 1500
            | 1400
            | 1300
            | 1200
            | 1100
            | 1000
            | 900
            | 800 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    'conditions.nbRatedGame.nb': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 200,
        description: 'Minimum number of rated games required to join.',
      }),
    ),
    'conditions.playYourGames': t.Optional(
      t.BooleanString({
        description:
          "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
        default: false,
      }),
    ),
    'conditions.allowList': t.Optional(
      t.String({
        description:
          'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
      }),
    ),
  }),
  swissParams: t.Object({ id: t.String() }),
  apiSwissUpdateParams: t.Object({ id: t.String({ example: 'hL7vMrFQ' }) }),
  apiSwissUpdateBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 30,
        description: 'The tournament name. Leave empty to get a random Grandmaster name',
      }),
    ),
    'clock.limit': t
      .Transform(
        t.Union([
          t.Union([
            t.Literal('0'),
            t.Literal('15'),
            t.Literal('30'),
            t.Literal('45'),
            t.Literal('60'),
            t.Literal('90'),
            t.Literal('120'),
            t.Literal('180'),
            t.Literal('240'),
            t.Literal('300'),
            t.Literal('360'),
            t.Literal('420'),
            t.Literal('480'),
            t.Literal('600'),
            t.Literal('900'),
            t.Literal('1200'),
            t.Literal('1500'),
            t.Literal('1800'),
            t.Literal('2400'),
            t.Literal('3000'),
            t.Literal('3600'),
            t.Literal('4200'),
            t.Literal('4800'),
            t.Literal('5400'),
            t.Literal('6000'),
            t.Literal('6600'),
            t.Literal('7200'),
            t.Literal('7800'),
            t.Literal('8400'),
            t.Literal('9000'),
            t.Literal('9600'),
            t.Literal('10200'),
            t.Literal('10800'),
          ]),
          t.UnionEnum(
            [
              0, 15, 30, 45, 60, 90, 120, 180, 240, 300, 360, 420, 480, 600, 900, 1200, 1500, 1800,
              2400, 3000, 3600, 4200, 4800, 5400, 6000, 6600, 7200, 7800, 8400, 9000, 9600, 10200,
              10800,
            ],
            { example: 300, description: 'Clock initial time in seconds', default: undefined },
          ),
        ]),
      )
      .Decode(
        (
          v,
        ):
          | 0
          | 15
          | 30
          | 45
          | 60
          | 90
          | 120
          | 180
          | 240
          | 300
          | 360
          | 420
          | 480
          | 600
          | 900
          | 1200
          | 1500
          | 1800
          | 2400
          | 3000
          | 3600
          | 4200
          | 4800
          | 5400
          | 6000
          | 6600
          | 7200
          | 7800
          | 8400
          | 9000
          | 9600
          | 10200
          | 10800 => (typeof v === 'string' ? JSON.parse(v) : v),
      )
      .Encode((v) => v),
    'clock.increment': t.Integer({
      minimum: 0,
      maximum: 120,
      example: 1,
      description: 'Clock increment in seconds',
    }),
    nbRounds: t.Integer({
      minimum: 3,
      maximum: 100,
      description: 'Maximum number of rounds to play',
    }),
    startsAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Timestamp in milliseconds to start the tournament at a given date and time. By default, it starts 10 minutes after creation.',
      }),
    ),
    roundInterval: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('-1'),
              t.Literal('5'),
              t.Literal('10'),
              t.Literal('20'),
              t.Literal('30'),
              t.Literal('45'),
              t.Literal('60'),
              t.Literal('120'),
              t.Literal('180'),
              t.Literal('300'),
              t.Literal('600'),
              t.Literal('900'),
              t.Literal('1200'),
              t.Literal('1800'),
              t.Literal('2700'),
              t.Literal('3600'),
              t.Literal('86400'),
              t.Literal('172800'),
              t.Literal('604800'),
              t.Literal('99999999'),
            ]),
            t.UnionEnum(
              [
                -1, 5, 10, 20, 30, 45, 60, 120, 180, 300, 600, 900, 1200, 1800, 2700, 3600, 86400,
                172800, 604800, 99999999,
              ],
              {
                description:
                  'How long to wait between each round, in seconds.\nSet to 99999999 to manually schedule each round from the tournament UI, or [with the API](#tag/tournaments-swiss/POST/api/swiss/{id}/schedule-next-round).\nIf empty or -1, a sensible value is picked automatically.\n',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | -1
            | 5
            | 10
            | 20
            | 30
            | 45
            | 60
            | 120
            | 180
            | 300
            | 600
            | 900
            | 1200
            | 1800
            | 2700
            | 3600
            | 86400
            | 172800
            | 604800
            | 99999999 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    variant: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    position: t.Optional(
      t.String({
        description:
          'Custom initial position (in X-FEN). Variant must be standard and the game cannot be rated.',
        default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Anything you want to tell players about the tournament' }),
    ),
    rated: t.Optional(
      t.BooleanString({ description: 'Games are rated and impact players ratings', default: true }),
    ),
    password: t.Optional(
      t.String({ description: 'Make the tournament private and restrict access with a password.' }),
    ),
    forbiddenPairings: t.Optional(
      t.String({
        description:
          'Usernames of players that must not play together.\nTwo usernames per line, separated by a space.\n',
      }),
    ),
    manualPairings: t.Optional(
      t.String({
        description:
          'Manual pairings for the next round.\nTwo usernames per line, separated by a space.\nPresent players without a valid pairing will be given a bye, which is worth 1 point.\nForfeited players will get 0 points.\n',
      }),
    ),
    chatFor: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('10'), t.Literal('20'), t.Literal('30')]),
            t.UnionEnum([0, 10, 20, 30], {
              description:
                'Who can read and write in the chat.\n- 0  = No-one\n- 10 = Only team leaders\n- 20 = Only team members\n- 30 = All Lichess players\n',
              default: 20,
            }),
          ]),
        )
        .Decode((v): 0 | 10 | 20 | 30 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    'conditions.minRating.rating': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1000'),
              t.Literal('1100'),
              t.Literal('1200'),
              t.Literal('1300'),
              t.Literal('1400'),
              t.Literal('1500'),
              t.Literal('1600'),
              t.Literal('1700'),
              t.Literal('1800'),
              t.Literal('1900'),
              t.Literal('2000'),
              t.Literal('2100'),
              t.Literal('2200'),
              t.Literal('2300'),
              t.Literal('2400'),
              t.Literal('2500'),
              t.Literal('2600'),
            ]),
            t.UnionEnum(
              [
                1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300,
                2400, 2500, 2600,
              ],
              {
                description:
                  'Minimum rating to join. Leave empty to let everyone join the tournament.',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 1000
            | 1100
            | 1200
            | 1300
            | 1400
            | 1500
            | 1600
            | 1700
            | 1800
            | 1900
            | 2000
            | 2100
            | 2200
            | 2300
            | 2400
            | 2500
            | 2600 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    'conditions.maxRating.rating': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('2200'),
              t.Literal('2100'),
              t.Literal('2000'),
              t.Literal('1900'),
              t.Literal('1800'),
              t.Literal('1700'),
              t.Literal('1600'),
              t.Literal('1500'),
              t.Literal('1400'),
              t.Literal('1300'),
              t.Literal('1200'),
              t.Literal('1100'),
              t.Literal('1000'),
              t.Literal('900'),
              t.Literal('800'),
            ]),
            t.UnionEnum(
              [
                2200, 2100, 2000, 1900, 1800, 1700, 1600, 1500, 1400, 1300, 1200, 1100, 1000, 900,
                800,
              ],
              {
                description:
                  'Maximum rating to join. Based on best rating reached in the last 7 days. Leave empty to let everyone join the tournament.',
                default: undefined,
              },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 2200
            | 2100
            | 2000
            | 1900
            | 1800
            | 1700
            | 1600
            | 1500
            | 1400
            | 1300
            | 1200
            | 1100
            | 1000
            | 900
            | 800 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
    'conditions.nbRatedGame.nb': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 200,
        description: 'Minimum number of rated games required to join.',
      }),
    ),
    'conditions.playYourGames': t.Optional(
      t.BooleanString({
        description:
          "Only let players join if they have played their last swiss game.\nIf they failed to show up in a recent swiss event, they won't be able to enter yours.\nThis results in a better swiss experience for the players who actually show up.\n",
        default: false,
      }),
    ),
    'conditions.allowList': t.Optional(
      t.String({
        description:
          'Predefined list of usernames that are allowed to join, separated by commas.\nIf this list is non-empty, then usernames absent from this list will be forbidden to join.\nAdding `%titled` to the list additionally allows any titled player to join.\nExample: `thibault,german11,%titled`\n',
      }),
    ),
  }),
  apiSwissScheduleNextRoundParams: t.Object({ id: t.String({ example: 'hL7vMrFQ' }) }),
  apiSwissScheduleNextRoundBody: t.Object({
    date: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Timestamp in milliseconds to start the next round at a given date and time.',
      }),
    ),
  }),
  apiSwissJoinParams: t.Object({ id: t.String({ example: 'hL7vMrFQ' }) }),
  apiSwissJoinBody: t.Object({
    password: t.Optional(t.String({ description: 'The tournament password, if one is required' })),
  }),
  apiSwissWithdrawParams: t.Object({ id: t.String({ example: 'hL7vMrFQ' }) }),
  apiSwissTerminateParams: t.Object({ id: t.String({ example: 'W5FrxusN' }) }),
  gamesBySwissParams: t.Object({ id: t.String() }),
  gamesBySwissQuery: t.Object({
    player: t.Optional(t.String()),
    moves: t.Optional(t.Boolean({ default: true })),
    pgnInJson: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: true })),
    clocks: t.Optional(t.Boolean({ default: false })),
    evals: t.Optional(t.Boolean({ default: false })),
    accuracy: t.Optional(t.Boolean({ default: false })),
    opening: t.Optional(t.Boolean({ default: false })),
    division: t.Optional(t.Boolean({ default: false })),
  }),
  gamesBySwissHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/x-chess-pgn', 'application/x-ndjson'], {
        default: 'application/x-chess-pgn',
      }),
    ),
  }),
  resultsBySwissParams: t.Object({ id: t.String() }),
  resultsBySwissQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  apiTeamSwissParams: t.Object({ teamId: t.String() }),
  apiTeamSwissQuery: t.Object({
    max: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 100 })),
    status: t.Optional(
      t.UnionEnum(['created', 'started', 'finished'], {
        description: 'The current state of the swiss tournament',
        default: undefined,
      }),
    ),
    createdBy: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  apiStudyPostBody: t.Object({
    name: t.String({ minLength: 2, maxLength: 100, description: 'The study name.' }),
    visibility: t.UnionEnum(['public', 'unlisted', 'private'], {
      description:
        "Who can view the study.\n* `public`: Default. Anyone can view the study, it appears on public listings\n* `unlisted`: Only people with the link can view the study, it doesn't appear on public listings\n* `private`: Only the study members can view the study\n",
      default: 'unlisted',
    }),
    flair: t.Optional(
      t.String({
        description:
          'See [available flair list and images](https://github.com/lichess-org/lila/tree/master/public/flair)',
      }),
    ),
    computer: t.UnionEnum(['nobody', 'owner', 'contributor', 'member', 'everyone'], {
      default: undefined,
    }),
    explorer: t.UnionEnum(['nobody', 'owner', 'contributor', 'member', 'everyone'], {
      default: undefined,
    }),
    cloneable: t.UnionEnum(['nobody', 'owner', 'contributor', 'member', 'everyone'], {
      default: undefined,
    }),
    shareable: t.UnionEnum(['nobody', 'owner', 'contributor', 'member', 'everyone'], {
      default: undefined,
    }),
    chat: t.UnionEnum(['nobody', 'owner', 'contributor', 'member', 'everyone'], {
      default: undefined,
    }),
    sticky: t.Optional(
      t.BooleanString({
        description: 'Keep everyone on the same chapter and position.',
        default: true,
      }),
    ),
    description: t.Optional(
      t.BooleanString({
        description: 'Add pinned study comment right under the board.',
        default: false,
      }),
    ),
  }),
  apiStudyPostResponse200: t.Object({ id: t.Optional(t.String()) }),
  apiStudyImportPGNParams: t.Object({ studyId: t.String() }),
  apiStudyImportPGNBody: t.Object({
    pgn: t.String({
      description: 'PGN to import. Can contain multiple games separated by 2 or more newlines.\n',
    }),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description:
          'Name of the new chapter.\nIf not specified, or if multiple chapters are created, the names will be inferred from the PGN tags.\n',
      }),
    ),
    orientation: t.Optional(
      t.UnionEnum(['white', 'black'], {
        description:
          'Board orientation.\nIf not specified, the orientation is automatically determined.\n',
        default: undefined,
      }),
    ),
    variant: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    mode: t.Optional(
      t.UnionEnum(['practice', 'conceal', 'gamebook'], {
        description:
          'Analysis mode.\nIf not specified, Normal analysis.\n* practice - Practise with Computer\n* conceal - Hide next moves\n* gamebook - Interactive lesson\n',
        default: undefined,
      }),
    ),
  }),
  apiStudyChapterTagsParams: t.Object({
    studyId: t.String({ minLength: 8, maxLength: 8 }),
    chapterId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  apiStudyChapterTagsBody: t.Object({
    pgn: t.String({
      description:
        'PGN text containing the tags. Only the tags are used. Moves are just ignored.\n',
    }),
  }),
  apiStudyChapterMovesParams: t.Object({
    studyId: t.String({ minLength: 8, maxLength: 8 }),
    chapterId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  apiStudyChapterMovesBody: t.Object({
    pgn: t.String({
      description:
        "PGN text containing the moves that will replace the chapter's existing moves.\nAny provided tags are ignored.\n",
    }),
  }),
  studyExportAllPgnParams: t.Object({ username: t.String() }),
  studyExportAllPgnQuery: t.Object({
    clocks: t.Optional(t.Boolean({ default: true })),
    comments: t.Optional(t.Boolean({ default: true })),
    variations: t.Optional(t.Boolean({ default: true })),
    orientation: t.Optional(t.Boolean({ default: false })),
  }),
  studyListMetadataParams: t.Object({ username: t.String() }),
  studyListMetadataQuery: t.Object({ topics: t.Optional(t.Boolean({ default: false })) }),
  apiStudyStudyIdChapterIdDeleteParams: t.Object({
    studyId: t.String({ minLength: 8, maxLength: 8 }),
    chapterId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  broadcastsOfficialQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    html: t.Optional(t.Boolean()),
    live: t.Optional(t.Boolean()),
  }),
  broadcastsTopQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 20, default: 1 })),
    html: t.Optional(t.Boolean()),
  }),
  broadcastsByUserParams: t.Object({ username: t.String() }),
  broadcastsByUserQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
    html: t.Optional(t.Boolean()),
  }),
  broadcastsByUserResponse200: t.Object({
    currentPage: t.Integer({ maximum: 9007199254740991 }),
    maxPerPage: t.Integer({ maximum: 9007199254740991 }),
    currentPageResults: t.Array(BroadcastByUserSchema),
    nbResults: t.Integer({ maximum: 9007199254740991 }),
    previousPage: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    nextPage: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    nbPages: t.Integer({ maximum: 9007199254740991 }),
  }),
  broadcastsSearchQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 20, default: 1 })),
    q: t.Optional(t.String()),
  }),
  broadcastsSearchResponse200: t.Object({
    currentPage: t.Integer({ maximum: 9007199254740991 }),
    maxPerPage: t.Integer({ maximum: 9007199254740991 }),
    currentPageResults: t.Array(BroadcastWithLastRoundSchema),
    previousPage: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    nextPage: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  }),
  broadcastTourGetParams: t.Object({
    broadcastTournamentSlug: t.String({ minLength: 8, maxLength: 8 }),
  }),
  broadcastRoundGetParams: t.Object({
    broadcastTournamentSlug: t.String(),
    broadcastRoundSlug: t.String(),
    broadcastRoundId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  broadcastRoundResetParams: t.Object({
    broadcastRoundId: t.String({ minLength: 8, maxLength: 8 }),
  }),
  broadcastPushParams: t.Object({ broadcastRoundId: t.String({ minLength: 8, maxLength: 8 }) }),
  broadcastPushResponse400: t.Object({ error: t.Optional(t.String()) }),
  broadcastMyRoundsGetQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, example: 20 })),
  }),
  fidePlayerGetParams: t.Object({ playerId: t.Integer({ maximum: 9007199254740991 }) }),
  fidePlayerRatingsParams: t.Object({ playerId: t.Integer({ maximum: 9007199254740991 }) }),
  fidePlayerSearchQuery: t.Object({ q: t.String({ example: 'Erigaisi Arjun' }) }),
  fidePlayerSearchResponse200: t.Array(FIDEPlayerSchema),
  apiSimulResponse200: t.Object({
    pending: t.Optional(t.Array(SimulSchema)),
    created: t.Optional(t.Array(SimulSchema)),
    started: t.Optional(t.Array(SimulSchema)),
    finished: t.Optional(t.Array(SimulSchema)),
  }),
  teamShowParams: t.Object({ teamId: t.String() }),
  teamAllQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
  }),
  teamOfUsernameParams: t.Object({ username: t.String({ example: 'thibault' }) }),
  teamOfUsernameResponse200: t.Array(TeamSchema),
  teamSearchQuery: t.Object({
    text: t.Optional(t.String({ example: 'coders' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
  }),
  teamIdUsersParams: t.Object({ teamId: t.String({ example: 'coders' }) }),
  teamIdUsersQuery: t.Object({ full: t.Optional(t.Boolean({ default: false })) }),
  apiTeamArenaParams: t.Object({ teamId: t.String() }),
  apiTeamArenaQuery: t.Object({
    max: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 100 })),
    status: t.Optional(
      t.UnionEnum(['created', 'started', 'finished'], {
        description: 'The current state of the arena tournament',
        default: undefined,
      }),
    ),
    createdBy: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  teamRequestsParams: t.Object({ teamId: t.String() }),
  teamRequestsQuery: t.Object({ declined: t.Optional(t.Boolean({ default: false })) }),
  teamRequestsResponse200: t.Array(TeamRequestWithUserSchema),
  teamRequestAcceptParams: t.Object({
    teamId: t.String({ example: 'coders' }),
    userId: t.String({ example: 'neio' }),
  }),
  teamRequestDeclineParams: t.Object({
    teamId: t.String({ example: 'coders' }),
    userId: t.String({ example: 'neio' }),
  }),
  teamIdKickUserIdParams: t.Object({
    teamId: t.String({ example: 'coders' }),
    userId: t.String({ example: 'neio' }),
  }),
  streamerLiveResponse200: t.Array(
    t.Intersect([
      LightUserSchema,
      t.Object({
        stream: t.Optional(
          t.Object({
            service: t.Optional(t.UnionEnum(['twitch', 'youtube'], { default: undefined })),
            status: t.Optional(t.String({ description: 'The stream title' })),
            lang: t.Optional(t.String()),
          }),
        ),
        streamer: t.Optional(
          t.Object({
            name: t.Optional(t.String()),
            headline: t.Optional(t.String()),
            description: t.Optional(t.String()),
            twitch: t.Optional(t.String({ format: 'uri' })),
            youtube: t.Optional(t.String({ format: 'uri' })),
            image: t.Optional(t.String({ format: 'uri' })),
          }),
        ),
      }),
    ]),
  ),
  apiCrosstableParams: t.Object({ user1: t.String(), user2: t.String() }),
  apiCrosstableQuery: t.Object({ matchup: t.Optional(t.Boolean()) }),
  apiPlayerAutocompleteQuery: t.Object({
    term: t.String({ minLength: 4 }),
    exists: t.Optional(t.Boolean({ default: false })),
    object: t.Optional(t.Boolean({ default: false })),
    names: t.Optional(t.Boolean({ default: false })),
    friend: t.Optional(t.Boolean()),
    team: t.Optional(t.String()),
    tour: t.Optional(t.String()),
    swiss: t.Optional(t.String()),
    teacher: t.Optional(t.Boolean({ default: false })),
  }),
  apiPlayerAutocompleteResponse200: t.Union([
    t.Array(t.String()),
    t.Object({ result: t.Optional(t.Array(LightUserOnlineSchema)) }),
  ]),
  readNoteParams: t.Object({ username: t.String({ example: 'thibault' }) }),
  readNoteResponse200: t.Array(UserNoteSchema),
  writeNoteParams: t.Object({ username: t.String({ example: 'thibault' }) }),
  writeNoteBody: t.Object({ text: t.String({ description: 'The contents of the note' }) }),
  followUserParams: t.Object({ username: t.String({ example: 'thibault' }) }),
  unfollowUserParams: t.Object({ username: t.String({ example: 'thibault' }) }),
  blockUserParams: t.Object({ username: t.String({ example: 'thibault' }) }),
  unblockUserParams: t.Object({ username: t.String({ example: 'thibault' }) }),
  apiBoardSeekBody: t.Intersect([
    t.Object({
      rated: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the game is rated and impacts players ratings.',
          default: false,
        }),
      ),
      variant: t.Optional(VariantKeySchema),
      ratingRange: t.Optional(
        t.String({
          description:
            'The rating range of potential opponents. Better left empty.\nExample: 1500-1800\n',
        }),
      ),
    }),
    t.Union([
      t.Object(
        {
          time: t.Number({
            minimum: 0,
            maximum: 180,
            example: 15,
            description: 'Clock initial time in minutes. Required for real-time seeks.',
          }),
          increment: t.Integer({
            minimum: 0,
            maximum: 180,
            example: 15,
            description: 'Clock increment in seconds. Required for real-time seeks.',
          }),
          color: t.Optional(ChallengeColorSchema),
        },
        { title: 'real-time' },
      ),
      t.Object(
        {
          days: t.UnionEnum([1, 2, 3, 5, 7, 10, 14], {
            description: 'Days per turn. Required for correspondence seeks.',
            default: undefined,
          }),
        },
        { title: 'correspondence' },
      ),
    ]),
  ]),
  apiBoardSeekResponse200: t.Object(
    { id: t.String() },
    { description: 'Only happens when doing a correspondence seek.' },
  ),
  boardGameStreamParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  boardGameMoveParams: t.Object({
    gameId: t.String({ example: '5IrD6Gzz' }),
    move: t.String({ example: 'e2e4' }),
  }),
  boardGameMoveQuery: t.Object({ offeringDraw: t.Optional(t.Boolean()) }),
  boardGameChatGetParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  boardGameChatPostParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  boardGameChatPostBody: t.Object({
    room: t.UnionEnum(['player', 'spectator'], { default: undefined }),
    text: t.String({ example: 'Thank you for the game!' }),
  }),
  boardGameAbortParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  boardGameResignParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  boardGameDrawParams: t.Object({
    gameId: t.String({ example: '5IrD6Gzz' }),
    accept: t.Union([t.Boolean(), t.Literal('yes')], { example: 'yes' }),
  }),
  boardGameTakebackParams: t.Object({
    gameId: t.String({ example: '5IrD6Gzz' }),
    accept: t.Union([t.Boolean(), t.Literal('yes')], { example: 'yes' }),
  }),
  boardGameClaimVictoryParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  boardGameClaimDrawParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  boardGameBerserkParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  apiBotOnlineQuery: t.Object({
    nb: t.Optional(t.Integer({ minimum: 1, maximum: 512, example: 20, default: 100 })),
  }),
  botGameStreamParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  botGameMoveParams: t.Object({
    gameId: t.String({ example: '5IrD6Gzz' }),
    move: t.String({ example: 'e2e4' }),
  }),
  botGameMoveQuery: t.Object({ offeringDraw: t.Optional(t.Boolean()) }),
  botGameChatGetParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  botGameChatParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  botGameChatBody: t.Object({
    room: t.UnionEnum(['player', 'spectator'], { default: undefined }),
    text: t.String({ example: 'Thank you for the game!' }),
  }),
  botGameAbortParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  botGameResignParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  botGameDrawParams: t.Object({
    gameId: t.String({ example: '5IrD6Gzz' }),
    accept: t.Union([t.Boolean(), t.Literal('yes')], { example: 'yes' }),
  }),
  botGameTakebackParams: t.Object({
    gameId: t.String({ example: '5IrD6Gzz' }),
    accept: t.Union([t.Boolean(), t.Literal('yes')], { example: 'yes' }),
  }),
  botGameClaimVictoryParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  botGameClaimDrawParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  challengeListResponse200: t.Object({
    in: t.Optional(
      t.Array(ChallengeJsonSchema, { description: 'Incoming challenges i.e. targeted at you' }),
    ),
    out: t.Optional(
      t.Array(ChallengeJsonSchema, { description: 'Outgoing challenges i.e. created by you' }),
    ),
  }),
  challengeCreateParams: t.Object({ challengeId: t.String({ example: 'LeelaChess' }) }),
  challengeCreateBody: t.Intersect([
    t.Union([
      t.Object(
        {
          'clock.limit': t.Integer({
            minimum: 0,
            maximum: 10800,
            example: 300,
            description:
              'Clock initial time in seconds. If empty, a correspondence game is created. Valid values are 0, 15, 30, 45, 60, 90, and any multiple of 60 up to 10800 (3 hours).',
          }),
          'clock.increment': t.Integer({
            minimum: 0,
            maximum: 60,
            example: 1,
            description: 'Clock increment in seconds. If empty, a correspondence game is created.',
          }),
        },
        { title: 'real-time' },
      ),
      t.Object(
        {
          days: t.UnionEnum([1, 2, 3, 5, 7, 10, 14], {
            description: 'Days per move, for correspondence games. Clock settings must be omitted.',
            default: undefined,
          }),
        },
        { title: 'correspondence' },
      ),
      t.Object({}, { title: 'unlimited' }),
    ]),
    t.Object({
      rated: t.Optional(
        t.Boolean({ description: 'Game is rated and impacts players ratings', default: false }),
      ),
      color: t.Optional(ChallengeColorSchema),
      variant: t.Optional(VariantKeySchema),
      fen: t.Optional(FromPositionFENSchema),
      keepAliveStream: t.Optional(
        t.Boolean({
          description:
            'If set, the response is streamed as [ndjson](#description/streaming-with-nd-json).\nThe challenge is kept alive until the connection is closed by the client.\nWhen the challenge is accepted, declined or canceled, a message of the form `{"done":"accepted"}` is sent,\nthen the connection is closed by the server.\nIf not set, the response is not streamed, and the challenge expires after 20s if not accepted.\n',
        }),
      ),
      rules: t.Optional(
        t.UnionEnum(['noAbort', 'noRematch', 'noGiveTime', 'noClaimWin', 'noEarlyDraw'], {
          description: 'Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n',
          default: undefined,
        }),
      ),
    }),
  ]),
  challengeShowParams: t.Object({ challengeId: t.String() }),
  challengeAcceptParams: t.Object({ challengeId: t.String({ example: '5IrD6Gzz' }) }),
  challengeAcceptQuery: t.Object({
    color: t.Optional(t.UnionEnum(['white', 'black'], { default: undefined })),
  }),
  challengeDeclineParams: t.Object({ challengeId: t.String({ example: '5IrD6Gzz' }) }),
  challengeDeclineBody: t.Object({
    reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            "Reason the challenge was declined. Only the values listed below are accepted; any other value falls back to `generic`. The reason will be translated to the player's language.",
          default: undefined,
        },
      ),
    ),
  }),
  challengeCancelParams: t.Object({ challengeId: t.String({ example: '5IrD6Gzz' }) }),
  challengeCancelQuery: t.Object({ opponentToken: t.Optional(t.String()) }),
  challengeAiBody: t.Object({
    level: t.Integer({ minimum: 1, maximum: 8, description: 'AI strength' }),
    'clock.limit': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10800,
        example: 300,
        description: 'Clock initial time in seconds. If empty, a correspondence game is created.',
      }),
    ),
    'clock.increment': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 60,
        example: 1,
        description: 'Clock increment in seconds. If empty, a correspondence game is created.',
      }),
    ),
    days: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('5'),
              t.Literal('7'),
              t.Literal('10'),
              t.Literal('14'),
            ]),
            t.UnionEnum([1, 2, 3, 5, 7, 10, 14], {
              description:
                'Days per move, for correspondence games. Clock settings must be omitted.',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 5 | 7 | 10 | 14 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    color: t.Optional(
      t.UnionEnum(['white', 'black', 'random'], {
        description: 'Which color you get to play',
        default: 'random',
      }),
    ),
    variant: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    fen: t.Optional(
      t.String({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
        default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      }),
    ),
  }),
  challengeAiResponse201: t.Object({
    id: t.Optional(t.String({ minLength: 8, maxLength: 8 })),
    variant: t.Optional(VariantSchema),
    speed: t.Optional(SpeedSchema),
    perf: t.Optional(PerfTypeSchema),
    rated: t.Optional(t.Boolean()),
    fen: t.Optional(t.String()),
    turns: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    source: t.Optional(GameSourceSchema),
    status: t.Optional(GameStatusSchema),
    createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    player: t.Optional(GameColorSchema),
    fullId: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  challengeOpenBody: t.Object({
    rated: t.Optional(
      t.BooleanString({ description: 'Game is rated and impacts players ratings', default: false }),
    ),
    'clock.limit': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10800,
        example: 300,
        description: 'Clock initial time in seconds. If empty, a correspondence game is created.',
      }),
    ),
    'clock.increment': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 60,
        example: 1,
        description: 'Clock increment in seconds. If empty, a correspondence game is created.',
      }),
    ),
    days: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('5'),
              t.Literal('7'),
              t.Literal('10'),
              t.Literal('14'),
            ]),
            t.UnionEnum([1, 2, 3, 5, 7, 10, 14], {
              description: 'Days per turn. For correspondence challenges.',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 5 | 7 | 10 | 14 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    variant: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    fen: t.Optional(
      t.String({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
        default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Optional name for the challenge, that players will see on the challenge page.',
      }),
    ),
    rules: t.Optional(
      t.UnionEnum(['noRematch', 'noGiveTime', 'noClaimWin', 'noEarlyDraw', 'noAbort'], {
        description:
          'Extra game rules separated by commas.\nExample: `noRematch,noGiveTime`\nThe `noAbort` rule is available for Lichess admins only\n',
        default: undefined,
      }),
    ),
    users: t.Optional(
      t.String({
        description:
          'Optional pair of usernames, separated by a comma.\nIf set, only these users will be allowed to join the game.\nThe first username gets the white pieces.\nExample: `Username1,Username2`\n',
      }),
    ),
    expiresAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "Timestamp in milliseconds to expire the challenge. Defaults to 24h after creation. Can't be more than 2 weeks after creation.",
      }),
    ),
  }),
  challengeStartClocksParams: t.Object({
    challengeId: t.String({ description: 'ID of the game' }),
  }),
  challengeStartClocksQuery: t.Object({ token1: t.String(), token2: t.Optional(t.String()) }),
  bulkPairingListResponse200: t.Object({ bulks: t.Array(BulkPairingSchema) }),
  bulkPairingCreateBody: t.Object({
    players: t.Optional(
      t.String({
        description:
          'OAuth tokens of all the players to pair, with the syntax `tokenOfWhitePlayerInGame1:tokenOfBlackPlayerInGame1,tokenOfWhitePlayerInGame2:tokenOfBlackPlayerInGame2,...`.\nThe 2 tokens of the players of a game are separated with `:`. The first token gets the white pieces. Games are separated with `,`.\nUp to 1000 tokens can be sent, for a max of 500 games.\nEach token must be included at most once.\nExample: `token1:token2,token3:token4,token5:token6`\n',
      }),
    ),
    'clock.limit': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10800,
        description: 'Clock initial time in seconds. Example: `600`\n',
      }),
    ),
    'clock.increment': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 60,
        description: 'Clock increment in seconds. Example: `2`\n',
      }),
    ),
    days: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('5'),
              t.Literal('7'),
              t.Literal('10'),
              t.Literal('14'),
            ]),
            t.UnionEnum([1, 2, 3, 5, 7, 10, 14], {
              description: 'Days per turn. For correspondence games only.',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 5 | 7 | 10 | 14 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    pairAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Date at which the games will be created as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nOmit, or set to current date and time, to start the games immediately.\nExample: `1612289869919`\n',
      }),
    ),
    startClocksAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Date at which the clocks will be automatically started as a Unix timestamp in milliseconds.\nUp to 7 days in the future.\nNote that the clocks can start earlier than specified, if players start making moves in the game.\nIf omitted, the clocks will not start automatically.\nExample: `1612289869919`\n',
      }),
    ),
    rated: t.Optional(
      t.BooleanString({ description: 'Game is rated and impacts players ratings', default: false }),
    ),
    variant: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    fen: t.Optional(
      t.String({
        description:
          'Custom initial position (in X-FEN). Variant must be standard, fromPosition, or chess960 (if a valid 960 starting position), and the game cannot be rated.',
        default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Message that will be sent to each player, when the game is created.  It is sent from your user account.\n`{opponent}` and `{game}` are placeholders that will be replaced with the opponent and the game URLs.\nYou can omit this field to send the default message,\nbut if you set your own message, it must at least contain the `{game}` placeholder.\nYou can also disable messages entirely, by setting the template to `{noMessage}`. You will then need to notify the players yourself about their games.\n',
        default: 'Your game with {opponent} is ready: {game}.',
      }),
    ),
    rules: t.Optional(
      t.UnionEnum(['noAbort', 'noRematch', 'noGiveTime', 'noClaimWin', 'noEarlyDraw'], {
        description: 'Extra game rules separated by commas.\nExample: `noAbort,noRematch`\n',
        default: undefined,
      }),
    ),
  }),
  bulkPairingStartClocksParams: t.Object({
    id: t.String({ example: '5IrD6Gzz', description: 'The ID of the bulk pairing' }),
  }),
  bulkPairingGetParams: t.Object({
    id: t.String({ example: '5IrD6Gzz', description: 'The ID of the bulk pairing' }),
  }),
  bulkPairingDeleteParams: t.Object({
    id: t.String({ example: '5IrD6Gzz', description: 'The ID of the bulk pairing' }),
  }),
  bulkPairingIdGamesGetParams: t.Object({
    id: t.String({ example: '5IrD6Gzz', description: 'The ID of the bulk pairing' }),
  }),
  bulkPairingIdGamesGetQuery: t.Object({
    moves: t.Optional(t.Boolean({ default: true })),
    pgnInJson: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: true })),
    clocks: t.Optional(t.Boolean({ default: false })),
    evals: t.Optional(t.Boolean({ default: false })),
    accuracy: t.Optional(t.Boolean({ default: false })),
    opening: t.Optional(t.Boolean({ default: false })),
    division: t.Optional(t.Boolean({ default: false })),
    literate: t.Optional(t.Boolean({ default: false })),
  }),
  bulkPairingIdGamesGetHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/x-chess-pgn', 'application/x-ndjson'], {
        default: 'application/x-chess-pgn',
      }),
    ),
  }),
  roundAddTimeParams: t.Object({
    gameId: t.String({ description: 'ID of the game' }),
    seconds: t.Integer({ minimum: 5, maximum: 60 }),
  }),
  adminChallengeTokensBody: t.Object({
    users: t.String({
      example: 'thibault,neio,lizen2,lizen3',
      description: 'Usernames separated with commas',
    }),
    description: t.String({
      example: 'FIDE tournament XYZ',
      description: 'User visible description of the token',
    }),
  }),
  adminChallengeTokensResponse200: t.Record(t.String(), t.String()),
  apiCloudEvalQuery: t.Object({
    fen: t.String(),
    multiPv: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    variant: t.Optional(
      t.UnionEnum(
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
      ),
    ),
  }),
  apiCloudEvalResponse404: t.Object({ error: t.Optional(t.String()) }),
  apiExternalEngineListResponse200: t.Array(ExternalEngineSchema),
  apiExternalEngineGetParams: t.Object({ id: t.String() }),
  apiExternalEnginePutParams: t.Object({ id: t.String() }),
  apiExternalEngineDeleteParams: t.Object({ id: t.String() }),
  apiExternalEngineAnalyseParams: t.Object({ id: t.String() }),
  apiExternalEngineAnalyseBody: t.Object({
    clientSecret: t.String({ example: 'ees_mdF2hK0hlKGSPeC6' }),
    work: ExternalEngineWorkSchema,
  }),
  apiExternalEngineAcquireBody: t.Object({
    providerSecret: t.String({ example: 'Dee3uwieZei9ahpaici9bee2yahsai0K' }),
  }),
  apiExternalEngineAcquireResponse200: t.Object({
    id: t.String(),
    work: ExternalEngineWorkSchema,
    engine: ExternalEngineSchema,
  }),
  apiExternalEngineSubmitParams: t.Object({ id: t.String({ example: 'aingoohiJee2sius' }) }),
  apiTokenBody: t.Object({
    grant_type: t.Optional(t.Literal('authorization_code', { example: 'authorization_code' })),
    code: t.Optional(
      t.String({
        example: 'liu_iS1uOZg99Htmo58ex2jKgYziUfzsnAl0',
        description:
          'The authorization code that was sent in the `code` parameter to your `redirect_uri`.',
      }),
    ),
    code_verifier: t.Optional(
      t.String({
        example:
          'Ry1rbGdOMTQtUjhOc0lmTnFKak1LTHV0NjlRMll2aXYtTThkQnlJRkRpaGwyQjh0ZDNFdzFPSG9KUlY4M1NrRzJ5ZHhUdjVZR08zLTZOT3dCN2xLfjZOXzU2WHk4SENP',
        description:
          'A `code_challenge` was used to request the authorization code. This must be the `code_verifier` it was derived from.',
      }),
    ),
    redirect_uri: t.Optional(
      t.String({
        example: 'http://example.com/',
        description: 'Must match the `redirect_uri` used to request the authorization code.',
      }),
    ),
    client_id: t.Optional(
      t.String({
        example: 'example.com',
        description: 'Must match the `client_id` used to request the authorization code.',
      }),
    ),
  }),
  apiTokenResponse200: t.Object({
    token_type: t.String(),
    access_token: t.String(),
    expires_in: t.Integer({ maximum: 9007199254740991 }),
  }),
  tokenTestResponse200: t.Record(
    t.String(),
    t.Union([
      t.Object({
        userId: t.Optional(t.String()),
        scopes: t.Optional(
          t.String({
            description: 'Comma-separated list of scopes. Empty string if the token has no scopes.',
          }),
        ),
        expires: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'Unix-timestamp in milliseconds or null if the token never expires.',
            }),
            t.Null(),
          ]),
        ),
      }),
      t.Null(),
    ]),
  ),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
