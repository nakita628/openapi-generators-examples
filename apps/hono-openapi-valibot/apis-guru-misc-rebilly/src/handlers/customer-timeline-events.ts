import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CustomerTimelineSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  UnauthorizedResponse,
} from '../components'

export const customerTimelineEventsHandler = new Hono().get(
  '/customer-timeline-events',
  describeRoute({
    description: 'Retrieve a list of customer timeline messages for all customers.\n',
    operationId: 'GetCustomerTimelineEventCollection',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(CustomerTimelineSchema)) } },
        description: 'A list of customer timeline messages was retrieved successfully.',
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
    summary: 'Retrieve a list of customer timeline messages for all customers',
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
