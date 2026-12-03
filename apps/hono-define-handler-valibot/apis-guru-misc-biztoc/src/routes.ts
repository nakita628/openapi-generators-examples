import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getAiNewsHandler = defineHandler({ query: v.partial(v.object({ query: v.string() })) })
