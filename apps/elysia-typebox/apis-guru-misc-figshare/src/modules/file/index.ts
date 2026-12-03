import { Elysia, t } from 'elysia'
import { FileModel } from './model'

export const file = new Elysia().get('/file/download/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
  params: FileModel.file_downloadParams,
  response: { 200: t.Void(), 500: t.Void() },
  detail: {
    tags: ['other'],
    summary: 'Public File Download',
    description: 'Starts the download of a file',
    operationId: 'file_download',
  },
})
