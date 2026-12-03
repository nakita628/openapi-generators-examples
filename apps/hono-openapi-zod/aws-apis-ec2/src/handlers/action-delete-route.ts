import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionDeleteRouteHandler = new Hono()
  .get(
    '/#Action=DeleteRoute',
    describeRoute({
      operationId: 'GET_DeleteRoute',
      description: 'Deletes the specified route from the specified route table.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        DestinationIpv6CidrBlock: z.string().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        RouteTableId: z.string(),
        Action: z.literal('DeleteRoute'),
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
    '/#Action=DeleteRoute',
    describeRoute({
      operationId: 'POST_DeleteRoute',
      description: 'Deletes the specified route from the specified route table.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteRoute'), Version: z.literal('2016-11-15') }),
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
