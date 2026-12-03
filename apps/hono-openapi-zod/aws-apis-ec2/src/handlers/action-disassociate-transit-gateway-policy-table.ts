import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DisassociateTransitGatewayPolicyTableResultSchema } from '../components'

export const actionDisassociateTransitGatewayPolicyTableHandler = new Hono()
  .get(
    '/#Action=DisassociateTransitGatewayPolicyTable',
    describeRoute({
      operationId: 'GET_DisassociateTransitGatewayPolicyTable',
      description: 'Removes the association between an an attachment and a policy table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateTransitGatewayPolicyTableResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TransitGatewayPolicyTableId: z.string(),
        TransitGatewayAttachmentId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DisassociateTransitGatewayPolicyTable'),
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
    '/#Action=DisassociateTransitGatewayPolicyTable',
    describeRoute({
      operationId: 'POST_DisassociateTransitGatewayPolicyTable',
      description: 'Removes the association between an an attachment and a policy table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateTransitGatewayPolicyTableResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DisassociateTransitGatewayPolicyTable'),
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
