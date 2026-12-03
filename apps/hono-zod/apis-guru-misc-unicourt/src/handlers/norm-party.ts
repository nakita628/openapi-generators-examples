import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const normPartyHandler = new Hono()
  .get(
    '/normParty/:normPartyId',
    sValidator('param', z.object({ normPartyId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normParty/:normPartyId/associatedNormAttorneys',
    sValidator('param', z.object({ normPartyId: z.string().length(18) })),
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
    '/normParty/:normPartyId/associatedNormJudges',
    sValidator('param', z.object({ normPartyId: z.string().length(18) })),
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
    '/normParty/:normPartyId/associatedNormLawFirms',
    sValidator('param', z.object({ normPartyId: z.string().length(18) })),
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
    '/normParty/:normPartyId/caseCountAnalyticsByOpposingNormParty',
    sValidator('param', z.object({ normPartyId: z.string().length(18) })),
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
