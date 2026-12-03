import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const clientHandler = new Hono()
  .get(
    '/client/configure/get',
    sValidator('query', type({ 'api_key?': 'string', country: "'US' | 'CA' | 'UK'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client/configure/set',
    sValidator('query', type({ 'api_key?': 'string', country: "'US' | 'CA' | 'UK'" })),
    sValidator('form', type({ csvfile: type('File').describe('csv file with filters') })),
    (c) => { throw new Error('Not implemented') },
  )
