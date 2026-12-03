import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  TargetNotFoundExceptionSchema,
  PutAttributesResponseSchema,
  PutAttributesRequestSchema,
  AttributeLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113PutAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAttributes',
  describeRoute({
    operationId: 'PutAttributes',
    description:
      'Create or update an attribute on an Amazon ECS resource. If the attribute doesn\'t exist, it\'s created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use <a>DeleteAttributes</a>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutAttributesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ClusterNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TargetNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TargetNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AttributeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AttributeLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonEC2ContainerServiceV20141113.PutAttributes'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutAttributesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
