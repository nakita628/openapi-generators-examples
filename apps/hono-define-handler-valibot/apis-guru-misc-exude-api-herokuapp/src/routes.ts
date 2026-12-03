import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ExudeBeanSchema = v.partial(v.object({ data: v.string(), links: v.array(v.string()) }))

export type ExudeBean = v.InferOutput<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = v.partial(v.object({ data: v.string() }))

export type ExudeResponseBean = v.InferOutput<typeof ExudeResponseBeanSchema>

export const postExudeTypeDataHandler = defineHandler({
  param: v.object({ type: v.string() }),
  form: v.partial(
    v.object({
      data: v.string(),
      links: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ExudeResponseBeanSchema,
})

export const postExudeTypeFileHandler = defineHandler({
  param: v.object({ type: v.string() }),
  form: v.partial(v.object({ file: v.file() })),
  response: ExudeResponseBeanSchema,
})
