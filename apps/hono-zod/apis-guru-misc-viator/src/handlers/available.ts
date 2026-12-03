import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const availableHandler = new Hono().post(
  '/available/products',
  sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
  sValidator(
    'json',
    z.object({
      currencyCode: z
        .string()
        .meta({
          description: "**currency** in which to display product pricing\n- default: `'USD'`\n",
        })
        .exactOptional(),
      endDate: z
        .string()
        .meta({
          description: '**end date** of the date range to search within (must be in the future)',
        })
        .exactOptional(),
      numAdults: z
        .int()
        .meta({
          description: '**number of adult travelers** who wish to participate\n- default: `1`\n',
        })
        .exactOptional(),
      productCodes: z
        .array(z.string())
        .meta({
          description:
            '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
          examples: [['5010SYDNEY', '2280SUN', '9169P50']],
        })
        .exactOptional(),
      startDate: z
        .string()
        .meta({
          description: '**start date** of the date range to search within (must be in the future)',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
