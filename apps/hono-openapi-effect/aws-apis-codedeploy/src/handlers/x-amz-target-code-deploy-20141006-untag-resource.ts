import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TagRequiredExceptionSchema,
  ApplicationDoesNotExistExceptionSchema,
  DeploymentConfigDoesNotExistExceptionSchema,
  InvalidTagsToAddExceptionSchema,
  DeploymentGroupDoesNotExistExceptionSchema,
  ArnNotSupportedExceptionSchema,
  InvalidArnExceptionSchema,
  ResourceArnRequiredExceptionSchema,
  UntagResourceOutputSchema,
  UntagResourceInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      ' Disassociates a resource from a list of tags. The resource is identified by the <code>ResourceArn</code> input parameter. The tags are identified by the list of keys in the <code>TagKeys</code> input parameter. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UntagResourceOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceArnRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentGroupDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentConfigDoesNotExistExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'TagRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagRequiredExceptionSchema)),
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
      '486': {
        description: 'ArnNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ArnNotSupportedExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArnExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.UntagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UntagResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
