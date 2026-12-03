import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetAssociatedIpv6PoolCidrsResultSchema } from '../components'

export const actionGetAssociatedIpv6PoolCidrsHandler = new Hono()
  .get(
    '/#Action=GetAssociatedIpv6PoolCidrs',
    describeRoute({
      operationId: 'GET_GetAssociatedIpv6PoolCidrs',
      description:
        'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetAssociatedIpv6PoolCidrsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        PoolId: z.string(),
        NextToken: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('GetAssociatedIpv6PoolCidrs'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    '/#Action=GetAssociatedIpv6PoolCidrs',
    describeRoute({
      operationId: 'POST_GetAssociatedIpv6PoolCidrs',
      description:
        'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetAssociatedIpv6PoolCidrsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetAssociatedIpv6PoolCidrs'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
