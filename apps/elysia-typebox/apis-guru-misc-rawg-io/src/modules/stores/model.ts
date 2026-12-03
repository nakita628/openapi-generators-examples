import { t, type UnwrapSchema } from 'elysia'
import { StoreSchema } from '../../components/schemas'

export const StoresModel = {
  stores_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  stores_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Array(StoreSchema),
  }),
  stores_readParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type StoresModel = { [k in keyof typeof StoresModel]: UnwrapSchema<(typeof StoresModel)[k]> }
