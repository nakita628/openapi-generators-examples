import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeMediaStorageConfigurationOutputSchema,
} from '../components'

export const describeMediaStorageConfigurationHandler = new Hono().post(
  '/describeMediaStorageConfiguration',
  describeRoute({
    operationId: 'DescribeMediaStorageConfiguration',
    description:
      'Returns the most current information about the channel. Specify the <code>ChannelName</code> or <code>ChannelARN</code> in the input.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeMediaStorageConfigurationOutputSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
    },
  }),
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
      ChannelName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the channel.' })
        .exactOptional(),
      ChannelARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({ description: 'The Amazon Resource Name (ARN) of the channel.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
