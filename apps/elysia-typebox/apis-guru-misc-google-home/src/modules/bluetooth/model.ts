import { t, type UnwrapSchema } from 'elysia'
import { Example111Schema, Example112Schema } from '../../components/schemas'

export const BluetoothModel = {
  GetPairedDevicesResponse200: t.Array(Example111Schema),
  GetScanResultsResponse200: t.Array(Example112Schema),
} as const

export type BluetoothModel = {
  [k in keyof typeof BluetoothModel]: UnwrapSchema<(typeof BluetoothModel)[k]>
}
