import { t, type UnwrapSchema } from 'elysia'

export const TaxesModel = {
  findAllTaxesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  findTaxParams: t.Object({ code: t.String({ example: 'french_standard_vat' }) }),
  updateTaxParams: t.Object({ code: t.String({ example: 'french_standard_vat' }) }),
  destroyTaxParams: t.Object({ code: t.String({ example: 'french_standard_vat' }) }),
} as const

export type TaxesModel = { [k in keyof typeof TaxesModel]: UnwrapSchema<(typeof TaxesModel)[k]> }
