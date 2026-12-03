import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getEmployeesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({
    id: z.string().exactOptional(),
    username: z.string().exactOptional(),
    managerId: z.string().exactOptional(),
  }),
})
