import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.array(
        v.partial(
          v.object({
            episode_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The TVmaze episode ID'),
            ),
            marked_at: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              ),
            ),
            type: MarkTypeSchema,
          }),
        ),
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
      v.object({
        episode_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.partial(
        v.object({
          tvmaze_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          thetvdb_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          imdb_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.array(
        v.partial(
          v.object({
            airdate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('The episode airdate'),
            ),
            episode: v.pipe(v.pipe(v.number(), v.integer()), v.description('The episode number')),
            marked_at: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              ),
            ),
            season: v.pipe(v.pipe(v.number(), v.integer()), v.description('The season number')),
            type: MarkTypeSchema,
          }),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(MarkedEpisodeSchema)) } },
          description: 'An array of marked episodes',
        },
      },
      summary: 'List watched and acquired episodes for a show',
      tags: ['scrobbling'],
    }),
    validator(
      'param',
      v.object({
        show_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ embed: v.literal('episode') }))),
    (c) => { throw new Error('Not implemented') },
  )
