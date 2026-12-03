import { Elysia, t } from 'elysia'
import { S3Model } from './model'

export const s3 = new Elysia().get('/s3/private/:rest', ({ params }) => { throw new Error('Not implemented') }, {
  params: S3Model.fileInputGetPrivateFileParams,
  response: {
    307: t.Void(),
    400: S3Model.fileInputGetPrivateFileResponse400,
    401: S3Model.fileInputGetPrivateFileResponse401,
    403: S3Model.fileInputGetPrivateFileResponse403,
    404: S3Model.fileInputGetPrivateFileResponse404,
    500: S3Model.fileInputGetPrivateFileResponse500,
  },
  detail: { tags: [], operationId: 'fileInput.getPrivateFile', security: [{ Authorization: [] }] },
})
