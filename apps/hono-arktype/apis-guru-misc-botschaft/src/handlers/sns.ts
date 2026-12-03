import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SnsMessageRequestSchema } from '../components'

export const snsHandler = new Hono()
  .get(
    '/sns',
    sValidator('query', type({ 'message?': 'string', 'base64_message?': 'string' })),
    sValidator('header', type({ 'authorization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sns',
    sValidator('header', type({ 'authorization?': 'string' })),
    sValidator('json', SnsMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
