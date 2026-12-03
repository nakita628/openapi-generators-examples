import { Type, type Static } from 'typebox'

export const RefSchema = Type.Integer({ ref: 'ref' })

export type Ref = Static<typeof RefSchema>

export const RefWithRefSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    text: Type.Optional(Type.String()),
    array: Type.Optional(Type.Array(RefSchema)),
  },
  { ref: 'ref-with-ref' },
)

export type RefWithRef = Static<typeof RefWithRefSchema>
