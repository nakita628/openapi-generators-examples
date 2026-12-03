import { t, type UnwrapSchema } from 'elysia'
import { PublisherSchema } from '../../components/schemas'

export const PublishersModel = {
  publishers_listQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  publishers_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Array(PublisherSchema),
  }),
  publishers_readParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type PublishersModel = {
  [k in keyof typeof PublishersModel]: UnwrapSchema<(typeof PublishersModel)[k]>
}
