import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddTagsToOnPremisesInstancesInputSchema,
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  TagRequiredExceptionSchema,
  InvalidTagExceptionSchema,
  TagLimitExceededExceptionSchema,
  InstanceLimitExceededExceptionSchema,
  InstanceNotRegisteredExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.AddTagsToOnPremisesInstances',
  describeRoute({
    operationId: 'AddTagsToOnPremisesInstances',
    description: 'Adds tags to on-premises instances.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InstanceNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInstanceNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TagRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidTagException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTagExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TagLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InstanceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InstanceNotRegisteredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceNotRegisteredExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.AddTagsToOnPremisesInstances'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AddTagsToOnPremisesInstancesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
