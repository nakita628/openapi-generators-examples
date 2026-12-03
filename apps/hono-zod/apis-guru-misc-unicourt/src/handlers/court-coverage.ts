import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const courtCoverageHandler = new Hono().get(
  '/courtCoverage/:courtId',
  sValidator(
    'param',
    z.object({
      courtId: z
        .string()
        .length(18)
        .meta({ examples: ['CORTV4vCEaKrhystBz'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
