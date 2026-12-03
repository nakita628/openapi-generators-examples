import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BatchCheckLayerAvailabilityResponseSchema,
  BatchCheckLayerAvailabilityRequestSchema,
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921BatchCheckLayerAvailabilityHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability',
    describeRoute({
      operationId: 'BatchCheckLayerAvailability',
      description:
        '<p>Checks the availability of one or more image layers in a repository.</p> <p>When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchCheckLayerAvailabilityResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'RepositoryNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryNotFoundExceptionSchema)),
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
          description: 'ServerException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServerExceptionSchema)),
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
            'AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BatchCheckLayerAvailabilityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
