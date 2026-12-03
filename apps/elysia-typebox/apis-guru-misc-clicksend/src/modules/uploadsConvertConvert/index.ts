import { Elysia, t } from 'elysia'
import { UploadsConvertConvertModel } from './model'

export const uploadsConvertConvert = new Elysia().post(
  '/uploads?convert=:convert',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: UploadsConvertConvertModel.UploadAFileBody,
    response: { 200: t.Void() },
    detail: { tags: ['Uploads'], summary: 'Upload a file', operationId: 'Upload a file' },
  },
)
