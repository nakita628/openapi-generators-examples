import * as v from 'valibot'

export const ResponseItemSchema = v.pipe(
  v.object({
    data: v.object({}),
    message: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
    result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
  }),
  v.metadata({ ref: 'ResponseItem' }),
)

export type ResponseItem = v.InferOutput<typeof ResponseItemSchema>
