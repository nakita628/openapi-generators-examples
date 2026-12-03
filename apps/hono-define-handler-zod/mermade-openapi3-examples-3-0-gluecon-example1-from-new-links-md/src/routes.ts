import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: z.object({
    id: z.int().exactOptional(),
    firstname: z.string().exactOptional(),
    lastname: z.string().exactOptional(),
  }),
})

export const getUsersUseridPhotoHandler = defineHandler({
  param: z.object({
    userid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})
