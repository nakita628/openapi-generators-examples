import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  AdvancedBackupSettingSchema,
  AdvancedBackupSettingsSchema,
  AlreadyExistsExceptionSchema,
  BackupOptionValueSchema,
  BackupOptionsSchema,
  BackupPlanSchema,
  BackupPlanNameSchema,
  BackupPlanTemplatesListSchema,
  BackupPlanTemplatesListMemberSchema,
  BackupPlanVersionsListSchema,
  BackupPlansListSchema,
  BackupPlansListMemberSchema,
  BackupRuleSchema,
  BackupRuleInputSchema,
  BackupRuleNameSchema,
  BackupRulesSchema,
  BackupRulesInputSchema,
  BackupSelectionSchema,
  BackupSelectionNameSchema,
  BackupSelectionsListSchema,
  BackupSelectionsListMemberSchema,
  BackupVaultNameSchema,
  Boolean2Schema,
  ConditionSchema,
  ConditionKeySchema,
  ConditionParameterSchema,
  ConditionParametersSchema,
  ConditionTypeSchema,
  ConditionValueSchema,
  ConditionsSchema,
  CopyActionSchema,
  CopyActionsSchema,
  CreateBackupPlanOutputSchema,
  CreateBackupSelectionOutputSchema,
  CronExpressionSchema,
  DeleteBackupPlanOutputSchema,
  ExportBackupPlanTemplateOutputSchema,
  GetBackupPlanFromJSONOutputSchema,
  GetBackupPlanFromTemplateOutputSchema,
  GetBackupPlanOutputSchema,
  GetBackupSelectionOutputSchema,
  IAMRoleArnSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  LifecycleSchema,
  LimitExceededExceptionSchema,
  ListBackupPlanTemplatesOutputSchema,
  ListBackupPlanVersionsOutputSchema,
  ListBackupPlansOutputSchema,
  ListBackupSelectionsOutputSchema,
  ListOfTagsSchema,
  LongSchema,
  MissingParameterValueExceptionSchema,
  ResourceArnsSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
  TagsSchema,
  UpdateBackupPlanOutputSchema,
  WindowMinutesSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { BackupModel } from './model'

export const backup = new Elysia()
  .model({
    ARN: ARNSchema,
    AdvancedBackupSetting: AdvancedBackupSettingSchema,
    AdvancedBackupSettings: AdvancedBackupSettingsSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    BackupOptionValue: BackupOptionValueSchema,
    BackupOptions: BackupOptionsSchema,
    BackupPlan: BackupPlanSchema,
    BackupPlanName: BackupPlanNameSchema,
    BackupPlanTemplatesList: BackupPlanTemplatesListSchema,
    BackupPlanTemplatesListMember: BackupPlanTemplatesListMemberSchema,
    BackupPlanVersionsList: BackupPlanVersionsListSchema,
    BackupPlansList: BackupPlansListSchema,
    BackupPlansListMember: BackupPlansListMemberSchema,
    BackupRule: BackupRuleSchema,
    BackupRuleInput: BackupRuleInputSchema,
    BackupRuleName: BackupRuleNameSchema,
    BackupRules: BackupRulesSchema,
    BackupRulesInput: BackupRulesInputSchema,
    BackupSelection: BackupSelectionSchema,
    BackupSelectionName: BackupSelectionNameSchema,
    BackupSelectionsList: BackupSelectionsListSchema,
    BackupSelectionsListMember: BackupSelectionsListMemberSchema,
    BackupVaultName: BackupVaultNameSchema,
    Boolean2: Boolean2Schema,
    Condition: ConditionSchema,
    ConditionKey: ConditionKeySchema,
    ConditionParameter: ConditionParameterSchema,
    ConditionParameters: ConditionParametersSchema,
    ConditionType: ConditionTypeSchema,
    ConditionValue: ConditionValueSchema,
    Conditions: ConditionsSchema,
    CopyAction: CopyActionSchema,
    CopyActions: CopyActionsSchema,
    CreateBackupPlanOutput: CreateBackupPlanOutputSchema,
    CreateBackupSelectionOutput: CreateBackupSelectionOutputSchema,
    CronExpression: CronExpressionSchema,
    DeleteBackupPlanOutput: DeleteBackupPlanOutputSchema,
    ExportBackupPlanTemplateOutput: ExportBackupPlanTemplateOutputSchema,
    GetBackupPlanFromJSONOutput: GetBackupPlanFromJSONOutputSchema,
    GetBackupPlanFromTemplateOutput: GetBackupPlanFromTemplateOutputSchema,
    GetBackupPlanOutput: GetBackupPlanOutputSchema,
    GetBackupSelectionOutput: GetBackupSelectionOutputSchema,
    IAMRoleArn: IAMRoleArnSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Lifecycle: LifecycleSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListBackupPlanTemplatesOutput: ListBackupPlanTemplatesOutputSchema,
    ListBackupPlanVersionsOutput: ListBackupPlanVersionsOutputSchema,
    ListBackupPlansOutput: ListBackupPlansOutputSchema,
    ListBackupSelectionsOutput: ListBackupSelectionsOutputSchema,
    ListOfTags: ListOfTagsSchema,
    Long: LongSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    ResourceArns: ResourceArnsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    UpdateBackupPlanOutput: UpdateBackupPlanOutputSchema,
    WindowMinutes: WindowMinutesSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .get('/backup/plans', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BackupModel.ListBackupPlansQuery,
    headers: BackupModel.ListBackupPlansHeaders,
    response: {
      200: 'ListBackupPlansOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of all active backup plans for an authenticated account. The list contains information such as Amazon Resource Names (ARNs), plan IDs, creation and deletion dates, version IDs, plan names, and creator request IDs.',
      operationId: 'ListBackupPlans',
    },
  })
  .put('/backup/plans', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BackupModel.CreateBackupPlanHeaders,
    body: BackupModel.CreateBackupPlanBody,
    response: {
      200: 'CreateBackupPlanOutput',
      480: 'LimitExceededException',
      481: 'AlreadyExistsException',
      482: 'InvalidParameterValueException',
      483: 'MissingParameterValueException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a backup plan using a backup plan name and backup rules. A backup plan is a document that contains information that Backup uses to schedule tasks that create recovery points for resources.</p> <p>If you call <code>CreateBackupPlan</code> with a plan that already exists, you receive an <code>AlreadyExistsException</code> exception.</p>',
      operationId: 'CreateBackupPlan',
    },
  })
  .get('/backup/plans/:backupPlanId/selections', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BackupModel.ListBackupSelectionsParams,
    query: BackupModel.ListBackupSelectionsQuery,
    headers: BackupModel.ListBackupSelectionsHeaders,
    response: {
      200: 'ListBackupSelectionsOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns an array containing metadata of the resources associated with the target backup plan.',
      operationId: 'ListBackupSelections',
    },
  })
  .put('/backup/plans/:backupPlanId/selections', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BackupModel.CreateBackupSelectionParams,
    headers: BackupModel.CreateBackupSelectionHeaders,
    body: BackupModel.CreateBackupSelectionBody,
    response: {
      200: 'CreateBackupSelectionOutput',
      480: 'LimitExceededException',
      481: 'AlreadyExistsException',
      482: 'InvalidParameterValueException',
      483: 'MissingParameterValueException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Creates a JSON document that specifies a set of resources to assign to a backup plan. For examples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/assigning-resources.html#assigning-resources-json">Assigning resources programmatically</a>. ',
      operationId: 'CreateBackupSelection',
    },
  })
  .post('/backup/plans/:backupPlanId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BackupModel.UpdateBackupPlanParams,
    headers: BackupModel.UpdateBackupPlanHeaders,
    body: BackupModel.UpdateBackupPlanBody,
    response: {
      200: 'UpdateBackupPlanOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Updates an existing backup plan identified by its <code>backupPlanId</code> with the input document in JSON format. The new version is uniquely identified by a <code>VersionId</code>.',
      operationId: 'UpdateBackupPlan',
    },
  })
  .delete('/backup/plans/:backupPlanId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupModel.DeleteBackupPlanParams,
    headers: BackupModel.DeleteBackupPlanHeaders,
    response: {
      200: 'DeleteBackupPlanOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
      484: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a backup plan. A backup plan can only be deleted after all associated selections of resources have been deleted. Deleting a backup plan deletes the current version of a backup plan. Previous versions, if any, will still exist.',
      operationId: 'DeleteBackupPlan',
    },
  })
  .get('/backup/plans/:backupPlanId/selections/:selectionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupModel.GetBackupSelectionParams,
    headers: BackupModel.GetBackupSelectionHeaders,
    response: {
      200: 'GetBackupSelectionOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns selection metadata and a document in JSON format that specifies a list of resources that are associated with a backup plan.',
      operationId: 'GetBackupSelection',
    },
  })
  .delete('/backup/plans/:backupPlanId/selections/:selectionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupModel.DeleteBackupSelectionParams,
    headers: BackupModel.DeleteBackupSelectionHeaders,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the resource selection associated with a backup plan that is specified by the <code>SelectionId</code>.',
      operationId: 'DeleteBackupSelection',
    },
  })
  .get('/backup/plans/:backupPlanId/toTemplate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupModel.ExportBackupPlanTemplateParams,
    headers: BackupModel.ExportBackupPlanTemplateHeaders,
    response: {
      200: 'ExportBackupPlanTemplateOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns the backup plan that is specified by the plan ID as a backup template.',
      operationId: 'ExportBackupPlanTemplate',
    },
  })
  .get('/backup/plans/:backupPlanId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BackupModel.GetBackupPlanParams,
    query: BackupModel.GetBackupPlanQuery,
    headers: BackupModel.GetBackupPlanHeaders,
    response: {
      200: 'GetBackupPlanOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns <code>BackupPlan</code> details for the specified <code>BackupPlanId</code>. The details are the body of a backup plan in JSON format, in addition to plan metadata.',
      operationId: 'GetBackupPlan',
    },
  })
  .post('/backup/template/json/toPlan', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BackupModel.GetBackupPlanFromJSONHeaders,
    body: BackupModel.GetBackupPlanFromJSONBody,
    response: {
      200: 'GetBackupPlanFromJSONOutput',
      480: 'LimitExceededException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
      484: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Returns a valid JSON document specifying a backup plan or an error.',
      operationId: 'GetBackupPlanFromJSON',
    },
  })
  .get('/backup/template/plans/:templateId/toPlan', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupModel.GetBackupPlanFromTemplateParams,
    headers: BackupModel.GetBackupPlanFromTemplateHeaders,
    response: {
      200: 'GetBackupPlanFromTemplateOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns the template specified by its <code>templateId</code> as a backup plan.',
      operationId: 'GetBackupPlanFromTemplate',
    },
  })
  .get('/backup/template/plans', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BackupModel.ListBackupPlanTemplatesQuery,
    headers: BackupModel.ListBackupPlanTemplatesHeaders,
    response: {
      200: 'ListBackupPlanTemplatesOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns metadata of your saved backup plan templates, including the template ID, name, and the creation and deletion dates.',
      operationId: 'ListBackupPlanTemplates',
    },
  })
  .get('/backup/plans/:backupPlanId/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BackupModel.ListBackupPlanVersionsParams,
    query: BackupModel.ListBackupPlanVersionsQuery,
    headers: BackupModel.ListBackupPlanVersionsHeaders,
    response: {
      200: 'ListBackupPlanVersionsOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns version metadata of your backup plans, including Amazon Resource Names (ARNs), backup plan IDs, creation and deletion dates, plan names, and version IDs.',
      operationId: 'ListBackupPlanVersions',
    },
  })
