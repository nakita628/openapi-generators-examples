import { t } from 'elysia'

export const Schema1Schema = t.Object({
  location: t.Optional(t.String()),
  manufacturer: t.Optional(t.String()),
  model: t.Optional(t.String()),
  protocol: t.Optional(t.String()),
  public: t.Optional(t.Boolean()),
})
