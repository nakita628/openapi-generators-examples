import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const objectStorageHandler = new Hono().get(
  '/object-storage/push-access',
  sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
