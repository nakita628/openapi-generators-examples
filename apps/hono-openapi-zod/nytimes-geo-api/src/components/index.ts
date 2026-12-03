import * as z from 'zod'

export const EventSchema = z
  .object({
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
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
