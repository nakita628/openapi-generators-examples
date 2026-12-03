import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponseResponse } from '../components'

export const refreshHandler = new Hono().post(
  '/refresh',
  describeRoute({
    operationId: 'RefreshEntity',
    tags: ['Entity'],
    description: 'Refresh the entity related to entityRef.',
    responses: {
      '200': { description: 'Refreshed' },
      '400': ErrorResponseResponse,
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'json',
    z
      .strictObject({
        authorizationToken: z.string().exactOptional(),
        entityRef: z
          .string()
          .meta({ description: 'The reference to a single entity that should be refreshed' }),
      })
      .meta({ description: 'Options for requesting a refresh of entities in the catalog.' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
