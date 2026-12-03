import { Elysia, t } from 'elysia'
import { FilesModel } from './model'

export const files = new Elysia().put('/files/:filename', ({ params, body }) => { throw new Error('Not implemented') }, {
  params: FilesModel.putFilesByFilenameParams,
  body: FilesModel.putFilesByFilenameBody,
  response: { default: t.Void() },
  detail: { tags: [], operationId: 'putFilesByFilename' },
})
