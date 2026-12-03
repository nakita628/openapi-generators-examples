import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const certificateHandler = new Hono()
  .post(
    '/certificate/register',
    sValidator('query', z.object({ setAsActive: z.stringbool().exactOptional() })),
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
        certificatePem: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' }),
        caCertificatePem: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' })
          .exactOptional(),
        status: z
          .enum([
            'ACTIVE',
            'INACTIVE',
            'REVOKED',
            'PENDING_TRANSFER',
            'REGISTER_INACTIVE',
            'PENDING_ACTIVATION',
          ])
          .meta({
            description:
              'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/certificate/register-no-ca',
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
        certificatePem: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' }),
        status: z
          .enum([
            'ACTIVE',
            'INACTIVE',
            'REVOKED',
            'PENDING_TRANSFER',
            'REGISTER_INACTIVE',
            'PENDING_ACTIVATION',
          ])
          .meta({ description: 'The status of the register certificate request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
