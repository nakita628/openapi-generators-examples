import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SubnetIdSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  ApplianceModeSupportValueSchema,
  ModifyTransitGatewayVpcAttachmentResultSchema,
} from '../components'

export const actionModifyTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=ModifyTransitGatewayVpcAttachment',
    describeRoute({
      operationId: 'GET_ModifyTransitGatewayVpcAttachment',
      description: 'Modifies the specified VPC attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyTransitGatewayVpcAttachmentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        TransitGatewayAttachmentId: 'string',
        'AddSubnetIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SubnetIdSchema).and('unknown')).array(),
        ),
        'RemoveSubnetIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SubnetIdSchema).and('unknown')).array(),
        ),
        'Options?': type({
          'DnsSupport?': type(DnsSupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable DNS support. The default is <code>enable</code>.',
            ),
          ),
          'Ipv6Support?': type(Ipv6SupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable IPv6 support. The default is <code>enable</code>.',
            ),
          ),
          'ApplianceModeSupport?': type(ApplianceModeSupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
            ),
          ),
        }).describe('Describes the options for a VPC attachment.'),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyTransitGatewayVpcAttachment'",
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
    '/#Action=ModifyTransitGatewayVpcAttachment',
    describeRoute({
      operationId: 'POST_ModifyTransitGatewayVpcAttachment',
      description: 'Modifies the specified VPC attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyTransitGatewayVpcAttachmentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'ModifyTransitGatewayVpcAttachment'", Version: "'2016-11-15'" }),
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
