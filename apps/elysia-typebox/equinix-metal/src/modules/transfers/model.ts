import { t, type UnwrapSchema } from 'elysia'

export const TransfersModel = {
  findTransferRequestByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findTransferRequestByIdQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  acceptTransferRequestParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  declineTransferRequestParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type TransfersModel = {
  [k in keyof typeof TransfersModel]: UnwrapSchema<(typeof TransfersModel)[k]>
}
