import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getApiV1CloudPluginHandler = defineHandler({ query: v.object({ input: v.string() }) })

export const getApiV1LlmApiHandler = defineHandler({ query: v.object({ input: v.string() }) })
