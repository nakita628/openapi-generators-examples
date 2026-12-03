import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsInfoHandler = new Hono().post(
  '/groups.info',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the group.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
