import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { JobSubmitRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get('/api/jobs', (c) => { throw new Error('Not implemented') })
  .post('/api/jobs', tbValidator('json', JobSubmitRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs/:submission_id',
    tbValidator('param', Type.Object({ submission_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:submission_id',
    tbValidator('param', Type.Object({ submission_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:submission_id/stop',
    tbValidator('param', Type.Object({ submission_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs',
    tbValidator('param', Type.Object({ submission_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:submission_id/logs/tail',
    tbValidator('param', Type.Object({ submission_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
