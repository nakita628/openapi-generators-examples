import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  RegistryNotFoundExceptionSchema,
  UnsupportedCommandExceptionSchema,
  CompleteLayerUploadResponseSchema,
  CompleteLayerUploadRequestSchema,
  UploadNotFoundExceptionSchema,
  InvalidLayerExceptionSchema,
  LayerPartTooSmallExceptionSchema,
  LayerAlreadyExistsExceptionSchema,
  EmptyUploadExceptionSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceCompleteLayerUploadHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload',
  describeRoute({
    operationId: 'CompleteLayerUpload',
    description:
      '<p>Informs Amazon ECR that the image layer upload is complete for a specified public registry, repository name, and upload ID. You can optionally provide a <code>sha256</code> digest of the image layer for data validation purposes.</p> <p>When an image is pushed, the CompleteLayerUpload API is called once for each new image layer to verify that the upload is complete.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CompleteLayerUploadResponseSchema)),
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
        description: 'UploadNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UploadNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidLayerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidLayerExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'LayerPartTooSmallException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LayerPartTooSmallExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'LayerAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LayerAlreadyExistsExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'EmptyUploadException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EmptyUploadExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'RegistryNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RegistryNotFoundExceptionSchema)),
          },
        },
      },
      '489': {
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
        'x-amz-target': Schema.Literal('SpencerFrontendService.CompleteLayerUpload'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CompleteLayerUploadRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
