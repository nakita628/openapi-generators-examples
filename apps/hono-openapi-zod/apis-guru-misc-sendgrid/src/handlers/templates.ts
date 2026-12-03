import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  _metadata: MetadataSchema.exactOptional(),
                  result: z
                    .array(TransactionalTemplatesTemplateLeanSchema)
                    .meta({ description: '' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z
                    .array(
                      z.object({
                        '': z.string().exactOptional(),
                        error_id: z.string().exactOptional(),
                        message: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        generations: z
          .enum(['legacy', 'dynamic', 'legacy,dynamic'])
          .default('legacy')
          .exactOptional(),
        page_size: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        ),
        page_token: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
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
              schema: resolver(TransactionalTemplateSchema),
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
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          generation: z
            .enum(['legacy', 'dynamic'])
            .default('legacy')
            .meta({ description: 'Defines whether the template supports dynamic replacement.' })
            .exactOptional(),
          name: z
            .string()
            .max(100)
            .meta({ description: 'The name for the new transactional template.' }),
        })
        .meta({ examples: [{ generation: 'dynamic', name: 'example_name' }] }),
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
              schema: resolver(TransactionalTemplateSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a single transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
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
              schema: resolver(TransactionalTemplateSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Duplicate a transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          name: z
            .string()
            .max(100)
            .meta({ description: 'The name for the new transactional template.' })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'example_name' }] }),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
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
              schema: resolver(TransactionalTemplateSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Edit a transactional template.',
      tags: ['Transactional Templates'],
    }),
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          name: z
            .string()
            .max(100)
            .meta({ description: 'The name of the transactional template.' })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'new_example_name' }] }),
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
              schema: resolver(TransactionalTemplateVersionOutputSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a new transactional template version.',
      tags: ['Transactional Templates Versions'],
    }),
    validator('param', z.object({ template_id: z.uuid() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator('json', TransactionalTemplateVersionCreateSchema),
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
              schema: resolver(TransactionalTemplateVersionOutputSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a specific transactional template version.',
      tags: ['Transactional Templates Versions'],
    }),
    validator('param', z.object({ template_id: z.uuid(), version_id: z.uuid() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ template_id: z.uuid(), version_id: z.uuid() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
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
              schema: resolver(TransactionalTemplateVersionOutputSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Edit a transactional template version.',
      tags: ['Transactional Templates Versions'],
    }),
    validator('param', z.object({ template_id: z.uuid(), version_id: z.uuid() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator('json', TransactionalTemplateVersionCreateSchema),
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
              schema: resolver(TransactionalTemplateVersionOutputSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Activate a transactional template version.',
      tags: ['Transactional Templates Versions'],
    }),
    validator('param', z.object({ template_id: z.uuid(), version_id: z.uuid() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
