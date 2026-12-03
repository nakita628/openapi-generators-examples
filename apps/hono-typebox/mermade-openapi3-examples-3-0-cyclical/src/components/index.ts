import { Type, type Static } from 'typebox'

export const TopSchema = Type.Object({
  cat: Type.Optional(Type.Object({ subcategories: Type.Optional(Type.Array(Type.Unknown())) })),
})

export type Top = Static<typeof TopSchema>
