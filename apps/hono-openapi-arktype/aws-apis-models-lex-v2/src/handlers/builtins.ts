import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ThrottlingExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  SortOrderSchema,
  ListBuiltInIntentsResponseSchema,
  BuiltInIntentSortAttributeSchema,
  ListBuiltInSlotTypesResponseSchema,
  BuiltInSlotTypeSortAttributeSchema,
} from '../components'

export const builtinsHandler = new Hono()
  .post(
    '/builtins/locales/:localeId/intents/',
    describeRoute({
      operationId: 'ListBuiltInIntents',
      description:
        '<p>Gets a list of built-in intents provided by Amazon Lex that you can use in your bot. </p> <p>To use a built-in intent as a the base for your own intent, include the built-in intent signature in the <code>parentIntentSignature</code> parameter when you call the <code>CreateIntent</code> operation. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateIntent.html">CreateIntent</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListBuiltInIntentsResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ localeId: 'string' })),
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
        'sortBy?': type({
          'attribute?': type(BuiltInIntentSortAttributeSchema).and(
            type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
          ),
          'order?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The order to sort the list. You can specify ascending or descending order.',
            ),
          ),
        }).describe('Specifies attributes for sorting a list of built-in intents.'),
        'maxResults?': type('number.integer >= 20 & number.integer <= 20').describe(
          'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
        'nextToken?': type('string').describe(
          'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builtins/locales/:localeId/slottypes/',
    describeRoute({
      operationId: 'ListBuiltInSlotTypes',
      description: 'Gets a list of built-in slot types that meet the specified criteria.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListBuiltInSlotTypesResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ localeId: 'string' })),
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
        'sortBy?': type({
          'attribute?': type(BuiltInSlotTypeSortAttributeSchema).and(
            type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
          ),
          'order?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The order to sort the list. You can choose ascending or descending.',
            ),
          ),
        }).describe('Specifies attributes for sorting a list of built-in slot types.'),
        'maxResults?': type('number.integer >= 20 & number.integer <= 20').describe(
          'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
        'nextToken?': type('string').describe(
          'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
