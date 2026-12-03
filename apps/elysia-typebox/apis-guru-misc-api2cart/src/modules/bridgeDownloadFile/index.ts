import { Elysia, t } from 'elysia'
import { BridgeDownloadFileModel } from './model'

export const bridgeDownloadFile = new Elysia().get('/bridge.download.file', ({ query }) => { throw new Error('Not implemented') }, {
  query: BridgeDownloadFileModel.BridgeDownloadQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['cart'],
    description: 'Download bridge for store',
    operationId: 'BridgeDownload',
    security: [{ api_key: [], store_key: [] }],
  },
})
