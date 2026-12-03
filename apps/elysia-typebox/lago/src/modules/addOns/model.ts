import { t, type UnwrapSchema } from 'elysia'

export const AddOnsModel = {
  findAllAddOnsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  findAddOnParams: t.Object({ code: t.String({ example: 'setup_fee' }) }),
  updateAddOnParams: t.Object({ code: t.String({ example: 'setup_fee' }) }),
  destroyAddOnParams: t.Object({ code: t.String({ example: 'setup_fee' }) }),
} as const

export type AddOnsModel = { [k in keyof typeof AddOnsModel]: UnwrapSchema<(typeof AddOnsModel)[k]> }
