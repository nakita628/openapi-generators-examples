import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ListChannelsResponseSchema,
} from '../components'

export const listChannelsHandler = new Hono().post(
  '/ListChannels',
  describeRoute({
    operationId: 'ListChannels',
    description:
      'Gets summary information about all channels in your account, in the Amazon Web Services region where the API request is processed. This list can be filtered to match a specified name or recording-configuration ARN. Filters are mutually exclusive and cannot be used together. If you try to use both filters, you will get an error (409 ConflictException).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListChannelsResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
        filterByName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description('Filters the channel list to match the specified name.'),
        ),
        filterByRecordingConfigurationArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(0),
            v.maxCodePoints(128),
          ),
          v.description(
            'Filters the channel list to match the specified recording-configuration ARN.',
          ),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Maximum number of channels to return. Default: 100.'),
        ),
        nextToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9+\/=_-]*$/),
            v.minCodePoints(0),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
