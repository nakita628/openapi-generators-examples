import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        TransitGatewayAttachmentId: v.string(),
        AddSubnetIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([SubnetIdSchema, v.any()])),
          ),
        ),
        RemoveSubnetIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([SubnetIdSchema, v.any()])),
          ),
        ),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DnsSupport: v.intersect([
                  DnsSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable DNS support. The default is <code>enable</code>.',
                    ),
                  ),
                ]),
                Ipv6Support: v.intersect([
                  Ipv6SupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable IPv6 support. The default is <code>enable</code>.',
                    ),
                  ),
                ]),
                ApplianceModeSupport: v.intersect([
                  ApplianceModeSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the options for a VPC attachment.'),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        Action: v.literal('ModifyTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
