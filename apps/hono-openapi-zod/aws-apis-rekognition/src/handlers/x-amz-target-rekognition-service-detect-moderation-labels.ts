import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  InvalidS3ObjectExceptionSchema,
  ImageTooLargeExceptionSchema,
  InvalidImageFormatExceptionSchema,
  DetectModerationLabelsResponseSchema,
  DetectModerationLabelsRequestSchema,
  HumanLoopQuotaExceededExceptionSchema,
} from '../components'

export const xAmzTargetRekognitionServiceDetectModerationLabelsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectModerationLabels',
  describeRoute({
    operationId: 'DetectModerationLabels',
    description:
      '<p>Detects unsafe content in a specified JPEG or PNG format image. Use <code>DetectModerationLabels</code> to moderate images depending on your requirements. For example, you might want to filter images that contain nudity, but not images containing suggestive content.</p> <p>To filter images, use the labels returned by <code>DetectModerationLabels</code> to determine which types of content are appropriate.</p> <p>For information about moderation labels, see Detecting Unsafe Content in the Amazon Rekognition Developer Guide.</p> <p>You pass the input image either as base64-encoded image bytes or as a reference to an image in an Amazon S3 bucket. If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes is not supported. The image must be either a PNG or JPEG formatted file. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DetectModerationLabelsResponseSchema) } },
      },
      '480': {
        description: 'InvalidS3ObjectException',
        content: { 'application/json': { schema: resolver(InvalidS3ObjectExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'ImageTooLargeException',
        content: { 'application/json': { schema: resolver(ImageTooLargeExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '485': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '486': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': { schema: resolver(ProvisionedThroughputExceededExceptionSchema) },
        },
      },
      '487': {
        description: 'InvalidImageFormatException',
        content: { 'application/json': { schema: resolver(InvalidImageFormatExceptionSchema) } },
      },
      '488': {
        description: 'HumanLoopQuotaExceededException',
        content: {
          'application/json': { schema: resolver(HumanLoopQuotaExceededExceptionSchema) },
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
      'x-amz-target': z.literal('RekognitionService.DetectModerationLabels'),
    }),
  ),
  validator('json', DetectModerationLabelsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
