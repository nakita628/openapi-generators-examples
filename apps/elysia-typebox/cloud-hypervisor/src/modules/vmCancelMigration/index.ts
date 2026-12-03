import { Elysia, t } from 'elysia'
import { VmCancelMigrationModel } from './model'

export const vmCancelMigration = new Elysia().put('/vm.cancel-migration', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    summary: 'Cancel an ongoing VM migration',
    description:
      'Requests the cancellation of an ongoing migration on a best effort basis. A successful response only indicates that the request was accepted, not that the migration was actually cancelled: The migration may have progressed too far to be stopped. The actual outcome must be observed externally via the event monitor.\n',
    operationId: 'putVm.cancelMigration',
  },
})
