import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  GetDownloadUrlForLayerResponseSchema,
  GetDownloadUrlForLayerRequestSchema,
  LayersNotFoundExceptionSchema,
  LayerInaccessibleExceptionSchema,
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

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetDownloadUrlForLayerHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
    describeRoute({
      operationId: 'GetDownloadUrlForLayer',
      description:
        '<p>Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only get URLs for image layers that are referenced in an image.</p> <p>When an image is pulled, the GetDownloadUrlForLayer API is called once per image layer that is not already cached.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDownloadUrlForLayerResponseSchema)),
            },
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
          description: 'LayersNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LayersNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LayerInaccessibleException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LayerInaccessibleExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'RepositoryNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryNotFoundExceptionSchema)),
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
          'x-amz-target': Type.Literal(
            'AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GetDownloadUrlForLayerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
