import { t, type UnwrapSchema } from 'elysia'
import { NonEmptyStringSchema, StandardsSubscriptionRequestSchema } from '../../components/schemas'

export const StandardsModel = {
  BatchDisableStandardsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDisableStandardsBody: t.Object({
    StandardsSubscriptionArns: t.Array(NonEmptyStringSchema, {
      minItems: 1,
      maxItems: 25,
      description: 'The ARNs of the standards subscriptions to disable.',
    }),
  }),
  BatchEnableStandardsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchEnableStandardsBody: t.Object({
    StandardsSubscriptionRequests: t.Array(StandardsSubscriptionRequestSchema, {
      minItems: 1,
      maxItems: 25,
      description: 'The list of standards checks to enable.',
    }),
  }),
  DescribeStandardsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  DescribeStandardsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeStandardsControlsParams: t.Object({
    StandardsSubscriptionArn: t.String({ pattern: '.*\\S.*' }),
  }),
  DescribeStandardsControlsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  DescribeStandardsControlsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEnabledStandardsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetEnabledStandardsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEnabledStandardsBody: t.Object({
    StandardsSubscriptionArns: t.Optional(
      t.Array(NonEmptyStringSchema, {
        minItems: 1,
        maxItems: 25,
        description: 'The list of the standards subscription ARNs for the standards to retrieve.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          '<p>The token that is required for pagination. On your first call to the <code>GetEnabledStandards</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to return in the response.',
      }),
    ),
  }),
  UpdateStandardsControlParams: t.Object({ StandardsControlArn: t.String({ pattern: '.*\\S.*' }) }),
  UpdateStandardsControlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateStandardsControlBody: t.Object({
    ControlStatus: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description: 'The updated status of the security standard control.',
        default: undefined,
      }),
    ),
    DisabledReason: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        description:
          'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
      }),
    ),
  }),
} as const

export type StandardsModel = {
  [k in keyof typeof StandardsModel]: UnwrapSchema<(typeof StandardsModel)[k]>
}
