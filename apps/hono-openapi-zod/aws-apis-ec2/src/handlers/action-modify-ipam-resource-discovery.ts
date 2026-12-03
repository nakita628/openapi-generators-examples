import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddIpamOperatingRegionSchema,
  RemoveIpamOperatingRegionSchema,
  ModifyIpamResourceDiscoveryResultSchema,
} from '../components'

export const actionModifyIpamResourceDiscoveryHandler = new Hono()
  .get(
    '/#Action=ModifyIpamResourceDiscovery',
    describeRoute({
      operationId: 'GET_ModifyIpamResourceDiscovery',
      description:
        'Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyIpamResourceDiscoveryResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        IpamResourceDiscoveryId: z.string(),
        Description: z.string().exactOptional(),
        AddOperatingRegion: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AddIpamOperatingRegionSchema).min(0).max(50),
          )
          .exactOptional(),
        RemoveOperatingRegion: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RemoveIpamOperatingRegionSchema).min(0).max(50),
          )
          .exactOptional(),
        Action: z.literal('ModifyIpamResourceDiscovery'),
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
    '/#Action=ModifyIpamResourceDiscovery',
    describeRoute({
      operationId: 'POST_ModifyIpamResourceDiscovery',
      description:
        'Modifies a resource discovery. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyIpamResourceDiscoveryResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyIpamResourceDiscovery'),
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
