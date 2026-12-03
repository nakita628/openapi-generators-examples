import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const actionProvisionIpamPoolCidrHandler = new Hono()
  .get(
    '/#Action=ProvisionIpamPoolCidr',
    sValidator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        IpamPoolId: v.string(),
        Cidr: v.optional(v.string()),
        CidrAuthorizationContext: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Message: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The plain-text authorization message for the prefix and account.',
                    ),
                  ),
                ]),
                Signature: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The signed authorization message for the prefix and account.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
            ),
          ),
        ),
        NetmaskLength: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ClientToken: v.optional(v.string()),
        Action: v.literal('ProvisionIpamPoolCidr'),
        Version: v.literal('2016-11-15'),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ProvisionIpamPoolCidr',
    sValidator(
      'query',
      v.object({ Action: v.literal('ProvisionIpamPoolCidr'), Version: v.literal('2016-11-15') }),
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
    (c) => { throw new Error('Not implemented') },
  )
