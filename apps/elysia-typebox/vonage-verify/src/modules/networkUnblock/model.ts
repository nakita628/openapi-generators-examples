import { t, type UnwrapSchema } from 'elysia'
import {
  NetworkUnblockResponseInvalidDurationSchema,
  NetworkUnblockResponseUnprocessableNetworkSchema,
} from '../../components/schemas'

export const NetworkUnblockModel = {
  networkUnblockResponse422: t.Union([
    NetworkUnblockResponseUnprocessableNetworkSchema,
    NetworkUnblockResponseInvalidDurationSchema,
  ]),
} as const

export type NetworkUnblockModel = {
  [k in keyof typeof NetworkUnblockModel]: UnwrapSchema<(typeof NetworkUnblockModel)[k]>
}
