import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  BatchDeleteImageResponseSchema,
  BatchDeleteImageRequestSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceBatchDeleteImageHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.BatchDeleteImage',
  describeRoute({
    operationId: 'BatchDeleteImage',
    description:
      "<p>Deletes a list of specified images that are within a repository in a public registry. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>You can remove a tag from an image by specifying the image's tag in your request. When you remove the last tag from an image, the image is deleted from your repository.</p> <p>You can completely delete an image (and all of its tags) by specifying the digest of the image in your request.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchDeleteImageResponseSchema)),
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
        description: 'UnsupportedCommandException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedCommandExceptionSchema)),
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
        'x-amz-target': Schema.Literal('SpencerFrontendService.BatchDeleteImage'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchDeleteImageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
