import { t, type UnwrapSchema } from 'elysia'
import { PersonListSchema, PersonNameSchema } from '../../components/schemas'

export const DrillersModel = {
  drillers_listQuery: t.Object({
    search: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  drillers_listResponse200: t.Array(PersonListSchema),
  drillers_names_listQuery: t.Object({ search: t.Optional(t.String()) }),
  drillers_names_listResponse200: t.Array(PersonNameSchema),
  drillers_files_listParams: t.Object({ person_guid: t.String() }),
  drillers_files_listResponse200: t.Object({
    private: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
    public: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), url: t.Optional(t.String()) })),
    ),
  }),
} as const

export type DrillersModel = {
  [k in keyof typeof DrillersModel]: UnwrapSchema<(typeof DrillersModel)[k]>
}
