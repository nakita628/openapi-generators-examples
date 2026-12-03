import { t } from 'elysia'

export const ExudeBeanSchema = t.Object({
  data: t.Optional(t.String()),
  links: t.Optional(t.Array(t.String())),
})

export const ExudeResponseBeanSchema = t.Object({ data: t.Optional(t.String()) })
