import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ templates: Type.Array(TemplateSchema) }),
                  ]),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          query: Type.Optional(Type.String()),
          template_type: Type.Optional(Type.String({ default: 'status_update' })),
          sort_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('name:asc'),
                Type.Literal('name:desc'),
                Type.Literal('created_at'),
                Type.Literal('created_at:asc'),
                Type.Literal('created_at:desc'),
              ],
              { default: 'created_at:asc' },
            ),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ template: TemplateSchema }))),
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
    validator('json', toStandardSchemaV1(Type.Object({ template: EditableTemplateSchema }))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ template: TemplateSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ template: TemplateSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ template: EditableTemplateSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(RenderedTemplateSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Union([StatusUpdateTemplateInputSchema]))),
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
                toStandardSchemaV1(
                  Type.Object({
                    fields: Type.Array(
                      Type.Object({
                        data_type: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('boolean'),
                              Type.Literal('integer'),
                              Type.Literal('float'),
                              Type.Literal('string'),
                              Type.Literal('datetime'),
                              Type.Literal('url'),
                            ],
                            {
                              description:
                                'The kind of data the template field is allowed to contain.',
                            },
                          ),
                        ),
                        default_value: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'The default value of the template field.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        description: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'A short description of the template field.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        domain_name: Type.Optional(
                          Type.Object({
                            order: Type.Optional(Type.Integer()),
                            summary: Type.Optional(Type.String()),
                          }),
                        ),
                        example: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'An example value for the template field.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        keyword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        summary: Type.Optional(
                          Type.String({ description: 'A short summary of the template field.' }),
                        ),
                        type: Type.Optional(
                          Type.Union(
                            [Type.Literal('standard_field'), Type.Literal('custom_field')],
                            { description: 'The type of template field.' },
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
