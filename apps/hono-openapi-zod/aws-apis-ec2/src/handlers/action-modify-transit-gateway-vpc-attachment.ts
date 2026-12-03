import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TransitGatewayAttachmentId: z.string(),
        AddSubnetIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SubnetIdSchema, z.any())),
          )
          .exactOptional(),
        RemoveSubnetIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SubnetIdSchema, z.any())),
          )
          .exactOptional(),
        Options: z
          .object({
            DnsSupport: z
              .intersection(
                DnsSupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable DNS support. The default is <code>enable</code>.',
                  }),
              )
              .exactOptional(),
            Ipv6Support: z
              .intersection(
                Ipv6SupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable IPv6 support. The default is <code>enable</code>.',
                  }),
              )
              .exactOptional(),
            ApplianceModeSupport: z
              .intersection(
                ApplianceModeSupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the options for a VPC attachment.' })
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyTransitGatewayVpcAttachment'),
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
      z.object({
        Action: z.literal('ModifyTransitGatewayVpcAttachment'),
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
