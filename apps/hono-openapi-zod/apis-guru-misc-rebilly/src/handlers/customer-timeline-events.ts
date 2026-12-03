import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(z.array(CustomerTimelineSchema)) } },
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
    }),
  ),
  validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
