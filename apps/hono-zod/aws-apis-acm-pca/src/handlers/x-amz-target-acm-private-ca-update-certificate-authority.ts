import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateCertificateAuthorityRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaUpdateCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority',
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
      'x-amz-target': z.literal('ACMPrivateCA.UpdateCertificateAuthority'),
    }),
  ),
  sValidator('json', UpdateCertificateAuthorityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
