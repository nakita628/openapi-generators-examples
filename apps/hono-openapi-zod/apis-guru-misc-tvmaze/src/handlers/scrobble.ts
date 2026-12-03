import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BulkResponseSchema, MarkTypeSchema, MarkedEpisodeSchema } from '../components'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/episodes',
    describeRoute({
      description: 'This endpoint can be used by all users, even without premium',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BulkResponseSchema) } },
          description: 'All episodes were succesfully marked',
        },
        '207': {
          content: { 'application/json': { schema: resolver(BulkResponseSchema) } },
          description: 'Some episodes were succesfully marked, but there are errors',
        },
        '422': {
          content: { 'application/json': { schema: resolver(BulkResponseSchema) } },
          description: 'None of the episodes were succesfully marked',
        },
      },
      summary: 'Mark episodes as acquired or watched based on their IDs',
      tags: ['scrobbling'],
    }),
    validator(
      'json',
      z.array(
        z.object({
          episode_id: z.int().meta({ description: 'The TVmaze episode ID' }).exactOptional(),
          marked_at: z
            .int()
            .meta({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            })
            .exactOptional(),
          type: MarkTypeSchema.exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scrobble/episodes/:episode_id',
    describeRoute({
      description: 'This endpoint can be used by all users, even without premium',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MarkedEpisodeSchema) } },
          description: 'this episode is now marked',
        },
        '404': { description: 'this episode does not exist' },
        '422': { description: 'invalid input data' },
      },
      summary: 'Mark an episode as acquired or watched based on its ID',
      tags: ['scrobbling'],
    }),
    validator(
      'param',
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', MarkedEpisodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/shows',
    describeRoute({
      description:
        'To specify a show, supply either `tvmaze_id`, `thetvdb_id` or `imdb_id`. To specify an episode, supply either both `season` and `episode`, or `airdate`.\n\nThis endpoint can be used by all users, even without premium.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BulkResponseSchema) } },
          description: 'All episodes were succesfully marked',
        },
        '207': {
          content: { 'application/json': { schema: resolver(BulkResponseSchema) } },
          description: 'Some episodes were succesfully marked, but there are errors',
        },
        '422': {
          content: { 'application/json': { schema: resolver(BulkResponseSchema) } },
          description: 'None of the episodes were succesfully marked',
        },
      },
      summary: 'Mark episodes within a show as acquired or watched based on their attributes',
      tags: ['scrobbling'],
    }),
    validator(
      'query',
      z.object({
        tvmaze_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        thetvdb_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        imdb_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.array(
        z.object({
          airdate: z.iso.date().meta({ description: 'The episode airdate' }).exactOptional(),
          episode: z.int().meta({ description: 'The episode number' }).exactOptional(),
          marked_at: z
            .int()
            .meta({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            })
            .exactOptional(),
          season: z.int().meta({ description: 'The season number' }).exactOptional(),
          type: MarkTypeSchema.exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrobble/shows/:show_id',
    describeRoute({
      description: 'This endpoint can be used by all users, even without premium',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MarkedEpisodeSchema)) } },
          description: 'An array of marked episodes',
        },
      },
      summary: 'List watched and acquired episodes for a show',
      tags: ['scrobbling'],
    }),
    validator(
      'param',
      z.object({
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ embed: z.literal('episode').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
