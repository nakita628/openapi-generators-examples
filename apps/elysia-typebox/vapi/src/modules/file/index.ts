import { Elysia, t } from 'elysia'
import { FileSchema, UpdateFileDTOSchema } from '../../components/schemas'
import { FileModel } from './model'

export const file = new Elysia()
  .model({ File: FileSchema, UpdateFileDTO: UpdateFileDTOSchema })
  .get('/file', ({ query }) => { throw new Error('Not implemented') }, {
    query: FileModel.FileController_findAllQuery,
    response: { 200: FileModel.FileController_findAllResponse200 },
    detail: {
      tags: ['Files'],
      summary: 'List Files',
      operationId: 'FileController_findAll',
      security: [{ bearer: [] }],
    },
  })
  .post('/file', ({ body }) => { throw new Error('Not implemented') }, {
    body: FileModel.FileController_createBody,
    response: { 201: 'File', 400: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Upload File',
      operationId: 'FileController_create',
      security: [{ bearer: [] }],
    },
  })
  .get('/file/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileModel.FileController_findOneParams,
    response: { 200: 'File' },
    detail: {
      tags: ['Files'],
      summary: 'Get File',
      operationId: 'FileController_findOne',
      security: [{ bearer: [] }],
    },
  })
  .delete('/file/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileModel.FileController_removeParams,
    response: { 200: 'File' },
    detail: {
      tags: ['Files'],
      summary: 'Delete File',
      operationId: 'FileController_remove',
      security: [{ bearer: [] }],
    },
  })
  .patch('/file/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FileModel.FileController_updateParams,
    body: 'UpdateFileDTO',
    response: { 200: 'File' },
    detail: {
      tags: ['Files'],
      summary: 'Update File',
      operationId: 'FileController_update',
      security: [{ bearer: [] }],
    },
  })
