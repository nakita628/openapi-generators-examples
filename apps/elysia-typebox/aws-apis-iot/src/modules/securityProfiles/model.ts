import { t, type UnwrapSchema } from 'elysia'
import {
  AlertTargetSchema,
  BehaviorSchema,
  BehaviorMetricSchema,
  MetricToRetainSchema,
  TagSchema,
} from '../../components/schemas'

export const SecurityProfilesModel = {
  AttachSecurityProfileParams: t.Object({
    securityProfileName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  AttachSecurityProfileQuery: t.Object({ securityProfileTargetArn: t.String() }),
  AttachSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DetachSecurityProfileParams: t.Object({
    securityProfileName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DetachSecurityProfileQuery: t.Object({ securityProfileTargetArn: t.String() }),
  DetachSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSecurityProfileParams: t.Object({
    securityProfileName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSecurityProfileParams: t.Object({
    securityProfileName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSecurityProfileBody: t.Object({
    securityProfileDescription: t.Optional(
      t.String({
        pattern: '[\\p{Graph}\\x20]*',
        maxLength: 1000,
        description: 'A description of the security profile.',
      }),
    ),
    behaviors: t.Optional(
      t.Array(BehaviorSchema, {
        maxItems: 100,
        description:
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
      }),
    ),
    alertTargets: t.Optional(
      t.Record(t.String(), AlertTargetSchema, {
        description:
          'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
      }),
    ),
    additionalMetricsToRetain: t.Optional(
      t.Array(BehaviorMetricSchema, {
        description:
          "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
      }),
    ),
    additionalMetricsToRetainV2: t.Optional(
      t.Array(MetricToRetainSchema, {
        description:
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
      }),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description: 'Metadata that can be used to manage the security profile.',
      }),
    ),
  }),
  DeleteSecurityProfileParams: t.Object({
    securityProfileName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteSecurityProfileQuery: t.Object({
    expectedVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeleteSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSecurityProfileParams: t.Object({
    securityProfileName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateSecurityProfileQuery: t.Object({
    expectedVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  UpdateSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSecurityProfileBody: t.Object({
    securityProfileDescription: t.Optional(
      t.String({
        pattern: '[\\p{Graph}\\x20]*',
        maxLength: 1000,
        description: 'A description of the security profile.',
      }),
    ),
    behaviors: t.Optional(
      t.Array(BehaviorSchema, {
        maxItems: 100,
        description:
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
      }),
    ),
    alertTargets: t.Optional(
      t.Record(t.String(), AlertTargetSchema, {
        description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
      }),
    ),
    additionalMetricsToRetain: t.Optional(
      t.Array(BehaviorMetricSchema, {
        description:
          "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
      }),
    ),
    additionalMetricsToRetainV2: t.Optional(
      t.Array(MetricToRetainSchema, {
        description:
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
      }),
    ),
    deleteBehaviors: t.Optional(
      t.Boolean({
        description:
          'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
      }),
    ),
    deleteAlertTargets: t.Optional(
      t.Boolean({
        description:
          'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
      }),
    ),
    deleteAdditionalMetricsToRetain: t.Optional(
      t.Boolean({
        description:
          'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
      }),
    ),
  }),
  ListSecurityProfilesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    dimensionName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    ),
    metricName: t.Optional(t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 })),
  }),
  ListSecurityProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTargetsForSecurityProfileParams: t.Object({
    securityProfileName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  ListTargetsForSecurityProfileQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListTargetsForSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SecurityProfilesModel = {
  [k in keyof typeof SecurityProfilesModel]: UnwrapSchema<(typeof SecurityProfilesModel)[k]>
}
