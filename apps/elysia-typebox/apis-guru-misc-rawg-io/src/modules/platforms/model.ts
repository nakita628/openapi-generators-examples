import { t, type UnwrapSchema } from 'elysia'
import { PlatformSchema, PlatformParentSingleSchema } from '../../components/schemas'

export const PlatformsModel = {
  platforms_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  platforms_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Array(PlatformSchema),
  }),
  platforms_lists_parents_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  platforms_lists_parents_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Array(PlatformParentSingleSchema),
  }),
  platforms_readParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type PlatformsModel = {
  [k in keyof typeof PlatformsModel]: UnwrapSchema<(typeof PlatformsModel)[k]>
}
