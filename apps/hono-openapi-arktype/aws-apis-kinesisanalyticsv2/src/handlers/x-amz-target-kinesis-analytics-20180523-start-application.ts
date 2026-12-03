import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidApplicationConfigurationExceptionSchema,
  StartApplicationResponseSchema,
  StartApplicationRequestSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523StartApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.StartApplication',
  describeRoute({
    operationId: 'StartApplication',
    description:
      'Starts the specified Kinesis Data Analytics application. After creating an application, you must exclusively call this operation to start your application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartApplicationResponseSchema) } },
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
        description: 'InvalidApplicationConfigurationException',
        content: {
          'application/json': { schema: resolver(InvalidApplicationConfigurationExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'KinesisAnalytics_20180523.StartApplication'",
    }),
  ),
  validator('json', StartApplicationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
