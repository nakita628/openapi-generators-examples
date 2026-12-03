import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        NetworkInterfaceId: z.string(),
        PrivateIpAddress: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Ipv4Prefix: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('UnassignPrivateIpAddresses'),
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
    '/#Action=UnassignPrivateIpAddresses',
    describeRoute({
      operationId: 'POST_UnassignPrivateIpAddresses',
      description:
        'Unassigns one or more secondary private IP addresses, or IPv4 Prefix Delegation prefixes from a network interface.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('UnassignPrivateIpAddresses'),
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
