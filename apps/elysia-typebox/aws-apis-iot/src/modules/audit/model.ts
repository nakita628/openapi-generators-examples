import { t, type UnwrapSchema } from 'elysia'
import {
  AuditCheckConfigurationSchema,
  AuditCheckNameSchema,
  AuditCheckToReasonCodeFilterSchema,
  AuditNotificationTargetSchema,
  AuditTaskIdSchema,
  AwsAccountIdSchema,
  CertificateArnSchema,
  CertificateIdSchema,
  ClientIdSchema,
  CognitoIdentityPoolIdSchema,
  FindingIdsSchema,
  IssuerCertificateIdentifierSchema,
  MitigationActionNameListSchema,
  PolicyVersionIdentifierSchema,
  RoleAliasArnSchema,
  RoleArnSchema,
  TagSchema,
} from '../../components/schemas'

export const AuditModel = {
  CancelAuditMitigationActionsTaskParams: t.Object({
    taskId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  CancelAuditMitigationActionsTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelAuditTaskParams: t.Object({
    taskId: t.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 40 }),
  }),
  CancelAuditTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAuditSuppressionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAuditSuppressionBody: t.Object({
    checkName: t.String({
      description:
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
    }),
    resourceIdentifier: t.Object(
      {
        deviceCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
        caCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
        cognitoIdentityPoolId: t.Optional(t.Intersect([CognitoIdentityPoolIdSchema, t.Unknown()])),
        clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
        policyVersionIdentifier: t.Optional(
          t.Intersect([PolicyVersionIdentifierSchema, t.Unknown()]),
        ),
        account: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
        iamRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
        roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
        issuerCertificateIdentifier: t.Optional(
          t.Intersect([IssuerCertificateIdentifierSchema, t.Unknown()]),
        ),
        deviceCertificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
      },
      { description: 'Information that identifies the noncompliant resource.' },
    ),
    expirationDate: t.Optional(
      t.Date({
        description: ' The epoch timestamp in seconds at which this suppression expires. ',
      }),
    ),
    suppressIndefinitely: t.Optional(
      t.Boolean({
        description: ' Indicates whether a suppression should exist indefinitely or not. ',
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '[\\p{Graph}\\x20]*',
        maxLength: 1000,
        description: ' The description of the audit suppression. ',
      }),
    ),
    clientRequestToken: t.String({
      pattern: '^[a-zA-Z0-9-_]+$',
      minLength: 1,
      maxLength: 64,
      description:
        ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
    }),
  }),
  DescribeScheduledAuditParams: t.Object({
    scheduledAuditName: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeScheduledAuditHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateScheduledAuditParams: t.Object({
    scheduledAuditName: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateScheduledAuditHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateScheduledAuditBody: t.Object({
    frequency: t.UnionEnum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'], {
      description:
        'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
      default: undefined,
    }),
    dayOfMonth: t.Optional(
      t.String({
        pattern: '^([1-9]|[12][0-9]|3[01])$|^LAST$',
        description:
          'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
      }),
    ),
    dayOfWeek: t.Optional(
      t.UnionEnum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], {
        description:
          'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        default: undefined,
      }),
    ),
    targetCheckNames: t.Array(AuditCheckNameSchema, {
      description:
        'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
    }),
    tags: t.Optional(
      t.Array(TagSchema, {
        description: 'Metadata that can be used to manage the scheduled audit.',
      }),
    ),
  }),
  DeleteScheduledAuditParams: t.Object({
    scheduledAuditName: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteScheduledAuditHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateScheduledAuditParams: t.Object({
    scheduledAuditName: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateScheduledAuditHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateScheduledAuditBody: t.Object({
    frequency: t.Optional(
      t.UnionEnum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'], {
        description:
          'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
        default: undefined,
      }),
    ),
    dayOfMonth: t.Optional(
      t.String({
        pattern: '^([1-9]|[12][0-9]|3[01])$|^LAST$',
        description:
          'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
      }),
    ),
    dayOfWeek: t.Optional(
      t.UnionEnum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], {
        description:
          'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        default: undefined,
      }),
    ),
    targetCheckNames: t.Optional(
      t.Array(AuditCheckNameSchema, {
        description:
          'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
    ),
  }),
  DescribeAccountAuditConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAccountAuditConfigurationQuery: t.Object({
    deleteScheduledAudits: t.Optional(t.Boolean()),
  }),
  DeleteAccountAuditConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountAuditConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccountAuditConfigurationBody: t.Object({
    roleArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
      }),
    ),
    auditNotificationTargetConfigurations: t.Optional(
      t.Record(t.String(), AuditNotificationTargetSchema, {
        description: 'Information about the targets to which audit notifications are sent.',
      }),
    ),
    auditCheckConfigurations: t.Optional(
      t.Record(t.String(), AuditCheckConfigurationSchema, {
        description:
          "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
      }),
    ),
  }),
  DeleteAuditSuppressionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAuditSuppressionBody: t.Object({
    checkName: t.String({
      description:
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
    }),
    resourceIdentifier: t.Object(
      {
        deviceCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
        caCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
        cognitoIdentityPoolId: t.Optional(t.Intersect([CognitoIdentityPoolIdSchema, t.Unknown()])),
        clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
        policyVersionIdentifier: t.Optional(
          t.Intersect([PolicyVersionIdentifierSchema, t.Unknown()]),
        ),
        account: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
        iamRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
        roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
        issuerCertificateIdentifier: t.Optional(
          t.Intersect([IssuerCertificateIdentifierSchema, t.Unknown()]),
        ),
        deviceCertificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
      },
      { description: 'Information that identifies the noncompliant resource.' },
    ),
  }),
  DescribeAuditFindingParams: t.Object({
    findingId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeAuditFindingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAuditMitigationActionsTaskParams: t.Object({
    taskId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeAuditMitigationActionsTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartAuditMitigationActionsTaskParams: t.Object({
    taskId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  StartAuditMitigationActionsTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartAuditMitigationActionsTaskBody: t.Object({
    target: t.Object(
      {
        auditTaskId: t.Optional(t.Intersect([AuditTaskIdSchema, t.Unknown()])),
        findingIds: t.Optional(t.Intersect([FindingIdsSchema, t.Unknown()])),
        auditCheckToReasonCodeFilter: t.Optional(
          t.Intersect([AuditCheckToReasonCodeFilterSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
      },
    ),
    auditCheckToActionsMapping: t.Record(t.String(), MitigationActionNameListSchema, {
      description:
        'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
    }),
    clientRequestToken: t.String({
      pattern: '^[a-zA-Z0-9-_]+$',
      minLength: 1,
      maxLength: 64,
      description:
        'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
    }),
  }),
  DescribeAuditSuppressionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAuditSuppressionBody: t.Object({
    checkName: t.String({
      description:
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
    }),
    resourceIdentifier: t.Object(
      {
        deviceCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
        caCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
        cognitoIdentityPoolId: t.Optional(t.Intersect([CognitoIdentityPoolIdSchema, t.Unknown()])),
        clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
        policyVersionIdentifier: t.Optional(
          t.Intersect([PolicyVersionIdentifierSchema, t.Unknown()]),
        ),
        account: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
        iamRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
        roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
        issuerCertificateIdentifier: t.Optional(
          t.Intersect([IssuerCertificateIdentifierSchema, t.Unknown()]),
        ),
        deviceCertificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
      },
      { description: 'Information that identifies the noncompliant resource.' },
    ),
  }),
  DescribeAuditTaskParams: t.Object({
    taskId: t.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 40 }),
  }),
  DescribeAuditTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAuditFindingsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListAuditFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAuditFindingsBody: t.Object({
    taskId: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9\\-]+',
        minLength: 1,
        maxLength: 40,
        description:
          'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
      }),
    ),
    checkName: t.Optional(
      t.String({
        description:
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
    ),
    resourceIdentifier: t.Optional(
      t.Object(
        {
          deviceCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
          caCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
          cognitoIdentityPoolId: t.Optional(
            t.Intersect([CognitoIdentityPoolIdSchema, t.Unknown()]),
          ),
          clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
          policyVersionIdentifier: t.Optional(
            t.Intersect([PolicyVersionIdentifierSchema, t.Unknown()]),
          ),
          account: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
          iamRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
          roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
          issuerCertificateIdentifier: t.Optional(
            t.Intersect([IssuerCertificateIdentifierSchema, t.Unknown()]),
          ),
          deviceCertificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
        },
        { description: 'Information that identifies the noncompliant resource.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 250,
        description: 'The maximum number of results to return at one time. The default is 25.',
      }),
    ),
    nextToken: t.Optional(t.String({ description: 'The token for the next set of results.' })),
    startTime: t.Optional(
      t.Date({
        description:
          'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
      }),
    ),
    endTime: t.Optional(
      t.Date({
        description:
          'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
      }),
    ),
    listSuppressedFindings: t.Optional(
      t.Boolean({
        description:
          " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
      }),
    ),
  }),
  ListAuditMitigationActionsExecutionsQuery: t.Object({
    taskId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
    actionStatus: t.Optional(
      t.UnionEnum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED', 'SKIPPED', 'PENDING'], {
        default: undefined,
      }),
    ),
    findingId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListAuditMitigationActionsExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAuditMitigationActionsTasksQuery: t.Object({
    auditTaskId: t.Optional(t.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 40 })),
    findingId: t.Optional(t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 })),
    taskStatus: t.Optional(
      t.UnionEnum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'], { default: undefined }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
    startTime: t.Date(),
    endTime: t.Date(),
  }),
  ListAuditMitigationActionsTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAuditSuppressionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListAuditSuppressionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAuditSuppressionsBody: t.Object({
    checkName: t.Optional(
      t.String({
        description:
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
    ),
    resourceIdentifier: t.Optional(
      t.Object(
        {
          deviceCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
          caCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
          cognitoIdentityPoolId: t.Optional(
            t.Intersect([CognitoIdentityPoolIdSchema, t.Unknown()]),
          ),
          clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
          policyVersionIdentifier: t.Optional(
            t.Intersect([PolicyVersionIdentifierSchema, t.Unknown()]),
          ),
          account: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
          iamRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
          roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
          issuerCertificateIdentifier: t.Optional(
            t.Intersect([IssuerCertificateIdentifierSchema, t.Unknown()]),
          ),
          deviceCertificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
        },
        { description: 'Information that identifies the noncompliant resource.' },
      ),
    ),
    ascendingOrder: t.Optional(
      t.Boolean({
        description:
          " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
      }),
    ),
    nextToken: t.Optional(t.String({ description: ' The token for the next set of results. ' })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 250,
        description: ' The maximum number of results to return at one time. The default is 25. ',
      }),
    ),
  }),
  ListAuditTasksQuery: t.Object({
    startTime: t.Date(),
    endTime: t.Date(),
    taskType: t.Optional(
      t.UnionEnum(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK'], { default: undefined }),
    ),
    taskStatus: t.Optional(
      t.UnionEnum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'], { default: undefined }),
    ),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListAuditTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRelatedResourcesForAuditFindingQuery: t.Object({
    findingId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListRelatedResourcesForAuditFindingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListScheduledAuditsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListScheduledAuditsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartOnDemandAuditTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartOnDemandAuditTaskBody: t.Object({
    targetCheckNames: t.Array(AuditCheckNameSchema, {
      description:
        'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
    }),
  }),
  UpdateAuditSuppressionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAuditSuppressionBody: t.Object({
    checkName: t.String({
      description:
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
    }),
    resourceIdentifier: t.Object(
      {
        deviceCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
        caCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
        cognitoIdentityPoolId: t.Optional(t.Intersect([CognitoIdentityPoolIdSchema, t.Unknown()])),
        clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
        policyVersionIdentifier: t.Optional(
          t.Intersect([PolicyVersionIdentifierSchema, t.Unknown()]),
        ),
        account: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
        iamRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
        roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
        issuerCertificateIdentifier: t.Optional(
          t.Intersect([IssuerCertificateIdentifierSchema, t.Unknown()]),
        ),
        deviceCertificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
      },
      { description: 'Information that identifies the noncompliant resource.' },
    ),
    expirationDate: t.Optional(
      t.Date({
        description:
          ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
      }),
    ),
    suppressIndefinitely: t.Optional(
      t.Boolean({
        description: ' Indicates whether a suppression should exist indefinitely or not. ',
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '[\\p{Graph}\\x20]*',
        maxLength: 1000,
        description: ' The description of the audit suppression. ',
      }),
    ),
  }),
} as const

export type AuditModel = { [k in keyof typeof AuditModel]: UnwrapSchema<(typeof AuditModel)[k]> }
