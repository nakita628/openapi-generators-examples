import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const templatesHandler = new Hono()
  .get(
    '/templates/:template_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(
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
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_type/:slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_type/:slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The user-friendly name of the template' }),
            ),
            subject: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The email subject.\nApplicable only to email templates.',
              }),
            ),
            markup: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The editor markup used to generate the body of the template',
              }),
            ),
            body: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The template body before variable interpolation',
              }),
            ),
            delivered_by_clerk: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Whether Clerk should deliver emails or SMS messages based on the current template',
              }),
            ),
            from_email_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
              }),
            ),
            reply_to_email_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'subject',
                'markup',
                'body',
                'delivered_by_clerk',
                'from_email_name',
                'reply_to_email_name',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/revert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.String, slug: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            subject: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The email subject.\nApplicable only to email templates.',
              }),
            ),
            body: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The template body before variable interpolation',
              }),
            ),
            from_email_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
              }),
            ),
            reply_to_email_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['subject', 'body', 'from_email_name', 'reply_to_email_name'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/toggle_delivery',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            delivered_by_clerk: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether Clerk should deliver emails or SMS messages based on the current template',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['delivered_by_clerk'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
