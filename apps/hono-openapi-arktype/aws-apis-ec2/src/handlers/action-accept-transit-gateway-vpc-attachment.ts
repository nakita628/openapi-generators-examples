import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AcceptTransitGatewayVpcAttachmentResultSchema } from '../components'

export const actionAcceptTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=AcceptTransitGatewayVpcAttachment',
    describeRoute({
      operationId: 'GET_AcceptTransitGatewayVpcAttachment',
      description:
        '<p>Accepts a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>RejectTransitGatewayVpcAttachment</a> to reject a VPC attachment request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AcceptTransitGatewayVpcAttachmentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        TransitGatewayAttachmentId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'AcceptTransitGatewayVpcAttachment'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AcceptTransitGatewayVpcAttachment',
    describeRoute({
      operationId: 'POST_AcceptTransitGatewayVpcAttachment',
      description:
        '<p>Accepts a request to attach a VPC to a transit gateway.</p> <p>The VPC attachment must be in the <code>pendingAcceptance</code> state. Use <a>DescribeTransitGatewayVpcAttachments</a> to view your pending VPC attachment requests. Use <a>RejectTransitGatewayVpcAttachment</a> to reject a VPC attachment request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AcceptTransitGatewayVpcAttachmentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'AcceptTransitGatewayVpcAttachment'", Version: "'2016-11-15'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
