import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const certificatesByCaHandler = new Hono().get(
  '/certificates-by-ca/:caCertificateId',
  sValidator(
    'param',
    z.object({
      caCertificateId: z
        .string()
        .regex(/(0x)?[a-fA-F0-9]+/)
        .length(64),
    }),
  ),
  sValidator(
    'query',
    z.object({
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      marker: z
        .string()
        .regex(/[A-Za-z0-9+\/]+={0,2}/)
        .max(1024)
        .exactOptional(),
      isAscendingOrder: z.stringbool().exactOptional(),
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
