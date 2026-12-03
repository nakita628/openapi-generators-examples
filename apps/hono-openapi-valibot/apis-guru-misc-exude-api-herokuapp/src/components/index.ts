import * as v from 'valibot'

export const ExudeBeanSchema = v.pipe(
  v.partial(v.object({ data: v.string(), links: v.array(v.string()) })),
  v.metadata({ ref: 'ExudeBean' }),
)

export type ExudeBean = v.InferOutput<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = v.pipe(
  v.partial(v.object({ data: v.string() })),
  v.metadata({ ref: 'ExudeResponseBean' }),
)

export type ExudeResponseBean = v.InferOutput<typeof ExudeResponseBeanSchema>
