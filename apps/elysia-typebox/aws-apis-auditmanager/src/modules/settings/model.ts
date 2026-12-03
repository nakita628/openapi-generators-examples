import { t, type UnwrapSchema } from 'elysia'
import {
  AssessmentReportDestinationTypeSchema,
  DeleteResourcesSchema,
  RoleSchema,
  S3UrlSchema,
} from '../../components/schemas'

export const SettingsModel = {
  GetSettingsParams: t.Object({
    attribute: t.UnionEnum(
      [
        'ALL',
        'IS_AWS_ORG_ENABLED',
        'SNS_TOPIC',
        'DEFAULT_ASSESSMENT_REPORTS_DESTINATION',
        'DEFAULT_PROCESS_OWNERS',
        'EVIDENCE_FINDER_ENABLEMENT',
        'DEREGISTRATION_POLICY',
      ],
      { default: undefined },
    ),
  }),
  GetSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSettingsBody: t.Object({
    snsTopic: t.Optional(
      t.String({
        pattern: '^arn:.*:sns:.*|NONE',
        minLength: 4,
        maxLength: 2048,
        description:
          ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
      }),
    ),
    defaultAssessmentReportsDestination: t.Optional(
      t.Object(
        {
          destinationType: t.Optional(
            t.Intersect([AssessmentReportDestinationTypeSchema, t.Unknown()]),
          ),
          destination: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
        },
        {
          description:
            ' The location where Audit Manager saves assessment reports for the given assessment. ',
        },
      ),
    ),
    defaultProcessOwners: t.Optional(
      t.Array(RoleSchema, { description: ' A list of the default audit owners. ' }),
    ),
    kmsKey: t.Optional(
      t.String({
        pattern: '^arn:.*:kms:.*|DEFAULT',
        minLength: 7,
        maxLength: 2048,
        description: ' The KMS key details. ',
      }),
    ),
    evidenceFinderEnabled: t.Optional(
      t.Boolean({
        description:
          '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
      }),
    ),
    deregistrationPolicy: t.Optional(
      t.Object(
        { deleteResources: t.Optional(t.Intersect([DeleteResourcesSchema, t.Unknown()])) },
        {
          description:
            '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
        },
      ),
    ),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
