import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pacerHandler = new Hono().get(
  '/pacer/importCaseByCourtUsingCaseNumber',
  sValidator(
    'query',
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .meta({ examples: ['2:15-mc-12345'] }),
      courtId: z.string().length(18),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
