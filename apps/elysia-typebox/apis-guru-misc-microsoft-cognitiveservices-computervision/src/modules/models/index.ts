import { Elysia } from 'elysia'
import {
  ComputerVisionErrorSchema,
  DomainModelResultsSchema,
  ImageMetadataSchema,
  ImageUrlSchema,
  ListModelsResultSchema,
  ModelDescriptionSchema,
} from '../../components/schemas'
import { ModelsModel } from './model'

export const models = new Elysia()
  .model({
    ComputerVisionError: ComputerVisionErrorSchema,
    DomainModelResults: DomainModelResultsSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageUrl: ImageUrlSchema,
    ListModelsResult: ListModelsResultSchema,
    ModelDescription: ModelDescriptionSchema,
  })
  .get('/models', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListModelsResult', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        'This operation returns the list of domain-specific models that are supported by the Computer Vision API. Currently, the API supports following domain-specific models: celebrity recognizer, landmark recognizer.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      operationId: 'ListModels',
    },
  })
  .post('/models/:model/analyze', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.AnalyzeImageByDomainParams,
    query: ModelsModel.AnalyzeImageByDomainQuery,
    body: 'ImageUrl',
    response: { 200: 'DomainModelResults', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        'This operation recognizes content within an image by applying a domain-specific model. The list of domain-specific models that are supported by the Computer Vision API can be retrieved using the /models GET request. Currently, the API provides following domain-specific models: celebrities, landmarks.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON.\r\nIf the request failed, the response will contain an error code and a message to help understand what went wrong.',
      operationId: 'AnalyzeImageByDomain',
    },
  })
