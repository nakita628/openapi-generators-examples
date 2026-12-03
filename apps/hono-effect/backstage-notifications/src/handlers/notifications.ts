import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  NotificationSeveritySchema,
  NotificationSendOptionsSchema,
  UpdateNotificationsRequestSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          orderField: Schema.optionalKey(
            Schema.Union([
              Schema.String,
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
            ]).annotate({
              description:
                'One or more "field,direction" pairs, given as a single string or an array of strings.',
            }),
          ),
          topic: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          read: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          saved: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          createdAfter: Schema.optionalKey(Schema.String),
          minimumSeverity: Schema.optionalKey(NotificationSeveritySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications',
    sValidator('json', Schema.toStandardSchemaV1(NotificationSendOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdateNotificationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
