import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  SortOrderSchema,
  BuiltInIntentSortAttributeSchema,
  BuiltInSlotTypeSortAttributeSchema,
} from '../components'

export const builtinsHandler = new Hono()
  .post(
    '/builtins/locales/:localeId/intents/',
    sValidator('param', v.object({ localeId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ localeId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    sValidator(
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
