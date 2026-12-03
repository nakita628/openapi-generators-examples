import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getEmployeesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.partial(v.object({ id: v.string(), username: v.string(), managerId: v.string() })),
})
