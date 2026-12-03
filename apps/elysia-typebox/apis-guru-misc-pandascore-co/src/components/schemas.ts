import { t } from 'elysia'

export const IncidentChangeTypeSchema = t.UnionEnum(['creation', 'deletion', 'update'], {
  default: undefined,
})

export const LeagueIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MatchIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const PlayerIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const SerieIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const TeamIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const TournamentIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const IncidentIDSchema = t.Union(
  [LeagueIDSchema, MatchIDSchema, PlayerIDSchema, SerieIDSchema, TeamIDSchema, TournamentIDSchema],
  { description: 'An incident ID' },
)

export const IncidentModifiedAtSchema = t.Date()

export const LeagueImageURLSchema = t.String({ format: 'uri' })

export const LeagueModifiedAtSchema = t.Date()

export const LeagueNameSchema = t.String()

export const SerieBeginAtSchema = t.Date()

export const SerieDescriptionSchema = t.String()

export const SerieEndAtSchema = t.Date()

export const SerieFullNameSchema = t.String()

export const SerieModifiedAtSchema = t.Date()

export const SerieNameSchema = t.String()

export const SerieSeasonSchema = t.String()

export const SerieSlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const SerieTierSchema = t.String()

export const OpponentIDSchema = t.Union([PlayerIDSchema, TeamIDSchema])

export const OpponentTypeSchema = t.UnionEnum(['Player', 'Team'], { default: undefined })

export const SerieYearSchema = t.Integer({ minimum: 2012, maximum: 9007199254740991 })

export const BaseSerieSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), SerieBeginAtSchema], {
      title: 'SerieBeginAt',
      deprecated: false,
    }),
    description: t.Intersect([t.Unknown(), SerieDescriptionSchema], {
      title: 'SerieDescription',
      deprecated: false,
    }),
    end_at: t.Intersect([t.Unknown(), SerieEndAtSchema], {
      title: 'SerieEndAt',
      deprecated: false,
    }),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league_id: LeagueIDSchema,
    modified_at: SerieModifiedAtSchema,
    name: t.Intersect([t.Unknown(), SerieNameSchema], { title: 'SerieName', deprecated: false }),
    season: t.Intersect([t.Unknown(), SerieSeasonSchema], {
      title: 'SerieSeason',
      deprecated: false,
    }),
    slug: SerieSlugSchema,
    tier: t.Intersect([t.Unknown(), SerieTierSchema], { title: 'SerieTier', deprecated: false }),
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
    year: SerieYearSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const BaseSeriesSchema = t.Array(BaseSerieSchema)

export const LeagueSlugSchema = t.String({ pattern: '^[a-z0-9:_-]+$', minLength: 1 })

export const LeagueURLSchema = t.String({ format: 'uri' })

export const VideogameVersionSchema = t.String({ pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$' })

export const LeagueVideogameLoLSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(1),
    name: t.Literal('LoL'),
    slug: t.Literal('league-of-legends'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogameCSGOSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(3),
    name: t.Literal('CS:GO'),
    slug: t.Literal('cs-go'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogameDota2Schema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(4),
    name: t.Literal('Dota 2'),
    slug: t.Literal('dota-2'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogameOverwatchSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(14),
    name: t.Literal('Overwatch'),
    slug: t.Literal('ow'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogamePUBGSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(20),
    name: t.Literal('PUBG'),
    slug: t.Literal('pubg'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogameRocketLeagueSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(22),
    name: t.Literal('Rocket League'),
    slug: t.Literal('rl'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogameCodmwSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(23),
    name: t.Literal('Call of Duty'),
    slug: t.Literal('cod-mw'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogameR6siegeSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(24),
    name: t.Literal('Rainbow 6 Siege'),
    slug: t.Literal('r6-siege'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogameFifaSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(25),
    name: t.Literal('FIFA'),
    slug: t.Literal('fifa'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogameValorantSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(26),
    name: t.Literal('Valorant'),
    slug: t.Literal('valorant'),
  },
  { additionalProperties: false, deprecated: false },
)

export const LeagueVideogameSchema = t.Union([
  LeagueVideogameLoLSchema,
  LeagueVideogameCSGOSchema,
  LeagueVideogameDota2Schema,
  LeagueVideogameOverwatchSchema,
  LeagueVideogamePUBGSchema,
  LeagueVideogameRocketLeagueSchema,
  LeagueVideogameCodmwSchema,
  LeagueVideogameR6siegeSchema,
  LeagueVideogameFifaSchema,
  LeagueVideogameValorantSchema,
])

export const LeagueSchema = t.Object(
  {
    id: LeagueIDSchema,
    image_url: t.Intersect([t.Unknown(), LeagueImageURLSchema], {
      title: 'LeagueImageURL',
      deprecated: false,
    }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: t.Intersect([t.Unknown(), LeagueURLSchema], { title: 'LeagueURL', deprecated: false }),
    videogame: LeagueVideogameSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const IncidentOfTypeLeagueSchema = t.Object(
  {
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: LeagueSchema,
    type: t.Literal('league'),
  },
  { additionalProperties: false, description: 'An added or changed league', deprecated: false },
)

export const MatchBeginAtSchema = t.Date()

export const MatchDetailedStatsSchema = t.Boolean({
  description: 'Whether the match offers full stats',
})

export const MatchIsDrawSchema = t.Boolean({ description: 'Whether result of the match is a draw' })

export const MatchEndAtSchema = t.Date()

export const MatchIsForfeitSchema = t.Boolean({ description: 'Whether match was forfeited' })

export const GameBeginAtSchema = t.Date()

export const GameCompleteSchema = t.Boolean({
  description: "Whether game data are complete and won't change",
})

export const GameDetailedStatsSchema = t.Boolean({
  description: 'Whether the game offers full stats',
})

export const GameEndAtSchema = t.Date()

export const GameIsFinishedSchema = t.Boolean({ description: 'Whether game is finished' })

export const GameIsForfeitSchema = t.Boolean({ description: 'Whether game is forfeit' })

export const LoLGameIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CSGOGameIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const OwGameIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const Dota2GameIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const PUBGGameIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const GameIDSchema = t.Union(
  [LoLGameIDSchema, CSGOGameIDSchema, OwGameIDSchema, Dota2GameIDSchema, PUBGGameIDSchema],
  { description: 'A game ID' },
)

export const GameLengthSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const GamePositionSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const GameStatusSchema = t.UnionEnum(['finished', 'not_played', 'not_started', 'running'], {
  default: undefined,
})

export const GameVideoUrlSchema = t.String({ format: 'uri' })

export const GameWinnerSchema = t.Object(
  {
    id: t.Intersect([t.Unknown(), OpponentIDSchema], { title: 'OpponentID', deprecated: false }),
    type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const GameSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), GameBeginAtSchema], {
      title: 'GameBeginAt',
      deprecated: false,
    }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: t.Intersect([t.Unknown(), GameEndAtSchema], { title: 'GameEndAt', deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: GameIDSchema,
    length: t.Intersect([t.Unknown(), GameLengthSchema], {
      title: 'GameLength',
      deprecated: false,
    }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: t.Intersect([t.Unknown(), GameVideoUrlSchema], {
      title: 'GameVideoUrl',
      deprecated: false,
    }),
    winner: GameWinnerSchema,
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const GamesSchema = t.Array(GameSchema)

export const BaseLeagueSchema = t.Object(
  {
    id: LeagueIDSchema,
    image_url: t.Intersect([t.Unknown(), LeagueImageURLSchema], {
      title: 'LeagueImageURL',
      deprecated: false,
    }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    slug: LeagueSlugSchema,
    url: t.Intersect([t.Unknown(), LeagueURLSchema], { title: 'LeagueURL', deprecated: false }),
  },
  { additionalProperties: false, deprecated: false },
)

export const MatchLiveOpensAtSchema = t.Date()

export const MatchLiveIsSupportedSchema = t.Boolean({ description: 'Whether live is supported' })

export const MatchLiveURLSchema = t.String({ format: 'uri' })

export const MatchLiveSchema = t.Object(
  {
    opens_at: t.Intersect([t.Unknown(), MatchLiveOpensAtSchema], {
      title: 'MatchLiveOpensAt',
      deprecated: false,
    }),
    supported: MatchLiveIsSupportedSchema,
    url: t.Intersect([t.Unknown(), MatchLiveURLSchema], {
      title: 'MatchLiveURL',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const MatchEmbedLiveVideoURLDeprecatedSchema = t.String({
  format: 'uri',
  description: 'Use `.streams.official.embed_url` instead',
})

export const MatchTypeSchema = t.UnionEnum(['best_of', 'custom', 'first_to', 'ow_best_of'], {
  default: undefined,
})

export const MatchModifiedAtSchema = t.Date()

export const MatchNameSchema = t.String()

export const GameCountSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Number of games',
})

export const MatchOfficialStreamURLSchema = t.String({
  format: 'uri',
  description: 'Use `.streams.official.raw_url` instead',
})

export const PlayerBirthYearSchema = t.Number({
  minimum: 0,
  description: 'Not present if the client did not subscribe to the appropriate plan.',
})

export const PlayerBirthdaySchema = t.String({
  description: 'Not present if the client did not subscribe to the appropriate plan.',
})

export const PlayerFirstNameSchema = t.String()

export const PlayerHometownSchema = t.String()

export const PlayerImageURLSchema = t.String({ format: 'uri' })

export const PlayerLastNameSchema = t.String()

export const PlayerNameSchema = t.String()

export const PlayerNationalitySchema = t.String()

export const PlayerRoleSlugSchema = t.String()

export const PlayerSlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const BasePlayerSchema = t.Object(
  {
    birth_year: t.Intersect([t.Unknown(), PlayerBirthYearSchema], {
      title: 'PlayerBirthYear',
      deprecated: false,
    }),
    birthday: t.Intersect([t.Unknown(), PlayerBirthdaySchema], {
      title: 'PlayerBirthday',
      deprecated: false,
    }),
    first_name: t.Intersect([t.Unknown(), PlayerFirstNameSchema], {
      title: 'PlayerFirstName',
      deprecated: false,
    }),
    hometown: t.Intersect([t.Unknown(), PlayerHometownSchema], {
      title: 'PlayerHometown',
      deprecated: false,
    }),
    id: PlayerIDSchema,
    image_url: t.Intersect([t.Unknown(), PlayerImageURLSchema], {
      title: 'PlayerImageURL',
      deprecated: false,
    }),
    last_name: t.Intersect([t.Unknown(), PlayerLastNameSchema], {
      title: 'PlayerLastName',
      deprecated: false,
    }),
    name: PlayerNameSchema,
    nationality: t.Intersect([t.Unknown(), PlayerNationalitySchema], {
      title: 'PlayerNationality',
      deprecated: false,
    }),
    role: t.Intersect([t.Unknown(), PlayerRoleSlugSchema], {
      title: 'PlayerRoleSlug',
      deprecated: false,
    }),
    slug: t.Intersect([t.Unknown(), PlayerSlugSchema], { title: 'PlayerSlug', deprecated: false }),
  },
  { additionalProperties: false, deprecated: false },
)

export const TeamAcronymSchema = t.String()

export const TeamImageURLSchema = t.String({ format: 'uri' })

export const TeamLocationSchema = t.String({ description: "The team's organization location" })

export const TeamModifiedAtSchema = t.Date()

export const TeamNameSchema = t.String()

export const TeamSlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const BaseTeamSchema = t.Object(
  {
    acronym: t.Intersect([t.Unknown(), TeamAcronymSchema], {
      title: 'TeamAcronym',
      deprecated: false,
    }),
    id: TeamIDSchema,
    image_url: t.Intersect([t.Unknown(), TeamImageURLSchema], {
      title: 'TeamImageURL',
      deprecated: false,
    }),
    location: t.Intersect([t.Unknown(), TeamLocationSchema], {
      title: 'TeamLocation',
      deprecated: false,
    }),
    modified_at: TeamModifiedAtSchema,
    name: TeamNameSchema,
    slug: t.Intersect([t.Unknown(), TeamSlugSchema], { title: 'TeamSlug', deprecated: false }),
  },
  { additionalProperties: false, deprecated: false },
)

export const BaseOpponentSchema = t.Union([BasePlayerSchema, BaseTeamSchema])

export const OpponentSchema = t.Object(
  { opponent: BaseOpponentSchema, type: OpponentTypeSchema },
  { additionalProperties: false, deprecated: false },
)

export const OpponentsSchema = t.Array(OpponentSchema)

export const MatchOriginalScheduledAtSchema = t.Date()

export const MatchIsRescheduledSchema = t.Boolean({
  description: 'Whether match has been rescheduled',
})

export const MatchScoreSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const MatchTeamResultSchema = t.Object(
  { score: MatchScoreSchema, team_id: TeamIDSchema },
  { additionalProperties: false, deprecated: false },
)

export const MatchPlayerResultSchema = t.Object(
  { player_id: PlayerIDSchema, score: MatchScoreSchema },
  { additionalProperties: false, deprecated: false },
)

export const MatchResultSchema = t.Union([MatchTeamResultSchema, MatchPlayerResultSchema])

export const MatchResultsSchema = t.Array(MatchResultSchema)

export const MatchScheduledAtSchema = t.Date()

export const MatchSlugSchema = t.String({ pattern: '^[ a-zA-Z0-9_-]+$', minLength: 1 })

export const MatchStatusSchema = t.UnionEnum(
  ['canceled', 'finished', 'not_started', 'postponed', 'running'],
  { default: undefined },
)

export const MatchEmbedLiveVideoURLSchema = t.String({ format: 'uri' })

export const MatchLiveVideoRawURLSchema = t.String({ format: 'uri' })

export const MatchLocalizedStreamSchema = t.Object(
  {
    embed_url: t.Intersect([t.Unknown(), MatchEmbedLiveVideoURLSchema], {
      title: 'MatchEmbedLiveVideoURL',
      deprecated: false,
    }),
    raw_url: t.Intersect([t.Unknown(), MatchLiveVideoRawURLSchema], {
      title: 'MatchLiveVideoRawURL',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const MatchLocalizedStreamsSchema = t.Object(
  {
    english: MatchLocalizedStreamSchema,
    official: MatchLocalizedStreamSchema,
    russian: MatchLocalizedStreamSchema,
  },
  { additionalProperties: false, deprecated: true },
)

export const StreamEmbedURLSchema = t.String({
  format: 'uri',
  description: 'URL to embed in an iframe.',
})

export const StreamLanguageSchema = t.UnionEnum(
  [
    'aa',
    'ab',
    'ae',
    'af',
    'ak',
    'am',
    'an',
    'ar',
    'as',
    'av',
    'ay',
    'az',
    'ba',
    'be',
    'bg',
    'bh',
    'bi',
    'bm',
    'bn',
    'bo',
    'br',
    'bs',
    'ca',
    'ce',
    'ch',
    'co',
    'cr',
    'cs',
    'cu',
    'cv',
    'cy',
    'da',
    'de',
    'dv',
    'dz',
    'ee',
    'el',
    'en',
    'eo',
    'es',
    'et',
    'eu',
    'fa',
    'ff',
    'fi',
    'fj',
    'fo',
    'fr',
    'fy',
    'ga',
    'gd',
    'gl',
    'gn',
    'gu',
    'gv',
    'ha',
    'he',
    'hi',
    'ho',
    'hr',
    'ht',
    'hu',
    'hy',
    'hz',
    'ia',
    'id',
    'ie',
    'ig',
    'ii',
    'ik',
    'io',
    'is',
    'it',
    'iu',
    'ja',
    'jv',
    'ka',
    'kg',
    'ki',
    'kj',
    'kk',
    'kl',
    'km',
    'kn',
    'ko',
    'kr',
    'ks',
    'ku',
    'kv',
    'kw',
    'ky',
    'la',
    'lb',
    'lg',
    'li',
    'ln',
    'lo',
    'lt',
    'lu',
    'lv',
    'mg',
    'mh',
    'mi',
    'mk',
    'ml',
    'mn',
    'mr',
    'ms',
    'mt',
    'my',
    'na',
    'nb',
    'nd',
    'ne',
    'ng',
    'nl',
    'nn',
    'no',
    'nr',
    'nv',
    'ny',
    'oc',
    'oj',
    'om',
    'or',
    'os',
    'pa',
    'pi',
    'pl',
    'ps',
    'pt',
    'qu',
    'rm',
    'rn',
    'ro',
    'ru',
    'rw',
    'sa',
    'sc',
    'sd',
    'se',
    'sg',
    'si',
    'sk',
    'sl',
    'sm',
    'sn',
    'so',
    'sq',
    'sr',
    'ss',
    'st',
    'su',
    'sv',
    'sw',
    'ta',
    'te',
    'tg',
    'th',
    'ti',
    'tk',
    'tl',
    'tn',
    'to',
    'tr',
    'ts',
    'tt',
    'tw',
    'ty',
    'ug',
    'uk',
    'ur',
    'uz',
    've',
    'vi',
    'vo',
    'wa',
    'wo',
    'xh',
    'yi',
    'yo',
    'za',
    'zh',
    'zu',
  ],
  { description: 'Language alpha-2 code according to ISO 649-1 standard.', default: undefined },
)

export const StreamIsMainSchema = t.Boolean({
  description: 'Whether it is the main stream. Main stream is always official.',
})

export const StreamIsOfficialSchema = t.Boolean({
  description: 'Whether it is an official broadcast.',
})

export const StreamURLSchema = t.String({
  format: 'uri',
  description: 'URL to the stream on host website.',
})

export const StreamSchema = t.Object(
  {
    embed_url: t.Intersect([t.Unknown(), StreamEmbedURLSchema], {
      title: 'StreamEmbedURL',
      deprecated: false,
    }),
    language: StreamLanguageSchema,
    main: StreamIsMainSchema,
    official: StreamIsOfficialSchema,
    raw_url: StreamURLSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const StreamsListSchema = t.Array(StreamSchema)

export const TournamentBeginAtSchema = t.Date()

export const TournamentEndAtSchema = t.Date()

export const TournamentLiveSupportedSchema = t.Boolean({ description: 'Whether live is supported' })

export const TournamentModifiedAtSchema = t.Date()

export const TournamentNameSchema = t.String()

export const TournamentPrizepoolSchema = t.String()

export const TournamentSlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const BaseTournamentSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), TournamentBeginAtSchema], {
      title: 'TournamentBeginAt',
      deprecated: false,
    }),
    end_at: t.Intersect([t.Unknown(), TournamentEndAtSchema], {
      title: 'TournamentEndAt',
      deprecated: false,
    }),
    id: TournamentIDSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: t.Intersect([t.Unknown(), TournamentPrizepoolSchema], {
      title: 'TournamentPrizepool',
      deprecated: false,
    }),
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const CurrentVideogameSchema = t.Union([
  t.Object({ id: t.Literal(1), name: t.Literal('LoL'), slug: t.Literal('league-of-legends') }),
  t.Object({ id: t.Literal(3), name: t.Literal('CS:GO'), slug: t.Literal('cs-go') }),
  t.Object({ id: t.Literal(4), name: t.Literal('Dota 2'), slug: t.Literal('dota-2') }),
  t.Object({ id: t.Literal(14), name: t.Literal('Overwatch'), slug: t.Literal('ow') }),
  t.Object({ id: t.Literal(20), name: t.Literal('PUBG'), slug: t.Literal('pubg') }),
  t.Object({ id: t.Literal(22), name: t.Literal('Rocket League'), slug: t.Literal('rl') }),
  t.Object({ id: t.Literal(23), name: t.Literal('Call of Duty'), slug: t.Literal('cod-mw') }),
  t.Object({ id: t.Literal(24), name: t.Literal('Rainbow 6 Siege'), slug: t.Literal('r6-siege') }),
  t.Object({ id: t.Literal(25), name: t.Literal('FIFA'), slug: t.Literal('fifa') }),
  t.Object({ id: t.Literal(26), name: t.Literal('Valorant'), slug: t.Literal('valorant') }),
])

export const VideogameVersionIsCurrentSchema = t.Boolean({
  description: 'Whether this videogame version is current',
})

export const ShortVideogameVersionSchema = t.Object(
  { current: VideogameVersionIsCurrentSchema, name: VideogameVersionSchema },
  { additionalProperties: false, deprecated: false },
)

export const MatchSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), MatchBeginAtSchema], {
      title: 'MatchBeginAt',
      deprecated: false,
    }),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: t.Intersect([t.Unknown(), MatchEndAtSchema], {
      title: 'MatchEndAt',
      deprecated: false,
    }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    games: GamesSchema,
    id: MatchIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live: MatchLiveSchema,
    live_embed_url: t.Intersect([t.Unknown(), MatchEmbedLiveVideoURLDeprecatedSchema], {
      title: 'MatchEmbedLiveVideoURLDeprecated',
      deprecated: true,
    }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: t.Intersect([t.Unknown(), MatchOfficialStreamURLSchema], {
      title: 'MatchOfficialStreamURL',
      deprecated: true,
    }),
    opponents: OpponentsSchema,
    original_scheduled_at: t.Intersect([t.Unknown(), MatchOriginalScheduledAtSchema], {
      title: 'MatchOriginalScheduledAt',
      deprecated: false,
    }),
    rescheduled: t.Intersect([t.Unknown(), MatchIsRescheduledSchema], {
      title: 'MatchIsRescheduled',
      deprecated: false,
    }),
    results: MatchResultsSchema,
    scheduled_at: t.Intersect([t.Unknown(), MatchScheduledAtSchema], {
      title: 'MatchScheduledAt',
      deprecated: false,
    }),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: t.Intersect([t.Unknown(), MatchSlugSchema], { title: 'MatchSlug', deprecated: false }),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament: BaseTournamentSchema,
    tournament_id: TournamentIDSchema,
    videogame: CurrentVideogameSchema,
    videogame_version: t.Intersect([t.Unknown(), ShortVideogameVersionSchema], {
      title: 'ShortVideogameVersion',
      deprecated: false,
    }),
    winner: t.Intersect([t.Unknown(), BaseOpponentSchema], {
      title: 'BaseOpponent',
      deprecated: false,
    }),
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const IncidentOfTypeMatchSchema = t.Object(
  {
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: MatchSchema,
    type: t.Literal('match'),
  },
  { additionalProperties: false, description: 'An added or changed match', deprecated: false },
)

export const PlayerSchema = t.Object(
  {
    birth_year: t.Optional(
      t.Intersect([t.Unknown(), PlayerBirthYearSchema], {
        title: 'PlayerBirthYear',
        deprecated: false,
      }),
    ),
    birthday: t.Optional(
      t.Intersect([t.Unknown(), PlayerBirthdaySchema], {
        title: 'PlayerBirthday',
        deprecated: false,
      }),
    ),
    current_team: t.Intersect([t.Unknown(), BaseTeamSchema], {
      title: 'BaseTeam',
      deprecated: false,
    }),
    current_videogame: t.Intersect([t.Unknown(), CurrentVideogameSchema], {
      title: 'CurrentVideogame',
      deprecated: false,
    }),
    first_name: t.Intersect([t.Unknown(), PlayerFirstNameSchema], {
      title: 'PlayerFirstName',
      deprecated: false,
    }),
    hometown: t.Intersect([t.Unknown(), PlayerHometownSchema], {
      title: 'PlayerHometown',
      deprecated: false,
    }),
    id: PlayerIDSchema,
    image_url: t.Intersect([t.Unknown(), PlayerImageURLSchema], {
      title: 'PlayerImageURL',
      deprecated: false,
    }),
    last_name: t.Intersect([t.Unknown(), PlayerLastNameSchema], {
      title: 'PlayerLastName',
      deprecated: false,
    }),
    name: PlayerNameSchema,
    nationality: t.Intersect([t.Unknown(), PlayerNationalitySchema], {
      title: 'PlayerNationality',
      deprecated: false,
    }),
    role: t.Intersect([t.Unknown(), PlayerRoleSlugSchema], {
      title: 'PlayerRoleSlug',
      deprecated: false,
    }),
    slug: t.Intersect([t.Unknown(), PlayerSlugSchema], { title: 'PlayerSlug', deprecated: false }),
  },
  { additionalProperties: false, deprecated: false },
)

export const IncidentOfTypePlayerSchema = t.Object(
  {
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: PlayerSchema,
    type: t.Literal('player'),
  },
  { additionalProperties: false, description: 'An added or changed player', deprecated: false },
)

export const BaseTournamentsSchema = t.Array(BaseTournamentSchema)

export const VideogameTitleIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const VideogameTitleNameSchema = t.String()

export const VideogameIDSchema = t.UnionEnum([1, 3, 4, 14, 20, 22, 23, 24, 25, 26], {
  description: 'A videogame ID',
  default: undefined,
})

export const VideogameTitleSchema = t.Object(
  { id: VideogameTitleIDSchema, name: VideogameTitleNameSchema, videogame_id: VideogameIDSchema },
  { additionalProperties: false, deprecated: false },
)

export const SerieSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), SerieBeginAtSchema], {
      title: 'SerieBeginAt',
      deprecated: false,
    }),
    description: t.Intersect([t.Unknown(), SerieDescriptionSchema], {
      title: 'SerieDescription',
      deprecated: false,
    }),
    end_at: t.Intersect([t.Unknown(), SerieEndAtSchema], {
      title: 'SerieEndAt',
      deprecated: false,
    }),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    modified_at: SerieModifiedAtSchema,
    name: t.Intersect([t.Unknown(), SerieNameSchema], { title: 'SerieName', deprecated: false }),
    season: t.Intersect([t.Unknown(), SerieSeasonSchema], {
      title: 'SerieSeason',
      deprecated: false,
    }),
    slug: SerieSlugSchema,
    tier: t.Intersect([t.Unknown(), SerieTierSchema], { title: 'SerieTier', deprecated: false }),
    tournaments: BaseTournamentsSchema,
    videogame: CurrentVideogameSchema,
    videogame_title: t.Intersect([t.Unknown(), VideogameTitleSchema], {
      title: 'VideogameTitle',
      deprecated: false,
    }),
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
    year: SerieYearSchema,
  },
  {
    additionalProperties: false,
    description: 'A serie, an occurrence of a league event',
    deprecated: false,
  },
)

export const IncidentOfTypeSerieSchema = t.Object(
  {
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: SerieSchema,
    type: t.Literal('serie'),
  },
  { additionalProperties: false, description: 'An added or changed serie', deprecated: false },
)

export const BasePlayersSchema = t.Array(BasePlayerSchema)

export const TeamSchema = t.Object(
  {
    acronym: t.Intersect([t.Unknown(), TeamAcronymSchema], {
      title: 'TeamAcronym',
      deprecated: false,
    }),
    current_videogame: t.Intersect([t.Unknown(), CurrentVideogameSchema], {
      title: 'CurrentVideogame',
      deprecated: false,
    }),
    id: TeamIDSchema,
    image_url: t.Intersect([t.Unknown(), TeamImageURLSchema], {
      title: 'TeamImageURL',
      deprecated: false,
    }),
    location: t.Intersect([t.Unknown(), TeamLocationSchema], {
      title: 'TeamLocation',
      deprecated: false,
    }),
    modified_at: TeamModifiedAtSchema,
    name: TeamNameSchema,
    players: BasePlayersSchema,
    slug: t.Intersect([t.Unknown(), TeamSlugSchema], { title: 'TeamSlug', deprecated: false }),
  },
  { additionalProperties: false, deprecated: false },
)

export const IncidentOfTypeTeamSchema = t.Object(
  {
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: TeamSchema,
    type: t.Literal('team'),
  },
  { additionalProperties: false, description: 'An added or changed team', deprecated: false },
)

export const TournamentRosterItemSchema = t.Object(
  { players: BasePlayersSchema, team: BaseTeamSchema },
  { additionalProperties: false, deprecated: false },
)

export const TournamentRosterItemsSchema = t.Array(TournamentRosterItemSchema)

export const BaseMatchSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), MatchBeginAtSchema], {
      title: 'MatchBeginAt',
      deprecated: false,
    }),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: t.Intersect([t.Unknown(), MatchEndAtSchema], {
      title: 'MatchEndAt',
      deprecated: false,
    }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    id: MatchIDSchema,
    live: MatchLiveSchema,
    live_embed_url: t.Intersect([t.Unknown(), MatchEmbedLiveVideoURLDeprecatedSchema], {
      title: 'MatchEmbedLiveVideoURLDeprecated',
      deprecated: true,
    }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: t.Intersect([t.Unknown(), MatchOfficialStreamURLSchema], {
      title: 'MatchOfficialStreamURL',
      deprecated: true,
    }),
    original_scheduled_at: t.Intersect([t.Unknown(), MatchOriginalScheduledAtSchema], {
      title: 'MatchOriginalScheduledAt',
      deprecated: false,
    }),
    rescheduled: t.Intersect([t.Unknown(), MatchIsRescheduledSchema], {
      title: 'MatchIsRescheduled',
      deprecated: false,
    }),
    scheduled_at: t.Intersect([t.Unknown(), MatchScheduledAtSchema], {
      title: 'MatchScheduledAt',
      deprecated: false,
    }),
    slug: t.Intersect([t.Unknown(), MatchSlugSchema], { title: 'MatchSlug', deprecated: false }),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament_id: TournamentIDSchema,
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const BaseMatchesSchema = t.Array(BaseMatchSchema)

export const BaseTeamsSchema = t.Array(BaseTeamSchema)

export const TournamentSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), TournamentBeginAtSchema], {
      title: 'TournamentBeginAt',
      deprecated: false,
    }),
    end_at: t.Intersect([t.Unknown(), TournamentEndAtSchema], {
      title: 'TournamentEndAt',
      deprecated: false,
    }),
    expected_roster: TournamentRosterItemsSchema,
    id: TournamentIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    matches: BaseMatchesSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: t.Intersect([t.Unknown(), TournamentPrizepoolSchema], {
      title: 'TournamentPrizepool',
      deprecated: false,
    }),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    teams: BaseTeamsSchema,
    videogame: CurrentVideogameSchema,
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const IncidentOfTypeTournamentSchema = t.Object(
  {
    change_type: IncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: TournamentSchema,
    type: t.Literal('tournament'),
  },
  { additionalProperties: false, description: 'An added or changed tournament', deprecated: false },
)

export const NonDeletionIncidentSchema = t.Union([
  IncidentOfTypeLeagueSchema,
  IncidentOfTypeMatchSchema,
  IncidentOfTypePlayerSchema,
  IncidentOfTypeSerieSchema,
  IncidentOfTypeTeamSchema,
  IncidentOfTypeTournamentSchema,
])

export const AdditionIncidentsSchema = t.Array(NonDeletionIncidentSchema)

export const BettingBaseTournamentSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), TournamentBeginAtSchema], {
      title: 'TournamentBeginAt',
      deprecated: false,
    }),
    end_at: t.Intersect([t.Unknown(), TournamentEndAtSchema], {
      title: 'TournamentEndAt',
      deprecated: false,
    }),
    id: TournamentIDSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: t.Intersect([t.Unknown(), TournamentPrizepoolSchema], {
      title: 'TournamentPrizepool',
      deprecated: false,
    }),
    slug: TournamentSlugSchema,
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const CSGOOutcomeSchema = t.UnionEnum(
  ['defused', 'eliminated', 'exploded', 'planted_eliminated', 'timeout'],
  { default: undefined },
)

export const CSGORoundIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CSGOIsTerroristSchema = t.Boolean({
  description: 'For Counter Strike: Global Offensive: whether team is on T side',
})

export const CSGOIsRoundWinnerSchema = t.Boolean({
  description: 'For Counter Strike: Global Offensive: whether team has won the round',
})

export const BettingCSGOGameRoundTeamSchema = t.Object(
  {
    outcome: CSGOOutcomeSchema,
    round: CSGORoundIDSchema,
    team_id: TeamIDSchema,
    terrorist: CSGOIsTerroristSchema,
    winner: CSGOIsRoundWinnerSchema,
  },
  { additionalProperties: false, description: "Team's data for a Round", deprecated: false },
)

export const BettingCSGOGameRoundTeamsSchema = t.Array(BettingCSGOGameRoundTeamSchema)

export const BettingGameRoundTeamsSchema = BettingCSGOGameRoundTeamsSchema

export const CSGOMapIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CSGOMapImageURLSchema = t.String({ format: 'uri' })

export const CSGOMapNameSchema = t.String()

export const CSGOMapSchema = t.Object(
  {
    id: CSGOMapIDSchema,
    image_url: t.Intersect([t.Unknown(), CSGOMapImageURLSchema], {
      title: 'CSGOMapImageURL',
      deprecated: false,
    }),
    name: CSGOMapNameSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const CSGONumberOfRoundsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'For Counter Strike: Global Offensive: number of rounds for a game',
})

export const BettingCSGOGameSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), GameBeginAtSchema], {
      title: 'GameBeginAt',
      deprecated: false,
    }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: t.Intersect([t.Unknown(), GameEndAtSchema], { title: 'GameEndAt', deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    game_round_teams: t.Intersect([t.Unknown(), BettingGameRoundTeamsSchema], {
      title: 'BettingGameRoundTeams',
      deprecated: false,
    }),
    id: CSGOGameIDSchema,
    length: t.Intersect([t.Unknown(), GameLengthSchema], {
      title: 'GameLength',
      deprecated: false,
    }),
    map: t.Intersect([t.Unknown(), CSGOMapSchema], { title: 'CSGOMap', deprecated: false }),
    match_id: MatchIDSchema,
    number_of_rounds: t.Intersect([t.Unknown(), CSGONumberOfRoundsSchema], {
      title: 'CSGONumberOfRounds',
      deprecated: false,
    }),
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: t.Intersect([t.Unknown(), GameVideoUrlSchema], {
      title: 'GameVideoUrl',
      deprecated: false,
    }),
    winner: GameWinnerSchema,
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingDota2GameSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), GameBeginAtSchema], {
      title: 'GameBeginAt',
      deprecated: false,
    }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: t.Intersect([t.Unknown(), GameEndAtSchema], { title: 'GameEndAt', deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: Dota2GameIDSchema,
    length: t.Intersect([t.Unknown(), GameLengthSchema], {
      title: 'GameLength',
      deprecated: false,
    }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: t.Intersect([t.Unknown(), GameVideoUrlSchema], {
      title: 'GameVideoUrl',
      deprecated: false,
    }),
    winner: GameWinnerSchema,
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const LoLBaronKillsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LoLTeamColorSchema = t.UnionEnum(['blue', 'red'], { default: undefined })

export const LoLDragonKillsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LoLTeamGotFirstBaronSchema = t.Boolean({
  description: 'For League-of-Legends: whether team got first baron Nashor',
})

export const LoLTeamGotFirstBloodSchema = t.Boolean({
  description: 'For League-of-Legends: whether team got first blood',
})

export const LoLTeamGotFirstDragonSchema = t.Boolean({
  description: 'For League-of-Legends: whether team got first dragon',
})

export const LoLTeamGotFirstHeraldSchema = t.Boolean({
  description: 'For League-of-Legends: whether team got first herald',
})

export const LoLTeamGotFirstInhibitorSchema = t.Boolean({
  description: 'For League-of-Legends: whether team got first inhibitor',
})

export const LoLTeamGotFirstTowerSchema = t.Boolean({
  description: 'For League-of-Legends: whether team got first tower',
})

export const LoLGoldSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LoLHeraldKillsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LoLInhibitorKillsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LoLTeamKillsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LoLTowerKillsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BettingLoLGameTeamSchema = t.Object(
  {
    baron_kills: t.Intersect([t.Unknown(), LoLBaronKillsSchema], {
      title: 'LoLBaronKills',
      deprecated: false,
    }),
    color: LoLTeamColorSchema,
    dragon_kills: t.Intersect([t.Unknown(), LoLDragonKillsSchema], {
      title: 'LoLDragonKills',
      deprecated: false,
    }),
    first_baron: t.Intersect([t.Unknown(), LoLTeamGotFirstBaronSchema], {
      title: 'LoLTeamGotFirstBaron',
      deprecated: false,
    }),
    first_blood: t.Intersect([t.Unknown(), LoLTeamGotFirstBloodSchema], {
      title: 'LoLTeamGotFirstBlood',
      deprecated: false,
    }),
    first_dragon: t.Intersect([t.Unknown(), LoLTeamGotFirstDragonSchema], {
      title: 'LoLTeamGotFirstDragon',
      deprecated: false,
    }),
    first_herald: t.Intersect([t.Unknown(), LoLTeamGotFirstHeraldSchema], {
      title: 'LoLTeamGotFirstHerald',
      deprecated: false,
    }),
    first_inhibitor: t.Intersect([t.Unknown(), LoLTeamGotFirstInhibitorSchema], {
      title: 'LoLTeamGotFirstInhibitor',
      deprecated: false,
    }),
    first_tower: t.Intersect([t.Unknown(), LoLTeamGotFirstTowerSchema], {
      title: 'LoLTeamGotFirstTower',
      deprecated: false,
    }),
    gold_earned: t.Intersect([t.Unknown(), LoLGoldSchema], { title: 'LoLGold', deprecated: false }),
    herald_kill: t.Intersect([t.Unknown(), LoLHeraldKillsSchema], {
      title: 'LoLHeraldKills',
      deprecated: false,
    }),
    inhibitor_kills: t.Intersect([t.Unknown(), LoLInhibitorKillsSchema], {
      title: 'LoLInhibitorKills',
      deprecated: false,
    }),
    team_id: TeamIDSchema,
    team_kills: t.Intersect([t.Unknown(), LoLTeamKillsSchema], {
      title: 'LoLTeamKills',
      deprecated: false,
    }),
    tower_kills: t.Intersect([t.Unknown(), LoLTowerKillsSchema], {
      title: 'LoLTowerKills',
      deprecated: false,
    }),
  },
  { additionalProperties: false, description: "Team's data for a Game", deprecated: false },
)

export const BettingLoLGameTeamsSchema = t.Array(BettingLoLGameTeamSchema)

export const BettingGameTeamsSchema = BettingLoLGameTeamsSchema

export const BettingLoLGameSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), GameBeginAtSchema], {
      title: 'GameBeginAt',
      deprecated: false,
    }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: t.Intersect([t.Unknown(), GameEndAtSchema], { title: 'GameEndAt', deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    game_teams: t.Intersect([t.Unknown(), BettingGameTeamsSchema], {
      title: 'BettingGameTeams',
      deprecated: false,
    }),
    id: LoLGameIDSchema,
    length: t.Intersect([t.Unknown(), GameLengthSchema], {
      title: 'GameLength',
      deprecated: false,
    }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: t.Intersect([t.Unknown(), GameVideoUrlSchema], {
      title: 'GameVideoUrl',
      deprecated: false,
    }),
    winner: GameWinnerSchema,
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingOwGameSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), GameBeginAtSchema], {
      title: 'GameBeginAt',
      deprecated: false,
    }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: t.Intersect([t.Unknown(), GameEndAtSchema], { title: 'GameEndAt', deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: OwGameIDSchema,
    length: t.Intersect([t.Unknown(), GameLengthSchema], {
      title: 'GameLength',
      deprecated: false,
    }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: t.Intersect([t.Unknown(), GameVideoUrlSchema], {
      title: 'GameVideoUrl',
      deprecated: false,
    }),
    winner: GameWinnerSchema,
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingPUBGGameSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), GameBeginAtSchema], {
      title: 'GameBeginAt',
      deprecated: false,
    }),
    complete: GameCompleteSchema,
    detailed_stats: GameDetailedStatsSchema,
    end_at: t.Intersect([t.Unknown(), GameEndAtSchema], { title: 'GameEndAt', deprecated: false }),
    finished: GameIsFinishedSchema,
    forfeit: GameIsForfeitSchema,
    id: PUBGGameIDSchema,
    length: t.Intersect([t.Unknown(), GameLengthSchema], {
      title: 'GameLength',
      deprecated: false,
    }),
    match_id: MatchIDSchema,
    position: GamePositionSchema,
    status: GameStatusSchema,
    video_url: t.Intersect([t.Unknown(), GameVideoUrlSchema], {
      title: 'GameVideoUrl',
      deprecated: false,
    }),
    winner: GameWinnerSchema,
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingGameSchema = t.Union([
  BettingCSGOGameSchema,
  BettingDota2GameSchema,
  BettingLoLGameSchema,
  BettingOwGameSchema,
  BettingPUBGGameSchema,
])

export const BettingGamesSchema = t.Array(BettingGameSchema)

export const BlueprintIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const BlueprintNameSchema = t.String()

export const BettingGroupSchema = t.Object(
  { id: BlueprintIDSchema, name: BlueprintNameSchema },
  { additionalProperties: false, deprecated: true },
)

export const LeagueVideogameFortniteSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(21),
    name: t.Literal('Fortnite'),
    slug: t.Literal('fortnite'),
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingLeagueVideogameSchema = t.Union([
  LeagueVideogameLoLSchema,
  LeagueVideogameCSGOSchema,
  LeagueVideogameDota2Schema,
  LeagueVideogameOverwatchSchema,
  LeagueVideogamePUBGSchema,
  LeagueVideogameFortniteSchema,
  LeagueVideogameRocketLeagueSchema,
  LeagueVideogameCodmwSchema,
  LeagueVideogameR6siegeSchema,
  LeagueVideogameFifaSchema,
  LeagueVideogameValorantSchema,
])

export const BettingLeagueSchema = t.Object(
  {
    id: LeagueIDSchema,
    image_url: t.Intersect([t.Unknown(), LeagueImageURLSchema], {
      title: 'LeagueImageURL',
      deprecated: false,
    }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: t.Intersect([t.Unknown(), LeagueURLSchema], { title: 'LeagueURL', deprecated: false }),
    videogame: BettingLeagueVideogameSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingLeaguesSchema = t.Array(BettingLeagueSchema)

export const BlueprintSchema = t.Object(
  { id: BlueprintIDSchema, name: BlueprintNameSchema },
  { additionalProperties: false, deprecated: false },
)

export const MatchBookableSchema = t.Boolean({ description: 'Whether match can be booked' })

export const MatchBookedSchema = t.Boolean({ description: 'Whether match has been booked' })

export const MatchLiveAvailableSchema = t.Boolean({ description: 'Whether live is available' })

export const MarketsCreatedSchema = t.Boolean({ description: 'Whether markets has been created' })

export const MarketsUpdatedAtSchema = t.Date()

export const MatchPandaScoreReviewedSchema = t.Boolean({
  description: 'Whether PandaScore reviewed the match',
})

export const MatchSettledSchema = t.Boolean({ description: 'Whether match has been settled' })

export const BettingMetadataSchema = t.Object(
  {
    betting_group: t.Intersect([t.Unknown(), BettingGroupSchema], {
      title: 'BettingGroup',
      deprecated: false,
    }),
    blueprint: t.Intersect([t.Unknown(), BlueprintSchema], {
      title: 'Blueprint',
      deprecated: false,
    }),
    bookable: MatchBookableSchema,
    booked: MatchBookedSchema,
    live_available: MatchLiveAvailableSchema,
    markets_created: MarketsCreatedSchema,
    markets_updated_at: MarketsUpdatedAtSchema,
    pandascore_reviewed: MatchPandaScoreReviewedSchema,
    settled: MatchSettledSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingSerieSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), SerieBeginAtSchema], {
      title: 'SerieBeginAt',
      deprecated: false,
    }),
    description: t.Intersect([t.Unknown(), SerieDescriptionSchema], {
      title: 'SerieDescription',
      deprecated: false,
    }),
    end_at: t.Intersect([t.Unknown(), SerieEndAtSchema], {
      title: 'SerieEndAt',
      deprecated: false,
    }),
    full_name: SerieFullNameSchema,
    id: SerieIDSchema,
    league_id: LeagueIDSchema,
    league_image_url: t.Intersect([t.Unknown(), LeagueImageURLSchema], {
      title: 'LeagueImageURL',
      deprecated: false,
    }),
    league_name: LeagueNameSchema,
    modified_at: SerieModifiedAtSchema,
    name: t.Intersect([t.Unknown(), SerieNameSchema], { title: 'SerieName', deprecated: false }),
    season: t.Intersect([t.Unknown(), SerieSeasonSchema], {
      title: 'SerieSeason',
      deprecated: false,
    }),
    slug: SerieSlugSchema,
    tier: t.Intersect([t.Unknown(), SerieTierSchema], { title: 'SerieTier', deprecated: false }),
    videogame: CurrentVideogameSchema,
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
    year: SerieYearSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingMatchStatusSchema = t.UnionEnum(
  ['canceled', 'finished', 'live', 'not_booked', 'pending', 'postponed', 'pre_match', 'settled'],
  { default: undefined },
)

export const BettingMatchSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), MatchBeginAtSchema], {
      title: 'MatchBeginAt',
      deprecated: false,
    }),
    betting_metadata: BettingMetadataSchema,
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: t.Intersect([t.Unknown(), MatchEndAtSchema], {
      title: 'MatchEndAt',
      deprecated: false,
    }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    games: BettingGamesSchema,
    id: MatchIDSchema,
    league: t.Intersect([t.Unknown(), BettingLeagueSchema], {
      title: 'BettingLeague',
      deprecated: false,
    }),
    league_id: LeagueIDSchema,
    live: MatchLiveSchema,
    live_embed_url: t.Intersect([t.Unknown(), MatchEmbedLiveVideoURLDeprecatedSchema], {
      title: 'MatchEmbedLiveVideoURLDeprecated',
      deprecated: true,
    }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: t.Intersect([t.Unknown(), MatchOfficialStreamURLSchema], {
      title: 'MatchOfficialStreamURL',
      deprecated: true,
    }),
    opponents: OpponentsSchema,
    original_scheduled_at: t.Intersect([t.Unknown(), MatchOriginalScheduledAtSchema], {
      title: 'MatchOriginalScheduledAt',
      deprecated: false,
    }),
    rescheduled: t.Intersect([t.Unknown(), MatchIsRescheduledSchema], {
      title: 'MatchIsRescheduled',
      deprecated: false,
    }),
    results: MatchResultsSchema,
    scheduled_at: t.Intersect([t.Unknown(), MatchScheduledAtSchema], {
      title: 'MatchScheduledAt',
      deprecated: false,
    }),
    serie: t.Intersect([t.Unknown(), BettingSerieSchema], {
      title: 'BettingSerie',
      deprecated: false,
    }),
    serie_id: SerieIDSchema,
    slug: t.Intersect([t.Unknown(), MatchSlugSchema], { title: 'MatchSlug', deprecated: false }),
    status: BettingMatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament: BettingBaseTournamentSchema,
    tournament_id: TournamentIDSchema,
    videogame: CurrentVideogameSchema,
    videogame_version: t.Intersect([t.Unknown(), ShortVideogameVersionSchema], {
      title: 'ShortVideogameVersion',
      deprecated: false,
    }),
    winner: t.Intersect([t.Unknown(), BaseOpponentSchema], {
      title: 'BaseOpponent',
      deprecated: false,
    }),
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingMatchesSchema = t.Array(BettingMatchSchema)

export const MarketIDSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const MarketLineSchema = t.String()

export const MarketMarginSchema = t.Number({ minimum: 0 })

export const MarketNameSchema = t.String()

export const SelectionLineSchema = t.String()

export const SelectionNameSchema = t.String()

export const SelectionPositionSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SelectionProbabilitySchema = t.Number({ minimum: 0, maximum: 1 })

export const SelectionProbabilityWithMarginSchema = t.Number({ minimum: 0, maximum: 1 })

export const SelectionResultSchema = t.UnionEnum(['lose', 'void', 'win'], { default: undefined })

export const SelectionTemplateSchema = t.String()

export const MarketSelectionSchema = t.Object(
  {
    line: t.Intersect([t.Unknown(), SelectionLineSchema], {
      title: 'SelectionLine',
      deprecated: false,
    }),
    name: SelectionNameSchema,
    participant_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    participant_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
    position: SelectionPositionSchema,
    probability: SelectionProbabilitySchema,
    probability_with_margin: SelectionProbabilityWithMarginSchema,
    result: t.Intersect([t.Unknown(), SelectionResultSchema], {
      title: 'SelectionResult',
      deprecated: false,
    }),
    template: SelectionTemplateSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const MarketSelectionsSchema = t.Array(MarketSelectionSchema)

export const MarketStatusSchema = t.UnionEnum(['deactivated', 'new', 'settled', 'suspended'], {
  default: undefined,
})

export const MarketTemplateSchema = t.String()

export const MarketSchema = t.Object(
  {
    id: MarketIDSchema,
    line: t.Intersect([t.Unknown(), MarketLineSchema], { title: 'MarketLine', deprecated: false }),
    margin: MarketMarginSchema,
    name: MarketNameSchema,
    participant_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    participant_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
    selections: MarketSelectionsSchema,
    status: MarketStatusSchema,
    template: MarketTemplateSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const MarketsSchema = t.Array(MarketSchema)

export const MatchMarketGameSchema = t.Object(
  { id: GameIDSchema, markets: MarketsSchema },
  { additionalProperties: false, deprecated: false },
)

export const MatchMarketGamesSchema = t.Array(MatchMarketGameSchema)

export const MatchMarketsSchema = t.Object(
  { games: MatchMarketGamesSchema, id: MatchIDSchema, markets: MarketsSchema },
  { additionalProperties: false, deprecated: false },
)

export const BettingMatchesMarketsSchema = t.Array(MatchMarketsSchema)

export const BettingSeriesSchema = t.Array(BettingSerieSchema)

export const BettingTournamentSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), TournamentBeginAtSchema], {
      title: 'TournamentBeginAt',
      deprecated: false,
    }),
    end_at: t.Intersect([t.Unknown(), TournamentEndAtSchema], {
      title: 'TournamentEndAt',
      deprecated: false,
    }),
    id: TournamentIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: t.Intersect([t.Unknown(), TournamentPrizepoolSchema], {
      title: 'TournamentPrizepool',
      deprecated: false,
    }),
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    videogame: CurrentVideogameSchema,
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const BettingTournamentsSchema = t.Array(BettingTournamentSchema)

export const PreviousMatchTypeSchema = t.UnionEnum(['loser', 'winner'], { default: undefined })

export const PreviousMatchSchema = t.Object(
  { match_id: MatchIDSchema, type: PreviousMatchTypeSchema },
  { additionalProperties: false, deprecated: false },
)

export const PreviousMatchesSchema = t.Array(PreviousMatchSchema)

export const BracketSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), MatchBeginAtSchema], {
      title: 'MatchBeginAt',
      deprecated: false,
    }),
    detailed_stats: MatchDetailedStatsSchema,
    draw: MatchIsDrawSchema,
    end_at: t.Intersect([t.Unknown(), MatchEndAtSchema], {
      title: 'MatchEndAt',
      deprecated: false,
    }),
    forfeit: MatchIsForfeitSchema,
    game_advantage: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    games: GamesSchema,
    id: MatchIDSchema,
    live: MatchLiveSchema,
    live_embed_url: t.Intersect([t.Unknown(), MatchEmbedLiveVideoURLDeprecatedSchema], {
      title: 'MatchEmbedLiveVideoURLDeprecated',
      deprecated: true,
    }),
    match_type: MatchTypeSchema,
    modified_at: MatchModifiedAtSchema,
    name: MatchNameSchema,
    number_of_games: GameCountSchema,
    official_stream_url: t.Intersect([t.Unknown(), MatchOfficialStreamURLSchema], {
      title: 'MatchOfficialStreamURL',
      deprecated: true,
    }),
    opponents: OpponentsSchema,
    original_scheduled_at: t.Intersect([t.Unknown(), MatchOriginalScheduledAtSchema], {
      title: 'MatchOriginalScheduledAt',
      deprecated: false,
    }),
    previous_matches: PreviousMatchesSchema,
    scheduled_at: t.Intersect([t.Unknown(), MatchScheduledAtSchema], {
      title: 'MatchScheduledAt',
      deprecated: false,
    }),
    slug: t.Intersect([t.Unknown(), MatchSlugSchema], { title: 'MatchSlug', deprecated: false }),
    status: MatchStatusSchema,
    streams: MatchLocalizedStreamsSchema,
    streams_list: StreamsListSchema,
    tournament_id: TournamentIDSchema,
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const StandingRankSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BracketStandingSchema = t.Object(
  { last_match: BaseMatchSchema, rank: StandingRankSchema, team: BaseTeamSchema },
  { additionalProperties: false, deprecated: false },
)

export const BracketsSchema = t.Array(BracketSchema)

export const CSGOWeaponIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CSGOWeaponSlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const CSGOWeaponIDOrSlugSchema = t.Union([CSGOWeaponIDSchema, CSGOWeaponSlugSchema], {
  description: 'For Counter Strike: Global Offensive: a weapon ID or slug',
})

export const DeletionIncidentChangeTypeSchema = t.Literal('deletion')

export const IncidentDeletedAtSchema = t.Date()

export const IncidentDeletionReasonReplacedSchema = t.String({
  pattern: '^Replaced by (serie|tournament) [0-9]+$',
  description: 'The entity has been replaced with another one of another type.',
})

export const IncidentDeletionReasonMergedSchema = t.String({
  pattern: '^Merged with [0-9]+$',
  description: 'The entity has been merged with another one of the same type.',
})

export const IncidentDeletionReasonDeletedSchema = t.Literal('Model deleted', {
  description: 'The entity no longer exists.',
})

export const IncidentDeletionReasonSchema = t.Union([
  IncidentDeletionReasonReplacedSchema,
  IncidentDeletionReasonMergedSchema,
  IncidentDeletionReasonDeletedSchema,
])

export const DeletionObjectSchema = t.Object(
  {
    deleted_at: IncidentDeletedAtSchema,
    reason: IncidentDeletionReasonSchema,
    videogame_id: VideogameIDSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const IncidentTypeSchema = t.UnionEnum(
  ['league', 'match', 'player', 'serie', 'team', 'tournament'],
  { default: undefined },
)

export const DeletionIncidentSchema = t.Object(
  {
    change_type: DeletionIncidentChangeTypeSchema,
    id: IncidentIDSchema,
    modified_at: IncidentModifiedAtSchema,
    object: DeletionObjectSchema,
    type: IncidentTypeSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const IncidentSchema = t.Union([
  IncidentOfTypeLeagueSchema,
  IncidentOfTypeMatchSchema,
  IncidentOfTypePlayerSchema,
  IncidentOfTypeSerieSchema,
  IncidentOfTypeTeamSchema,
  IncidentOfTypeTournamentSchema,
  DeletionIncidentSchema,
])

export const ChangeIncidentsSchema = t.Array(IncidentSchema)

export const DeletionIncidentsSchema = t.Array(DeletionIncidentSchema)

export const Dota2AbilityIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const Dota2AbilitySlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const Dota2AbilityIDOrSlugSchema = t.Union([Dota2AbilityIDSchema, Dota2AbilitySlugSchema], {
  description: 'For Dota 2: an ability ID or slug',
})

export const Dota2HeroIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const Dota2HeroSlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const Dota2HeroIDOrSlugSchema = t.Union([Dota2HeroIDSchema, Dota2HeroSlugSchema], {
  description: 'For Dota 2: a hero ID or slug',
})

export const Dota2ItemIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const Dota2ItemSlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const Dota2ItemIDOrSlugSchema = t.Union([Dota2ItemIDSchema, Dota2ItemSlugSchema], {
  description: 'For Dota 2: an item ID or slug',
})

export const EsportLoLSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(1),
    name: t.Literal('LoL'),
    series: BettingSeriesSchema,
    slug: t.Literal('league-of-legends'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportCSGOSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(3),
    name: t.Literal('CS:GO'),
    series: BettingSeriesSchema,
    slug: t.Literal('cs-go'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportDota2Schema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(4),
    name: t.Literal('Dota 2'),
    series: BettingSeriesSchema,
    slug: t.Literal('dota-2'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportOverwatchSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(14),
    name: t.Literal('Overwatch'),
    series: BettingSeriesSchema,
    slug: t.Literal('ow'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportPUBGSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(20),
    name: t.Literal('PUBG'),
    series: BettingSeriesSchema,
    slug: t.Literal('pubg'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportFortniteSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(21),
    name: t.Literal('Fortnite'),
    series: BettingSeriesSchema,
    slug: t.Literal('fortnite'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportRocketLeagueSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(22),
    name: t.Literal('Rocket League'),
    series: BettingSeriesSchema,
    slug: t.Literal('rl'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportCodmwSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(23),
    name: t.Literal('Call of Duty'),
    series: BettingSeriesSchema,
    slug: t.Literal('cod-mw'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportR6siegeSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(24),
    name: t.Literal('Rainbow 6 Siege'),
    series: BettingSeriesSchema,
    slug: t.Literal('r6-siege'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportFifaSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(25),
    name: t.Literal('FIFA'),
    series: BettingSeriesSchema,
    slug: t.Literal('fifa'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportValorantSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(26),
    name: t.Literal('Valorant'),
    series: BettingSeriesSchema,
    slug: t.Literal('valorant'),
  },
  { additionalProperties: false, deprecated: false },
)

export const EsportSchema = t.Union([
  EsportLoLSchema,
  EsportCSGOSchema,
  EsportDota2Schema,
  EsportOverwatchSchema,
  EsportPUBGSchema,
  EsportFortniteSchema,
  EsportRocketLeagueSchema,
  EsportCodmwSchema,
  EsportR6siegeSchema,
  EsportFifaSchema,
  EsportValorantSchema,
])

export const EsportsSchema = t.Array(EsportSchema)

export const EventBeginAtSchema = t.Date()

export const EventEndAtSchema = t.Date()

export const EventIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991, deprecated: true })

export const EventIsActiveSchema = t.Boolean({ description: 'Whether event is active' })

export const EventStreamURLSchema = t.String({ format: 'uri' })

export const StandingLossesSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const StandingTiesSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  description: 'Only present if ties occured during the tournament',
})

export const MatchCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const GroupStandingSchema = t.Object(
  {
    losses: StandingLossesSchema,
    rank: StandingRankSchema,
    team: BaseTeamSchema,
    ties: t.Optional(StandingTiesSchema),
    total: MatchCountSchema,
    wins: MatchCountSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const IncidentsSchema = t.Array(IncidentSchema)

export const LeagueIDOrSlugSchema = t.Union([LeagueIDSchema, LeagueSlugSchema], {
  description: 'A league ID or slug',
})

export const LeaguesSchema = t.Array(LeagueSchema)

export const LiveBeginAtSchema = t.Date()

export const LiveExpectedBeginAtSchema = t.Date()

export const LiveLastActiveSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Timestamp in milliseconds (since January 1, 1970 00:00:00 UTC)',
})

export const LiveIsOpenSchema = t.Boolean({ description: 'Whether live is open' })

export const LiveTypeSchema = t.UnionEnum(['events', 'frames'], { default: undefined })

export const LiveUrlSchema = t.String({ format: 'uri' })

export const LiveEndpointSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), LiveBeginAtSchema], {
      title: 'LiveBeginAt',
      deprecated: false,
    }),
    expected_begin_at: t.Intersect([t.Unknown(), LiveExpectedBeginAtSchema], {
      title: 'LiveExpectedBeginAt',
      deprecated: false,
    }),
    last_active: t.Intersect([t.Unknown(), LiveLastActiveSchema], {
      title: 'LiveLastActive',
      deprecated: false,
    }),
    match_id: MatchIDSchema,
    open: LiveIsOpenSchema,
    type: LiveTypeSchema,
    url: LiveUrlSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const LiveEndpointsSchema = t.Array(LiveEndpointSchema)

export const VideogameSlugSchema = t.UnionEnum(
  [
    'cod-mw',
    'cs-go',
    'dota-2',
    'fifa',
    'league-of-legends',
    'ow',
    'pubg',
    'r6-siege',
    'rl',
    'valorant',
  ],
  { description: 'A videogame slug', default: undefined },
)

export const LiveEventSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), EventBeginAtSchema], {
      title: 'EventBeginAt',
      deprecated: true,
    }),
    end_at: t.Intersect([t.Unknown(), EventEndAtSchema], { title: 'EventEndAt', deprecated: true }),
    game: VideogameSlugSchema,
    id: EventIDSchema,
    is_active: EventIsActiveSchema,
    stream_url: t.Intersect([t.Unknown(), EventStreamURLSchema], {
      title: 'EventStreamURL',
      deprecated: false,
    }),
    tournament_id: TournamentIDSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const LiveSchema = t.Object(
  {
    endpoints: LiveEndpointsSchema,
    event: t.Intersect([t.Unknown(), LiveEventSchema], { title: 'LiveEvent', deprecated: true }),
    match: MatchSchema,
  },
  { additionalProperties: false, deprecated: false },
)

export const LivesSchema = t.Array(LiveSchema)

export const LoLChampionIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const LoLItemIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const LoLMasteryIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const LoLRuneIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const LoLSpellIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const LoLVersionNameSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MatchIDOrSlugSchema = t.Union([MatchIDSchema, MatchSlugSchema], {
  description: 'A match ID or slug',
})

export const MatchOpponentBasePlayerSchema = t.Object(
  {
    birth_year: t.Intersect([t.Unknown(), PlayerBirthYearSchema], {
      title: 'PlayerBirthYear',
      deprecated: false,
    }),
    birthday: t.Intersect([t.Unknown(), PlayerBirthdaySchema], {
      title: 'PlayerBirthday',
      deprecated: false,
    }),
    current_videogame: CurrentVideogameSchema,
    first_name: t.Intersect([t.Unknown(), PlayerFirstNameSchema], {
      title: 'PlayerFirstName',
      deprecated: false,
    }),
    hometown: t.Intersect([t.Unknown(), PlayerHometownSchema], {
      title: 'PlayerHometown',
      deprecated: false,
    }),
    id: PlayerIDSchema,
    image_url: t.Intersect([t.Unknown(), PlayerImageURLSchema], {
      title: 'PlayerImageURL',
      deprecated: false,
    }),
    last_name: t.Intersect([t.Unknown(), PlayerLastNameSchema], {
      title: 'PlayerLastName',
      deprecated: false,
    }),
    name: PlayerNameSchema,
    nationality: t.Intersect([t.Unknown(), PlayerNationalitySchema], {
      title: 'PlayerNationality',
      deprecated: false,
    }),
    role: t.Intersect([t.Unknown(), PlayerRoleSlugSchema], {
      title: 'PlayerRoleSlug',
      deprecated: false,
    }),
    slug: t.Intersect([t.Unknown(), PlayerSlugSchema], { title: 'PlayerSlug', deprecated: false }),
  },
  { additionalProperties: false, deprecated: false },
)

export const MatchOpponentBasePlayersSchema = t.Array(MatchOpponentBasePlayerSchema, {
  description: 'A list of players',
})

export const OpponentTypeTeamSchema = t.Literal('Team')

export const TeamsSchema = t.Array(TeamSchema, { description: 'A list of teams' })

export const MatchTeamOpponentsObjectSchema = t.Object(
  { opponent_type: OpponentTypeTeamSchema, opponents: TeamsSchema },
  { additionalProperties: false, deprecated: false },
)

export const OpponentTypePlayerSchema = t.Literal('Player')

export const MatchPlayerOpponentsObjectSchema = t.Object(
  { opponent_type: OpponentTypePlayerSchema, opponents: MatchOpponentBasePlayersSchema },
  { additionalProperties: false, deprecated: false },
)

export const MatchOpponentsObjectSchema = t.Union([
  MatchTeamOpponentsObjectSchema,
  MatchPlayerOpponentsObjectSchema,
])

export const MatchesSchema = t.Array(MatchSchema)

export const OwHeroIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const OwHeroSlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const OwHeroIDOrSlugSchema = t.Union([OwHeroIDSchema, OwHeroSlugSchema], {
  description: 'For Overwatch: a hero ID or slug',
})

export const OwMapIDSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const OwMapSlugSchema = t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 })

export const OwMapIDOrSlugSchema = t.Union([OwMapIDSchema, OwMapSlugSchema], {
  description: 'For Overwatch: a map ID or slug',
})

export const PlayerIDOrSlugSchema = t.Union([PlayerIDSchema, PlayerSlugSchema], {
  description: 'A player ID or slug',
})

export const PlayersSchema = t.Array(PlayerSchema)

export const SerieIDOrSlugSchema = t.Union([SerieIDSchema, SerieSlugSchema], {
  description: 'A serie ID or slug',
})

export const SeriesSchema = t.Array(SerieSchema)

export const ShortTournamentSchema = t.Object(
  {
    begin_at: t.Intersect([t.Unknown(), TournamentBeginAtSchema], {
      title: 'TournamentBeginAt',
      deprecated: false,
    }),
    end_at: t.Intersect([t.Unknown(), TournamentEndAtSchema], {
      title: 'TournamentEndAt',
      deprecated: false,
    }),
    id: TournamentIDSchema,
    league: BaseLeagueSchema,
    league_id: LeagueIDSchema,
    live_supported: TournamentLiveSupportedSchema,
    matches: BaseMatchesSchema,
    modified_at: TournamentModifiedAtSchema,
    name: TournamentNameSchema,
    prizepool: t.Intersect([t.Unknown(), TournamentPrizepoolSchema], {
      title: 'TournamentPrizepool',
      deprecated: false,
    }),
    serie: BaseSerieSchema,
    serie_id: SerieIDSchema,
    slug: TournamentSlugSchema,
    teams: BaseTeamsSchema,
    videogame: CurrentVideogameSchema,
    winner_id: t.Intersect([t.Unknown(), OpponentIDSchema], {
      title: 'OpponentID',
      deprecated: false,
    }),
    winner_type: t.Intersect([t.Unknown(), OpponentTypeSchema], {
      title: 'OpponentType',
      deprecated: false,
    }),
  },
  { additionalProperties: false, deprecated: false },
)

export const ShortTournamentsSchema = t.Array(ShortTournamentSchema)

export const ShortVideogameVersionsSchema = t.Array(ShortVideogameVersionSchema)

export const StandingSchema = t.Union([BracketStandingSchema, GroupStandingSchema])

export const StandingsSchema = t.Array(StandingSchema)

export const TeamIDOrSlugSchema = t.Union([TeamIDSchema, TeamSlugSchema], {
  description: 'A team ID or slug',
})

export const TournamentIDOrSlugSchema = t.Union([TournamentIDSchema, TournamentSlugSchema], {
  description: 'A tournament ID or slug',
})

export const TournamentPlayerRostersSchema = t.Object(
  { rosters: PlayersSchema, type: OpponentTypePlayerSchema },
  {
    additionalProperties: false,
    description: 'Rosters for a tournament with player participants',
    deprecated: false,
  },
)

export const TournamentTeamRostersSchema = t.Object(
  { rosters: TeamsSchema, type: OpponentTypeTeamSchema },
  {
    additionalProperties: false,
    description: 'Rosters for a tournament with team participants',
    deprecated: false,
  },
)

export const TournamentRostersSchema = t.Union([
  TournamentTeamRostersSchema,
  TournamentPlayerRostersSchema,
])

export const VideogameLeagueSchema = t.Object(
  {
    id: LeagueIDSchema,
    image_url: t.Intersect([t.Unknown(), LeagueImageURLSchema], {
      title: 'LeagueImageURL',
      deprecated: false,
    }),
    modified_at: LeagueModifiedAtSchema,
    name: LeagueNameSchema,
    series: BaseSeriesSchema,
    slug: LeagueSlugSchema,
    url: t.Intersect([t.Unknown(), LeagueURLSchema], { title: 'LeagueURL', deprecated: false }),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameLeaguesSchema = t.Array(VideogameLeagueSchema)

export const VideogameLoLSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(1),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('LoL'),
    slug: t.Literal('league-of-legends'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameCSGOSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(3),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('CS:GO'),
    slug: t.Literal('cs-go'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameDota2Schema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(4),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('Dota 2'),
    slug: t.Literal('dota-2'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameOverwatchSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(14),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('Overwatch'),
    slug: t.Literal('ow'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogamePUBGSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(20),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('PUBG'),
    slug: t.Literal('pubg'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameRocketLeagueSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(22),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('Rocket League'),
    slug: t.Literal('rl'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameCodmwSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(23),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('Call of Duty'),
    slug: t.Literal('cod-mw'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameR6siegeSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(24),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('Rainbow 6 Siege'),
    slug: t.Literal('r6-siege'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameFifaSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(25),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('FIFA'),
    slug: t.Literal('fifa'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameValorantSchema = t.Object(
  {
    current_version: t.Intersect([t.Unknown(), VideogameVersionSchema], {
      title: 'VideogameVersion',
      deprecated: false,
    }),
    id: t.Literal(26),
    leagues: VideogameLeaguesSchema,
    name: t.Literal('Valorant'),
    slug: t.Literal('valorant'),
  },
  { additionalProperties: false, deprecated: false },
)

export const VideogameSchema = t.Union([
  VideogameLoLSchema,
  VideogameCSGOSchema,
  VideogameDota2Schema,
  VideogameOverwatchSchema,
  VideogamePUBGSchema,
  VideogameRocketLeagueSchema,
  VideogameCodmwSchema,
  VideogameR6siegeSchema,
  VideogameFifaSchema,
  VideogameValorantSchema,
])

export const VideogameIDOrSlugSchema = t.Union([VideogameIDSchema, VideogameSlugSchema], {
  description: 'A videogame ID or slug',
})

export const VideogamesSchema = t.Array(VideogameSchema)

export const FilterOverBracketsSchema = t.Object(
  {
    begin_at: t.Optional(t.Array(MatchBeginAtSchema, { minItems: 1 })),
    detailed_stats: t.Optional(MatchDetailedStatsSchema),
    draw: t.Optional(MatchIsDrawSchema),
    end_at: t.Optional(t.Array(MatchEndAtSchema, { minItems: 1 })),
    forfeit: t.Optional(MatchIsForfeitSchema),
    game_advantage: t.Optional(t.Array(OpponentIDSchema, { minItems: 1 })),
    id: t.Optional(t.Array(MatchIDSchema, { minItems: 1 })),
    live_embed_url: t.Optional(t.Array(MatchEmbedLiveVideoURLDeprecatedSchema, { minItems: 1 })),
    match_type: t.Optional(t.Array(MatchTypeSchema, { minItems: 1 })),
    modified_at: t.Optional(t.Array(MatchModifiedAtSchema, { minItems: 1 })),
    name: t.Optional(t.Array(MatchNameSchema, { minItems: 1 })),
    number_of_games: t.Optional(t.Array(GameCountSchema, { minItems: 1 })),
    official_stream_url: t.Optional(t.Array(MatchOfficialStreamURLSchema, { minItems: 1 })),
    original_scheduled_at: t.Optional(t.Array(MatchOriginalScheduledAtSchema, { minItems: 1 })),
    scheduled_at: t.Optional(t.Array(MatchScheduledAtSchema, { minItems: 1 })),
    slug: t.Optional(t.Array(MatchSlugSchema, { minItems: 1 })),
    status: t.Optional(t.Array(MatchStatusSchema, { minItems: 1 })),
    tournament_id: t.Optional(t.Array(TournamentIDSchema, { minItems: 1 })),
    winner_id: t.Optional(t.Array(OpponentIDSchema, { minItems: 1 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const FilterOverLeaguesSchema = t.Object(
  {
    id: t.Optional(t.Array(LeagueIDSchema, { minItems: 1 })),
    modified_at: t.Optional(t.Array(LeagueModifiedAtSchema, { minItems: 1 })),
    name: t.Optional(t.Array(LeagueNameSchema, { minItems: 1 })),
    slug: t.Optional(t.Array(LeagueSlugSchema, { minItems: 1 })),
    url: t.Optional(t.Array(LeagueURLSchema, { minItems: 1 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const FilterOverMatchesSchema = t.Object(
  {
    begin_at: t.Optional(t.Array(MatchBeginAtSchema, { minItems: 1 })),
    detailed_stats: t.Optional(MatchDetailedStatsSchema),
    draw: t.Optional(MatchIsDrawSchema),
    end_at: t.Optional(t.Array(MatchEndAtSchema, { minItems: 1 })),
    finished: t.Optional(t.Boolean()),
    forfeit: t.Optional(MatchIsForfeitSchema),
    future: t.Optional(t.Boolean()),
    id: t.Optional(t.Array(MatchIDSchema, { minItems: 1 })),
    league_id: t.Optional(t.Array(LeagueIDSchema, { minItems: 1 })),
    match_type: t.Optional(t.Array(MatchTypeSchema, { minItems: 1 })),
    modified_at: t.Optional(t.Array(MatchModifiedAtSchema, { minItems: 1 })),
    name: t.Optional(t.Array(MatchNameSchema, { minItems: 1 })),
    not_started: t.Optional(t.Boolean()),
    number_of_games: t.Optional(t.Array(GameCountSchema, { minItems: 1 })),
    opponent_id: t.Optional(t.Array(TeamIDOrSlugSchema, { minItems: 1 })),
    past: t.Optional(t.Boolean()),
    running: t.Optional(t.Boolean()),
    scheduled_at: t.Optional(t.Array(MatchScheduledAtSchema, { minItems: 1 })),
    serie_id: t.Optional(t.Array(SerieIDSchema, { minItems: 1 })),
    slug: t.Optional(t.Array(MatchSlugSchema, { minItems: 1 })),
    status: t.Optional(t.Array(MatchStatusSchema, { minItems: 1 })),
    tournament_id: t.Optional(t.Array(TournamentIDSchema, { minItems: 1 })),
    unscheduled: t.Optional(t.Boolean()),
    videogame: t.Optional(t.Array(VideogameIDOrSlugSchema, { minItems: 1 })),
    winner_id: t.Optional(t.Array(OpponentIDSchema, { minItems: 1 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const FilterOverPlayersSchema = t.Object(
  {
    birth_year: t.Optional(t.Array(PlayerBirthYearSchema, { minItems: 1 })),
    birthday: t.Optional(t.Array(PlayerBirthdaySchema, { minItems: 1 })),
    first_name: t.Optional(t.Array(PlayerFirstNameSchema, { minItems: 1 })),
    hometown: t.Optional(t.Array(PlayerHometownSchema, { minItems: 1 })),
    id: t.Optional(t.Array(PlayerIDSchema, { minItems: 1 })),
    last_name: t.Optional(t.Array(PlayerLastNameSchema, { minItems: 1 })),
    name: t.Optional(t.Array(PlayerNameSchema, { minItems: 1 })),
    nationality: t.Optional(t.Array(PlayerNationalitySchema, { minItems: 1 })),
    role: t.Optional(t.Array(PlayerRoleSlugSchema, { minItems: 1 })),
    slug: t.Optional(t.Array(PlayerSlugSchema, { minItems: 1 })),
    team_id: t.Optional(t.Array(TeamIDSchema, { minItems: 1 })),
    videogame_id: t.Optional(t.Array(VideogameIDSchema, { minItems: 1 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const FilterOverSeriesSchema = t.Object(
  {
    begin_at: t.Optional(t.Array(SerieBeginAtSchema, { minItems: 1 })),
    description: t.Optional(t.Array(SerieDescriptionSchema, { minItems: 1 })),
    end_at: t.Optional(t.Array(SerieEndAtSchema, { minItems: 1 })),
    id: t.Optional(t.Array(SerieIDSchema, { minItems: 1 })),
    league_id: t.Optional(t.Array(LeagueIDSchema, { minItems: 1 })),
    modified_at: t.Optional(t.Array(SerieModifiedAtSchema, { minItems: 1 })),
    name: t.Optional(t.Array(SerieNameSchema, { minItems: 1 })),
    season: t.Optional(t.Array(SerieSeasonSchema, { minItems: 1 })),
    slug: t.Optional(t.Array(SerieSlugSchema, { minItems: 1 })),
    tier: t.Optional(t.Array(SerieTierSchema, { minItems: 1 })),
    winner_id: t.Optional(t.Array(OpponentIDSchema, { minItems: 1 })),
    winner_type: t.Optional(t.Array(OpponentTypeSchema, { minItems: 1 })),
    year: t.Optional(t.Array(SerieYearSchema, { minItems: 1 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const FilterOverShortTournamentsSchema = t.Object(
  {
    begin_at: t.Optional(t.Array(TournamentBeginAtSchema, { minItems: 1 })),
    end_at: t.Optional(t.Array(TournamentEndAtSchema, { minItems: 1 })),
    id: t.Optional(t.Array(TournamentIDSchema, { minItems: 1 })),
    live_supported: t.Optional(TournamentLiveSupportedSchema),
    modified_at: t.Optional(t.Array(TournamentModifiedAtSchema, { minItems: 1 })),
    name: t.Optional(t.Array(TournamentNameSchema, { minItems: 1 })),
    prizepool: t.Optional(t.Array(TournamentPrizepoolSchema, { minItems: 1 })),
    serie_id: t.Optional(t.Array(SerieIDSchema, { minItems: 1 })),
    slug: t.Optional(t.Array(TournamentSlugSchema, { minItems: 1 })),
    winner_id: t.Optional(t.Array(OpponentIDSchema, { minItems: 1 })),
    winner_type: t.Optional(t.Array(OpponentTypeSchema, { minItems: 1 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const FilterOverShortVideogameVersionsSchema = t.Object(
  {
    current: t.Optional(VideogameVersionIsCurrentSchema),
    name: t.Optional(t.Array(VideogameVersionSchema, { minItems: 1 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const FilterOverTeamsSchema = t.Object(
  {
    acronym: t.Optional(t.Array(TeamAcronymSchema, { minItems: 1 })),
    id: t.Optional(t.Array(TeamIDSchema, { minItems: 1 })),
    location: t.Optional(t.Array(TeamLocationSchema, { minItems: 1 })),
    modified_at: t.Optional(t.Array(TeamModifiedAtSchema, { minItems: 1 })),
    name: t.Optional(t.Array(TeamNameSchema, { minItems: 1 })),
    slug: t.Optional(t.Array(TeamSlugSchema, { minItems: 1 })),
    videogame_id: t.Optional(t.Array(VideogameIDSchema, { minItems: 1 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const RangeOverBracketsSchema = t.Object(
  {
    begin_at: t.Optional(t.Array(MatchBeginAtSchema, { minItems: 2, maxItems: 2 })),
    detailed_stats: t.Optional(t.Array(MatchDetailedStatsSchema, { minItems: 2, maxItems: 2 })),
    draw: t.Optional(t.Array(MatchIsDrawSchema, { minItems: 2, maxItems: 2 })),
    end_at: t.Optional(t.Array(MatchEndAtSchema, { minItems: 2, maxItems: 2 })),
    forfeit: t.Optional(t.Array(MatchIsForfeitSchema, { minItems: 2, maxItems: 2 })),
    game_advantage: t.Optional(t.Array(OpponentIDSchema, { minItems: 2, maxItems: 2 })),
    id: t.Optional(t.Array(MatchIDSchema, { minItems: 2, maxItems: 2 })),
    live_embed_url: t.Optional(
      t.Array(MatchEmbedLiveVideoURLDeprecatedSchema, { minItems: 2, maxItems: 2 }),
    ),
    match_type: t.Optional(t.Array(MatchTypeSchema, { minItems: 2, maxItems: 2 })),
    modified_at: t.Optional(t.Array(MatchModifiedAtSchema, { minItems: 2, maxItems: 2 })),
    name: t.Optional(t.Array(MatchNameSchema, { minItems: 2, maxItems: 2 })),
    number_of_games: t.Optional(t.Array(GameCountSchema, { minItems: 2, maxItems: 2 })),
    official_stream_url: t.Optional(
      t.Array(MatchOfficialStreamURLSchema, { minItems: 2, maxItems: 2 }),
    ),
    original_scheduled_at: t.Optional(
      t.Array(MatchOriginalScheduledAtSchema, { minItems: 2, maxItems: 2 }),
    ),
    scheduled_at: t.Optional(t.Array(MatchScheduledAtSchema, { minItems: 2, maxItems: 2 })),
    slug: t.Optional(t.Array(MatchSlugSchema, { minItems: 2, maxItems: 2 })),
    status: t.Optional(t.Array(MatchStatusSchema, { minItems: 2, maxItems: 2 })),
    tournament_id: t.Optional(t.Array(TournamentIDSchema, { minItems: 2, maxItems: 2 })),
    winner_id: t.Optional(t.Array(OpponentIDSchema, { minItems: 2, maxItems: 2 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const RangeOverLeaguesSchema = t.Object(
  {
    id: t.Optional(t.Array(LeagueIDSchema, { minItems: 2, maxItems: 2 })),
    modified_at: t.Optional(t.Array(LeagueModifiedAtSchema, { minItems: 2, maxItems: 2 })),
    name: t.Optional(t.Array(LeagueNameSchema, { minItems: 2, maxItems: 2 })),
    slug: t.Optional(t.Array(LeagueSlugSchema, { minItems: 2, maxItems: 2 })),
    url: t.Optional(t.Array(LeagueURLSchema, { minItems: 2, maxItems: 2 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const RangeOverMatchesSchema = t.Object(
  {
    begin_at: t.Optional(t.Array(MatchBeginAtSchema, { minItems: 2, maxItems: 2 })),
    detailed_stats: t.Optional(t.Array(MatchDetailedStatsSchema, { minItems: 2, maxItems: 2 })),
    draw: t.Optional(t.Array(MatchIsDrawSchema, { minItems: 2, maxItems: 2 })),
    end_at: t.Optional(t.Array(MatchEndAtSchema, { minItems: 2, maxItems: 2 })),
    forfeit: t.Optional(t.Array(MatchIsForfeitSchema, { minItems: 2, maxItems: 2 })),
    id: t.Optional(t.Array(MatchIDSchema, { minItems: 2, maxItems: 2 })),
    match_type: t.Optional(t.Array(MatchTypeSchema, { minItems: 2, maxItems: 2 })),
    modified_at: t.Optional(t.Array(MatchModifiedAtSchema, { minItems: 2, maxItems: 2 })),
    name: t.Optional(t.Array(MatchNameSchema, { minItems: 2, maxItems: 2 })),
    number_of_games: t.Optional(t.Array(GameCountSchema, { minItems: 2, maxItems: 2 })),
    scheduled_at: t.Optional(t.Array(MatchScheduledAtSchema, { minItems: 2, maxItems: 2 })),
    slug: t.Optional(t.Array(MatchSlugSchema, { minItems: 2, maxItems: 2 })),
    status: t.Optional(t.Array(MatchStatusSchema, { minItems: 2, maxItems: 2 })),
    tournament_id: t.Optional(t.Array(TournamentIDSchema, { minItems: 2, maxItems: 2 })),
    winner_id: t.Optional(t.Array(OpponentIDSchema, { minItems: 2, maxItems: 2 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const RangeOverPlayersSchema = t.Object(
  {
    birth_year: t.Optional(t.Array(PlayerBirthYearSchema, { minItems: 2, maxItems: 2 })),
    birthday: t.Optional(t.Array(PlayerBirthdaySchema, { minItems: 2, maxItems: 2 })),
    first_name: t.Optional(t.Array(PlayerFirstNameSchema, { minItems: 2, maxItems: 2 })),
    hometown: t.Optional(t.Array(PlayerHometownSchema, { minItems: 2, maxItems: 2 })),
    id: t.Optional(t.Array(PlayerIDSchema, { minItems: 2, maxItems: 2 })),
    last_name: t.Optional(t.Array(PlayerLastNameSchema, { minItems: 2, maxItems: 2 })),
    name: t.Optional(t.Array(PlayerNameSchema, { minItems: 2, maxItems: 2 })),
    nationality: t.Optional(t.Array(PlayerNationalitySchema, { minItems: 2, maxItems: 2 })),
    role: t.Optional(t.Array(PlayerRoleSlugSchema, { minItems: 2, maxItems: 2 })),
    slug: t.Optional(t.Array(PlayerSlugSchema, { minItems: 2, maxItems: 2 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const RangeOverSeriesSchema = t.Object(
  {
    begin_at: t.Optional(t.Array(SerieBeginAtSchema, { minItems: 2, maxItems: 2 })),
    description: t.Optional(t.Array(SerieDescriptionSchema, { minItems: 2, maxItems: 2 })),
    end_at: t.Optional(t.Array(SerieEndAtSchema, { minItems: 2, maxItems: 2 })),
    id: t.Optional(t.Array(SerieIDSchema, { minItems: 2, maxItems: 2 })),
    league_id: t.Optional(t.Array(LeagueIDSchema, { minItems: 2, maxItems: 2 })),
    modified_at: t.Optional(t.Array(SerieModifiedAtSchema, { minItems: 2, maxItems: 2 })),
    name: t.Optional(t.Array(SerieNameSchema, { minItems: 2, maxItems: 2 })),
    season: t.Optional(t.Array(SerieSeasonSchema, { minItems: 2, maxItems: 2 })),
    slug: t.Optional(t.Array(SerieSlugSchema, { minItems: 2, maxItems: 2 })),
    tier: t.Optional(t.Array(SerieTierSchema, { minItems: 2, maxItems: 2 })),
    winner_id: t.Optional(t.Array(OpponentIDSchema, { minItems: 2, maxItems: 2 })),
    winner_type: t.Optional(t.Array(OpponentTypeSchema, { minItems: 2, maxItems: 2 })),
    year: t.Optional(t.Array(SerieYearSchema, { minItems: 2, maxItems: 2 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const RangeOverShortTournamentsSchema = t.Object(
  {
    begin_at: t.Optional(t.Array(TournamentBeginAtSchema, { minItems: 2, maxItems: 2 })),
    end_at: t.Optional(t.Array(TournamentEndAtSchema, { minItems: 2, maxItems: 2 })),
    id: t.Optional(t.Array(TournamentIDSchema, { minItems: 2, maxItems: 2 })),
    modified_at: t.Optional(t.Array(TournamentModifiedAtSchema, { minItems: 2, maxItems: 2 })),
    name: t.Optional(t.Array(TournamentNameSchema, { minItems: 2, maxItems: 2 })),
    prizepool: t.Optional(t.Array(TournamentPrizepoolSchema, { minItems: 2, maxItems: 2 })),
    serie_id: t.Optional(t.Array(SerieIDSchema, { minItems: 2, maxItems: 2 })),
    slug: t.Optional(t.Array(TournamentSlugSchema, { minItems: 2, maxItems: 2 })),
    winner_id: t.Optional(t.Array(OpponentIDSchema, { minItems: 2, maxItems: 2 })),
    winner_type: t.Optional(t.Array(OpponentTypeSchema, { minItems: 2, maxItems: 2 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const RangeOverShortVideogameVersionsSchema = t.Object(
  {
    current: t.Optional(t.Array(VideogameVersionIsCurrentSchema, { minItems: 2, maxItems: 2 })),
    name: t.Optional(t.Array(VideogameVersionSchema, { minItems: 2, maxItems: 2 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const RangeOverTeamsSchema = t.Object(
  {
    acronym: t.Optional(t.Array(TeamAcronymSchema, { minItems: 2, maxItems: 2 })),
    id: t.Optional(t.Array(TeamIDSchema, { minItems: 2, maxItems: 2 })),
    location: t.Optional(t.Array(TeamLocationSchema, { minItems: 2, maxItems: 2 })),
    modified_at: t.Optional(t.Array(TeamModifiedAtSchema, { minItems: 2, maxItems: 2 })),
    name: t.Optional(t.Array(TeamNameSchema, { minItems: 2, maxItems: 2 })),
    slug: t.Optional(t.Array(TeamSlugSchema, { minItems: 2, maxItems: 2 })),
  },
  { minProperties: 1, additionalProperties: false },
)

export const SearchOverBracketsSchema = t.Object(
  {
    live_embed_url: t.Optional(MatchEmbedLiveVideoURLDeprecatedSchema),
    match_type: t.Optional(MatchTypeSchema),
    name: t.Optional(MatchNameSchema),
    official_stream_url: t.Optional(MatchOfficialStreamURLSchema),
    slug: t.Optional(MatchSlugSchema),
    status: t.Optional(MatchStatusSchema),
  },
  { minProperties: 1, additionalProperties: false },
)

export const SearchOverLeaguesSchema = t.Object(
  {
    name: t.Optional(LeagueNameSchema),
    slug: t.Optional(LeagueSlugSchema),
    url: t.Optional(LeagueURLSchema),
  },
  { minProperties: 1, additionalProperties: false },
)

export const SearchOverMatchesSchema = t.Object(
  {
    match_type: t.Optional(MatchTypeSchema),
    name: t.Optional(MatchNameSchema),
    slug: t.Optional(MatchSlugSchema),
    status: t.Optional(MatchStatusSchema),
  },
  { minProperties: 1, additionalProperties: false },
)

export const SearchOverPlayersSchema = t.Object(
  {
    birthday: t.Optional(PlayerBirthdaySchema),
    first_name: t.Optional(PlayerFirstNameSchema),
    hometown: t.Optional(PlayerHometownSchema),
    last_name: t.Optional(PlayerLastNameSchema),
    name: t.Optional(PlayerNameSchema),
    nationality: t.Optional(PlayerNationalitySchema),
    role: t.Optional(PlayerRoleSlugSchema),
    slug: t.Optional(PlayerSlugSchema),
  },
  { minProperties: 1, additionalProperties: false },
)

export const SearchOverSeriesSchema = t.Object(
  {
    description: t.Optional(SerieDescriptionSchema),
    name: t.Optional(SerieNameSchema),
    season: t.Optional(SerieSeasonSchema),
    slug: t.Optional(SerieSlugSchema),
    tier: t.Optional(SerieTierSchema),
    winner_type: t.Optional(OpponentTypeSchema),
  },
  { minProperties: 1, additionalProperties: false },
)

export const SearchOverShortTournamentsSchema = t.Object(
  {
    name: t.Optional(TournamentNameSchema),
    prizepool: t.Optional(TournamentPrizepoolSchema),
    slug: t.Optional(TournamentSlugSchema),
    winner_type: t.Optional(OpponentTypeSchema),
  },
  { minProperties: 1, additionalProperties: false },
)

export const SearchOverShortVideogameVersionsSchema = t.Object(
  { name: t.Optional(VideogameVersionSchema) },
  { minProperties: 1, additionalProperties: false },
)

export const SearchOverTeamsSchema = t.Object(
  {
    acronym: t.Optional(TeamAcronymSchema),
    location: t.Optional(TeamLocationSchema),
    name: t.Optional(TeamNameSchema),
    slug: t.Optional(TeamSlugSchema),
  },
  { minProperties: 1, additionalProperties: false },
)

export const SortOverBracketsSchema = t.Array(
  t.UnionEnum(
    [
      'begin_at',
      '-begin_at',
      'detailed_stats',
      '-detailed_stats',
      'draw',
      '-draw',
      'end_at',
      '-end_at',
      'forfeit',
      '-forfeit',
      'game_advantage',
      '-game_advantage',
      'id',
      '-id',
      'live_embed_url',
      '-live_embed_url',
      'match_type',
      '-match_type',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'number_of_games',
      '-number_of_games',
      'official_stream_url',
      '-official_stream_url',
      'original_scheduled_at',
      '-original_scheduled_at',
      'scheduled_at',
      '-scheduled_at',
      'slug',
      '-slug',
      'status',
      '-status',
      'tournament_id',
      '-tournament_id',
      'winner_id',
      '-winner_id',
    ],
    { default: undefined },
  ),
  { minItems: 1 },
)

export const SortOverLeaguesSchema = t.Array(
  t.UnionEnum(
    ['id', '-id', 'modified_at', '-modified_at', 'name', '-name', 'slug', '-slug', 'url', '-url'],
    { default: undefined },
  ),
  { minItems: 1 },
)

export const SortOverMatchesSchema = t.Array(
  t.UnionEnum(
    [
      'begin_at',
      '-begin_at',
      'detailed_stats',
      '-detailed_stats',
      'draw',
      '-draw',
      'end_at',
      '-end_at',
      'forfeit',
      '-forfeit',
      'id',
      '-id',
      'match_type',
      '-match_type',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'number_of_games',
      '-number_of_games',
      'scheduled_at',
      '-scheduled_at',
      'slug',
      '-slug',
      'status',
      '-status',
      'tournament_id',
      '-tournament_id',
      'winner_id',
      '-winner_id',
    ],
    { default: undefined },
  ),
  { minItems: 1 },
)

export const SortOverPlayersSchema = t.Array(
  t.UnionEnum(
    [
      'birth_year',
      '-birth_year',
      'birthday',
      '-birthday',
      'first_name',
      '-first_name',
      'hometown',
      '-hometown',
      'id',
      '-id',
      'last_name',
      '-last_name',
      'name',
      '-name',
      'nationality',
      '-nationality',
      'role',
      '-role',
      'slug',
      '-slug',
      'videogame_id',
      '-videogame_id',
      'team_id',
      '-team_id',
    ],
    { default: undefined },
  ),
  { minItems: 1 },
)

export const SortOverSeriesSchema = t.Array(
  t.UnionEnum(
    [
      'begin_at',
      '-begin_at',
      'description',
      '-description',
      'end_at',
      '-end_at',
      'id',
      '-id',
      'league_id',
      '-league_id',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'season',
      '-season',
      'slug',
      '-slug',
      'tier',
      '-tier',
      'winner_id',
      '-winner_id',
      'winner_type',
      '-winner_type',
      'year',
      '-year',
    ],
    { default: undefined },
  ),
  { minItems: 1 },
)

export const SortOverShortTournamentsSchema = t.Array(
  t.UnionEnum(
    [
      'begin_at',
      '-begin_at',
      'end_at',
      '-end_at',
      'id',
      '-id',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'prizepool',
      '-prizepool',
      'serie_id',
      '-serie_id',
      'slug',
      '-slug',
      'winner_id',
      '-winner_id',
      'winner_type',
      '-winner_type',
    ],
    { default: undefined },
  ),
  { minItems: 1 },
)

export const SortOverShortVideogameVersionsSchema = t.Array(
  t.UnionEnum(['current', '-current', 'name', '-name'], { default: undefined }),
  { minItems: 1 },
)

export const SortOverTeamsSchema = t.Array(
  t.UnionEnum(
    [
      'acronym',
      '-acronym',
      'id',
      '-id',
      'location',
      '-location',
      'modified_at',
      '-modified_at',
      'name',
      '-name',
      'slug',
      '-slug',
      'videogame_id',
      '-videogame_id',
    ],
    { default: undefined },
  ),
  { minItems: 1 },
)

export const TypeOverAdditionIncidentsSchema = t.Array(
  t.UnionEnum(['league', 'match', 'player', 'serie', 'team', 'tournament'], { default: undefined }),
  { minItems: 1 },
)

export const TypeOverChangeIncidentsSchema = t.Array(
  t.UnionEnum(['league', 'match', 'player', 'serie', 'team', 'tournament'], { default: undefined }),
  { minItems: 1 },
)

export const TypeOverDeletionIncidentsSchema = t.Array(
  t.UnionEnum(['league', 'match', 'player', 'serie', 'team', 'tournament'], { default: undefined }),
  { minItems: 1 },
)

export const TypeOverIncidentsSchema = t.Array(
  t.UnionEnum(['league', 'match', 'player', 'serie', 'team', 'tournament'], { default: undefined }),
  { minItems: 1 },
)

export const VideogameOverAdditionIncidentsSchema = t.Array(VideogameIDOrSlugSchema, {
  minItems: 1,
})

export const VideogameOverChangeIncidentsSchema = t.Array(VideogameIDOrSlugSchema, { minItems: 1 })

export const VideogameOverDeletionIncidentsSchema = t.Array(VideogameIDOrSlugSchema, {
  minItems: 1,
})

export const VideogameOverIncidentsSchema = t.Array(VideogameIDOrSlugSchema, { minItems: 1 })
