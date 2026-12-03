import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(CustomerTimelineCustomEventSchema)) },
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
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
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
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
