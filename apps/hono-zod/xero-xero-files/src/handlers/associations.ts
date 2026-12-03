import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const associationsHandler = new Hono()
  .get(
    '/Associations/:ObjectId',
    sValidator(
      'param',
      z.object({ ObjectId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        sort: z
          .enum(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc'])
          .default('CreatedDateUtc')
          .meta({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] })
          .exactOptional(),
        direction: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Associations/Count',
    sValidator(
      'query',
      z.object({
        ObjectIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid().meta({ examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] })),
        ),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
