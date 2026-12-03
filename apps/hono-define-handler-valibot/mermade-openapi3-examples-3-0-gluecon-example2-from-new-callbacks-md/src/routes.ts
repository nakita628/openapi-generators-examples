import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postHooksHandler = defineHandler({})

export const deleteHooksIdHandler = defineHandler({ param: v.object({ id: v.string() }) })
