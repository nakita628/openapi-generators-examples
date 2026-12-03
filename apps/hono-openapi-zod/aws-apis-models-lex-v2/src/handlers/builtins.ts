import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ localeId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        sortBy: z
          .object({
            attribute: z
              .intersection(
                BuiltInIntentSortAttributeSchema,
                z
                  .any()
                  .meta({
                    description: 'The attribute to use to sort the list of built-in intents.',
                  }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can specify ascending or descending order.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of built-in intents.' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(20)
          .max(20)
          .meta({
            description:
              'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          })
          .exactOptional(),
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
    validator('param', z.object({ localeId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        sortBy: z
          .object({
            attribute: z
              .intersection(
                BuiltInSlotTypeSortAttributeSchema,
                z
                  .any()
                  .meta({
                    description: 'The attribute to use to sort the list of built-in intents.',
                  }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies attributes for sorting a list of built-in slot types.' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(20)
          .max(20)
          .meta({
            description:
              'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
