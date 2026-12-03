import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const normPartyHandler = new Hono()
  .get(
    '/normParty/:normPartyId',
    sValidator('param', v.object({ normPartyId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normParty/:normPartyId/associatedNormAttorneys',
    sValidator('param', v.object({ normPartyId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normParty/:normPartyId/associatedNormJudges',
    sValidator('param', v.object({ normPartyId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normParty/:normPartyId/associatedNormLawFirms',
    sValidator('param', v.object({ normPartyId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normParty/:normPartyId/caseCountAnalyticsByOpposingNormParty',
    sValidator('param', v.object({ normPartyId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
