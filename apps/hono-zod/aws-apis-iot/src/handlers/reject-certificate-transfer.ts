import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rejectCertificateTransferHandler = new Hono().patch(
  '/reject-certificate-transfer/:certificateId',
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
      rejectReason: z
        .string()
        .regex(/[\s\S]*/)
        .max(128)
        .meta({ description: 'The reason the certificate transfer was rejected.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
