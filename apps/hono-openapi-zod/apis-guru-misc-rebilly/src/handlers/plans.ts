import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(PlanSchema)) } },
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
      z.object({
        filter: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        q: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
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
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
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
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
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
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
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
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
