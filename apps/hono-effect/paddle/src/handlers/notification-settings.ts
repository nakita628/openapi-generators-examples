import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  NotificationSettingTrafficSourceSchema,
  NotificationSettingCreateSchema,
  NotificationSettingUpdateSchema,
} from '../components'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification-settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          active: Schema.optionalKey(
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
          traffic_source: Schema.optionalKey(NotificationSettingTrafficSourceSchema),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notification-settings',
    sValidator('json', Schema.toStandardSchemaV1(NotificationSettingCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification-settings/:notification_setting_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification-settings/:notification_setting_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/:notification_setting_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationSettingUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
