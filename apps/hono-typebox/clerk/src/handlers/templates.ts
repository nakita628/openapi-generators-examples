import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const templatesHandler = new Hono()
  .get(
    '/templates/:template_type',
    tbValidator(
      'param',
      Type.Object({ template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        paginated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_type/:slug',
    tbValidator(
      'param',
      Type.Object({
        template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]),
        slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_type/:slug',
    tbValidator(
      'param',
      Type.Object({
        template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]),
        slug: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The user-friendly name of the template' }),
          ),
          subject: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The email subject.\nApplicable only to email templates.',
              }),
              Type.Null(),
            ]),
          ),
          markup: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The editor markup used to generate the body of the template',
              }),
              Type.Null(),
            ]),
          ),
          body: Type.Optional(
            Type.String({ description: 'The template body before variable interpolation' }),
          ),
          delivered_by_clerk: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Whether Clerk should deliver emails or SMS messages based on the current template',
              }),
              Type.Null(),
            ]),
          ),
          from_email_name: Type.Optional(
            Type.String({
              description:
                "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            }),
          ),
          reply_to_email_name: Type.Optional(
            Type.String({
              description:
                "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/revert',
    tbValidator(
      'param',
      Type.Object({
        template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]),
        slug: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/preview',
    tbValidator('param', Type.Object({ template_type: Type.String(), slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          subject: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The email subject.\nApplicable only to email templates.',
              }),
              Type.Null(),
            ]),
          ),
          body: Type.Optional(
            Type.String({ description: 'The template body before variable interpolation' }),
          ),
          from_email_name: Type.Optional(
            Type.String({
              description:
                "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            }),
          ),
          reply_to_email_name: Type.Optional(
            Type.String({
              description:
                "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/toggle_delivery',
    tbValidator(
      'param',
      Type.Object({
        template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]),
        slug: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          delivered_by_clerk: Type.Optional(
            Type.Boolean({
              description:
                'Whether Clerk should deliver emails or SMS messages based on the current template',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
