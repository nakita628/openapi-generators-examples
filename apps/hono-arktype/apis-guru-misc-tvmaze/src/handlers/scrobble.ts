import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MarkTypeSchema, MarkedEpisodeSchema } from '../components'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/episodes',
    sValidator(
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
    sValidator(
      'param',
      type({
        episode_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', MarkedEpisodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/shows',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'embed?': "'episode'" })),
    (c) => { throw new Error('Not implemented') },
  )
