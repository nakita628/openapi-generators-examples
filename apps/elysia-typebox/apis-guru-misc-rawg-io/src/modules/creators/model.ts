import { t, type UnwrapSchema } from 'elysia'
import { PersonSchema } from '../../components/schemas'

export const CreatorsModel = {
  creators_listQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  creators_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Array(PersonSchema),
  }),
  creators_readParams: t.Object({ id: t.String() }),
} as const

export type CreatorsModel = {
  [k in keyof typeof CreatorsModel]: UnwrapSchema<(typeof CreatorsModel)[k]>
}
