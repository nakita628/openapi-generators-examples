import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
  CreatePullThroughCacheRuleResponseSchema,
  CreatePullThroughCacheRuleRequestSchema,
  PullThroughCacheRuleAlreadyExistsExceptionSchema,
  UnsupportedUpstreamRegistryExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921CreatePullThroughCacheRuleHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
    describeRoute({
      operationId: 'CreatePullThroughCacheRule',
      description:
        'Creates a pull through cache rule. A pull through cache rule provides a way to cache images from an external public registry in your Amazon ECR private registry.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreatePullThroughCacheRuleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ServerException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServerExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'PullThroughCacheRuleAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PullThroughCacheRuleAlreadyExistsExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'UnsupportedUpstreamRegistryException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnsupportedUpstreamRegistryExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreatePullThroughCacheRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
