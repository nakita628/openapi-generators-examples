import { t } from 'elysia'

export const AssociateAssessmentReportEvidenceFolderResponseSchema = t.Object({})

export const ValidationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const UUIDSchema = t.String({
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const EvidenceIdsSchema = t.Array(UUIDSchema, { minItems: 0, maxItems: 50 })

export const ErrorCodeSchema = t.String({ pattern: '[0-9]{3}', minLength: 3, maxLength: 3 })

export const ErrorMessageSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 300 })

export const AssessmentReportEvidenceErrorSchema = t.Object(
  {
    evidenceId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      ' An error entity for assessment report evidence errors. This is used to provide more meaningful errors than a simple string message. ',
  },
)

export const AssessmentReportEvidenceErrorsSchema = t.Array(AssessmentReportEvidenceErrorSchema)

export const BatchAssociateAssessmentReportEvidenceResponseSchema = t.Object({
  evidenceIds: t.Optional(t.Intersect([EvidenceIdsSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([AssessmentReportEvidenceErrorsSchema, t.Unknown()])),
})

export const AssessmentNameSchema = t.String({
  pattern: '^[^\\\\]*$',
  minLength: 1,
  maxLength: 300,
})

export const DelegationStatusSchema = t.UnionEnum(['IN_PROGRESS', 'UNDER_REVIEW', 'COMPLETE'], {
  default: undefined,
})

export const IamArnSchema = t.String({ pattern: '^arn:.*:iam:.*', minLength: 20, maxLength: 2048 })

export const RoleTypeSchema = t.UnionEnum(['PROCESS_OWNER', 'RESOURCE_OWNER'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const ControlSetIdSchema = t.String({
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 300,
})

export const DelegationCommentSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 350 })

export const CreatedBySchema = t.String({
  pattern: '^[a-zA-Z0-9\\s-_()\\[\\]]+$',
  minLength: 1,
  maxLength: 100,
})

export const DelegationSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    assessmentName: t.Optional(t.Intersect([AssessmentNameSchema, t.Unknown()])),
    assessmentId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DelegationStatusSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([IamArnSchema, t.Unknown()])),
    roleType: t.Optional(t.Intersect([RoleTypeSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    controlSetId: t.Optional(t.Intersect([ControlSetIdSchema, t.Unknown()])),
    comment: t.Optional(t.Intersect([DelegationCommentSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  },
  { description: ' The assignment of a control set to a delegate for review. ' },
)

export const DelegationsSchema = t.Array(DelegationSchema)

export const CreateDelegationRequestSchema = t.Object(
  {
    comment: t.Optional(t.Intersect([DelegationCommentSchema, t.Unknown()])),
    controlSetId: t.Optional(t.Intersect([ControlSetIdSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([IamArnSchema, t.Unknown()])),
    roleType: t.Optional(t.Intersect([RoleTypeSchema, t.Unknown()])),
  },
  {
    description:
      " A collection of attributes that's used to create a delegation for an assessment in Audit Manager. ",
  },
)

export const BatchCreateDelegationByAssessmentErrorSchema = t.Object(
  {
    createDelegationRequest: t.Optional(t.Intersect([CreateDelegationRequestSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      ' An error entity for the <code>BatchCreateDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
  },
)

export const BatchCreateDelegationByAssessmentErrorsSchema = t.Array(
  BatchCreateDelegationByAssessmentErrorSchema,
)

export const BatchCreateDelegationByAssessmentResponseSchema = t.Object({
  delegations: t.Optional(t.Intersect([DelegationsSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([BatchCreateDelegationByAssessmentErrorsSchema, t.Unknown()])),
})

export const BatchDeleteDelegationByAssessmentErrorSchema = t.Object(
  {
    delegationId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      ' An error entity for the <code>BatchDeleteDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
  },
)

export const BatchDeleteDelegationByAssessmentErrorsSchema = t.Array(
  BatchDeleteDelegationByAssessmentErrorSchema,
)

export const BatchDeleteDelegationByAssessmentResponseSchema = t.Object({
  errors: t.Optional(t.Intersect([BatchDeleteDelegationByAssessmentErrorsSchema, t.Unknown()])),
})

export const BatchDisassociateAssessmentReportEvidenceResponseSchema = t.Object({
  evidenceIds: t.Optional(t.Intersect([EvidenceIdsSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([AssessmentReportEvidenceErrorsSchema, t.Unknown()])),
})

export const S3UrlSchema = t.String({
  pattern: "^(S|s)3:\\/\\/[a-zA-Z0-9\\-\\.\\(\\)\\'\\*\\_\\!\\/]+$",
  minLength: 1,
  maxLength: 1024,
})

export const ManualEvidenceSchema = t.Object(
  { s3ResourcePath: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])) },
  { description: " Evidence that's uploaded to Audit Manager manually. " },
)

export const BatchImportEvidenceToAssessmentControlErrorSchema = t.Object(
  {
    manualEvidence: t.Optional(t.Intersect([ManualEvidenceSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      ' An error entity for the <code>BatchImportEvidenceToAssessmentControl</code> API. This is used to provide more meaningful errors than a simple string message. ',
  },
)

export const BatchImportEvidenceToAssessmentControlErrorsSchema = t.Array(
  BatchImportEvidenceToAssessmentControlErrorSchema,
)

export const BatchImportEvidenceToAssessmentControlResponseSchema = t.Object({
  errors: t.Optional(
    t.Intersect([BatchImportEvidenceToAssessmentControlErrorsSchema, t.Unknown()]),
  ),
})

export const AuditManagerArnSchema = t.String({
  pattern: '^arn:.*:auditmanager:.*',
  minLength: 20,
  maxLength: 2048,
})

export const AccountIdSchema = t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 })

export const EmailAddressSchema = t.String({ pattern: '^.*@.*$', minLength: 1, maxLength: 320 })

export const AccountNameSchema = t.String({
  pattern: '^[\\u0020-\\u007E]+$',
  minLength: 1,
  maxLength: 50,
})

export const AWSAccountSchema = t.Object(
  {
    id: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    emailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([AccountNameSchema, t.Unknown()])),
  },
  {
    description:
      ' The wrapper of Amazon Web Services account details, such as account ID or email address. ',
  },
)

export const AssessmentDescriptionSchema = t.String({
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export const ComplianceTypeSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 100 })

export const AssessmentStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const AssessmentReportDestinationTypeSchema = t.Literal('S3')

export const AssessmentReportsDestinationSchema = t.Object(
  {
    destinationType: t.Optional(t.Intersect([AssessmentReportDestinationTypeSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
  },
  {
    description:
      ' The location where Audit Manager saves assessment reports for the given assessment. ',
  },
)

export const AWSAccountsSchema = t.Array(AWSAccountSchema)

export const AWSServiceNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-\\s().]+$',
  minLength: 1,
  maxLength: 40,
})

export const AWSServiceSchema = t.Object(
  { serviceName: t.Optional(t.Intersect([AWSServiceNameSchema, t.Unknown()])) },
  {
    description:
      '<p> An Amazon Web Service such as Amazon S3 or CloudTrail. </p> <p>For an example of how to find an Amazon Web Service name and how to define it in your assessment scope, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_2">Finding an Amazon Web Service name to use in your assessment scope</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_3">Defining an Amazon Web Service name in your assessment scope</a> </p> </li> </ul>',
  },
)

export const AWSServicesSchema = t.Array(AWSServiceSchema)

export const ScopeSchema = t.Object(
  {
    awsAccounts: t.Optional(t.Intersect([AWSAccountsSchema, t.Unknown()])),
    awsServices: t.Optional(t.Intersect([AWSServicesSchema, t.Unknown()])),
  },
  {
    description:
      ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
  },
)

export const RoleSchema = t.Object(
  {
    roleType: t.Intersect([RoleTypeSchema, t.Unknown()]),
    roleArn: t.Intersect([IamArnSchema, t.Unknown()]),
  },
  {
    description:
      ' The wrapper that contains the Audit Manager role information of the current user. This includes the role type and IAM Amazon Resource Name (ARN). ',
  },
)

export const RolesSchema = t.Array(RoleSchema)

export const AssessmentMetadataSchema = t.Object(
  {
    name: t.Optional(t.Intersect([AssessmentNameSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AssessmentDescriptionSchema, t.Unknown()])),
    complianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AssessmentStatusSchema, t.Unknown()])),
    assessmentReportsDestination: t.Optional(
      t.Intersect([AssessmentReportsDestinationSchema, t.Unknown()]),
    ),
    scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    roles: t.Optional(t.Intersect([RolesSchema, t.Unknown()])),
    delegations: t.Optional(t.Intersect([DelegationsSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: " The metadata that's associated with the specified assessment. " },
)

export const AssessmentFrameworkDescriptionSchema = t.String({
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 200,
})

export const FilenameSchema = t.String({
  pattern: '^[\\w,\\s-]+\\.[A-Za-z]+$',
  minLength: 1,
  maxLength: 255,
})

export const FrameworkMetadataSchema = t.Object(
  {
    name: t.Optional(t.Intersect([AssessmentNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AssessmentFrameworkDescriptionSchema, t.Unknown()])),
    logo: t.Optional(t.Intersect([FilenameSchema, t.Unknown()])),
    complianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
  },
  { description: ' The metadata of a framework, such as the name, ID, or description. ' },
)

export const NonEmptyStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2048 })

export const ControlSetStatusSchema = t.UnionEnum(['ACTIVE', 'UNDER_REVIEW', 'REVIEWED'], {
  default: undefined,
})

export const ControlNameSchema = t.String({ pattern: '^[^\\\\]*$', minLength: 1, maxLength: 300 })

export const ControlDescriptionSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 1000 })

export const ControlStatusSchema = t.UnionEnum(['UNDER_REVIEW', 'REVIEWED', 'INACTIVE'], {
  default: undefined,
})

export const ControlResponseSchema = t.UnionEnum(['MANUAL', 'AUTOMATE', 'DEFER', 'IGNORE'], {
  default: undefined,
})

export const UsernameSchema = t.String({
  pattern: '^[a-zA-Z0-9-_()\\s\\+=,.@]+$',
  minLength: 1,
  maxLength: 128,
})

export const ControlCommentBodySchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 500 })

export const ControlCommentSchema = t.Object(
  {
    authorName: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
    commentBody: t.Optional(t.Intersect([ControlCommentBodySchema, t.Unknown()])),
    postedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      " A comment that's posted by a user on a control. This includes the author's name, the comment text, and a timestamp. ",
  },
)

export const ControlCommentsSchema = t.Array(ControlCommentSchema)

export const EvidenceSourcesSchema = t.Array(NonEmptyStringSchema)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const AssessmentControlSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ControlNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ControlDescriptionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ControlStatusSchema, t.Unknown()])),
    response: t.Optional(t.Intersect([ControlResponseSchema, t.Unknown()])),
    comments: t.Optional(t.Intersect([ControlCommentsSchema, t.Unknown()])),
    evidenceSources: t.Optional(t.Intersect([EvidenceSourcesSchema, t.Unknown()])),
    evidenceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    assessmentReportEvidenceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' The control entity that represents a standard control or a custom control in an Audit Manager assessment. ',
  },
)

export const AssessmentControlsSchema = t.Array(AssessmentControlSchema)

export const AssessmentControlSetSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ControlSetIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ControlSetStatusSchema, t.Unknown()])),
    roles: t.Optional(t.Intersect([RolesSchema, t.Unknown()])),
    controls: t.Optional(t.Intersect([AssessmentControlsSchema, t.Unknown()])),
    delegations: t.Optional(t.Intersect([DelegationsSchema, t.Unknown()])),
    systemEvidenceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    manualEvidenceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: ' Represents a set of controls in an Audit Manager assessment. ' },
)

export const AssessmentControlSetsSchema = t.Array(AssessmentControlSetSchema)

export const AssessmentFrameworkSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([AuditManagerArnSchema, t.Unknown()])),
    metadata: t.Optional(FrameworkMetadataSchema),
    controlSets: t.Optional(t.Intersect([AssessmentControlSetsSchema, t.Unknown()])),
  },
  {
    description:
      ' The file used to structure and automate Audit Manager assessments for a given compliance standard. ',
  },
)

export const TagValueSchema = t.String({ pattern: '.{0,255}', minLength: 0, maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const AssessmentSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AuditManagerArnSchema, t.Unknown()])),
    awsAccount: t.Optional(t.Intersect([AWSAccountSchema, t.Unknown()])),
    metadata: t.Optional(t.Intersect([AssessmentMetadataSchema, t.Unknown()])),
    framework: t.Optional(t.Intersect([AssessmentFrameworkSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      ' An entity that defines the scope of audit evidence collected by Audit Manager. An Audit Manager assessment is an implementation of an Audit Manager framework. ',
  },
)

export const CreateAssessmentResponseSchema = t.Object({ assessment: t.Optional(AssessmentSchema) })

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const FrameworkNameSchema = t.String({ pattern: '^[^\\\\]*$', minLength: 1, maxLength: 300 })

export const FrameworkTypeSchema = t.UnionEnum(['Standard', 'Custom'], { default: undefined })

export const FrameworkDescriptionSchema = t.String({
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 1000,
})

export const ControlSourcesSchema = t.String({
  pattern: '^[a-zA-Z_0-9-\\s.,]+$',
  minLength: 1,
  maxLength: 100,
})

export const ControlSetNameSchema = t.String({
  pattern: '^[^\\\\\\_]*$',
  minLength: 1,
  maxLength: 300,
})

export const ControlTypeSchema = t.UnionEnum(['Standard', 'Custom'], { default: undefined })

export const TestingInformationSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 1000 })

export const ActionPlanTitleSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 300 })

export const ActionPlanInstructionsSchema = t.String({
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export const SourceNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const SourceDescriptionSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 1000 })

export const SourceSetUpOptionSchema = t.UnionEnum(
  ['System_Controls_Mapping', 'Procedural_Controls_Mapping'],
  { default: undefined },
)

export const SourceTypeSchema = t.UnionEnum(
  ['AWS_Cloudtrail', 'AWS_Config', 'AWS_Security_Hub', 'AWS_API_Call', 'MANUAL'],
  { default: undefined },
)

export const KeywordInputTypeSchema = t.Literal('SELECT_FROM_LIST')

export const KeywordValueSchema = t.String({
  pattern: '^[a-zA-Z_0-9-\\s().]+$',
  minLength: 1,
  maxLength: 100,
})

export const SourceKeywordSchema = t.Object(
  {
    keywordInputType: t.Optional(t.Intersect([KeywordInputTypeSchema, t.Unknown()])),
    keywordValue: t.Optional(t.Intersect([KeywordValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p> The keyword to search for in CloudTrail logs, Config rules, Security Hub checks, and Amazon Web Services API names. </p> <p> To learn more about the supported keywords that you can use when mapping a control data source, see the following pages in the <i>Audit Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-ash.html">Config rules supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-config.html">Security Hub controls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-api.html">API calls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-cloudtrail.html">CloudTrail event names supported by Audit Manager</a> </p> </li> </ul>',
  },
)

export const SourceFrequencySchema = t.UnionEnum(['DAILY', 'WEEKLY', 'MONTHLY'], {
  default: undefined,
})

export const TroubleshootingTextSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 1000 })

export const ControlMappingSourceSchema = t.Object(
  {
    sourceId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    sourceName: t.Optional(t.Intersect([SourceNameSchema, t.Unknown()])),
    sourceDescription: t.Optional(t.Intersect([SourceDescriptionSchema, t.Unknown()])),
    sourceSetUpOption: t.Optional(t.Intersect([SourceSetUpOptionSchema, t.Unknown()])),
    sourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    sourceKeyword: t.Optional(SourceKeywordSchema),
    sourceFrequency: t.Optional(t.Intersect([SourceFrequencySchema, t.Unknown()])),
    troubleshootingText: t.Optional(t.Intersect([TroubleshootingTextSchema, t.Unknown()])),
  },
  {
    description:
      ' The data source that determines where Audit Manager collects evidence from for the control. ',
  },
)

export const ControlMappingSourcesSchema = t.Array(ControlMappingSourceSchema, { minItems: 1 })

export const LastUpdatedBySchema = t.String({
  pattern: '^[a-zA-Z0-9\\s-_()\\[\\]]+$',
  minLength: 1,
  maxLength: 100,
})

export const ControlSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AuditManagerArnSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ControlTypeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ControlNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ControlDescriptionSchema, t.Unknown()])),
    testingInformation: t.Optional(t.Intersect([TestingInformationSchema, t.Unknown()])),
    actionPlanTitle: t.Optional(t.Intersect([ActionPlanTitleSchema, t.Unknown()])),
    actionPlanInstructions: t.Optional(t.Intersect([ActionPlanInstructionsSchema, t.Unknown()])),
    controlSources: t.Optional(t.Intersect([ControlSourcesSchema, t.Unknown()])),
    controlMappingSources: t.Optional(t.Intersect([ControlMappingSourcesSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
    lastUpdatedBy: t.Optional(t.Intersect([LastUpdatedBySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: ' A control in Audit Manager. ' },
)

export const ControlsSchema = t.Array(ControlSchema, { minItems: 1 })

export const ControlSetSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ControlSetNameSchema, t.Unknown()])),
    controls: t.Optional(t.Intersect([ControlsSchema, t.Unknown()])),
  },
  { description: ' A set of controls in Audit Manager. ' },
)

export const ControlSetsSchema = t.Array(ControlSetSchema, { minItems: 1 })

export const FrameworkSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AuditManagerArnSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([FrameworkNameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([FrameworkTypeSchema, t.Unknown()])),
    complianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([FrameworkDescriptionSchema, t.Unknown()])),
    logo: t.Optional(t.Intersect([FilenameSchema, t.Unknown()])),
    controlSources: t.Optional(t.Intersect([ControlSourcesSchema, t.Unknown()])),
    controlSets: t.Optional(t.Intersect([ControlSetsSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
    lastUpdatedBy: t.Optional(t.Intersect([LastUpdatedBySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      " The file that's used to structure and automate Audit Manager assessments for a given compliance standard. ",
  },
)

export const CreateAssessmentFrameworkResponseSchema = t.Object({
  framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
})

export const CreateAssessmentFrameworkControlSchema = t.Object(
  { id: t.Intersect([UUIDSchema, t.Unknown()]) },
  {
    description:
      ' The control entity attributes that uniquely identify an existing control to be added to a framework in Audit Manager. ',
  },
)

export const CreateAssessmentFrameworkControlsSchema = t.Array(
  CreateAssessmentFrameworkControlSchema,
  { minItems: 1 },
)

export const CreateAssessmentFrameworkControlSetSchema = t.Object(
  {
    name: t.Intersect([ControlSetNameSchema, t.Unknown()]),
    controls: t.Optional(t.Intersect([CreateAssessmentFrameworkControlsSchema, t.Unknown()])),
  },
  {
    description:
      " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
  },
)

export const AssessmentReportNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-_\\.]+$',
  minLength: 1,
  maxLength: 300,
})

export const AssessmentReportDescriptionSchema = t.String({
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export const AssessmentReportStatusSchema = t.UnionEnum(['COMPLETE', 'IN_PROGRESS', 'FAILED'], {
  default: undefined,
})

export const AssessmentReportSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([AssessmentReportNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AssessmentReportDescriptionSchema, t.Unknown()])),
    awsAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    assessmentId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    assessmentName: t.Optional(t.Intersect([AssessmentNameSchema, t.Unknown()])),
    author: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AssessmentReportStatusSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      " A finalized document that's generated from an Audit Manager assessment. These reports summarize the relevant evidence that was collected for your audit, and link to the relevant evidence folders. These evidence folders are named and organized according to the controls that are specified in your assessment. ",
  },
)

export const CreateAssessmentReportResponseSchema = t.Object({
  assessmentReport: t.Optional(t.Intersect([AssessmentReportSchema, t.Unknown()])),
})

export const CreateControlResponseSchema = t.Object({
  control: t.Optional(t.Intersect([ControlSchema, t.Unknown()])),
})

export const CreateControlMappingSourceSchema = t.Object(
  {
    sourceName: t.Optional(t.Intersect([SourceNameSchema, t.Unknown()])),
    sourceDescription: t.Optional(t.Intersect([SourceDescriptionSchema, t.Unknown()])),
    sourceSetUpOption: t.Optional(t.Intersect([SourceSetUpOptionSchema, t.Unknown()])),
    sourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    sourceKeyword: t.Optional(SourceKeywordSchema),
    sourceFrequency: t.Optional(t.Intersect([SourceFrequencySchema, t.Unknown()])),
    troubleshootingText: t.Optional(t.Intersect([TroubleshootingTextSchema, t.Unknown()])),
  },
  {
    description:
      " The control mapping fields that represent the source for evidence collection, along with related parameters and metadata. This doesn't contain <code>mappingID</code>. ",
  },
)

export const DeleteAssessmentResponseSchema = t.Object({})

export const DeleteAssessmentFrameworkResponseSchema = t.Object({})

export const DeleteAssessmentFrameworkShareResponseSchema = t.Object({})

export const DeleteAssessmentReportResponseSchema = t.Object({})

export const DeleteControlResponseSchema = t.Object({})

export const AccountStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'PENDING_ACTIVATION'], {
  default: undefined,
})

export const DeregisterAccountResponseSchema = t.Object({
  status: t.Optional(t.Intersect([AccountStatusSchema, t.Unknown()])),
})

export const DeregisterOrganizationAdminAccountResponseSchema = t.Object({})

export const DisassociateAssessmentReportEvidenceFolderResponseSchema = t.Object({})

export const GetAccountStatusResponseSchema = t.Object({
  status: t.Optional(t.Intersect([AccountStatusSchema, t.Unknown()])),
})

export const GetAssessmentResponseSchema = t.Object({
  assessment: t.Optional(AssessmentSchema),
  userRole: t.Optional(RoleSchema),
})

export const GetAssessmentFrameworkResponseSchema = t.Object({
  framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
})

export const HyperlinkNameSchema = t.String({
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 200,
})

export const UrlLinkSchema = t.String({
  pattern: '^(https?:\\/\\/)?(www\\.)?[a-zA-Z0-9-_]+([\\.]+[a-zA-Z]+)+[\\/\\w]*$',
  minLength: 1,
  maxLength: 8192,
})

export const URLSchema = t.Object(
  {
    hyperlinkName: t.Optional(t.Intersect([HyperlinkNameSchema, t.Unknown()])),
    link: t.Optional(t.Intersect([UrlLinkSchema, t.Unknown()])),
  },
  {
    description:
      ' Short for uniform resource locator. A URL is used as a unique identifier to locate a resource on the internet. ',
  },
)

export const GetAssessmentReportUrlResponseSchema = t.Object({
  preSignedUrl: t.Optional(URLSchema),
})

export const ObjectTypeEnumSchema = t.UnionEnum(
  ['ASSESSMENT', 'CONTROL_SET', 'CONTROL', 'DELEGATION', 'ASSESSMENT_REPORT'],
  { default: undefined },
)

export const ActionEnumSchema = t.UnionEnum(
  [
    'CREATE',
    'UPDATE_METADATA',
    'ACTIVE',
    'INACTIVE',
    'DELETE',
    'UNDER_REVIEW',
    'REVIEWED',
    'IMPORT_EVIDENCE',
  ],
  { default: undefined },
)

export const ChangeLogSchema = t.Object(
  {
    objectType: t.Optional(t.Intersect([ObjectTypeEnumSchema, t.Unknown()])),
    objectName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    action: t.Optional(t.Intersect([ActionEnumSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([IamArnSchema, t.Unknown()])),
  },
  {
    description:
      ' The record of a change within Audit Manager. For example, this could be the status change of an assessment or the delegation of a control set. ',
  },
)

export const ChangeLogsSchema = t.Array(ChangeLogSchema)

export const TokenSchema = t.String({
  pattern: '^[A-Za-z0-9+\\/=]*$',
  minLength: 1,
  maxLength: 1000,
})

export const GetChangeLogsResponseSchema = t.Object({
  changeLogs: t.Optional(t.Intersect([ChangeLogsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetControlResponseSchema = t.Object({
  control: t.Optional(t.Intersect([ControlSchema, t.Unknown()])),
})

export const DelegationMetadataSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    assessmentName: t.Optional(t.Intersect([AssessmentNameSchema, t.Unknown()])),
    assessmentId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DelegationStatusSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([IamArnSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    controlSetName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: " The metadata that's associated with the delegation. " },
)

export const DelegationMetadataListSchema = t.Array(DelegationMetadataSchema)

export const GetDelegationsResponseSchema = t.Object({
  delegations: t.Optional(t.Intersect([DelegationMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const StringSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })

export const EventNameSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 100 })

export const GenericArnSchema = t.String({ pattern: '^arn:.*', minLength: 20, maxLength: 2048 })

export const ResourceSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([GenericArnSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    complianceCheck: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: " A system asset that's evaluated in an Audit Manager assessment. " },
)

export const ResourcesSchema = t.Array(ResourceSchema)

export const EvidenceAttributeValueSchema = t.String({
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 200,
})

export const EvidenceAttributesSchema = t.Record(t.String(), EvidenceAttributeValueSchema)

export const EvidenceSchema = t.Object(
  {
    dataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    evidenceAwsAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    time: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    eventSource: t.Optional(t.Intersect([AWSServiceNameSchema, t.Unknown()])),
    eventName: t.Optional(t.Intersect([EventNameSchema, t.Unknown()])),
    evidenceByType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourcesIncluded: t.Optional(t.Intersect([ResourcesSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([EvidenceAttributesSchema, t.Unknown()])),
    iamId: t.Optional(t.Intersect([IamArnSchema, t.Unknown()])),
    complianceCheck: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    awsOrganization: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    awsAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    evidenceFolderId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    assessmentReportSelection: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      ' A record that contains the information needed to demonstrate compliance with the requirements specified by a control. Examples of evidence include change activity invoked by a user, or a system configuration snapshot. ',
  },
)

export const GetEvidenceResponseSchema = t.Object({
  evidence: t.Optional(t.Intersect([EvidenceSchema, t.Unknown()])),
})

export const EvidenceListSchema = t.Array(EvidenceSchema)

export const GetEvidenceByEvidenceFolderResponseSchema = t.Object({
  evidence: t.Optional(t.Intersect([EvidenceListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const AssessmentEvidenceFolderNameSchema = t.String({
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 300,
})

export const AssessmentEvidenceFolderSchema = t.Object(
  {
    name: t.Optional(t.Intersect([AssessmentEvidenceFolderNameSchema, t.Unknown()])),
    date: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    assessmentId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    controlSetId: t.Optional(t.Intersect([ControlSetIdSchema, t.Unknown()])),
    controlId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    dataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    author: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    totalEvidence: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    assessmentReportSelectionCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    controlName: t.Optional(t.Intersect([ControlNameSchema, t.Unknown()])),
    evidenceResourcesIncludedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    evidenceByTypeConfigurationDataCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    evidenceByTypeManualCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    evidenceByTypeComplianceCheckCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    evidenceByTypeComplianceCheckIssuesCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    evidenceByTypeUserActivityCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    evidenceAwsServiceSourceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: ' The folder where Audit Manager stores evidence for an assessment. ' },
)

export const GetEvidenceFolderResponseSchema = t.Object({
  evidenceFolder: t.Optional(t.Intersect([AssessmentEvidenceFolderSchema, t.Unknown()])),
})

export const AssessmentEvidenceFoldersSchema = t.Array(AssessmentEvidenceFolderSchema)

export const GetEvidenceFoldersByAssessmentResponseSchema = t.Object({
  evidenceFolders: t.Optional(t.Intersect([AssessmentEvidenceFoldersSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetEvidenceFoldersByAssessmentControlResponseSchema = t.Object({
  evidenceFolders: t.Optional(t.Intersect([AssessmentEvidenceFoldersSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const NullableIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const InsightsSchema = t.Object(
  {
    activeAssessmentsCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    noncompliantEvidenceCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    compliantEvidenceCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    inconclusiveEvidenceCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    assessmentControlsCountByNoncompliantEvidence: t.Optional(
      t.Intersect([NullableIntegerSchema, t.Unknown()]),
    ),
    totalAssessmentControlsCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A summary of the latest analytics data for all your active assessments. </p> <p>This summary is a snapshot of the data that your active assessments collected on the <code>lastUpdated</code> date. It’s important to understand that the following totals are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>Insights</code> data is eventually consistent. This means that, when you read data from <code>Insights</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response should return the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
  },
)

export const GetInsightsResponseSchema = t.Object({
  insights: t.Optional(t.Intersect([InsightsSchema, t.Unknown()])),
})

export const InsightsByAssessmentSchema = t.Object(
  {
    noncompliantEvidenceCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    compliantEvidenceCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    inconclusiveEvidenceCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    assessmentControlsCountByNoncompliantEvidence: t.Optional(
      t.Intersect([NullableIntegerSchema, t.Unknown()]),
    ),
    totalAssessmentControlsCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A summary of the latest analytics data for a specific active assessment.</p> <p>This summary is a snapshot of the data that was collected on the <code>lastUpdated</code> date. It’s important to understand that the totals in <code>InsightsByAssessment</code> are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>InsightsByAssessment</code> data is eventually consistent. This means that when you read data from <code>InsightsByAssessment</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response returns the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
  },
)

export const GetInsightsByAssessmentResponseSchema = t.Object({
  insights: t.Optional(t.Intersect([InsightsByAssessmentSchema, t.Unknown()])),
})

export const OrganizationIdSchema = t.String({
  pattern: 'o-[a-z0-9]{10,32}',
  minLength: 12,
  maxLength: 34,
})

export const GetOrganizationAdminAccountResponseSchema = t.Object({
  adminAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  organizationId: t.Optional(t.Intersect([OrganizationIdSchema, t.Unknown()])),
})

export const ServiceMetadataSchema = t.Object(
  {
    name: t.Optional(t.Intersect([AWSServiceNameSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    category: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: " The metadata that's associated with the Amazon Web Service. " },
)

export const ServiceMetadataListSchema = t.Array(ServiceMetadataSchema)

export const GetServicesInScopeResponseSchema = t.Object({
  serviceMetadata: t.Optional(t.Intersect([ServiceMetadataListSchema, t.Unknown()])),
})

export const BooleanSchema = t.Boolean()

export const SNSTopicSchema = t.String({
  pattern: '^[a-zA-Z0-9-_\\(\\)\\[\\]]+$',
  minLength: 1,
  maxLength: 255,
})

export const KmsKeySchema = t.String({
  pattern: '^arn:.*:kms:.*|DEFAULT',
  minLength: 7,
  maxLength: 2048,
})

export const CloudTrailArnSchema = t.String({
  pattern: '^arn:.*:cloudtrail:.*',
  minLength: 20,
  maxLength: 2048,
})

export const EvidenceFinderEnablementStatusSchema = t.UnionEnum(
  ['ENABLED', 'DISABLED', 'ENABLE_IN_PROGRESS', 'DISABLE_IN_PROGRESS'],
  { default: undefined },
)

export const EvidenceFinderBackfillStatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'],
  { default: undefined },
)

export const EvidenceFinderEnablementSchema = t.Object(
  {
    eventDataStoreArn: t.Optional(t.Intersect([CloudTrailArnSchema, t.Unknown()])),
    enablementStatus: t.Optional(t.Intersect([EvidenceFinderEnablementStatusSchema, t.Unknown()])),
    backfillStatus: t.Optional(t.Intersect([EvidenceFinderBackfillStatusSchema, t.Unknown()])),
    error: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'The settings object that specifies whether evidence finder is enabled. This object also describes the related event data store, and the backfill status for populating the event data store with evidence data.',
  },
)

export const DeleteResourcesSchema = t.UnionEnum(['ALL', 'DEFAULT'], { default: undefined })

export const DeregistrationPolicySchema = t.Object(
  { deleteResources: t.Optional(t.Intersect([DeleteResourcesSchema, t.Unknown()])) },
  {
    description:
      '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
  },
)

export const SettingsSchema = t.Object(
  {
    isAwsOrgEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    snsTopic: t.Optional(t.Intersect([SNSTopicSchema, t.Unknown()])),
    defaultAssessmentReportsDestination: t.Optional(
      t.Intersect([AssessmentReportsDestinationSchema, t.Unknown()]),
    ),
    defaultProcessOwners: t.Optional(t.Intersect([RolesSchema, t.Unknown()])),
    kmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
    evidenceFinderEnablement: t.Optional(
      t.Intersect([EvidenceFinderEnablementSchema, t.Unknown()]),
    ),
    deregistrationPolicy: t.Optional(t.Intersect([DeregistrationPolicySchema, t.Unknown()])),
  },
  { description: ' The settings object that holds all supported Audit Manager settings. ' },
)

export const GetSettingsResponseSchema = t.Object({
  settings: t.Optional(t.Intersect([SettingsSchema, t.Unknown()])),
})

export const EvidenceInsightsSchema = t.Object(
  {
    noncompliantEvidenceCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    compliantEvidenceCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    inconclusiveEvidenceCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'A breakdown of the latest compliance check status for the evidence in your Audit Manager assessments. ',
  },
)

export const ControlInsightsMetadataByAssessmentItemSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    evidenceInsights: t.Optional(t.Intersect([EvidenceInsightsSchema, t.Unknown()])),
    controlSetName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A summary of the latest analytics data for a specific control in a specific active assessment.</p> <p>Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence. </p>',
  },
)

export const ControlInsightsMetadataByAssessmentSchema = t.Array(
  ControlInsightsMetadataByAssessmentItemSchema,
)

export const ListAssessmentControlInsightsByControlDomainResponseSchema = t.Object({
  controlInsightsByAssessment: t.Optional(
    t.Intersect([ControlInsightsMetadataByAssessmentSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ShareRequestStatusSchema = t.UnionEnum(
  ['ACTIVE', 'REPLICATING', 'SHARED', 'EXPIRING', 'FAILED', 'EXPIRED', 'DECLINED', 'REVOKED'],
  { default: undefined },
)

export const RegionSchema = t.String({ pattern: '^[a-z]{2}-[a-z]+-[0-9]{1}$' })

export const ShareRequestCommentSchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 500 })

export const AssessmentFrameworkShareRequestSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    frameworkId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    frameworkName: t.Optional(t.Intersect([FrameworkNameSchema, t.Unknown()])),
    frameworkDescription: t.Optional(t.Intersect([FrameworkDescriptionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ShareRequestStatusSchema, t.Unknown()])),
    sourceAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    destinationAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    destinationRegion: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    expirationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    comment: t.Optional(t.Intersect([ShareRequestCommentSchema, t.Unknown()])),
    standardControlsCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    customControlsCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    complianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
  },
  { description: ' Represents a share request for a custom framework in Audit Manager. ' },
)

export const AssessmentFrameworkShareRequestListSchema = t.Array(
  AssessmentFrameworkShareRequestSchema,
)

export const ListAssessmentFrameworkShareRequestsResponseSchema = t.Object({
  assessmentFrameworkShareRequests: t.Optional(
    t.Intersect([AssessmentFrameworkShareRequestListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ControlsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ControlSetsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const AssessmentFrameworkMetadataSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AuditManagerArnSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([FrameworkTypeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([FrameworkNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([FrameworkDescriptionSchema, t.Unknown()])),
    logo: t.Optional(t.Intersect([FilenameSchema, t.Unknown()])),
    complianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    controlsCount: t.Optional(t.Intersect([ControlsCountSchema, t.Unknown()])),
    controlSetsCount: t.Optional(t.Intersect([ControlSetsCountSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      " The metadata that's associated with a standard framework or a custom framework. ",
  },
)

export const FrameworkMetadataListSchema = t.Array(AssessmentFrameworkMetadataSchema)

export const ListAssessmentFrameworksResponseSchema = t.Object({
  frameworkMetadataList: t.Optional(t.Intersect([FrameworkMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const AssessmentReportMetadataSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([AssessmentReportNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AssessmentReportDescriptionSchema, t.Unknown()])),
    assessmentId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    assessmentName: t.Optional(t.Intersect([AssessmentNameSchema, t.Unknown()])),
    author: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AssessmentReportStatusSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description: ' The metadata objects that are associated with the specified assessment report. ',
  },
)

export const AssessmentReportsMetadataSchema = t.Array(AssessmentReportMetadataSchema)

export const ListAssessmentReportsResponseSchema = t.Object({
  assessmentReports: t.Optional(t.Intersect([AssessmentReportsMetadataSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const AssessmentMetadataItemSchema = t.Object(
  {
    name: t.Optional(t.Intersect([AssessmentNameSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    complianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AssessmentStatusSchema, t.Unknown()])),
    roles: t.Optional(t.Intersect([RolesSchema, t.Unknown()])),
    delegations: t.Optional(t.Intersect([DelegationsSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: " A metadata object that's associated with an assessment in Audit Manager. " },
)

export const ListAssessmentMetadataSchema = t.Array(AssessmentMetadataItemSchema)

export const ListAssessmentsResponseSchema = t.Object({
  assessmentMetadata: t.Optional(t.Intersect([ListAssessmentMetadataSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ControlDomainInsightsSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    controlsCountByNoncompliantEvidence: t.Optional(
      t.Intersect([NullableIntegerSchema, t.Unknown()]),
    ),
    totalControlsCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    evidenceInsights: t.Optional(t.Intersect([EvidenceInsightsSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A summary of the latest analytics data for a specific control domain.</p> <p>Control domain insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
  },
)

export const ControlDomainInsightsListSchema = t.Array(ControlDomainInsightsSchema)

export const ListControlDomainInsightsResponseSchema = t.Object({
  controlDomainInsights: t.Optional(t.Intersect([ControlDomainInsightsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListControlDomainInsightsByAssessmentResponseSchema = t.Object({
  controlDomainInsights: t.Optional(t.Intersect([ControlDomainInsightsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ControlInsightsMetadataItemSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    evidenceInsights: t.Optional(t.Intersect([EvidenceInsightsSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A summary of the latest analytics data for a specific control. </p> <p>This data reflects the total counts for the specified control across all active assessments. Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
  },
)

export const ControlInsightsMetadataSchema = t.Array(ControlInsightsMetadataItemSchema)

export const ListControlInsightsByControlDomainResponseSchema = t.Object({
  controlInsightsMetadata: t.Optional(t.Intersect([ControlInsightsMetadataSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ControlMetadataSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AuditManagerArnSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ControlNameSchema, t.Unknown()])),
    controlSources: t.Optional(t.Intersect([ControlSourcesSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: " The metadata that's associated with the standard control or custom control. " },
)

export const ControlMetadataListSchema = t.Array(ControlMetadataSchema)

export const ListControlsResponseSchema = t.Object({
  controlMetadataList: t.Optional(t.Intersect([ControlMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const KeywordsSchema = t.Array(KeywordValueSchema)

export const ListKeywordsForDataSourceResponseSchema = t.Object({
  keywords: t.Optional(t.Intersect([KeywordsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const TimestampUUIDSchema = t.String({
  pattern: '^[0-9]{10,13}_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 47,
  maxLength: 50,
})

export const NotificationSchema = t.Object(
  {
    id: t.Optional(t.Intersect([TimestampUUIDSchema, t.Unknown()])),
    assessmentId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    assessmentName: t.Optional(t.Intersect([AssessmentNameSchema, t.Unknown()])),
    controlSetId: t.Optional(t.Intersect([ControlSetIdSchema, t.Unknown()])),
    controlSetName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    eventTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      " The notification that informs a user of an update in Audit Manager. For example, this includes the notification that's sent when a control set is delegated for review. ",
  },
)

export const NotificationsSchema = t.Array(NotificationSchema)

export const ListNotificationsResponseSchema = t.Object({
  notifications: t.Optional(t.Intersect([NotificationsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const RegisterAccountResponseSchema = t.Object({
  status: t.Optional(t.Intersect([AccountStatusSchema, t.Unknown()])),
})

export const ThrottlingExceptionSchema = t.Unknown()

export const RegisterOrganizationAdminAccountResponseSchema = t.Object({
  adminAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  organizationId: t.Optional(t.Intersect([OrganizationIdSchema, t.Unknown()])),
})

export const StartAssessmentFrameworkShareResponseSchema = t.Object({
  assessmentFrameworkShareRequest: t.Optional(
    t.Intersect([AssessmentFrameworkShareRequestSchema, t.Unknown()]),
  ),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateAssessmentResponseSchema = t.Object({
  assessment: t.Optional(t.Intersect([AssessmentSchema, t.Unknown()])),
})

export const UpdateAssessmentControlResponseSchema = t.Object({
  control: t.Optional(t.Intersect([AssessmentControlSchema, t.Unknown()])),
})

export const UpdateAssessmentControlSetStatusResponseSchema = t.Object({
  controlSet: t.Optional(t.Intersect([AssessmentControlSetSchema, t.Unknown()])),
})

export const UpdateAssessmentFrameworkResponseSchema = t.Object({
  framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
})

export const UpdateAssessmentFrameworkControlSetSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ControlSetNameSchema, t.Unknown()])),
    name: t.Intersect([ControlSetNameSchema, t.Unknown()]),
    controls: t.Intersect([CreateAssessmentFrameworkControlsSchema, t.Unknown()]),
  },
  {
    description:
      " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
  },
)

export const UpdateAssessmentFrameworkShareResponseSchema = t.Object({
  assessmentFrameworkShareRequest: t.Optional(
    t.Intersect([AssessmentFrameworkShareRequestSchema, t.Unknown()]),
  ),
})

export const UpdateAssessmentStatusResponseSchema = t.Object({
  assessment: t.Optional(t.Intersect([AssessmentSchema, t.Unknown()])),
})

export const UpdateControlResponseSchema = t.Object({
  control: t.Optional(t.Intersect([ControlSchema, t.Unknown()])),
})

export const UpdateSettingsResponseSchema = t.Object({
  settings: t.Optional(t.Intersect([SettingsSchema, t.Unknown()])),
})

export const ValidationErrorsSchema = t.Array(NonEmptyStringSchema)

export const ValidateAssessmentReportIntegrityResponseSchema = t.Object({
  signatureValid: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  signatureAlgorithm: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  signatureDateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  signatureKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  validationErrors: t.Optional(t.Intersect([ValidationErrorsSchema, t.Unknown()])),
})

export const AssociateAssessmentReportEvidenceFolderRequestSchema = t.Object(
  { evidenceFolderId: t.Intersect([UUIDSchema, t.Unknown()]) },
  { title: 'AssociateAssessmentReportEvidenceFolderRequest' },
)

export const BatchAssociateAssessmentReportEvidenceRequestSchema = t.Object(
  {
    evidenceFolderId: t.Intersect([UUIDSchema, t.Unknown()]),
    evidenceIds: t.Intersect([EvidenceIdsSchema, t.Unknown()]),
  },
  { title: 'BatchAssociateAssessmentReportEvidenceRequest' },
)

export const CreateDelegationRequestsSchema = t.Array(CreateDelegationRequestSchema, {
  minItems: 1,
  maxItems: 50,
})

export const BatchCreateDelegationByAssessmentRequestSchema = t.Object(
  { createDelegationRequests: t.Intersect([CreateDelegationRequestsSchema, t.Unknown()]) },
  { title: 'BatchCreateDelegationByAssessmentRequest' },
)

export const DelegationIdsSchema = t.Array(UUIDSchema, { minItems: 1, maxItems: 50 })

export const BatchDeleteDelegationByAssessmentRequestSchema = t.Object(
  { delegationIds: t.Intersect([DelegationIdsSchema, t.Unknown()]) },
  { title: 'BatchDeleteDelegationByAssessmentRequest' },
)

export const BatchDisassociateAssessmentReportEvidenceRequestSchema = t.Object(
  {
    evidenceFolderId: t.Intersect([UUIDSchema, t.Unknown()]),
    evidenceIds: t.Intersect([EvidenceIdsSchema, t.Unknown()]),
  },
  { title: 'BatchDisassociateAssessmentReportEvidenceRequest' },
)

export const ManualEvidenceListSchema = t.Array(ManualEvidenceSchema, { minItems: 1, maxItems: 50 })

export const BatchImportEvidenceToAssessmentControlRequestSchema = t.Object(
  { manualEvidence: t.Intersect([ManualEvidenceListSchema, t.Unknown()]) },
  { title: 'BatchImportEvidenceToAssessmentControlRequest' },
)

export const CreateAssessmentFrameworkControlSetsSchema = t.Array(
  CreateAssessmentFrameworkControlSetSchema,
  { minItems: 1 },
)

export const CreateAssessmentFrameworkRequestSchema = t.Object(
  {
    name: t.Intersect([FrameworkNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([FrameworkDescriptionSchema, t.Unknown()])),
    complianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    controlSets: t.Intersect([CreateAssessmentFrameworkControlSetsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateAssessmentFrameworkRequest' },
)

export const QueryStatementSchema = t.String({
  pattern: '\\(\\?s\\).*',
  minLength: 1,
  maxLength: 10000,
})

export const CreateAssessmentReportRequestSchema = t.Object(
  {
    name: t.Intersect([AssessmentReportNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([AssessmentReportDescriptionSchema, t.Unknown()])),
    queryStatement: t.Optional(t.Intersect([QueryStatementSchema, t.Unknown()])),
  },
  { title: 'CreateAssessmentReportRequest' },
)

export const CreateAssessmentRequestSchema = t.Object(
  {
    name: t.Intersect([AssessmentNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([AssessmentDescriptionSchema, t.Unknown()])),
    assessmentReportsDestination: t.Intersect([AssessmentReportsDestinationSchema, t.Unknown()]),
    scope: ScopeSchema,
    roles: t.Intersect([RolesSchema, t.Unknown()]),
    frameworkId: t.Intersect([UUIDSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateAssessmentRequest' },
)

export const CreateControlMappingSourcesSchema = t.Array(CreateControlMappingSourceSchema, {
  minItems: 1,
})

export const CreateControlRequestSchema = t.Object(
  {
    name: t.Intersect([ControlNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([ControlDescriptionSchema, t.Unknown()])),
    testingInformation: t.Optional(t.Intersect([TestingInformationSchema, t.Unknown()])),
    actionPlanTitle: t.Optional(t.Intersect([ActionPlanTitleSchema, t.Unknown()])),
    actionPlanInstructions: t.Optional(t.Intersect([ActionPlanInstructionsSchema, t.Unknown()])),
    controlMappingSources: t.Intersect([CreateControlMappingSourcesSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateControlRequest' },
)

export const DeleteAssessmentFrameworkRequestSchema = t.Object(
  {},
  { title: 'DeleteAssessmentFrameworkRequest' },
)

export const ShareRequestTypeSchema = t.UnionEnum(['SENT', 'RECEIVED'], { default: undefined })

export const DeleteAssessmentFrameworkShareRequestSchema = t.Object(
  {},
  { title: 'DeleteAssessmentFrameworkShareRequest' },
)

export const DeleteAssessmentReportRequestSchema = t.Object(
  {},
  { title: 'DeleteAssessmentReportRequest' },
)

export const DeleteAssessmentRequestSchema = t.Object({}, { title: 'DeleteAssessmentRequest' })

export const DeleteControlRequestSchema = t.Object({}, { title: 'DeleteControlRequest' })

export const DeregisterAccountRequestSchema = t.Object({}, { title: 'DeregisterAccountRequest' })

export const DeregisterOrganizationAdminAccountRequestSchema = t.Object(
  { adminAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])) },
  { title: 'DeregisterOrganizationAdminAccountRequest' },
)

export const DisassociateAssessmentReportEvidenceFolderRequestSchema = t.Object(
  { evidenceFolderId: t.Intersect([UUIDSchema, t.Unknown()]) },
  { title: 'DisassociateAssessmentReportEvidenceFolderRequest' },
)

export const EvidenceAttributeKeySchema = t.String({ pattern: '^[\\w\\W\\s\\S]*$', maxLength: 100 })

export const GetAccountStatusRequestSchema = t.Object({}, { title: 'GetAccountStatusRequest' })

export const GetAssessmentFrameworkRequestSchema = t.Object(
  {},
  { title: 'GetAssessmentFrameworkRequest' },
)

export const GetAssessmentReportUrlRequestSchema = t.Object(
  {},
  { title: 'GetAssessmentReportUrlRequest' },
)

export const GetAssessmentRequestSchema = t.Object({}, { title: 'GetAssessmentRequest' })

export const MaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
  description: 'Max results in the page.',
})

export const GetChangeLogsRequestSchema = t.Object({}, { title: 'GetChangeLogsRequest' })

export const GetControlRequestSchema = t.Object({}, { title: 'GetControlRequest' })

export const GetDelegationsRequestSchema = t.Object({}, { title: 'GetDelegationsRequest' })

export const GetEvidenceByEvidenceFolderRequestSchema = t.Object(
  {},
  { title: 'GetEvidenceByEvidenceFolderRequest' },
)

export const GetEvidenceFolderRequestSchema = t.Object({}, { title: 'GetEvidenceFolderRequest' })

export const GetEvidenceFoldersByAssessmentControlRequestSchema = t.Object(
  {},
  { title: 'GetEvidenceFoldersByAssessmentControlRequest' },
)

export const GetEvidenceFoldersByAssessmentRequestSchema = t.Object(
  {},
  { title: 'GetEvidenceFoldersByAssessmentRequest' },
)

export const GetEvidenceRequestSchema = t.Object({}, { title: 'GetEvidenceRequest' })

export const GetInsightsByAssessmentRequestSchema = t.Object(
  {},
  { title: 'GetInsightsByAssessmentRequest' },
)

export const GetInsightsRequestSchema = t.Object({}, { title: 'GetInsightsRequest' })

export const GetOrganizationAdminAccountRequestSchema = t.Object(
  {},
  { title: 'GetOrganizationAdminAccountRequest' },
)

export const GetServicesInScopeRequestSchema = t.Object({}, { title: 'GetServicesInScopeRequest' })

export const SettingAttributeSchema = t.UnionEnum(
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
)

export const GetSettingsRequestSchema = t.Object({}, { title: 'GetSettingsRequest' })

export const ListAssessmentControlInsightsByControlDomainRequestSchema = t.Object(
  {},
  { title: 'ListAssessmentControlInsightsByControlDomainRequest' },
)

export const ListAssessmentFrameworkShareRequestsRequestSchema = t.Object(
  {},
  { title: 'ListAssessmentFrameworkShareRequestsRequest' },
)

export const ListAssessmentFrameworksRequestSchema = t.Object(
  {},
  { title: 'ListAssessmentFrameworksRequest' },
)

export const ListAssessmentReportsRequestSchema = t.Object(
  {},
  { title: 'ListAssessmentReportsRequest' },
)

export const ListAssessmentsRequestSchema = t.Object({}, { title: 'ListAssessmentsRequest' })

export const ListControlDomainInsightsByAssessmentRequestSchema = t.Object(
  {},
  { title: 'ListControlDomainInsightsByAssessmentRequest' },
)

export const ListControlDomainInsightsRequestSchema = t.Object(
  {},
  { title: 'ListControlDomainInsightsRequest' },
)

export const ListControlInsightsByControlDomainRequestSchema = t.Object(
  {},
  { title: 'ListControlInsightsByControlDomainRequest' },
)

export const ListControlsRequestSchema = t.Object({}, { title: 'ListControlsRequest' })

export const ListKeywordsForDataSourceRequestSchema = t.Object(
  {},
  { title: 'ListKeywordsForDataSourceRequest' },
)

export const ListNotificationsRequestSchema = t.Object({}, { title: 'ListNotificationsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const RegisterAccountRequestSchema = t.Object(
  {
    kmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
    delegatedAdminAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { title: 'RegisterAccountRequest' },
)

export const RegisterOrganizationAdminAccountRequestSchema = t.Object(
  { adminAccountId: t.Intersect([AccountIdSchema, t.Unknown()]) },
  { title: 'RegisterOrganizationAdminAccountRequest' },
)

export const ShareRequestActionSchema = t.UnionEnum(['ACCEPT', 'DECLINE', 'REVOKE'], {
  default: undefined,
})

export const SnsArnSchema = t.String({
  pattern: '^arn:.*:sns:.*|NONE',
  minLength: 4,
  maxLength: 2048,
})

export const StartAssessmentFrameworkShareRequestSchema = t.Object(
  {
    destinationAccount: t.Intersect([AccountIdSchema, t.Unknown()]),
    destinationRegion: t.Intersect([RegionSchema, t.Unknown()]),
    comment: t.Optional(t.Intersect([ShareRequestCommentSchema, t.Unknown()])),
  },
  { title: 'StartAssessmentFrameworkShareRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAssessmentControlRequestSchema = t.Object(
  {
    controlStatus: t.Optional(t.Intersect([ControlStatusSchema, t.Unknown()])),
    commentBody: t.Optional(t.Intersect([ControlCommentBodySchema, t.Unknown()])),
  },
  { title: 'UpdateAssessmentControlRequest' },
)

export const UpdateAssessmentControlSetStatusRequestSchema = t.Object(
  {
    status: t.Intersect([ControlSetStatusSchema, t.Unknown()]),
    comment: t.Intersect([DelegationCommentSchema, t.Unknown()]),
  },
  { title: 'UpdateAssessmentControlSetStatusRequest' },
)

export const UpdateAssessmentFrameworkControlSetsSchema = t.Array(
  UpdateAssessmentFrameworkControlSetSchema,
  { minItems: 1 },
)

export const UpdateAssessmentFrameworkRequestSchema = t.Object(
  {
    name: t.Intersect([FrameworkNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([FrameworkDescriptionSchema, t.Unknown()])),
    complianceType: t.Optional(t.Intersect([ComplianceTypeSchema, t.Unknown()])),
    controlSets: t.Intersect([UpdateAssessmentFrameworkControlSetsSchema, t.Unknown()]),
  },
  { title: 'UpdateAssessmentFrameworkRequest' },
)

export const UpdateAssessmentFrameworkShareRequestSchema = t.Object(
  {
    requestType: t.Intersect([ShareRequestTypeSchema, t.Unknown()]),
    action: t.Intersect([ShareRequestActionSchema, t.Unknown()]),
  },
  { title: 'UpdateAssessmentFrameworkShareRequest' },
)

export const UpdateAssessmentRequestSchema = t.Object(
  {
    assessmentName: t.Optional(t.Intersect([AssessmentNameSchema, t.Unknown()])),
    assessmentDescription: t.Optional(t.Intersect([AssessmentDescriptionSchema, t.Unknown()])),
    scope: t.Intersect([ScopeSchema, t.Unknown()]),
    assessmentReportsDestination: t.Optional(
      t.Intersect([AssessmentReportsDestinationSchema, t.Unknown()]),
    ),
    roles: t.Optional(t.Intersect([RolesSchema, t.Unknown()])),
  },
  { title: 'UpdateAssessmentRequest' },
)

export const UpdateAssessmentStatusRequestSchema = t.Object(
  { status: t.Intersect([AssessmentStatusSchema, t.Unknown()]) },
  { title: 'UpdateAssessmentStatusRequest' },
)

export const UpdateControlRequestSchema = t.Object(
  {
    name: t.Intersect([ControlNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([ControlDescriptionSchema, t.Unknown()])),
    testingInformation: t.Optional(t.Intersect([TestingInformationSchema, t.Unknown()])),
    actionPlanTitle: t.Optional(t.Intersect([ActionPlanTitleSchema, t.Unknown()])),
    actionPlanInstructions: t.Optional(t.Intersect([ActionPlanInstructionsSchema, t.Unknown()])),
    controlMappingSources: t.Intersect([ControlMappingSourcesSchema, t.Unknown()]),
  },
  { title: 'UpdateControlRequest' },
)

export const UpdateSettingsRequestSchema = t.Object(
  {
    snsTopic: t.Optional(t.Intersect([SnsArnSchema, t.Unknown()])),
    defaultAssessmentReportsDestination: t.Optional(
      t.Intersect([AssessmentReportsDestinationSchema, t.Unknown()]),
    ),
    defaultProcessOwners: t.Optional(t.Intersect([RolesSchema, t.Unknown()])),
    kmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
    evidenceFinderEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    deregistrationPolicy: t.Optional(t.Intersect([DeregistrationPolicySchema, t.Unknown()])),
  },
  { title: 'UpdateSettingsRequest' },
)

export const ValidateAssessmentReportIntegrityRequestSchema = t.Object(
  { s3RelativePath: t.Intersect([S3UrlSchema, t.Unknown()]) },
  { title: 'ValidateAssessmentReportIntegrityRequest' },
)
