import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LeagueModifiedAtSchema,
  LeagueNameSchema,
  LeagueSlugSchema,
  LeagueURLSchema,
  OpponentTypeSchema,
  SerieBeginAtSchema,
  SerieDescriptionSchema,
  SerieEndAtSchema,
  SerieModifiedAtSchema,
  SerieNameSchema,
  SerieSeasonSchema,
  SerieSlugSchema,
  SerieTierSchema,
  TournamentBeginAtSchema,
  TournamentEndAtSchema,
  TournamentModifiedAtSchema,
  TournamentNameSchema,
  TournamentPrizepoolSchema,
  TournamentSlugSchema,
  VideogameSlugSchema,
  VideogameVersionSchema,
  SearchOverLeaguesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverShortVideogameVersionsSchema,
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  LeaguesResponse,
  SeriesResponse,
  ShortTournamentsResponse,
  ShortVideogameVersionsResponse,
  VideogameResponse,
  VideogamesResponse,
} from '../components'

export const videogamesHandler = new Hono()
  .get(
    '/videogames',
    describeRoute({
      description: 'List videogames',
      operationId: 'get_videogames',
      responses: {
        '200': VideogamesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'List videogames',
      tags: ['Videogames'],
    }),
    validator(
      'query',
      type({
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videogames/:videogame_id_or_slug',
    describeRoute({
      description: 'Get a single videogame by ID or by slug',
      operationId: 'get_videogames_videogameIdOrSlug',
      responses: {
        '200': VideogameResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get a videogame',
      tags: ['Videogames'],
    }),
    validator(
      'param',
      type({
        videogame_id_or_slug: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 3 | 4 | 14 | 20 | 22 | 23 | 24 | 25 | 26')
                .describe('A videogame ID'),
              VideogameSlugSchema,
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('A videogame ID or slug'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videogames/:videogame_id_or_slug/leagues',
    describeRoute({
      operationId: 'get_videogames_videogameIdOrSlug_leagues',
      responses: {
        '200': LeaguesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      tags: ['Videogames'],
    }),
    validator(
      'param',
      type({
        videogame_id_or_slug: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 3 | 4 | 14 | 20 | 22 | 23 | 24 | 25 | 26')
                .describe('A videogame ID'),
              VideogameSlugSchema,
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('A videogame ID or slug'),
      }),
    ),
    validator(
      'query',
      type({
        'search?': SearchOverLeaguesSchema,
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'id' | '-id' | 'modified_at' | '-modified_at' | 'name' | '-name' | 'slug' | '-slug' | 'url' | '-url'",
            ).array(),
          ).and(type('unknown[] >= 1')),
        ),
        'range?': type({
          'id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] == 2')),
          ),
          'modified_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(LeagueModifiedAtSchema).array()).and(type('unknown[] == 2')),
          ),
          'name?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(LeagueNameSchema).array()).and(type('unknown[] == 2')),
          ),
          'slug?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(LeagueSlugSchema).array()).and(type('unknown[] == 2')),
          ),
          'url?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(LeagueURLSchema).array()).and(type('unknown[] == 2')),
          ),
          '+': 'reject',
        }).narrow((data) => Object.keys(data).length >= 1),
        'filter?': type({
          'id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
          'modified_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(LeagueModifiedAtSchema).array()).and(type('unknown[] >= 1')),
          ),
          'name?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(LeagueNameSchema).array()).and(type('unknown[] >= 1')),
          ),
          'slug?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(LeagueSlugSchema).array()).and(type('unknown[] >= 1')),
          ),
          'url?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(LeagueURLSchema).array()).and(type('unknown[] >= 1')),
          ),
          '+': 'reject',
        }).narrow((data) => Object.keys(data).length >= 1),
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videogames/:videogame_id_or_slug/series',
    describeRoute({
      description: 'List series for the given videogame',
      operationId: 'get_videogames_videogameIdOrSlug_series',
      responses: {
        '200': SeriesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'List series for a videogame',
      tags: ['Videogames'],
    }),
    validator(
      'param',
      type({
        videogame_id_or_slug: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 3 | 4 | 14 | 20 | 22 | 23 | 24 | 25 | 26')
                .describe('A videogame ID'),
              VideogameSlugSchema,
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('A videogame ID or slug'),
      }),
    ),
    validator(
      'query',
      type({
        'filter?': type({
          'begin_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieBeginAtSchema).array()).and(type('unknown[] >= 1')),
          ),
          'description?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieDescriptionSchema).array()).and(type('unknown[] >= 1')),
          ),
          'end_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieEndAtSchema).array()).and(type('unknown[] >= 1')),
          ),
          'id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
          'league_id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
          'modified_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieModifiedAtSchema).array()).and(type('unknown[] >= 1')),
          ),
          'name?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieNameSchema).array()).and(type('unknown[] >= 1')),
          ),
          'season?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieSeasonSchema).array()).and(type('unknown[] >= 1')),
          ),
          'slug?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieSlugSchema).array()).and(type('unknown[] >= 1')),
          ),
          'tier?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieTierSchema).array()).and(type('unknown[] >= 1')),
          ),
          'winner_id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1'),
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
          'winner_type?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(OpponentTypeSchema).array()).and(type('unknown[] >= 1')),
          ),
          'year?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 2012'),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
          '+': 'reject',
        }).narrow((data) => Object.keys(data).length >= 1),
        'search?': SearchOverSeriesSchema,
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
          ).and(type('unknown[] >= 1')),
        ),
        'range?': type({
          'begin_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieBeginAtSchema).array()).and(type('unknown[] == 2')),
          ),
          'description?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieDescriptionSchema).array()).and(type('unknown[] == 2')),
          ),
          'end_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieEndAtSchema).array()).and(type('unknown[] == 2')),
          ),
          'id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] == 2')),
          ),
          'league_id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] == 2')),
          ),
          'modified_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieModifiedAtSchema).array()).and(type('unknown[] == 2')),
          ),
          'name?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieNameSchema).array()).and(type('unknown[] == 2')),
          ),
          'season?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieSeasonSchema).array()).and(type('unknown[] == 2')),
          ),
          'slug?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieSlugSchema).array()).and(type('unknown[] == 2')),
          ),
          'tier?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(SerieTierSchema).array()).and(type('unknown[] == 2')),
          ),
          'winner_id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1'),
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
              ).array(),
            ).and(type('unknown[] == 2')),
          ),
          'winner_type?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(OpponentTypeSchema).array()).and(type('unknown[] == 2')),
          ),
          'year?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 2012'),
              ).array(),
            ).and(type('unknown[] == 2')),
          ),
          '+': 'reject',
        }).narrow((data) => Object.keys(data).length >= 1),
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videogames/:videogame_id_or_slug/tournaments',
    describeRoute({
      description: 'List tournaments of the given videogame',
      operationId: 'get_videogames_videogameIdOrSlug_tournaments',
      responses: {
        '200': ShortTournamentsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get tournaments for a videogame',
      tags: ['Videogames'],
    }),
    validator(
      'param',
      type({
        videogame_id_or_slug: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 3 | 4 | 14 | 20 | 22 | 23 | 24 | 25 | 26')
                .describe('A videogame ID'),
              VideogameSlugSchema,
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('A videogame ID or slug'),
      }),
    ),
    validator(
      'query',
      type({
        'filter?': type({
          'begin_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentBeginAtSchema).array()).and(type('unknown[] >= 1')),
          ),
          'end_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentEndAtSchema).array()).and(type('unknown[] >= 1')),
          ),
          'id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
          'live_supported?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether live is supported'),
          'modified_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentModifiedAtSchema).array()).and(type('unknown[] >= 1')),
          ),
          'name?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentNameSchema).array()).and(type('unknown[] >= 1')),
          ),
          'prizepool?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentPrizepoolSchema).array()).and(type('unknown[] >= 1')),
          ),
          'serie_id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
          'slug?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentSlugSchema).array()).and(type('unknown[] >= 1')),
          ),
          'winner_id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1'),
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
          'winner_type?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(OpponentTypeSchema).array()).and(type('unknown[] >= 1')),
          ),
          '+': 'reject',
        }).narrow((data) => Object.keys(data).length >= 1),
        'range?': type({
          'begin_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentBeginAtSchema).array()).and(type('unknown[] == 2')),
          ),
          'end_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentEndAtSchema).array()).and(type('unknown[] == 2')),
          ),
          'id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] == 2')),
          ),
          'modified_at?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentModifiedAtSchema).array()).and(type('unknown[] == 2')),
          ),
          'name?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentNameSchema).array()).and(type('unknown[] == 2')),
          ),
          'prizepool?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentPrizepoolSchema).array()).and(type('unknown[] == 2')),
          ),
          'serie_id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
              ).array(),
            ).and(type('unknown[] == 2')),
          ),
          'slug?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TournamentSlugSchema).array()).and(type('unknown[] == 2')),
          ),
          'winner_id?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1'),
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
              ).array(),
            ).and(type('unknown[] == 2')),
          ),
          'winner_type?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(OpponentTypeSchema).array()).and(type('unknown[] == 2')),
          ),
          '+': 'reject',
        }).narrow((data) => Object.keys(data).length >= 1),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
          ).and(type('unknown[] >= 1')),
        ),
        'search?': SearchOverShortTournamentsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videogames/:videogame_id_or_slug/versions',
    describeRoute({
      description: 'List available versions for a given videogame',
      operationId: 'get_videogames_videogameIdOrSlug_versions',
      responses: {
        '200': ShortVideogameVersionsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'List videogame versions',
      tags: ['Videogames'],
    }),
    validator(
      'param',
      type({
        videogame_id_or_slug: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 3 | 4 | 14 | 20 | 22 | 23 | 24 | 25 | 26')
                .describe('A videogame ID'),
              VideogameSlugSchema,
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('A videogame ID or slug'),
      }),
    ),
    validator(
      'query',
      type({
        'filter?': type({
          'current?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether this videogame version is current'),
          'name?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(VideogameVersionSchema).array()).and(type('unknown[] >= 1')),
          ),
          '+': 'reject',
        }).narrow((data) => Object.keys(data).length >= 1),
        'range?': type({
          'current?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Whether this videogame version is current'),
              ).array(),
            ).and(type('unknown[] == 2')),
          ),
          'name?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(VideogameVersionSchema).array()).and(type('unknown[] == 2')),
          ),
          '+': 'reject',
        }).narrow((data) => Object.keys(data).length >= 1),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'current' | '-current' | 'name' | '-name'").array()).and(
            type('unknown[] >= 1'),
          ),
        ),
        'search?': SearchOverShortVideogameVersionsSchema,
        'page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            type({
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1'),
              'size?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 100'),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
