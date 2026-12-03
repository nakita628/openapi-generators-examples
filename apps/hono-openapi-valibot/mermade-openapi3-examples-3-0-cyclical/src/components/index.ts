import * as v from 'valibot'

export const TopSchema = v.pipe(
  v.partial(v.object({ cat: v.partial(v.object({ subcategories: v.array(v.unknown()) })) })),
  v.metadata({ ref: 'top' }),
)

export type Top = v.InferOutput<typeof TopSchema>
