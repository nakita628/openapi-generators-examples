import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionAssociateVpcCidrBlockHandler = new Hono()
  .get(
    '/#Action=AssociateVpcCidrBlock',
    sValidator(
      'query',
      z.object({
        AmazonProvidedIpv6CidrBlock: z.stringbool().exactOptional(),
        CidrBlock: z.string().exactOptional(),
        VpcId: z.string(),
        Ipv6CidrBlockNetworkBorderGroup: z.string().exactOptional(),
        Ipv6Pool: z.string().exactOptional(),
        Ipv6CidrBlock: z.string().exactOptional(),
        Ipv4IpamPoolId: z.string().exactOptional(),
        Ipv4NetmaskLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Ipv6IpamPoolId: z.string().exactOptional(),
        Ipv6NetmaskLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('AssociateVpcCidrBlock'),
        Version: z.literal('2016-11-15'),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AssociateVpcCidrBlock',
    sValidator(
      'query',
      z.object({ Action: z.literal('AssociateVpcCidrBlock'), Version: z.literal('2016-11-15') }),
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
    (c) => { throw new Error('Not implemented') },
  )
