import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const associateWebsiteCertificateAuthorityHandler = new Hono().post(
  '/associateWebsiteCertificateAuthority',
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
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      Certificate: z
        .string()
        .regex(
          /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
        )
        .min(1)
        .max(8192)
        .meta({ description: 'The root certificate of the CA.' }),
      DisplayName: z
        .string()
        .max(100)
        .meta({ description: 'The certificate name to display.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
