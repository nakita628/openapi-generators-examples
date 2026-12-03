import { Type, type Static } from 'typebox'

export const EventSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    critic_name: Type.Optional(Type.String()),
    event_detail_url: Type.Optional(Type.String()),
    event_id: Type.Optional(Type.Integer()),
    event_name: Type.Optional(Type.String()),
    event_schedule_id: Type.Optional(Type.Integer()),
    festival: Type.Optional(Type.Boolean()),
    film_rating: Type.Optional(Type.Boolean()),
    free: Type.Optional(Type.Boolean()),
    kid_friendly: Type.Optional(Type.Boolean()),
    last_chance: Type.Optional(Type.Boolean()),
    last_modified: Type.Optional(Type.String()),
    long_running_show: Type.Optional(Type.Boolean()),
    previews_and_openings: Type.Optional(Type.Boolean()),
    recur_days: Type.Optional(Type.Array(Type.String())),
    recurring_start_date: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    times_pick: Type.Optional(Type.Boolean()),
    web_description: Type.Optional(Type.String()),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
