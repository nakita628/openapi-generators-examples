import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const transferCertificateHandler = new Hono().patch(
  '/transfer-certificate/:certificateId#targetAwsAccount',
  sValidator(
    'param',
    z.object({
      certificateId: z
        .string()
        .regex(/(0x)?[a-fA-F0-9]+/)
        .length(64),
    }),
  ),
  sValidator(
    'query',
    z.object({
      targetAwsAccount: z
        .string()
        .regex(/[0-9]+/)
        .length(12),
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
  sValidator(
    'json',
    z.object({
      transferMessage: z
        .string()
        .regex(/[\s\S]*/)
        .max(128)
        .meta({ description: 'The transfer message.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
