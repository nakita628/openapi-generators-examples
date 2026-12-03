import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CustomerTimelineCustomEventSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const customerTimelineCustomEventsHandler = new Hono()
  .get(
    '/customer-timeline-custom-events',
    describeRoute({
      description: 'Retrieve a list of customer timeline custom event types.\n',
      operationId: 'GetCustomerTimelineCustomEventTypeCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(CustomerTimelineCustomEventSchema)) },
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
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer-timeline-custom-events',
    describeRoute({
      description: 'Create Customer Timeline custom event type.\n',
      operationId: 'PostCustomerTimelineCustomEventType',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CustomerTimelineCustomEventSchema) } },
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
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', CustomerTimelineCustomEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customer-timeline-custom-events/:id',
    describeRoute({
      description: 'Retrieve customer timeline custom event type.\n',
      operationId: 'GetCustomerTimelineCustomEventType',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerTimelineCustomEventSchema) } },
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
