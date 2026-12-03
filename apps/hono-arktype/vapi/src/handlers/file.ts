import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateFileDTOSchema, UpdateFileDTOSchema } from '../components'

export const fileHandler = new Hono()
  .get(
    '/file',
    sValidator(
      'query',
      type({ 'purpose?': "'assistant' | 'composer-attachment' | 'knowledge-base-v2'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/file', sValidator('form', CreateFileDTOSchema), (c) => { throw new Error('Not implemented') })
  .get('/file/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/file/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/file/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UpdateFileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
