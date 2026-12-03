import { t, type UnwrapSchema } from 'elysia'

export const ProviderModel = {
  ProviderResourceController_getProviderResourcesPaginatedParams: t.Object({
    provider: t.UnionEnum(['cartesia', '11labs'], { default: undefined }),
    resourceName: t.Literal('pronunciation-dictionary'),
  }),
  ProviderResourceController_getProviderResourcesPaginatedQuery: t.Object({
    id: t.Optional(t.String()),
    resourceId: t.Optional(t.String()),
    page: t.Optional(t.Number({ minimum: 1 })),
    sortOrder: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    sortBy: t.Optional(t.UnionEnum(['createdAt', 'duration', 'cost'], { default: undefined })),
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    createdAtGt: t.Optional(t.Date()),
    createdAtLt: t.Optional(t.Date()),
    createdAtGe: t.Optional(t.Date()),
    createdAtLe: t.Optional(t.Date()),
    updatedAtGt: t.Optional(t.Date()),
    updatedAtLt: t.Optional(t.Date()),
    updatedAtGe: t.Optional(t.Date()),
    updatedAtLe: t.Optional(t.Date()),
  }),
  ProviderResourceController_createProviderResourceParams: t.Object({
    provider: t.UnionEnum(['cartesia', '11labs'], { default: undefined }),
    resourceName: t.Literal('pronunciation-dictionary'),
  }),
  ProviderResourceController_createProviderResourceHeaders: t.Object({
    'content-type': t.String(),
  }),
  ProviderResourceController_getProviderResourceParams: t.Object({
    provider: t.UnionEnum(['cartesia', '11labs'], { default: undefined }),
    resourceName: t.Literal('pronunciation-dictionary'),
    id: t.String({ format: 'uuid' }),
  }),
  ProviderResourceController_deleteProviderResourceParams: t.Object({
    provider: t.UnionEnum(['cartesia', '11labs'], { default: undefined }),
    resourceName: t.Literal('pronunciation-dictionary'),
    id: t.String({ format: 'uuid' }),
  }),
  ProviderResourceController_updateProviderResourceParams: t.Object({
    provider: t.UnionEnum(['cartesia', '11labs'], { default: undefined }),
    resourceName: t.Literal('pronunciation-dictionary'),
    id: t.String({ format: 'uuid' }),
  }),
} as const

export type ProviderModel = {
  [k in keyof typeof ProviderModel]: UnwrapSchema<(typeof ProviderModel)[k]>
}
