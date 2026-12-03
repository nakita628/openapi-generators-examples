import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  TemplateSchema,
  RenderedTemplateSchema,
  EditableTemplateSchema,
  StatusUpdateTemplateInputSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  PaymentRequiredResponse,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    describeRoute({
      tags: ['Templates'],
      operationId: 'getTemplates',
      description:
        'Get a list of all the template on an account\n\nScoped OAuth requires: `templates.read`\n',
      summary: 'List templates',
      responses: {
        '200': {
          description: 'A paginated array of templates.',
          content: {
            'application/json': {
              schema: resolver(
                type(PaginationSchema).and(type({ templates: type(TemplateSchema).array() })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 25,
                    more: false,
                    offset: 0,
                    templates: [
                      {
                        created_at: '2022-12-30T16:00:00Z',
                        created_by: {
                          id: 'PDZR4CN',
                          self: 'https://api.pagerduty.com/users/PDZR4CN',
                          type: 'user_reference',
                        },
                        description: 'Sample template description',
                        id: 'PBZUP2B',
                        name: 'Sample Template 160',
                        self: 'https://api.pagerduty.com/templates/PBZUP2B',
                        template_type: 'status_update',
                        type: 'template',
                        updated_at: '2022-12-30T16:00:00Z',
                        updated_by: {
                          id: 'PGY287N',
                          self: 'https://api.pagerduty.com/users/PGY287N',
                          type: 'user_reference',
                        },
                      },
                    ],
                    total: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': 'string',
        'template_type?': 'string',
        'sort_by?':
          "'name' | 'name:asc' | 'name:desc' | 'created_at' | 'created_at:asc' | 'created_at:desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    describeRoute({
      tags: ['Templates'],
      operationId: 'createTemplate',
      description: 'Create a new template\n\nScoped OAuth requires: `templates.write`\n',
      summary: 'Create a template',
      responses: {
        '201': {
          description: 'Template successfully created',
          content: {
            'application/json': {
              'x-type': true,
              schema: resolver(type({ template: TemplateSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    template: {
                      created_at: '2022-08-19T13:46:22Z',
                      created_by: {
                        id: 'PF9KMXH',
                        self: 'https://api.pagerduty.com/users/PF9KMXH',
                        type: 'user_reference',
                      },
                      description: 'Sample template description',
                      templated_fields: {
                        email_body: '<div> sample </div>',
                        email_subject: 'Sample email Subject',
                        message: 'Sample SMS message',
                      },
                      id: 'PCCR863',
                      name: 'Sample Template',
                      self: 'https://api.pagerduty.com/templates/PCCR863',
                      template_type: 'status_update',
                      type: 'template',
                      updated_at: '2022-08-19T13:46:22Z',
                      updated_by: {
                        id: 'PF9KMXH',
                        self: 'https://api.pagerduty.com/users/PF9KMXH',
                        type: 'user_reference',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('json', type({ template: EditableTemplateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:id',
    describeRoute({
      tags: ['Templates'],
      operationId: 'getTemplate',
      description:
        'Get a single template on the account\n\nScoped OAuth requires: `templates.read`\n',
      summary: 'Get a template',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ template: TemplateSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    template: {
                      created_at: '2022-12-30T16:00:00Z',
                      created_by: {
                        id: 'PDZR4CN',
                        self: 'https://api.pagerduty.com/users/PDZR4CN',
                        type: 'user_reference',
                      },
                      description: 'Sample template description',
                      templated_fields: {
                        email_body: '<div> sample </div>',
                        email_subject: 'Sample email Subject',
                        message: 'Sample template message',
                      },
                      id: 'PBZUP2B',
                      name: 'Sample Template 160',
                      self: 'https://api.pagerduty.com/templates/PBZUP2B',
                      template_type: 'status_update',
                      type: 'template',
                      updated_at: '2022-12-30T16:00:00Z',
                      updated_by: {
                        id: 'PGY287N',
                        self: 'https://api.pagerduty.com/users/PGY287N',
                        type: 'user_reference',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:id',
    describeRoute({
      tags: ['Templates'],
      operationId: 'updateTemplate',
      description: 'Update an existing template\n\nScoped OAuth requires: `templates.write`\n',
      summary: 'Update a template',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(type({ template: TemplateSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    template: {
                      created_at: '2022-08-19T13:46:22Z',
                      created_by: {
                        id: 'PF9KMXH',
                        self: 'https://api.pagerduty.com/users/PF9KMXH',
                        type: 'user_reference',
                      },
                      description: 'Sample template description',
                      templated_fields: {
                        email_body: '<div> sample </div>',
                        email_subject: 'Sample email Subject',
                        message: 'Sample SMS message',
                      },
                      id: 'PCCR863',
                      name: 'Sample Template',
                      self: 'https://api.pagerduty.com/templates/PCCR863',
                      template_type: 'status_update',
                      type: 'template',
                      updated_at: '2022-08-19T13:46:22Z',
                      updated_by: {
                        id: 'PF9KMXH',
                        self: 'https://api.pagerduty.com/users/PF9KMXH',
                        type: 'user_reference',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ template: EditableTemplateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:id',
    describeRoute({
      tags: ['Templates'],
      operationId: 'deleteTemplate',
      description:
        'Delete a specific of templates on the account\n\nScoped OAuth requires: `templates.write`\n',
      summary: 'Delete a template',
      responses: {
        '204': { description: 'Successful operation' },
        '400': ArgumentErrorResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:id/render',
    describeRoute({
      tags: ['Templates'],
      operationId: 'renderTemplate',
      summary: 'Render a template',
      description:
        'Render a template. This endpoint has a variable request body depending on the template type. For the `status_update` template type, the caller will provide the incident id, and a status update message.\n\nScoped OAuth requires: `templates.read`\n',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(RenderedTemplateSchema),
              examples: {
                response: {
                  value: {
                    templated_fields: {
                      email_subject: 'Update: Status update message',
                      email_body: '<div class="test">Status update message</div>',
                      message: 'Update: Status update message',
                    },
                    warnings: [{ email_body: ['{{incident.bad_value}} does not exist.'] }],
                    errors: [],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', StatusUpdateTemplateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/fields',
    describeRoute({
      tags: ['Templates'],
      operationId: 'getTemplateFields',
      description:
        'Get a list of fields that can be used on the account templates.\n\nScoped OAuth requires: `templates.read`\n',
      summary: 'List template fields',
      responses: {
        '200': {
          description: 'An array of template fields.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  fields: type(
                    type({
                      'data_type?': type(
                        "'boolean' | 'integer' | 'float' | 'string' | 'datetime' | 'url'",
                      ).describe('The kind of data the template field is allowed to contain.'),
                      'default_value?': type('string | null').describe(
                        'The default value of the template field.',
                      ),
                      'description?': type('string | null').describe(
                        'A short description of the template field.',
                      ),
                      'domain_name?': type({ 'order?': 'number.integer', 'summary?': 'string' }),
                      'example?': type('string | null').describe(
                        'An example value for the template field.',
                      ),
                      'keyword?': 'string | null',
                      'summary?': type('string').describe('A short summary of the template field.'),
                      'type?': type("'standard_field' | 'custom_field'").describe(
                        'The type of template field.',
                      ),
                    }),
                  ).array(),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    fields: [
                      {
                        data_type: 'datetime',
                        default_value: null,
                        description: 'The time the incident was created.',
                        domain: { order: 1, summary: 'Incident' },
                        example: '2023-11-22T07:12:50Z',
                        keyword: null,
                        summary: 'incident.created_at',
                        type: 'standard_field',
                      },
                      {
                        data_type: 'string',
                        default_value: null,
                        description:
                          'The name of the escalation policy attached to the service that the incident is on',
                        domain: { order: 1, summary: 'Incident' },
                        example: 'Another Escalation Policy',
                        keyword: 'name',
                        summary: 'incident.escalation_policy.summary',
                        type: 'standard_field',
                      },
                      {
                        data_type: 'string',
                        default_value: 'default value',
                        description: 'An account defined custom field',
                        domain: { order: 1, summary: 'Incident' },
                        example: null,
                        keyword: null,
                        summary: 'incident.custom_field',
                        type: 'custom_field',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
