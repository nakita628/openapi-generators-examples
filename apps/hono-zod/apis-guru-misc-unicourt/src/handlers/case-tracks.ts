import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const caseTracksHandler = new Hono().get(
  '/caseTracks',
  sValidator(
    'query',
    z.object({
      lastFetchDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
        .exactOptional(),
      lastFetchDateWithUpdates: z.iso
        .datetime({ offset: true })
        .length(25)
        .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
