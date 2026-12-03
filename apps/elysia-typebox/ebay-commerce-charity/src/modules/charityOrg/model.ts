import { t, type UnwrapSchema } from 'elysia'

export const CharityOrgModel = {
  getCharityOrgsQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
    q: t.Optional(t.String()),
    registration_ids: t.Optional(t.String()),
  }),
  getCharityOrgsHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
  getCharityOrgParams: t.Object({ charity_org_id: t.String() }),
  getCharityOrgHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type CharityOrgModel = {
  [k in keyof typeof CharityOrgModel]: UnwrapSchema<(typeof CharityOrgModel)[k]>
}
