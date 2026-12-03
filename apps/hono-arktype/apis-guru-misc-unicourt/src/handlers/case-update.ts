import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CaseUpdateRequestSchema } from '../components'

export const caseUpdateHandler = new Hono()
  .put('/caseUpdate', sValidator('json', CaseUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/caseUpdate/:caseId',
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
