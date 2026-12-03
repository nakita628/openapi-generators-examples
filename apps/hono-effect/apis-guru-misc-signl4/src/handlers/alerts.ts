import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AlertAnnotationInfoSchema,
  AlertFilterPublicSchema,
  ChangeAlertStatusFilterInfoSchema,
  ChangeAlertStatusInfoSchema,
  ChangeAlertStatusMultipleInfoSchema,
  RaiseAlertInfoSchema,
} from '../components'

export const alertsHandler = new Hono()
  .post('/alerts', sValidator('json', Schema.toStandardSchemaV1(RaiseAlertInfoSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/acknowledgeAll',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusFilterInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/acknowledgeMultiple',
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/closeAll',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusFilterInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/closeMultiple',
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/paged',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AlertFilterPublicSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/report',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/undoAcknowledgeMultiple',
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/undoCloseMultiple',
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/acknowledge',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/annotate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AlertAnnotationInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/annotations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments/:attachmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ alertId: Schema.String, attachmentId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          height: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          scale: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/close',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/notifications',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/overview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoAcknowledge',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoClose',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChangeAlertStatusInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
