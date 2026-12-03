import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JurisdictionClassificationSchema, JurisdictionIncludeSchema } from '../components'

export const jurisdictionsHandler = new Hono()
  .get(
    '/jurisdictions',
    sValidator(
      'query',
      z.object({
        classification: JurisdictionClassificationSchema.meta({
          description: 'Filter returned jurisdictions by type.',
        }).exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(JurisdictionIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional information to include in response.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(52)
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jurisdictions/:jurisdiction_id',
    sValidator('param', z.object({ jurisdiction_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(JurisdictionIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Jurisdiction response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
