import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const normJudgeHandler = new Hono()
  .get(
    '/normJudge/:normJudgeId',
    sValidator('param', z.object({ normJudgeId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normJudge/:normJudgeId/associatedNormAttorneys',
    sValidator('param', z.object({ normJudgeId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normJudge/:normJudgeId/associatedNormLawFirms',
    sValidator('param', z.object({ normJudgeId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normJudge/:normJudgeId/associatedNormParties',
    sValidator('param', z.object({ normJudgeId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        q: z.string().max(2048).exactOptional(),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
