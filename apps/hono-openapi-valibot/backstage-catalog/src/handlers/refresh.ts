import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({
        authorizationToken: v.optional(v.string()),
        entityRef: v.pipe(
          v.string(),
          v.description('The reference to a single entity that should be refreshed'),
        ),
      }),
      v.description('Options for requesting a refresh of entities in the catalog.'),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
