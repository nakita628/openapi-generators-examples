import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postHandler = defineHandler({
  json: z.object({
    id: z.string().exactOptional(),
    propWithReadOnly: z.string().meta({ readOnly: true }).exactOptional(),
    propWithWriteOnly: z.string().meta({ writeOnly: true }).exactOptional(),
  }),
  response: z.object({
    id: z.string().exactOptional(),
    propWithReadOnly: z.string().meta({ readOnly: true }).exactOptional(),
    propWithWriteOnly: z.string().meta({ writeOnly: true }).exactOptional(),
  }),
})
