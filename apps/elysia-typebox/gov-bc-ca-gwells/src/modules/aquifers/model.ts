import { t, type UnwrapSchema } from 'elysia'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../../components/schemas'

export const AquifersModel = {
  aquifers_listQuery: t.Object({
    aquifer_id: t.Optional(t.Number()),
    ordering: t.Optional(t.String()),
    search: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  aquifers_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String({ format: 'uri' })),
    previous: t.Optional(t.String({ format: 'uri' })),
    results: t.Array(AquiferSchema),
  }),
  aquifers_names_listQuery: t.Object({ search: t.Optional(t.String()) }),
  aquifers_names_listResponse200: t.Array(AquiferSerializerBasicSchema),
  aquifers_readParams: t.Object({ aquifer_id: t.Integer({ maximum: 9007199254740991 }) }),
  aquifers_files_listParams: t.Object({ aquifer_id: t.String() }),
  aquifers_files_listResponse200: t.Object({
    private: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
    public: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
  }),
} as const

export type AquifersModel = {
  [k in keyof typeof AquifersModel]: UnwrapSchema<(typeof AquifersModel)[k]>
}
