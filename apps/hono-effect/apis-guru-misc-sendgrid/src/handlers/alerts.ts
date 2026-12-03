import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'on-behalf-of': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_to: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ).annotate({
            description: 'The email address the alert will be sent to.\nExample: test@example.com',
          }),
          frequency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
            }),
          ),
          percentage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
            }),
          ),
          type: Schema.Literals(['stats_notification', 'usage_limit']).annotate({
            description:
              'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
          }),
        }).annotate({
          jsonSchemaExamples: [
            { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alert_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alert_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alerts/:alert_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alert_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/alerts/:alert_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alert_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new email address you want your alert to be sent to.\nExample: test@example.com',
            }),
          ),
          frequency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new frequency at which to send the stats_notification alert.\nExample: monthly',
            }),
          ),
          percentage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ email_to: 'example@example.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
