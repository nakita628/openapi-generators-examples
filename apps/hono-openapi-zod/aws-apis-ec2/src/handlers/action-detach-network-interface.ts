import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionDetachNetworkInterfaceHandler = new Hono()
  .get(
    '/#Action=DetachNetworkInterface',
    describeRoute({
      operationId: 'GET_DetachNetworkInterface',
      description: 'Detaches a network interface from an instance.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        AttachmentId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Force: z.stringbool().exactOptional(),
        Action: z.literal('DetachNetworkInterface'),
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
    '/#Action=DetachNetworkInterface',
    describeRoute({
      operationId: 'POST_DetachNetworkInterface',
      description: 'Detaches a network interface from an instance.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DetachNetworkInterface'), Version: z.literal('2016-11-15') }),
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
