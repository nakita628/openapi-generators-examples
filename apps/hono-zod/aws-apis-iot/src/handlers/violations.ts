import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const violationsHandler = new Hono().post(
  '/violations/verification-state/:violationId',
  sValidator(
    'param',
    z.object({
      violationId: z
        .string()
        .regex(/[a-zA-Z0-9\-]+/)
        .min(1)
        .max(128),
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
      verificationState: z
        .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
        .meta({ description: 'The verification state of the violation.' }),
      verificationStateDescription: z
        .string()
        .regex(/[^\p{Cntrl}]*/u)
        .max(1000)
        .meta({
          description: 'The description of the verification state of the violation (detect alarm).',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
