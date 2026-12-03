import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ExudeBeanSchema = z.object({
  data: z.string().exactOptional(),
  links: z.array(z.string()).exactOptional(),
})

export type ExudeBean = z.infer<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = z.object({ data: z.string().exactOptional() })

export type ExudeResponseBean = z.infer<typeof ExudeResponseBeanSchema>

export const postExudeTypeDataHandler = defineHandler({
  param: z.object({ type: z.string() }),
  form: z.object({
    data: z.string().exactOptional(),
    links: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ExudeResponseBeanSchema,
})

export const postExudeTypeFileHandler = defineHandler({
  param: z.object({ type: z.string() }),
  form: z.object({ file: z.file().exactOptional() }),
  response: ExudeResponseBeanSchema,
})
