import { t, type UnwrapSchema } from 'elysia'

export const ModelsModel = {
  listRegisteredModelsQuery: t.Object({
    catalog_name: t.Optional(t.String()),
    schema_name: t.Optional(t.String()),
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 50 })),
    page_token: t.Optional(t.String()),
    include_browse: t.Optional(t.Boolean({ default: false })),
  }),
  getRegisteredModelParams: t.Object({ full_name: t.String() }),
  getRegisteredModelQuery: t.Object({ include_browse: t.Optional(t.Boolean({ default: false })) }),
  deleteRegisteredModelParams: t.Object({ full_name: t.String() }),
  deleteRegisteredModelQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  deleteRegisteredModelResponse200: t.Unknown(),
  updateRegisteredModelParams: t.Object({ full_name: t.String() }),
  listModelVersionsParams: t.Object({ full_name: t.String() }),
  listModelVersionsQuery: t.Object({
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 50 })),
    page_token: t.Optional(t.String()),
  }),
  getModelVersionParams: t.Object({
    full_name: t.String(),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteModelVersionParams: t.Object({
    full_name: t.String(),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteModelVersionResponse200: t.Unknown(),
  updateModelVersionParams: t.Object({
    full_name: t.String(),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  finalizeModelVersionParams: t.Object({
    full_name: t.String(),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ModelsModel = { [k in keyof typeof ModelsModel]: UnwrapSchema<(typeof ModelsModel)[k]> }
