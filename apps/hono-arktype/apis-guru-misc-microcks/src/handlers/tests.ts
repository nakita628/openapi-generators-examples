import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TestCaseReturnDTOSchema, TestRequestSchema } from '../components'

export const testsHandler = new Hono()
  .post('/tests', sValidator('json', TestRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/tests/service/:serviceId', sValidator('param', type({ serviceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tests/service/:serviceId/count',
    sValidator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tests/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tests/:id/events/:testCaseId',
    sValidator('param', type({ id: 'string', testCaseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/messages/:testCaseId',
    sValidator('param', type({ id: 'string', testCaseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tests/:id/testCaseResult',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TestCaseReturnDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
