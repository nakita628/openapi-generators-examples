import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postPostHandler = defineHandler({
  cookie: v.partial(v.object({ foo: v.string(), bar: v.string() })),
})
