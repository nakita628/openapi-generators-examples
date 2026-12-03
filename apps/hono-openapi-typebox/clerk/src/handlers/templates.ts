import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({ template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
      toStandardSchemaV1(
        Type.Object({
          template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]),
          slug: Type.String(),
        }),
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
      toStandardSchemaV1(
        Type.Object({
          template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]),
          slug: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
      toStandardSchemaV1(
        Type.Object({
          template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]),
          slug: Type.String(),
        }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
      toStandardSchemaV1(Type.Object({ template_type: Type.String(), slug: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
      toStandardSchemaV1(
        Type.Object({
          template_type: Type.Union([Type.Literal('email'), Type.Literal('sms')]),
          slug: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
