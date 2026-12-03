import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  ListNotificationsOutputSchema,
} from '../components'

export const notificationsHandler = new Hono().post(
  '/notifications',
  describeRoute({
    operationId: 'ListNotifications',
    description: 'List lens notifications.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListNotificationsOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'WorkloadId?': type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'The maximum number of results to return for this request.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
