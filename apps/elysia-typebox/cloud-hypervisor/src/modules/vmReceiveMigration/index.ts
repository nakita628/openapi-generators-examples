import { Elysia, t } from 'elysia'
import {
  ConsoleModeSchema,
  ExternalFdDeviceIdSchema,
  ExternalFdDeviceTargetSchema,
  ExternalFdNetTargetSchema,
  ExternalFdTargetSchema,
  ExternalFdVfioTargetSchema,
  ExternalFdVmTargetSchema,
  ReceiveMigrationDataSchema,
  RestoredVfioConfigSchema,
  SerialConfigSchema,
  SnapshotClockModeSchema,
  TcpConsoleConfigSchema,
  VmMemoryZoneUpdateDataSchema,
} from '../../components/schemas'
import { VmReceiveMigrationModel } from './model'

export const vmReceiveMigration = new Elysia()
  .model({
    ConsoleMode: ConsoleModeSchema,
    ExternalFdDeviceId: ExternalFdDeviceIdSchema,
    ExternalFdDeviceTarget: ExternalFdDeviceTargetSchema,
    ExternalFdNetTarget: ExternalFdNetTargetSchema,
    ExternalFdTarget: ExternalFdTargetSchema,
    ExternalFdVfioTarget: ExternalFdVfioTargetSchema,
    ExternalFdVmTarget: ExternalFdVmTargetSchema,
    ReceiveMigrationData: ReceiveMigrationDataSchema,
    RestoredVfioConfig: RestoredVfioConfigSchema,
    SerialConfig: SerialConfigSchema,
    SnapshotClockMode: SnapshotClockModeSchema,
    TcpConsoleConfig: TcpConsoleConfigSchema,
    VmMemoryZoneUpdateData: VmMemoryZoneUpdateDataSchema,
  })
  .put('/vm.receive-migration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReceiveMigrationData',
    response: { 204: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary: 'Receive a VM migration from URL',
      operationId: 'putVm.receiveMigration',
    },
  })
