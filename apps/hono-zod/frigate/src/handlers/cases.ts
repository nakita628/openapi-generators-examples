import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExportCaseCreateBodySchema, ExportCaseUpdateBodySchema } from '../components'

export const casesHandler = new Hono()
  .get('/cases', (c) => { throw new Error('Not implemented') })
  .post('/cases', sValidator('json', ExportCaseCreateBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/cases/:case_id', sValidator('param', z.object({ case_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/cases/:case_id',
    sValidator('param', z.object({ case_id: z.string() })),
    sValidator(
      'query',
      z.object({ delete_exports: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cases/:case_id',
    sValidator('param', z.object({ case_id: z.string() })),
    sValidator('json', ExportCaseUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cases/:case_id/download',
    sValidator('param', z.object({ case_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
