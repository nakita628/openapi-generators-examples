import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pacerHandler = new Hono().get(
  '/pacer/importCaseByCourtUsingCaseNumber',
  sValidator(
    'query',
    v.object({
      pacerUserId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
        v.metadata({ examples: ['johndoe'] }),
      ),
      pacerClientCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.metadata({ examples: ['john'] }),
      ),
      caseNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
        v.metadata({ examples: ['2:15-mc-12345'] }),
      ),
      courtId: v.pipe(v.string(), v.codePoints(18)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
