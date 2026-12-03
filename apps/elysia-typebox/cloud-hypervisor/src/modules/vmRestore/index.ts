import { Elysia, t } from 'elysia'
import {
  ConsoleModeSchema,
  ExternalFdDeviceIdSchema,
  ExternalFdDeviceTargetSchema,
  ExternalFdNetTargetSchema,
  ExternalFdTargetSchema,
  ExternalFdVfioTargetSchema,
  ExternalFdVmTargetSchema,
  MemoryRestoreModeSchema,
  RestoreConfigSchema,
  RestoredNetConfigSchema,
  RestoredVfioConfigSchema,
  SerialConfigSchema,
  SnapshotClockModeSchema,
  TcpConsoleConfigSchema,
  VmMemoryZoneUpdateDataSchema,
} from '../../components/schemas'
import { VmRestoreModel } from './model'

export const vmRestore = new Elysia()
  .model({
    ConsoleMode: ConsoleModeSchema,
    ExternalFdDeviceId: ExternalFdDeviceIdSchema,
    ExternalFdDeviceTarget: ExternalFdDeviceTargetSchema,
    ExternalFdNetTarget: ExternalFdNetTargetSchema,
    ExternalFdTarget: ExternalFdTargetSchema,
    ExternalFdVfioTarget: ExternalFdVfioTargetSchema,
    ExternalFdVmTarget: ExternalFdVmTargetSchema,
    MemoryRestoreMode: MemoryRestoreModeSchema,
    RestoreConfig: RestoreConfigSchema,
    RestoredNetConfig: RestoredNetConfigSchema,
    RestoredVfioConfig: RestoredVfioConfigSchema,
    SerialConfig: SerialConfigSchema,
    SnapshotClockMode: SnapshotClockModeSchema,
    TcpConsoleConfig: TcpConsoleConfigSchema,
    VmMemoryZoneUpdateData: VmMemoryZoneUpdateDataSchema,
  })
  .put('/vm.restore', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RestoreConfig',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: [], summary: 'Restore a VM from a snapshot.', operationId: 'putVm.restore' },
  })
