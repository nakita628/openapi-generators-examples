import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CollectionResponsePublicFolderForwardPagingSchema,
  CollectionResponsePublicTemplateForwardPagingSchema,
  PublicTemplateSchema,
  PublicTemplateInputSchema,
  PublicTemplateUpdateSchema,
  ErrorResponse,
} from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/email-templates/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List templates',
      description:
        'Retrieve a list of email templates available in the HubSpot account. This endpoint supports pagination to navigate through large sets of templates. Use this endpoint to access and manage your email templates efficiently. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ',
      operationId:
        'get-/automation/email-templates/2026-09_/automation/email-templates/2026-09-beta',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponsePublicTemplateForwardPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['automation.email_templates.read'] }],
    }),
    validator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/email-templates/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create',
      description:
        "Create a new email template in your HubSpot account. This endpoint allows you to define the template's name, subject, body, and optionally assign it to a folder. The request must include the template's body and name. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ",
      operationId:
        'post-/automation/email-templates/2026-09_/automation/email-templates/2026-09-beta',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': { schema: resolver(PublicTemplateSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['automation.email_templates.write'] }],
    }),
    validator('json', PublicTemplateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/email-templates/2026-09/folders',
    describeRoute({
      tags: ['Basic'],
      summary: 'List folders',
      description:
        'Retrieve a list of email template folders available in your HubSpot account. This endpoint supports pagination to navigate through large sets of folders. Use this endpoint to organize and manage your email templates efficiently. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ',
      operationId:
        'get-/automation/email-templates/2026-09/folders_/automation/email-templates/2026-09-beta/folders',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponsePublicFolderForwardPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['automation.email_templates.read'] }],
    }),
    validator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/email-templates/2026-09/:templateId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve template',
      description:
        'Retrieve a specific email template by its unique identifier. This endpoint allows you to access the details of an email template, which can be useful for reviewing or managing your email automation strategies. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ',
      operationId:
        'get-/automation/email-templates/2026-09/{templateId}_/automation/email-templates/2026-09-beta/{templateId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicTemplateSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['automation.email_templates.read'] }],
    }),
    validator(
      'param',
      type({
        templateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automation/email-templates/2026-09/:templateId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update template',
      description:
        "Update an existing email template in your HubSpot account. This endpoint allows you to modify the template's properties such as name, subject, body, and folderId. Ensure that the templateId provided corresponds to an existing template. Please note: the scopes for these endpoints require user-level access and will not work for existing apps with portal-level access. ",
      operationId:
        'patch-/automation/email-templates/2026-09/{templateId}_/automation/email-templates/2026-09-beta/{templateId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicTemplateSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['automation.email_templates.write'] }],
    }),
    validator(
      'param',
      type({
        templateId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', PublicTemplateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
