import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchTypePhoneNumbersHandler = new Hono().get(
  '/search#type=phone-numbers',
  sValidator(
    'query',
    z.object({
      'area-code': z.string().exactOptional(),
      city: z.string().exactOptional(),
      country: z
        .string()
        .regex(/[A-Z]{2}/)
        .exactOptional(),
      state: z.string().exactOptional(),
      'toll-free-prefix': z
        .string()
        .regex(/^8(00|33|44|55|66|77|88)$/)
        .length(3)
        .exactOptional(),
      'phone-number-type': z.enum(['Local', 'TollFree']).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      'next-token': z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      type: z.literal('phone-numbers'),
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
