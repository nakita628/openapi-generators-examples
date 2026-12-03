import { t, type UnwrapSchema } from 'elysia'

export const FaxModel = {
  faxGetParams: t.Object({ fax_id: t.String() }),
  faxDeleteParams: t.Object({ fax_id: t.String() }),
  faxFilesParams: t.Object({ fax_id: t.String() }),
  faxListQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
} as const

export type FaxModel = { [k in keyof typeof FaxModel]: UnwrapSchema<(typeof FaxModel)[k]> }
