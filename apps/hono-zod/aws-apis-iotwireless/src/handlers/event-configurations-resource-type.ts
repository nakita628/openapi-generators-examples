import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventConfigurationsResourceTypeHandler = new Hono().get(
  '/event-configurations#resourceType',
  sValidator(
    'query',
    z.object({
      resourceType: z.enum(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      nextToken: z.string().max(4096).exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
