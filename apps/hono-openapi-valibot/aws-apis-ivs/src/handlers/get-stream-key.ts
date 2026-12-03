import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  GetStreamKeyResponseSchema,
} from '../components'

export const getStreamKeyHandler = new Hono().post(
  '/GetStreamKey',
  describeRoute({
    operationId: 'GetStreamKey',
    description: 'Gets stream-key information for a specified ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetStreamKeyResponseSchema) } },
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
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('ARN for the stream key to be retrieved.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
