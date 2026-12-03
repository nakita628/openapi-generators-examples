import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getApiV1CloudPluginHandler = defineHandler({ query: z.object({ input: z.string() }) })

export const getApiV1LlmApiHandler = defineHandler({ query: z.object({ input: z.string() }) })
