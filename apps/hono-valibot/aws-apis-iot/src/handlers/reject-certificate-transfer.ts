import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rejectCertificateTransferHandler = new Hono().patch(
  '/reject-certificate-transfer/:certificateId',
  sValidator(
    'param',
    v.object({ certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)) }),
  ),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        rejectReason: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128)),
          v.description('The reason the certificate transfer was rejected.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
