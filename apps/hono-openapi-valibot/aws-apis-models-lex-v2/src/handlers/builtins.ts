import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ localeId: v.string() })),
    validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          sortBy: v.pipe(
            v.partial(
              v.object({
                attribute: v.intersect([
                  BuiltInIntentSortAttributeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute to use to sort the list of built-in intents.'),
                  ),
                ]),
                order: v.intersect([
                  SortOrderSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order to sort the list. You can specify ascending or descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies attributes for sorting a list of built-in intents.'),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(20)),
            v.description(
              'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
            ),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ localeId: v.string() })),
    validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          sortBy: v.pipe(
            v.partial(
              v.object({
                attribute: v.intersect([
                  BuiltInSlotTypeSortAttributeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute to use to sort the list of built-in intents.'),
                  ),
                ]),
                order: v.intersect([
                  SortOrderSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order to sort the list. You can choose ascending or descending.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies attributes for sorting a list of built-in slot types.'),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(20)),
            v.description(
              'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
            ),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
