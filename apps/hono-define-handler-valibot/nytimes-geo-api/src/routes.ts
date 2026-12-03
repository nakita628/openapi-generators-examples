import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EventSchema = v.partial(
  v.object({
    city: v.string(),
    critic_name: v.string(),
    event_detail_url: v.string(),
    event_id: v.pipe(v.number(), v.integer()),
    event_name: v.string(),
    event_schedule_id: v.pipe(v.number(), v.integer()),
    festival: v.boolean(),
    film_rating: v.boolean(),
    free: v.boolean(),
    kid_friendly: v.boolean(),
    last_chance: v.boolean(),
    last_modified: v.string(),
    long_running_show: v.boolean(),
    previews_and_openings: v.boolean(),
    recur_days: v.array(v.string()),
    recurring_start_date: v.string(),
    state: v.string(),
    times_pick: v.boolean(),
    web_description: v.string(),
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getQueryJsonHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    latitude: v.optional(v.string()),
    longitude: v.optional(v.string()),
    elevation: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    sw: v.optional(v.string()),
    query: v.optional(v.string()),
    filter: v.optional(v.string()),
    date_range: v.optional(v.string()),
    facets: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    sort: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.partial(v.object({ results: v.array(EventSchema) })),
})
