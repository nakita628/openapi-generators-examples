import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emergencyCallingHandler = new Hono().post(
  '/emergency-calling/address',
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
      AwsAccountId: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The AWS account ID.'),
      ),
      StreetNumber: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address street number, such as <code>200</code> or <code>2121</code>.'),
      ),
      StreetInfo: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address street information, such as <code>8th Avenue</code>.'),
      ),
      City: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address city, such as <code>Portland</code>.'),
      ),
      State: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address state, such as <code>ME</code>.'),
      ),
      Country: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address country, such as <code>US</code>. '),
      ),
      PostalCode: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description('The address postal code, such as <code>04352</code>.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
