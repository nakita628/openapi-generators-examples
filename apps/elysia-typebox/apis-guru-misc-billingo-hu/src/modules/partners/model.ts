import { t, type UnwrapSchema } from 'elysia'

export const PartnersModel = {
  ListPartnerQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: '1' })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
  }),
  GetPartnerParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UpdatePartnerParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  DeletePartnerParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type PartnersModel = {
  [k in keyof typeof PartnersModel]: UnwrapSchema<(typeof PartnersModel)[k]>
}
