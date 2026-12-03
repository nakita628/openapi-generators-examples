import { Elysia, t } from 'elysia'
import { ImageByNameInfoSchema, ProblemDetailsSchema } from '../../components/schemas'
import { ImagesModel } from './model'

export const images = new Elysia()
  .model({ ImageByNameInfo: ImageByNameInfoSchema, ProblemDetails: ProblemDetailsSchema })
  .get('/Images/General', () => { throw new Error('Not implemented') }, {
    response: { 200: ImagesModel.GetGeneralImagesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['ImageByName'],
      summary: 'Get all general images.',
      operationId: 'GetGeneralImages',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Images/General/:name/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.GetGeneralImageParams,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['ImageByName'],
      summary: 'Get General Image.',
      operationId: 'GetGeneralImage',
    },
  })
  .get('/Images/MediaInfo', () => { throw new Error('Not implemented') }, {
    response: { 200: ImagesModel.GetMediaInfoImagesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['ImageByName'],
      summary: 'Get all media info images.',
      operationId: 'GetMediaInfoImages',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Images/MediaInfo/:theme/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.GetMediaInfoImageParams,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['ImageByName'],
      summary: 'Get media info image.',
      operationId: 'GetMediaInfoImage',
    },
  })
  .get('/Images/Ratings', () => { throw new Error('Not implemented') }, {
    response: { 200: ImagesModel.GetRatingImagesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['ImageByName'],
      summary: 'Get all general images.',
      operationId: 'GetRatingImages',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Images/Ratings/:theme/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.GetRatingImageParams,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: { tags: ['ImageByName'], summary: 'Get rating image.', operationId: 'GetRatingImage' },
  })
  .get('/Images/Remote', ({ query }) => { throw new Error('Not implemented') }, {
    query: ImagesModel.GetRemoteImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['RemoteImage'],
      summary: 'Gets a remote image.',
      operationId: 'GetRemoteImage',
    },
  })
