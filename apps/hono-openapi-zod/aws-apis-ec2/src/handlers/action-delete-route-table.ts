import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionDeleteRouteTableHandler = new Hono()
  .get(
    '/#Action=DeleteRouteTable',
    describeRoute({
      operationId: 'GET_DeleteRouteTable',
      description:
        "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        RouteTableId: z.string(),
        Action: z.literal('DeleteRouteTable'),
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
    '/#Action=DeleteRouteTable',
    describeRoute({
      operationId: 'POST_DeleteRouteTable',
      description:
        "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteRouteTable'), Version: z.literal('2016-11-15') }),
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
