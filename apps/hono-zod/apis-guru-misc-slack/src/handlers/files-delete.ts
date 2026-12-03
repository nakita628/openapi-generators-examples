import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesDeleteHandler = new Hono().post(
  '/files.delete',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({ file: z.string().meta({ description: 'ID of file to delete.' }).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
