import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChangeDiscoverabilityRequestSchema,
  Example110Schema,
  Example111Schema,
  Example112Schema,
  ForgetpaireddeviceRequestSchema,
  PairwithSpeakerRequestSchema,
  ScanfordevicesRequestSchema,
} from '../components'

const t = initTRPC.create()

export const bluetoothRouter = t.router({
  postBluetoothBond: t.procedure.input(ForgetpaireddeviceRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBluetoothConnect: t.procedure.input(PairwithSpeakerRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBluetoothDiscovery: t.procedure.input(ChangeDiscoverabilityRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBluetoothGetBonded: t.procedure.output(type(Example111Schema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBluetoothScan: t.procedure.input(ScanfordevicesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBluetoothScanResults: t.procedure.output(type(Example112Schema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBluetoothStatus: t.procedure.output(Example110Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
