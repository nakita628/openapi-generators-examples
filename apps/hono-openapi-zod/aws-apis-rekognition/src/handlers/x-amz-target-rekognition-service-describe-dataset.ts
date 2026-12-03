import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeDatasetResponseSchema,
  DescribeDatasetRequestSchema,
} from '../components'

export const xAmzTargetRekognitionServiceDescribeDatasetHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DescribeDataset',
  describeRoute({
    operationId: 'DescribeDataset',
    description:
      '<p> Describes an Amazon Rekognition Custom Labels dataset. You can get information such as the current status of a dataset and statistics about the images and labels in a dataset. </p> <p>This operation requires permissions to perform the <code>rekognition:DescribeDataset</code> action.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDatasetResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': { schema: resolver(ProvisionedThroughputExceededExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('RekognitionService.DescribeDataset'),
    }),
  ),
  validator('json', DescribeDatasetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
