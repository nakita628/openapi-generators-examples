import { Schema } from 'effect'

export const EventSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  critic_name: Schema.optionalKey(Schema.String),
  event_detail_url: Schema.optionalKey(Schema.String),
  event_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  event_name: Schema.optionalKey(Schema.String),
  event_schedule_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  festival: Schema.optionalKey(Schema.Boolean),
  film_rating: Schema.optionalKey(Schema.Boolean),
  free: Schema.optionalKey(Schema.Boolean),
  kid_friendly: Schema.optionalKey(Schema.Boolean),
  last_chance: Schema.optionalKey(Schema.Boolean),
  last_modified: Schema.optionalKey(Schema.String),
  long_running_show: Schema.optionalKey(Schema.Boolean),
  previews_and_openings: Schema.optionalKey(Schema.Boolean),
  recur_days: Schema.optionalKey(Schema.Array(Schema.String)),
  recurring_start_date: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  times_pick: Schema.optionalKey(Schema.Boolean),
  web_description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
