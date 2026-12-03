import { Elysia } from 'elysia'
import {
  CreateStatusSchema,
  DeleteStatusSchema,
  ErrorSchema,
  UpdateStatusSchema,
} from '../../components/schemas'
import { BinModel } from './model'

export const bin = new Elysia()
  .model({
    CreateStatus: CreateStatusSchema,
    DeleteStatus: DeleteStatusSchema,
    Error: ErrorSchema,
    UpdateStatus: UpdateStatusSchema,
  })
  .post('/bin', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CreateStatus', 413: 'Error', 422: 'Error' },
    detail: { tags: [], summary: 'Create a json bin', operationId: 'postBin' },
  })
  .get('/bin/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BinModel.getBinByIdParams,
    response: { 200: BinModel.getBinByIdResponse200, 404: 'Error', 422: 'Error' },
    detail: { tags: [], summary: 'Return a json bin', operationId: 'getBinById' },
  })
  .put('/bin/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BinModel.putBinByIdParams,
    response: { 200: 'UpdateStatus', 401: 'Error', 404: 'Error', 413: 'Error', 422: 'Error' },
    detail: { tags: [], summary: 'Update a json bin', operationId: 'putBinById' },
  })
  .delete('/bin/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BinModel.deleteBinByIdParams,
    response: { 200: 'DeleteStatus', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: { tags: [], summary: 'Delete a json bin', operationId: 'deleteBinById' },
  })
  .patch('/bin/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BinModel.patchBinByIdParams,
    response: { 200: 'UpdateStatus', 401: 'Error', 404: 'Error', 413: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      summary: 'Partially update a json bin with JSON Merge Patch',
      operationId: 'patchBinById',
    },
  })
