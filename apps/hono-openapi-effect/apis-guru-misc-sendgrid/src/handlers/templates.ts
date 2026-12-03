import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MetadataSchema,
  TransactionalTemplatesTemplateLeanSchema,
  TransactionalTemplateSchema,
  TransactionalTemplateVersionCreateSchema,
  TransactionalTemplateVersionOutputSchema,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    describeRoute({
      description: '**This endpoint allows you to retrieve all transactional templates.**',
      operationId: 'GET_templates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    _metadata: { count: 1, self: 'https://api.sendgrid.com/v3/templates' },
                    result: [
                      {
                        generation: 'legacy',
                        id: 'fae7c985-eb92-4b47-9987-28ec29dbc698',
                        name: 'example_name',
                        'updated_at ': '2020-11-12 12:00:09',
                        versions: [],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _metadata: Schema.optionalKey(MetadataSchema),
                    result: Schema.optionalKey(
                      Schema.Array(TransactionalTemplatesTemplateLeanSchema).annotate({
                        description: '',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          '': Schema.optionalKey(Schema.String),
                          error_id: Schema.optionalKey(Schema.String),
                          message: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve paged transactional templates.',
      tags: ['Transactional Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generations: Schema.Literals(['legacy', 'dynamic', 'legacy,dynamic']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('legacy')),
          ),
          page_size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200)),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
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
      description: '**This endpoint allows you to create a transactional template.**',
      operationId: 'POST_templates',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    generation: 'legacy',
                    id: '733ba07f-ead1-41fc-933a-3976baa23716',
                    name: 'example_name',
                    versions: [],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TransactionalTemplateSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generation: Schema.Literals(['legacy', 'dynamic'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('legacy')))
            .annotate({
              description: 'Defines whether the template supports dynamic replacement.',
            }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The name for the new transactional template.' }),
        }).annotate({ jsonSchemaExamples: [{ generation: 'dynamic', name: 'example_name' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a single transactional template.**',
      operationId: 'GET_templates-template_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    generation: 'legacy',
                    id: '40da60e6-66f3-4223-9406-ba58b7f55a62',
                    name: 'Duis in dolor',
                    'updated_at ': '2020-12-12 58:26:65',
                    versions: [],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TransactionalTemplateSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a single transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id',
    describeRoute({
      description: '**This endpoint allows you to duplicate a transactional template.**',
      operationId: 'POST_templates-template_id',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    generation: 'dynamic',
                    id: '733ba07f-ead1-41fc-933a-3976baa2371',
                    name: 'example_name',
                    'updated_at ': '2019-03-13T11:52:41.009Z',
                    versions: [],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TransactionalTemplateSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Duplicate a transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The name for the new transactional template.' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ name: 'example_name' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:template_id',
    describeRoute({
      description: '**This endpoint allows you to delete a transactional template.**',
      operationId: 'DELETE_templates-template_id',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:template_id',
    describeRoute({
      description:
        '**This endpoint allows you to edit the name of a transactional template.**\n\nTo edit the template itself, [create a new transactional template version](https://sendgrid.api-docs.io/v3.0/transactional-templates-versions/create-a-new-transactional-template-version).',
      operationId: 'PATCH_templates-template_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '733ba07f-ead1-41fc-933a-3976baa23716',
                    name: 'new_example_name',
                    versions: [],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TransactionalTemplateSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Edit a transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The name of the transactional template.' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ name: 'new_example_name' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/versions',
    describeRoute({
      description: '**This endpoint allows you to create a new version of a template.**',
      operationId: 'POST_templates-template_id-versions',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    active: 1,
                    editor: 'code',
                    generate_plain_content: true,
                    html_content: '<%body%>',
                    id: '8aefe0ee-f12b-4575-b5b7-c97e21cb36f3',
                    name: 'example_version_name',
                    plain_content: '<%body%>',
                    subject: '<%subject%>',
                    template_id: 'ddb96bbc-9b92-425e-8979-99464621b543',
                    updated_at: '2019-03-13 18:56:33',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TransactionalTemplateVersionOutputSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a new transactional template version.',
      tags: ['Transactional Templates Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TransactionalTemplateVersionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/versions/:version_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a specific version of a template.**',
      operationId: 'GET_templates-template_id-versions-version_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    active: 1,
                    editor: 'code',
                    generate_plain_content: true,
                    html_content: '<%body%>',
                    id: '8aefe0ee-f12b-4575-b5b7-c97e21cb36f3',
                    name: 'example_version_name',
                    plain_content: '<%body%>',
                    subject: '<%subject%>',
                    template_id: 'ddb96bbc-9b92-425e-8979-99464621b543',
                    updated_at: '2019-03-13 18:56:33',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TransactionalTemplateVersionOutputSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a specific transactional template version.',
      tags: ['Transactional Templates Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(Schema.isUUID()),
          version_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:template_id/versions/:version_id',
    describeRoute({
      description: '**This endpoint allows you to delete a transactional template version.**',
      operationId: 'DELETE_templates-template_id-versions-version_id',
      responses: { '204': { description: '' } },
      security: [{ Authorization: [] }],
      summary: 'Delete a transactional template version.',
      tags: ['Transactional Templates Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(Schema.isUUID()),
          version_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:template_id/versions/:version_id',
    describeRoute({
      description: '**This endpoint allows you to edit the content of your template version.**',
      operationId: 'PATCH_templates-template_id-versions-version_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    active: 1,
                    editor: 'code',
                    generate_plain_content: true,
                    html_content: '<%body%>',
                    id: '8aefe0ee-f12b-4575-b5b7-c97e21cb36f3',
                    name: 'example_version_name',
                    plain_content: '<%body%>',
                    subject: '<%subject%>',
                    template_id: 'ddb96bbc-9b92-425e-8979-99464621b543',
                    updated_at: '2019-03-13 18:56:33',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TransactionalTemplateVersionOutputSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Edit a transactional template version.',
      tags: ['Transactional Templates Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(Schema.isUUID()),
          version_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TransactionalTemplateVersionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/versions/:version_id/activate',
    describeRoute({
      description: '**This endpoint allows you to activate a version of one of your templates.**',
      operationId: 'POST_templates-template_id-versions-version_id-activate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    active: 1,
                    editor: 'code',
                    generate_plain_content: true,
                    html_content: '<%body%>',
                    id: '8aefe0ee-f12b-4575-b5b7-c97e21cb36f3',
                    name: 'example_version_name',
                    plain_content: '<%body%>',
                    subject: '<%subject%>',
                    template_id: 'ddb96bbc-9b92-425e-8979-99464621b543',
                    updated_at: '2019-03-13 18:56:33',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TransactionalTemplateVersionOutputSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Activate a transactional template version.',
      tags: ['Transactional Templates Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(Schema.isUUID()),
          version_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
