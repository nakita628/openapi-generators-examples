import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const fileOperationsInfoHandler = new Hono().post(
  '/fileOperations.info',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
