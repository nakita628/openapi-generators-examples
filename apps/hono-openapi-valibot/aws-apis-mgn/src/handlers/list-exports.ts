import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UninitializedAccountExceptionSchema,
  ListExportsResponseSchema,
  ListExportsRequestFiltersExportIDsSchema,
} from '../components'

export const listExportsHandler = new Hono().post(
  '/ListExports',
  describeRoute({
    operationId: 'ListExports',
    description: 'List exports.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListExportsResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
    },
  }),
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
        filters: v.pipe(
          v.partial(
            v.object({
              exportIDs: v.intersect([
                ListExportsRequestFiltersExportIDsSchema,
                v.pipe(v.any(), v.description('List exports request filters export ids.')),
              ]),
            }),
          ),
          v.description('List exports request filters.'),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('List export request max results.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description('List export request next token.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
