import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      events: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            category_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            recurrence: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            recurrence_until: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                              ),
                            ),
                            starts_at: Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            ends_at: Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            rrule: Schema.optionalKey(Schema.String),
                            show_local_time: Schema.Boolean,
                            timezone: Schema.NullOr(Schema.String),
                            duration: Schema.optionalKey(
                              Schema.String.check(Schema.isPattern(/^\d{2}:\d{2}:\d{2}$/)),
                            ),
                            all_day: Schema.optionalKey(Schema.Boolean),
                            custom_fields: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
                            post: Schema.StructWithRest(
                              Schema.Struct({
                                id: Schema.Number.check(Schema.isInt()),
                                post_number: Schema.Number.check(Schema.isInt()),
                                url: Schema.String,
                                category_slug: Schema.String,
                                topic: Schema.StructWithRest(
                                  Schema.Struct({
                                    id: Schema.Number.check(Schema.isInt()),
                                    title: Schema.String,
                                    tags: Schema.Array(Schema.String),
                                    tags_descriptions: Schema.Struct({}),
                                    slug: Schema.String,
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'title', 'tags', 'tags_descriptions', 'slug'].includes(
                                        key,
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['id', 'post_number', 'url', 'category_slug', 'topic'].includes(
                                    key,
                                  ),
                                ),
                              ),
                            ),
                            occurrences: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  starts_at: Schema.NullOr(Schema.String),
                                  ends_at: Schema.NullOr(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['starts_at', 'ends_at'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            can_act_on_discourse_post_event: Schema.NullOr(Schema.Boolean),
                            can_update_attendance: Schema.NullOr(Schema.Boolean),
                            creator: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.Number.check(Schema.isInt()),
                                  username: Schema.String,
                                  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                  avatar_template: Schema.String,
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['id', 'username', 'name', 'avatar_template'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            hosts: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    id: Schema.Number.check(Schema.isInt()),
                                    username: Schema.String,
                                    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                    avatar_template: Schema.String,
                                    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'id',
                                        'username',
                                        'name',
                                        'avatar_template',
                                        'title',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                            is_closed: Schema.Boolean,
                            is_expired: Schema.Boolean,
                            is_ongoing: Schema.Boolean,
                            is_private: Schema.Boolean,
                            is_public: Schema.Boolean,
                            is_standalone: Schema.Boolean,
                            minimal: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                            raw_invitees: Schema.optionalKey(
                              Schema.NullOr(Schema.Array(Schema.String)),
                            ),
                            reminders: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  value: Schema.Number.check(Schema.isInt()),
                                  unit: Schema.String,
                                  period: Schema.Literals(['before', 'after']),
                                  type: Schema.String,
                                }),
                              ),
                            ),
                            sample_invitees: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            should_display_invitees: Schema.Boolean,
                            stats: Schema.optionalKey(Schema.Struct({})),
                            status: Schema.Literals(['public', 'private', 'standalone']),
                            url: Schema.optionalKey(Schema.String),
                            description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            description_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            url_restates_location: Schema.optionalKey(Schema.Boolean),
                            watching_invitee: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
                            chat_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                            channel: Schema.optionalKey(Schema.Struct({})),
                            livestream: Schema.optionalKey(Schema.Boolean),
                            allow_anonymous_livestream: Schema.Boolean,
                            livestream_onebox: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            is_zoom_livestream: Schema.optionalKey(Schema.Boolean),
                            recording_url: Schema.optionalKey(Schema.String),
                            recording_onebox: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            max_attendees: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())),
                            ),
                            at_capacity: Schema.Boolean,
                            image_upload: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'category_id',
                                'name',
                                'recurrence',
                                'recurrence_until',
                                'starts_at',
                                'ends_at',
                                'rrule',
                                'show_local_time',
                                'timezone',
                                'duration',
                                'all_day',
                                'custom_fields',
                                'post',
                                'occurrences',
                                'can_act_on_discourse_post_event',
                                'can_update_attendance',
                                'creator',
                                'hosts',
                                'is_closed',
                                'is_expired',
                                'is_ongoing',
                                'is_private',
                                'is_public',
                                'is_standalone',
                                'minimal',
                                'raw_invitees',
                                'reminders',
                                'sample_invitees',
                                'should_display_invitees',
                                'stats',
                                'status',
                                'url',
                                'description',
                                'description_html',
                                'location',
                                'url_restates_location',
                                'watching_invitee',
                                'chat_enabled',
                                'channel',
                                'livestream',
                                'allow_anonymous_livestream',
                                'livestream_onebox',
                                'is_zoom_livestream',
                                'recording_url',
                                'recording_onebox',
                                'max_attendees',
                                'at_capacity',
                                'image_upload',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['events'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_details: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          include_card: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          category_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          include_subcategories: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          post_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          attending_user: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(200),
              ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['public', 'private', 'standalone'])),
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
          content: {
            'text/calendar': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          include_subcategories: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          attending_user: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(200),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
