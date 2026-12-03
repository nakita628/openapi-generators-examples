import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postPostHandler = defineHandler({
  cookie: z.object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() }),
})
