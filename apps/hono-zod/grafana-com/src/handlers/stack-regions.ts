import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stackRegionsHandler = new Hono()
  .get(
    '/stack-regions',
    sValidator(
      'query',
      z.object({
        countryCode: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        idIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orderBy: z.enum(['id', 'createdAt', 'updatedAt', 'sortOrder']).exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
        providerRegion: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stack-regions/closest',
    sValidator(
      'query',
      z.object({
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
