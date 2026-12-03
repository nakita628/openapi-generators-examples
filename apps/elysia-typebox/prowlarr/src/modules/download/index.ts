import { Elysia, t } from 'elysia'
import { DownloadModel } from './model'

export const download = new Elysia().get('/:path/download', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: DownloadModel.getByPathDownloadParams,
  query: DownloadModel.getByPathDownloadQuery,
  response: { 200: t.Void() },
  detail: { tags: ['Newznab'], operationId: 'getByPathDownload' },
})
