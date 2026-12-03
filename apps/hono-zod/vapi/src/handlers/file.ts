import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateFileDTOSchema, UpdateFileDTOSchema } from '../components'

export const fileHandler = new Hono()
  .get(
    '/file',
    sValidator(
      'query',
      z.object({
        purpose: z.enum(['assistant', 'composer-attachment', 'knowledge-base-v2']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/file', sValidator('form', CreateFileDTOSchema), (c) => { throw new Error('Not implemented') })
  .get('/file/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/file/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/file/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateFileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
