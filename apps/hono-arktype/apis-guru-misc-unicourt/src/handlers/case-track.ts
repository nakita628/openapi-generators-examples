import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CaseTrackRequestSchema } from '../components'

export const caseTrackHandler = new Hono()
  .put('/caseTrack', sValidator('json', CaseTrackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseTrack/:caseId',
    sValidator(
      'param',
      type({
        caseId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/caseTrack/:caseId',
    sValidator(
      'param',
      type({
        caseId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
