import { t, type UnwrapSchema } from 'elysia'
import { RequestIpamResourceTagSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreateipampoolModel = {
  GET_CreateIpamPoolQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamScopeId: t.String(),
    Locale: t.Optional(t.String()),
    SourceIpamPoolId: t.Optional(t.String()),
    Description: t.Optional(t.String()),
    AddressFamily: t.UnionEnum(['ipv4', 'ipv6'], { default: undefined }),
    AutoImport: t.Optional(t.Boolean()),
    PubliclyAdvertisable: t.Optional(t.Boolean()),
    AllocationMinNetmaskLength: t.Optional(t.Integer({ minimum: 0, maximum: 128 })),
    AllocationMaxNetmaskLength: t.Optional(t.Integer({ minimum: 0, maximum: 128 })),
    AllocationDefaultNetmaskLength: t.Optional(t.Integer({ minimum: 0, maximum: 128 })),
    AllocationResourceTag: t.Optional(
      t.Array(t.Intersect([RequestIpamResourceTagSchema, t.Unknown()])),
    ),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.Optional(t.String()),
    AwsService: t.Optional(t.Literal('ec2')),
    PublicIpSource: t.Optional(t.UnionEnum(['amazon', 'byoip'], { default: undefined })),
    Action: t.Literal('CreateIpamPool'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateIpamPoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateIpamPoolQuery: t.Object({
    Action: t.Literal('CreateIpamPool'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateIpamPoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateipampoolModel = {
  [k in keyof typeof ActionCreateipampoolModel]: UnwrapSchema<(typeof ActionCreateipampoolModel)[k]>
}
