import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postHooksHandler = defineHandler({})

export const deleteHooksIdHandler = defineHandler({ param: z.object({ id: z.string() }) })
