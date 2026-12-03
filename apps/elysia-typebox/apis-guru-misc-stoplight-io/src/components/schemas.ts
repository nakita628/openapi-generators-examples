import { t } from 'elysia'

export const SharedUserSchema = t.Object(
  { '': t.Optional(t.String()), username: t.Optional(t.String()) },
  { title: 'Shared User' },
)

export const StandarderrorSchema = t.Unknown()
