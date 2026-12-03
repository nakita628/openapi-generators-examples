import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CustomFieldSchema,
  ErrorSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const customFieldsHandler = new Hono()
  .get(
    '/custom-fields/:resource',
    describeRoute({
      description: 'Retrieve a schema of Custom Fields for the given resource type.\n',
      operationId: 'GetCustomFieldCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(CustomFieldSchema).array().describe('The list of custom fields.'),
              ),
            },
          },
          description: 'A schema of Custom Fields was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve Custom Fields',
      tags: ['Custom Fields'],
    }),
    validator(
      'param',
      type({
        resource:
          "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom-fields/:resource/:name',
    describeRoute({
      description: 'Retrieve a schema of the given Custom Field for the given resource type.\n',
      operationId: 'GetCustomField',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomFieldSchema) } },
          description: 'A schema of the Custom Field was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a Custom Field',
      tags: ['Custom Fields'],
    }),
    validator(
      'param',
      type({
        resource:
          "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
        name: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom-fields/:resource/:name',
    describeRoute({
      description:
        'Create or alter a schema of the given Custom Field for the given resource. type.\n',
      operationId: 'PutCustomField',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomFieldSchema) } },
          description: 'The Custom Field was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(CustomFieldSchema) } },
          description: 'The Custom Fields was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'The schema is in use: remove all the associated data in order to remove or alter the schema.\n',
        },
        '422': ValidationErrorResponse,
      },
      summary: 'Create or alter a Custom Field',
      tags: ['Custom Fields'],
    }),
    validator(
      'param',
      type({
        resource:
          "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
        name: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
