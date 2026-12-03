import { Elysia, t } from 'elysia'
import {
  GenericErrorSchema,
  HTTPValidationErrorSchema,
  ImageMetadataSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ImagesModel } from './model'

export const images = new Elysia()
  .model({
    GenericError: GenericErrorSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ImageMetadata: ImageMetadataSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/images', () => { throw new Error('Not implemented') }, {
    response: { 200: ImagesModel.imageListAll_images_getResponse200, 500: t.Void() },
    detail: {
      tags: ['Image management'],
      summary: 'List all images',
      description:
        'This endpoint allows you to list images hosted in the LinQR storage. If there are no images hosted, an empty array is returned.',
      operationId: 'imageListAll_images_get',
      security: [{ RapidAPI: [] }],
    },
  })
  .post('/images', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImagesModel.imageUpload_images_postBody,
    response: { 200: 'ImageMetadata', 422: 'HTTPValidationError', 500: t.Void() },
    detail: {
      tags: ['Image management'],
      summary: 'Upload image',
      description:
        'This endpoint allows you to upload images to LinQR storage. In the response, metadata of the submitted image is sent, including the identifier used by other endpoints from the `Image management` group for image identification.',
      operationId: 'imageUpload_images_post',
      security: [{ RapidAPI: [] }],
    },
  })
  .get('/images/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.imageList_images__id__getParams,
    response: {
      200: 'ImageMetadata',
      404: 'GenericError',
      422: 'HTTPValidationError',
      500: t.Void(),
    },
    detail: {
      tags: ['Image management'],
      summary: 'List image',
      description: 'This endpoint allows you to list single image hosted in the LinQR storage.',
      operationId: 'imageList_images__id__get',
      security: [{ RapidAPI: [] }],
    },
  })
  .delete('/images/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.imageDelete_images__id__deleteParams,
    response: { 204: t.Void(), 404: 'GenericError', 422: 'HTTPValidationError', 500: t.Void() },
    detail: {
      tags: ['Image management'],
      summary: 'Delete image',
      description: 'This endpoint allows you to delete images hosted in the LinQR storage.',
      operationId: 'imageDelete_images__id__delete',
      security: [{ RapidAPI: [] }],
    },
  })
