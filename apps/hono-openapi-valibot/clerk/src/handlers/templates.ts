import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ template_type: v.picklist(['email', 'sms']) })),
    validator(
      'query',
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
    validator('param', v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() })),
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
    validator('param', v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(v.string(), v.description('The user-friendly name of the template')),
          subject: v.pipe(
            v.nullable(v.string()),
            v.description('The email subject.\nApplicable only to email templates.'),
          ),
          markup: v.pipe(
            v.nullable(v.string()),
            v.description('The editor markup used to generate the body of the template'),
          ),
          body: v.pipe(
            v.string(),
            v.description('The template body before variable interpolation'),
          ),
          delivered_by_clerk: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Clerk should deliver emails or SMS messages based on the current template',
            ),
          ),
          from_email_name: v.pipe(
            v.string(),
            v.description(
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
          reply_to_email_name: v.pipe(
            v.string(),
            v.description(
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        }),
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
    validator('param', v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', v.object({ template_type: v.string(), slug: v.string() })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          subject: v.pipe(
            v.nullable(v.string()),
            v.description('The email subject.\nApplicable only to email templates.'),
          ),
          body: v.pipe(
            v.string(),
            v.description('The template body before variable interpolation'),
          ),
          from_email_name: v.pipe(
            v.string(),
            v.description(
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
          reply_to_email_name: v.pipe(
            v.string(),
            v.description(
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        }),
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
    validator('param', v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          delivered_by_clerk: v.pipe(
            v.boolean(),
            v.description(
              'Whether Clerk should deliver emails or SMS messages based on the current template',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
