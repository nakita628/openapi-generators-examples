import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          'application/json': { schema: resolver(toStandardSchemaV1(PutImageResponseSchema)) },
        },
      },
      '480': {
        description: 'ServerException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServerExceptionSchema)) },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'RepositoryNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ImageAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ImageAlreadyExistsExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'LayersNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LayersNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ReferencedImagesNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReferencedImagesNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ImageTagAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ImageTagAlreadyExistsExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ImageDigestDoesNotMatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ImageDigestDoesNotMatchExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'RegistryNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RegistryNotFoundExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'UnsupportedCommandException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedCommandExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('SpencerFrontendService.PutImage'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutImageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
