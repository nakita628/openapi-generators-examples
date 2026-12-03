import { t, type UnwrapSchema } from 'elysia'
import { DataQuerySchema } from '../../components/schemas'

export const ActionGetawsnetworkperformancedataModel = {
  GET_GetAwsNetworkPerformanceDataQuery: t.Object({
    DataQuery: t.Optional(t.Array(DataQuerySchema)),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetAwsNetworkPerformanceData'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetAwsNetworkPerformanceDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetAwsNetworkPerformanceDataQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetAwsNetworkPerformanceData'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetAwsNetworkPerformanceDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetawsnetworkperformancedataModel = {
  [k in keyof typeof ActionGetawsnetworkperformancedataModel]: UnwrapSchema<
    (typeof ActionGetawsnetworkperformancedataModel)[k]
  >
}
