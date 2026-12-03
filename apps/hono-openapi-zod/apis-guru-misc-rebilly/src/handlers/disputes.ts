import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DisputeSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const disputesHandler = new Hono()
  .get(
    '/disputes',
    describeRoute({
      description: 'Retrieve a list of disputes.\n',
      operationId: 'GetDisputeCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DisputeSchema)) } },
          description: 'A list of disputes was retrieved successfully.',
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
      summary: 'Retrieve a list of disputes',
      tags: ['Disputes'],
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
        expand: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disputes',
    describeRoute({
      description: 'Create a dispute.\n',
      operationId: 'PostDispute',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DisputeSchema) } },
          description: 'Dispute was created.',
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
      summary: 'Create a dispute',
      tags: ['Disputes'],
    }),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', DisputeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disputes/:id',
    describeRoute({
      description: 'Retrieve a dispute with specified identifier string.\n',
      operationId: 'GetDispute',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DisputeSchema) } },
          description: 'Dispute was retrieved successfully.',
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
      summary: 'Retrieve a dispute',
      tags: ['Disputes'],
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
    '/disputes/:id',
    describeRoute({
      description: 'Create or update a Dispute with predefined identifier string.\n',
      operationId: 'PutDispute',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DisputeSchema) } },
          description: 'Dispute was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(DisputeSchema) } },
          description: 'Dispute was created.',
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
      summary: 'Create or update a Dispute with predefined ID',
      tags: ['Disputes'],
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
    validator('json', DisputeSchema),
    (c) => { throw new Error('Not implemented') },
  )
