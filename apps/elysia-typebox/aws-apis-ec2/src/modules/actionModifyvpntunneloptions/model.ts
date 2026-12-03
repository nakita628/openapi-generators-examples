import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  IKEVersionsRequestListSchema,
  IntegerSchema,
  Phase1DHGroupNumbersRequestListSchema,
  Phase1EncryptionAlgorithmsRequestListSchema,
  Phase1IntegrityAlgorithmsRequestListSchema,
  Phase2DHGroupNumbersRequestListSchema,
  Phase2EncryptionAlgorithmsRequestListSchema,
  Phase2IntegrityAlgorithmsRequestListSchema,
  StringSchema,
  VpnTunnelLogOptionsSpecificationSchema,
} from '../../components/schemas'

export const ActionModifyvpntunneloptionsModel = {
  GET_ModifyVpnTunnelOptionsQuery: t.Object({
    VpnConnectionId: t.String(),
    VpnTunnelOutsideIpAddress: t.String(),
    TunnelOptions: t.ObjectString(
      {
        TunnelInsideCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        TunnelInsideIpv6Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        PreSharedKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        Phase1LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        Phase2LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        RekeyMarginTimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        RekeyFuzzPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        ReplayWindowSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        DPDTimeoutSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        DPDTimeoutAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        Phase1EncryptionAlgorithms: t.Optional(
          t.Intersect([Phase1EncryptionAlgorithmsRequestListSchema, t.Unknown()]),
        ),
        Phase2EncryptionAlgorithms: t.Optional(
          t.Intersect([Phase2EncryptionAlgorithmsRequestListSchema, t.Unknown()]),
        ),
        Phase1IntegrityAlgorithms: t.Optional(
          t.Intersect([Phase1IntegrityAlgorithmsRequestListSchema, t.Unknown()]),
        ),
        Phase2IntegrityAlgorithms: t.Optional(
          t.Intersect([Phase2IntegrityAlgorithmsRequestListSchema, t.Unknown()]),
        ),
        Phase1DHGroupNumbers: t.Optional(
          t.Intersect([Phase1DHGroupNumbersRequestListSchema, t.Unknown()]),
        ),
        Phase2DHGroupNumbers: t.Optional(
          t.Intersect([Phase2DHGroupNumbersRequestListSchema, t.Unknown()]),
        ),
        IKEVersions: t.Optional(t.Intersect([IKEVersionsRequestListSchema, t.Unknown()])),
        StartupAction: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        LogOptions: t.Optional(t.Intersect([VpnTunnelLogOptionsSpecificationSchema, t.Unknown()])),
        EnableTunnelLifecycleControl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
      },
      { description: 'The Amazon Web Services Site-to-Site VPN tunnel options to modify.' },
    ),
    DryRun: t.Optional(t.Boolean()),
    SkipTunnelReplacement: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVpnTunnelOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpnTunnelOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpnTunnelOptionsQuery: t.Object({
    Action: t.Literal('ModifyVpnTunnelOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpnTunnelOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpntunneloptionsModel = {
  [k in keyof typeof ActionModifyvpntunneloptionsModel]: UnwrapSchema<
    (typeof ActionModifyvpntunneloptionsModel)[k]
  >
}
