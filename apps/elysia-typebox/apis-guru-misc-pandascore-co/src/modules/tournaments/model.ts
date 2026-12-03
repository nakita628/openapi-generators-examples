import { t, type UnwrapSchema } from 'elysia'
import {
  FilterOverBracketsSchema,
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  FilterOverShortTournamentsSchema,
  FilterOverTeamsSchema,
  RangeOverBracketsSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  RangeOverShortTournamentsSchema,
  RangeOverTeamsSchema,
  SearchOverBracketsSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SearchOverShortTournamentsSchema,
  SearchOverTeamsSchema,
} from '../../components/schemas'

export const TournamentsModel = {
  get_tournamentsQuery: t.Object({
    filter: t.Optional(FilterOverShortTournamentsSchema),
    search: t.Optional(SearchOverShortTournamentsSchema),
    sort: t.Optional(
      t.Array(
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
      ),
    ),
    range: t.Optional(RangeOverShortTournamentsSchema),
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  get_tournamentsResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_tournamentsResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_tournamentsResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_tournamentsResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_tournamentsResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_pastQuery: t.Object({
    filter: t.Optional(FilterOverShortTournamentsSchema),
    search: t.Optional(SearchOverShortTournamentsSchema),
    sort: t.Optional(
      t.Array(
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
      ),
    ),
    range: t.Optional(RangeOverShortTournamentsSchema),
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  get_tournaments_pastResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_pastResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_pastResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_pastResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_pastResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_runningQuery: t.Object({
    filter: t.Optional(FilterOverShortTournamentsSchema),
    search: t.Optional(SearchOverShortTournamentsSchema),
    sort: t.Optional(
      t.Array(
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
      ),
    ),
    range: t.Optional(RangeOverShortTournamentsSchema),
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  get_tournaments_runningResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_runningResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_runningResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_runningResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_runningResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_upcomingQuery: t.Object({
    filter: t.Optional(FilterOverShortTournamentsSchema),
    search: t.Optional(SearchOverShortTournamentsSchema),
    sort: t.Optional(
      t.Array(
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
      ),
    ),
    range: t.Optional(RangeOverShortTournamentsSchema),
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  get_tournaments_upcomingResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_upcomingResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_upcomingResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_upcomingResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_upcomingResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlugParams: t.Object({
    tournament_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A tournament ID or slug' },
    ),
  }),
  get_tournaments_tournamentIdOrSlugResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlugResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlugResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlugResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlugResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlug_bracketsParams: t.Object({
    tournament_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A tournament ID or slug' },
    ),
  }),
  get_tournaments_tournamentIdOrSlug_bracketsQuery: t.Object({
    filter: t.Optional(FilterOverBracketsSchema),
    range: t.Optional(RangeOverBracketsSchema),
    sort: t.Optional(
      t.Array(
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
      ),
    ),
    search: t.Optional(SearchOverBracketsSchema),
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  get_tournaments_tournamentIdOrSlug_bracketsResponse400: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_bracketsResponse401: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_bracketsResponse403: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_bracketsResponse404: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_bracketsResponse422: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_matchesParams: t.Object({
    tournament_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A tournament ID or slug' },
    ),
  }),
  get_tournaments_tournamentIdOrSlug_matchesQuery: t.Object({
    filter: t.Optional(FilterOverMatchesSchema),
    search: t.Optional(SearchOverMatchesSchema),
    sort: t.Optional(
      t.Array(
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
      ),
    ),
    range: t.Optional(RangeOverMatchesSchema),
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  get_tournaments_tournamentIdOrSlug_matchesResponse400: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_matchesResponse401: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_matchesResponse403: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_matchesResponse404: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_matchesResponse422: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_playersParams: t.Object({ tournament_id_or_slug: t.String() }),
  get_tournaments_tournamentIdOrSlug_playersQuery: t.Object({
    filter: t.Optional(FilterOverPlayersSchema),
    search: t.Optional(SearchOverPlayersSchema),
    sort: t.Optional(
      t.Array(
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
      ),
    ),
    range: t.Optional(RangeOverPlayersSchema),
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  get_tournaments_tournamentIdOrSlug_playersResponse400: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_playersResponse401: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_playersResponse403: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_playersResponse404: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_playersResponse422: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_rostersParams: t.Object({
    tournament_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A tournament ID or slug' },
    ),
  }),
  get_tournaments_tournamentIdOrSlug_rostersResponse400: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_rostersResponse401: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_rostersResponse403: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_rostersResponse404: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_rostersResponse422: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_standingsParams: t.Object({
    tournament_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A tournament ID or slug' },
    ),
  }),
  get_tournaments_tournamentIdOrSlug_standingsQuery: t.Object({
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  get_tournaments_tournamentIdOrSlug_standingsResponse400: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_standingsResponse401: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_standingsResponse403: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_standingsResponse404: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_standingsResponse422: t.Object({
    error: t.Optional(t.String()),
  }),
  get_tournaments_tournamentIdOrSlug_teamsParams: t.Object({
    tournament_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A tournament ID or slug' },
    ),
  }),
  get_tournaments_tournamentIdOrSlug_teamsQuery: t.Object({
    filter: t.Optional(FilterOverTeamsSchema),
    search: t.Optional(SearchOverTeamsSchema),
    sort: t.Optional(
      t.Array(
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
      ),
    ),
    range: t.Optional(RangeOverTeamsSchema),
    page: t.Optional(
      t.Union([
        t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 }),
        t.Object(
          {
            number: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
            size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  get_tournaments_tournamentIdOrSlug_teamsResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlug_teamsResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlug_teamsResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlug_teamsResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_tournaments_tournamentIdOrSlug_teamsResponse422: t.Object({ error: t.Optional(t.String()) }),
} as const

export type TournamentsModel = {
  [k in keyof typeof TournamentsModel]: UnwrapSchema<(typeof TournamentsModel)[k]>
}
