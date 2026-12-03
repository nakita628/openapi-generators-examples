import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ListStreamSessionsResponseSchema,
} from '../components'

export const listStreamSessionsHandler = new Hono().post(
  '/ListStreamSessions',
  describeRoute({
    operationId: 'ListStreamSessions',
    description:
      'Gets a summary of current and previous streams for a specified channel in your account, in the AWS region where the API request is processed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStreamSessionsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      channelArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('Channel ARN used to filter the list.'),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Maximum number of streams to return. Default: 100.'),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9+\/=_-]*$/),
            v.minCodePoints(0),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
