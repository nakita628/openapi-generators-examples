import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AssociateTransitGatewayPolicyTableResultSchema } from '../components'

export const actionAssociateTransitGatewayPolicyTableHandler = new Hono()
  .get(
    '/#Action=AssociateTransitGatewayPolicyTable',
    describeRoute({
      operationId: 'GET_AssociateTransitGatewayPolicyTable',
      description:
        'Associates the specified transit gateway attachment with a transit gateway policy table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AssociateTransitGatewayPolicyTableResultSchema) },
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
        Action: z.literal('AssociateTransitGatewayPolicyTable'),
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
    '/#Action=AssociateTransitGatewayPolicyTable',
    describeRoute({
      operationId: 'POST_AssociateTransitGatewayPolicyTable',
      description:
        'Associates the specified transit gateway attachment with a transit gateway policy table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AssociateTransitGatewayPolicyTableResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('AssociateTransitGatewayPolicyTable'),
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
