import { t, type UnwrapSchema } from 'elysia'
import {
  AdvancedBackupSettingsSchema,
  BackupPlanNameSchema,
  BackupRulesInputSchema,
  BackupSelectionNameSchema,
  ConditionsSchema,
  IAMRoleArnSchema,
  ListOfTagsSchema,
  ResourceArnsSchema,
  TagValueSchema,
} from '../../components/schemas'

export const BackupModel = {
  ListBackupPlansQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    includeDeleted: t.Optional(t.Boolean()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBackupPlansHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackupPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackupPlanBody: t.Object({
    BackupPlan: t.Object(
      {
        BackupPlanName: t.Optional(t.Intersect([BackupPlanNameSchema, t.Unknown()])),
        Rules: t.Optional(t.Intersect([BackupRulesInputSchema, t.Unknown()])),
        AdvancedBackupSettings: t.Optional(
          t.Intersect([AdvancedBackupSettingsSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
      },
    ),
    BackupPlanTags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        description:
          'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair. The specified tags are assigned to all backups created with this plan.',
      }),
    ),
    CreatorRequestId: t.Optional(
      t.String({
        description:
          "<p>Identifies the request and allows failed requests to be retried without the risk of running the operation twice. If the request includes a <code>CreatorRequestId</code> that matches an existing backup plan, that plan is returned. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
      }),
    ),
  }),
  ListBackupSelectionsParams: t.Object({ backupPlanId: t.String() }),
  ListBackupSelectionsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBackupSelectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackupSelectionParams: t.Object({ backupPlanId: t.String() }),
  CreateBackupSelectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackupSelectionBody: t.Object({
    BackupSelection: t.Object(
      {
        SelectionName: t.Optional(t.Intersect([BackupSelectionNameSchema, t.Unknown()])),
        IamRoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
        Resources: t.Optional(t.Intersect([ResourceArnsSchema, t.Unknown()])),
        ListOfTags: t.Optional(t.Intersect([ListOfTagsSchema, t.Unknown()])),
        NotResources: t.Optional(t.Intersect([ResourceArnsSchema, t.Unknown()])),
        Conditions: t.Optional(t.Intersect([ConditionsSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
      },
    ),
    CreatorRequestId: t.Optional(
      t.String({
        description:
          "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
      }),
    ),
  }),
  UpdateBackupPlanParams: t.Object({ backupPlanId: t.String() }),
  UpdateBackupPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBackupPlanBody: t.Object({
    BackupPlan: t.Object(
      {
        BackupPlanName: t.Optional(t.Intersect([BackupPlanNameSchema, t.Unknown()])),
        Rules: t.Optional(t.Intersect([BackupRulesInputSchema, t.Unknown()])),
        AdvancedBackupSettings: t.Optional(
          t.Intersect([AdvancedBackupSettingsSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
      },
    ),
  }),
  DeleteBackupPlanParams: t.Object({ backupPlanId: t.String() }),
  DeleteBackupPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackupSelectionParams: t.Object({ backupPlanId: t.String(), selectionId: t.String() }),
  GetBackupSelectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBackupSelectionParams: t.Object({ backupPlanId: t.String(), selectionId: t.String() }),
  DeleteBackupSelectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ExportBackupPlanTemplateParams: t.Object({ backupPlanId: t.String() }),
  ExportBackupPlanTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackupPlanParams: t.Object({ backupPlanId: t.String() }),
  GetBackupPlanQuery: t.Object({ versionId: t.Optional(t.String()) }),
  GetBackupPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackupPlanFromJSONHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackupPlanFromJSONBody: t.Object({
    BackupPlanTemplateJson: t.String({
      description: 'A customer-supplied backup plan document in JSON format.',
    }),
  }),
  GetBackupPlanFromTemplateParams: t.Object({ templateId: t.String() }),
  GetBackupPlanFromTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBackupPlanTemplatesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBackupPlanTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBackupPlanVersionsParams: t.Object({ backupPlanId: t.String() }),
  ListBackupPlanVersionsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBackupPlanVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type BackupModel = { [k in keyof typeof BackupModel]: UnwrapSchema<(typeof BackupModel)[k]> }
