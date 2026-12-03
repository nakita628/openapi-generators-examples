import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const meHandler = new Hono().post('/me', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
