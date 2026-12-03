import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListTagsForResourceOutputSchema,
} from '../components'

export const listTagsForResourceHandler = new Hono().post(
  '/ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description: 'Returns a list of tags associated with the specified signaling channel.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceOutputSchema) } },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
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
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/=]*/), v.minCodePoints(0), v.maxCodePoints(512)),
          v.description(
            'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags. ',
          ),
        ),
      ),
      ResourceARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel for which you want to list tags.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
