import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenericErrorSchema, HTTPValidationErrorSchema, ImageMetadataSchema } from '../components'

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

export const imagesHandler = new Hono()
  .get(
    '/images',
    describeRoute({
      description:
        'This endpoint allows you to list images hosted in the LinQR storage. If there are no images hosted, an empty array is returned.',
      operationId: 'imageListAll_images_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageMetadataSchema))),
            },
          },
          description: 'Successful Response',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ RapidAPI: [] }],
      summary: 'List all images',
      tags: ['Image management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/images',
    describeRoute({
      description:
        'This endpoint allows you to upload images to LinQR storage. In the response, metadata of the submitted image is sent, including the identifier used by other endpoints from the `Image management` group for image identification.',
      operationId: 'imageUpload_images_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageMetadataSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ RapidAPI: [] }],
      summary: 'Upload image',
      tags: ['Image management'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String({
            description:
              'Binary file to be uploaded into LinQR storage. Maximum single file size is 1MiB (1,048,576 bytes).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:id',
    describeRoute({
      description: 'This endpoint allows you to list single image hosted in the LinQR storage.',
      operationId: 'imageList_images__id__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageMetadataSchema)) },
          },
          description: 'Successful Response',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ RapidAPI: [] }],
      summary: 'List image',
      tags: ['Image management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/:id',
    describeRoute({
      description: 'This endpoint allows you to delete images hosted in the LinQR storage.',
      operationId: 'imageDelete_images__id__delete',
      responses: {
        '204': { description: 'Successful Response' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ RapidAPI: [] }],
      summary: 'Delete image',
      tags: ['Image management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
