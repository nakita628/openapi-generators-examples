import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const meHandler = new Hono().post('/me', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
