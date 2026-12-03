import { t, type UnwrapSchema } from 'elysia'

export const ExternalLocationsModel = {
  listExternalLocationsQuery: t.Object({
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 1000 })),
    page_token: t.Optional(t.String()),
    include_browse: t.Optional(t.Boolean({ default: false })),
  }),
  getExternalLocationParams: t.Object({ name: t.String() }),
  getExternalLocationQuery: t.Object({ include_browse: t.Optional(t.Boolean({ default: false })) }),
  deleteExternalLocationParams: t.Object({ name: t.String() }),
  deleteExternalLocationQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  updateExternalLocationParams: t.Object({ name: t.String() }),
} as const

export type ExternalLocationsModel = {
  [k in keyof typeof ExternalLocationsModel]: UnwrapSchema<(typeof ExternalLocationsModel)[k]>
}
