import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ExportCaseCreateBodySchema, ExportCaseUpdateBodySchema } from '../components'

export const casesHandler = new Hono()
  .get('/cases', (c) => { throw new Error('Not implemented') })
  .post('/cases', sValidator('json', ExportCaseCreateBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/cases/:case_id', sValidator('param', v.object({ case_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/cases/:case_id',
    sValidator('param', v.object({ case_id: v.string() })),
    sValidator(
      'query',
      v.object({
        delete_exports: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cases/:case_id',
    sValidator('param', v.object({ case_id: v.string() })),
    sValidator('json', ExportCaseUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cases/:case_id/download',
    sValidator('param', v.object({ case_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
