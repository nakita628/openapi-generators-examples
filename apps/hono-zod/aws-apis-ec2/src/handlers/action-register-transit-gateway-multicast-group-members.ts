import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NetworkInterfaceIdSchema } from '../components'

export const actionRegisterTransitGatewayMulticastGroupMembersHandler = new Hono()
  .get(
    '/#Action=RegisterTransitGatewayMulticastGroupMembers',
    sValidator(
      'query',
      z.object({
        TransitGatewayMulticastDomainId: z.string(),
        GroupIpAddress: z.string().exactOptional(),
        NetworkInterfaceIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(NetworkInterfaceIdSchema, z.any())),
        ),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('RegisterTransitGatewayMulticastGroupMembers'),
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
    '/#Action=RegisterTransitGatewayMulticastGroupMembers',
    sValidator(
      'query',
      z.object({
        Action: z.literal('RegisterTransitGatewayMulticastGroupMembers'),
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
