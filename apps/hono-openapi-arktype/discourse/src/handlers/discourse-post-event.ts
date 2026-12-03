import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  events: type(
                    type({
                      id: 'number.integer',
                      category_id: 'number.integer | null',
                      'name?': 'string | null',
                      'recurrence?': 'string | null',
                      'recurrence_until?': type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).or('null'),
                      starts_at: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).or('null'),
                      ends_at: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).or('null'),
                      'rrule?': 'string',
                      show_local_time: 'boolean',
                      timezone: 'string | null',
                      'duration?': type('string').and(/^\d{2}:\d{2}:\d{2}$/),
                      'all_day?': 'boolean',
                      'custom_fields?': type(type({})).or('null'),
                      post: type({
                        id: 'number.integer',
                        post_number: 'number.integer',
                        url: 'string',
                        category_slug: 'string',
                        topic: type({
                          id: 'number.integer',
                          title: 'string',
                          tags: 'string[]',
                          tags_descriptions: type({}),
                          slug: 'string',
                          '+': 'reject',
                        }),
                        '+': 'reject',
                      }),
                      occurrences: type(
                        type({
                          starts_at: 'string | null',
                          ends_at: 'string | null',
                          '+': 'reject',
                        }),
                      ).array(),
                      can_act_on_discourse_post_event: 'boolean | null',
                      can_update_attendance: 'boolean | null',
                      'creator?': type({
                        id: 'number.integer',
                        username: 'string',
                        'name?': 'string | null',
                        avatar_template: 'string',
                        '+': 'reject',
                      }),
                      'hosts?': type(
                        type({
                          id: 'number.integer',
                          username: 'string',
                          'name?': 'string | null',
                          avatar_template: 'string',
                          'title?': 'string | null',
                          '+': 'reject',
                        }),
                      ).array(),
                      is_closed: 'boolean',
                      is_expired: 'boolean',
                      is_ongoing: 'boolean',
                      is_private: 'boolean',
                      is_public: 'boolean',
                      is_standalone: 'boolean',
                      'minimal?': 'boolean | null',
                      'raw_invitees?': 'string[] | null',
                      'reminders?': type(
                        type({
                          value: 'number.integer',
                          unit: 'string',
                          period: "'before' | 'after'",
                          type: 'string',
                        }),
                      ).array(),
                      'sample_invitees?': type(type({})).array(),
                      should_display_invitees: 'boolean',
                      'stats?': type({}),
                      status: "'public' | 'private' | 'standalone'",
                      'url?': 'string',
                      'description?': 'string | null',
                      'description_html?': 'string | null',
                      'location?': 'string | null',
                      'url_restates_location?': 'boolean',
                      'watching_invitee?': type(type({})).or('null'),
                      'chat_enabled?': 'boolean | null',
                      'channel?': type({}),
                      'livestream?': 'boolean',
                      allow_anonymous_livestream: 'boolean',
                      'livestream_onebox?': 'string | null',
                      'is_zoom_livestream?': 'boolean',
                      'recording_url?': 'string',
                      'recording_onebox?': 'string | null',
                      'max_attendees?': 'number.integer | null',
                      at_capacity: 'boolean',
                      'image_upload?': type(type({})).or('null'),
                      '+': 'reject',
                    }),
                  ).array(),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'include_details?': "'true' | 'false'",
        'include_card?': "'true' | 'false'",
        'category_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include_subcategories?': "'true' | 'false'",
        'post_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attending_user?': 'string',
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'status?': "'public' | 'private' | 'standalone'",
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
          content: { 'text/calendar': { schema: resolver(type('File')) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'category_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include_subcategories?': "'true' | 'false'",
        'attending_user?': 'string',
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
