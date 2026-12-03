import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Ipv6Addresses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Ipv6Prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        NetworkInterfaceId: v.string(),
        Action: v.literal('UnassignIpv6Addresses'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
      v.object({ Action: v.literal('UnassignIpv6Addresses'), Version: v.literal('2016-11-15') }),
    ),
    validator(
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
