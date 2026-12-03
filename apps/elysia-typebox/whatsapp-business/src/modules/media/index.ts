import { Elysia } from 'elysia'
import { MediaModel } from './model'

export const media = new Elysia().post(
  '/:Version/:Phone-Number-ID/media',
  ({ params, headers, body }) => { throw new Error('Not implemented') },
  {
    params: MediaModel.uploadImageParams,
    headers: MediaModel.uploadImageHeaders,
    body: MediaModel.uploadImageBody,
    response: { 200: MediaModel.uploadImageResponse200 },
    detail: {
      tags: ['Media'],
      summary: 'Upload Image',
      description:
        'This request uploads an image as .jpeg. The parameters are specified as **form-data** in the request **body**.',
      operationId: 'uploadImage',
      security: [{ bearerAuth: [] }],
    },
  },
)
