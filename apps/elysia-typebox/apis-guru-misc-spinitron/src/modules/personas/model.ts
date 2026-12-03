import { t, type UnwrapSchema } from 'elysia'
import { BaseIndexResponseSchema, PersonaSchema } from '../../components/schemas'

export const PersonasModel = {
  getPersonasQuery: t.Object({
    name: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    fields: t.Optional(t.Array(t.String())),
    expand: t.Optional(t.Array(t.String())),
  }),
  getPersonasResponse200: t.Intersect([
    BaseIndexResponseSchema,
    t.Object({ items: t.Optional(t.Array(PersonaSchema)) }),
  ]),
  getPersonasByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPersonasByIdQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    expand: t.Optional(t.Array(t.String())),
  }),
} as const

export type PersonasModel = {
  [k in keyof typeof PersonasModel]: UnwrapSchema<(typeof PersonasModel)[k]>
}
