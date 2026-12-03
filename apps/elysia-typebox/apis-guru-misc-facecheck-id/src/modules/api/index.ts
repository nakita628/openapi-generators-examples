import { Elysia } from 'elysia'
import {
  BrowserJsonResponseSchema,
  InfoResponseSchema,
  InputImageSchema,
  SearchDataSchema,
  SearchItemSchema,
  SearchResultsSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    BrowserJsonResponse: BrowserJsonResponseSchema,
    InfoResponse: InfoResponseSchema,
    InputImage: InputImageSchema,
    SearchData: SearchDataSchema,
    SearchItem: SearchItemSchema,
    SearchResults: SearchResultsSchema,
  })
  .post('/api/delete_pic', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiDelete_picQuery,
    response: { 200: 'BrowserJsonResponse' },
    detail: {
      tags: ['FaceCheckAPI'],
      summary: 'Remove an image from a search request',
      operationId: 'postApiDelete_pic',
    },
  })
  .post('/api/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InfoResponse' },
    detail: {
      tags: ['FaceCheckAPI'],
      summary:
        'Returns remaining search credits, search engine online status, and number of indexed faces',
      operationId: 'postApiInfo',
    },
  })
  .post('/api/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchData',
    response: { 200: 'BrowserJsonResponse' },
    detail: {
      tags: ['FaceCheckAPI'],
      summary:
        'Submit a search request to the search engine and get back search results that contain URLs and all images in base64/webp format',
      operationId: 'postApiSearch',
    },
  })
  .post('/api/upload_pic', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiUpload_picBody,
    response: { 200: 'BrowserJsonResponse' },
    detail: {
      tags: ['FaceCheckAPI'],
      summary:
        'Upload 1 to 3 images as multipart/form-data, and get back a search request that contains id_search and 1 to 3 preview thumbnails',
      operationId: 'postApiUpload_pic',
    },
  })
