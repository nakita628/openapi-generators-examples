import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CustomerTimelineCustomEventSchema,
  ResourceIdSchema,
  ForbiddenResponse,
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

export const customerTimelineCustomEventsHandler = new Hono()
  .get(
    '/customer-timeline-custom-events',
    describeRoute({
      description: 'Retrieve a list of customer timeline custom event types.\n',
      operationId: 'GetCustomerTimelineCustomEventTypeCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CustomerTimelineCustomEventSchema))),
            },
          },
          description: 'A list of customer timeline custom event types was retrieved successfully.',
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
      summary: 'Retrieve a list of customer timeline custom event types',
      tags: ['Customers Timeline'],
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
    '/customer-timeline-custom-events',
    describeRoute({
      description: 'Create Customer Timeline custom event type.\n',
      operationId: 'PostCustomerTimelineCustomEventType',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomerTimelineCustomEventSchema)),
            },
          },
          description: 'Customer Timeline Custom Event Type was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create Customer Timeline custom event type',
      tags: ['Customers'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    validator('json', toStandardSchemaV1(CustomerTimelineCustomEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customer-timeline-custom-events/:id',
    describeRoute({
      description: 'Retrieve customer timeline custom event type.\n',
      operationId: 'GetCustomerTimelineCustomEventType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomerTimelineCustomEventSchema)),
            },
          },
          description: 'Customer Timeline custom event type was retrieved successfully.',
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
      summary: 'Retrieve customer timeline custom event type with specified identifier string',
      tags: ['Customers Timeline'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
