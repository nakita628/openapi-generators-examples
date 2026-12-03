import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const violationsHandler = new Hono().post(
  '/violations/verification-state/:violationId',
  sValidator(
    'param',
    v.object({
      violationId: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9\-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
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
    v.object({
      verificationState: v.pipe(
        v.picklist(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN']),
        v.description('The verification state of the violation.'),
      ),
      verificationStateDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[^\p{Cntrl}]*/u), v.maxCodePoints(1000)),
          v.description(
            'The description of the verification state of the violation (detect alarm).',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
