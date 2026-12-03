import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'authorizationToken?': 'string',
      entityRef: type('string').describe(
        'The reference to a single entity that should be refreshed',
      ),
      '+': 'reject',
    }).describe('Options for requesting a refresh of entities in the catalog.'),
  ),
  (c) => { throw new Error('Not implemented') },
)
