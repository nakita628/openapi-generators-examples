import { t, type UnwrapSchema } from 'elysia'
import {
  FilterOverLeaguesSchema,
  FilterOverMatchesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  RangeOverLeaguesSchema,
  RangeOverMatchesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
} from '../../components/schemas'

export const LeaguesModel = {
  get_leaguesQuery: t.Object({
    search: t.Optional(SearchOverLeaguesSchema),
    sort: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'id',
            '-id',
            'modified_at',
            '-modified_at',
            'name',
            '-name',
            'slug',
            '-slug',
            'url',
            '-url',
          ],
          { default: undefined },
        ),
        { minItems: 1 },
      ),
    ),
    range: t.Optional(RangeOverLeaguesSchema),
    filter: t.Optional(FilterOverLeaguesSchema),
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
  get_leaguesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_leaguesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_leaguesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_leaguesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_leaguesResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlugParams: t.Object({
    league_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9:_-]+$', minLength: 1 }),
      ],
      { description: 'A league ID or slug' },
    ),
  }),
  get_leagues_leagueIdOrSlugResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlugResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlugResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlugResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlugResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matchesParams: t.Object({
    league_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9:_-]+$', minLength: 1 }),
      ],
      { description: 'A league ID or slug' },
    ),
  }),
  get_leagues_leagueIdOrSlug_matchesQuery: t.Object({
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
  get_leagues_leagueIdOrSlug_matchesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matchesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matchesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matchesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matchesResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matches_pastParams: t.Object({
    league_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9:_-]+$', minLength: 1 }),
      ],
      { description: 'A league ID or slug' },
    ),
  }),
  get_leagues_leagueIdOrSlug_matches_pastQuery: t.Object({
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
  get_leagues_leagueIdOrSlug_matches_pastResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matches_pastResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matches_pastResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matches_pastResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matches_pastResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_matches_runningParams: t.Object({
    league_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9:_-]+$', minLength: 1 }),
      ],
      { description: 'A league ID or slug' },
    ),
  }),
  get_leagues_leagueIdOrSlug_matches_runningQuery: t.Object({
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
  get_leagues_leagueIdOrSlug_matches_runningResponse400: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_matches_runningResponse401: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_matches_runningResponse403: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_matches_runningResponse404: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_matches_runningResponse422: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_matches_upcomingParams: t.Object({
    league_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9:_-]+$', minLength: 1 }),
      ],
      { description: 'A league ID or slug' },
    ),
  }),
  get_leagues_leagueIdOrSlug_matches_upcomingQuery: t.Object({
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
  get_leagues_leagueIdOrSlug_matches_upcomingResponse400: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_matches_upcomingResponse401: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_matches_upcomingResponse403: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_matches_upcomingResponse404: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_matches_upcomingResponse422: t.Object({
    error: t.Optional(t.String()),
  }),
  get_leagues_leagueIdOrSlug_seriesParams: t.Object({
    league_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9:_-]+$', minLength: 1 }),
      ],
      { description: 'A league ID or slug' },
    ),
  }),
  get_leagues_leagueIdOrSlug_seriesQuery: t.Object({
    filter: t.Optional(FilterOverSeriesSchema),
    search: t.Optional(SearchOverSeriesSchema),
    sort: t.Optional(
      t.Array(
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
      ),
    ),
    range: t.Optional(RangeOverSeriesSchema),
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
  get_leagues_leagueIdOrSlug_seriesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_seriesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_seriesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_seriesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_seriesResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_tournamentsParams: t.Object({
    league_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9:_-]+$', minLength: 1 }),
      ],
      { description: 'A league ID or slug' },
    ),
  }),
  get_leagues_leagueIdOrSlug_tournamentsQuery: t.Object({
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
  get_leagues_leagueIdOrSlug_tournamentsResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_tournamentsResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_tournamentsResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_tournamentsResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_leagues_leagueIdOrSlug_tournamentsResponse422: t.Object({ error: t.Optional(t.String()) }),
} as const

export type LeaguesModel = {
  [k in keyof typeof LeaguesModel]: UnwrapSchema<(typeof LeaguesModel)[k]>
}
