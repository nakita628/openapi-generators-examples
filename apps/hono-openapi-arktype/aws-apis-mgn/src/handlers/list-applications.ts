import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  BooleanSchema,
  ListApplicationsResponseSchema,
  ApplicationIDsFilterSchema,
  WaveIDsFilterSchema,
} from '../components'

export const listApplicationsHandler = new Hono().post(
  '/ListApplications',
  describeRoute({
    operationId: 'ListApplications',
    description: 'Retrieves all applications or multiple applications by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApplicationsResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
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
        'applicationIDs?': type(ApplicationIDsFilterSchema).and(
          type('unknown').describe('Filter applications list by application ID.'),
        ),
        'isArchived?': type(BooleanSchema).and(
          type('unknown').describe('Filter applications list by archival status.'),
        ),
        'waveIDs?': type(WaveIDsFilterSchema).and(
          type('unknown').describe('Filter applications list by wave ID.'),
        ),
      }).describe('Applications list filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Maximum results to return when listing applications.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request next token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
