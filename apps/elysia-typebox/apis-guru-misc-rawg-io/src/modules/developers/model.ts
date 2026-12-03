import { t, type UnwrapSchema } from 'elysia'
import { DeveloperSchema } from '../../components/schemas'

export const DevelopersModel = {
  developers_listQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  developers_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Array(DeveloperSchema),
  }),
  developers_readParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type DevelopersModel = {
  [k in keyof typeof DevelopersModel]: UnwrapSchema<(typeof DevelopersModel)[k]>
}
