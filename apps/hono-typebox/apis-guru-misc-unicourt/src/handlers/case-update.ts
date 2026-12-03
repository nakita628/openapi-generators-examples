import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CaseUpdateRequestSchema } from '../components'

export const caseUpdateHandler = new Hono()
  .put('/caseUpdate', tbValidator('json', CaseUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseUpdate/:caseId',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    (c) => { throw new Error('Not implemented') },
  )
