import { Elysia, t } from 'elysia'
import {
  BuckslipBaseSchema,
  BuckslipDeletionSchema,
  BuckslipDescriptionSchema,
  BuckslipEditableSchema,
  BuckslipIdSchema,
  BuckslipOrderEditableSchema,
  BuckslipUpdatableSchema,
  DeletedSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  LocalFilePathSchema,
  RemoteFileUrlSchema,
} from '../../components/schemas'
import { BuckslipsModel } from './model'

export const buckslips = new Elysia()
  .model({
    BuckslipBase: BuckslipBaseSchema,
    BuckslipDeletion: BuckslipDeletionSchema,
    BuckslipDescription: BuckslipDescriptionSchema,
    BuckslipEditable: BuckslipEditableSchema,
    BuckslipId: BuckslipIdSchema,
    BuckslipOrderEditable: BuckslipOrderEditableSchema,
    BuckslipUpdatable: BuckslipUpdatableSchema,
    Deleted: DeletedSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    LocalFilePath: LocalFilePathSchema,
    RemoteFileUrl: RemoteFileUrlSchema,
  })
  .get('/buckslips', ({ query }) => { throw new Error('Not implemented') }, {
    query: BuckslipsModel.buckslips_listQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Buckslips'],
      summary: 'List',
      description:
        'Returns a list of your buckslips. The buckslips are returned sorted by creation date, with the most recently created buckslips appearing first.',
      operationId: 'buckslips_list',
    },
  })
  .post('/buckslips', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuckslipEditable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Buckslips'],
      summary: 'Create',
      description: 'Creates a new buckslip given information',
      operationId: 'buckslip_create',
    },
  })
  .get('/buckslips/:buckslip_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuckslipsModel.buckslip_retrieveParams,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Buckslips'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing buckslip. You need only supply the unique customer identifier that was returned upon buckslip creation.',
      operationId: 'buckslip_retrieve',
    },
  })
  .delete('/buckslips/:buckslip_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuckslipsModel.buckslip_deleteParams,
    response: { 200: 'BuckslipDeletion', default: 'Error' },
    detail: {
      tags: ['Buckslips'],
      summary: 'Delete',
      description:
        'Delete an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
      operationId: 'buckslip_delete',
    },
  })
  .patch('/buckslips/:buckslip_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BuckslipsModel.buckslip_updateParams,
    body: 'BuckslipUpdatable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Buckslips'],
      summary: 'Update',
      description:
        'Update the details of an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
      operationId: 'buckslip_update',
    },
  })
  .get('/buckslips/:buckslip_id/orders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BuckslipsModel.buckslip_orders_retrieveParams,
    query: BuckslipsModel.buckslip_orders_retrieveQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Buckslip Orders'],
      summary: 'Retrieve',
      description: 'Retrieves the buckslip orders associated with the given buckslip id.',
      operationId: 'buckslip_orders_retrieve',
    },
  })
  .post('/buckslips/:buckslip_id/orders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BuckslipsModel.buckslip_order_createParams,
    body: 'BuckslipOrderEditable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Buckslip Orders'],
      summary: 'Create',
      description: 'Creates a new buckslip order given information',
      operationId: 'buckslip_order_create',
    },
  })
