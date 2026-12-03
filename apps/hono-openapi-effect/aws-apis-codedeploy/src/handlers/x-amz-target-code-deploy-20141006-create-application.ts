import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  InvalidComputePlatformExceptionSchema,
  CreateApplicationOutputSchema,
  CreateApplicationInputSchema,
  ApplicationAlreadyExistsExceptionSchema,
  ApplicationLimitExceededExceptionSchema,
  InvalidTagsToAddExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006CreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateApplication',
  describeRoute({
    operationId: 'CreateApplication',
    description: 'Creates an application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateApplicationOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApplicationAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationAlreadyExistsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ApplicationLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidComputePlatformExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidTagsToAddException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTagsToAddExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.CreateApplication'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateApplicationInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
