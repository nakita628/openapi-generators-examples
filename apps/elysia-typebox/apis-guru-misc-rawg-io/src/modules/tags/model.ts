import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TagsModel = {
  tags_listQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  tags_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Array(TagSchema),
  }),
  tags_readParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
