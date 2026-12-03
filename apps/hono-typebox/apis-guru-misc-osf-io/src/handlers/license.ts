import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const licenseHandler = new Hono().get(
  '/license/:license_id/',
  tbValidator('param', Type.Object({ license_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
