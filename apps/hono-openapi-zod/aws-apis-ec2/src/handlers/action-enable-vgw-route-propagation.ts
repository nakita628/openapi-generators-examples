import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionEnableVgwRoutePropagationHandler = new Hono()
  .get(
    '/#Action=EnableVgwRoutePropagation',
    describeRoute({
      operationId: 'GET_EnableVgwRoutePropagation',
      description:
        'Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        GatewayId: z.string(),
        RouteTableId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('EnableVgwRoutePropagation'),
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
    '/#Action=EnableVgwRoutePropagation',
    describeRoute({
      operationId: 'POST_EnableVgwRoutePropagation',
      description:
        'Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('EnableVgwRoutePropagation'),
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
