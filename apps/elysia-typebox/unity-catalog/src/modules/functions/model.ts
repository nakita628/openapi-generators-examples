import { t, type UnwrapSchema } from 'elysia'

export const FunctionsModel = {
  listFunctionsQuery: t.Object({
    catalog_name: t.String(),
    schema_name: t.String(),
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 1000 })),
    page_token: t.Optional(t.String()),
    include_browse: t.Optional(t.Boolean({ default: false })),
  }),
  getFunctionParams: t.Object({ name: t.String() }),
  getFunctionQuery: t.Object({ include_browse: t.Optional(t.Boolean({ default: false })) }),
  deleteFunctionParams: t.Object({ name: t.String() }),
  deleteFunctionResponse200: t.Unknown(),
  updateFunctionParams: t.Object({ name: t.String() }),
} as const

export type FunctionsModel = {
  [k in keyof typeof FunctionsModel]: UnwrapSchema<(typeof FunctionsModel)[k]>
}
