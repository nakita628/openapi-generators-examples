import { t, type UnwrapSchema } from 'elysia'
import {
  CatalogFunctionSchema,
  CatalogFunctionDetailSchema,
  CatalogProviderSchema,
} from '../../components/schemas'

export const CatalogModel = {
  getCatalogProvidersQuery: t.Object({
    search: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
  getCatalogProvidersResponse200: t.Object({
    data: t.Array(CatalogProviderSchema),
    pagination: t.Object({
      total: t.Integer({ maximum: 9007199254740991 }),
      page: t.Integer({ maximum: 9007199254740991 }),
      limit: t.Integer({ maximum: 9007199254740991 }),
    }),
  }),
  getCatalogProvidersByProviderParams: t.Object({ provider: t.String() }),
  getCatalogProvidersByProviderResponse200: t.Object({ data: CatalogProviderSchema }),
  getCatalogProvidersByProviderFunctionsParams: t.Object({ provider: t.String() }),
  getCatalogProvidersByProviderFunctionsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['sync', 'tool'], { default: undefined })),
    search: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
  getCatalogProvidersByProviderFunctionsResponse200: t.Object({
    data: t.Array(CatalogFunctionSchema),
    pagination: t.Object({
      total: t.Integer({ maximum: 9007199254740991 }),
      page: t.Integer({ maximum: 9007199254740991 }),
      limit: t.Integer({ maximum: 9007199254740991 }),
    }),
  }),
  getCatalogProvidersByProviderFunctionsByNameParams: t.Object({
    provider: t.String(),
    name: t.String(),
  }),
  getCatalogProvidersByProviderFunctionsByNameQuery: t.Object({
    type: t.Optional(t.UnionEnum(['sync', 'tool'], { default: undefined })),
  }),
  getCatalogProvidersByProviderFunctionsByNameResponse200: t.Object({
    data: CatalogFunctionDetailSchema,
  }),
} as const

export type CatalogModel = {
  [k in keyof typeof CatalogModel]: UnwrapSchema<(typeof CatalogModel)[k]>
}
