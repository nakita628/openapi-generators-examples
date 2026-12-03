import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DisassociateTrunkInterfaceResultSchema } from '../components'

export const actionDisassociateTrunkInterfaceHandler = new Hono()
  .get(
    '/#Action=DisassociateTrunkInterface',
    describeRoute({
      operationId: 'GET_DisassociateTrunkInterface',
      description:
        '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Removes an association between a branch network interface with a trunk network interface.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisassociateTrunkInterfaceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AssociationId: z.string(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DisassociateTrunkInterface'),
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
    '/#Action=DisassociateTrunkInterface',
    describeRoute({
      operationId: 'POST_DisassociateTrunkInterface',
      description:
        '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Removes an association between a branch network interface with a trunk network interface.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DisassociateTrunkInterfaceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DisassociateTrunkInterface'),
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
