import { t } from 'elysia'

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const SharedResourceSchema = t.Object({
  label: t.String(),
  text: t.String(),
  href: t.String(),
  img: t.String(),
  themedIcon: t.Optional(t.Boolean()),
})
