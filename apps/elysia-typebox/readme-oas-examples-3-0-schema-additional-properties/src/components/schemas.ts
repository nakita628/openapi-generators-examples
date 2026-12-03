import { t } from 'elysia'

export const RefSchema = t.Integer({ maximum: 9007199254740991 })

export const RefWithRefSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  text: t.Optional(t.String()),
  array: t.Optional(t.Array(RefSchema)),
})
