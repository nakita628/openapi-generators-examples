import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  InvalidArgumentExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidApplicationConfigurationExceptionSchema,
  StopApplicationResponseSchema,
  StopApplicationRequestSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523StopApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.StopApplication',
  describeRoute({
    operationId: 'StopApplication',
    description:
      '<p>Stops the application from processing data. You can stop an application only if it is in the running status, unless you set the <code>Force</code> parameter to <code>true</code>.</p> <p>You can use the <a>DescribeApplication</a> operation to find the application status. </p> <p>Kinesis Data Analytics takes a snapshot when the application is stopped, unless <code>Force</code> is set to <code>true</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StopApplicationResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidApplicationConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidApplicationConfigurationExceptionSchema),
            ),
          },
        },
      },
      '485': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('KinesisAnalytics_20180523.StopApplication'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopApplicationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
