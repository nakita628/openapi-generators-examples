import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get(
    '/messages/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
