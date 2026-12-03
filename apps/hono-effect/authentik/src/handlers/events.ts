import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EventActionsSchema,
  EventRequestSchema,
  NotificationRequestSchema,
  NotificationRuleRequestSchema,
  NotificationTransportRequestSchema,
  PatchedEventRequestSchema,
  PatchedNotificationRequestSchema,
  PatchedNotificationRuleRequestSchema,
  PatchedNotificationTransportRequestSchema,
  SeverityEnumSchema,
  TransportModeEnumSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/events/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(EventActionsSchema)),
            ),
          ),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/events/',
    sValidator('json', Schema.toStandardSchemaV1(EventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/:event_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/events/:event_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/events/:event_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/events/:event_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/events/actions/', (c) => { throw new Error('Not implemented') })
  .post(
    '/events/events/export/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(EventActionsSchema)),
            ),
          ),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/stats/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(EventActionsSchema)),
            ),
          ),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          count_steps: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              ),
            ),
          ),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/top_per_user/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(EventActionsSchema)),
            ),
          ),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          top_n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/events/volume/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(EventActionsSchema)),
            ),
          ),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          history_days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(7))),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          event: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          seen: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          severity: Schema.optionalKey(SeverityEnumSchema),
          user: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/notifications/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/notifications/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/notifications/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedNotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/notifications/:uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/notifications/mark_all_seen/', (c) => { throw new Error('Not implemented') })
  .get(
    '/events/rules/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destination_group__name: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(
            SeverityEnumSchema.annotate({
              description: 'Controls which severity level the created notifications will have.\n\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/rules/',
    sValidator('json', Schema.toStandardSchemaV1(NotificationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/rules/:pbm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/rules/:pbm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/rules/:pbm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/rules/:pbm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedNotificationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/rules/:pbm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(TransportModeEnumSchema),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          page_size: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          send_once: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          webhook_url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/transports/',
    sValidator('json', Schema.toStandardSchemaV1(NotificationTransportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/transports/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationTransportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/transports/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/transports/:uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedNotificationTransportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/transports/:uuid/test/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/transports/:uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
