import { t, type UnwrapSchema } from 'elysia'
import { PatchOperationSchema, StringSchema } from '../../components/schemas'

export const VpclinksModel = {
  GetVpcLinksQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetVpcLinksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVpcLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVpcLinkBody: t.Object({
    name: t.String({ description: 'The name used to label and identify the VPC link.' }),
    description: t.Optional(t.String({ description: 'The description of the VPC link.' })),
    targetArns: t.Array(StringSchema, {
      description:
        'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
    ),
  }),
  GetVpcLinkParams: t.Object({ vpclink_id: t.String() }),
  GetVpcLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteVpcLinkParams: t.Object({ vpclink_id: t.String() }),
  DeleteVpcLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVpcLinkParams: t.Object({ vpclink_id: t.String() }),
  UpdateVpcLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVpcLinkBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
} as const

export type VpclinksModel = {
  [k in keyof typeof VpclinksModel]: UnwrapSchema<(typeof VpclinksModel)[k]>
}
