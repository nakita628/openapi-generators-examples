import { Elysia } from 'elysia'
import { APIErrorSchema } from '../../components/schemas'
import { BinListDownloadModel } from './model'

export const binListDownload = new Elysia()
  .model({ APIError: APIErrorSchema })
  .get('/bin-list-download', ({ query }) => { throw new Error('Not implemented') }, {
    query: BinListDownloadModel.BINListDownloadQuery,
    response: {
      200: BinListDownloadModel.BINListDownloadResponse200,
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['E-commerce'],
      summary: 'BIN List Download',
      description: 'Download our entire BIN database for direct use on your own systems',
      operationId: 'BINListDownload',
    },
  })
