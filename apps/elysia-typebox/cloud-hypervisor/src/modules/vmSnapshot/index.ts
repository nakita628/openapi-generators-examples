import { Elysia, t } from 'elysia'
import { SnapshotModeSchema, VmSnapshotConfigSchema } from '../../components/schemas'
import { VmSnapshotModel } from './model'

export const vmSnapshot = new Elysia()
  .model({ SnapshotMode: SnapshotModeSchema, VmSnapshotConfig: VmSnapshotConfigSchema })
  .put('/vm.snapshot', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VmSnapshotConfig',
    response: { 204: t.Void(), 404: t.Void(), 405: t.Void(), 409: t.Void() },
    detail: { tags: [], summary: 'Returns a VM snapshot.', operationId: 'putVm.snapshot' },
  })
