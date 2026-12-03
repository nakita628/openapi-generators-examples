import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
