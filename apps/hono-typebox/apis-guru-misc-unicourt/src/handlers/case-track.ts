import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CaseTrackRequestSchema } from '../components'

export const caseTrackHandler = new Hono()
  .put('/caseTrack', tbValidator('json', CaseTrackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseTrack/:caseId',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/caseTrack/:caseId',
    tbValidator('param', Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    (c) => { throw new Error('Not implemented') },
  )
