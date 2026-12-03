import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SavingsPlanRateFilterSchema } from '../components'

export const describeSavingsPlanRatesHandler = new Hono().post(
  '/DescribeSavingsPlanRates',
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
  sValidator(
    'json',
    z.object({
      savingsPlanId: z.string().meta({ description: 'The ID of the Savings Plan.' }),
      filters: z
        .array(SavingsPlanRateFilterSchema)
        .meta({ description: 'The filters.' })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9\/=\+]+$/)
        .max(1024)
        .meta({ description: 'The token for the next page of results.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
