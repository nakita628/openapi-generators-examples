import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SendEmailRequestSchema, ShareEmailOptionsSchema } from '../components'

export const emailsHandler = new Hono()
  .get(
    '/emails',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SendEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/emails/:email_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/:email_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/:email_id/share',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ShareEmailOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/batch',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(SendEmailRequestSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id/attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt()),
          ),
          after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id/attachments/:attachment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_id: Schema.String.check(Schema.isUUID()),
          attachment_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt()),
          ),
          after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          to: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
            ),
          ),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id/attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt()),
          ),
          after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id/attachments/:attachment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_id: Schema.String.check(Schema.isUUID()),
          attachment_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/metrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
          granularity: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('daily')),
          ),
          metrics: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'received',
                    'delivered',
                    'complained',
                    'suppressed',
                    'bounced',
                    'bounced_transient',
                    'bounced_permanent',
                    'bounced_undetermined',
                    'opened',
                    'clicked',
                    'unsubscribed',
                    'delivery_delayed',
                    'failed',
                    'sent',
                    'unique_opened',
                    'unique_clicked',
                    'delivery_rate',
                    'open_rate',
                    'click_rate',
                    'bounce_rate',
                    'complaint_rate',
                    'unsubscribe_rate',
                  ]),
                ),
              ),
            ),
          ),
          dimensions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['period', 'domain', 'email', 'broadcast'])),
              ),
            ),
          ),
          domain_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          email_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          broadcast_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
