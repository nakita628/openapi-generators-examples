import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type(
        type({
          'episode_id?': type('number.integer').describe('The TVmaze episode ID'),
          'marked_at?': type('number.integer').describe(
            'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
          ),
          'type?': MarkTypeSchema,
        }),
      ).array(),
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
      type({
        episode_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'tvmaze_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'thetvdb_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'imdb_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type(
        type({
          'airdate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('The episode airdate'),
          'episode?': type('number.integer').describe('The episode number'),
          'marked_at?': type('number.integer').describe(
            'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
          ),
          'season?': type('number.integer').describe('The season number'),
          'type?': MarkTypeSchema,
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrobble/shows/:show_id',
    describeRoute({
      description: 'This endpoint can be used by all users, even without premium',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MarkedEpisodeSchema).array()) } },
          description: 'An array of marked episodes',
        },
      },
      summary: 'List watched and acquired episodes for a show',
      tags: ['scrobbling'],
    }),
    validator(
      'param',
      type({
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'embed?': "'episode'" })),
    (c) => { throw new Error('Not implemented') },
  )
