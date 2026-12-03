import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = PaginationSchema
                    const M1 = Schema.Struct({ templates: Schema.Array(TemplateSchema) })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          query: Schema.optionalKey(Schema.String),
          template_type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('status_update')),
          ),
          sort_by: Schema.Literals([
            'name',
            'name:asc',
            'name:desc',
            'created_at',
            'created_at:asc',
            'created_at:desc',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at:asc'))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ template: TemplateSchema })),
              ),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ template: EditableTemplateSchema })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ template: TemplateSchema })),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ template: TemplateSchema })),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ template: EditableTemplateSchema })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(RenderedTemplateSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Union([StatusUpdateTemplateInputSchema]))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    fields: Schema.Array(
                      Schema.Struct({
                        data_type: Schema.optionalKey(
                          Schema.Literals([
                            'boolean',
                            'integer',
                            'float',
                            'string',
                            'datetime',
                            'url',
                          ]).annotate({
                            description:
                              'The kind of data the template field is allowed to contain.',
                          }),
                        ),
                        default_value: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'The default value of the template field.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'A short description of the template field.',
                          }),
                        ),
                        domain_name: Schema.optionalKey(
                          Schema.Struct({
                            order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            summary: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        example: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'An example value for the template field.',
                          }),
                        ),
                        keyword: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        summary: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A short summary of the template field.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literals(['standard_field', 'custom_field']).annotate({
                            description: 'The type of template field.',
                          }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
