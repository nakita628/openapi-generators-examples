import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CaseUpdateRequestSchema } from '../components'

export const caseUpdateHandler = new Hono()
  .put('/caseUpdate', sValidator('json', CaseUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseUpdate/:caseId',
    sValidator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
