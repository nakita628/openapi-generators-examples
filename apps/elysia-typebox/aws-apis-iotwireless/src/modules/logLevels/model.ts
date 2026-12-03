import { t, type UnwrapSchema } from 'elysia'
import {
  WirelessDeviceLogOptionSchema,
  WirelessGatewayLogOptionSchema,
} from '../../components/schemas'

export const LogLevelsModel = {
  GetLogLevelsByResourceTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLogLevelsByResourceTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLogLevelsByResourceTypesBody: t.Object({
    DefaultLogLevel: t.Optional(
      t.UnionEnum(['INFO', 'ERROR', 'DISABLED'], {
        description:
          'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
        default: undefined,
      }),
    ),
    WirelessDeviceLogOptions: t.Optional(
      t.Array(WirelessDeviceLogOptionSchema, {
        description: 'The list of wireless device log options.',
      }),
    ),
    WirelessGatewayLogOptions: t.Optional(
      t.Array(WirelessGatewayLogOptionSchema, {
        description: 'The list of wireless gateway log options.',
      }),
    ),
  }),
  ResetAllResourceLogLevelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type LogLevelsModel = {
  [k in keyof typeof LogLevelsModel]: UnwrapSchema<(typeof LogLevelsModel)[k]>
}
