import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CollectionResponsePublicBusinessUnitNoPagingSchema, ErrorResponse } from '../components'

export const businessUnitsHandler = new Hono().get(
  '/business-units/public/2026-09/business-units/user/:userId',
  describeRoute({
    tags: ['Basic'],
    summary: 'Retrieve brands by associated user',
    description: 'Retrieve the brands that a specific user can access.',
    operationId: 'get-/business-units/public/2026-09/business-units/user/{userId}_getByUserID',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(CollectionResponsePublicBusinessUnitNoPagingSchema),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [{ oauth2: ['business_units_view.read'] }],
  }),
  validator('param', type({ userId: 'string' })),
  validator(
    'query',
    type({
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
