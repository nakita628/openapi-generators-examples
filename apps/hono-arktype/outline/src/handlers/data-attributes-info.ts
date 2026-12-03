import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dataAttributesInfoHandler = new Hono().post(
  '/dataAttributes.info',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the data attribute.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
