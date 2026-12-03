import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const radioHandler = new Hono()
  .get('/radio', sValidator('query', type({ 'cursor?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/radio/:callSign', sValidator('param', type({ callSign: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/radio/:callSign/broadcast', sValidator('param', type({ callSign: 'string' })), (c) => { throw new Error('Not implemented') })
