import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionDeleteSubnetHandler = new Hono()
  .get(
    '/#Action=DeleteSubnet',
    describeRoute({
      operationId: 'GET_DeleteSubnet',
      description:
        'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        SubnetId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteSubnet'),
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
    '/#Action=DeleteSubnet',
    describeRoute({
      operationId: 'POST_DeleteSubnet',
      description:
        'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteSubnet'), Version: z.literal('2016-11-15') }),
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
