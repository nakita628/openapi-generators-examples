import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, SubnetArnSchema, BooleanSchema } from '../components'

export const vpcAttachmentsHandler = new Hono()
  .post(
    '/vpc-attachments',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        CoreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of a core network for the VPC attachment.' }),
        VpcArn: z
          .string()
          .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/)
          .min(0)
          .max(500)
          .meta({ description: 'The ARN of the VPC.' }),
        SubnetArns: z
          .array(SubnetArnSchema)
          .meta({ description: 'The subnet ARN of the VPC attachment.' }),
        Options: z
          .object({
            Ipv6Support: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Indicates whether IPv6 is supported.' }),
              )
              .exactOptional(),
            ApplianceModeSupport: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the VPC options.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The key-value tags associated with the request.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc-attachments/:attachmentId',
    sValidator(
      'param',
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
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
  .patch(
    '/vpc-attachments/:attachmentId',
    sValidator(
      'param',
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        AddSubnetArns: z
          .array(SubnetArnSchema)
          .meta({ description: 'Adds a subnet ARN to the VPC attachment.' })
          .exactOptional(),
        RemoveSubnetArns: z
          .array(SubnetArnSchema)
          .meta({ description: 'Removes a subnet ARN from the attachment.' })
          .exactOptional(),
        Options: z
          .object({
            Ipv6Support: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Indicates whether IPv6 is supported.' }),
              )
              .exactOptional(),
            ApplianceModeSupport: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the VPC options.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
