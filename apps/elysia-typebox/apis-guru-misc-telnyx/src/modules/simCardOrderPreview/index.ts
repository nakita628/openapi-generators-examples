import { Elysia } from 'elysia'
import { ErrorSchema, ErrorsSchema, SIMCardOrderPreviewSchema } from '../../components/schemas'
import { SimCardOrderPreviewModel } from './model'

export const simCardOrderPreview = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    SIMCardOrderPreview: SIMCardOrderPreviewSchema,
  })
  .post('/sim_card_order_preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: SimCardOrderPreviewModel.SimCardOrdersPreviewBody,
    response: { 202: SimCardOrderPreviewModel.SimCardOrdersPreviewResponse202, 422: 'Errors' },
    detail: {
      tags: ['SIM Card Orders'],
      summary: 'Preview SIM card orders',
      description: 'Preview SIM card order purchases.',
      operationId: 'SimCardOrdersPreview',
    },
  })
