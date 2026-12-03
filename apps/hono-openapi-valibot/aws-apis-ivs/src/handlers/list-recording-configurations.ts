import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ListRecordingConfigurationsResponseSchema,
} from '../components'

export const listRecordingConfigurationsHandler = new Hono().post(
  '/ListRecordingConfigurations',
  describeRoute({
    operationId: 'ListRecordingConfigurations',
    description:
      'Gets summary information about all recording configurations in your account, in the Amazon Web Services region where the API request is processed.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListRecordingConfigurationsResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
    v.partial(
      v.object({
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description(
            'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
          ),
        ),
        nextToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9+\/=_-]*$/),
            v.minCodePoints(0),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
