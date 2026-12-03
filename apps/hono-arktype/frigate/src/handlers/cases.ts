import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExportCaseCreateBodySchema, ExportCaseUpdateBodySchema } from '../components'

export const casesHandler = new Hono()
  .get('/cases', (c) => { throw new Error('Not implemented') })
  .post('/cases', sValidator('json', ExportCaseCreateBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/cases/:case_id', sValidator('param', type({ case_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/cases/:case_id',
    sValidator('param', type({ case_id: 'string' })),
    sValidator(
      'query',
      type({
        'delete_exports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cases/:case_id',
    sValidator('param', type({ case_id: 'string' })),
    sValidator('json', ExportCaseUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cases/:case_id/download', sValidator('param', type({ case_id: 'string' })), (c) => { throw new Error('Not implemented') })
