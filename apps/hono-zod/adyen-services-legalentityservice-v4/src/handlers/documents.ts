import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DocumentSchema } from '../components'

export const documentsHandler = new Hono()
  .post(
    '/documents',
    sValidator('header', z.object({ 'x-requested-verification-code': z.string().exactOptional() })),
    sValidator('json', DocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ skipContent: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/documents/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/documents/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-requested-verification-code': z.string().exactOptional() })),
    sValidator('json', DocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
