import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PlanSchema,
  ResourceIdSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
    describeRoute({
      description: 'Retrieve a list of plans.\n',
      operationId: 'GetPlanCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlanSchema).array()) } },
          description: 'A list of Plans was retrieved successfully.',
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
      summary: 'Retrieve a list of plans',
      tags: ['Plans'],
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'q?': 'string',
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans',
    describeRoute({
      description: 'Create a plan.\n',
      operationId: 'PostPlan',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PlanSchema) } },
          description: 'Plan was created.',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a plan',
      tags: ['Plans'],
    }),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', PlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:id',
    describeRoute({
      description: 'Retrieve a plan with specified identifier string.\n',
      operationId: 'GetPlan',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlanSchema) } },
          description: 'Plan was retrieved successfully.',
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
      summary: 'Retrieve a plan',
      tags: ['Plans'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:id',
    describeRoute({
      description: 'Create or update a Plan with predefined identifier string.\n',
      operationId: 'PutPlan',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlanSchema) } },
          description: 'Plan was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(PlanSchema) } },
          description: 'Plan was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create or update a Plan with predefined ID',
      tags: ['Plans'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', PlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:id',
    describeRoute({
      description: 'Delete a Plan with predefined identifier string.\n',
      operationId: 'DeletePlan',
      responses: {
        '204': {
          description: 'Plan was deleted.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
      summary: 'Delete a Plan',
      tags: ['Plans'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
