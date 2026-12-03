import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  LabelMappingSchema,
  NotificationEndpointSchema,
  NotificationEndpointUpdateSchema,
  PostNotificationEndpointSchema,
} from '../components'

export const notificationEndpointsHandler = new Hono()
  .get(
    '/notificationEndpoints',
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          orgID: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationEndpoints',
    sValidator('json', Schema.toStandardSchemaV1(PostNotificationEndpointSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationEndpoints/:endpointID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notificationEndpoints/:endpointID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationEndpointSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationEndpoints/:endpointID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notificationEndpoints/:endpointID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationEndpointUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationEndpoints/:endpointID/labels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationEndpoints/:endpointID/labels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointID: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationEndpoints/:endpointID/labels/:labelID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ endpointID: Schema.String, labelID: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
