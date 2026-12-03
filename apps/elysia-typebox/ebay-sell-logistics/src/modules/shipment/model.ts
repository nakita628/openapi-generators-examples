import { t, type UnwrapSchema } from 'elysia'

export const ShipmentModel = {
  getShipmentParams: t.Object({ shipmentId: t.String() }),
  cancelShipmentParams: t.Object({ shipmentId: t.String() }),
  downloadLabelFileParams: t.Object({ shipmentId: t.String() }),
} as const

export type ShipmentModel = {
  [k in keyof typeof ShipmentModel]: UnwrapSchema<(typeof ShipmentModel)[k]>
}
