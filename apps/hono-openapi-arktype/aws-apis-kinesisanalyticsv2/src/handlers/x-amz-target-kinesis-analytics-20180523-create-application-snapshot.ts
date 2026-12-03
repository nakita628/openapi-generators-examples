import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidApplicationConfigurationExceptionSchema,
  LimitExceededExceptionSchema,
  UnsupportedOperationExceptionSchema,
  CreateApplicationSnapshotResponseSchema,
  CreateApplicationSnapshotRequestSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot',
  describeRoute({
    operationId: 'CreateApplicationSnapshot',
    description: "Creates a snapshot of the application's state data.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateApplicationSnapshotResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '485': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '486': {
        description: 'InvalidApplicationConfigurationException',
        content: {
          'application/json': { schema: resolver(InvalidApplicationConfigurationExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.CreateApplicationSnapshot'",
    }),
  ),
  validator('json', CreateApplicationSnapshotRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
