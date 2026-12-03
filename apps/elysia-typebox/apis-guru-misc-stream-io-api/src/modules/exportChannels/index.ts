import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ChannelExportRequestSchema,
  ErrorResultSchema,
  ExportChannelsRequestSchema,
  ExportChannelsResponseSchema,
  ExportChannelsResultSchema,
  GetExportChannelsStatusResponseSchema,
} from '../../components/schemas'
import { ExportChannelsModel } from './model'

export const exportChannels = new Elysia()
  .model({
    APIError: APIErrorSchema,
    ChannelExportRequest: ChannelExportRequestSchema,
    ErrorResult: ErrorResultSchema,
    ExportChannelsRequest: ExportChannelsRequestSchema,
    ExportChannelsResponse: ExportChannelsResponseSchema,
    ExportChannelsResult: ExportChannelsResultSchema,
    GetExportChannelsStatusResponse: GetExportChannelsStatusResponseSchema,
  })
  .post('/export_channels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportChannelsRequest',
    response: { 201: 'ExportChannelsResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Channels'],
      summary: 'Export channels',
      description: 'Exports channel data to JSON file',
      operationId: 'ExportChannels',
    },
  })
  .get('/export_channels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExportChannelsModel.GetExportChannelsStatusParams,
    response: { 200: 'GetExportChannelsStatusResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Channels'],
      summary: 'Export channels status',
      operationId: 'GetExportChannelsStatus',
    },
  })
