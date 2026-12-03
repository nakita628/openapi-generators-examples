import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const objectStorageHandler = new Hono().get(
  '/object-storage/push-access',
  tbValidator('header', Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
