import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SeasonsSchema, AnimeSearchSchema } from '../components'

export const seasonsHandler = new Hono()
  .get(
    '/seasons/now',
    describeRoute({
      tags: ['seasons'],
      operationId: 'getSeasonNow',
      responses: {
        '200': {
          description: 'Returns current seasonal anime',
          content: { 'application/json': { schema: resolver(AnimeSearchSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.stringbool().exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        continuing: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seasons/:year/:season',
    describeRoute({
      tags: ['seasons'],
      operationId: 'getSeason',
      responses: {
        '200': {
          description: 'Returns seasonal anime',
          content: { 'application/json': { schema: resolver(AnimeSearchSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        season: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.stringbool().exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        continuing: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seasons',
    describeRoute({
      tags: ['seasons'],
      operationId: 'getSeasonsList',
      responses: {
        '200': {
          description: 'Returns available list of seasons',
          content: { 'application/json': { schema: resolver(SeasonsSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seasons/upcoming',
    describeRoute({
      tags: ['seasons'],
      operationId: 'getSeasonUpcoming',
      responses: {
        '200': {
          description: "Returns upcoming season's anime",
          content: { 'application/json': { schema: resolver(AnimeSearchSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.stringbool().exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        continuing: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
