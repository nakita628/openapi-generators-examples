import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tokenHandler = new Hono().get(
  '/token',
  tbValidator('header', Type.Object({ 'x-sftpgo-otp': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
