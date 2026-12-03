import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema, SubnetArnSchema, BooleanSchema } from '../components'

export const vpcAttachmentsHandler = new Hono()
  .post(
    '/vpc-attachments',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        CoreNetworkId: Type.String({
          pattern: '^core-network-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of a core network for the VPC attachment.',
        }),
        VpcArn: Type.String({
          pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\\/vpc-[0-9a-f]{8,17}$',
          minLength: 0,
          maxLength: 500,
          description: 'The ARN of the VPC.',
        }),
        SubnetArns: Type.Array(SubnetArnSchema, {
          description: 'The subnet ARN of the VPC attachment.',
        }),
        Options: Type.Optional(
          Type.Object(
            {
              Ipv6Support: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Indicates whether IPv6 is supported.' }),
                ]),
              ),
              ApplianceModeSupport: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                  }),
                ]),
              ),
            },
            { description: 'Describes the VPC options.' },
          ),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, { description: 'The key-value tags associated with the request.' }),
        ),
        ClientToken: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description: 'The client token associated with the request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc-attachments/:attachmentId',
    tbValidator(
      'param',
      Type.Object({
        attachmentId: Type.String({
          pattern: '^attachment-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vpc-attachments/:attachmentId',
    tbValidator(
      'param',
      Type.Object({
        attachmentId: Type.String({
          pattern: '^attachment-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AddSubnetArns: Type.Optional(
          Type.Array(SubnetArnSchema, { description: 'Adds a subnet ARN to the VPC attachment.' }),
        ),
        RemoveSubnetArns: Type.Optional(
          Type.Array(SubnetArnSchema, { description: 'Removes a subnet ARN from the attachment.' }),
        ),
        Options: Type.Optional(
          Type.Object(
            {
              Ipv6Support: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Indicates whether IPv6 is supported.' }),
                ]),
              ),
              ApplianceModeSupport: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                  }),
                ]),
              ),
            },
            { description: 'Describes the VPC options.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
