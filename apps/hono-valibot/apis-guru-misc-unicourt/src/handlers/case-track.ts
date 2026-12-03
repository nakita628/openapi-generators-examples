import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CaseTrackRequestSchema } from '../components'

export const caseTrackHandler = new Hono()
  .put('/caseTrack', sValidator('json', CaseTrackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseTrack/:caseId',
    sValidator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/caseTrack/:caseId',
    sValidator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
