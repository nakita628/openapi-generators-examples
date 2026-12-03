import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const meHandler = new Hono().post('/me', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
