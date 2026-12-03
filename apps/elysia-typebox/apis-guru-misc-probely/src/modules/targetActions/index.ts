import { Elysia } from 'elysia'
import { ActionsSchema, IdSchema, TargetIdsSchema } from '../../components/schemas'
import { TargetActionsModel } from './model'

export const targetActions = new Elysia()
  .model({ Actions: ActionsSchema, Id: IdSchema, TargetIds: TargetIdsSchema })
  .post('/target-actions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TargetIds',
    response: { 200: 'Actions' },
    detail: {
      tags: ['Account'],
      summary: 'Available actions for the selected targets',
      operationId: 'postTargetActions',
    },
  })
