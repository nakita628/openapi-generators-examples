import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EventSchema = type({
  'city?': 'string',
  'critic_name?': 'string',
  'event_detail_url?': 'string',
  'event_id?': 'number.integer',
  'event_name?': 'string',
  'event_schedule_id?': 'number.integer',
  'festival?': 'boolean',
  'film_rating?': 'boolean',
  'free?': 'boolean',
  'kid_friendly?': 'boolean',
  'last_chance?': 'boolean',
  'last_modified?': 'string',
  'long_running_show?': 'boolean',
  'previews_and_openings?': 'boolean',
  'recur_days?': 'string[]',
  'recurring_start_date?': 'string',
  'state?': 'string',
  'times_pick?': 'boolean',
  'web_description?': 'string',
})

export type Event = typeof EventSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getQueryJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'latitude?': 'string',
      'longitude?': 'string',
      'elevation?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sw?': 'string',
      'query?': 'string',
      'filter?': 'string',
      'date_range?': 'string',
      'facets?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'sort?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'results?': type(EventSchema).array() })['~standard'] },
})
