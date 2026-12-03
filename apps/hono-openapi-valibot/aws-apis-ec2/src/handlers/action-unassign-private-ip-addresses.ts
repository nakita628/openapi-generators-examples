import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        NetworkInterfaceId: v.string(),
        PrivateIpAddress: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Ipv4Prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Action: v.literal('UnassignPrivateIpAddresses'),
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
    '/#Action=UnassignPrivateIpAddresses',
    describeRoute({
      operationId: 'POST_UnassignPrivateIpAddresses',
      description:
        'Unassigns one or more secondary private IP addresses, or IPv4 Prefix Delegation prefixes from a network interface.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('UnassignPrivateIpAddresses'),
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
