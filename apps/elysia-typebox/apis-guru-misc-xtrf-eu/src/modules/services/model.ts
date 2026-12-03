import { t, type UnwrapSchema } from 'elysia'

export const ServicesModel = {
  getAllActiveQuery: t.Object({ nameEquals: t.Optional(t.String()) }),
  getAll_3Query: t.Object({ nameEquals: t.Optional(t.String()) }),
} as const

export type ServicesModel = {
  [k in keyof typeof ServicesModel]: UnwrapSchema<(typeof ServicesModel)[k]>
}
