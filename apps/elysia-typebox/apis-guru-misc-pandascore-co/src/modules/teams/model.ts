import { t, type UnwrapSchema } from 'elysia'
import {
  FilterOverLeaguesSchema,
  FilterOverMatchesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  FilterOverTeamsSchema,
  RangeOverLeaguesSchema,
  RangeOverMatchesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  RangeOverTeamsSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverTeamsSchema,
} from '../../components/schemas'

export const TeamsModel = {
  get_teamsQuery: t.Object({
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
  get_teamsResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_teamsResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_teamsResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_teamsResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_teamsResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlugParams: t.Object({
    team_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A team ID or slug' },
    ),
  }),
  get_teams_teamIdOrSlugResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlugResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlugResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlugResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlugResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_leaguesParams: t.Object({
    team_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A team ID or slug' },
    ),
  }),
  get_teams_teamIdOrSlug_leaguesQuery: t.Object({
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
  get_teams_teamIdOrSlug_leaguesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_leaguesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_leaguesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_leaguesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_leaguesResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_matchesParams: t.Object({
    team_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A team ID or slug' },
    ),
  }),
  get_teams_teamIdOrSlug_matchesQuery: t.Object({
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
  get_teams_teamIdOrSlug_matchesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_matchesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_matchesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_matchesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_matchesResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_seriesParams: t.Object({
    team_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A team ID or slug' },
    ),
  }),
  get_teams_teamIdOrSlug_seriesQuery: t.Object({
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
  get_teams_teamIdOrSlug_seriesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_seriesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_seriesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_seriesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_seriesResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_tournamentsParams: t.Object({
    team_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A team ID or slug' },
    ),
  }),
  get_teams_teamIdOrSlug_tournamentsQuery: t.Object({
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
  get_teams_teamIdOrSlug_tournamentsResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_tournamentsResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_tournamentsResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_tournamentsResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_teams_teamIdOrSlug_tournamentsResponse422: t.Object({ error: t.Optional(t.String()) }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
