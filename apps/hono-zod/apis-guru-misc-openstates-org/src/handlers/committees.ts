import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  OrgClassificationSchema,
} from '../components'

export const committeesHandler = new Hono()
  .get(
    '/committees',
    sValidator(
      'query',
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        classification: CommitteeClassificationSchema.exactOptional(),
        parent: z
          .string()
          .meta({ description: 'ocd-organization ID of parent committee.' })
          .exactOptional(),
        chamber: OrgClassificationSchema.meta({
          description: 'Chamber of committee, generally upper or lower.',
        }).exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommitteeIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Committee response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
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
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committees/:committee_id',
    sValidator('param', z.object({ committee_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommitteeIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Committee response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
