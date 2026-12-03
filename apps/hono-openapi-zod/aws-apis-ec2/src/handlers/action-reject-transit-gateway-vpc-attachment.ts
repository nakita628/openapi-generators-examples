import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RejectTransitGatewayVpcAttachmentResultSchema } from '../components'

export const actionRejectTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=RejectTransitGatewayVpcAttachment',
    describeRoute({
      operationId: 'GET_RejectTransitGatewayVpcAttachment',
      description:
        '<p>Rejects a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>AcceptTransitGatewayVpcAttachment</a> to accept a VPC attachment request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RejectTransitGatewayVpcAttachmentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TransitGatewayAttachmentId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('RejectTransitGatewayVpcAttachment'),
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
    '/#Action=RejectTransitGatewayVpcAttachment',
    describeRoute({
      operationId: 'POST_RejectTransitGatewayVpcAttachment',
      description:
        '<p>Rejects a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>AcceptTransitGatewayVpcAttachment</a> to accept a VPC attachment request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(RejectTransitGatewayVpcAttachmentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('RejectTransitGatewayVpcAttachment'),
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
