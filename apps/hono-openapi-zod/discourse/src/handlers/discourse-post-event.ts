import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const discoursePostEventHandler = new Hono()
  .get(
    '/discourse-post-event/events.json',
    describeRoute({
      summary: 'List calendar events',
      tags: ['Events'],
      operationId: 'listEvents',
      responses: {
        '200': {
          description: 'success response (detailed)',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  events: z.array(
                    z.strictObject({
                      id: z.int(),
                      category_id: z.int().nullable(),
                      name: z.string().nullable().exactOptional(),
                      recurrence: z.string().nullable().exactOptional(),
                      recurrence_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                      starts_at: z.iso.datetime({ offset: true }).nullable(),
                      ends_at: z.iso.datetime({ offset: true }).nullable(),
                      rrule: z.string().exactOptional(),
                      show_local_time: z.boolean(),
                      timezone: z.string().nullable(),
                      duration: z
                        .string()
                        .regex(/^\d{2}:\d{2}:\d{2}$/)
                        .exactOptional(),
                      all_day: z.boolean().exactOptional(),
                      custom_fields: z.object({}).nullable().exactOptional(),
                      post: z.strictObject({
                        id: z.int(),
                        post_number: z.int(),
                        url: z.string(),
                        category_slug: z.string(),
                        topic: z.strictObject({
                          id: z.int(),
                          title: z.string(),
                          tags: z.array(z.string()),
                          tags_descriptions: z.object({}),
                          slug: z.string(),
                        }),
                      }),
                      occurrences: z.array(
                        z.strictObject({
                          starts_at: z.string().nullable(),
                          ends_at: z.string().nullable(),
                        }),
                      ),
                      can_act_on_discourse_post_event: z.boolean().nullable(),
                      can_update_attendance: z.boolean().nullable(),
                      creator: z
                        .strictObject({
                          id: z.int(),
                          username: z.string(),
                          name: z.string().nullable().exactOptional(),
                          avatar_template: z.string(),
                        })
                        .exactOptional(),
                      hosts: z
                        .array(
                          z.strictObject({
                            id: z.int(),
                            username: z.string(),
                            name: z.string().nullable().exactOptional(),
                            avatar_template: z.string(),
                            title: z.string().nullable().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      is_closed: z.boolean(),
                      is_expired: z.boolean(),
                      is_ongoing: z.boolean(),
                      is_private: z.boolean(),
                      is_public: z.boolean(),
                      is_standalone: z.boolean(),
                      minimal: z.boolean().nullable().exactOptional(),
                      raw_invitees: z.array(z.string()).nullable().exactOptional(),
                      reminders: z
                        .array(
                          z.object({
                            value: z.int(),
                            unit: z.string(),
                            period: z.enum(['before', 'after']),
                            type: z.string(),
                          }),
                        )
                        .exactOptional(),
                      sample_invitees: z.array(z.object({})).exactOptional(),
                      should_display_invitees: z.boolean(),
                      stats: z.object({}).exactOptional(),
                      status: z.enum(['public', 'private', 'standalone']),
                      url: z.string().exactOptional(),
                      description: z.string().nullable().exactOptional(),
                      description_html: z.string().nullable().exactOptional(),
                      location: z.string().nullable().exactOptional(),
                      url_restates_location: z.boolean().exactOptional(),
                      watching_invitee: z.object({}).nullable().exactOptional(),
                      chat_enabled: z.boolean().nullable().exactOptional(),
                      channel: z.object({}).exactOptional(),
                      livestream: z.boolean().exactOptional(),
                      allow_anonymous_livestream: z.boolean(),
                      livestream_onebox: z.string().nullable().exactOptional(),
                      is_zoom_livestream: z.boolean().exactOptional(),
                      recording_url: z.string().exactOptional(),
                      recording_onebox: z.string().nullable().exactOptional(),
                      max_attendees: z.int().nullable().exactOptional(),
                      at_capacity: z.boolean(),
                      image_upload: z.object({}).nullable().exactOptional(),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        include_details: z.enum(['true', 'false']).exactOptional(),
        include_card: z.enum(['true', 'false']).exactOptional(),
        category_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        include_subcategories: z.enum(['true', 'false']).exactOptional(),
        post_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        attending_user: z.string().exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        status: z.enum(['public', 'private', 'standalone']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discourse-post-event/events.ics',
    describeRoute({
      summary: 'Export calendar events in iCalendar format',
      tags: ['Events'],
      operationId: 'exportEventsICS',
      responses: {
        '200': {
          description: 'iCalendar file',
          content: { 'text/calendar': { schema: resolver(z.file()) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        category_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        include_subcategories: z.enum(['true', 'false']).exactOptional(),
        attending_user: z.string().exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
