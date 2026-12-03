import { t, type UnwrapSchema } from 'elysia'
import { Example114Schema } from '../../components/schemas'

export const ScanResultsModel = {
  GetWiFiScanResultsResponse200: t.Array(Example114Schema),
} as const

export type ScanResultsModel = {
  [k in keyof typeof ScanResultsModel]: UnwrapSchema<(typeof ScanResultsModel)[k]>
}
