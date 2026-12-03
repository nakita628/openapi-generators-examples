import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              actionIDs: v.intersect([
                ActionIDsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Action IDs to filter source server post migration custom actions by.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Source server post migration custom action filters.'),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description(
            'Maximum amount of items to return when listing source server post migration custom actions.',
          ),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description(
            'Next token to use when listing source server post migration custom actions.',
          ),
        ),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Source server ID.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
