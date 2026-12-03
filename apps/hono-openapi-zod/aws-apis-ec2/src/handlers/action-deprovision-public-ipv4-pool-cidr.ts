import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeprovisionPublicIpv4PoolCidrResultSchema } from '../components'

export const actionDeprovisionPublicIpv4PoolCidrHandler = new Hono()
  .get(
    '/#Action=DeprovisionPublicIpv4PoolCidr',
    describeRoute({
      operationId: 'GET_DeprovisionPublicIpv4PoolCidr',
      description: 'Deprovision a CIDR from a public IPv4 pool.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeprovisionPublicIpv4PoolCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        PoolId: z.string(),
        Cidr: z.string(),
        Action: z.literal('DeprovisionPublicIpv4PoolCidr'),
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
    '/#Action=DeprovisionPublicIpv4PoolCidr',
    describeRoute({
      operationId: 'POST_DeprovisionPublicIpv4PoolCidr',
      description: 'Deprovision a CIDR from a public IPv4 pool.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeprovisionPublicIpv4PoolCidrResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeprovisionPublicIpv4PoolCidr'),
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
