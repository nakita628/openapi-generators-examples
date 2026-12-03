import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesRevokePublicUrlHandler = new Hono().post(
  '/files.revokePublicURL',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({ file: z.string().meta({ description: 'File to revoke' }).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
