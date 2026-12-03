import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MetadataSchema,
  TransactionalTemplatesTemplateLeanSchema,
  TransactionalTemplateSchema,
  TransactionalTemplateVersionCreateSchema,
  TransactionalTemplateVersionOutputSchema,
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
                toStandardSchemaV1(
                  Type.Object({
                    _metadata: Type.Optional(MetadataSchema),
                    result: Type.Optional(
                      Type.Array(TransactionalTemplatesTemplateLeanSchema, { description: '' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          '': Type.Optional(Type.String()),
                          error_id: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          generations: Type.Optional(
            Type.Union(
              [Type.Literal('legacy'), Type.Literal('dynamic'), Type.Literal('legacy,dynamic')],
              { default: 'legacy' },
            ),
          ),
          page_size: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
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
              schema: resolver(toStandardSchemaV1(TransactionalTemplateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            generation: Type.Optional(
              Type.Union([Type.Literal('legacy'), Type.Literal('dynamic')], {
                description: 'Defines whether the template supports dynamic replacement.',
                default: 'legacy',
              }),
            ),
            name: Type.String({
              maxLength: 100,
              description: 'The name for the new transactional template.',
            }),
          },
          { examples: [{ generation: 'dynamic', name: 'example_name' }] },
        ),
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
              schema: resolver(toStandardSchemaV1(TransactionalTemplateSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a single transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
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
              schema: resolver(toStandardSchemaV1(TransactionalTemplateSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Duplicate a transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                maxLength: 100,
                description: 'The name for the new transactional template.',
              }),
            ),
          },
          { examples: [{ name: 'example_name' }] },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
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
              schema: resolver(toStandardSchemaV1(TransactionalTemplateSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Edit a transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                maxLength: 100,
                description: 'The name of the transactional template.',
              }),
            ),
          },
          { examples: [{ name: 'new_example_name' }] },
        ),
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
              schema: resolver(toStandardSchemaV1(TransactionalTemplateVersionOutputSchema)),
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
      toStandardSchemaV1(Type.Object({ template_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TransactionalTemplateVersionCreateSchema)),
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
              schema: resolver(toStandardSchemaV1(TransactionalTemplateVersionOutputSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.String({ format: 'uuid' }),
          version_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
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
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.String({ format: 'uuid' }),
          version_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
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
              schema: resolver(toStandardSchemaV1(TransactionalTemplateVersionOutputSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.String({ format: 'uuid' }),
          version_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TransactionalTemplateVersionCreateSchema)),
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
              schema: resolver(toStandardSchemaV1(TransactionalTemplateVersionOutputSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.String({ format: 'uuid' }),
          version_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
