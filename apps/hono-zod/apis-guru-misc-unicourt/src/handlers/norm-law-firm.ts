import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const normLawFirmHandler = new Hono()
  .get(
    '/normLawFirm/:normLawFirmId',
    sValidator('param', z.object({ normLawFirmId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normLawFirm/:normLawFirmId/associatedNormAttorneys',
    sValidator('param', z.object({ normLawFirmId: z.string().length(18) })),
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
    '/normLawFirm/:normLawFirmId/associatedNormJudges',
    sValidator('param', z.object({ normLawFirmId: z.string().length(18) })),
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
    '/normLawFirm/:normLawFirmId/associatedNormParties',
    sValidator('param', z.object({ normLawFirmId: z.string().length(18) })),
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
    '/normLawFirm/:normLawFirmId/caseCountAnalyticsByOpposingNormLawFirm',
    sValidator('param', z.object({ normLawFirmId: z.string().length(18) })),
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
