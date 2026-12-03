import { t } from 'elysia'

export const EventSchema = t.Object({
  city: t.Optional(t.String()),
  critic_name: t.Optional(t.String()),
  event_detail_url: t.Optional(t.String()),
  event_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  event_name: t.Optional(t.String()),
  event_schedule_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  festival: t.Optional(t.Boolean()),
  film_rating: t.Optional(t.Boolean()),
  free: t.Optional(t.Boolean()),
  kid_friendly: t.Optional(t.Boolean()),
  last_chance: t.Optional(t.Boolean()),
  last_modified: t.Optional(t.String()),
  long_running_show: t.Optional(t.Boolean()),
  previews_and_openings: t.Optional(t.Boolean()),
  recur_days: t.Optional(t.Array(t.String())),
  recurring_start_date: t.Optional(t.String()),
  state: t.Optional(t.String()),
  times_pick: t.Optional(t.Boolean()),
  web_description: t.Optional(t.String()),
})
