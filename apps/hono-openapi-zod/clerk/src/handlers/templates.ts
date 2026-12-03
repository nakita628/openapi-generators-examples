import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ template_type: z.enum(['email', 'sms']) })),
    validator(
      'query',
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
    validator('param', z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() })),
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
    validator('param', z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() })),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .meta({ description: 'The user-friendly name of the template' })
          .exactOptional(),
        subject: z
          .string()
          .nullable()
          .meta({ description: 'The email subject.\nApplicable only to email templates.' })
          .exactOptional(),
        markup: z
          .string()
          .nullable()
          .meta({ description: 'The editor markup used to generate the body of the template' })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The template body before variable interpolation' })
          .exactOptional(),
        delivered_by_clerk: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether Clerk should deliver emails or SMS messages based on the current template',
          })
          .exactOptional(),
        from_email_name: z
          .string()
          .meta({
            description:
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
        reply_to_email_name: z
          .string()
          .meta({
            description:
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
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
    validator('param', z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ template_type: z.string(), slug: z.string() })),
    validator(
      'json',
      z.strictObject({
        subject: z
          .string()
          .nullable()
          .meta({ description: 'The email subject.\nApplicable only to email templates.' })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The template body before variable interpolation' })
          .exactOptional(),
        from_email_name: z
          .string()
          .meta({
            description:
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
        reply_to_email_name: z
          .string()
          .meta({
            description:
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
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
    validator('param', z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() })),
    validator(
      'json',
      z.strictObject({
        delivered_by_clerk: z
          .boolean()
          .meta({
            description:
              'Whether Clerk should deliver emails or SMS messages based on the current template',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
