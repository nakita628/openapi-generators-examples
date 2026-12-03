import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const meHandler = new Hono().post('/me', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
