import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  DiscountGroupSchema,
  DiscountGroupCreateSchema,
  DiscountGroupUpdateSchema,
} from '../components'

export const discountGroupsHandler = new Hono()
  .get(
    '/discount-groups',
    describeRoute({
      operationId: 'list-discount-groups',
      summary: 'List discount groups',
      description:
        'Returns a paginated list of discount groups. Use the query parameters to page through results.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(DiscountGroupSchema), meta: PaginatedMetaSchema }),
              ),
              examples: {
                'List discount groups (200)': {
                  summary: 'List discount groups (200)',
                  value: {
                    data: [
                      {
                        id: 'dsg_01gtf15svsqzgp9325ss4ebmwt',
                        name: 'Black Friday 2024',
                        status: 'active',
                        import_meta: null,
                        created_at: '2024-11-28T14:36:14.695Z',
                        updated_at: '2024-11-28T14:36:14.695Z',
                      },
                      {
                        id: 'dsg_02gtf15svsqzgp9325ss4ebmwt',
                        name: 'Cyber Monday 2024 Discounts',
                        status: 'active',
                        import_meta: null,
                        created_at: '2024-01-01T16:48:04.473Z',
                        updated_at: '2024-01-01T16:48:04.473Z',
                      },
                    ],
                    meta: {
                      request_id: 'd8f286a6-e049-4a6e-8fa8-a6f145ac3ecf',
                      pagination: {
                        per_page: 50,
                        next: 'https://api.paddle.com/discount-groups?after=dsg_01gtf15svsqzgp9325ss4ebmwt',
                        has_more: false,
                        estimated_total: 2,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Discount groups'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/discount-groups/list-discount-groups',
        description: 'List discount groups',
      },
    }),
    validator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    ),
    validator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/discount-groups',
    describeRoute({
      operationId: 'create-discount-group',
      summary: 'Create a discount group',
      description:
        'Creates a new discount group.\n\nIf successful, your response includes a copy of the new discount group entity.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(z.object({ data: DiscountGroupSchema, meta: MetaSchema })),
              examples: {
                'Create a discount group (201)': {
                  summary: 'Create a discount group (201)',
                  value: {
                    data: {
                      id: 'dsg_01js2gqehzccfkywgx1jk2mtsp',
                      status: 'active',
                      name: 'Black Friday 2024',
                      import_meta: null,
                      created_at: '2024-11-28T14:36:14.695Z',
                      updated_at: '2024-11-28T14:36:14.695Z',
                    },
                    meta: { request_id: '1681f87f-9c36-4557-a1da-bbb622afa0cc' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Discount groups'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/discount-groups/create-discount-group',
        description: 'Create a discount group',
      },
    }),
    validator('json', DiscountGroupCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discount-groups/:discount_group_id',
    describeRoute({
      operationId: 'get-discount-group',
      summary: 'Get a discount group',
      description: 'Returns a discount group using its ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(z.object({ data: DiscountGroupSchema, meta: MetaSchema })),
              examples: {
                'Get a discount group (200)': {
                  summary: 'Get a discount group (200)',
                  value: {
                    data: {
                      id: 'dsg_01hv6scyf7qdnzcdq01t2y8dx4',
                      status: 'active',
                      name: 'Black Friday 2024',
                      import_meta: null,
                      created_at: '2024-11-28T14:36:14.695Z',
                      updated_at: '2024-11-28T14:36:14.695Z',
                    },
                    meta: { request_id: '74d0b3ed-9eba-437e-bbcc-f5619bb5a661' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Discount groups'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/discount-groups/get-discount-group',
        description: 'Get a discount group',
      },
    }),
    validator('param', z.object({ discount_group_id: z.string().regex(/^dsg_[a-z\d]{26}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discount-groups/:discount_group_id',
    describeRoute({
      operationId: 'update-discount-group',
      summary: 'Update a discount group',
      description:
        'Updates a discount group using its ID.\n\nIf successful, your response includes a copy of the updated discount group entity.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
          content: {
            'application/json': {
              schema: resolver(z.object({ data: DiscountGroupSchema, meta: MetaSchema })),
              examples: {
                'Update a discount group (200)': {
                  summary: 'Update a discount group (200)',
                  value: {
                    data: {
                      id: 'dsg_01hv6scyf7qdnzcdq01t2y8dx4',
                      status: 'active',
                      name: 'Cyber Monday 2025',
                      import_meta: null,
                      created_at: '2024-11-28T14:36:14.695Z',
                      updated_at: '2024-11-28T14:38:12.331Z',
                    },
                    meta: { request_id: 'dd850364-99f7-4e27-bb1e-0a477bdb320b' },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
      tags: ['Discount groups'],
      externalDocs: {
        url: 'https://developer.paddle.com/api-reference/discount-groups/update-discount-group',
        description: 'Update a discount group',
      },
    }),
    validator('param', z.object({ discount_group_id: z.string().regex(/^dsg_[a-z\d]{26}$/) })),
    validator('json', DiscountGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
