import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionResizeClusterHandler = new Hono()
  .get(
    '/#Action=ResizeCluster',
    sValidator(
      'query',
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        ClusterType: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647).exactOptional(),
        NumberOfNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Classic: z.stringbool().exactOptional(),
        ReservedNodeId: z.string().max(2147483647).exactOptional(),
        TargetReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
        Action: z.literal('ResizeCluster'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=ResizeCluster',
    sValidator(
      'query',
      z.object({ Action: z.literal('ResizeCluster'), Version: z.literal('2012-12-01') }),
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
