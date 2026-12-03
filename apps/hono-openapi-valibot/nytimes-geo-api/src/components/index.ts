import * as v from 'valibot'

export const EventSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
