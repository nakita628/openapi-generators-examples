import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EventSchema = z.object({
  city: z.string().exactOptional(),
  critic_name: z.string().exactOptional(),
  event_detail_url: z.string().exactOptional(),
  event_id: z.int().exactOptional(),
  event_name: z.string().exactOptional(),
  event_schedule_id: z.int().exactOptional(),
  festival: z.boolean().exactOptional(),
  film_rating: z.boolean().exactOptional(),
  free: z.boolean().exactOptional(),
  kid_friendly: z.boolean().exactOptional(),
  last_chance: z.boolean().exactOptional(),
  last_modified: z.string().exactOptional(),
  long_running_show: z.boolean().exactOptional(),
  previews_and_openings: z.boolean().exactOptional(),
  recur_days: z.array(z.string()).exactOptional(),
  recurring_start_date: z.string().exactOptional(),
  state: z.string().exactOptional(),
  times_pick: z.boolean().exactOptional(),
  web_description: z.string().exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getQueryJsonHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    latitude: z.string().exactOptional(),
    longitude: z.string().exactOptional(),
    elevation: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sw: z.string().exactOptional(),
    query: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    date_range: z.string().exactOptional(),
    facets: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .default(0)
      .exactOptional(),
    sort: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.object({ results: z.array(EventSchema).exactOptional() }),
})
