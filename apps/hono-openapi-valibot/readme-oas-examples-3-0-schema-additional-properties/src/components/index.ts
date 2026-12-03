import * as v from 'valibot'

export const RefSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'ref' }))

export type Ref = v.InferOutput<typeof RefSchema>

export const RefWithRefSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer()),
      text: v.string(),
      array: v.array(RefSchema),
    }),
  ),
  v.metadata({ ref: 'ref-with-ref' }),
)

export type RefWithRef = v.InferOutput<typeof RefWithRefSchema>
