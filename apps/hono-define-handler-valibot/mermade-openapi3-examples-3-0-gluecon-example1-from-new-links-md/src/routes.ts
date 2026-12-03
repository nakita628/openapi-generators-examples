import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: v.partial(
    v.object({ id: v.pipe(v.number(), v.integer()), firstname: v.string(), lastname: v.string() }),
  ),
})

export const getUsersUseridPhotoHandler = defineHandler({
  param: v.object({
    userid: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})
