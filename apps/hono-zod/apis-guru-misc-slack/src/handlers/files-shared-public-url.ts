import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesSharedPublicUrlHandler = new Hono().post(
  '/files.sharedPublicURL',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({ file: z.string().meta({ description: 'File to share' }).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
