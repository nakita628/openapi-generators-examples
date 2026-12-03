import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteResourcePolicyHandler = new Hono().post(
  '/deleteResourcePolicy',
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
      policyId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description("The ID of the resource policy you're deleting."),
      ),
      resourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description(
          "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
