import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GenericErrorSchema, HTTPValidationErrorSchema, ImageMetadataSchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageMetadataSchema))),
            },
          },
          description: 'Successful Response',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Literal('Internal Server Error'))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImageMetadataSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Literal('Internal Server Error'))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.instanceOf(File).annotate({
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImageMetadataSchema)),
            },
          },
          description: 'Successful Response',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ RapidAPI: [] }],
      summary: 'List image',
      tags: ['Image management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ RapidAPI: [] }],
      summary: 'Delete image',
      tags: ['Image management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
