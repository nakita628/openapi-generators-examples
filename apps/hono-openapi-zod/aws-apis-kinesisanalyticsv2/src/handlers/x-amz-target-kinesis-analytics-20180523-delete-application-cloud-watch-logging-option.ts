import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  InvalidArgumentExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidApplicationConfigurationExceptionSchema,
  DeleteApplicationCloudWatchLoggingOptionResponseSchema,
  DeleteApplicationCloudWatchLoggingOptionRequestSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption',
    describeRoute({
      operationId: 'DeleteApplicationCloudWatchLoggingOption',
      description:
        'Deletes an Amazon CloudWatch log stream from an Kinesis Data Analytics application. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DeleteApplicationCloudWatchLoggingOptionResponseSchema),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ResourceInUseException',
          content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '484': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '485': {
          description: 'InvalidApplicationConfigurationException',
          content: {
            'application/json': {
              schema: resolver(InvalidApplicationConfigurationExceptionSchema),
            },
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
          'KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption',
        ),
      }),
    ),
    validator('json', DeleteApplicationCloudWatchLoggingOptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
