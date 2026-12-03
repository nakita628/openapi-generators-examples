import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribebluegreendeploymentsModel = {
  GET_DescribeBlueGreenDeploymentsQuery: t.Object({
    BlueGreenDeploymentIdentifier: t.Optional(
      t.String({ pattern: '[A-Za-z][0-9A-Za-z-:._]*', minLength: 1, maxLength: 255 }),
    ),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Marker: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ minimum: 20, maximum: 100 })),
    Action: t.Literal('DescribeBlueGreenDeployments'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeBlueGreenDeploymentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeBlueGreenDeploymentsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeBlueGreenDeployments'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeBlueGreenDeploymentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribebluegreendeploymentsModel = {
  [k in keyof typeof ActionDescribebluegreendeploymentsModel]: UnwrapSchema<
    (typeof ActionDescribebluegreendeploymentsModel)[k]
  >
}
