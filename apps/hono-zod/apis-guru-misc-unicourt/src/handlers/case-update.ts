import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CaseUpdateRequestSchema } from '../components'

export const caseUpdateHandler = new Hono()
  .put('/caseUpdate', sValidator('json', CaseUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseUpdate/:caseId',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
