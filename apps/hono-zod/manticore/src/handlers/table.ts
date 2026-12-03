import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReplaceDocumentRequestSchema } from '../components'

export const tableHandler = new Hono().post(
  '/:table/_update/:id',
  sValidator('param', z.object({ table: z.string(), id: z.coerce.bigint().pipe(z.uint64()) })),
  sValidator('json', ReplaceDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
