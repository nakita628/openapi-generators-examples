import { Elysia, t } from 'elysia'
import {
  MigrationModeSchema,
  SendMigrationDataSchema,
  TimeoutStrategySchema,
} from '../../components/schemas'
import { VmSendMigrationModel } from './model'

export const vmSendMigration = new Elysia()
  .model({
    MigrationMode: MigrationModeSchema,
    SendMigrationData: SendMigrationDataSchema,
    TimeoutStrategy: TimeoutStrategySchema,
  })
  .put('/vm.send-migration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendMigrationData',
    response: { 204: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: { tags: [], summary: 'Send a VM migration to URL', operationId: 'putVm.sendMigration' },
  })
