import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  RegistryNotFoundExceptionSchema,
  UnsupportedCommandExceptionSchema,
  LimitExceededExceptionSchema,
  PutImageResponseSchema,
  PutImageRequestSchema,
  ImageAlreadyExistsExceptionSchema,
  LayersNotFoundExceptionSchema,
  ReferencedImagesNotFoundExceptionSchema,
  ImageTagAlreadyExistsExceptionSchema,
  ImageDigestDoesNotMatchExceptionSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServicePutImageHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.PutImage',
  describeRoute({
    operationId: 'PutImage',
    description:
      '<p>Creates or updates the image manifest and tags that are associated with an image.</p> <p>When an image is pushed and all new image layers have been uploaded, the PutImage API is called once to create or update the image manifest and the tags that are associated with the image.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutImageResponseSchema)),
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
        description: 'ImageAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ImageAlreadyExistsExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'LayersNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LayersNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ReferencedImagesNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReferencedImagesNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ImageTagAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ImageTagAlreadyExistsExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ImageDigestDoesNotMatchException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ImageDigestDoesNotMatchExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'RegistryNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RegistryNotFoundExceptionSchema)),
          },
        },
      },
      '490': {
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
        'x-amz-target': Schema.Literal('SpencerFrontendService.PutImage'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutImageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
