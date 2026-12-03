import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  PaymentRequiredResponse,
  TemplateListResponse,
  TemplateResponse,
  LockedResponse,
  TooManyRequestsResponse,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates/:template_type',
    describeRoute({
      deprecated: true,
      operationId: 'GetTemplateList',
      summary: 'List all templates',
      description:
        'Returns a list of all templates.\nThe templates are returned sorted by position.',
      tags: ['Email & SMS Templates'],
      responses: {
        '200': TemplateListResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']) }),
      ),
    ),
    validator(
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
    describeRoute({
      deprecated: true,
      operationId: 'GetTemplate',
      summary: 'Retrieve a template',
      description: 'Returns the details of a template',
      tags: ['Email & SMS Templates'],
      responses: {
        '200': TemplateResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_type/:slug',
    describeRoute({
      deprecated: true,
      operationId: 'UpsertTemplate',
      summary: 'Update a template for a given type and slug',
      description: 'Updates the existing template of the given type and slug',
      tags: ['Email & SMS Templates'],
      responses: {
        '200': TemplateResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
        '403': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '423': LockedResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      deprecated: true,
      operationId: 'RevertTemplate',
      summary: 'Revert a template',
      description: 'Reverts an updated template to its default state',
      tags: ['Email & SMS Templates'],
      responses: {
        '200': TemplateResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/preview',
    describeRoute({
      deprecated: true,
      operationId: 'PreviewTemplate',
      summary: 'Preview changes to a template',
      description: 'Returns a preview of a template for a given template_type, slug and body',
      tags: ['Email & SMS Templates'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.String, slug: Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      deprecated: true,
      operationId: 'ToggleTemplateDelivery',
      summary: 'Toggle the delivery by Clerk for a template of a given type and slug',
      description:
        'Toggles the delivery by Clerk for a template of a given type and slug.\nIf disabled, Clerk will not deliver the resulting email or SMS.\nThe app developer will need to listen to the `email.created` or `sms.created` webhooks in order to handle delivery themselves.',
      tags: ['Email & SMS Templates'],
      responses: {
        '200': TemplateResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '423': LockedResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    ),
    validator(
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
