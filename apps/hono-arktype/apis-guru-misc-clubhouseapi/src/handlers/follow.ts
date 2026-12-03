import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const followHandler = new Hono().post('/follow', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
