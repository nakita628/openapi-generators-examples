import { t, type UnwrapSchema } from 'elysia'

export const ApiAppModel = {
  apiAppGetParams: t.Object({ client_id: t.String() }),
  apiAppUpdateParams: t.Object({ client_id: t.String() }),
  apiAppDeleteParams: t.Object({ client_id: t.String() }),
  apiAppListQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
  }),
} as const

export type ApiAppModel = { [k in keyof typeof ApiAppModel]: UnwrapSchema<(typeof ApiAppModel)[k]> }
