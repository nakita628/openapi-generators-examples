import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ template_type: "'email' | 'sms'" })),
    validator(
      'query',
      type({
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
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
    validator('param', type({ template_type: "'email' | 'sms'", slug: 'string' })),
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
    validator('param', type({ template_type: "'email' | 'sms'", slug: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('The user-friendly name of the template'),
        'subject?': type('string | null').describe(
          'The email subject.\nApplicable only to email templates.',
        ),
        'markup?': type('string | null').describe(
          'The editor markup used to generate the body of the template',
        ),
        'body?': type('string').describe('The template body before variable interpolation'),
        'delivered_by_clerk?': type('boolean | null').describe(
          'Whether Clerk should deliver emails or SMS messages based on the current template',
        ),
        'from_email_name?': type('string').describe(
          "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
        'reply_to_email_name?': type('string').describe(
          "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
        '+': 'reject',
      }),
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
    validator('param', type({ template_type: "'email' | 'sms'", slug: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', type({ template_type: 'string', slug: 'string' })),
    validator(
      'json',
      type({
        'subject?': type('string | null').describe(
          'The email subject.\nApplicable only to email templates.',
        ),
        'body?': type('string').describe('The template body before variable interpolation'),
        'from_email_name?': type('string').describe(
          "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
        'reply_to_email_name?': type('string').describe(
          "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
        '+': 'reject',
      }),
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
    validator('param', type({ template_type: "'email' | 'sms'", slug: 'string' })),
    validator(
      'json',
      type({
        'delivered_by_clerk?': type('boolean').describe(
          'Whether Clerk should deliver emails or SMS messages based on the current template',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
