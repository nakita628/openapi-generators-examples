import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const actionUnassignPrivateIpAddressesHandler = new Hono()
  .get(
    '/#Action=UnassignPrivateIpAddresses',
    describeRoute({
      operationId: 'GET_UnassignPrivateIpAddresses',
      description:
        'Unassigns one or more secondary private IP addresses, or IPv4 Prefix Delegation prefixes from a network interface.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        NetworkInterfaceId: 'string',
        'PrivateIpAddress?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Ipv4Prefix?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: "'UnassignPrivateIpAddresses'",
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
    '/#Action=UnassignPrivateIpAddresses',
    describeRoute({
      operationId: 'POST_UnassignPrivateIpAddresses',
      description:
        'Unassigns one or more secondary private IP addresses, or IPv4 Prefix Delegation prefixes from a network interface.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'UnassignPrivateIpAddresses'", Version: "'2016-11-15'" })),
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
