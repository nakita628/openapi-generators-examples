import { t, type UnwrapSchema } from 'elysia'

export const PurchaseInvoicesModel = {
  get_invoice_jsonParams: t.Object({ guid: t.String({ format: 'uuid' }) }),
  get_invoice_jsonQuery: t.Object({ pmv: t.Optional(t.String({ default: '1.0' })) }),
  get_invoice_ublParams: t.Object({
    guid: t.String({ format: 'uuid' }),
    packaging: t.UnionEnum(['json', 'ubl', 'original'], { default: 'json' }),
  }),
  get_invoice_ublQuery: t.Object({ pmv: t.Optional(t.String({ default: '1.0' })) }),
  get_invoice_ubl_versionedParams: t.Object({
    guid: t.String({ format: 'uuid' }),
    packaging: t.Literal('ubl', { default: 'ubl' }),
    package_version: t.UnionEnum(
      ['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original'],
      { default: 'si11' },
    ),
  }),
} as const

export type PurchaseInvoicesModel = {
  [k in keyof typeof PurchaseInvoicesModel]: UnwrapSchema<(typeof PurchaseInvoicesModel)[k]>
}
