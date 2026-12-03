import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ userId: z.string().meta({ examples: [null] }) })),
  validator(
    'query',
    z.object({
      name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
