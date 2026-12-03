import { t, type UnwrapSchema } from 'elysia'
import {
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
} from '../../components/schemas'

export const PlayersModel = {
  get_playersQuery: t.Object({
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
  get_playersResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_playersResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_playersResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_playersResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_playersResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlugParams: t.Object({
    player_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A player ID or slug' },
    ),
  }),
  get_players_playerIdOrSlugResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlugResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlugResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlugResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlugResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlug_matchesParams: t.Object({
    player_id_or_slug: t.Union(
      [
        t.Integer({ minimum: 1, maximum: 9007199254740991 }),
        t.String({ pattern: '^[a-z0-9_-]+$', minLength: 1 }),
      ],
      { description: 'A player ID or slug' },
    ),
  }),
  get_players_playerIdOrSlug_matchesQuery: t.Object({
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
  get_players_playerIdOrSlug_matchesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlug_matchesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlug_matchesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlug_matchesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_players_playerIdOrSlug_matchesResponse422: t.Object({ error: t.Optional(t.String()) }),
} as const

export type PlayersModel = {
  [k in keyof typeof PlayersModel]: UnwrapSchema<(typeof PlayersModel)[k]>
}
