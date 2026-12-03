import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListSourceServerActionsResponseSchema,
  ActionIDsSchema,
} from '../components'

export const listSourceServerActionsHandler = new Hono().post(
  '/ListSourceServerActions',
  describeRoute({
    operationId: 'ListSourceServerActions',
    description: 'List source server post migration custom actions.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListSourceServerActionsResponseSchema) },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      'filters?': type({
        'actionIDs?': type(ActionIDsSchema).and(
          type('unknown').describe(
            'Action IDs to filter source server post migration custom actions by.',
          ),
        ),
      }).describe('Source server post migration custom action filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Maximum amount of items to return when listing source server post migration custom actions.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Next token to use when listing source server post migration custom actions.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Source server ID.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
