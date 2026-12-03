import { Elysia } from 'elysia'
import {
  BoundingBoxSchema,
  CustomVisionErrorSchema,
  ImagePredictionSchema,
  ImageUrlSchema,
  PredictionSchema,
} from '../../components/schemas'
import { ClassifyModel } from './model'

export const classify = new Elysia()
  .model({
    BoundingBox: BoundingBoxSchema,
    CustomVisionError: CustomVisionErrorSchema,
    ImagePrediction: ImagePredictionSchema,
    ImageUrl: ImageUrlSchema,
    Prediction: PredictionSchema,
  })
  .post('/:projectId/classify/iterations/:publishedName/image', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ClassifyModel.ClassifyImageParams,
    query: ClassifyModel.ClassifyImageQuery,
    body: ClassifyModel.ClassifyImageBody,
    response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
    detail: {
      tags: ['ImagePredictionApi'],
      summary: 'Classify an image and saves the result.',
      operationId: 'ClassifyImage',
    },
  })
  .post(
    '/:projectId/classify/iterations/:publishedName/image/nostore',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ClassifyModel.ClassifyImageWithNoStoreParams,
      query: ClassifyModel.ClassifyImageWithNoStoreQuery,
      body: ClassifyModel.ClassifyImageWithNoStoreBody,
      response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
      detail: {
        tags: ['ImagePredictionApi'],
        summary: 'Classify an image without saving the result.',
        operationId: 'ClassifyImageWithNoStore',
      },
    },
  )
  .post('/:projectId/classify/iterations/:publishedName/url', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ClassifyModel.ClassifyImageUrlParams,
    query: ClassifyModel.ClassifyImageUrlQuery,
    body: 'ImageUrl',
    response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
    detail: {
      tags: ['ImagePredictionApi'],
      summary: 'Classify an image url and saves the result.',
      operationId: 'ClassifyImageUrl',
    },
  })
  .post(
    '/:projectId/classify/iterations/:publishedName/url/nostore',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ClassifyModel.ClassifyImageUrlWithNoStoreParams,
      query: ClassifyModel.ClassifyImageUrlWithNoStoreQuery,
      body: 'ImageUrl',
      response: { 200: 'ImagePrediction', default: 'CustomVisionError' },
      detail: {
        tags: ['ImagePredictionApi'],
        summary: 'Classify an image url without saving the result.',
        operationId: 'ClassifyImageUrlWithNoStore',
      },
    },
  )
