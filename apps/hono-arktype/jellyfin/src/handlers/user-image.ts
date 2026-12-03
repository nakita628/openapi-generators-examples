import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageFormatSchema } from '../components'

export const userImageHandler = new Hono()
  .get(
    '/UserImage',
    sValidator(
      'query',
      type({ 'userId?': 'string.uuid', 'tag?': 'string', 'format?': ImageFormatSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/UserImage', sValidator('query', type({ 'userId?': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/UserImage', sValidator('query', type({ 'userId?': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .on(
    'HEAD',
    '/UserImage',
    sValidator(
      'query',
      type({ 'userId?': 'string.uuid', 'tag?': 'string', 'format?': ImageFormatSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
