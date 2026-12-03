import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmImports202609CrmImportsV3Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  postCrmImports202609CrmImportsV3Body: t.Form(
    {
      files: t.Optional(t.File({ example: null })),
      importRequest: t.Optional(t.String({ example: null })),
    },
    { example: null },
  ),
  getCrmImports202609ImportIdCrmImportsV3ImportIdParams: t.Object({
    importId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  postCrmImports202609ImportIdCancelCrmImportsV3ImportIdCancelParams: t.Object({
    importId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  getCrmImports202609ImportIdErrorsCrmImportsV3ImportIdErrorsParams: t.Object({
    importId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  getCrmImports202609ImportIdErrorsCrmImportsV3ImportIdErrorsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    includeErrorMessage: t.Optional(t.Boolean({ example: null })),
    includeRowData: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
