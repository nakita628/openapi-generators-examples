import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TestCaseReturnDTOSchema, TestRequestSchema } from '../components'

export const testsHandler = new Hono()
  .post('/tests', sValidator('json', TestRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tests/service/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId/count',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tests/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tests/:id/events/:testCaseId',
    sValidator('param', v.object({ id: v.string(), testCaseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/messages/:testCaseId',
    sValidator('param', v.object({ id: v.string(), testCaseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tests/:id/testCaseResult',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', TestCaseReturnDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
