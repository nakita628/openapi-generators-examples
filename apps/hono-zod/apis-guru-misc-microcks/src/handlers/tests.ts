import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TestCaseReturnDTOSchema, TestRequestSchema } from '../components'

export const testsHandler = new Hono()
  .post('/tests', sValidator('json', TestRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tests/service/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId/count',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tests/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tests/:id/events/:testCaseId',
    sValidator('param', z.object({ id: z.string(), testCaseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/messages/:testCaseId',
    sValidator('param', z.object({ id: z.string(), testCaseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tests/:id/testCaseResult',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', TestCaseReturnDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
