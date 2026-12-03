import { t, type UnwrapSchema } from 'elysia'
import { WellListSchema, WellTagSearchSchema } from '../../components/schemas'

export const WellsModel = {
  wells_listQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  wells_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String({ format: 'uri' })),
    previous: t.Optional(t.String({ format: 'uri' })),
    results: t.Array(WellListSchema),
  }),
  wells_tags_listQuery: t.Object({
    search: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
  }),
  wells_tags_listResponse200: t.Array(WellTagSearchSchema),
  wells_files_listParams: t.Object({ well_tag_number: t.String() }),
  wells_files_listResponse200: t.Object({
    private: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
    public: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
  }),
  wells_readParams: t.Object({ well_tag_number: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type WellsModel = { [k in keyof typeof WellsModel]: UnwrapSchema<(typeof WellsModel)[k]> }
