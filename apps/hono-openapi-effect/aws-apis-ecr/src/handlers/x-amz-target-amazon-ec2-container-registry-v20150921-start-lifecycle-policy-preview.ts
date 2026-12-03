import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  LifecyclePolicyNotFoundExceptionSchema,
  StartLifecyclePolicyPreviewResponseSchema,
  StartLifecyclePolicyPreviewRequestSchema,
  LifecyclePolicyPreviewInProgressExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921StartLifecyclePolicyPreviewHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
    describeRoute({
      operationId: 'StartLifecyclePolicyPreview',
      description:
        'Starts a preview of a lifecycle policy for the specified repository. This allows you to see the results before associating the lifecycle policy with the repository.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(StartLifecyclePolicyPreviewResponseSchema),
              ),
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
          description: 'RepositoryNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LifecyclePolicyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LifecyclePolicyNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LifecyclePolicyPreviewInProgressException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(LifecyclePolicyPreviewInProgressExceptionSchema),
              ),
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
            'AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StartLifecyclePolicyPreviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
