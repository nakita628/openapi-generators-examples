import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'Ipv6Addresses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Ipv6Prefix?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        NetworkInterfaceId: 'string',
        Action: "'UnassignIpv6Addresses'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'UnassignIpv6Addresses'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
