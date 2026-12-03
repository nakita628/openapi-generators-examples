import { t, type UnwrapSchema } from 'elysia'
import {
  FilterOverLeaguesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  FilterOverShortVideogameVersionsSchema,
  RangeOverLeaguesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  RangeOverShortVideogameVersionsSchema,
  SearchOverLeaguesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverShortVideogameVersionsSchema,
} from '../../components/schemas'

export const VideogamesModel = {
  get_videogamesQuery: t.Object({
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
  get_videogamesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_videogamesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_videogamesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_videogamesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_videogamesResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlugParams: t.Object({
    videogame_id_or_slug: t.Union(
      [
        t.UnionEnum([1, 3, 4, 14, 20, 22, 23, 24, 25, 26], {
          description: 'A videogame ID',
          default: undefined,
        }),
        t.UnionEnum(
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
        ),
      ],
      { description: 'A videogame ID or slug' },
    ),
  }),
  get_videogames_videogameIdOrSlugResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlugResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlugResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlugResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlugResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_leaguesParams: t.Object({
    videogame_id_or_slug: t.Union(
      [
        t.UnionEnum([1, 3, 4, 14, 20, 22, 23, 24, 25, 26], {
          description: 'A videogame ID',
          default: undefined,
        }),
        t.UnionEnum(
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
        ),
      ],
      { description: 'A videogame ID or slug' },
    ),
  }),
  get_videogames_videogameIdOrSlug_leaguesQuery: t.Object({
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
  get_videogames_videogameIdOrSlug_leaguesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_leaguesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_leaguesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_leaguesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_leaguesResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_seriesParams: t.Object({
    videogame_id_or_slug: t.Union(
      [
        t.UnionEnum([1, 3, 4, 14, 20, 22, 23, 24, 25, 26], {
          description: 'A videogame ID',
          default: undefined,
        }),
        t.UnionEnum(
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
        ),
      ],
      { description: 'A videogame ID or slug' },
    ),
  }),
  get_videogames_videogameIdOrSlug_seriesQuery: t.Object({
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
  get_videogames_videogameIdOrSlug_seriesResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_seriesResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_seriesResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_seriesResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_seriesResponse422: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_tournamentsParams: t.Object({
    videogame_id_or_slug: t.Union(
      [
        t.UnionEnum([1, 3, 4, 14, 20, 22, 23, 24, 25, 26], {
          description: 'A videogame ID',
          default: undefined,
        }),
        t.UnionEnum(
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
        ),
      ],
      { description: 'A videogame ID or slug' },
    ),
  }),
  get_videogames_videogameIdOrSlug_tournamentsQuery: t.Object({
    filter: t.Optional(FilterOverShortTournamentsSchema),
    range: t.Optional(RangeOverShortTournamentsSchema),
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
    search: t.Optional(SearchOverShortTournamentsSchema),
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
  get_videogames_videogameIdOrSlug_tournamentsResponse400: t.Object({
    error: t.Optional(t.String()),
  }),
  get_videogames_videogameIdOrSlug_tournamentsResponse401: t.Object({
    error: t.Optional(t.String()),
  }),
  get_videogames_videogameIdOrSlug_tournamentsResponse403: t.Object({
    error: t.Optional(t.String()),
  }),
  get_videogames_videogameIdOrSlug_tournamentsResponse404: t.Object({
    error: t.Optional(t.String()),
  }),
  get_videogames_videogameIdOrSlug_tournamentsResponse422: t.Object({
    error: t.Optional(t.String()),
  }),
  get_videogames_videogameIdOrSlug_versionsParams: t.Object({
    videogame_id_or_slug: t.Union(
      [
        t.UnionEnum([1, 3, 4, 14, 20, 22, 23, 24, 25, 26], {
          description: 'A videogame ID',
          default: undefined,
        }),
        t.UnionEnum(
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
        ),
      ],
      { description: 'A videogame ID or slug' },
    ),
  }),
  get_videogames_videogameIdOrSlug_versionsQuery: t.Object({
    filter: t.Optional(FilterOverShortVideogameVersionsSchema),
    range: t.Optional(RangeOverShortVideogameVersionsSchema),
    sort: t.Optional(
      t.Array(t.UnionEnum(['current', '-current', 'name', '-name'], { default: undefined }), {
        minItems: 1,
      }),
    ),
    search: t.Optional(SearchOverShortVideogameVersionsSchema),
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
  get_videogames_videogameIdOrSlug_versionsResponse400: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_versionsResponse401: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_versionsResponse403: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_versionsResponse404: t.Object({ error: t.Optional(t.String()) }),
  get_videogames_videogameIdOrSlug_versionsResponse422: t.Object({ error: t.Optional(t.String()) }),
} as const

export type VideogamesModel = {
  [k in keyof typeof VideogamesModel]: UnwrapSchema<(typeof VideogamesModel)[k]>
}
