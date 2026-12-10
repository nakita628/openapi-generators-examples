import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TestCaseReturnDTOSchema, TestRequestSchema } from '../components'

export const testsHandler = new Hono()
  .post('/tests', tbValidator('json', TestRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tests/service/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId/count',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tests/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tests/:id/messages/:testCaseId',
    tbValidator('param', Type.Object({ id: Type.String(), testCaseId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tests/:id/testCaseResult',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TestCaseReturnDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/events/:testCaseId',
    tbValidator('param', Type.Object({ id: Type.String(), testCaseId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
