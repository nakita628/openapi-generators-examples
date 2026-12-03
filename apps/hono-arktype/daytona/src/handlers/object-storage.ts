import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const objectStorageHandler = new Hono().get(
  '/object-storage/push-access',
  sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
