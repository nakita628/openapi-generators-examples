import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getCacheHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
})

export const getStatus302Handler = defineHandler({})

export const getStatus204Handler = defineHandler({})
