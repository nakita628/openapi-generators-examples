import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceIdSchema,
  TagSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    describeRoute({
      description: 'Retrieve a list of tags.\n',
      operationId: 'GetTagCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TagSchema)) } },
          description: 'A list of tags was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of tags',
      tags: ['Tags'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    describeRoute({
      description: 'Create a tag.\n',
      operationId: 'PostTag',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'Tag was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a tag',
      tags: ['Tags'],
    }),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag',
    describeRoute({
      description: 'Retrieve a tag.\n',
      operationId: 'GetTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'Tag with specified name was retrieved successfully.',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a tag',
      tags: ['Tags'],
    }),
    validator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag',
    describeRoute({
      description: "Delete a tag.\nIt's an asynchronous operation.\n",
      operationId: 'DeleteTag',
      responses: {
        '204': { description: 'Tag was deleted.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a tag',
      tags: ['Tags'],
    }),
    validator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tags/:tag',
    describeRoute({
      description: 'Update a tag.\n',
      operationId: 'PatchTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'Tag was updated.',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Update a tag',
      tags: ['Tags'],
    }),
    validator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers',
    describeRoute({
      description:
        "Tag a list of customers.\nIf the customer from the list is already tagged it will be ignored.\nIt's an asynchronous operation.\n",
      operationId: 'PostTagCustomerCollection',
      responses: {
        '204': { description: 'Customers was tagged.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Tag a list of customers',
      tags: ['Tags'],
    }),
    validator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator(
      'json',
      z.object({
        customerIds: z
          .array(z.string())
          .min(1)
          .max(1000)
          .meta({ description: 'The list of customer IDs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers',
    describeRoute({
      description:
        "Untag a list of customers.\nIf the customer from the list is already untagged it will be ignored.\nIt's an asynchronous operation.\n",
      operationId: 'DeleteTagCustomerCollection',
      responses: {
        '204': { description: 'Customers was untagged.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Untag a list of customers',
      tags: ['Tags'],
    }),
    validator('param', z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) })),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator(
      'json',
      z.object({
        customerIds: z
          .array(z.string())
          .min(1)
          .max(1000)
          .meta({ description: 'The list of customer IDs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers/:customerId',
    describeRoute({
      description: 'Tag a customer.\n',
      operationId: 'PostTagCustomer',
      responses: {
        '204': { description: 'Customer was tagged.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Tag a customer',
      tags: ['Tags'],
    }),
    validator(
      'param',
      z.object({
        tag: z.string().regex(/^[@~\-\.\w\s]+$/),
        customerId: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers/:customerId',
    describeRoute({
      description: 'Untag a customer.\n',
      operationId: 'DeleteTagCustomer',
      responses: {
        '204': { description: 'Customer was untagged.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Untag a customer',
      tags: ['Tags'],
    }),
    validator(
      'param',
      z.object({
        tag: z.string().regex(/^[@~\-\.\w\s]+$/),
        customerId: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
