import { t, type UnwrapSchema } from 'elysia'

export const DiscoursePostEventModel = {
  listEventsQuery: t.Object({
    include_details: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    include_card: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    include_subcategories: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    post_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    attending_user: t.Optional(t.String()),
    before: t.Optional(t.Date()),
    after: t.Optional(t.Date()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    tags: t.Optional(t.Array(t.String())),
    search: t.Optional(t.String()),
    status: t.Optional(t.UnionEnum(['public', 'private', 'standalone'], { default: undefined })),
  }),
  listEventsResponse200: t.Object(
    {
      events: t.Array(
        t.Object(
          {
            id: t.Integer({ maximum: 9007199254740991 }),
            category_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            name: t.Optional(t.Union([t.String(), t.Null()])),
            recurrence: t.Optional(t.Union([t.String(), t.Null()])),
            recurrence_until: t.Optional(t.Union([t.Date(), t.Null()])),
            starts_at: t.Union([t.Date(), t.Null()]),
            ends_at: t.Union([t.Date(), t.Null()]),
            rrule: t.Optional(t.String()),
            show_local_time: t.Boolean(),
            timezone: t.Union([t.String(), t.Null()]),
            duration: t.Optional(t.String({ pattern: '^\\d{2}:\\d{2}:\\d{2}$' })),
            all_day: t.Optional(t.Boolean()),
            custom_fields: t.Optional(t.Union([t.Object({}), t.Null()])),
            post: t.Object(
              {
                id: t.Integer({ maximum: 9007199254740991 }),
                post_number: t.Integer({ maximum: 9007199254740991 }),
                url: t.String(),
                category_slug: t.String(),
                topic: t.Object(
                  {
                    id: t.Integer({ maximum: 9007199254740991 }),
                    title: t.String(),
                    tags: t.Array(t.String()),
                    tags_descriptions: t.Object({}),
                    slug: t.String(),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
            occurrences: t.Array(
              t.Object(
                {
                  starts_at: t.Union([t.String(), t.Null()]),
                  ends_at: t.Union([t.String(), t.Null()]),
                },
                { additionalProperties: false },
              ),
            ),
            can_act_on_discourse_post_event: t.Union([t.Boolean(), t.Null()]),
            can_update_attendance: t.Union([t.Boolean(), t.Null()]),
            creator: t.Optional(
              t.Object(
                {
                  id: t.Integer({ maximum: 9007199254740991 }),
                  username: t.String(),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  avatar_template: t.String(),
                },
                { additionalProperties: false },
              ),
            ),
            hosts: t.Optional(
              t.Array(
                t.Object(
                  {
                    id: t.Integer({ maximum: 9007199254740991 }),
                    username: t.String(),
                    name: t.Optional(t.Union([t.String(), t.Null()])),
                    avatar_template: t.String(),
                    title: t.Optional(t.Union([t.String(), t.Null()])),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
            is_closed: t.Boolean(),
            is_expired: t.Boolean(),
            is_ongoing: t.Boolean(),
            is_private: t.Boolean(),
            is_public: t.Boolean(),
            is_standalone: t.Boolean(),
            minimal: t.Optional(t.Union([t.Boolean(), t.Null()])),
            raw_invitees: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
            reminders: t.Optional(
              t.Array(
                t.Object({
                  value: t.Integer({ maximum: 9007199254740991 }),
                  unit: t.String(),
                  period: t.UnionEnum(['before', 'after'], { default: undefined }),
                  type: t.String(),
                }),
              ),
            ),
            sample_invitees: t.Optional(t.Array(t.Object({}))),
            should_display_invitees: t.Boolean(),
            stats: t.Optional(t.Object({})),
            status: t.UnionEnum(['public', 'private', 'standalone'], { default: undefined }),
            url: t.Optional(t.String()),
            description: t.Optional(t.Union([t.String(), t.Null()])),
            description_html: t.Optional(t.Union([t.String(), t.Null()])),
            location: t.Optional(t.Union([t.String(), t.Null()])),
            url_restates_location: t.Optional(t.Boolean()),
            watching_invitee: t.Optional(t.Union([t.Object({}), t.Null()])),
            chat_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
            channel: t.Optional(t.Object({})),
            livestream: t.Optional(t.Boolean()),
            allow_anonymous_livestream: t.Boolean(),
            livestream_onebox: t.Optional(t.Union([t.String(), t.Null()])),
            is_zoom_livestream: t.Optional(t.Boolean()),
            recording_url: t.Optional(t.String()),
            recording_onebox: t.Optional(t.Union([t.String(), t.Null()])),
            max_attendees: t.Optional(
              t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            ),
            at_capacity: t.Boolean(),
            image_upload: t.Optional(t.Union([t.Object({}), t.Null()])),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  exportEventsICSQuery: t.Object({
    category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    include_subcategories: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    attending_user: t.Optional(t.String()),
    before: t.Optional(t.Date()),
    after: t.Optional(t.Date()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
  }),
} as const

export type DiscoursePostEventModel = {
  [k in keyof typeof DiscoursePostEventModel]: UnwrapSchema<(typeof DiscoursePostEventModel)[k]>
}
