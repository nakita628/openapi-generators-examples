import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(TagSchema)) } },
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.string(),
          q: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator(
      'json',
      v.object({
        customerIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          v.description('The list of customer IDs.'),
        ),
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
    validator('param', v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator(
      'json',
      v.object({
        customerIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          v.description('The list of customer IDs.'),
        ),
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
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
