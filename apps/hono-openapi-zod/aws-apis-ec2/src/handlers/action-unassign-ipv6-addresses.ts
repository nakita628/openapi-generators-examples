import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringSchema, UnassignIpv6AddressesResultSchema } from '../components'

export const actionUnassignIpv6AddressesHandler = new Hono()
  .get(
    '/#Action=UnassignIpv6Addresses',
    describeRoute({
      operationId: 'GET_UnassignIpv6Addresses',
      description:
        'Unassigns one or more IPv6 addresses IPv4 Prefix Delegation prefixes from a network interface.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UnassignIpv6AddressesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Ipv6Addresses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Ipv6Prefix: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        NetworkInterfaceId: z.string(),
        Action: z.literal('UnassignIpv6Addresses'),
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
    '/#Action=UnassignIpv6Addresses',
    describeRoute({
      operationId: 'POST_UnassignIpv6Addresses',
      description:
        'Unassigns one or more IPv6 addresses IPv4 Prefix Delegation prefixes from a network interface.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UnassignIpv6AddressesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('UnassignIpv6Addresses'), Version: z.literal('2016-11-15') }),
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
