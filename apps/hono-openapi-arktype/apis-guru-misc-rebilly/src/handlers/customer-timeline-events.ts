import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type(CustomerTimelineSchema).array()) } },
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
      'filter?': 'string',
    }),
  ),
  validator('header', type({ 'organization-id?': ResourceIdSchema })),
  (c) => { throw new Error('Not implemented') },
)
