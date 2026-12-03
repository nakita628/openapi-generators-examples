import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesCommentsDeleteHandler = new Hono().post(
  '/files.comments.delete',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      file: z.string().meta({ description: 'File to delete a comment from.' }).exactOptional(),
      id: z.string().meta({ description: 'The comment to delete.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
