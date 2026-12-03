import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const courtCoverageHandler = new Hono().get(
  '/courtCoverage/:courtId',
  sValidator(
    'param',
    v.object({
      courtId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['CORTV4vCEaKrhystBz'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
