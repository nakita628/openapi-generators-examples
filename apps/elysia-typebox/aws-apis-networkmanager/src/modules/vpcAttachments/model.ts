import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, SubnetArnSchema, TagSchema } from '../../components/schemas'

export const VpcAttachmentsModel = {
  CreateVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVpcAttachmentBody: t.Object({
    CoreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of a core network for the VPC attachment.',
    }),
    VpcArn: t.String({
      pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\\/vpc-[0-9a-f]{8,17}$',
      minLength: 0,
      maxLength: 500,
      description: 'The ARN of the VPC.',
    }),
    SubnetArns: t.Array(SubnetArnSchema, { description: 'The subnet ARN of the VPC attachment.' }),
    Options: t.Optional(
      t.Object(
        {
          Ipv6Support: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          ApplianceModeSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'Describes the VPC options.' },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, { description: 'The key-value tags associated with the request.' }),
    ),
    ClientToken: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The client token associated with the request.',
      }),
    ),
  }),
  GetVpcAttachmentParams: t.Object({
    attachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  GetVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVpcAttachmentParams: t.Object({
    attachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  UpdateVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVpcAttachmentBody: t.Object({
    AddSubnetArns: t.Optional(
      t.Array(SubnetArnSchema, { description: 'Adds a subnet ARN to the VPC attachment.' }),
    ),
    RemoveSubnetArns: t.Optional(
      t.Array(SubnetArnSchema, { description: 'Removes a subnet ARN from the attachment.' }),
    ),
    Options: t.Optional(
      t.Object(
        {
          Ipv6Support: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          ApplianceModeSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'Describes the VPC options.' },
      ),
    ),
  }),
} as const

export type VpcAttachmentsModel = {
  [k in keyof typeof VpcAttachmentsModel]: UnwrapSchema<(typeof VpcAttachmentsModel)[k]>
}
