import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getClubHandler = new Hono().post('/get_club', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
