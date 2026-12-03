import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListNotificationRulesResultSchema,
  ListNotificationRulesFilterSchema,
} from '../components'

export const listNotificationRulesHandler = new Hono().post(
  '/listNotificationRules',
  describeRoute({
    operationId: 'ListNotificationRules',
    description: 'Returns a list of the notification rules for an Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListNotificationRulesResultSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'Filters?': type(ListNotificationRulesFilterSchema)
        .array()
        .describe(
          '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        ),
      'NextToken?': type('string')
        .and(/^[\w\/+=]+$/)
        .describe(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
