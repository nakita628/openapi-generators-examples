import { t, type UnwrapSchema } from 'elysia'

export const ContactPropertiesModel = {
  contactPropertiesListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  contactPropertiesGetParams: t.Object({ id: t.String() }),
  contactPropertiesRemoveParams: t.Object({ id: t.String() }),
  contactPropertiesUpdateParams: t.Object({ id: t.String() }),
} as const

export type ContactPropertiesModel = {
  [k in keyof typeof ContactPropertiesModel]: UnwrapSchema<(typeof ContactPropertiesModel)[k]>
}
