import { Type, type Static } from 'typebox'

export const ResponseItemSchema = Type.Object({
  data: Type.Object({}),
  message: Type.String({ examples: ['SUCCESS'] }),
  result: Type.Integer({ examples: [200] }),
})

export type ResponseItem = Static<typeof ResponseItemSchema>
