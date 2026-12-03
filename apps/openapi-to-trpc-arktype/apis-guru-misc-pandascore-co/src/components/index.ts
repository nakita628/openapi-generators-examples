import { type } from 'arktype'

export const IncidentChangeTypeSchema = type("'creation' | 'deletion' | 'update'")

export type IncidentChangeTypeSchema = typeof IncidentChangeTypeSchema.infer

export const LeagueIDSchema = type('number.integer >= 1')

export type LeagueIDSchema = typeof LeagueIDSchema.infer

export const MatchIDSchema = type('number.integer >= 1')

export type MatchIDSchema = typeof MatchIDSchema.infer

export const PlayerIDSchema = type('number.integer >= 1')

export type PlayerIDSchema = typeof PlayerIDSchema.infer

export const SerieIDSchema = type('number.integer >= 1')

export type SerieIDSchema = typeof SerieIDSchema.infer

export const TeamIDSchema = type('number.integer >= 1')

export type TeamIDSchema = typeof TeamIDSchema.infer

export const TournamentIDSchema = type('number.integer >= 1')

export type TournamentIDSchema = typeof TournamentIDSchema.infer

export const IncidentIDSchema = type(
  type(type(type(type(LeagueIDSchema).or(MatchIDSchema)).or(PlayerIDSchema)).or(SerieIDSchema)).or(
    TeamIDSchema,
  ),
)
  .or(TournamentIDSchema)
  .describe('An incident ID')

export type IncidentIDSchema = typeof IncidentIDSchema.infer

export const IncidentModifiedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type IncidentModifiedAtSchema = typeof IncidentModifiedAtSchema.infer

export const LeagueImageURLSchema = type('string.url')

export type LeagueImageURLSchema = typeof LeagueImageURLSchema.infer

export const LeagueModifiedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type LeagueModifiedAtSchema = typeof LeagueModifiedAtSchema.infer

export const LeagueNameSchema = type('string')

export type LeagueNameSchema = typeof LeagueNameSchema.infer

export const SerieBeginAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type SerieBeginAtSchema = typeof SerieBeginAtSchema.infer

export const SerieDescriptionSchema = type('string')

export type SerieDescriptionSchema = typeof SerieDescriptionSchema.infer

export const SerieEndAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type SerieEndAtSchema = typeof SerieEndAtSchema.infer

export const SerieFullNameSchema = type('string')

export type SerieFullNameSchema = typeof SerieFullNameSchema.infer

export const SerieModifiedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type SerieModifiedAtSchema = typeof SerieModifiedAtSchema.infer

export const SerieNameSchema = type('string')

export type SerieNameSchema = typeof SerieNameSchema.infer

export const SerieSeasonSchema = type('string')

export type SerieSeasonSchema = typeof SerieSeasonSchema.infer

export const SerieSlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type SerieSlugSchema = typeof SerieSlugSchema.infer

export const SerieTierSchema = type('string')

export type SerieTierSchema = typeof SerieTierSchema.infer

export const OpponentIDSchema = type(PlayerIDSchema).or(TeamIDSchema)

export type OpponentIDSchema = typeof OpponentIDSchema.infer

export const OpponentTypeSchema = type("'Player' | 'Team'")

export type OpponentTypeSchema = typeof OpponentTypeSchema.infer

export const SerieYearSchema = type('number.integer >= 2012')

export type SerieYearSchema = typeof SerieYearSchema.infer

export const BaseSerieSchema = type({
  begin_at: type(SerieBeginAtSchema).or('null'),
  description: type(SerieDescriptionSchema).or('null'),
  end_at: type(SerieEndAtSchema).or('null'),
  full_name: SerieFullNameSchema,
  id: SerieIDSchema,
  league_id: LeagueIDSchema,
  modified_at: SerieModifiedAtSchema,
  name: type(SerieNameSchema).or('null'),
  season: type(SerieSeasonSchema).or('null'),
  slug: SerieSlugSchema,
  tier: type(SerieTierSchema).or('null'),
  winner_id: type(OpponentIDSchema).or('null'),
  winner_type: type(OpponentTypeSchema).or('null'),
  year: SerieYearSchema,
  '+': 'reject',
})

export type BaseSerieSchema = typeof BaseSerieSchema.infer

export const BaseSeriesSchema = type(BaseSerieSchema).array()

export type BaseSeriesSchema = typeof BaseSeriesSchema.infer

export const LeagueSlugSchema = type('string')
  .and(/^[a-z0-9:_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type LeagueSlugSchema = typeof LeagueSlugSchema.infer

export const LeagueURLSchema = type('string.url')

export type LeagueURLSchema = typeof LeagueURLSchema.infer

export const VideogameVersionSchema = type('string').and(/^[0-9]+\.[0-9]+\.[0-9]+$/)

export type VideogameVersionSchema = typeof VideogameVersionSchema.infer

export const LeagueVideogameLoLSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '1',
  name: "'LoL'",
  slug: "'league-of-legends'",
  '+': 'reject',
})

export type LeagueVideogameLoLSchema = typeof LeagueVideogameLoLSchema.infer

export const LeagueVideogameCSGOSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '3',
  name: "'CS:GO'",
  slug: "'cs-go'",
  '+': 'reject',
})

export type LeagueVideogameCSGOSchema = typeof LeagueVideogameCSGOSchema.infer

export const LeagueVideogameDota2Schema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '4',
  name: "'Dota 2'",
  slug: "'dota-2'",
  '+': 'reject',
})

export type LeagueVideogameDota2Schema = typeof LeagueVideogameDota2Schema.infer

export const LeagueVideogameOverwatchSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '14',
  name: "'Overwatch'",
  slug: "'ow'",
  '+': 'reject',
})

export type LeagueVideogameOverwatchSchema = typeof LeagueVideogameOverwatchSchema.infer

export const LeagueVideogamePUBGSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '20',
  name: "'PUBG'",
  slug: "'pubg'",
  '+': 'reject',
})

export type LeagueVideogamePUBGSchema = typeof LeagueVideogamePUBGSchema.infer

export const LeagueVideogameRocketLeagueSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '22',
  name: "'Rocket League'",
  slug: "'rl'",
  '+': 'reject',
})

export type LeagueVideogameRocketLeagueSchema = typeof LeagueVideogameRocketLeagueSchema.infer

export const LeagueVideogameCodmwSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '23',
  name: "'Call of Duty'",
  slug: "'cod-mw'",
  '+': 'reject',
})

export type LeagueVideogameCodmwSchema = typeof LeagueVideogameCodmwSchema.infer

export const LeagueVideogameR6siegeSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '24',
  name: "'Rainbow 6 Siege'",
  slug: "'r6-siege'",
  '+': 'reject',
})

export type LeagueVideogameR6siegeSchema = typeof LeagueVideogameR6siegeSchema.infer

export const LeagueVideogameFifaSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '25',
  name: "'FIFA'",
  slug: "'fifa'",
  '+': 'reject',
})

export type LeagueVideogameFifaSchema = typeof LeagueVideogameFifaSchema.infer

export const LeagueVideogameValorantSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '26',
  name: "'Valorant'",
  slug: "'valorant'",
  '+': 'reject',
})

export type LeagueVideogameValorantSchema = typeof LeagueVideogameValorantSchema.infer

export const LeagueVideogameSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(LeagueVideogameLoLSchema).or(LeagueVideogameCSGOSchema)).or(
                LeagueVideogameDota2Schema,
              ),
            ).or(LeagueVideogameOverwatchSchema),
          ).or(LeagueVideogamePUBGSchema),
        ).or(LeagueVideogameRocketLeagueSchema),
      ).or(LeagueVideogameCodmwSchema),
    ).or(LeagueVideogameR6siegeSchema),
  ).or(LeagueVideogameFifaSchema),
).or(LeagueVideogameValorantSchema)

export type LeagueVideogameSchema = typeof LeagueVideogameSchema.infer

export const LeagueSchema = type({
  id: LeagueIDSchema,
  image_url: type(LeagueImageURLSchema).or('null'),
  modified_at: LeagueModifiedAtSchema,
  name: LeagueNameSchema,
  series: BaseSeriesSchema,
  slug: LeagueSlugSchema,
  url: type(LeagueURLSchema).or('null'),
  videogame: LeagueVideogameSchema,
  '+': 'reject',
})

export type LeagueSchema = typeof LeagueSchema.infer

export const IncidentOfTypeLeagueSchema = type({
  change_type: IncidentChangeTypeSchema,
  id: IncidentIDSchema,
  modified_at: IncidentModifiedAtSchema,
  object: LeagueSchema,
  type: "'league'",
  '+': 'reject',
}).describe('An added or changed league')

export type IncidentOfTypeLeagueSchema = typeof IncidentOfTypeLeagueSchema.infer

export const MatchBeginAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type MatchBeginAtSchema = typeof MatchBeginAtSchema.infer

export const MatchDetailedStatsSchema = type('boolean').describe(
  'Whether the match offers full stats',
)

export type MatchDetailedStatsSchema = typeof MatchDetailedStatsSchema.infer

export const MatchIsDrawSchema = type('boolean').describe('Whether result of the match is a draw')

export type MatchIsDrawSchema = typeof MatchIsDrawSchema.infer

export const MatchEndAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type MatchEndAtSchema = typeof MatchEndAtSchema.infer

export const MatchIsForfeitSchema = type('boolean').describe('Whether match was forfeited')

export type MatchIsForfeitSchema = typeof MatchIsForfeitSchema.infer

export const GameBeginAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type GameBeginAtSchema = typeof GameBeginAtSchema.infer

export const GameCompleteSchema = type('boolean').describe(
  "Whether game data are complete and won't change",
)

export type GameCompleteSchema = typeof GameCompleteSchema.infer

export const GameDetailedStatsSchema = type('boolean').describe(
  'Whether the game offers full stats',
)

export type GameDetailedStatsSchema = typeof GameDetailedStatsSchema.infer

export const GameEndAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type GameEndAtSchema = typeof GameEndAtSchema.infer

export const GameIsFinishedSchema = type('boolean').describe('Whether game is finished')

export type GameIsFinishedSchema = typeof GameIsFinishedSchema.infer

export const GameIsForfeitSchema = type('boolean').describe('Whether game is forfeit')

export type GameIsForfeitSchema = typeof GameIsForfeitSchema.infer

export const LoLGameIDSchema = type('number.integer >= 1')

export type LoLGameIDSchema = typeof LoLGameIDSchema.infer

export const CSGOGameIDSchema = type('number.integer >= 1')

export type CSGOGameIDSchema = typeof CSGOGameIDSchema.infer

export const OwGameIDSchema = type('number.integer >= 1')

export type OwGameIDSchema = typeof OwGameIDSchema.infer

export const Dota2GameIDSchema = type('number.integer >= 1')

export type Dota2GameIDSchema = typeof Dota2GameIDSchema.infer

export const PUBGGameIDSchema = type('number.integer >= 1')

export type PUBGGameIDSchema = typeof PUBGGameIDSchema.infer

export const GameIDSchema = type(
  type(type(type(LoLGameIDSchema).or(CSGOGameIDSchema)).or(OwGameIDSchema)).or(Dota2GameIDSchema),
)
  .or(PUBGGameIDSchema)
  .describe('A game ID')

export type GameIDSchema = typeof GameIDSchema.infer

export const GameLengthSchema = type('number.integer >= 0')

export type GameLengthSchema = typeof GameLengthSchema.infer

export const GamePositionSchema = type('number.integer >= 1')

export type GamePositionSchema = typeof GamePositionSchema.infer

export const GameStatusSchema = type("'finished' | 'not_played' | 'not_started' | 'running'")

export type GameStatusSchema = typeof GameStatusSchema.infer

export const GameVideoUrlSchema = type('string.url')

export type GameVideoUrlSchema = typeof GameVideoUrlSchema.infer

export const GameWinnerSchema = type({
  id: type(OpponentIDSchema).or('null'),
  type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type GameWinnerSchema = typeof GameWinnerSchema.infer

export const GameSchema = type({
  begin_at: type(GameBeginAtSchema).or('null'),
  complete: GameCompleteSchema,
  detailed_stats: GameDetailedStatsSchema,
  end_at: type(GameEndAtSchema).or('null'),
  finished: GameIsFinishedSchema,
  forfeit: GameIsForfeitSchema,
  id: GameIDSchema,
  length: type(GameLengthSchema).or('null'),
  match_id: MatchIDSchema,
  position: GamePositionSchema,
  status: GameStatusSchema,
  video_url: type(GameVideoUrlSchema).or('null'),
  winner: GameWinnerSchema,
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type GameSchema = typeof GameSchema.infer

export const GamesSchema = type(GameSchema).array()

export type GamesSchema = typeof GamesSchema.infer

export const BaseLeagueSchema = type({
  id: LeagueIDSchema,
  image_url: type(LeagueImageURLSchema).or('null'),
  modified_at: LeagueModifiedAtSchema,
  name: LeagueNameSchema,
  slug: LeagueSlugSchema,
  url: type(LeagueURLSchema).or('null'),
  '+': 'reject',
})

export type BaseLeagueSchema = typeof BaseLeagueSchema.infer

export const MatchLiveOpensAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type MatchLiveOpensAtSchema = typeof MatchLiveOpensAtSchema.infer

export const MatchLiveIsSupportedSchema = type('boolean').describe('Whether live is supported')

export type MatchLiveIsSupportedSchema = typeof MatchLiveIsSupportedSchema.infer

export const MatchLiveURLSchema = type('string.url')

export type MatchLiveURLSchema = typeof MatchLiveURLSchema.infer

export const MatchLiveSchema = type({
  opens_at: type(MatchLiveOpensAtSchema).or('null'),
  supported: MatchLiveIsSupportedSchema,
  url: type(MatchLiveURLSchema).or('null'),
  '+': 'reject',
})

export type MatchLiveSchema = typeof MatchLiveSchema.infer

export const MatchEmbedLiveVideoURLDeprecatedSchema = type('string.url').describe(
  'Use `.streams.official.embed_url` instead',
)

export type MatchEmbedLiveVideoURLDeprecatedSchema =
  typeof MatchEmbedLiveVideoURLDeprecatedSchema.infer

export const MatchTypeSchema = type("'best_of' | 'custom' | 'first_to' | 'ow_best_of'")

export type MatchTypeSchema = typeof MatchTypeSchema.infer

export const MatchModifiedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type MatchModifiedAtSchema = typeof MatchModifiedAtSchema.infer

export const MatchNameSchema = type('string')

export type MatchNameSchema = typeof MatchNameSchema.infer

export const GameCountSchema = type('number.integer >= 0').describe('Number of games')

export type GameCountSchema = typeof GameCountSchema.infer

export const MatchOfficialStreamURLSchema = type('string.url').describe(
  'Use `.streams.official.raw_url` instead',
)

export type MatchOfficialStreamURLSchema = typeof MatchOfficialStreamURLSchema.infer

export const PlayerBirthYearSchema = type('number >= 0').describe(
  'Not present if the client did not subscribe to the appropriate plan.',
)

export type PlayerBirthYearSchema = typeof PlayerBirthYearSchema.infer

export const PlayerBirthdaySchema = type('string').describe(
  'Not present if the client did not subscribe to the appropriate plan.',
)

export type PlayerBirthdaySchema = typeof PlayerBirthdaySchema.infer

export const PlayerFirstNameSchema = type('string')

export type PlayerFirstNameSchema = typeof PlayerFirstNameSchema.infer

export const PlayerHometownSchema = type('string')

export type PlayerHometownSchema = typeof PlayerHometownSchema.infer

export const PlayerImageURLSchema = type('string.url')

export type PlayerImageURLSchema = typeof PlayerImageURLSchema.infer

export const PlayerLastNameSchema = type('string')

export type PlayerLastNameSchema = typeof PlayerLastNameSchema.infer

export const PlayerNameSchema = type('string')

export type PlayerNameSchema = typeof PlayerNameSchema.infer

export const PlayerNationalitySchema = type('string')

export type PlayerNationalitySchema = typeof PlayerNationalitySchema.infer

export const PlayerRoleSlugSchema = type('string')

export type PlayerRoleSlugSchema = typeof PlayerRoleSlugSchema.infer

export const PlayerSlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type PlayerSlugSchema = typeof PlayerSlugSchema.infer

export const BasePlayerSchema = type({
  birth_year: type(PlayerBirthYearSchema).or('null'),
  birthday: type(PlayerBirthdaySchema).or('null'),
  first_name: type(PlayerFirstNameSchema).or('null'),
  hometown: type(PlayerHometownSchema).or('null'),
  id: PlayerIDSchema,
  image_url: type(PlayerImageURLSchema).or('null'),
  last_name: type(PlayerLastNameSchema).or('null'),
  name: PlayerNameSchema,
  nationality: type(PlayerNationalitySchema).or('null'),
  role: type(PlayerRoleSlugSchema).or('null'),
  slug: type(PlayerSlugSchema).or('null'),
  '+': 'reject',
})

export type BasePlayerSchema = typeof BasePlayerSchema.infer

export const TeamAcronymSchema = type('string')

export type TeamAcronymSchema = typeof TeamAcronymSchema.infer

export const TeamImageURLSchema = type('string.url')

export type TeamImageURLSchema = typeof TeamImageURLSchema.infer

export const TeamLocationSchema = type('string').describe("The team's organization location")

export type TeamLocationSchema = typeof TeamLocationSchema.infer

export const TeamModifiedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type TeamModifiedAtSchema = typeof TeamModifiedAtSchema.infer

export const TeamNameSchema = type('string')

export type TeamNameSchema = typeof TeamNameSchema.infer

export const TeamSlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type TeamSlugSchema = typeof TeamSlugSchema.infer

export const BaseTeamSchema = type({
  acronym: type(TeamAcronymSchema).or('null'),
  id: TeamIDSchema,
  image_url: type(TeamImageURLSchema).or('null'),
  location: type(TeamLocationSchema).or('null'),
  modified_at: TeamModifiedAtSchema,
  name: TeamNameSchema,
  slug: type(TeamSlugSchema).or('null'),
  '+': 'reject',
})

export type BaseTeamSchema = typeof BaseTeamSchema.infer

export const BaseOpponentSchema = type(BasePlayerSchema).or(BaseTeamSchema)

export type BaseOpponentSchema = typeof BaseOpponentSchema.infer

export const OpponentSchema = type({
  opponent: BaseOpponentSchema,
  type: OpponentTypeSchema,
  '+': 'reject',
})

export type OpponentSchema = typeof OpponentSchema.infer

export const OpponentsSchema = type(OpponentSchema).array()

export type OpponentsSchema = typeof OpponentsSchema.infer

export const MatchOriginalScheduledAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type MatchOriginalScheduledAtSchema = typeof MatchOriginalScheduledAtSchema.infer

export const MatchIsRescheduledSchema = type('boolean').describe(
  'Whether match has been rescheduled',
)

export type MatchIsRescheduledSchema = typeof MatchIsRescheduledSchema.infer

export const MatchScoreSchema = type('number.integer >= 0')

export type MatchScoreSchema = typeof MatchScoreSchema.infer

export const MatchTeamResultSchema = type({
  score: MatchScoreSchema,
  team_id: TeamIDSchema,
  '+': 'reject',
})

export type MatchTeamResultSchema = typeof MatchTeamResultSchema.infer

export const MatchPlayerResultSchema = type({
  player_id: PlayerIDSchema,
  score: MatchScoreSchema,
  '+': 'reject',
})

export type MatchPlayerResultSchema = typeof MatchPlayerResultSchema.infer

export const MatchResultSchema = type(MatchTeamResultSchema).or(MatchPlayerResultSchema)

export type MatchResultSchema = typeof MatchResultSchema.infer

export const MatchResultsSchema = type(MatchResultSchema).array()

export type MatchResultsSchema = typeof MatchResultsSchema.infer

export const MatchScheduledAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type MatchScheduledAtSchema = typeof MatchScheduledAtSchema.infer

export const MatchSlugSchema = type('string')
  .and(/^[ a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type MatchSlugSchema = typeof MatchSlugSchema.infer

export const MatchStatusSchema = type(
  "'canceled' | 'finished' | 'not_started' | 'postponed' | 'running'",
)

export type MatchStatusSchema = typeof MatchStatusSchema.infer

export const MatchEmbedLiveVideoURLSchema = type('string.url')

export type MatchEmbedLiveVideoURLSchema = typeof MatchEmbedLiveVideoURLSchema.infer

export const MatchLiveVideoRawURLSchema = type('string.url')

export type MatchLiveVideoRawURLSchema = typeof MatchLiveVideoRawURLSchema.infer

export const MatchLocalizedStreamSchema = type({
  embed_url: type(MatchEmbedLiveVideoURLSchema).or('null'),
  raw_url: type(MatchLiveVideoRawURLSchema).or('null'),
  '+': 'reject',
})

export type MatchLocalizedStreamSchema = typeof MatchLocalizedStreamSchema.infer

export const MatchLocalizedStreamsSchema = type({
  english: MatchLocalizedStreamSchema,
  official: MatchLocalizedStreamSchema,
  russian: MatchLocalizedStreamSchema,
  '+': 'reject',
})

export type MatchLocalizedStreamsSchema = typeof MatchLocalizedStreamsSchema.infer

export const StreamEmbedURLSchema = type('string.url').describe('URL to embed in an iframe.')

export type StreamEmbedURLSchema = typeof StreamEmbedURLSchema.infer

export const StreamLanguageSchema = type
  .enumerated(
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
  )
  .describe('Language alpha-2 code according to ISO 649-1 standard.')

export type StreamLanguageSchema = typeof StreamLanguageSchema.infer

export const StreamIsMainSchema = type('boolean').describe(
  'Whether it is the main stream. Main stream is always official.',
)

export type StreamIsMainSchema = typeof StreamIsMainSchema.infer

export const StreamIsOfficialSchema = type('boolean').describe(
  'Whether it is an official broadcast.',
)

export type StreamIsOfficialSchema = typeof StreamIsOfficialSchema.infer

export const StreamURLSchema = type('string.url').describe('URL to the stream on host website.')

export type StreamURLSchema = typeof StreamURLSchema.infer

export const StreamSchema = type({
  embed_url: type(StreamEmbedURLSchema).or('null'),
  language: StreamLanguageSchema,
  main: StreamIsMainSchema,
  official: StreamIsOfficialSchema,
  raw_url: StreamURLSchema,
  '+': 'reject',
})

export type StreamSchema = typeof StreamSchema.infer

export const StreamsListSchema = type(StreamSchema).array()

export type StreamsListSchema = typeof StreamsListSchema.infer

export const TournamentBeginAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type TournamentBeginAtSchema = typeof TournamentBeginAtSchema.infer

export const TournamentEndAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type TournamentEndAtSchema = typeof TournamentEndAtSchema.infer

export const TournamentLiveSupportedSchema = type('boolean').describe('Whether live is supported')

export type TournamentLiveSupportedSchema = typeof TournamentLiveSupportedSchema.infer

export const TournamentModifiedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type TournamentModifiedAtSchema = typeof TournamentModifiedAtSchema.infer

export const TournamentNameSchema = type('string')

export type TournamentNameSchema = typeof TournamentNameSchema.infer

export const TournamentPrizepoolSchema = type('string')

export type TournamentPrizepoolSchema = typeof TournamentPrizepoolSchema.infer

export const TournamentSlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type TournamentSlugSchema = typeof TournamentSlugSchema.infer

export const BaseTournamentSchema = type({
  begin_at: type(TournamentBeginAtSchema).or('null'),
  end_at: type(TournamentEndAtSchema).or('null'),
  id: TournamentIDSchema,
  league_id: LeagueIDSchema,
  live_supported: TournamentLiveSupportedSchema,
  modified_at: TournamentModifiedAtSchema,
  name: TournamentNameSchema,
  prizepool: type(TournamentPrizepoolSchema).or('null'),
  serie_id: SerieIDSchema,
  slug: TournamentSlugSchema,
  winner_id: type(OpponentIDSchema).or('null'),
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type BaseTournamentSchema = typeof BaseTournamentSchema.infer

export const CurrentVideogameSchema = type('unknown')

export type CurrentVideogameSchema = typeof CurrentVideogameSchema.infer

export const VideogameVersionIsCurrentSchema = type('boolean').describe(
  'Whether this videogame version is current',
)

export type VideogameVersionIsCurrentSchema = typeof VideogameVersionIsCurrentSchema.infer

export const ShortVideogameVersionSchema = type({
  current: VideogameVersionIsCurrentSchema,
  name: VideogameVersionSchema,
  '+': 'reject',
})

export type ShortVideogameVersionSchema = typeof ShortVideogameVersionSchema.infer

export const MatchSchema = type({
  begin_at: type(MatchBeginAtSchema).or('null'),
  detailed_stats: MatchDetailedStatsSchema,
  draw: MatchIsDrawSchema,
  end_at: type(MatchEndAtSchema).or('null'),
  forfeit: MatchIsForfeitSchema,
  game_advantage: type(OpponentIDSchema).or('null'),
  games: GamesSchema,
  id: MatchIDSchema,
  league: BaseLeagueSchema,
  league_id: LeagueIDSchema,
  live: MatchLiveSchema,
  live_embed_url: type(MatchEmbedLiveVideoURLDeprecatedSchema).or('null'),
  match_type: MatchTypeSchema,
  modified_at: MatchModifiedAtSchema,
  name: MatchNameSchema,
  number_of_games: GameCountSchema,
  official_stream_url: type(MatchOfficialStreamURLSchema).or('null'),
  opponents: OpponentsSchema,
  original_scheduled_at: type(MatchOriginalScheduledAtSchema).or('null'),
  rescheduled: type(MatchIsRescheduledSchema).or('null'),
  results: MatchResultsSchema,
  scheduled_at: type(MatchScheduledAtSchema).or('null'),
  serie: BaseSerieSchema,
  serie_id: SerieIDSchema,
  slug: type(MatchSlugSchema).or('null'),
  status: MatchStatusSchema,
  streams: MatchLocalizedStreamsSchema,
  streams_list: StreamsListSchema,
  tournament: BaseTournamentSchema,
  tournament_id: TournamentIDSchema,
  videogame: CurrentVideogameSchema,
  videogame_version: type(ShortVideogameVersionSchema).or('null'),
  winner: type(BaseOpponentSchema).or('null'),
  winner_id: type(OpponentIDSchema).or('null'),
  '+': 'reject',
})

export type MatchSchema = typeof MatchSchema.infer

export const IncidentOfTypeMatchSchema = type({
  change_type: IncidentChangeTypeSchema,
  id: IncidentIDSchema,
  modified_at: IncidentModifiedAtSchema,
  object: MatchSchema,
  type: "'match'",
  '+': 'reject',
}).describe('An added or changed match')

export type IncidentOfTypeMatchSchema = typeof IncidentOfTypeMatchSchema.infer

export const PlayerSchema = type({
  'birth_year?': type(PlayerBirthYearSchema).or('null'),
  'birthday?': type(PlayerBirthdaySchema).or('null'),
  current_team: type(BaseTeamSchema).or('null'),
  current_videogame: type(CurrentVideogameSchema).or('null'),
  first_name: type(PlayerFirstNameSchema).or('null'),
  hometown: type(PlayerHometownSchema).or('null'),
  id: PlayerIDSchema,
  image_url: type(PlayerImageURLSchema).or('null'),
  last_name: type(PlayerLastNameSchema).or('null'),
  name: PlayerNameSchema,
  nationality: type(PlayerNationalitySchema).or('null'),
  role: type(PlayerRoleSlugSchema).or('null'),
  slug: type(PlayerSlugSchema).or('null'),
  '+': 'reject',
})

export type PlayerSchema = typeof PlayerSchema.infer

export const IncidentOfTypePlayerSchema = type({
  change_type: IncidentChangeTypeSchema,
  id: IncidentIDSchema,
  modified_at: IncidentModifiedAtSchema,
  object: PlayerSchema,
  type: "'player'",
  '+': 'reject',
}).describe('An added or changed player')

export type IncidentOfTypePlayerSchema = typeof IncidentOfTypePlayerSchema.infer

export const BaseTournamentsSchema = type(BaseTournamentSchema).array()

export type BaseTournamentsSchema = typeof BaseTournamentsSchema.infer

export const VideogameTitleIDSchema = type('number.integer >= 1')

export type VideogameTitleIDSchema = typeof VideogameTitleIDSchema.infer

export const VideogameTitleNameSchema = type('string')

export type VideogameTitleNameSchema = typeof VideogameTitleNameSchema.infer

export const VideogameIDSchema = type('1 | 3 | 4 | 14 | 20 | 22 | 23 | 24 | 25 | 26').describe(
  'A videogame ID',
)

export type VideogameIDSchema = typeof VideogameIDSchema.infer

export const VideogameTitleSchema = type({
  id: VideogameTitleIDSchema,
  name: VideogameTitleNameSchema,
  videogame_id: VideogameIDSchema,
  '+': 'reject',
})

export type VideogameTitleSchema = typeof VideogameTitleSchema.infer

export const SerieSchema = type({
  begin_at: type(SerieBeginAtSchema).or('null'),
  description: type(SerieDescriptionSchema).or('null'),
  end_at: type(SerieEndAtSchema).or('null'),
  full_name: SerieFullNameSchema,
  id: SerieIDSchema,
  league: BaseLeagueSchema,
  league_id: LeagueIDSchema,
  modified_at: SerieModifiedAtSchema,
  name: type(SerieNameSchema).or('null'),
  season: type(SerieSeasonSchema).or('null'),
  slug: SerieSlugSchema,
  tier: type(SerieTierSchema).or('null'),
  tournaments: BaseTournamentsSchema,
  videogame: CurrentVideogameSchema,
  videogame_title: type(VideogameTitleSchema).or('null'),
  winner_id: type(OpponentIDSchema).or('null'),
  winner_type: type(OpponentTypeSchema).or('null'),
  year: SerieYearSchema,
  '+': 'reject',
}).describe('A serie, an occurrence of a league event')

export type SerieSchema = typeof SerieSchema.infer

export const IncidentOfTypeSerieSchema = type({
  change_type: IncidentChangeTypeSchema,
  id: IncidentIDSchema,
  modified_at: IncidentModifiedAtSchema,
  object: SerieSchema,
  type: "'serie'",
  '+': 'reject',
}).describe('An added or changed serie')

export type IncidentOfTypeSerieSchema = typeof IncidentOfTypeSerieSchema.infer

export const BasePlayersSchema = type(BasePlayerSchema).array()

export type BasePlayersSchema = typeof BasePlayersSchema.infer

export const TeamSchema = type({
  acronym: type(TeamAcronymSchema).or('null'),
  current_videogame: type(CurrentVideogameSchema).or('null'),
  id: TeamIDSchema,
  image_url: type(TeamImageURLSchema).or('null'),
  location: type(TeamLocationSchema).or('null'),
  modified_at: TeamModifiedAtSchema,
  name: TeamNameSchema,
  players: BasePlayersSchema,
  slug: type(TeamSlugSchema).or('null'),
  '+': 'reject',
})

export type TeamSchema = typeof TeamSchema.infer

export const IncidentOfTypeTeamSchema = type({
  change_type: IncidentChangeTypeSchema,
  id: IncidentIDSchema,
  modified_at: IncidentModifiedAtSchema,
  object: TeamSchema,
  type: "'team'",
  '+': 'reject',
}).describe('An added or changed team')

export type IncidentOfTypeTeamSchema = typeof IncidentOfTypeTeamSchema.infer

export const TournamentRosterItemSchema = type({
  players: BasePlayersSchema,
  team: BaseTeamSchema,
  '+': 'reject',
})

export type TournamentRosterItemSchema = typeof TournamentRosterItemSchema.infer

export const TournamentRosterItemsSchema = type(TournamentRosterItemSchema).array()

export type TournamentRosterItemsSchema = typeof TournamentRosterItemsSchema.infer

export const BaseMatchSchema = type({
  begin_at: type(MatchBeginAtSchema).or('null'),
  detailed_stats: MatchDetailedStatsSchema,
  draw: MatchIsDrawSchema,
  end_at: type(MatchEndAtSchema).or('null'),
  forfeit: MatchIsForfeitSchema,
  game_advantage: type(OpponentIDSchema).or('null'),
  id: MatchIDSchema,
  live: MatchLiveSchema,
  live_embed_url: type(MatchEmbedLiveVideoURLDeprecatedSchema).or('null'),
  match_type: MatchTypeSchema,
  modified_at: MatchModifiedAtSchema,
  name: MatchNameSchema,
  number_of_games: GameCountSchema,
  official_stream_url: type(MatchOfficialStreamURLSchema).or('null'),
  original_scheduled_at: type(MatchOriginalScheduledAtSchema).or('null'),
  rescheduled: type(MatchIsRescheduledSchema).or('null'),
  scheduled_at: type(MatchScheduledAtSchema).or('null'),
  slug: type(MatchSlugSchema).or('null'),
  status: MatchStatusSchema,
  streams: MatchLocalizedStreamsSchema,
  streams_list: StreamsListSchema,
  tournament_id: TournamentIDSchema,
  winner_id: type(OpponentIDSchema).or('null'),
  '+': 'reject',
})

export type BaseMatchSchema = typeof BaseMatchSchema.infer

export const BaseMatchesSchema = type(BaseMatchSchema).array()

export type BaseMatchesSchema = typeof BaseMatchesSchema.infer

export const BaseTeamsSchema = type(BaseTeamSchema).array()

export type BaseTeamsSchema = typeof BaseTeamsSchema.infer

export const TournamentSchema = type({
  begin_at: type(TournamentBeginAtSchema).or('null'),
  end_at: type(TournamentEndAtSchema).or('null'),
  expected_roster: TournamentRosterItemsSchema,
  id: TournamentIDSchema,
  league: BaseLeagueSchema,
  league_id: LeagueIDSchema,
  live_supported: TournamentLiveSupportedSchema,
  matches: BaseMatchesSchema,
  modified_at: TournamentModifiedAtSchema,
  name: TournamentNameSchema,
  prizepool: type(TournamentPrizepoolSchema).or('null'),
  serie: BaseSerieSchema,
  serie_id: SerieIDSchema,
  slug: TournamentSlugSchema,
  teams: BaseTeamsSchema,
  videogame: CurrentVideogameSchema,
  winner_id: type(OpponentIDSchema).or('null'),
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type TournamentSchema = typeof TournamentSchema.infer

export const IncidentOfTypeTournamentSchema = type({
  change_type: IncidentChangeTypeSchema,
  id: IncidentIDSchema,
  modified_at: IncidentModifiedAtSchema,
  object: TournamentSchema,
  type: "'tournament'",
  '+': 'reject',
}).describe('An added or changed tournament')

export type IncidentOfTypeTournamentSchema = typeof IncidentOfTypeTournamentSchema.infer

export const NonDeletionIncidentSchema = type(
  type(
    type(
      type(type(IncidentOfTypeLeagueSchema).or(IncidentOfTypeMatchSchema)).or(
        IncidentOfTypePlayerSchema,
      ),
    ).or(IncidentOfTypeSerieSchema),
  ).or(IncidentOfTypeTeamSchema),
).or(IncidentOfTypeTournamentSchema)

export type NonDeletionIncidentSchema = typeof NonDeletionIncidentSchema.infer

export const AdditionIncidentsSchema = type(NonDeletionIncidentSchema).array()

export type AdditionIncidentsSchema = typeof AdditionIncidentsSchema.infer

export const BettingBaseTournamentSchema = type({
  begin_at: type(TournamentBeginAtSchema).or('null'),
  end_at: type(TournamentEndAtSchema).or('null'),
  id: TournamentIDSchema,
  league_id: LeagueIDSchema,
  live_supported: TournamentLiveSupportedSchema,
  modified_at: TournamentModifiedAtSchema,
  name: TournamentNameSchema,
  prizepool: type(TournamentPrizepoolSchema).or('null'),
  slug: TournamentSlugSchema,
  winner_id: type(OpponentIDSchema).or('null'),
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type BettingBaseTournamentSchema = typeof BettingBaseTournamentSchema.infer

export const CSGOOutcomeSchema = type(
  "'defused' | 'eliminated' | 'exploded' | 'planted_eliminated' | 'timeout'",
)

export type CSGOOutcomeSchema = typeof CSGOOutcomeSchema.infer

export const CSGORoundIDSchema = type('number.integer >= 1')

export type CSGORoundIDSchema = typeof CSGORoundIDSchema.infer

export const CSGOIsTerroristSchema = type('boolean').describe(
  'For Counter Strike: Global Offensive: whether team is on T side',
)

export type CSGOIsTerroristSchema = typeof CSGOIsTerroristSchema.infer

export const CSGOIsRoundWinnerSchema = type('boolean').describe(
  'For Counter Strike: Global Offensive: whether team has won the round',
)

export type CSGOIsRoundWinnerSchema = typeof CSGOIsRoundWinnerSchema.infer

export const BettingCSGOGameRoundTeamSchema = type({
  outcome: CSGOOutcomeSchema,
  round: CSGORoundIDSchema,
  team_id: TeamIDSchema,
  terrorist: CSGOIsTerroristSchema,
  winner: CSGOIsRoundWinnerSchema,
  '+': 'reject',
}).describe("Team's data for a Round")

export type BettingCSGOGameRoundTeamSchema = typeof BettingCSGOGameRoundTeamSchema.infer

export const BettingCSGOGameRoundTeamsSchema = type(BettingCSGOGameRoundTeamSchema).array()

export type BettingCSGOGameRoundTeamsSchema = typeof BettingCSGOGameRoundTeamsSchema.infer

export const BettingGameRoundTeamsSchema = BettingCSGOGameRoundTeamsSchema

export type BettingGameRoundTeamsSchema = typeof BettingGameRoundTeamsSchema.infer

export const CSGOMapIDSchema = type('number.integer >= 1')

export type CSGOMapIDSchema = typeof CSGOMapIDSchema.infer

export const CSGOMapImageURLSchema = type('string.url')

export type CSGOMapImageURLSchema = typeof CSGOMapImageURLSchema.infer

export const CSGOMapNameSchema = type('string')

export type CSGOMapNameSchema = typeof CSGOMapNameSchema.infer

export const CSGOMapSchema = type({
  id: CSGOMapIDSchema,
  image_url: type(CSGOMapImageURLSchema).or('null'),
  name: CSGOMapNameSchema,
  '+': 'reject',
})

export type CSGOMapSchema = typeof CSGOMapSchema.infer

export const CSGONumberOfRoundsSchema = type('number.integer >= 0').describe(
  'For Counter Strike: Global Offensive: number of rounds for a game',
)

export type CSGONumberOfRoundsSchema = typeof CSGONumberOfRoundsSchema.infer

export const BettingCSGOGameSchema = type({
  begin_at: type(GameBeginAtSchema).or('null'),
  complete: GameCompleteSchema,
  detailed_stats: GameDetailedStatsSchema,
  end_at: type(GameEndAtSchema).or('null'),
  finished: GameIsFinishedSchema,
  forfeit: GameIsForfeitSchema,
  game_round_teams: type(BettingGameRoundTeamsSchema).or('null'),
  id: CSGOGameIDSchema,
  length: type(GameLengthSchema).or('null'),
  map: type(CSGOMapSchema).or('null'),
  match_id: MatchIDSchema,
  number_of_rounds: type(CSGONumberOfRoundsSchema).or('null'),
  position: GamePositionSchema,
  status: GameStatusSchema,
  video_url: type(GameVideoUrlSchema).or('null'),
  winner: GameWinnerSchema,
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type BettingCSGOGameSchema = typeof BettingCSGOGameSchema.infer

export const BettingDota2GameSchema = type({
  begin_at: type(GameBeginAtSchema).or('null'),
  complete: GameCompleteSchema,
  detailed_stats: GameDetailedStatsSchema,
  end_at: type(GameEndAtSchema).or('null'),
  finished: GameIsFinishedSchema,
  forfeit: GameIsForfeitSchema,
  id: Dota2GameIDSchema,
  length: type(GameLengthSchema).or('null'),
  match_id: MatchIDSchema,
  position: GamePositionSchema,
  status: GameStatusSchema,
  video_url: type(GameVideoUrlSchema).or('null'),
  winner: GameWinnerSchema,
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type BettingDota2GameSchema = typeof BettingDota2GameSchema.infer

export const LoLBaronKillsSchema = type('number.integer >= 0')

export type LoLBaronKillsSchema = typeof LoLBaronKillsSchema.infer

export const LoLTeamColorSchema = type("'blue' | 'red'")

export type LoLTeamColorSchema = typeof LoLTeamColorSchema.infer

export const LoLDragonKillsSchema = type('number.integer >= 0')

export type LoLDragonKillsSchema = typeof LoLDragonKillsSchema.infer

export const LoLTeamGotFirstBaronSchema = type('boolean').describe(
  'For League-of-Legends: whether team got first baron Nashor',
)

export type LoLTeamGotFirstBaronSchema = typeof LoLTeamGotFirstBaronSchema.infer

export const LoLTeamGotFirstBloodSchema = type('boolean').describe(
  'For League-of-Legends: whether team got first blood',
)

export type LoLTeamGotFirstBloodSchema = typeof LoLTeamGotFirstBloodSchema.infer

export const LoLTeamGotFirstDragonSchema = type('boolean').describe(
  'For League-of-Legends: whether team got first dragon',
)

export type LoLTeamGotFirstDragonSchema = typeof LoLTeamGotFirstDragonSchema.infer

export const LoLTeamGotFirstHeraldSchema = type('boolean').describe(
  'For League-of-Legends: whether team got first herald',
)

export type LoLTeamGotFirstHeraldSchema = typeof LoLTeamGotFirstHeraldSchema.infer

export const LoLTeamGotFirstInhibitorSchema = type('boolean').describe(
  'For League-of-Legends: whether team got first inhibitor',
)

export type LoLTeamGotFirstInhibitorSchema = typeof LoLTeamGotFirstInhibitorSchema.infer

export const LoLTeamGotFirstTowerSchema = type('boolean').describe(
  'For League-of-Legends: whether team got first tower',
)

export type LoLTeamGotFirstTowerSchema = typeof LoLTeamGotFirstTowerSchema.infer

export const LoLGoldSchema = type('number.integer >= 0')

export type LoLGoldSchema = typeof LoLGoldSchema.infer

export const LoLHeraldKillsSchema = type('number.integer >= 0')

export type LoLHeraldKillsSchema = typeof LoLHeraldKillsSchema.infer

export const LoLInhibitorKillsSchema = type('number.integer >= 0')

export type LoLInhibitorKillsSchema = typeof LoLInhibitorKillsSchema.infer

export const LoLTeamKillsSchema = type('number.integer >= 0')

export type LoLTeamKillsSchema = typeof LoLTeamKillsSchema.infer

export const LoLTowerKillsSchema = type('number.integer >= 0')

export type LoLTowerKillsSchema = typeof LoLTowerKillsSchema.infer

export const BettingLoLGameTeamSchema = type({
  baron_kills: type(LoLBaronKillsSchema).or('null'),
  color: LoLTeamColorSchema,
  dragon_kills: type(LoLDragonKillsSchema).or('null'),
  first_baron: type(LoLTeamGotFirstBaronSchema).or('null'),
  first_blood: type(LoLTeamGotFirstBloodSchema).or('null'),
  first_dragon: type(LoLTeamGotFirstDragonSchema).or('null'),
  first_herald: type(LoLTeamGotFirstHeraldSchema).or('null'),
  first_inhibitor: type(LoLTeamGotFirstInhibitorSchema).or('null'),
  first_tower: type(LoLTeamGotFirstTowerSchema).or('null'),
  gold_earned: type(LoLGoldSchema).or('null'),
  herald_kill: type(LoLHeraldKillsSchema).or('null'),
  inhibitor_kills: type(LoLInhibitorKillsSchema).or('null'),
  team_id: TeamIDSchema,
  team_kills: type(LoLTeamKillsSchema).or('null'),
  tower_kills: type(LoLTowerKillsSchema).or('null'),
  '+': 'reject',
}).describe("Team's data for a Game")

export type BettingLoLGameTeamSchema = typeof BettingLoLGameTeamSchema.infer

export const BettingLoLGameTeamsSchema = type(BettingLoLGameTeamSchema).array()

export type BettingLoLGameTeamsSchema = typeof BettingLoLGameTeamsSchema.infer

export const BettingGameTeamsSchema = BettingLoLGameTeamsSchema

export type BettingGameTeamsSchema = typeof BettingGameTeamsSchema.infer

export const BettingLoLGameSchema = type({
  begin_at: type(GameBeginAtSchema).or('null'),
  complete: GameCompleteSchema,
  detailed_stats: GameDetailedStatsSchema,
  end_at: type(GameEndAtSchema).or('null'),
  finished: GameIsFinishedSchema,
  forfeit: GameIsForfeitSchema,
  game_teams: type(BettingGameTeamsSchema).or('null'),
  id: LoLGameIDSchema,
  length: type(GameLengthSchema).or('null'),
  match_id: MatchIDSchema,
  position: GamePositionSchema,
  status: GameStatusSchema,
  video_url: type(GameVideoUrlSchema).or('null'),
  winner: GameWinnerSchema,
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type BettingLoLGameSchema = typeof BettingLoLGameSchema.infer

export const BettingOwGameSchema = type({
  begin_at: type(GameBeginAtSchema).or('null'),
  complete: GameCompleteSchema,
  detailed_stats: GameDetailedStatsSchema,
  end_at: type(GameEndAtSchema).or('null'),
  finished: GameIsFinishedSchema,
  forfeit: GameIsForfeitSchema,
  id: OwGameIDSchema,
  length: type(GameLengthSchema).or('null'),
  match_id: MatchIDSchema,
  position: GamePositionSchema,
  status: GameStatusSchema,
  video_url: type(GameVideoUrlSchema).or('null'),
  winner: GameWinnerSchema,
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type BettingOwGameSchema = typeof BettingOwGameSchema.infer

export const BettingPUBGGameSchema = type({
  begin_at: type(GameBeginAtSchema).or('null'),
  complete: GameCompleteSchema,
  detailed_stats: GameDetailedStatsSchema,
  end_at: type(GameEndAtSchema).or('null'),
  finished: GameIsFinishedSchema,
  forfeit: GameIsForfeitSchema,
  id: PUBGGameIDSchema,
  length: type(GameLengthSchema).or('null'),
  match_id: MatchIDSchema,
  position: GamePositionSchema,
  status: GameStatusSchema,
  video_url: type(GameVideoUrlSchema).or('null'),
  winner: GameWinnerSchema,
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type BettingPUBGGameSchema = typeof BettingPUBGGameSchema.infer

export const BettingGameSchema = type(
  type(type(type(BettingCSGOGameSchema).or(BettingDota2GameSchema)).or(BettingLoLGameSchema)).or(
    BettingOwGameSchema,
  ),
).or(BettingPUBGGameSchema)

export type BettingGameSchema = typeof BettingGameSchema.infer

export const BettingGamesSchema = type(BettingGameSchema).array()

export type BettingGamesSchema = typeof BettingGamesSchema.infer

export const BlueprintIDSchema = type('number.integer >= 1')

export type BlueprintIDSchema = typeof BlueprintIDSchema.infer

export const BlueprintNameSchema = type('string')

export type BlueprintNameSchema = typeof BlueprintNameSchema.infer

export const BettingGroupSchema = type({
  id: BlueprintIDSchema,
  name: BlueprintNameSchema,
  '+': 'reject',
})

export type BettingGroupSchema = typeof BettingGroupSchema.infer

export const LeagueVideogameFortniteSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '21',
  name: "'Fortnite'",
  slug: "'fortnite'",
  '+': 'reject',
})

export type LeagueVideogameFortniteSchema = typeof LeagueVideogameFortniteSchema.infer

export const BettingLeagueVideogameSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(type(LeagueVideogameLoLSchema).or(LeagueVideogameCSGOSchema)).or(
                  LeagueVideogameDota2Schema,
                ),
              ).or(LeagueVideogameOverwatchSchema),
            ).or(LeagueVideogamePUBGSchema),
          ).or(LeagueVideogameFortniteSchema),
        ).or(LeagueVideogameRocketLeagueSchema),
      ).or(LeagueVideogameCodmwSchema),
    ).or(LeagueVideogameR6siegeSchema),
  ).or(LeagueVideogameFifaSchema),
).or(LeagueVideogameValorantSchema)

export type BettingLeagueVideogameSchema = typeof BettingLeagueVideogameSchema.infer

export const BettingLeagueSchema = type({
  id: LeagueIDSchema,
  image_url: type(LeagueImageURLSchema).or('null'),
  modified_at: LeagueModifiedAtSchema,
  name: LeagueNameSchema,
  series: BaseSeriesSchema,
  slug: LeagueSlugSchema,
  url: type(LeagueURLSchema).or('null'),
  videogame: BettingLeagueVideogameSchema,
  '+': 'reject',
})

export type BettingLeagueSchema = typeof BettingLeagueSchema.infer

export const BettingLeaguesSchema = type(BettingLeagueSchema).array()

export type BettingLeaguesSchema = typeof BettingLeaguesSchema.infer

export const BlueprintSchema = type({
  id: BlueprintIDSchema,
  name: BlueprintNameSchema,
  '+': 'reject',
})

export type BlueprintSchema = typeof BlueprintSchema.infer

export const MatchBookableSchema = type('boolean').describe('Whether match can be booked')

export type MatchBookableSchema = typeof MatchBookableSchema.infer

export const MatchBookedSchema = type('boolean').describe('Whether match has been booked')

export type MatchBookedSchema = typeof MatchBookedSchema.infer

export const MatchLiveAvailableSchema = type('boolean').describe('Whether live is available')

export type MatchLiveAvailableSchema = typeof MatchLiveAvailableSchema.infer

export const MarketsCreatedSchema = type('boolean').describe('Whether markets has been created')

export type MarketsCreatedSchema = typeof MarketsCreatedSchema.infer

export const MarketsUpdatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type MarketsUpdatedAtSchema = typeof MarketsUpdatedAtSchema.infer

export const MatchPandaScoreReviewedSchema = type('boolean').describe(
  'Whether PandaScore reviewed the match',
)

export type MatchPandaScoreReviewedSchema = typeof MatchPandaScoreReviewedSchema.infer

export const MatchSettledSchema = type('boolean').describe('Whether match has been settled')

export type MatchSettledSchema = typeof MatchSettledSchema.infer

export const BettingMetadataSchema = type({
  betting_group: type(BettingGroupSchema).or('null'),
  blueprint: type(BlueprintSchema).or('null'),
  bookable: MatchBookableSchema,
  booked: MatchBookedSchema,
  live_available: MatchLiveAvailableSchema,
  markets_created: MarketsCreatedSchema,
  markets_updated_at: MarketsUpdatedAtSchema,
  pandascore_reviewed: MatchPandaScoreReviewedSchema,
  settled: MatchSettledSchema,
  '+': 'reject',
})

export type BettingMetadataSchema = typeof BettingMetadataSchema.infer

export const BettingSerieSchema = type({
  begin_at: type(SerieBeginAtSchema).or('null'),
  description: type(SerieDescriptionSchema).or('null'),
  end_at: type(SerieEndAtSchema).or('null'),
  full_name: SerieFullNameSchema,
  id: SerieIDSchema,
  league_id: LeagueIDSchema,
  league_image_url: type(LeagueImageURLSchema).or('null'),
  league_name: LeagueNameSchema,
  modified_at: SerieModifiedAtSchema,
  name: type(SerieNameSchema).or('null'),
  season: type(SerieSeasonSchema).or('null'),
  slug: SerieSlugSchema,
  tier: type(SerieTierSchema).or('null'),
  videogame: CurrentVideogameSchema,
  winner_id: type(OpponentIDSchema).or('null'),
  winner_type: type(OpponentTypeSchema).or('null'),
  year: SerieYearSchema,
  '+': 'reject',
})

export type BettingSerieSchema = typeof BettingSerieSchema.infer

export const BettingMatchStatusSchema = type(
  "'canceled' | 'finished' | 'live' | 'not_booked' | 'pending' | 'postponed' | 'pre_match' | 'settled'",
)

export type BettingMatchStatusSchema = typeof BettingMatchStatusSchema.infer

export const BettingMatchSchema = type({
  begin_at: type(MatchBeginAtSchema).or('null'),
  betting_metadata: BettingMetadataSchema,
  detailed_stats: MatchDetailedStatsSchema,
  draw: MatchIsDrawSchema,
  end_at: type(MatchEndAtSchema).or('null'),
  forfeit: MatchIsForfeitSchema,
  game_advantage: type(OpponentIDSchema).or('null'),
  games: BettingGamesSchema,
  id: MatchIDSchema,
  league: type(BettingLeagueSchema).or('null'),
  league_id: LeagueIDSchema,
  live: MatchLiveSchema,
  live_embed_url: type(MatchEmbedLiveVideoURLDeprecatedSchema).or('null'),
  match_type: MatchTypeSchema,
  modified_at: MatchModifiedAtSchema,
  name: MatchNameSchema,
  number_of_games: GameCountSchema,
  official_stream_url: type(MatchOfficialStreamURLSchema).or('null'),
  opponents: OpponentsSchema,
  original_scheduled_at: type(MatchOriginalScheduledAtSchema).or('null'),
  rescheduled: type(MatchIsRescheduledSchema).or('null'),
  results: MatchResultsSchema,
  scheduled_at: type(MatchScheduledAtSchema).or('null'),
  serie: type(BettingSerieSchema).or('null'),
  serie_id: SerieIDSchema,
  slug: type(MatchSlugSchema).or('null'),
  status: BettingMatchStatusSchema,
  streams: MatchLocalizedStreamsSchema,
  streams_list: StreamsListSchema,
  tournament: BettingBaseTournamentSchema,
  tournament_id: TournamentIDSchema,
  videogame: CurrentVideogameSchema,
  videogame_version: type(ShortVideogameVersionSchema).or('null'),
  winner: type(BaseOpponentSchema).or('null'),
  winner_id: type(OpponentIDSchema).or('null'),
  '+': 'reject',
})

export type BettingMatchSchema = typeof BettingMatchSchema.infer

export const BettingMatchesSchema = type(BettingMatchSchema).array()

export type BettingMatchesSchema = typeof BettingMatchesSchema.infer

export const MarketIDSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type MarketIDSchema = typeof MarketIDSchema.infer

export const MarketLineSchema = type('string')

export type MarketLineSchema = typeof MarketLineSchema.infer

export const MarketMarginSchema = type('number >= 0')

export type MarketMarginSchema = typeof MarketMarginSchema.infer

export const MarketNameSchema = type('string')

export type MarketNameSchema = typeof MarketNameSchema.infer

export const SelectionLineSchema = type('string')

export type SelectionLineSchema = typeof SelectionLineSchema.infer

export const SelectionNameSchema = type('string')

export type SelectionNameSchema = typeof SelectionNameSchema.infer

export const SelectionPositionSchema = type('number.integer >= 0')

export type SelectionPositionSchema = typeof SelectionPositionSchema.infer

export const SelectionProbabilitySchema = type('number >= 0 & number <= 1')

export type SelectionProbabilitySchema = typeof SelectionProbabilitySchema.infer

export const SelectionProbabilityWithMarginSchema = type('number >= 0 & number <= 1')

export type SelectionProbabilityWithMarginSchema = typeof SelectionProbabilityWithMarginSchema.infer

export const SelectionResultSchema = type("'lose' | 'void' | 'win'")

export type SelectionResultSchema = typeof SelectionResultSchema.infer

export const SelectionTemplateSchema = type('string')

export type SelectionTemplateSchema = typeof SelectionTemplateSchema.infer

export const MarketSelectionSchema = type({
  line: type(SelectionLineSchema).or('null'),
  name: SelectionNameSchema,
  participant_id: type(OpponentIDSchema).or('null'),
  participant_type: type(OpponentTypeSchema).or('null'),
  position: SelectionPositionSchema,
  probability: SelectionProbabilitySchema,
  probability_with_margin: SelectionProbabilityWithMarginSchema,
  result: type(SelectionResultSchema).or('null'),
  template: SelectionTemplateSchema,
  '+': 'reject',
})

export type MarketSelectionSchema = typeof MarketSelectionSchema.infer

export const MarketSelectionsSchema = type(MarketSelectionSchema).array()

export type MarketSelectionsSchema = typeof MarketSelectionsSchema.infer

export const MarketStatusSchema = type("'deactivated' | 'new' | 'settled' | 'suspended'")

export type MarketStatusSchema = typeof MarketStatusSchema.infer

export const MarketTemplateSchema = type('string')

export type MarketTemplateSchema = typeof MarketTemplateSchema.infer

export const MarketSchema = type({
  id: MarketIDSchema,
  line: type(MarketLineSchema).or('null'),
  margin: MarketMarginSchema,
  name: MarketNameSchema,
  participant_id: type(OpponentIDSchema).or('null'),
  participant_type: type(OpponentTypeSchema).or('null'),
  selections: MarketSelectionsSchema,
  status: MarketStatusSchema,
  template: MarketTemplateSchema,
  '+': 'reject',
})

export type MarketSchema = typeof MarketSchema.infer

export const MarketsSchema = type(MarketSchema).array()

export type MarketsSchema = typeof MarketsSchema.infer

export const MatchMarketGameSchema = type({
  id: GameIDSchema,
  markets: MarketsSchema,
  '+': 'reject',
})

export type MatchMarketGameSchema = typeof MatchMarketGameSchema.infer

export const MatchMarketGamesSchema = type(MatchMarketGameSchema).array()

export type MatchMarketGamesSchema = typeof MatchMarketGamesSchema.infer

export const MatchMarketsSchema = type({
  games: MatchMarketGamesSchema,
  id: MatchIDSchema,
  markets: MarketsSchema,
  '+': 'reject',
})

export type MatchMarketsSchema = typeof MatchMarketsSchema.infer

export const BettingMatchesMarketsSchema = type(MatchMarketsSchema).array()

export type BettingMatchesMarketsSchema = typeof BettingMatchesMarketsSchema.infer

export const BettingSeriesSchema = type(BettingSerieSchema).array()

export type BettingSeriesSchema = typeof BettingSeriesSchema.infer

export const BettingTournamentSchema = type({
  begin_at: type(TournamentBeginAtSchema).or('null'),
  end_at: type(TournamentEndAtSchema).or('null'),
  id: TournamentIDSchema,
  live_supported: TournamentLiveSupportedSchema,
  modified_at: TournamentModifiedAtSchema,
  name: TournamentNameSchema,
  prizepool: type(TournamentPrizepoolSchema).or('null'),
  serie_id: SerieIDSchema,
  slug: TournamentSlugSchema,
  videogame: CurrentVideogameSchema,
  winner_id: type(OpponentIDSchema).or('null'),
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type BettingTournamentSchema = typeof BettingTournamentSchema.infer

export const BettingTournamentsSchema = type(BettingTournamentSchema).array()

export type BettingTournamentsSchema = typeof BettingTournamentsSchema.infer

export const PreviousMatchTypeSchema = type("'loser' | 'winner'")

export type PreviousMatchTypeSchema = typeof PreviousMatchTypeSchema.infer

export const PreviousMatchSchema = type({
  match_id: MatchIDSchema,
  type: PreviousMatchTypeSchema,
  '+': 'reject',
})

export type PreviousMatchSchema = typeof PreviousMatchSchema.infer

export const PreviousMatchesSchema = type(PreviousMatchSchema).array()

export type PreviousMatchesSchema = typeof PreviousMatchesSchema.infer

export const BracketSchema = type({
  begin_at: type(MatchBeginAtSchema).or('null'),
  detailed_stats: MatchDetailedStatsSchema,
  draw: MatchIsDrawSchema,
  end_at: type(MatchEndAtSchema).or('null'),
  forfeit: MatchIsForfeitSchema,
  game_advantage: type(OpponentIDSchema).or('null'),
  games: GamesSchema,
  id: MatchIDSchema,
  live: MatchLiveSchema,
  live_embed_url: type(MatchEmbedLiveVideoURLDeprecatedSchema).or('null'),
  match_type: MatchTypeSchema,
  modified_at: MatchModifiedAtSchema,
  name: MatchNameSchema,
  number_of_games: GameCountSchema,
  official_stream_url: type(MatchOfficialStreamURLSchema).or('null'),
  opponents: OpponentsSchema,
  original_scheduled_at: type(MatchOriginalScheduledAtSchema).or('null'),
  previous_matches: PreviousMatchesSchema,
  scheduled_at: type(MatchScheduledAtSchema).or('null'),
  slug: type(MatchSlugSchema).or('null'),
  status: MatchStatusSchema,
  streams: MatchLocalizedStreamsSchema,
  streams_list: StreamsListSchema,
  tournament_id: TournamentIDSchema,
  winner_id: type(OpponentIDSchema).or('null'),
  '+': 'reject',
})

export type BracketSchema = typeof BracketSchema.infer

export const StandingRankSchema = type('number.integer >= 0')

export type StandingRankSchema = typeof StandingRankSchema.infer

export const BracketStandingSchema = type({
  last_match: BaseMatchSchema,
  rank: StandingRankSchema,
  team: BaseTeamSchema,
  '+': 'reject',
})

export type BracketStandingSchema = typeof BracketStandingSchema.infer

export const BracketsSchema = type(BracketSchema).array()

export type BracketsSchema = typeof BracketsSchema.infer

export const CSGOWeaponIDSchema = type('number.integer >= 1')

export type CSGOWeaponIDSchema = typeof CSGOWeaponIDSchema.infer

export const CSGOWeaponSlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type CSGOWeaponSlugSchema = typeof CSGOWeaponSlugSchema.infer

export const CSGOWeaponIDOrSlugSchema = type(CSGOWeaponIDSchema)
  .or(CSGOWeaponSlugSchema)
  .describe('For Counter Strike: Global Offensive: a weapon ID or slug')

export type CSGOWeaponIDOrSlugSchema = typeof CSGOWeaponIDOrSlugSchema.infer

export const DeletionIncidentChangeTypeSchema = type("'deletion'")

export type DeletionIncidentChangeTypeSchema = typeof DeletionIncidentChangeTypeSchema.infer

export const IncidentDeletedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type IncidentDeletedAtSchema = typeof IncidentDeletedAtSchema.infer

export const IncidentDeletionReasonReplacedSchema = type('string')
  .and(/^Replaced by (serie|tournament) [0-9]+$/)
  .describe('The entity has been replaced with another one of another type.')

export type IncidentDeletionReasonReplacedSchema = typeof IncidentDeletionReasonReplacedSchema.infer

export const IncidentDeletionReasonMergedSchema = type('string')
  .and(/^Merged with [0-9]+$/)
  .describe('The entity has been merged with another one of the same type.')

export type IncidentDeletionReasonMergedSchema = typeof IncidentDeletionReasonMergedSchema.infer

export const IncidentDeletionReasonDeletedSchema = type("'Model deleted'").describe(
  'The entity no longer exists.',
)

export type IncidentDeletionReasonDeletedSchema = typeof IncidentDeletionReasonDeletedSchema.infer

export const IncidentDeletionReasonSchema = type(
  type(IncidentDeletionReasonReplacedSchema).or(IncidentDeletionReasonMergedSchema),
).or(IncidentDeletionReasonDeletedSchema)

export type IncidentDeletionReasonSchema = typeof IncidentDeletionReasonSchema.infer

export const DeletionObjectSchema = type({
  deleted_at: IncidentDeletedAtSchema,
  reason: IncidentDeletionReasonSchema,
  videogame_id: VideogameIDSchema,
  '+': 'reject',
})

export type DeletionObjectSchema = typeof DeletionObjectSchema.infer

export const IncidentTypeSchema = type(
  "'league' | 'match' | 'player' | 'serie' | 'team' | 'tournament'",
)

export type IncidentTypeSchema = typeof IncidentTypeSchema.infer

export const DeletionIncidentSchema = type({
  change_type: DeletionIncidentChangeTypeSchema,
  id: IncidentIDSchema,
  modified_at: IncidentModifiedAtSchema,
  object: DeletionObjectSchema,
  type: IncidentTypeSchema,
  '+': 'reject',
})

export type DeletionIncidentSchema = typeof DeletionIncidentSchema.infer

export const IncidentSchema = type(
  type(
    type(
      type(
        type(type(IncidentOfTypeLeagueSchema).or(IncidentOfTypeMatchSchema)).or(
          IncidentOfTypePlayerSchema,
        ),
      ).or(IncidentOfTypeSerieSchema),
    ).or(IncidentOfTypeTeamSchema),
  ).or(IncidentOfTypeTournamentSchema),
).or(DeletionIncidentSchema)

export type IncidentSchema = typeof IncidentSchema.infer

export const ChangeIncidentsSchema = type(IncidentSchema).array()

export type ChangeIncidentsSchema = typeof ChangeIncidentsSchema.infer

export const DeletionIncidentsSchema = type(DeletionIncidentSchema).array()

export type DeletionIncidentsSchema = typeof DeletionIncidentsSchema.infer

export const Dota2AbilityIDSchema = type('number.integer >= 1')

export type Dota2AbilityIDSchema = typeof Dota2AbilityIDSchema.infer

export const Dota2AbilitySlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type Dota2AbilitySlugSchema = typeof Dota2AbilitySlugSchema.infer

export const Dota2AbilityIDOrSlugSchema = type(Dota2AbilityIDSchema)
  .or(Dota2AbilitySlugSchema)
  .describe('For Dota 2: an ability ID or slug')

export type Dota2AbilityIDOrSlugSchema = typeof Dota2AbilityIDOrSlugSchema.infer

export const Dota2HeroIDSchema = type('number.integer >= 1')

export type Dota2HeroIDSchema = typeof Dota2HeroIDSchema.infer

export const Dota2HeroSlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type Dota2HeroSlugSchema = typeof Dota2HeroSlugSchema.infer

export const Dota2HeroIDOrSlugSchema = type(Dota2HeroIDSchema)
  .or(Dota2HeroSlugSchema)
  .describe('For Dota 2: a hero ID or slug')

export type Dota2HeroIDOrSlugSchema = typeof Dota2HeroIDOrSlugSchema.infer

export const Dota2ItemIDSchema = type('number.integer >= 1')

export type Dota2ItemIDSchema = typeof Dota2ItemIDSchema.infer

export const Dota2ItemSlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type Dota2ItemSlugSchema = typeof Dota2ItemSlugSchema.infer

export const Dota2ItemIDOrSlugSchema = type(Dota2ItemIDSchema)
  .or(Dota2ItemSlugSchema)
  .describe('For Dota 2: an item ID or slug')

export type Dota2ItemIDOrSlugSchema = typeof Dota2ItemIDOrSlugSchema.infer

export const EsportLoLSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '1',
  name: "'LoL'",
  series: BettingSeriesSchema,
  slug: "'league-of-legends'",
  '+': 'reject',
})

export type EsportLoLSchema = typeof EsportLoLSchema.infer

export const EsportCSGOSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '3',
  name: "'CS:GO'",
  series: BettingSeriesSchema,
  slug: "'cs-go'",
  '+': 'reject',
})

export type EsportCSGOSchema = typeof EsportCSGOSchema.infer

export const EsportDota2Schema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '4',
  name: "'Dota 2'",
  series: BettingSeriesSchema,
  slug: "'dota-2'",
  '+': 'reject',
})

export type EsportDota2Schema = typeof EsportDota2Schema.infer

export const EsportOverwatchSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '14',
  name: "'Overwatch'",
  series: BettingSeriesSchema,
  slug: "'ow'",
  '+': 'reject',
})

export type EsportOverwatchSchema = typeof EsportOverwatchSchema.infer

export const EsportPUBGSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '20',
  name: "'PUBG'",
  series: BettingSeriesSchema,
  slug: "'pubg'",
  '+': 'reject',
})

export type EsportPUBGSchema = typeof EsportPUBGSchema.infer

export const EsportFortniteSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '21',
  name: "'Fortnite'",
  series: BettingSeriesSchema,
  slug: "'fortnite'",
  '+': 'reject',
})

export type EsportFortniteSchema = typeof EsportFortniteSchema.infer

export const EsportRocketLeagueSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '22',
  name: "'Rocket League'",
  series: BettingSeriesSchema,
  slug: "'rl'",
  '+': 'reject',
})

export type EsportRocketLeagueSchema = typeof EsportRocketLeagueSchema.infer

export const EsportCodmwSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '23',
  name: "'Call of Duty'",
  series: BettingSeriesSchema,
  slug: "'cod-mw'",
  '+': 'reject',
})

export type EsportCodmwSchema = typeof EsportCodmwSchema.infer

export const EsportR6siegeSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '24',
  name: "'Rainbow 6 Siege'",
  series: BettingSeriesSchema,
  slug: "'r6-siege'",
  '+': 'reject',
})

export type EsportR6siegeSchema = typeof EsportR6siegeSchema.infer

export const EsportFifaSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '25',
  name: "'FIFA'",
  series: BettingSeriesSchema,
  slug: "'fifa'",
  '+': 'reject',
})

export type EsportFifaSchema = typeof EsportFifaSchema.infer

export const EsportValorantSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '26',
  name: "'Valorant'",
  series: BettingSeriesSchema,
  slug: "'valorant'",
  '+': 'reject',
})

export type EsportValorantSchema = typeof EsportValorantSchema.infer

export const EsportSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(type(EsportLoLSchema).or(EsportCSGOSchema)).or(EsportDota2Schema)).or(
                EsportOverwatchSchema,
              ),
            ).or(EsportPUBGSchema),
          ).or(EsportFortniteSchema),
        ).or(EsportRocketLeagueSchema),
      ).or(EsportCodmwSchema),
    ).or(EsportR6siegeSchema),
  ).or(EsportFifaSchema),
).or(EsportValorantSchema)

export type EsportSchema = typeof EsportSchema.infer

export const EsportsSchema = type(EsportSchema).array()

export type EsportsSchema = typeof EsportsSchema.infer

export const EventBeginAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type EventBeginAtSchema = typeof EventBeginAtSchema.infer

export const EventEndAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type EventEndAtSchema = typeof EventEndAtSchema.infer

export const EventIDSchema = type('number.integer >= 1')

export type EventIDSchema = typeof EventIDSchema.infer

export const EventIsActiveSchema = type('boolean').describe('Whether event is active')

export type EventIsActiveSchema = typeof EventIsActiveSchema.infer

export const EventStreamURLSchema = type('string.url')

export type EventStreamURLSchema = typeof EventStreamURLSchema.infer

export const StandingLossesSchema = type('number.integer >= 0')

export type StandingLossesSchema = typeof StandingLossesSchema.infer

export const StandingTiesSchema = type('number.integer >= 1').describe(
  'Only present if ties occured during the tournament',
)

export type StandingTiesSchema = typeof StandingTiesSchema.infer

export const MatchCountSchema = type('number.integer >= 0')

export type MatchCountSchema = typeof MatchCountSchema.infer

export const GroupStandingSchema = type({
  losses: StandingLossesSchema,
  rank: StandingRankSchema,
  team: BaseTeamSchema,
  'ties?': StandingTiesSchema,
  total: MatchCountSchema,
  wins: MatchCountSchema,
  '+': 'reject',
})

export type GroupStandingSchema = typeof GroupStandingSchema.infer

export const IncidentsSchema = type(IncidentSchema).array()

export type IncidentsSchema = typeof IncidentsSchema.infer

export const LeagueIDOrSlugSchema = type(LeagueIDSchema)
  .or(LeagueSlugSchema)
  .describe('A league ID or slug')

export type LeagueIDOrSlugSchema = typeof LeagueIDOrSlugSchema.infer

export const LeaguesSchema = type(LeagueSchema).array()

export type LeaguesSchema = typeof LeaguesSchema.infer

export const LiveBeginAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type LiveBeginAtSchema = typeof LiveBeginAtSchema.infer

export const LiveExpectedBeginAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type LiveExpectedBeginAtSchema = typeof LiveExpectedBeginAtSchema.infer

export const LiveLastActiveSchema = type('number.integer >= 0').describe(
  'Timestamp in milliseconds (since January 1, 1970 00:00:00 UTC)',
)

export type LiveLastActiveSchema = typeof LiveLastActiveSchema.infer

export const LiveIsOpenSchema = type('boolean').describe('Whether live is open')

export type LiveIsOpenSchema = typeof LiveIsOpenSchema.infer

export const LiveTypeSchema = type("'events' | 'frames'")

export type LiveTypeSchema = typeof LiveTypeSchema.infer

export const LiveUrlSchema = type('string.url')

export type LiveUrlSchema = typeof LiveUrlSchema.infer

export const LiveEndpointSchema = type({
  begin_at: type(LiveBeginAtSchema).or('null'),
  expected_begin_at: type(LiveExpectedBeginAtSchema).or('null'),
  last_active: type(LiveLastActiveSchema).or('null'),
  match_id: MatchIDSchema,
  open: LiveIsOpenSchema,
  type: LiveTypeSchema,
  url: LiveUrlSchema,
  '+': 'reject',
})

export type LiveEndpointSchema = typeof LiveEndpointSchema.infer

export const LiveEndpointsSchema = type(LiveEndpointSchema).array()

export type LiveEndpointsSchema = typeof LiveEndpointsSchema.infer

export const VideogameSlugSchema = type(
  "'cod-mw' | 'cs-go' | 'dota-2' | 'fifa' | 'league-of-legends' | 'ow' | 'pubg' | 'r6-siege' | 'rl' | 'valorant'",
).describe('A videogame slug')

export type VideogameSlugSchema = typeof VideogameSlugSchema.infer

export const LiveEventSchema = type({
  begin_at: type(EventBeginAtSchema).or('null'),
  end_at: type(EventEndAtSchema).or('null'),
  game: VideogameSlugSchema,
  id: EventIDSchema,
  is_active: EventIsActiveSchema,
  stream_url: type(EventStreamURLSchema).or('null'),
  tournament_id: TournamentIDSchema,
  '+': 'reject',
})

export type LiveEventSchema = typeof LiveEventSchema.infer

export const LiveSchema = type({
  endpoints: LiveEndpointsSchema,
  event: type(LiveEventSchema).or('null'),
  match: MatchSchema,
  '+': 'reject',
})

export type LiveSchema = typeof LiveSchema.infer

export const LivesSchema = type(LiveSchema).array()

export type LivesSchema = typeof LivesSchema.infer

export const LoLChampionIDSchema = type('number.integer >= 1')

export type LoLChampionIDSchema = typeof LoLChampionIDSchema.infer

export const LoLItemIDSchema = type('number.integer >= 1')

export type LoLItemIDSchema = typeof LoLItemIDSchema.infer

export const LoLMasteryIDSchema = type('number.integer >= 1')

export type LoLMasteryIDSchema = typeof LoLMasteryIDSchema.infer

export const LoLRuneIDSchema = type('number.integer >= 1')

export type LoLRuneIDSchema = typeof LoLRuneIDSchema.infer

export const LoLSpellIDSchema = type('number.integer >= 1')

export type LoLSpellIDSchema = typeof LoLSpellIDSchema.infer

export const LoLVersionNameSchema = type('number.integer >= 1')

export type LoLVersionNameSchema = typeof LoLVersionNameSchema.infer

export const MatchIDOrSlugSchema = type(MatchIDSchema)
  .or(MatchSlugSchema)
  .describe('A match ID or slug')

export type MatchIDOrSlugSchema = typeof MatchIDOrSlugSchema.infer

export const MatchOpponentBasePlayerSchema = type({
  birth_year: type(PlayerBirthYearSchema).or('null'),
  birthday: type(PlayerBirthdaySchema).or('null'),
  current_videogame: CurrentVideogameSchema,
  first_name: type(PlayerFirstNameSchema).or('null'),
  hometown: type(PlayerHometownSchema).or('null'),
  id: PlayerIDSchema,
  image_url: type(PlayerImageURLSchema).or('null'),
  last_name: type(PlayerLastNameSchema).or('null'),
  name: PlayerNameSchema,
  nationality: type(PlayerNationalitySchema).or('null'),
  role: type(PlayerRoleSlugSchema).or('null'),
  slug: type(PlayerSlugSchema).or('null'),
  '+': 'reject',
})

export type MatchOpponentBasePlayerSchema = typeof MatchOpponentBasePlayerSchema.infer

export const MatchOpponentBasePlayersSchema = type(MatchOpponentBasePlayerSchema)
  .array()
  .describe('A list of players')

export type MatchOpponentBasePlayersSchema = typeof MatchOpponentBasePlayersSchema.infer

export const OpponentTypeTeamSchema = type("'Team'")

export type OpponentTypeTeamSchema = typeof OpponentTypeTeamSchema.infer

export const TeamsSchema = type(TeamSchema).array().describe('A list of teams')

export type TeamsSchema = typeof TeamsSchema.infer

export const MatchTeamOpponentsObjectSchema = type({
  opponent_type: OpponentTypeTeamSchema,
  opponents: TeamsSchema,
  '+': 'reject',
})

export type MatchTeamOpponentsObjectSchema = typeof MatchTeamOpponentsObjectSchema.infer

export const OpponentTypePlayerSchema = type("'Player'")

export type OpponentTypePlayerSchema = typeof OpponentTypePlayerSchema.infer

export const MatchPlayerOpponentsObjectSchema = type({
  opponent_type: OpponentTypePlayerSchema,
  opponents: MatchOpponentBasePlayersSchema,
  '+': 'reject',
})

export type MatchPlayerOpponentsObjectSchema = typeof MatchPlayerOpponentsObjectSchema.infer

export const MatchOpponentsObjectSchema = type(MatchTeamOpponentsObjectSchema).or(
  MatchPlayerOpponentsObjectSchema,
)

export type MatchOpponentsObjectSchema = typeof MatchOpponentsObjectSchema.infer

export const MatchesSchema = type(MatchSchema).array()

export type MatchesSchema = typeof MatchesSchema.infer

export const OwHeroIDSchema = type('number.integer >= 1')

export type OwHeroIDSchema = typeof OwHeroIDSchema.infer

export const OwHeroSlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type OwHeroSlugSchema = typeof OwHeroSlugSchema.infer

export const OwHeroIDOrSlugSchema = type(OwHeroIDSchema)
  .or(OwHeroSlugSchema)
  .describe('For Overwatch: a hero ID or slug')

export type OwHeroIDOrSlugSchema = typeof OwHeroIDOrSlugSchema.infer

export const OwMapIDSchema = type('number.integer >= 1')

export type OwMapIDSchema = typeof OwMapIDSchema.infer

export const OwMapSlugSchema = type('string')
  .and(/^[a-z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type OwMapSlugSchema = typeof OwMapSlugSchema.infer

export const OwMapIDOrSlugSchema = type(OwMapIDSchema)
  .or(OwMapSlugSchema)
  .describe('For Overwatch: a map ID or slug')

export type OwMapIDOrSlugSchema = typeof OwMapIDOrSlugSchema.infer

export const PlayerIDOrSlugSchema = type(PlayerIDSchema)
  .or(PlayerSlugSchema)
  .describe('A player ID or slug')

export type PlayerIDOrSlugSchema = typeof PlayerIDOrSlugSchema.infer

export const PlayersSchema = type(PlayerSchema).array()

export type PlayersSchema = typeof PlayersSchema.infer

export const SerieIDOrSlugSchema = type(SerieIDSchema)
  .or(SerieSlugSchema)
  .describe('A serie ID or slug')

export type SerieIDOrSlugSchema = typeof SerieIDOrSlugSchema.infer

export const SeriesSchema = type(SerieSchema).array()

export type SeriesSchema = typeof SeriesSchema.infer

export const ShortTournamentSchema = type({
  begin_at: type(TournamentBeginAtSchema).or('null'),
  end_at: type(TournamentEndAtSchema).or('null'),
  id: TournamentIDSchema,
  league: BaseLeagueSchema,
  league_id: LeagueIDSchema,
  live_supported: TournamentLiveSupportedSchema,
  matches: BaseMatchesSchema,
  modified_at: TournamentModifiedAtSchema,
  name: TournamentNameSchema,
  prizepool: type(TournamentPrizepoolSchema).or('null'),
  serie: BaseSerieSchema,
  serie_id: SerieIDSchema,
  slug: TournamentSlugSchema,
  teams: BaseTeamsSchema,
  videogame: CurrentVideogameSchema,
  winner_id: type(OpponentIDSchema).or('null'),
  winner_type: type(OpponentTypeSchema).or('null'),
  '+': 'reject',
})

export type ShortTournamentSchema = typeof ShortTournamentSchema.infer

export const ShortTournamentsSchema = type(ShortTournamentSchema).array()

export type ShortTournamentsSchema = typeof ShortTournamentsSchema.infer

export const ShortVideogameVersionsSchema = type(ShortVideogameVersionSchema).array()

export type ShortVideogameVersionsSchema = typeof ShortVideogameVersionsSchema.infer

export const StandingSchema = type(BracketStandingSchema).or(GroupStandingSchema)

export type StandingSchema = typeof StandingSchema.infer

export const StandingsSchema = type(StandingSchema).array()

export type StandingsSchema = typeof StandingsSchema.infer

export const TeamIDOrSlugSchema = type(TeamIDSchema)
  .or(TeamSlugSchema)
  .describe('A team ID or slug')

export type TeamIDOrSlugSchema = typeof TeamIDOrSlugSchema.infer

export const TournamentIDOrSlugSchema = type(TournamentIDSchema)
  .or(TournamentSlugSchema)
  .describe('A tournament ID or slug')

export type TournamentIDOrSlugSchema = typeof TournamentIDOrSlugSchema.infer

export const TournamentPlayerRostersSchema = type({
  rosters: PlayersSchema,
  type: OpponentTypePlayerSchema,
  '+': 'reject',
}).describe('Rosters for a tournament with player participants')

export type TournamentPlayerRostersSchema = typeof TournamentPlayerRostersSchema.infer

export const TournamentTeamRostersSchema = type({
  rosters: TeamsSchema,
  type: OpponentTypeTeamSchema,
  '+': 'reject',
}).describe('Rosters for a tournament with team participants')

export type TournamentTeamRostersSchema = typeof TournamentTeamRostersSchema.infer

export const TournamentRostersSchema = type(TournamentTeamRostersSchema).or(
  TournamentPlayerRostersSchema,
)

export type TournamentRostersSchema = typeof TournamentRostersSchema.infer

export const VideogameLeagueSchema = type({
  id: LeagueIDSchema,
  image_url: type(LeagueImageURLSchema).or('null'),
  modified_at: LeagueModifiedAtSchema,
  name: LeagueNameSchema,
  series: BaseSeriesSchema,
  slug: LeagueSlugSchema,
  url: type(LeagueURLSchema).or('null'),
  '+': 'reject',
})

export type VideogameLeagueSchema = typeof VideogameLeagueSchema.infer

export const VideogameLeaguesSchema = type(VideogameLeagueSchema).array()

export type VideogameLeaguesSchema = typeof VideogameLeaguesSchema.infer

export const VideogameLoLSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '1',
  leagues: VideogameLeaguesSchema,
  name: "'LoL'",
  slug: "'league-of-legends'",
  '+': 'reject',
})

export type VideogameLoLSchema = typeof VideogameLoLSchema.infer

export const VideogameCSGOSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '3',
  leagues: VideogameLeaguesSchema,
  name: "'CS:GO'",
  slug: "'cs-go'",
  '+': 'reject',
})

export type VideogameCSGOSchema = typeof VideogameCSGOSchema.infer

export const VideogameDota2Schema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '4',
  leagues: VideogameLeaguesSchema,
  name: "'Dota 2'",
  slug: "'dota-2'",
  '+': 'reject',
})

export type VideogameDota2Schema = typeof VideogameDota2Schema.infer

export const VideogameOverwatchSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '14',
  leagues: VideogameLeaguesSchema,
  name: "'Overwatch'",
  slug: "'ow'",
  '+': 'reject',
})

export type VideogameOverwatchSchema = typeof VideogameOverwatchSchema.infer

export const VideogamePUBGSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '20',
  leagues: VideogameLeaguesSchema,
  name: "'PUBG'",
  slug: "'pubg'",
  '+': 'reject',
})

export type VideogamePUBGSchema = typeof VideogamePUBGSchema.infer

export const VideogameRocketLeagueSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '22',
  leagues: VideogameLeaguesSchema,
  name: "'Rocket League'",
  slug: "'rl'",
  '+': 'reject',
})

export type VideogameRocketLeagueSchema = typeof VideogameRocketLeagueSchema.infer

export const VideogameCodmwSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '23',
  leagues: VideogameLeaguesSchema,
  name: "'Call of Duty'",
  slug: "'cod-mw'",
  '+': 'reject',
})

export type VideogameCodmwSchema = typeof VideogameCodmwSchema.infer

export const VideogameR6siegeSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '24',
  leagues: VideogameLeaguesSchema,
  name: "'Rainbow 6 Siege'",
  slug: "'r6-siege'",
  '+': 'reject',
})

export type VideogameR6siegeSchema = typeof VideogameR6siegeSchema.infer

export const VideogameFifaSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '25',
  leagues: VideogameLeaguesSchema,
  name: "'FIFA'",
  slug: "'fifa'",
  '+': 'reject',
})

export type VideogameFifaSchema = typeof VideogameFifaSchema.infer

export const VideogameValorantSchema = type({
  current_version: type(VideogameVersionSchema).or('null'),
  id: '26',
  leagues: VideogameLeaguesSchema,
  name: "'Valorant'",
  slug: "'valorant'",
  '+': 'reject',
})

export type VideogameValorantSchema = typeof VideogameValorantSchema.infer

export const VideogameSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(VideogameLoLSchema).or(VideogameCSGOSchema)).or(VideogameDota2Schema),
            ).or(VideogameOverwatchSchema),
          ).or(VideogamePUBGSchema),
        ).or(VideogameRocketLeagueSchema),
      ).or(VideogameCodmwSchema),
    ).or(VideogameR6siegeSchema),
  ).or(VideogameFifaSchema),
).or(VideogameValorantSchema)

export type VideogameSchema = typeof VideogameSchema.infer

export const VideogameIDOrSlugSchema = type(VideogameIDSchema)
  .or(VideogameSlugSchema)
  .describe('A videogame ID or slug')

export type VideogameIDOrSlugSchema = typeof VideogameIDOrSlugSchema.infer

export const VideogamesSchema = type(VideogameSchema).array()

export type VideogamesSchema = typeof VideogamesSchema.infer

export const FilterOverBracketsSchema = type({
  'begin_at?': type(type(MatchBeginAtSchema).array()).and(type('unknown[] >= 1')),
  'detailed_stats?': MatchDetailedStatsSchema,
  'draw?': MatchIsDrawSchema,
  'end_at?': type(type(MatchEndAtSchema).array()).and(type('unknown[] >= 1')),
  'forfeit?': MatchIsForfeitSchema,
  'game_advantage?': type(type(OpponentIDSchema).array()).and(type('unknown[] >= 1')),
  'id?': type(type(MatchIDSchema).array()).and(type('unknown[] >= 1')),
  'live_embed_url?': type(type(MatchEmbedLiveVideoURLDeprecatedSchema).array()).and(
    type('unknown[] >= 1'),
  ),
  'match_type?': type(type(MatchTypeSchema).array()).and(type('unknown[] >= 1')),
  'modified_at?': type(type(MatchModifiedAtSchema).array()).and(type('unknown[] >= 1')),
  'name?': type(type(MatchNameSchema).array()).and(type('unknown[] >= 1')),
  'number_of_games?': type(type(GameCountSchema).array()).and(type('unknown[] >= 1')),
  'official_stream_url?': type(type(MatchOfficialStreamURLSchema).array()).and(
    type('unknown[] >= 1'),
  ),
  'original_scheduled_at?': type(type(MatchOriginalScheduledAtSchema).array()).and(
    type('unknown[] >= 1'),
  ),
  'scheduled_at?': type(type(MatchScheduledAtSchema).array()).and(type('unknown[] >= 1')),
  'slug?': type(type(MatchSlugSchema).array()).and(type('unknown[] >= 1')),
  'status?': type(type(MatchStatusSchema).array()).and(type('unknown[] >= 1')),
  'tournament_id?': type(type(TournamentIDSchema).array()).and(type('unknown[] >= 1')),
  'winner_id?': type(type(OpponentIDSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type FilterOverBracketsSchema = typeof FilterOverBracketsSchema.infer

export const FilterOverLeaguesSchema = type({
  'id?': type(type(LeagueIDSchema).array()).and(type('unknown[] >= 1')),
  'modified_at?': type(type(LeagueModifiedAtSchema).array()).and(type('unknown[] >= 1')),
  'name?': type(type(LeagueNameSchema).array()).and(type('unknown[] >= 1')),
  'slug?': type(type(LeagueSlugSchema).array()).and(type('unknown[] >= 1')),
  'url?': type(type(LeagueURLSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type FilterOverLeaguesSchema = typeof FilterOverLeaguesSchema.infer

export const FilterOverMatchesSchema = type({
  'begin_at?': type(type(MatchBeginAtSchema).array()).and(type('unknown[] >= 1')),
  'detailed_stats?': MatchDetailedStatsSchema,
  'draw?': MatchIsDrawSchema,
  'end_at?': type(type(MatchEndAtSchema).array()).and(type('unknown[] >= 1')),
  'finished?': 'boolean',
  'forfeit?': MatchIsForfeitSchema,
  'future?': 'boolean',
  'id?': type(type(MatchIDSchema).array()).and(type('unknown[] >= 1')),
  'league_id?': type(type(LeagueIDSchema).array()).and(type('unknown[] >= 1')),
  'match_type?': type(type(MatchTypeSchema).array()).and(type('unknown[] >= 1')),
  'modified_at?': type(type(MatchModifiedAtSchema).array()).and(type('unknown[] >= 1')),
  'name?': type(type(MatchNameSchema).array()).and(type('unknown[] >= 1')),
  'not_started?': 'boolean',
  'number_of_games?': type(type(GameCountSchema).array()).and(type('unknown[] >= 1')),
  'opponent_id?': type(type(TeamIDOrSlugSchema).array()).and(type('unknown[] >= 1')),
  'past?': 'boolean',
  'running?': 'boolean',
  'scheduled_at?': type(type(MatchScheduledAtSchema).array()).and(type('unknown[] >= 1')),
  'serie_id?': type(type(SerieIDSchema).array()).and(type('unknown[] >= 1')),
  'slug?': type(type(MatchSlugSchema).array()).and(type('unknown[] >= 1')),
  'status?': type(type(MatchStatusSchema).array()).and(type('unknown[] >= 1')),
  'tournament_id?': type(type(TournamentIDSchema).array()).and(type('unknown[] >= 1')),
  'unscheduled?': 'boolean',
  'videogame?': type(type(VideogameIDOrSlugSchema).array()).and(type('unknown[] >= 1')),
  'winner_id?': type(type(OpponentIDSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type FilterOverMatchesSchema = typeof FilterOverMatchesSchema.infer

export const FilterOverPlayersSchema = type({
  'birth_year?': type(type(PlayerBirthYearSchema).array()).and(type('unknown[] >= 1')),
  'birthday?': type(type(PlayerBirthdaySchema).array()).and(type('unknown[] >= 1')),
  'first_name?': type(type(PlayerFirstNameSchema).array()).and(type('unknown[] >= 1')),
  'hometown?': type(type(PlayerHometownSchema).array()).and(type('unknown[] >= 1')),
  'id?': type(type(PlayerIDSchema).array()).and(type('unknown[] >= 1')),
  'last_name?': type(type(PlayerLastNameSchema).array()).and(type('unknown[] >= 1')),
  'name?': type(type(PlayerNameSchema).array()).and(type('unknown[] >= 1')),
  'nationality?': type(type(PlayerNationalitySchema).array()).and(type('unknown[] >= 1')),
  'role?': type(type(PlayerRoleSlugSchema).array()).and(type('unknown[] >= 1')),
  'slug?': type(type(PlayerSlugSchema).array()).and(type('unknown[] >= 1')),
  'team_id?': type(type(TeamIDSchema).array()).and(type('unknown[] >= 1')),
  'videogame_id?': type(type(VideogameIDSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type FilterOverPlayersSchema = typeof FilterOverPlayersSchema.infer

export const FilterOverSeriesSchema = type({
  'begin_at?': type(type(SerieBeginAtSchema).array()).and(type('unknown[] >= 1')),
  'description?': type(type(SerieDescriptionSchema).array()).and(type('unknown[] >= 1')),
  'end_at?': type(type(SerieEndAtSchema).array()).and(type('unknown[] >= 1')),
  'id?': type(type(SerieIDSchema).array()).and(type('unknown[] >= 1')),
  'league_id?': type(type(LeagueIDSchema).array()).and(type('unknown[] >= 1')),
  'modified_at?': type(type(SerieModifiedAtSchema).array()).and(type('unknown[] >= 1')),
  'name?': type(type(SerieNameSchema).array()).and(type('unknown[] >= 1')),
  'season?': type(type(SerieSeasonSchema).array()).and(type('unknown[] >= 1')),
  'slug?': type(type(SerieSlugSchema).array()).and(type('unknown[] >= 1')),
  'tier?': type(type(SerieTierSchema).array()).and(type('unknown[] >= 1')),
  'winner_id?': type(type(OpponentIDSchema).array()).and(type('unknown[] >= 1')),
  'winner_type?': type(type(OpponentTypeSchema).array()).and(type('unknown[] >= 1')),
  'year?': type(type(SerieYearSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type FilterOverSeriesSchema = typeof FilterOverSeriesSchema.infer

export const FilterOverShortTournamentsSchema = type({
  'begin_at?': type(type(TournamentBeginAtSchema).array()).and(type('unknown[] >= 1')),
  'end_at?': type(type(TournamentEndAtSchema).array()).and(type('unknown[] >= 1')),
  'id?': type(type(TournamentIDSchema).array()).and(type('unknown[] >= 1')),
  'live_supported?': TournamentLiveSupportedSchema,
  'modified_at?': type(type(TournamentModifiedAtSchema).array()).and(type('unknown[] >= 1')),
  'name?': type(type(TournamentNameSchema).array()).and(type('unknown[] >= 1')),
  'prizepool?': type(type(TournamentPrizepoolSchema).array()).and(type('unknown[] >= 1')),
  'serie_id?': type(type(SerieIDSchema).array()).and(type('unknown[] >= 1')),
  'slug?': type(type(TournamentSlugSchema).array()).and(type('unknown[] >= 1')),
  'winner_id?': type(type(OpponentIDSchema).array()).and(type('unknown[] >= 1')),
  'winner_type?': type(type(OpponentTypeSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type FilterOverShortTournamentsSchema = typeof FilterOverShortTournamentsSchema.infer

export const FilterOverShortVideogameVersionsSchema = type({
  'current?': VideogameVersionIsCurrentSchema,
  'name?': type(type(VideogameVersionSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type FilterOverShortVideogameVersionsSchema =
  typeof FilterOverShortVideogameVersionsSchema.infer

export const FilterOverTeamsSchema = type({
  'acronym?': type(type(TeamAcronymSchema).array()).and(type('unknown[] >= 1')),
  'id?': type(type(TeamIDSchema).array()).and(type('unknown[] >= 1')),
  'location?': type(type(TeamLocationSchema).array()).and(type('unknown[] >= 1')),
  'modified_at?': type(type(TeamModifiedAtSchema).array()).and(type('unknown[] >= 1')),
  'name?': type(type(TeamNameSchema).array()).and(type('unknown[] >= 1')),
  'slug?': type(type(TeamSlugSchema).array()).and(type('unknown[] >= 1')),
  'videogame_id?': type(type(VideogameIDSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type FilterOverTeamsSchema = typeof FilterOverTeamsSchema.infer

export const RangeOverBracketsSchema = type({
  'begin_at?': type(type(MatchBeginAtSchema).array()).and(type('unknown[] == 2')),
  'detailed_stats?': type(type(MatchDetailedStatsSchema).array()).and(type('unknown[] == 2')),
  'draw?': type(type(MatchIsDrawSchema).array()).and(type('unknown[] == 2')),
  'end_at?': type(type(MatchEndAtSchema).array()).and(type('unknown[] == 2')),
  'forfeit?': type(type(MatchIsForfeitSchema).array()).and(type('unknown[] == 2')),
  'game_advantage?': type(type(OpponentIDSchema).array()).and(type('unknown[] == 2')),
  'id?': type(type(MatchIDSchema).array()).and(type('unknown[] == 2')),
  'live_embed_url?': type(type(MatchEmbedLiveVideoURLDeprecatedSchema).array()).and(
    type('unknown[] == 2'),
  ),
  'match_type?': type(type(MatchTypeSchema).array()).and(type('unknown[] == 2')),
  'modified_at?': type(type(MatchModifiedAtSchema).array()).and(type('unknown[] == 2')),
  'name?': type(type(MatchNameSchema).array()).and(type('unknown[] == 2')),
  'number_of_games?': type(type(GameCountSchema).array()).and(type('unknown[] == 2')),
  'official_stream_url?': type(type(MatchOfficialStreamURLSchema).array()).and(
    type('unknown[] == 2'),
  ),
  'original_scheduled_at?': type(type(MatchOriginalScheduledAtSchema).array()).and(
    type('unknown[] == 2'),
  ),
  'scheduled_at?': type(type(MatchScheduledAtSchema).array()).and(type('unknown[] == 2')),
  'slug?': type(type(MatchSlugSchema).array()).and(type('unknown[] == 2')),
  'status?': type(type(MatchStatusSchema).array()).and(type('unknown[] == 2')),
  'tournament_id?': type(type(TournamentIDSchema).array()).and(type('unknown[] == 2')),
  'winner_id?': type(type(OpponentIDSchema).array()).and(type('unknown[] == 2')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type RangeOverBracketsSchema = typeof RangeOverBracketsSchema.infer

export const RangeOverLeaguesSchema = type({
  'id?': type(type(LeagueIDSchema).array()).and(type('unknown[] == 2')),
  'modified_at?': type(type(LeagueModifiedAtSchema).array()).and(type('unknown[] == 2')),
  'name?': type(type(LeagueNameSchema).array()).and(type('unknown[] == 2')),
  'slug?': type(type(LeagueSlugSchema).array()).and(type('unknown[] == 2')),
  'url?': type(type(LeagueURLSchema).array()).and(type('unknown[] == 2')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type RangeOverLeaguesSchema = typeof RangeOverLeaguesSchema.infer

export const RangeOverMatchesSchema = type({
  'begin_at?': type(type(MatchBeginAtSchema).array()).and(type('unknown[] == 2')),
  'detailed_stats?': type(type(MatchDetailedStatsSchema).array()).and(type('unknown[] == 2')),
  'draw?': type(type(MatchIsDrawSchema).array()).and(type('unknown[] == 2')),
  'end_at?': type(type(MatchEndAtSchema).array()).and(type('unknown[] == 2')),
  'forfeit?': type(type(MatchIsForfeitSchema).array()).and(type('unknown[] == 2')),
  'id?': type(type(MatchIDSchema).array()).and(type('unknown[] == 2')),
  'match_type?': type(type(MatchTypeSchema).array()).and(type('unknown[] == 2')),
  'modified_at?': type(type(MatchModifiedAtSchema).array()).and(type('unknown[] == 2')),
  'name?': type(type(MatchNameSchema).array()).and(type('unknown[] == 2')),
  'number_of_games?': type(type(GameCountSchema).array()).and(type('unknown[] == 2')),
  'scheduled_at?': type(type(MatchScheduledAtSchema).array()).and(type('unknown[] == 2')),
  'slug?': type(type(MatchSlugSchema).array()).and(type('unknown[] == 2')),
  'status?': type(type(MatchStatusSchema).array()).and(type('unknown[] == 2')),
  'tournament_id?': type(type(TournamentIDSchema).array()).and(type('unknown[] == 2')),
  'winner_id?': type(type(OpponentIDSchema).array()).and(type('unknown[] == 2')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type RangeOverMatchesSchema = typeof RangeOverMatchesSchema.infer

export const RangeOverPlayersSchema = type({
  'birth_year?': type(type(PlayerBirthYearSchema).array()).and(type('unknown[] == 2')),
  'birthday?': type(type(PlayerBirthdaySchema).array()).and(type('unknown[] == 2')),
  'first_name?': type(type(PlayerFirstNameSchema).array()).and(type('unknown[] == 2')),
  'hometown?': type(type(PlayerHometownSchema).array()).and(type('unknown[] == 2')),
  'id?': type(type(PlayerIDSchema).array()).and(type('unknown[] == 2')),
  'last_name?': type(type(PlayerLastNameSchema).array()).and(type('unknown[] == 2')),
  'name?': type(type(PlayerNameSchema).array()).and(type('unknown[] == 2')),
  'nationality?': type(type(PlayerNationalitySchema).array()).and(type('unknown[] == 2')),
  'role?': type(type(PlayerRoleSlugSchema).array()).and(type('unknown[] == 2')),
  'slug?': type(type(PlayerSlugSchema).array()).and(type('unknown[] == 2')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type RangeOverPlayersSchema = typeof RangeOverPlayersSchema.infer

export const RangeOverSeriesSchema = type({
  'begin_at?': type(type(SerieBeginAtSchema).array()).and(type('unknown[] == 2')),
  'description?': type(type(SerieDescriptionSchema).array()).and(type('unknown[] == 2')),
  'end_at?': type(type(SerieEndAtSchema).array()).and(type('unknown[] == 2')),
  'id?': type(type(SerieIDSchema).array()).and(type('unknown[] == 2')),
  'league_id?': type(type(LeagueIDSchema).array()).and(type('unknown[] == 2')),
  'modified_at?': type(type(SerieModifiedAtSchema).array()).and(type('unknown[] == 2')),
  'name?': type(type(SerieNameSchema).array()).and(type('unknown[] == 2')),
  'season?': type(type(SerieSeasonSchema).array()).and(type('unknown[] == 2')),
  'slug?': type(type(SerieSlugSchema).array()).and(type('unknown[] == 2')),
  'tier?': type(type(SerieTierSchema).array()).and(type('unknown[] == 2')),
  'winner_id?': type(type(OpponentIDSchema).array()).and(type('unknown[] == 2')),
  'winner_type?': type(type(OpponentTypeSchema).array()).and(type('unknown[] == 2')),
  'year?': type(type(SerieYearSchema).array()).and(type('unknown[] == 2')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type RangeOverSeriesSchema = typeof RangeOverSeriesSchema.infer

export const RangeOverShortTournamentsSchema = type({
  'begin_at?': type(type(TournamentBeginAtSchema).array()).and(type('unknown[] == 2')),
  'end_at?': type(type(TournamentEndAtSchema).array()).and(type('unknown[] == 2')),
  'id?': type(type(TournamentIDSchema).array()).and(type('unknown[] == 2')),
  'modified_at?': type(type(TournamentModifiedAtSchema).array()).and(type('unknown[] == 2')),
  'name?': type(type(TournamentNameSchema).array()).and(type('unknown[] == 2')),
  'prizepool?': type(type(TournamentPrizepoolSchema).array()).and(type('unknown[] == 2')),
  'serie_id?': type(type(SerieIDSchema).array()).and(type('unknown[] == 2')),
  'slug?': type(type(TournamentSlugSchema).array()).and(type('unknown[] == 2')),
  'winner_id?': type(type(OpponentIDSchema).array()).and(type('unknown[] == 2')),
  'winner_type?': type(type(OpponentTypeSchema).array()).and(type('unknown[] == 2')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type RangeOverShortTournamentsSchema = typeof RangeOverShortTournamentsSchema.infer

export const RangeOverShortVideogameVersionsSchema = type({
  'current?': type(type(VideogameVersionIsCurrentSchema).array()).and(type('unknown[] == 2')),
  'name?': type(type(VideogameVersionSchema).array()).and(type('unknown[] == 2')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type RangeOverShortVideogameVersionsSchema =
  typeof RangeOverShortVideogameVersionsSchema.infer

export const RangeOverTeamsSchema = type({
  'acronym?': type(type(TeamAcronymSchema).array()).and(type('unknown[] == 2')),
  'id?': type(type(TeamIDSchema).array()).and(type('unknown[] == 2')),
  'location?': type(type(TeamLocationSchema).array()).and(type('unknown[] == 2')),
  'modified_at?': type(type(TeamModifiedAtSchema).array()).and(type('unknown[] == 2')),
  'name?': type(type(TeamNameSchema).array()).and(type('unknown[] == 2')),
  'slug?': type(type(TeamSlugSchema).array()).and(type('unknown[] == 2')),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type RangeOverTeamsSchema = typeof RangeOverTeamsSchema.infer

export const SearchOverBracketsSchema = type({
  'live_embed_url?': MatchEmbedLiveVideoURLDeprecatedSchema,
  'match_type?': MatchTypeSchema,
  'name?': MatchNameSchema,
  'official_stream_url?': MatchOfficialStreamURLSchema,
  'slug?': MatchSlugSchema,
  'status?': MatchStatusSchema,
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type SearchOverBracketsSchema = typeof SearchOverBracketsSchema.infer

export const SearchOverLeaguesSchema = type({
  'name?': LeagueNameSchema,
  'slug?': LeagueSlugSchema,
  'url?': LeagueURLSchema,
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type SearchOverLeaguesSchema = typeof SearchOverLeaguesSchema.infer

export const SearchOverMatchesSchema = type({
  'match_type?': MatchTypeSchema,
  'name?': MatchNameSchema,
  'slug?': MatchSlugSchema,
  'status?': MatchStatusSchema,
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type SearchOverMatchesSchema = typeof SearchOverMatchesSchema.infer

export const SearchOverPlayersSchema = type({
  'birthday?': PlayerBirthdaySchema,
  'first_name?': PlayerFirstNameSchema,
  'hometown?': PlayerHometownSchema,
  'last_name?': PlayerLastNameSchema,
  'name?': PlayerNameSchema,
  'nationality?': PlayerNationalitySchema,
  'role?': PlayerRoleSlugSchema,
  'slug?': PlayerSlugSchema,
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type SearchOverPlayersSchema = typeof SearchOverPlayersSchema.infer

export const SearchOverSeriesSchema = type({
  'description?': SerieDescriptionSchema,
  'name?': SerieNameSchema,
  'season?': SerieSeasonSchema,
  'slug?': SerieSlugSchema,
  'tier?': SerieTierSchema,
  'winner_type?': OpponentTypeSchema,
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type SearchOverSeriesSchema = typeof SearchOverSeriesSchema.infer

export const SearchOverShortTournamentsSchema = type({
  'name?': TournamentNameSchema,
  'prizepool?': TournamentPrizepoolSchema,
  'slug?': TournamentSlugSchema,
  'winner_type?': OpponentTypeSchema,
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type SearchOverShortTournamentsSchema = typeof SearchOverShortTournamentsSchema.infer

export const SearchOverShortVideogameVersionsSchema = type({
  'name?': VideogameVersionSchema,
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type SearchOverShortVideogameVersionsSchema =
  typeof SearchOverShortVideogameVersionsSchema.infer

export const SearchOverTeamsSchema = type({
  'acronym?': TeamAcronymSchema,
  'location?': TeamLocationSchema,
  'name?': TeamNameSchema,
  'slug?': TeamSlugSchema,
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type SearchOverTeamsSchema = typeof SearchOverTeamsSchema.infer

export const SortOverBracketsSchema = type(
  type(
    type.enumerated(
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
    ),
  ).array(),
).and(type('unknown[] >= 1'))

export type SortOverBracketsSchema = typeof SortOverBracketsSchema.infer

export const SortOverLeaguesSchema = type(
  type(
    "'id' | '-id' | 'modified_at' | '-modified_at' | 'name' | '-name' | 'slug' | '-slug' | 'url' | '-url'",
  ).array(),
).and(type('unknown[] >= 1'))

export type SortOverLeaguesSchema = typeof SortOverLeaguesSchema.infer

export const SortOverMatchesSchema = type(
  type(
    type.enumerated(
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
    ),
  ).array(),
).and(type('unknown[] >= 1'))

export type SortOverMatchesSchema = typeof SortOverMatchesSchema.infer

export const SortOverPlayersSchema = type(
  type(
    type.enumerated(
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
    ),
  ).array(),
).and(type('unknown[] >= 1'))

export type SortOverPlayersSchema = typeof SortOverPlayersSchema.infer

export const SortOverSeriesSchema = type(
  type(
    type.enumerated(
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
    ),
  ).array(),
).and(type('unknown[] >= 1'))

export type SortOverSeriesSchema = typeof SortOverSeriesSchema.infer

export const SortOverShortTournamentsSchema = type(
  type(
    type.enumerated(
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
    ),
  ).array(),
).and(type('unknown[] >= 1'))

export type SortOverShortTournamentsSchema = typeof SortOverShortTournamentsSchema.infer

export const SortOverShortVideogameVersionsSchema = type(
  type("'current' | '-current' | 'name' | '-name'").array(),
).and(type('unknown[] >= 1'))

export type SortOverShortVideogameVersionsSchema = typeof SortOverShortVideogameVersionsSchema.infer

export const SortOverTeamsSchema = type(
  type(
    "'acronym' | '-acronym' | 'id' | '-id' | 'location' | '-location' | 'modified_at' | '-modified_at' | 'name' | '-name' | 'slug' | '-slug' | 'videogame_id' | '-videogame_id'",
  ).array(),
).and(type('unknown[] >= 1'))

export type SortOverTeamsSchema = typeof SortOverTeamsSchema.infer

export const TypeOverAdditionIncidentsSchema = type(
  type("'league' | 'match' | 'player' | 'serie' | 'team' | 'tournament'").array(),
).and(type('unknown[] >= 1'))

export type TypeOverAdditionIncidentsSchema = typeof TypeOverAdditionIncidentsSchema.infer

export const TypeOverChangeIncidentsSchema = type(
  type("'league' | 'match' | 'player' | 'serie' | 'team' | 'tournament'").array(),
).and(type('unknown[] >= 1'))

export type TypeOverChangeIncidentsSchema = typeof TypeOverChangeIncidentsSchema.infer

export const TypeOverDeletionIncidentsSchema = type(
  type("'league' | 'match' | 'player' | 'serie' | 'team' | 'tournament'").array(),
).and(type('unknown[] >= 1'))

export type TypeOverDeletionIncidentsSchema = typeof TypeOverDeletionIncidentsSchema.infer

export const TypeOverIncidentsSchema = type(
  type("'league' | 'match' | 'player' | 'serie' | 'team' | 'tournament'").array(),
).and(type('unknown[] >= 1'))

export type TypeOverIncidentsSchema = typeof TypeOverIncidentsSchema.infer

export const VideogameOverAdditionIncidentsSchema = type(type(VideogameIDOrSlugSchema).array()).and(
  type('unknown[] >= 1'),
)

export type VideogameOverAdditionIncidentsSchema = typeof VideogameOverAdditionIncidentsSchema.infer

export const VideogameOverChangeIncidentsSchema = type(type(VideogameIDOrSlugSchema).array()).and(
  type('unknown[] >= 1'),
)

export type VideogameOverChangeIncidentsSchema = typeof VideogameOverChangeIncidentsSchema.infer

export const VideogameOverDeletionIncidentsSchema = type(type(VideogameIDOrSlugSchema).array()).and(
  type('unknown[] >= 1'),
)

export type VideogameOverDeletionIncidentsSchema = typeof VideogameOverDeletionIncidentsSchema.infer

export const VideogameOverIncidentsSchema = type(type(VideogameIDOrSlugSchema).array()).and(
  type('unknown[] >= 1'),
)

export type VideogameOverIncidentsSchema = typeof VideogameOverIncidentsSchema.infer
