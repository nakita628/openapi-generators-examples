import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      events: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            category_id: Type.Union([Type.Integer(), Type.Null()]),
                            name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            recurrence: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            recurrence_until: Type.Optional(
                              Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                            ),
                            starts_at: Type.Union([
                              Type.String({ format: 'date-time' }),
                              Type.Null(),
                            ]),
                            ends_at: Type.Union([
                              Type.String({ format: 'date-time' }),
                              Type.Null(),
                            ]),
                            rrule: Type.Optional(Type.String()),
                            show_local_time: Type.Boolean(),
                            timezone: Type.Union([Type.String(), Type.Null()]),
                            duration: Type.Optional(
                              Type.String({ pattern: '^\\d{2}:\\d{2}:\\d{2}$' }),
                            ),
                            all_day: Type.Optional(Type.Boolean()),
                            custom_fields: Type.Optional(
                              Type.Union([Type.Object({}), Type.Null()]),
                            ),
                            post: Type.Object(
                              {
                                id: Type.Integer(),
                                post_number: Type.Integer(),
                                url: Type.String(),
                                category_slug: Type.String(),
                                topic: Type.Object(
                                  {
                                    id: Type.Integer(),
                                    title: Type.String(),
                                    tags: Type.Array(Type.String()),
                                    tags_descriptions: Type.Object({}),
                                    slug: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            occurrences: Type.Array(
                              Type.Object(
                                {
                                  starts_at: Type.Union([Type.String(), Type.Null()]),
                                  ends_at: Type.Union([Type.String(), Type.Null()]),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                            can_act_on_discourse_post_event: Type.Union([
                              Type.Boolean(),
                              Type.Null(),
                            ]),
                            can_update_attendance: Type.Union([Type.Boolean(), Type.Null()]),
                            creator: Type.Optional(
                              Type.Object(
                                {
                                  id: Type.Integer(),
                                  username: Type.String(),
                                  name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  avatar_template: Type.String(),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                            hosts: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    id: Type.Integer(),
                                    username: Type.String(),
                                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                    avatar_template: Type.String(),
                                    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            ),
                            is_closed: Type.Boolean(),
                            is_expired: Type.Boolean(),
                            is_ongoing: Type.Boolean(),
                            is_private: Type.Boolean(),
                            is_public: Type.Boolean(),
                            is_standalone: Type.Boolean(),
                            minimal: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                            raw_invitees: Type.Optional(
                              Type.Union([Type.Array(Type.String()), Type.Null()]),
                            ),
                            reminders: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  value: Type.Integer(),
                                  unit: Type.String(),
                                  period: Type.Union([
                                    Type.Literal('before'),
                                    Type.Literal('after'),
                                  ]),
                                  type: Type.String(),
                                }),
                              ),
                            ),
                            sample_invitees: Type.Optional(Type.Array(Type.Object({}))),
                            should_display_invitees: Type.Boolean(),
                            stats: Type.Optional(Type.Object({})),
                            status: Type.Union([
                              Type.Literal('public'),
                              Type.Literal('private'),
                              Type.Literal('standalone'),
                            ]),
                            url: Type.Optional(Type.String()),
                            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            description_html: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            location: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            url_restates_location: Type.Optional(Type.Boolean()),
                            watching_invitee: Type.Optional(
                              Type.Union([Type.Object({}), Type.Null()]),
                            ),
                            chat_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                            channel: Type.Optional(Type.Object({})),
                            livestream: Type.Optional(Type.Boolean()),
                            allow_anonymous_livestream: Type.Boolean(),
                            livestream_onebox: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            is_zoom_livestream: Type.Optional(Type.Boolean()),
                            recording_url: Type.Optional(Type.String()),
                            recording_onebox: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            max_attendees: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                            at_capacity: Type.Boolean(),
                            image_upload: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_details: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          include_card: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          category_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_subcategories: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          post_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          attending_user: Type.Optional(Type.String()),
          before: Type.Optional(Type.String({ format: 'date-time' })),
          after: Type.Optional(Type.String({ format: 'date-time' })),
          order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(Type.Array(Type.String())),
          search: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('public'),
              Type.Literal('private'),
              Type.Literal('standalone'),
            ]),
          ),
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
          content: { 'text/calendar': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          category_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_subcategories: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          attending_user: Type.Optional(Type.String()),
          before: Type.Optional(Type.String({ format: 'date-time' })),
          after: Type.Optional(Type.String({ format: 'date-time' })),
          order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
