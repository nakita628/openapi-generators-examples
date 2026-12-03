import { t, type UnwrapSchema } from 'elysia'

export const CardordersModel = {
  getCardordersQuery: t.Object({
    id: t.Optional(t.String()),
    cardManufacturingProfileId: t.Optional(t.String()),
    status: t.Optional(t.String()),
    txVariantCode: t.Optional(t.String()),
    createdSince: t.Optional(t.Date()),
    createdUntil: t.Optional(t.Date()),
    lockedSince: t.Optional(t.Date()),
    lockedUntil: t.Optional(t.Date()),
    serviceCenter: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getCardordersIdItemsParams: t.Object({ id: t.String() }),
  getCardordersIdItemsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type CardordersModel = {
  [k in keyof typeof CardordersModel]: UnwrapSchema<(typeof CardordersModel)[k]>
}
