import { t, type UnwrapSchema } from 'elysia'
import { MonatsbelegSchema } from '../../components/schemas'

export const RegistrierkassenModel = {
  getRegistrierkasseParams: t.Object({ registrierkasseUuid: t.String() }),
  createAbschlussParams: t.Object({ registrierkasseUuid: t.String() }),
  getBelegeParams: t.Object({ registrierkasseUuid: t.String() }),
  getBelegeQuery: t.Object({
    format: t.UnionEnum(['export', 'beleg', 'uuidlist'], { default: 'export' }),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    before: t.Optional(t.String()),
    after: t.Optional(t.String()),
    gte: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lte: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getBelegParams: t.Object({ registrierkasseUuid: t.String(), belegUuid: t.String() }),
  addBelegParams: t.Object({ registrierkasseUuid: t.String(), belegUuid: t.String() }),
  getDEPParams: t.Object({ registrierkasseUuid: t.String() }),
  getMonatsbelegeParams: t.Object({ registrierkasseUuid: t.String() }),
  getMonatsbelegeQuery: t.Object({
    year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getMonatsbelegeResponse200: t.Array(MonatsbelegSchema),
} as const

export type RegistrierkassenModel = {
  [k in keyof typeof RegistrierkassenModel]: UnwrapSchema<(typeof RegistrierkassenModel)[k]>
}
