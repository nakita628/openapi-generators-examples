import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateLongCodeMessageRequestSchema,
  CreateMessageRequestSchema,
  CreateNumberPoolMessageRequestSchema,
  CreateShortCodeMessageRequestSchema,
} from '../components'

export const messagesHandler = new Hono()
  .post('/messages', sValidator('json', CreateMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/long_code', sValidator('json', CreateLongCodeMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/number_pool',
    sValidator('json', CreateNumberPoolMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/messages/short_code', sValidator('json', CreateShortCodeMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/messages/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
