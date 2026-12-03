import { Elysia } from 'elysia'
import { V3Model } from './model'

export const v3 = new Elysia().post('/v3/generate-upload-url', ({ body }) => { throw new Error('Not implemented') }, {
  body: V3Model.fileInputGenerateUploadUrlProcedureBody,
  response: {
    200: V3Model.fileInputGenerateUploadUrlProcedureResponse200,
    400: V3Model.fileInputGenerateUploadUrlProcedureResponse400,
    401: V3Model.fileInputGenerateUploadUrlProcedureResponse401,
    403: V3Model.fileInputGenerateUploadUrlProcedureResponse403,
    404: V3Model.fileInputGenerateUploadUrlProcedureResponse404,
    500: V3Model.fileInputGenerateUploadUrlProcedureResponse500,
  },
  detail: {
    tags: ['File upload'],
    summary: 'Generate upload URL',
    description: 'Used to upload anything from the client to S3 bucket',
    operationId: 'fileInput.generateUploadUrlProcedure',
  },
})
