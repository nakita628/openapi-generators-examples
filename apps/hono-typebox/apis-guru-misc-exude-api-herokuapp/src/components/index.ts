import { Type, type Static } from 'typebox'

export const ExudeBeanSchema = Type.Object({
  data: Type.Optional(Type.String()),
  links: Type.Optional(Type.Array(Type.String())),
})

export type ExudeBean = Static<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = Type.Object({ data: Type.Optional(Type.String()) })

export type ExudeResponseBean = Static<typeof ExudeResponseBeanSchema>
