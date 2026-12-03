import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postSvgconvertHandler = defineHandler({
  form: z.object({ file: z.file().exactOptional() }),
  response: z.object({
    blob_name: z.string().exactOptional(),
    blob_url: z.string().exactOptional(),
  }),
})
