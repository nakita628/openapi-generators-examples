import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionUpdatePartnerStatusHandler = new Hono()
  .get(
    '/#Action=UpdatePartnerStatus',
    sValidator(
      'query',
      z.object({
        AccountId: z
          .string()
          .regex(/^[0-9]+$/)
          .length(12),
        ClusterIdentifier: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        DatabaseName: z
          .string()
          .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .max(127),
        PartnerName: z
          .string()
          .regex(/^[a-zA-Z0-9\-_]+$/)
          .max(255),
        Status: z.enum(['Active', 'Inactive', 'RuntimeFailure', 'ConnectionFailure']),
        StatusMessage: z
          .string()
          .regex(/^[\x20-\x7E]+$/)
          .max(262144)
          .exactOptional(),
        Action: z.literal('UpdatePartnerStatus'),
        Version: z.literal('2012-12-01'),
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
  .post(
    '/#Action=UpdatePartnerStatus',
    sValidator(
      'query',
      z.object({ Action: z.literal('UpdatePartnerStatus'), Version: z.literal('2012-12-01') }),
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
