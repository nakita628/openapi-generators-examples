import { Elysia, t } from 'elysia'
import { MenuIngestionCompleteSchema } from '../../components/schemas'
import { MenuIngestionCompleteModel } from './model'

export const menuIngestionComplete = new Elysia()
  .model({ MenuIngestionComplete: MenuIngestionCompleteSchema })
  .post('/menu-ingestion-complete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MenuIngestionComplete',
    response: { 200: t.Void() },
    detail: {
      tags: ['Restaurant Webhooks', 'publicly-accessible'],
      summary: 'Menu ingestion complete',
      description:
        'Callback to confirm that an attempt to ingest a menu has completed either successfully or unsuccessfully',
      operationId: 'postMenuIngestionComplete',
    },
  })
