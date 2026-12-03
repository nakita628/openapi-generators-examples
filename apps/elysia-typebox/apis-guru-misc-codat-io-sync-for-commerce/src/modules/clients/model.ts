import { t, type UnwrapSchema } from 'elysia'

export const ClientsModel = {
  getVisibleAccountsParams: t.Object({
    clientId: t.String({ format: 'uuid' }),
    platformKey: t.String({ format: 'uuid' }),
  }),
} as const

export type ClientsModel = {
  [k in keyof typeof ClientsModel]: UnwrapSchema<(typeof ClientsModel)[k]>
}
