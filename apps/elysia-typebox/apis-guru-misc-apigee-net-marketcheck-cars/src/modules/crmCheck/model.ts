import { t, type UnwrapSchema } from 'elysia'

export const CrmCheckModel = {
  crmCheckParams: t.Object({ vin: t.String({ minLength: 10 }) }),
  crmCheckQuery: t.Object({
    api_key: t.Optional(t.String()),
    sale_date: t.String({ minLength: 8 }),
  }),
} as const

export type CrmCheckModel = {
  [k in keyof typeof CrmCheckModel]: UnwrapSchema<(typeof CrmCheckModel)[k]>
}
