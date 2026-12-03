import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  events: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      category_id: v.nullable(v.pipe(v.number(), v.integer())),
                      name: v.optional(v.nullable(v.string())),
                      recurrence: v.optional(v.nullable(v.string())),
                      recurrence_until: v.optional(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                      ),
                      starts_at: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      ends_at: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      rrule: v.optional(v.string()),
                      show_local_time: v.boolean(),
                      timezone: v.nullable(v.string()),
                      duration: v.optional(v.pipe(v.string(), v.regex(/^\d{2}:\d{2}:\d{2}$/))),
                      all_day: v.optional(v.boolean()),
                      custom_fields: v.optional(v.nullable(v.object({}))),
                      post: v.strictObject({
                        id: v.pipe(v.number(), v.integer()),
                        post_number: v.pipe(v.number(), v.integer()),
                        url: v.string(),
                        category_slug: v.string(),
                        topic: v.strictObject({
                          id: v.pipe(v.number(), v.integer()),
                          title: v.string(),
                          tags: v.array(v.string()),
                          tags_descriptions: v.object({}),
                          slug: v.string(),
                        }),
                      }),
                      occurrences: v.array(
                        v.strictObject({
                          starts_at: v.nullable(v.string()),
                          ends_at: v.nullable(v.string()),
                        }),
                      ),
                      can_act_on_discourse_post_event: v.nullable(v.boolean()),
                      can_update_attendance: v.nullable(v.boolean()),
                      creator: v.optional(
                        v.strictObject({
                          id: v.pipe(v.number(), v.integer()),
                          username: v.string(),
                          name: v.optional(v.nullable(v.string())),
                          avatar_template: v.string(),
                        }),
                      ),
                      hosts: v.optional(
                        v.array(
                          v.strictObject({
                            id: v.pipe(v.number(), v.integer()),
                            username: v.string(),
                            name: v.optional(v.nullable(v.string())),
                            avatar_template: v.string(),
                            title: v.optional(v.nullable(v.string())),
                          }),
                        ),
                      ),
                      is_closed: v.boolean(),
                      is_expired: v.boolean(),
                      is_ongoing: v.boolean(),
                      is_private: v.boolean(),
                      is_public: v.boolean(),
                      is_standalone: v.boolean(),
                      minimal: v.optional(v.nullable(v.boolean())),
                      raw_invitees: v.optional(v.nullable(v.array(v.string()))),
                      reminders: v.optional(
                        v.array(
                          v.object({
                            value: v.pipe(v.number(), v.integer()),
                            unit: v.string(),
                            period: v.picklist(['before', 'after']),
                            type: v.string(),
                          }),
                        ),
                      ),
                      sample_invitees: v.optional(v.array(v.object({}))),
                      should_display_invitees: v.boolean(),
                      stats: v.optional(v.object({})),
                      status: v.picklist(['public', 'private', 'standalone']),
                      url: v.optional(v.string()),
                      description: v.optional(v.nullable(v.string())),
                      description_html: v.optional(v.nullable(v.string())),
                      location: v.optional(v.nullable(v.string())),
                      url_restates_location: v.optional(v.boolean()),
                      watching_invitee: v.optional(v.nullable(v.object({}))),
                      chat_enabled: v.optional(v.nullable(v.boolean())),
                      channel: v.optional(v.object({})),
                      livestream: v.optional(v.boolean()),
                      allow_anonymous_livestream: v.boolean(),
                      livestream_onebox: v.optional(v.nullable(v.string())),
                      is_zoom_livestream: v.optional(v.boolean()),
                      recording_url: v.optional(v.string()),
                      recording_onebox: v.optional(v.nullable(v.string())),
                      max_attendees: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
                      at_capacity: v.boolean(),
                      image_upload: v.optional(v.nullable(v.object({}))),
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
      v.partial(
        v.object({
          include_details: v.picklist(['true', 'false']),
          include_card: v.picklist(['true', 'false']),
          category_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          include_subcategories: v.picklist(['true', 'false']),
          post_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          attending_user: v.string(),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          after: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          order: v.picklist(['asc', 'desc']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
          status: v.picklist(['public', 'private', 'standalone']),
        }),
      ),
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
          content: { 'text/calendar': { schema: resolver(v.file()) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          category_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          include_subcategories: v.picklist(['true', 'false']),
          attending_user: v.string(),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          after: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          order: v.picklist(['asc', 'desc']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
