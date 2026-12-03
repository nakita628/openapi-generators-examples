import { t, type UnwrapSchema } from 'elysia'
import { BlockDeviceMappingSchema } from '../../components/schemas'

export const ActionRegisterimageModel = {
  GET_RegisterImageQuery: t.Object({
    ImageLocation: t.Optional(t.String()),
    Architecture: t.Optional(
      t.UnionEnum(['i386', 'x86_64', 'arm64', 'x86_64_mac', 'arm64_mac'], { default: undefined }),
    ),
    BlockDeviceMapping: t.Optional(t.Array(t.Intersect([BlockDeviceMappingSchema, t.Unknown()]))),
    Description: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    EnaSupport: t.Optional(t.Boolean()),
    KernelId: t.Optional(t.String()),
    Name: t.String(),
    BillingProduct: t.Optional(t.Array(t.String())),
    RamdiskId: t.Optional(t.String()),
    RootDeviceName: t.Optional(t.String()),
    SriovNetSupport: t.Optional(t.String()),
    VirtualizationType: t.Optional(t.String()),
    BootMode: t.Optional(
      t.UnionEnum(['legacy-bios', 'uefi', 'uefi-preferred'], { default: undefined }),
    ),
    TpmSupport: t.Optional(t.Literal('v2.0')),
    UefiData: t.Optional(t.String({ minLength: 0, maxLength: 64000 })),
    ImdsSupport: t.Optional(t.Literal('v2.0')),
    Action: t.Literal('RegisterImage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RegisterImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RegisterImageQuery: t.Object({
    Action: t.Literal('RegisterImage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RegisterImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRegisterimageModel = {
  [k in keyof typeof ActionRegisterimageModel]: UnwrapSchema<(typeof ActionRegisterimageModel)[k]>
}
