import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      filterByName: z
        .string()
        .regex(/^[a-zA-Z0-9-_]*$/)
        .min(0)
        .max(128)
        .meta({ description: 'Filters the channel list to match the specified name.' })
        .exactOptional(),
      filterByRecordingConfigurationArn: z
        .string()
        .regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .min(0)
        .max(128)
        .meta({
          description:
            'Filters the channel list to match the specified recording-configuration ARN.',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Maximum number of channels to return. Default: 100.' })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[a-zA-Z0-9+\/=_-]*$/)
        .min(0)
        .max(1024)
        .meta({
          description:
            'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
