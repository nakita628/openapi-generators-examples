import { Elysia } from 'elysia'
import {
  BoundingBoxSchema,
  CustomVisionErrorSchema,
  ImagePredictionSchema,
  ImageUrlSchema,
  PredictionSchema,
} from '../../components/schemas'
import { DetectModel } from './model'

export const detect = new Elysia()
  .model({
    BoundingBox: BoundingBoxSchema,
    CustomVisionError: CustomVisionErrorSchema,
    ImagePrediction: ImagePredictionSchema,
    ImageUrl: ImageUrlSchema,
    Prediction: PredictionSchema,
  })
  .post('/:projectId/detect/iterations/:publishedName/image', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DetectModel.DetectImageParams,
    query: DetectModel.DetectImageQuery,
    body: DetectModel.DetectImageBody,
    response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
    detail: {
      tags: ['ImagePredictionApi'],
      summary: 'Detect objects in an image and saves the result.',
      operationId: 'DetectImage',
    },
  })
  .post(
    '/:projectId/detect/iterations/:publishedName/image/nostore',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DetectModel.DetectImageWithNoStoreParams,
      query: DetectModel.DetectImageWithNoStoreQuery,
      body: DetectModel.DetectImageWithNoStoreBody,
      response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
      detail: {
        tags: ['ImagePredictionApi'],
        summary: 'Detect objects in an image without saving the result.',
        operationId: 'DetectImageWithNoStore',
      },
    },
  )
  .post('/:projectId/detect/iterations/:publishedName/url', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DetectModel.DetectImageUrlParams,
    query: DetectModel.DetectImageUrlQuery,
    body: 'ImageUrl',
    response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
    detail: {
      tags: ['ImagePredictionApi'],
      summary: 'Detect objects in an image url and saves the result.',
      operationId: 'DetectImageUrl',
    },
  })
  .post(
    '/:projectId/detect/iterations/:publishedName/url/nostore',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DetectModel.DetectImageUrlWithNoStoreParams,
      query: DetectModel.DetectImageUrlWithNoStoreQuery,
      body: 'ImageUrl',
      response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
      detail: {
        tags: ['ImagePredictionApi'],
        summary: 'Detect objects in an image url without saving the result.',
        operationId: 'DetectImageUrlWithNoStore',
      },
    },
  )
