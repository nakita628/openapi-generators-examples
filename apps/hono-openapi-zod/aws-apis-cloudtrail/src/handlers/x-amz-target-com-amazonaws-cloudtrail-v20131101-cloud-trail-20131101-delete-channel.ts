import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ChannelNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DeleteChannelResponseSchema,
  DeleteChannelRequestSchema,
  ChannelARNInvalidExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannelHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteChannel',
    describeRoute({
      operationId: 'DeleteChannel',
      description: 'Deletes a channel.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteChannelResponseSchema) } },
        },
        '480': {
          description: 'ChannelARNInvalidException',
          content: { 'application/json': { schema: resolver(ChannelARNInvalidExceptionSchema) } },
        },
        '481': {
          description: 'ChannelNotFoundException',
          content: { 'application/json': { schema: resolver(ChannelNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '483': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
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
        'x-amz-target': z.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteChannel',
        ),
      }),
    ),
    validator('json', DeleteChannelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
