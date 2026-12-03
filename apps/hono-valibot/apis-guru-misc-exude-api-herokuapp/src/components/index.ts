import * as v from 'valibot'

export const ExudeBeanSchema = v.partial(v.object({ data: v.string(), links: v.array(v.string()) }))

export type ExudeBean = v.InferOutput<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = v.partial(v.object({ data: v.string() }))

export type ExudeResponseBean = v.InferOutput<typeof ExudeResponseBeanSchema>
