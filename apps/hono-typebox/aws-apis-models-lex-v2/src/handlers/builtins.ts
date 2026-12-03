import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  SortOrderSchema,
  BuiltInIntentSortAttributeSchema,
  BuiltInSlotTypeSortAttributeSchema,
} from '../components'

export const builtinsHandler = new Hono()
  .post(
    '/builtins/locales/:localeId/intents/',
    tbValidator('param', Type.Object({ localeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  BuiltInIntentSortAttributeSchema,
                  Type.Any({
                    description: 'The attribute to use to sort the list of built-in intents.',
                  }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description:
                      'The order to sort the list. You can specify ascending or descending order.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies attributes for sorting a list of built-in intents.' },
          ),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 20,
            maximum: 20,
            description:
              'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builtins/locales/:localeId/slottypes/',
    tbValidator('param', Type.Object({ localeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  BuiltInSlotTypeSortAttributeSchema,
                  Type.Any({
                    description: 'The attribute to use to sort the list of built-in intents.',
                  }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({
                    description:
                      'The order to sort the list. You can choose ascending or descending.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies attributes for sorting a list of built-in slot types.' },
          ),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 20,
            maximum: 20,
            description:
              'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
