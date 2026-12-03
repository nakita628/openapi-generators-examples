import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceIdSchema,
  TagSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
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

export const tagsHandler = new Hono()
  .get(
    '/tags',
    describeRoute({
      description: 'Retrieve a list of tags.\n',
      operationId: 'GetTagCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    describeRoute({
      description: 'Create a tag.\n',
      operationId: 'PostTag',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag',
    describeRoute({
      description: 'Retrieve a tag.\n',
      operationId: 'GetTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: 'Tag with specified name was retrieved successfully.',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a tag',
      tags: ['Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tags/:tag',
    describeRoute({
      description: 'Update a tag.\n',
      operationId: 'PatchTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    validator('json', toStandardSchemaV1(TagSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          customerIds: Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 1000,
            description: 'The list of customer IDs.',
          }),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          customerIds: Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 1000,
            description: 'The list of customer IDs.',
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }),
          customerId: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          tag: Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }),
          customerId: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
