import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateLongCodeMessageRequestSchema,
  CreateMessageRequestSchema,
  CreateNumberPoolMessageRequestSchema,
  CreateShortCodeMessageRequestSchema,
} from '../components'

export const messagesHandler = new Hono()
  .post('/messages', tbValidator('json', CreateMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/long_code', tbValidator('json', CreateLongCodeMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/number_pool',
    tbValidator('json', CreateNumberPoolMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/messages/short_code', tbValidator('json', CreateShortCodeMessageRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/messages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
