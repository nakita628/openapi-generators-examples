import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CaseTrackRequestSchema } from '../components'

export const caseTrackHandler = new Hono()
  .put('/caseTrack', sValidator('json', CaseTrackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseTrack/:caseId',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/caseTrack/:caseId',
    sValidator('param', z.object({ caseId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
