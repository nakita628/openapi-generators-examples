import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DisassociateIpamResourceDiscoveryResultSchema } from '../components'

export const actionDisassociateIpamResourceDiscoveryHandler = new Hono()
  .get(
    '/#Action=DisassociateIpamResourceDiscovery',
    describeRoute({
      operationId: 'GET_DisassociateIpamResourceDiscovery',
      description:
        'Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateIpamResourceDiscoveryResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        IpamResourceDiscoveryAssociationId: z.string(),
        Action: z.literal('DisassociateIpamResourceDiscovery'),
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
    '/#Action=DisassociateIpamResourceDiscovery',
    describeRoute({
      operationId: 'POST_DisassociateIpamResourceDiscovery',
      description:
        'Disassociates a resource discovery from an Amazon VPC IPAM. A resource discovery is an IPAM component that enables IPAM to manage and monitor resources that belong to the owning account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateIpamResourceDiscoveryResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DisassociateIpamResourceDiscovery'),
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
