import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionAssociateSubnetCidrBlockHandler = new Hono()
  .get(
    '/#Action=AssociateSubnetCidrBlock',
    sValidator(
      'query',
      v.object({
        Ipv6CidrBlock: v.string(),
        SubnetId: v.string(),
        Action: v.literal('AssociateSubnetCidrBlock'),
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
    '/#Action=AssociateSubnetCidrBlock',
    sValidator(
      'query',
      v.object({ Action: v.literal('AssociateSubnetCidrBlock'), Version: v.literal('2016-11-15') }),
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
