import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociateAssessmentReportEvidenceFolderResponseSchema = type({})

export type AssociateAssessmentReportEvidenceFolderResponse =
  typeof AssociateAssessmentReportEvidenceFolderResponseSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const UUIDSchema = type('string')
  .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type UUID = typeof UUIDSchema.infer

export const EvidenceIdsSchema = type(type(UUIDSchema).array()).and(type('0 <= unknown[] <= 50'))

export type EvidenceIds = typeof EvidenceIdsSchema.infer

export const ErrorCodeSchema = type('string')
  .and(/[0-9]{3}/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const AssessmentReportEvidenceErrorSchema = type({
  'evidenceId?': type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the evidence. '),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(' The error code that was returned. '),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(' The error message that was returned. '),
  ),
}).describe(
  ' An error entity for assessment report evidence errors. This is used to provide more meaningful errors than a simple string message. ',
)

export type AssessmentReportEvidenceError = typeof AssessmentReportEvidenceErrorSchema.infer

export const AssessmentReportEvidenceErrorsSchema = type(
  AssessmentReportEvidenceErrorSchema,
).array()

export type AssessmentReportEvidenceErrors = typeof AssessmentReportEvidenceErrorsSchema.infer

export const BatchAssociateAssessmentReportEvidenceResponseSchema = type({
  'evidenceIds?': type(EvidenceIdsSchema).and(
    type('unknown').describe(' The list of evidence identifiers. '),
  ),
  'errors?': type(AssessmentReportEvidenceErrorsSchema).and(
    type('unknown').describe(
      ' A list of errors that the <code>BatchAssociateAssessmentReportEvidence</code> API returned. ',
    ),
  ),
})

export type BatchAssociateAssessmentReportEvidenceResponse =
  typeof BatchAssociateAssessmentReportEvidenceResponseSchema.infer

export const AssessmentNameSchema = type('string')
  .and(/^[^\\]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type AssessmentName = typeof AssessmentNameSchema.infer

export const DelegationStatusSchema = type("'IN_PROGRESS' | 'UNDER_REVIEW' | 'COMPLETE'")

export type DelegationStatus = typeof DelegationStatusSchema.infer

export const IamArnSchema = type('string')
  .and(/^arn:.*:iam:.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IamArn = typeof IamArnSchema.infer

export const RoleTypeSchema = type("'PROCESS_OWNER' | 'RESOURCE_OWNER'")

export type RoleType = typeof RoleTypeSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ControlSetIdSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type ControlSetId = typeof ControlSetIdSchema.infer

export const DelegationCommentSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))

export type DelegationComment = typeof DelegationCommentSchema.infer

export const CreatedBySchema = type('string')
  .and(/^[a-zA-Z0-9\s-_()\[\]]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type CreatedBy = typeof CreatedBySchema.infer

export const DelegationSchema = type({
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the delegation. '),
  ),
  'assessmentName?': type(AssessmentNameSchema).and(
    type('unknown').describe(" The name of the assessment that's associated with the delegation. "),
  ),
  'assessmentId?': type(UUIDSchema).and(
    type('unknown').describe(
      " The identifier for the assessment that's associated with the delegation. ",
    ),
  ),
  'status?': type(DelegationStatusSchema).and(
    type('unknown').describe(' The status of the delegation. '),
  ),
  'roleArn?': type(IamArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the IAM role. '),
  ),
  'roleType?': type(RoleTypeSchema).and(
    type('unknown').describe(
      '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
    ),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(' Specifies when the delegation was created. '),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe(' Specifies when the delegation was last updated. '),
  ),
  'controlSetId?': type(ControlSetIdSchema).and(
    type('unknown').describe(
      " The identifier for the control set that's associated with the delegation. ",
    ),
  ),
  'comment?': type(DelegationCommentSchema).and(
    type('unknown').describe(" The comment that's related to the delegation. "),
  ),
  'createdBy?': type(CreatedBySchema).and(
    type('unknown').describe(' The user or role that created the delegation. '),
  ),
}).describe(' The assignment of a control set to a delegate for review. ')

export type Delegation = typeof DelegationSchema.infer

export const DelegationsSchema = type(DelegationSchema).array()

export type Delegations = typeof DelegationsSchema.infer

export const CreateDelegationRequestSchema = type({
  'comment?': type(DelegationCommentSchema).and(
    type('unknown').describe(" A comment that's related to the delegation request. "),
  ),
  'controlSetId?': type(ControlSetIdSchema).and(
    type('unknown').describe(' The unique identifier for the control set. '),
  ),
  'roleArn?': type(IamArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the IAM role. '),
  ),
  'roleType?': type(RoleTypeSchema).and(
    type('unknown').describe(
      '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
    ),
  ),
}).describe(
  " A collection of attributes that's used to create a delegation for an assessment in Audit Manager. ",
)

export type CreateDelegationRequest = typeof CreateDelegationRequestSchema.infer

export const BatchCreateDelegationByAssessmentErrorSchema = type({
  'createDelegationRequest?': type(CreateDelegationRequestSchema).and(
    type('unknown').describe(' The API request to batch create delegations in Audit Manager. '),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      ' The error code that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      ' The error message that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
    ),
  ),
}).describe(
  ' An error entity for the <code>BatchCreateDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
)

export type BatchCreateDelegationByAssessmentError =
  typeof BatchCreateDelegationByAssessmentErrorSchema.infer

export const BatchCreateDelegationByAssessmentErrorsSchema = type(
  BatchCreateDelegationByAssessmentErrorSchema,
).array()

export type BatchCreateDelegationByAssessmentErrors =
  typeof BatchCreateDelegationByAssessmentErrorsSchema.infer

export const BatchCreateDelegationByAssessmentResponseSchema = type({
  'delegations?': type(DelegationsSchema).and(
    type('unknown').describe(' The delegations that are associated with the assessment. '),
  ),
  'errors?': type(BatchCreateDelegationByAssessmentErrorsSchema).and(
    type('unknown').describe(
      ' A list of errors that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
    ),
  ),
})

export type BatchCreateDelegationByAssessmentResponse =
  typeof BatchCreateDelegationByAssessmentResponseSchema.infer

export const BatchDeleteDelegationByAssessmentErrorSchema = type({
  'delegationId?': type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the delegation. '),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      ' The error code that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      ' The error message that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
    ),
  ),
}).describe(
  ' An error entity for the <code>BatchDeleteDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
)

export type BatchDeleteDelegationByAssessmentError =
  typeof BatchDeleteDelegationByAssessmentErrorSchema.infer

export const BatchDeleteDelegationByAssessmentErrorsSchema = type(
  BatchDeleteDelegationByAssessmentErrorSchema,
).array()

export type BatchDeleteDelegationByAssessmentErrors =
  typeof BatchDeleteDelegationByAssessmentErrorsSchema.infer

export const BatchDeleteDelegationByAssessmentResponseSchema = type({
  'errors?': type(BatchDeleteDelegationByAssessmentErrorsSchema).and(
    type('unknown').describe(
      ' A list of errors that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
    ),
  ),
})

export type BatchDeleteDelegationByAssessmentResponse =
  typeof BatchDeleteDelegationByAssessmentResponseSchema.infer

export const BatchDisassociateAssessmentReportEvidenceResponseSchema = type({
  'evidenceIds?': type(EvidenceIdsSchema).and(
    type('unknown').describe(' The identifier for the evidence. '),
  ),
  'errors?': type(AssessmentReportEvidenceErrorsSchema).and(
    type('unknown').describe(
      ' A list of errors that the <code>BatchDisassociateAssessmentReportEvidence</code> API returned. ',
    ),
  ),
})

export type BatchDisassociateAssessmentReportEvidenceResponse =
  typeof BatchDisassociateAssessmentReportEvidenceResponseSchema.infer

export const S3UrlSchema = type('string')
  .and(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Url = typeof S3UrlSchema.infer

export const ManualEvidenceSchema = type({
  's3ResourcePath?': type(S3UrlSchema).and(
    type('unknown').describe(' The Amazon S3 URL that points to a manual evidence object. '),
  ),
}).describe(" Evidence that's uploaded to Audit Manager manually. ")

export type ManualEvidence = typeof ManualEvidenceSchema.infer

export const BatchImportEvidenceToAssessmentControlErrorSchema = type({
  'manualEvidence?': type(ManualEvidenceSchema).and(
    type('unknown').describe(
      " Manual evidence that can't be collected automatically by Audit Manager. ",
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      ' The error code that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      ' The error message that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
    ),
  ),
}).describe(
  ' An error entity for the <code>BatchImportEvidenceToAssessmentControl</code> API. This is used to provide more meaningful errors than a simple string message. ',
)

export type BatchImportEvidenceToAssessmentControlError =
  typeof BatchImportEvidenceToAssessmentControlErrorSchema.infer

export const BatchImportEvidenceToAssessmentControlErrorsSchema = type(
  BatchImportEvidenceToAssessmentControlErrorSchema,
).array()

export type BatchImportEvidenceToAssessmentControlErrors =
  typeof BatchImportEvidenceToAssessmentControlErrorsSchema.infer

export const BatchImportEvidenceToAssessmentControlResponseSchema = type({
  'errors?': type(BatchImportEvidenceToAssessmentControlErrorsSchema).and(
    type('unknown').describe(
      ' A list of errors that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
    ),
  ),
})

export type BatchImportEvidenceToAssessmentControlResponse =
  typeof BatchImportEvidenceToAssessmentControlResponseSchema.infer

export const AuditManagerArnSchema = type('string')
  .and(/^arn:.*:auditmanager:.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AuditManagerArn = typeof AuditManagerArnSchema.infer

export const AccountIdSchema = type('string')
  .and(/^[0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const EmailAddressSchema = type('string')
  .and(/^.*@.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))

export type EmailAddress = typeof EmailAddressSchema.infer

export const AccountNameSchema = type('string')
  .and(/^[\u0020-\u007E]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type AccountName = typeof AccountNameSchema.infer

export const AWSAccountSchema = type({
  'id?': type(AccountIdSchema).and(
    type('unknown').describe(' The identifier for the Amazon Web Services account. '),
  ),
  'emailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      " The email address that's associated with the Amazon Web Services account. ",
    ),
  ),
  'name?': type(AccountNameSchema).and(
    type('unknown').describe(' The name of the Amazon Web Services account. '),
  ),
}).describe(
  ' The wrapper of Amazon Web Services account details, such as account ID or email address. ',
)

export type AWSAccount = typeof AWSAccountSchema.infer

export const AssessmentDescriptionSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type AssessmentDescription = typeof AssessmentDescriptionSchema.infer

export const ComplianceTypeSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ComplianceType = typeof ComplianceTypeSchema.infer

export const AssessmentStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type AssessmentStatus = typeof AssessmentStatusSchema.infer

export const AssessmentReportDestinationTypeSchema = type("'S3'")

export type AssessmentReportDestinationType = typeof AssessmentReportDestinationTypeSchema.infer

export const AssessmentReportsDestinationSchema = type({
  'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
    type('unknown').describe(' The destination type, such as Amazon S3. '),
  ),
  'destination?': type(S3UrlSchema).and(
    type('unknown').describe(' The destination of the assessment report. '),
  ),
}).describe(' The location where Audit Manager saves assessment reports for the given assessment. ')

export type AssessmentReportsDestination = typeof AssessmentReportsDestinationSchema.infer

export const AWSAccountsSchema = type(AWSAccountSchema).array()

export type AWSAccounts = typeof AWSAccountsSchema.infer

export const AWSServiceNameSchema = type('string')
  .and(/^[a-zA-Z0-9-\s().]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type AWSServiceName = typeof AWSServiceNameSchema.infer

export const AWSServiceSchema = type({
  'serviceName?': type(AWSServiceNameSchema).and(
    type('unknown').describe(' The name of the Amazon Web Service. '),
  ),
}).describe(
  '<p> An Amazon Web Service such as Amazon S3 or CloudTrail. </p> <p>For an example of how to find an Amazon Web Service name and how to define it in your assessment scope, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_2">Finding an Amazon Web Service name to use in your assessment scope</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_3">Defining an Amazon Web Service name in your assessment scope</a> </p> </li> </ul>',
)

export type AWSService = typeof AWSServiceSchema.infer

export const AWSServicesSchema = type(AWSServiceSchema).array()

export type AWSServices = typeof AWSServicesSchema.infer

export const ScopeSchema = type({
  'awsAccounts?': type(AWSAccountsSchema).and(
    type('unknown').describe(
      ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
    ),
  ),
  'awsServices?': type(AWSServicesSchema).and(
    type('unknown').describe(
      ' The Amazon Web Services services that are included in the scope of the assessment. ',
    ),
  ),
}).describe(
  ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
)

export type Scope = typeof ScopeSchema.infer

export const RoleSchema = type({
  roleType: type(RoleTypeSchema).and(
    type('unknown').describe(
      '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
    ),
  ),
  roleArn: type(IamArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the IAM role. '),
  ),
}).describe(
  ' The wrapper that contains the Audit Manager role information of the current user. This includes the role type and IAM Amazon Resource Name (ARN). ',
)

export type Role = typeof RoleSchema.infer

export const RolesSchema = type(RoleSchema).array()

export type Roles = typeof RolesSchema.infer

export const AssessmentMetadataSchema = type({
  'name?': type(AssessmentNameSchema).and(
    type('unknown').describe(' The name of the assessment. '),
  ),
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the assessment. '),
  ),
  'description?': type(AssessmentDescriptionSchema).and(
    type('unknown').describe(' The description of the assessment. '),
  ),
  'complianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      " The name of the compliance standard that's related to the assessment, such as PCI-DSS. ",
    ),
  ),
  'status?': type(AssessmentStatusSchema).and(
    type('unknown').describe(' The overall status of the assessment. '),
  ),
  'assessmentReportsDestination?': type(AssessmentReportsDestinationSchema).and(
    type('unknown').describe(
      ' The destination that evidence reports are stored in for the assessment. ',
    ),
  ),
  'scope?': type(ScopeSchema).and(
    type('unknown').describe(
      ' The wrapper of Amazon Web Services accounts and services that are in scope for the assessment. ',
    ),
  ),
  'roles?': type(RolesSchema).and(
    type('unknown').describe(' The roles that are associated with the assessment. '),
  ),
  'delegations?': type(DelegationsSchema).and(
    type('unknown').describe(' The delegations that are associated with the assessment. '),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(' Specifies when the assessment was created. '),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe(' The time of the most recent update. '),
  ),
}).describe(" The metadata that's associated with the specified assessment. ")

export type AssessmentMetadata = typeof AssessmentMetadataSchema.infer

export const AssessmentFrameworkDescriptionSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type AssessmentFrameworkDescription = typeof AssessmentFrameworkDescriptionSchema.infer

export const FilenameSchema = type('string')
  .and(/^[\w,\s-]+\.[A-Za-z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Filename = typeof FilenameSchema.infer

export const FrameworkMetadataSchema = type({
  'name?': type(AssessmentNameSchema).and(type('unknown').describe(' The name of the framework. ')),
  'description?': type(AssessmentFrameworkDescriptionSchema).and(
    type('unknown').describe(' The description of the framework. '),
  ),
  'logo?': type(FilenameSchema).and(
    type('unknown').describe(" The logo that's associated with the framework. "),
  ),
  'complianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      " The compliance standard that's associated with the framework. For example, this could be PCI DSS or HIPAA. ",
    ),
  ),
}).describe(' The metadata of a framework, such as the name, ID, or description. ')

export type FrameworkMetadata = typeof FrameworkMetadataSchema.infer

export const NonEmptyStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const ControlSetStatusSchema = type("'ACTIVE' | 'UNDER_REVIEW' | 'REVIEWED'")

export type ControlSetStatus = typeof ControlSetStatusSchema.infer

export const ControlNameSchema = type('string')
  .and(/^[^\\]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type ControlName = typeof ControlNameSchema.infer

export const ControlDescriptionSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ControlDescription = typeof ControlDescriptionSchema.infer

export const ControlStatusSchema = type("'UNDER_REVIEW' | 'REVIEWED' | 'INACTIVE'")

export type ControlStatus = typeof ControlStatusSchema.infer

export const ControlResponseSchema = type("'MANUAL' | 'AUTOMATE' | 'DEFER' | 'IGNORE'")

export type ControlResponse = typeof ControlResponseSchema.infer

export const UsernameSchema = type('string')
  .and(/^[a-zA-Z0-9-_()\s\+=,.@]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Username = typeof UsernameSchema.infer

export const ControlCommentBodySchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type ControlCommentBody = typeof ControlCommentBodySchema.infer

export const ControlCommentSchema = type({
  'authorName?': type(UsernameSchema).and(
    type('unknown').describe(' The name of the user who authored the comment. '),
  ),
  'commentBody?': type(ControlCommentBodySchema).and(
    type('unknown').describe(' The body text of a control comment. '),
  ),
  'postedDate?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the comment was posted. '),
  ),
}).describe(
  " A comment that's posted by a user on a control. This includes the author's name, the comment text, and a timestamp. ",
)

export type ControlComment = typeof ControlCommentSchema.infer

export const ControlCommentsSchema = type(ControlCommentSchema).array()

export type ControlComments = typeof ControlCommentsSchema.infer

export const EvidenceSourcesSchema = type(NonEmptyStringSchema).array()

export type EvidenceSources = typeof EvidenceSourcesSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const AssessmentControlSchema = type({
  'id?': type(UUIDSchema).and(type('unknown').describe(' The identifier for the control. ')),
  'name?': type(ControlNameSchema).and(type('unknown').describe(' The name of the control. ')),
  'description?': type(ControlDescriptionSchema).and(
    type('unknown').describe(' The description of the control. '),
  ),
  'status?': type(ControlStatusSchema).and(
    type('unknown').describe(' The status of the control. '),
  ),
  'response?': type(ControlResponseSchema).and(
    type('unknown').describe(' The response of the control. '),
  ),
  'comments?': type(ControlCommentsSchema).and(
    type('unknown').describe(" The list of comments that's attached to the control. "),
  ),
  'evidenceSources?': type(EvidenceSourcesSchema).and(
    type('unknown').describe(' The list of data sources for the evidence. '),
  ),
  'evidenceCount?': type(IntegerSchema).and(
    type('unknown').describe(" The amount of evidence that's collected for the control. "),
  ),
  'assessmentReportEvidenceCount?': type(IntegerSchema).and(
    type('unknown').describe(' The amount of evidence in the assessment report. '),
  ),
}).describe(
  ' The control entity that represents a standard control or a custom control in an Audit Manager assessment. ',
)

export type AssessmentControl = typeof AssessmentControlSchema.infer

export const AssessmentControlsSchema = type(AssessmentControlSchema).array()

export type AssessmentControls = typeof AssessmentControlsSchema.infer

export const AssessmentControlSetSchema = type({
  'id?': type(ControlSetIdSchema).and(
    type('unknown').describe(
      ' The identifier of the control set in the assessment. This is the control set name in a plain string format. ',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The description for the control set. '),
  ),
  'status?': type(ControlSetStatusSchema).and(
    type('unknown').describe(' The current status of the control set. '),
  ),
  'roles?': type(RolesSchema).and(
    type('unknown').describe(' The roles that are associated with the control set. '),
  ),
  'controls?': type(AssessmentControlsSchema).and(
    type('unknown').describe(" The list of controls that's contained with the control set. "),
  ),
  'delegations?': type(DelegationsSchema).and(
    type('unknown').describe(' The delegations that are associated with the control set. '),
  ),
  'systemEvidenceCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The total number of evidence objects that are retrieved automatically for the control set. ',
    ),
  ),
  'manualEvidenceCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The total number of evidence objects that are uploaded manually to the control set. ',
    ),
  ),
}).describe(' Represents a set of controls in an Audit Manager assessment. ')

export type AssessmentControlSet = typeof AssessmentControlSetSchema.infer

export const AssessmentControlSetsSchema = type(AssessmentControlSetSchema).array()

export type AssessmentControlSets = typeof AssessmentControlSetsSchema.infer

export const AssessmentFrameworkSchema = type({
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the framework. '),
  ),
  'arn?': type(AuditManagerArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the framework. '),
  ),
  'metadata?': FrameworkMetadataSchema,
  'controlSets?': type(AssessmentControlSetsSchema).and(
    type('unknown').describe(' The control sets that are associated with the framework. '),
  ),
}).describe(
  ' The file used to structure and automate Audit Manager assessments for a given compliance standard. ',
)

export type AssessmentFramework = typeof AssessmentFrameworkSchema.infer

export const TagValueSchema = type('string')
  .and(/.{0,255}/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const AssessmentSchema = type({
  'arn?': type(AuditManagerArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the assessment. '),
  ),
  'awsAccount?': type(AWSAccountSchema).and(
    type('unknown').describe(
      " The Amazon Web Services account that's associated with the assessment. ",
    ),
  ),
  'metadata?': type(AssessmentMetadataSchema).and(
    type('unknown').describe(' The metadata for the assessment. '),
  ),
  'framework?': type(AssessmentFrameworkSchema).and(
    type('unknown').describe(' The framework that the assessment was created from. '),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(' The tags that are associated with the assessment. '),
  ),
}).describe(
  ' An entity that defines the scope of audit evidence collected by Audit Manager. An Audit Manager assessment is an implementation of an Audit Manager framework. ',
)

export type Assessment = typeof AssessmentSchema.infer

export const CreateAssessmentResponseSchema = type({ 'assessment?': AssessmentSchema })

export type CreateAssessmentResponse = typeof CreateAssessmentResponseSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const FrameworkNameSchema = type('string')
  .and(/^[^\\]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type FrameworkName = typeof FrameworkNameSchema.infer

export const FrameworkTypeSchema = type("'Standard' | 'Custom'")

export type FrameworkType = typeof FrameworkTypeSchema.infer

export const FrameworkDescriptionSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type FrameworkDescription = typeof FrameworkDescriptionSchema.infer

export const ControlSourcesSchema = type('string')
  .and(/^[a-zA-Z_0-9-\s.,]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ControlSources = typeof ControlSourcesSchema.infer

export const ControlSetNameSchema = type('string')
  .and(/^[^\\\_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type ControlSetName = typeof ControlSetNameSchema.infer

export const ControlTypeSchema = type("'Standard' | 'Custom'")

export type ControlType = typeof ControlTypeSchema.infer

export const TestingInformationSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type TestingInformation = typeof TestingInformationSchema.infer

export const ActionPlanTitleSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type ActionPlanTitle = typeof ActionPlanTitleSchema.infer

export const ActionPlanInstructionsSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ActionPlanInstructions = typeof ActionPlanInstructionsSchema.infer

export const SourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SourceName = typeof SourceNameSchema.infer

export const SourceDescriptionSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type SourceDescription = typeof SourceDescriptionSchema.infer

export const SourceSetUpOptionSchema = type(
  "'System_Controls_Mapping' | 'Procedural_Controls_Mapping'",
)

export type SourceSetUpOption = typeof SourceSetUpOptionSchema.infer

export const SourceTypeSchema = type(
  "'AWS_Cloudtrail' | 'AWS_Config' | 'AWS_Security_Hub' | 'AWS_API_Call' | 'MANUAL'",
)

export type SourceType = typeof SourceTypeSchema.infer

export const KeywordInputTypeSchema = type("'SELECT_FROM_LIST'")

export type KeywordInputType = typeof KeywordInputTypeSchema.infer

export const KeywordValueSchema = type('string')
  .and(/^[a-zA-Z_0-9-\s().]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type KeywordValue = typeof KeywordValueSchema.infer

export const SourceKeywordSchema = type({
  'keywordInputType?': type(KeywordInputTypeSchema).and(
    type('unknown').describe(' The input method for the keyword. '),
  ),
  'keywordValue?': type(KeywordValueSchema).and(
    type('unknown').describe(
      '<p> The value of the keyword that\'s used when mapping a control data source. For example, this can be a CloudTrail event name, a rule name for Config, a Security Hub control, or the name of an Amazon Web Services API call. </p> <p>If you’re mapping a data source to a rule in Config, the <code>keywordValue</code> that you specify depends on the type of rule:</p> <ul> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">managed rules</a>, you can use the rule identifier as the <code>keywordValue</code>. You can find the rule identifier from the <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">list of Config managed rules</a>.</p> <ul> <li> <p>Managed rule name: <a href="https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-acl-prohibited.html">s3-bucket-acl-prohibited</a> </p> <p> <code>keywordValue</code>: <code>S3_BUCKET_ACL_PROHIBITED</code> </p> </li> </ul> </li> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html">custom rules</a>, you form the <code>keywordValue</code> by adding the <code>Custom_</code> prefix to the rule name. This prefix distinguishes the rule from a managed rule.</p> <ul> <li> <p>Custom rule name: my-custom-config-rule</p> <p> <code>keywordValue</code>: <code>Custom_my-custom-config-rule</code> </p> </li> </ul> </li> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/service-linked-awsconfig-rules.html">service-linked rules</a>, you form the <code>keywordValue</code> by adding the <code>Custom_</code> prefix to the rule name. In addition, you remove the suffix ID that appears at the end of the rule name.</p> <ul> <li> <p>Service-linked rule name: CustomRuleForAccount-conformance-pack-szsm1uv0w</p> <p> <code>keywordValue</code>: <code>Custom_CustomRuleForAccount-conformance-pack</code> </p> </li> <li> <p>Service-linked rule name: OrgConfigRule-s3-bucket-versioning-enabled-dbgzf8ba</p> <p> <code>keywordValue</code>: <code>Custom_OrgConfigRule-s3-bucket-versioning-enabled</code> </p> </li> </ul> </li> </ul>',
    ),
  ),
}).describe(
  '<p> The keyword to search for in CloudTrail logs, Config rules, Security Hub checks, and Amazon Web Services API names. </p> <p> To learn more about the supported keywords that you can use when mapping a control data source, see the following pages in the <i>Audit Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-ash.html">Config rules supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-config.html">Security Hub controls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-api.html">API calls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-cloudtrail.html">CloudTrail event names supported by Audit Manager</a> </p> </li> </ul>',
)

export type SourceKeyword = typeof SourceKeywordSchema.infer

export const SourceFrequencySchema = type("'DAILY' | 'WEEKLY' | 'MONTHLY'")

export type SourceFrequency = typeof SourceFrequencySchema.infer

export const TroubleshootingTextSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type TroubleshootingText = typeof TroubleshootingTextSchema.infer

export const ControlMappingSourceSchema = type({
  'sourceId?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the source. '),
  ),
  'sourceName?': type(SourceNameSchema).and(type('unknown').describe(' The name of the source. ')),
  'sourceDescription?': type(SourceDescriptionSchema).and(
    type('unknown').describe(' The description of the source. '),
  ),
  'sourceSetUpOption?': type(SourceSetUpOptionSchema).and(
    type('unknown').describe(
      ' The setup option for the data source. This option reflects if the evidence collection is automated or manual. ',
    ),
  ),
  'sourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      ' Specifies one of the five data source types for evidence collection. ',
    ),
  ),
  'sourceKeyword?': SourceKeywordSchema,
  'sourceFrequency?': type(SourceFrequencySchema).and(
    type('unknown').describe(
      ' The frequency of evidence collection for the control mapping source. ',
    ),
  ),
  'troubleshootingText?': type(TroubleshootingTextSchema).and(
    type('unknown').describe(' The instructions for troubleshooting the control. '),
  ),
}).describe(
  ' The data source that determines where Audit Manager collects evidence from for the control. ',
)

export type ControlMappingSource = typeof ControlMappingSourceSchema.infer

export const ControlMappingSourcesSchema = type(type(ControlMappingSourceSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ControlMappingSources = typeof ControlMappingSourcesSchema.infer

export const LastUpdatedBySchema = type('string')
  .and(/^[a-zA-Z0-9\s-_()\[\]]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type LastUpdatedBy = typeof LastUpdatedBySchema.infer

export const ControlSchema = type({
  'arn?': type(AuditManagerArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the control. '),
  ),
  'id?': type(UUIDSchema).and(type('unknown').describe(' The unique identifier for the control. ')),
  'type?': type(ControlTypeSchema).and(
    type('unknown').describe(
      ' The type of control, such as a custom control or a standard control. ',
    ),
  ),
  'name?': type(ControlNameSchema).and(type('unknown').describe(' The name of the control. ')),
  'description?': type(ControlDescriptionSchema).and(
    type('unknown').describe(' The description of the control. '),
  ),
  'testingInformation?': type(TestingInformationSchema).and(
    type('unknown').describe(
      ' The steps that you should follow to determine if the control has been satisfied. ',
    ),
  ),
  'actionPlanTitle?': type(ActionPlanTitleSchema).and(
    type('unknown').describe(' The title of the action plan for remediating the control. '),
  ),
  'actionPlanInstructions?': type(ActionPlanInstructionsSchema).and(
    type('unknown').describe(
      " The recommended actions to carry out if the control isn't fulfilled. ",
    ),
  ),
  'controlSources?': type(ControlSourcesSchema).and(
    type('unknown').describe(
      ' The data source types that determine where Audit Manager collects evidence from for the control. ',
    ),
  ),
  'controlMappingSources?': type(ControlMappingSourcesSchema).and(
    type('unknown').describe(' The data mapping sources for the control. '),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the control was created. '),
  ),
  'lastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the control was most recently updated. '),
  ),
  'createdBy?': type(CreatedBySchema).and(
    type('unknown').describe(' The user or role that created the control. '),
  ),
  'lastUpdatedBy?': type(LastUpdatedBySchema).and(
    type('unknown').describe(' The user or role that most recently updated the control. '),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(' The tags associated with the control. '),
  ),
}).describe(' A control in Audit Manager. ')

export type Control = typeof ControlSchema.infer

export const ControlsSchema = type(type(ControlSchema).array()).and(type('unknown[] >= 1'))

export type Controls = typeof ControlsSchema.infer

export const ControlSetSchema = type({
  'id?': type(UUIDSchema).and(
    type('unknown').describe(
      ' The identifier of the control set in the assessment. This is the control set name in a plain string format. ',
    ),
  ),
  'name?': type(ControlSetNameSchema).and(
    type('unknown').describe(' The name of the control set. '),
  ),
  'controls?': type(ControlsSchema).and(
    type('unknown').describe(' The list of controls within the control set. '),
  ),
}).describe(' A set of controls in Audit Manager. ')

export type ControlSet = typeof ControlSetSchema.infer

export const ControlSetsSchema = type(type(ControlSetSchema).array()).and(type('unknown[] >= 1'))

export type ControlSets = typeof ControlSetsSchema.infer

export const FrameworkSchema = type({
  'arn?': type(AuditManagerArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the framework. '),
  ),
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the framework. '),
  ),
  'name?': type(FrameworkNameSchema).and(type('unknown').describe(' The name of the framework. ')),
  'type?': type(FrameworkTypeSchema).and(
    type('unknown').describe(
      ' The framework type, such as a custom framework or a standard framework. ',
    ),
  ),
  'complianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
    ),
  ),
  'description?': type(FrameworkDescriptionSchema).and(
    type('unknown').describe(' The description of the framework. '),
  ),
  'logo?': type(FilenameSchema).and(
    type('unknown').describe(" The logo that's associated with the framework. "),
  ),
  'controlSources?': type(ControlSourcesSchema).and(
    type('unknown').describe(
      ' The sources that Audit Manager collects evidence from for the control. ',
    ),
  ),
  'controlSets?': type(ControlSetsSchema).and(
    type('unknown').describe(' The control sets that are associated with the framework. '),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the framework was created. '),
  ),
  'lastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the framework was most recently updated. '),
  ),
  'createdBy?': type(CreatedBySchema).and(
    type('unknown').describe(' The user or role that created the framework. '),
  ),
  'lastUpdatedBy?': type(LastUpdatedBySchema).and(
    type('unknown').describe(' The user or role that most recently updated the framework. '),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(' The tags that are associated with the framework. '),
  ),
}).describe(
  " The file that's used to structure and automate Audit Manager assessments for a given compliance standard. ",
)

export type Framework = typeof FrameworkSchema.infer

export const CreateAssessmentFrameworkResponseSchema = type({
  'framework?': type(FrameworkSchema).and(
    type('unknown').describe(
      ' The name of the new framework that the <code>CreateAssessmentFramework</code> API returned. ',
    ),
  ),
})

export type CreateAssessmentFrameworkResponse = typeof CreateAssessmentFrameworkResponseSchema.infer

export const CreateAssessmentFrameworkControlSchema = type({
  id: type(UUIDSchema).and(type('unknown').describe(' The unique identifier of the control. ')),
}).describe(
  ' The control entity attributes that uniquely identify an existing control to be added to a framework in Audit Manager. ',
)

export type CreateAssessmentFrameworkControl = typeof CreateAssessmentFrameworkControlSchema.infer

export const CreateAssessmentFrameworkControlsSchema = type(
  type(CreateAssessmentFrameworkControlSchema).array(),
).and(type('unknown[] >= 1'))

export type CreateAssessmentFrameworkControls = typeof CreateAssessmentFrameworkControlsSchema.infer

export const CreateAssessmentFrameworkControlSetSchema = type({
  name: type(ControlSetNameSchema).and(type('unknown').describe(' The name of the control set. ')),
  'controls?': type(CreateAssessmentFrameworkControlsSchema).and(
    type('unknown').describe(
      " The list of controls within the control set. This doesn't contain the control set ID. ",
    ),
  ),
}).describe(
  " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
)

export type CreateAssessmentFrameworkControlSet =
  typeof CreateAssessmentFrameworkControlSetSchema.infer

export const AssessmentReportNameSchema = type('string')
  .and(/^[a-zA-Z0-9-_\.]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type AssessmentReportName = typeof AssessmentReportNameSchema.infer

export const AssessmentReportDescriptionSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type AssessmentReportDescription = typeof AssessmentReportDescriptionSchema.infer

export const AssessmentReportStatusSchema = type("'COMPLETE' | 'IN_PROGRESS' | 'FAILED'")

export type AssessmentReportStatus = typeof AssessmentReportStatusSchema.infer

export const AssessmentReportSchema = type({
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the assessment report. '),
  ),
  'name?': type(AssessmentReportNameSchema).and(
    type('unknown').describe(" The name that's given to the assessment report. "),
  ),
  'description?': type(AssessmentReportDescriptionSchema).and(
    type('unknown').describe(' The description of the specified assessment report. '),
  ),
  'awsAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(' The identifier for the specified Amazon Web Services account. '),
  ),
  'assessmentId?': type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the specified assessment. '),
  ),
  'assessmentName?': type(AssessmentNameSchema).and(
    type('unknown').describe(' The name of the associated assessment. '),
  ),
  'author?': type(UsernameSchema).and(
    type('unknown').describe(' The name of the user who created the assessment report. '),
  ),
  'status?': type(AssessmentReportStatusSchema).and(
    type('unknown').describe(' The current status of the specified assessment report. '),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(' Specifies when the assessment report was created. '),
  ),
}).describe(
  " A finalized document that's generated from an Audit Manager assessment. These reports summarize the relevant evidence that was collected for your audit, and link to the relevant evidence folders. These evidence folders are named and organized according to the controls that are specified in your assessment. ",
)

export type AssessmentReport = typeof AssessmentReportSchema.infer

export const CreateAssessmentReportResponseSchema = type({
  'assessmentReport?': type(AssessmentReportSchema).and(
    type('unknown').describe(
      ' The new assessment report that the <code>CreateAssessmentReport</code> API returned. ',
    ),
  ),
})

export type CreateAssessmentReportResponse = typeof CreateAssessmentReportResponseSchema.infer

export const CreateControlResponseSchema = type({
  'control?': type(ControlSchema).and(
    type('unknown').describe(' The new control that the <code>CreateControl</code> API returned. '),
  ),
})

export type CreateControlResponse = typeof CreateControlResponseSchema.infer

export const CreateControlMappingSourceSchema = type({
  'sourceName?': type(SourceNameSchema).and(
    type('unknown').describe(' The name of the control mapping data source. '),
  ),
  'sourceDescription?': type(SourceDescriptionSchema).and(
    type('unknown').describe(
      ' The description of the data source that determines where Audit Manager collects evidence from for the control. ',
    ),
  ),
  'sourceSetUpOption?': type(SourceSetUpOptionSchema).and(
    type('unknown').describe(
      ' The setup option for the data source, which reflects if the evidence collection is automated or manual. ',
    ),
  ),
  'sourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      ' Specifies one of the five types of data sources for evidence collection. ',
    ),
  ),
  'sourceKeyword?': SourceKeywordSchema,
  'sourceFrequency?': type(SourceFrequencySchema).and(
    type('unknown').describe(
      ' The frequency of evidence collection for the control mapping source. ',
    ),
  ),
  'troubleshootingText?': type(TroubleshootingTextSchema).and(
    type('unknown').describe(' The instructions for troubleshooting the control. '),
  ),
}).describe(
  " The control mapping fields that represent the source for evidence collection, along with related parameters and metadata. This doesn't contain <code>mappingID</code>. ",
)

export type CreateControlMappingSource = typeof CreateControlMappingSourceSchema.infer

export const DeleteAssessmentResponseSchema = type({})

export type DeleteAssessmentResponse = typeof DeleteAssessmentResponseSchema.infer

export const DeleteAssessmentFrameworkResponseSchema = type({})

export type DeleteAssessmentFrameworkResponse = typeof DeleteAssessmentFrameworkResponseSchema.infer

export const DeleteAssessmentFrameworkShareResponseSchema = type({})

export type DeleteAssessmentFrameworkShareResponse =
  typeof DeleteAssessmentFrameworkShareResponseSchema.infer

export const DeleteAssessmentReportResponseSchema = type({})

export type DeleteAssessmentReportResponse = typeof DeleteAssessmentReportResponseSchema.infer

export const DeleteControlResponseSchema = type({})

export type DeleteControlResponse = typeof DeleteControlResponseSchema.infer

export const AccountStatusSchema = type("'ACTIVE' | 'INACTIVE' | 'PENDING_ACTIVATION'")

export type AccountStatus = typeof AccountStatusSchema.infer

export const DeregisterAccountResponseSchema = type({
  'status?': type(AccountStatusSchema).and(
    type('unknown').describe(' The registration status of the account. '),
  ),
})

export type DeregisterAccountResponse = typeof DeregisterAccountResponseSchema.infer

export const DeregisterOrganizationAdminAccountResponseSchema = type({})

export type DeregisterOrganizationAdminAccountResponse =
  typeof DeregisterOrganizationAdminAccountResponseSchema.infer

export const DisassociateAssessmentReportEvidenceFolderResponseSchema = type({})

export type DisassociateAssessmentReportEvidenceFolderResponse =
  typeof DisassociateAssessmentReportEvidenceFolderResponseSchema.infer

export const GetAccountStatusResponseSchema = type({
  'status?': type(AccountStatusSchema).and(
    type('unknown').describe(' The status of the Amazon Web Services account. '),
  ),
})

export type GetAccountStatusResponse = typeof GetAccountStatusResponseSchema.infer

export const GetAssessmentResponseSchema = type({
  'assessment?': AssessmentSchema,
  'userRole?': RoleSchema,
})

export type GetAssessmentResponse = typeof GetAssessmentResponseSchema.infer

export const GetAssessmentFrameworkResponseSchema = type({
  'framework?': type(FrameworkSchema).and(
    type('unknown').describe(
      ' The framework that the <code>GetAssessmentFramework</code> API returned. ',
    ),
  ),
})

export type GetAssessmentFrameworkResponse = typeof GetAssessmentFrameworkResponseSchema.infer

export const HyperlinkNameSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type HyperlinkName = typeof HyperlinkNameSchema.infer

export const UrlLinkSchema = type('string')
  .and(/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-_]+([\.]+[a-zA-Z]+)+[\/\w]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type UrlLink = typeof UrlLinkSchema.infer

export const URLSchema = type({
  'hyperlinkName?': type(HyperlinkNameSchema).and(
    type('unknown').describe(" The name or word that's used as a hyperlink to the URL. "),
  ),
  'link?': type(UrlLinkSchema).and(
    type('unknown').describe(' The unique identifier for the internet resource. '),
  ),
}).describe(
  ' Short for uniform resource locator. A URL is used as a unique identifier to locate a resource on the internet. ',
)

export type URL = typeof URLSchema.infer

export const GetAssessmentReportUrlResponseSchema = type({ 'preSignedUrl?': URLSchema })

export type GetAssessmentReportUrlResponse = typeof GetAssessmentReportUrlResponseSchema.infer

export const ObjectTypeEnumSchema = type(
  "'ASSESSMENT' | 'CONTROL_SET' | 'CONTROL' | 'DELEGATION' | 'ASSESSMENT_REPORT'",
)

export type ObjectTypeEnum = typeof ObjectTypeEnumSchema.infer

export const ActionEnumSchema = type(
  "'CREATE' | 'UPDATE_METADATA' | 'ACTIVE' | 'INACTIVE' | 'DELETE' | 'UNDER_REVIEW' | 'REVIEWED' | 'IMPORT_EVIDENCE'",
)

export type ActionEnum = typeof ActionEnumSchema.infer

export const ChangeLogSchema = type({
  'objectType?': type(ObjectTypeEnumSchema).and(
    type('unknown').describe(
      ' The object that was changed, such as an assessment, control, or control set. ',
    ),
  ),
  'objectName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The name of the object that changed. This could be the name of an assessment, control, or control set.',
    ),
  ),
  'action?': type(ActionEnumSchema).and(
    type('unknown').describe(' The action that was performed. '),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The time when the action was performed and the changelog record was created. ',
    ),
  ),
  'createdBy?': type(IamArnSchema).and(
    type('unknown').describe(' The user or role that performed the action. '),
  ),
}).describe(
  ' The record of a change within Audit Manager. For example, this could be the status change of an assessment or the delegation of a control set. ',
)

export type ChangeLog = typeof ChangeLogSchema.infer

export const ChangeLogsSchema = type(ChangeLogSchema).array()

export type ChangeLogs = typeof ChangeLogsSchema.infer

export const TokenSchema = type('string')
  .and(/^[A-Za-z0-9+\/=]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Token = typeof TokenSchema.infer

export const GetChangeLogsResponseSchema = type({
  'changeLogs?': type(ChangeLogsSchema).and(
    type('unknown').describe('The list of user activity for the control. '),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe("The pagination token that's used to fetch the next set of results. "),
  ),
})

export type GetChangeLogsResponse = typeof GetChangeLogsResponseSchema.infer

export const GetControlResponseSchema = type({
  'control?': type(ControlSchema).and(
    type('unknown').describe(
      ' The name of the control that the <code>GetControl</code> API returned. ',
    ),
  ),
})

export type GetControlResponse = typeof GetControlResponseSchema.infer

export const DelegationMetadataSchema = type({
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the delegation. '),
  ),
  'assessmentName?': type(AssessmentNameSchema).and(
    type('unknown').describe(' The name of the associated assessment. '),
  ),
  'assessmentId?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the assessment. '),
  ),
  'status?': type(DelegationStatusSchema).and(
    type('unknown').describe(' The current status of the delegation. '),
  ),
  'roleArn?': type(IamArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the IAM role. '),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(' Specifies when the delegation was created. '),
  ),
  'controlSetName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Specifies the name of the control set that was delegated for review. ',
    ),
  ),
}).describe(" The metadata that's associated with the delegation. ")

export type DelegationMetadata = typeof DelegationMetadataSchema.infer

export const DelegationMetadataListSchema = type(DelegationMetadataSchema).array()

export type DelegationMetadataList = typeof DelegationMetadataListSchema.infer

export const GetDelegationsResponseSchema = type({
  'delegations?': type(DelegationMetadataListSchema).and(
    type('unknown').describe(
      ' The list of delegations that the <code>GetDelegations</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type GetDelegationsResponse = typeof GetDelegationsResponseSchema.infer

export const StringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type String = typeof StringSchema.infer

export const EventNameSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type EventName = typeof EventNameSchema.infer

export const GenericArnSchema = type('string')
  .and(/^arn:.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type GenericArn = typeof GenericArnSchema.infer

export const ResourceSchema = type({
  'arn?': type(GenericArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) for the resource. '),
  ),
  'value?': type(StringSchema).and(type('unknown').describe(' The value of the resource. ')),
  'complianceCheck?': type(StringSchema).and(
    type('unknown').describe(
      "<p> The evaluation status for a resource that was assessed when collecting compliance check evidence. </p> <ul> <li> <p>Audit Manager classes the resource as non-compliant if Security Hub reports a <i>Fail</i> result, or if Config reports a <i>Non-compliant</i> result.</p> </li> <li> <p>Audit Manager classes the resource as compliant if Security Hub reports a <i>Pass</i> result, or if Config reports a <i>Compliant</i> result.</p> </li> <li> <p>If a compliance check isn't available or applicable, then no compliance evaluation can be made for that resource. This is the case if a resource assessment uses Config or Security Hub as the underlying data source type, but those services aren't enabled. This is also the case if the resource assessment uses an underlying data source type that doesn't support compliance checks (such as manual evidence, Amazon Web Services API calls, or CloudTrail). </p> </li> </ul>",
    ),
  ),
}).describe(" A system asset that's evaluated in an Audit Manager assessment. ")

export type Resource = typeof ResourceSchema.infer

export const ResourcesSchema = type(ResourceSchema).array()

export type Resources = typeof ResourcesSchema.infer

export const EvidenceAttributeValueSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type EvidenceAttributeValue = typeof EvidenceAttributeValueSchema.infer

export const EvidenceAttributesSchema = type({ '[string]': EvidenceAttributeValueSchema })

export type EvidenceAttributes = typeof EvidenceAttributesSchema.infer

export const EvidenceSchema = type({
  'dataSource?': type(StringSchema).and(
    type('unknown').describe(' The data source where the evidence was collected from. '),
  ),
  'evidenceAwsAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(' The identifier for the Amazon Web Services account. '),
  ),
  'time?': type(TimestampSchema).and(
    type('unknown').describe(' The timestamp that represents when the evidence was collected. '),
  ),
  'eventSource?': type(AWSServiceNameSchema).and(
    type('unknown').describe(' The Amazon Web Service that the evidence is collected from. '),
  ),
  'eventName?': type(EventNameSchema).and(
    type('unknown').describe(' The name of the evidence event. '),
  ),
  'evidenceByType?': type(StringSchema).and(
    type('unknown').describe(' The type of automated evidence. '),
  ),
  'resourcesIncluded?': type(ResourcesSchema).and(
    type('unknown').describe(' The list of resources that are assessed to generate the evidence. '),
  ),
  'attributes?': type(EvidenceAttributesSchema).and(
    type('unknown').describe(
      ' The names and values that are used by the evidence event. This includes an attribute name (such as <code>allowUsersToChangePassword</code>) and value (such as <code>true</code> or <code>false</code>). ',
    ),
  ),
  'iamId?': type(IamArnSchema).and(
    type('unknown').describe(
      " The unique identifier for the user or role that's associated with the evidence. ",
    ),
  ),
  'complianceCheck?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The evaluation status for automated evidence that falls under the compliance check category.</p> <ul> <li> <p>Audit Manager classes evidence as non-compliant if Security Hub reports a <i>Fail</i> result, or if Config reports a <i>Non-compliant</i> result.</p> </li> <li> <p>Audit Manager classes evidence as compliant if Security Hub reports a <i>Pass</i> result, or if Config reports a <i>Compliant</i> result.</p> </li> <li> <p>If a compliance check isn't available or applicable, then no compliance evaluation can be made for that evidence. This is the case if the evidence uses Config or Security Hub as the underlying data source type, but those services aren't enabled. This is also the case if the evidence uses an underlying data source type that doesn't support compliance checks (such as manual evidence, Amazon Web Services API calls, or CloudTrail). </p> </li> </ul>",
    ),
  ),
  'awsOrganization?': type(StringSchema).and(
    type('unknown').describe(
      ' The Amazon Web Services account that the evidence is collected from, and its organization path. ',
    ),
  ),
  'awsAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(' The identifier for the Amazon Web Services account. '),
  ),
  'evidenceFolderId?': type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the folder that the evidence is stored in. '),
  ),
  'id?': type(UUIDSchema).and(type('unknown').describe(' The identifier for the evidence. ')),
  'assessmentReportSelection?': type(StringSchema).and(
    type('unknown').describe(
      ' Specifies whether the evidence is included in the assessment report. ',
    ),
  ),
}).describe(
  ' A record that contains the information needed to demonstrate compliance with the requirements specified by a control. Examples of evidence include change activity invoked by a user, or a system configuration snapshot. ',
)

export type Evidence = typeof EvidenceSchema.infer

export const GetEvidenceResponseSchema = type({
  'evidence?': type(EvidenceSchema).and(
    type('unknown').describe(' The evidence that the <code>GetEvidence</code> API returned. '),
  ),
})

export type GetEvidenceResponse = typeof GetEvidenceResponseSchema.infer

export const EvidenceListSchema = type(EvidenceSchema).array()

export type EvidenceList = typeof EvidenceListSchema.infer

export const GetEvidenceByEvidenceFolderResponseSchema = type({
  'evidence?': type(EvidenceListSchema).and(
    type('unknown').describe(
      ' The list of evidence that the <code>GetEvidenceByEvidenceFolder</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type GetEvidenceByEvidenceFolderResponse =
  typeof GetEvidenceByEvidenceFolderResponseSchema.infer

export const AssessmentEvidenceFolderNameSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type AssessmentEvidenceFolderName = typeof AssessmentEvidenceFolderNameSchema.infer

export const AssessmentEvidenceFolderSchema = type({
  'name?': type(AssessmentEvidenceFolderNameSchema).and(
    type('unknown').describe(' The name of the evidence folder. '),
  ),
  'date?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The date when the first evidence was added to the evidence folder. ',
    ),
  ),
  'assessmentId?': type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the assessment. '),
  ),
  'controlSetId?': type(ControlSetIdSchema).and(
    type('unknown').describe(' The identifier for the control set. '),
  ),
  'controlId?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the control. '),
  ),
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the folder that the evidence is stored in. '),
  ),
  'dataSource?': type(StringSchema).and(
    type('unknown').describe(' The Amazon Web Service that the evidence was collected from. '),
  ),
  'author?': type(StringSchema).and(
    type('unknown').describe(' The name of the user who created the evidence folder. '),
  ),
  'totalEvidence?': type(IntegerSchema).and(
    type('unknown').describe(' The total amount of evidence in the evidence folder. '),
  ),
  'assessmentReportSelectionCount?': type(IntegerSchema).and(
    type('unknown').describe(
      " The total count of evidence that's included in the assessment report. ",
    ),
  ),
  'controlName?': type(ControlNameSchema).and(
    type('unknown').describe(' The name of the control. '),
  ),
  'evidenceResourcesIncludedCount?': type(IntegerSchema).and(
    type('unknown').describe(" The amount of evidence that's included in the evidence folder. "),
  ),
  'evidenceByTypeConfigurationDataCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of evidence that falls under the configuration data category. This evidence is collected from configuration snapshots of other Amazon Web Services such as Amazon EC2, Amazon S3, or IAM. ',
    ),
  ),
  'evidenceByTypeManualCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of evidence that falls under the manual category. This evidence is imported manually. ',
    ),
  ),
  'evidenceByTypeComplianceCheckCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of evidence that falls under the compliance check category. This evidence is collected from Config or Security Hub. ',
    ),
  ),
  'evidenceByTypeComplianceCheckIssuesCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The total number of issues that were reported directly from Security Hub, Config, or both. ',
    ),
  ),
  'evidenceByTypeUserActivityCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of evidence that falls under the user activity category. This evidence is collected from CloudTrail logs. ',
    ),
  ),
  'evidenceAwsServiceSourceCount?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The total number of Amazon Web Services resources that were assessed to generate the evidence. ',
    ),
  ),
}).describe(' The folder where Audit Manager stores evidence for an assessment. ')

export type AssessmentEvidenceFolder = typeof AssessmentEvidenceFolderSchema.infer

export const GetEvidenceFolderResponseSchema = type({
  'evidenceFolder?': type(AssessmentEvidenceFolderSchema).and(
    type('unknown').describe(' The folder that the evidence is stored in. '),
  ),
})

export type GetEvidenceFolderResponse = typeof GetEvidenceFolderResponseSchema.infer

export const AssessmentEvidenceFoldersSchema = type(AssessmentEvidenceFolderSchema).array()

export type AssessmentEvidenceFolders = typeof AssessmentEvidenceFoldersSchema.infer

export const GetEvidenceFoldersByAssessmentResponseSchema = type({
  'evidenceFolders?': type(AssessmentEvidenceFoldersSchema).and(
    type('unknown').describe(
      ' The list of evidence folders that the <code>GetEvidenceFoldersByAssessment</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type GetEvidenceFoldersByAssessmentResponse =
  typeof GetEvidenceFoldersByAssessmentResponseSchema.infer

export const GetEvidenceFoldersByAssessmentControlResponseSchema = type({
  'evidenceFolders?': type(AssessmentEvidenceFoldersSchema).and(
    type('unknown').describe(
      ' The list of evidence folders that the <code>GetEvidenceFoldersByAssessmentControl</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type GetEvidenceFoldersByAssessmentControlResponse =
  typeof GetEvidenceFoldersByAssessmentControlResponseSchema.infer

export const NullableIntegerSchema = type('number.integer')

export type NullableInteger = typeof NullableIntegerSchema.infer

export const InsightsSchema = type({
  'activeAssessmentsCount?': type(NullableIntegerSchema).and(
    type('unknown').describe('The number of active assessments in Audit Manager. '),
  ),
  'noncompliantEvidenceCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of compliance check evidence that Audit Manager classified as non-compliant on the <code>lastUpdated</code> date. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
    ),
  ),
  'compliantEvidenceCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of compliance check evidence that Audit Manager classified as compliant on the <code>lastUpdated</code> date. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
    ),
  ),
  'inconclusiveEvidenceCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      "<p>The number of evidence without a compliance check ruling. Evidence is inconclusive when the associated control uses Security Hub or Config as a data source but you didn't enable those services. This is also the case when a control uses a data source that doesn’t support compliance checks (for example: manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i>, it's classed as <i>inconclusive</i> in <code>Insights</code> data.</p> </note>",
    ),
  ),
  'assessmentControlsCountByNoncompliantEvidence?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of assessment controls that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
    ),
  ),
  'totalAssessmentControlsCount?': type(NullableIntegerSchema).and(
    type('unknown').describe('The total number of controls across all active assessments. '),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time when the cross-assessment insights were last updated. '),
  ),
}).describe(
  "<p>A summary of the latest analytics data for all your active assessments. </p> <p>This summary is a snapshot of the data that your active assessments collected on the <code>lastUpdated</code> date. It’s important to understand that the following totals are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>Insights</code> data is eventually consistent. This means that, when you read data from <code>Insights</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response should return the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
)

export type Insights = typeof InsightsSchema.infer

export const GetInsightsResponseSchema = type({
  'insights?': type(InsightsSchema).and(
    type('unknown').describe('The analytics data that the <code>GetInsights</code> API returned. '),
  ),
})

export type GetInsightsResponse = typeof GetInsightsResponseSchema.infer

export const InsightsByAssessmentSchema = type({
  'noncompliantEvidenceCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of compliance check evidence that Audit Manager classified as non-compliant. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
    ),
  ),
  'compliantEvidenceCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of compliance check evidence that Audit Manager classified as compliant. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
    ),
  ),
  'inconclusiveEvidenceCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      "<p>The amount of evidence without a compliance check ruling. Evidence is inconclusive if the associated control uses Security Hub or Config as a data source and you didn't enable those services. This is also the case if a control uses a data source that doesn’t support compliance checks (for example, manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i>, it's classified as <i>inconclusive</i> in <code>InsightsByAssessment</code> data.</p> </note>",
    ),
  ),
  'assessmentControlsCountByNoncompliantEvidence?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of assessment controls that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
    ),
  ),
  'totalAssessmentControlsCount?': type(NullableIntegerSchema).and(
    type('unknown').describe('The total number of controls in the assessment. '),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time when the assessment insights were last updated.'),
  ),
}).describe(
  "<p>A summary of the latest analytics data for a specific active assessment.</p> <p>This summary is a snapshot of the data that was collected on the <code>lastUpdated</code> date. It’s important to understand that the totals in <code>InsightsByAssessment</code> are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>InsightsByAssessment</code> data is eventually consistent. This means that when you read data from <code>InsightsByAssessment</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response returns the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
)

export type InsightsByAssessment = typeof InsightsByAssessmentSchema.infer

export const GetInsightsByAssessmentResponseSchema = type({
  'insights?': type(InsightsByAssessmentSchema).and(
    type('unknown').describe(
      ' The assessment analytics data that the <code>GetInsightsByAssessment</code> API returned. ',
    ),
  ),
})

export type GetInsightsByAssessmentResponse = typeof GetInsightsByAssessmentResponseSchema.infer

export const OrganizationIdSchema = type('string')
  .and(/o-[a-z0-9]{10,32}/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))

export type OrganizationId = typeof OrganizationIdSchema.infer

export const GetOrganizationAdminAccountResponseSchema = type({
  'adminAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(' The identifier for the administrator account. '),
  ),
  'organizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe(' The identifier for the organization. '),
  ),
})

export type GetOrganizationAdminAccountResponse =
  typeof GetOrganizationAdminAccountResponseSchema.infer

export const ServiceMetadataSchema = type({
  'name?': type(AWSServiceNameSchema).and(
    type('unknown').describe(' The name of the Amazon Web Service. '),
  ),
  'displayName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The display name of the Amazon Web Service. '),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The description of the Amazon Web Service. '),
  ),
  'category?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' The category that the Amazon Web Service belongs to, such as compute, storage, or database. ',
    ),
  ),
}).describe(" The metadata that's associated with the Amazon Web Service. ")

export type ServiceMetadata = typeof ServiceMetadataSchema.infer

export const ServiceMetadataListSchema = type(ServiceMetadataSchema).array()

export type ServiceMetadataList = typeof ServiceMetadataListSchema.infer

export const GetServicesInScopeResponseSchema = type({
  'serviceMetadata?': type(ServiceMetadataListSchema).and(
    type('unknown').describe(" The metadata that's associated with the Amazon Web Service. "),
  ),
})

export type GetServicesInScopeResponse = typeof GetServicesInScopeResponseSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const SNSTopicSchema = type('string')
  .and(/^[a-zA-Z0-9-_\(\)\[\]]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SNSTopic = typeof SNSTopicSchema.infer

export const KmsKeySchema = type('string')
  .and(/^arn:.*:kms:.*|DEFAULT/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKey = typeof KmsKeySchema.infer

export const CloudTrailArnSchema = type('string')
  .and(/^arn:.*:cloudtrail:.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type CloudTrailArn = typeof CloudTrailArnSchema.infer

export const EvidenceFinderEnablementStatusSchema = type(
  "'ENABLED' | 'DISABLED' | 'ENABLE_IN_PROGRESS' | 'DISABLE_IN_PROGRESS'",
)

export type EvidenceFinderEnablementStatus = typeof EvidenceFinderEnablementStatusSchema.infer

export const EvidenceFinderBackfillStatusSchema = type(
  "'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'",
)

export type EvidenceFinderBackfillStatus = typeof EvidenceFinderBackfillStatusSchema.infer

export const EvidenceFinderEnablementSchema = type({
  'eventDataStoreArn?': type(CloudTrailArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudTrail Lake event data store that’s used by evidence finder. The event data store is the lake of evidence data that evidence finder runs queries against.',
    ),
  ),
  'enablementStatus?': type(EvidenceFinderEnablementStatusSchema).and(
    type('unknown').describe(
      "<p>The current status of the evidence finder feature and the related event data store. </p> <ul> <li> <p> <code>ENABLE_IN_PROGRESS</code> means that you requested to enable evidence finder. An event data store is currently being created to support evidence finder queries.</p> </li> <li> <p> <code>ENABLED</code> means that an event data store was successfully created and evidence finder is enabled. We recommend that you wait 7 days until the event data store is backfilled with your past two years’ worth of evidence data. You can use evidence finder in the meantime, but not all data might be available until the backfill is complete.</p> </li> <li> <p> <code>DISABLE_IN_PROGRESS</code> means that you requested to disable evidence finder, and your request is pending the deletion of the event data store.</p> </li> <li> <p> <code>DISABLED</code> means that you have permanently disabled evidence finder and the event data store has been deleted. You can't re-enable evidence finder after this point.</p> </li> </ul>",
    ),
  ),
  'backfillStatus?': type(EvidenceFinderBackfillStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the evidence data backfill process. </p> <p>The backfill starts after you enable evidence finder. During this task, Audit Manager populates an event data store with your past two years’ worth of evidence data so that your evidence can be queried.</p> <ul> <li> <p> <code>NOT_STARTED</code> means that the backfill hasn’t started yet. </p> </li> <li> <p> <code>IN_PROGRESS</code> means that the backfill is in progress. This can take up to 7 days to complete, depending on the amount of evidence data. </p> </li> <li> <p> <code>COMPLETED</code> means that the backfill is complete. All of your past evidence is now queryable. </p> </li> </ul>',
    ),
  ),
  'error?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'Represents any errors that occurred when enabling or disabling evidence finder. ',
    ),
  ),
}).describe(
  'The settings object that specifies whether evidence finder is enabled. This object also describes the related event data store, and the backfill status for populating the event data store with evidence data.',
)

export type EvidenceFinderEnablement = typeof EvidenceFinderEnablementSchema.infer

export const DeleteResourcesSchema = type("'ALL' | 'DEFAULT'")

export type DeleteResources = typeof DeleteResourcesSchema.infer

export const DeregistrationPolicySchema = type({
  'deleteResources?': type(DeleteResourcesSchema).and(
    type('unknown').describe(
      '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
)

export type DeregistrationPolicy = typeof DeregistrationPolicySchema.infer

export const SettingsSchema = type({
  'isAwsOrgEnabled?': type(BooleanSchema).and(
    type('unknown').describe(' Specifies whether Organizations is enabled. '),
  ),
  'snsTopic?': type(SNSTopicSchema).and(
    type('unknown').describe(
      ' The designated Amazon Simple Notification Service (Amazon SNS) topic. ',
    ),
  ),
  'defaultAssessmentReportsDestination?': type(AssessmentReportsDestinationSchema).and(
    type('unknown').describe(' The default storage destination for assessment reports. '),
  ),
  'defaultProcessOwners?': type(RolesSchema).and(
    type('unknown').describe(' The designated default audit owners. '),
  ),
  'kmsKey?': type(KmsKeySchema).and(type('unknown').describe(' The KMS key details. ')),
  'evidenceFinderEnablement?': type(EvidenceFinderEnablementSchema).and(
    type('unknown').describe('The current evidence finder status and event data store details.'),
  ),
  'deregistrationPolicy?': type(DeregistrationPolicySchema).and(
    type('unknown').describe(
      'The deregistration policy for your Audit Manager data. You can use this attribute to determine how your data is handled when you deregister Audit Manager.',
    ),
  ),
}).describe(' The settings object that holds all supported Audit Manager settings. ')

export type Settings = typeof SettingsSchema.infer

export const GetSettingsResponseSchema = type({
  'settings?': type(SettingsSchema).and(
    type('unknown').describe(
      ' The settings object that holds all supported Audit Manager settings. ',
    ),
  ),
})

export type GetSettingsResponse = typeof GetSettingsResponseSchema.infer

export const EvidenceInsightsSchema = type({
  'noncompliantEvidenceCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of compliance check evidence that Audit Manager classified as non-compliant. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
    ),
  ),
  'compliantEvidenceCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of compliance check evidence that Audit Manager classified as compliant. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
    ),
  ),
  'inconclusiveEvidenceCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      "<p>The number of evidence that a compliance check ruling isn't available for. Evidence is inconclusive when the associated control uses Security Hub or Config as a data source but you didn't enable those services. This is also the case when a control uses a data source that doesn’t support compliance checks (for example, manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i> in the console, it's classified as <i>inconclusive</i> in <code>EvidenceInsights</code> data.</p> </note>",
    ),
  ),
}).describe(
  'A breakdown of the latest compliance check status for the evidence in your Audit Manager assessments. ',
)

export type EvidenceInsights = typeof EvidenceInsightsSchema.infer

export const ControlInsightsMetadataByAssessmentItemSchema = type({
  'name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the assessment control. '),
  ),
  'id?': type(UUIDSchema).and(
    type('unknown').describe('The unique identifier for the assessment control. '),
  ),
  'evidenceInsights?': type(EvidenceInsightsSchema).and(
    type('unknown').describe(
      'A breakdown of the compliance check status for the evidence that’s associated with the assessment control. ',
    ),
  ),
  'controlSetName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the control set that the assessment control belongs to. ',
    ),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time when the assessment control insights were last updated. '),
  ),
}).describe(
  '<p>A summary of the latest analytics data for a specific control in a specific active assessment.</p> <p>Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence. </p>',
)

export type ControlInsightsMetadataByAssessmentItem =
  typeof ControlInsightsMetadataByAssessmentItemSchema.infer

export const ControlInsightsMetadataByAssessmentSchema = type(
  ControlInsightsMetadataByAssessmentItemSchema,
).array()

export type ControlInsightsMetadataByAssessment =
  typeof ControlInsightsMetadataByAssessmentSchema.infer

export const ListAssessmentControlInsightsByControlDomainResponseSchema = type({
  'controlInsightsByAssessment?': type(ControlInsightsMetadataByAssessmentSchema).and(
    type('unknown').describe(
      'The assessment control analytics data that the <code>ListAssessmentControlInsightsByControlDomain</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe("The pagination token that's used to fetch the next set of results. "),
  ),
})

export type ListAssessmentControlInsightsByControlDomainResponse =
  typeof ListAssessmentControlInsightsByControlDomainResponseSchema.infer

export const ShareRequestStatusSchema = type(
  "'ACTIVE' | 'REPLICATING' | 'SHARED' | 'EXPIRING' | 'FAILED' | 'EXPIRED' | 'DECLINED' | 'REVOKED'",
)

export type ShareRequestStatus = typeof ShareRequestStatusSchema.infer

export const RegionSchema = type('string').and(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)

export type Region = typeof RegionSchema.infer

export const ShareRequestCommentSchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type ShareRequestComment = typeof ShareRequestCommentSchema.infer

export const AssessmentFrameworkShareRequestSchema = type({
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the share request. '),
  ),
  'frameworkId?': type(UUIDSchema).and(
    type('unknown').describe('The unique identifier for the shared custom framework. '),
  ),
  'frameworkName?': type(FrameworkNameSchema).and(
    type('unknown').describe(' The name of the custom framework that the share request is for. '),
  ),
  'frameworkDescription?': type(FrameworkDescriptionSchema).and(
    type('unknown').describe('The description of the shared custom framework.'),
  ),
  'status?': type(ShareRequestStatusSchema).and(
    type('unknown').describe(' The status of the share request. '),
  ),
  'sourceAccount?': type(AccountIdSchema).and(
    type('unknown').describe(' The Amazon Web Services account of the sender. '),
  ),
  'destinationAccount?': type(AccountIdSchema).and(
    type('unknown').describe(' The Amazon Web Services account of the recipient. '),
  ),
  'destinationRegion?': type(RegionSchema).and(
    type('unknown').describe(' The Amazon Web Services Region of the recipient. '),
  ),
  'expirationTime?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the share request expires. '),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the share request was created. '),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe(' Specifies when the share request was last updated. '),
  ),
  'comment?': type(ShareRequestCommentSchema).and(
    type('unknown').describe(' An optional comment from the sender about the share request. '),
  ),
  'standardControlsCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of standard controls that are part of the shared custom framework. ',
    ),
  ),
  'customControlsCount?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of custom controls that are part of the shared custom framework.',
    ),
  ),
  'complianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      'The compliance type that the shared custom framework supports, such as CIS or HIPAA.',
    ),
  ),
}).describe(' Represents a share request for a custom framework in Audit Manager. ')

export type AssessmentFrameworkShareRequest = typeof AssessmentFrameworkShareRequestSchema.infer

export const AssessmentFrameworkShareRequestListSchema = type(
  AssessmentFrameworkShareRequestSchema,
).array()

export type AssessmentFrameworkShareRequestList =
  typeof AssessmentFrameworkShareRequestListSchema.infer

export const ListAssessmentFrameworkShareRequestsResponseSchema = type({
  'assessmentFrameworkShareRequests?': type(AssessmentFrameworkShareRequestListSchema).and(
    type('unknown').describe(
      ' The list of share requests that the <code>ListAssessmentFrameworkShareRequests</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type ListAssessmentFrameworkShareRequestsResponse =
  typeof ListAssessmentFrameworkShareRequestsResponseSchema.infer

export const ControlsCountSchema = type('number.integer')

export type ControlsCount = typeof ControlsCountSchema.infer

export const ControlSetsCountSchema = type('number.integer')

export type ControlSetsCount = typeof ControlSetsCountSchema.infer

export const AssessmentFrameworkMetadataSchema = type({
  'arn?': type(AuditManagerArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the framework. '),
  ),
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the framework. '),
  ),
  'type?': type(FrameworkTypeSchema).and(
    type('unknown').describe(
      ' The framework type, such as a standard framework or a custom framework. ',
    ),
  ),
  'name?': type(FrameworkNameSchema).and(type('unknown').describe(' The name of the framework. ')),
  'description?': type(FrameworkDescriptionSchema).and(
    type('unknown').describe(' The description of the framework. '),
  ),
  'logo?': type(FilenameSchema).and(
    type('unknown').describe(" The logo that's associated with the framework. "),
  ),
  'complianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
    ),
  ),
  'controlsCount?': type(ControlsCountSchema).and(
    type('unknown').describe(' The number of controls that are associated with the framework. '),
  ),
  'controlSetsCount?': type(ControlSetsCountSchema).and(
    type('unknown').describe(
      ' The number of control sets that are associated with the framework. ',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the framework was created. '),
  ),
  'lastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the framework was most recently updated. '),
  ),
}).describe(" The metadata that's associated with a standard framework or a custom framework. ")

export type AssessmentFrameworkMetadata = typeof AssessmentFrameworkMetadataSchema.infer

export const FrameworkMetadataListSchema = type(AssessmentFrameworkMetadataSchema).array()

export type FrameworkMetadataList = typeof FrameworkMetadataListSchema.infer

export const ListAssessmentFrameworksResponseSchema = type({
  'frameworkMetadataList?': type(FrameworkMetadataListSchema).and(
    type('unknown').describe(' The list of metadata objects for the framework. '),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type ListAssessmentFrameworksResponse = typeof ListAssessmentFrameworksResponseSchema.infer

export const AssessmentReportMetadataSchema = type({
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the assessment report. '),
  ),
  'name?': type(AssessmentReportNameSchema).and(
    type('unknown').describe(' The name of the assessment report. '),
  ),
  'description?': type(AssessmentReportDescriptionSchema).and(
    type('unknown').describe(' The description of the assessment report. '),
  ),
  'assessmentId?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the associated assessment. '),
  ),
  'assessmentName?': type(AssessmentNameSchema).and(
    type('unknown').describe('The name of the associated assessment. '),
  ),
  'author?': type(UsernameSchema).and(
    type('unknown').describe(' The name of the user who created the assessment report. '),
  ),
  'status?': type(AssessmentReportStatusSchema).and(
    type('unknown').describe(' The current status of the assessment report. '),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(' Specifies when the assessment report was created. '),
  ),
}).describe(' The metadata objects that are associated with the specified assessment report. ')

export type AssessmentReportMetadata = typeof AssessmentReportMetadataSchema.infer

export const AssessmentReportsMetadataSchema = type(AssessmentReportMetadataSchema).array()

export type AssessmentReportsMetadata = typeof AssessmentReportsMetadataSchema.infer

export const ListAssessmentReportsResponseSchema = type({
  'assessmentReports?': type(AssessmentReportsMetadataSchema).and(
    type('unknown').describe(
      ' The list of assessment reports that the <code>ListAssessmentReports</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type ListAssessmentReportsResponse = typeof ListAssessmentReportsResponseSchema.infer

export const AssessmentMetadataItemSchema = type({
  'name?': type(AssessmentNameSchema).and(
    type('unknown').describe(' The name of the assessment. '),
  ),
  'id?': type(UUIDSchema).and(
    type('unknown').describe(' The unique identifier for the assessment. '),
  ),
  'complianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      " The name of the compliance standard that's related to the assessment, such as PCI-DSS. ",
    ),
  ),
  'status?': type(AssessmentStatusSchema).and(
    type('unknown').describe(' The current status of the assessment. '),
  ),
  'roles?': type(RolesSchema).and(
    type('unknown').describe(' The roles that are associated with the assessment. '),
  ),
  'delegations?': type(DelegationsSchema).and(
    type('unknown').describe(' The delegations that are associated with the assessment. '),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(' Specifies when the assessment was created. '),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe(' The time of the most recent update. '),
  ),
}).describe(" A metadata object that's associated with an assessment in Audit Manager. ")

export type AssessmentMetadataItem = typeof AssessmentMetadataItemSchema.infer

export const ListAssessmentMetadataSchema = type(AssessmentMetadataItemSchema).array()

export type ListAssessmentMetadata = typeof ListAssessmentMetadataSchema.infer

export const ListAssessmentsResponseSchema = type({
  'assessmentMetadata?': type(ListAssessmentMetadataSchema).and(
    type('unknown').describe(" The metadata that's associated with the assessment. "),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type ListAssessmentsResponse = typeof ListAssessmentsResponseSchema.infer

export const ControlDomainInsightsSchema = type({
  'name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the control domain. '),
  ),
  'id?': type(UUIDSchema).and(
    type('unknown').describe('The unique identifier for the control domain. '),
  ),
  'controlsCountByNoncompliantEvidence?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of controls in the control domain that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
    ),
  ),
  'totalControlsCount?': type(NullableIntegerSchema).and(
    type('unknown').describe('The total number of controls in the control domain. '),
  ),
  'evidenceInsights?': type(EvidenceInsightsSchema).and(
    type('unknown').describe(
      'A breakdown of the compliance check status for the evidence that’s associated with the control domain. ',
    ),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time when the control domain insights were last updated. '),
  ),
}).describe(
  '<p>A summary of the latest analytics data for a specific control domain.</p> <p>Control domain insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
)

export type ControlDomainInsights = typeof ControlDomainInsightsSchema.infer

export const ControlDomainInsightsListSchema = type(ControlDomainInsightsSchema).array()

export type ControlDomainInsightsList = typeof ControlDomainInsightsListSchema.infer

export const ListControlDomainInsightsResponseSchema = type({
  'controlDomainInsights?': type(ControlDomainInsightsListSchema).and(
    type('unknown').describe(
      'The control domain analytics data that the <code>ListControlDomainInsights</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe("The pagination token that's used to fetch the next set of results. "),
  ),
})

export type ListControlDomainInsightsResponse = typeof ListControlDomainInsightsResponseSchema.infer

export const ListControlDomainInsightsByAssessmentResponseSchema = type({
  'controlDomainInsights?': type(ControlDomainInsightsListSchema).and(
    type('unknown').describe(
      'The control domain analytics data that the <code>ListControlDomainInsightsByAssessment</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe("The pagination token that's used to fetch the next set of results. "),
  ),
})

export type ListControlDomainInsightsByAssessmentResponse =
  typeof ListControlDomainInsightsByAssessmentResponseSchema.infer

export const ControlInsightsMetadataItemSchema = type({
  'name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the control. ')),
  'id?': type(UUIDSchema).and(type('unknown').describe('The unique identifier for the control. ')),
  'evidenceInsights?': type(EvidenceInsightsSchema).and(
    type('unknown').describe(
      'A breakdown of the compliance check status for the evidence that’s associated with the control. ',
    ),
  ),
  'lastUpdated?': type(TimestampSchema).and(
    type('unknown').describe('The time when the control insights were last updated. '),
  ),
}).describe(
  '<p>A summary of the latest analytics data for a specific control. </p> <p>This data reflects the total counts for the specified control across all active assessments. Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
)

export type ControlInsightsMetadataItem = typeof ControlInsightsMetadataItemSchema.infer

export const ControlInsightsMetadataSchema = type(ControlInsightsMetadataItemSchema).array()

export type ControlInsightsMetadata = typeof ControlInsightsMetadataSchema.infer

export const ListControlInsightsByControlDomainResponseSchema = type({
  'controlInsightsMetadata?': type(ControlInsightsMetadataSchema).and(
    type('unknown').describe(
      'The control analytics data that the <code>ListControlInsightsByControlDomain</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe("The pagination token that's used to fetch the next set of results. "),
  ),
})

export type ListControlInsightsByControlDomainResponse =
  typeof ListControlInsightsByControlDomainResponseSchema.infer

export const ControlMetadataSchema = type({
  'arn?': type(AuditManagerArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the control. '),
  ),
  'id?': type(UUIDSchema).and(type('unknown').describe(' The unique identifier for the control. ')),
  'name?': type(ControlNameSchema).and(type('unknown').describe(' The name of the control. ')),
  'controlSources?': type(ControlSourcesSchema).and(
    type('unknown').describe(
      ' The data source that determines where Audit Manager collects evidence from for the control. ',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the control was created. '),
  ),
  'lastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the control was most recently updated. '),
  ),
}).describe(" The metadata that's associated with the standard control or custom control. ")

export type ControlMetadata = typeof ControlMetadataSchema.infer

export const ControlMetadataListSchema = type(ControlMetadataSchema).array()

export type ControlMetadataList = typeof ControlMetadataListSchema.infer

export const ListControlsResponseSchema = type({
  'controlMetadataList?': type(ControlMetadataListSchema).and(
    type('unknown').describe(
      ' The list of control metadata objects that the <code>ListControls</code> API returned. ',
    ),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type ListControlsResponse = typeof ListControlsResponseSchema.infer

export const KeywordsSchema = type(KeywordValueSchema).array()

export type Keywords = typeof KeywordsSchema.infer

export const ListKeywordsForDataSourceResponseSchema = type({
  'keywords?': type(KeywordsSchema).and(
    type('unknown').describe(' The list of keywords for the event mapping source. '),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type ListKeywordsForDataSourceResponse = typeof ListKeywordsForDataSourceResponseSchema.infer

export const TimestampUUIDSchema = type('string')
  .and(/^[0-9]{10,13}_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .narrow((data, ctx) => [...data].length >= 47 || ctx.mustBe('at least 47 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type TimestampUUID = typeof TimestampUUIDSchema.infer

export const NotificationSchema = type({
  'id?': type(TimestampUUIDSchema).and(
    type('unknown').describe(' The unique identifier for the notification. '),
  ),
  'assessmentId?': type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the assessment. '),
  ),
  'assessmentName?': type(AssessmentNameSchema).and(
    type('unknown').describe(' The name of the related assessment. '),
  ),
  'controlSetId?': type(ControlSetIdSchema).and(
    type('unknown').describe(' The identifier for the control set. '),
  ),
  'controlSetName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      ' Specifies the name of the control set that the notification is about. ',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The description of the notification. '),
  ),
  'eventTime?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the notification was sent. '),
  ),
  'source?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' The sender of the notification. '),
  ),
}).describe(
  " The notification that informs a user of an update in Audit Manager. For example, this includes the notification that's sent when a control set is delegated for review. ",
)

export type Notification = typeof NotificationSchema.infer

export const NotificationsSchema = type(NotificationSchema).array()

export type Notifications = typeof NotificationsSchema.infer

export const ListNotificationsResponseSchema = type({
  'notifications?': type(NotificationsSchema).and(
    type('unknown').describe(' The returned list of notifications. '),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      " The pagination token that's used to fetch the next set of results. ",
    ),
  ),
})

export type ListNotificationsResponse = typeof ListNotificationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      ' The list of tags that the <code>ListTagsForResource</code> API returned. ',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const RegisterAccountResponseSchema = type({
  'status?': type(AccountStatusSchema).and(
    type('unknown').describe(' The status of the account registration request. '),
  ),
})

export type RegisterAccountResponse = typeof RegisterAccountResponseSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const RegisterOrganizationAdminAccountResponseSchema = type({
  'adminAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(' The identifier for the delegated administrator account. '),
  ),
  'organizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe(' The identifier for the organization. '),
  ),
})

export type RegisterOrganizationAdminAccountResponse =
  typeof RegisterOrganizationAdminAccountResponseSchema.infer

export const StartAssessmentFrameworkShareResponseSchema = type({
  'assessmentFrameworkShareRequest?': type(AssessmentFrameworkShareRequestSchema).and(
    type('unknown').describe(
      " The share request that's created by the <code>StartAssessmentFrameworkShare</code> API. ",
    ),
  ),
})

export type StartAssessmentFrameworkShareResponse =
  typeof StartAssessmentFrameworkShareResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateAssessmentResponseSchema = type({
  'assessment?': type(AssessmentSchema).and(
    type('unknown').describe(
      ' The response object for the <code>UpdateAssessment</code> API. This is the name of the updated assessment.',
    ),
  ),
})

export type UpdateAssessmentResponse = typeof UpdateAssessmentResponseSchema.infer

export const UpdateAssessmentControlResponseSchema = type({
  'control?': type(AssessmentControlSchema).and(
    type('unknown').describe(
      ' The name of the updated control set that the <code>UpdateAssessmentControl</code> API returned. ',
    ),
  ),
})

export type UpdateAssessmentControlResponse = typeof UpdateAssessmentControlResponseSchema.infer

export const UpdateAssessmentControlSetStatusResponseSchema = type({
  'controlSet?': type(AssessmentControlSetSchema).and(
    type('unknown').describe(
      ' The name of the updated control set that the <code>UpdateAssessmentControlSetStatus</code> API returned. ',
    ),
  ),
})

export type UpdateAssessmentControlSetStatusResponse =
  typeof UpdateAssessmentControlSetStatusResponseSchema.infer

export const UpdateAssessmentFrameworkResponseSchema = type({
  'framework?': type(FrameworkSchema).and(type('unknown').describe(' The name of the framework. ')),
})

export type UpdateAssessmentFrameworkResponse = typeof UpdateAssessmentFrameworkResponseSchema.infer

export const UpdateAssessmentFrameworkControlSetSchema = type({
  'id?': type(ControlSetNameSchema).and(
    type('unknown').describe(' The unique identifier for the control set. '),
  ),
  name: type(ControlSetNameSchema).and(type('unknown').describe(' The name of the control set. ')),
  controls: type(CreateAssessmentFrameworkControlsSchema).and(
    type('unknown').describe(' The list of controls that are contained within the control set. '),
  ),
}).describe(
  " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
)

export type UpdateAssessmentFrameworkControlSet =
  typeof UpdateAssessmentFrameworkControlSetSchema.infer

export const UpdateAssessmentFrameworkShareResponseSchema = type({
  'assessmentFrameworkShareRequest?': type(AssessmentFrameworkShareRequestSchema).and(
    type('unknown').describe(
      " The updated share request that's returned by the <code>UpdateAssessmentFrameworkShare</code> operation. ",
    ),
  ),
})

export type UpdateAssessmentFrameworkShareResponse =
  typeof UpdateAssessmentFrameworkShareResponseSchema.infer

export const UpdateAssessmentStatusResponseSchema = type({
  'assessment?': type(AssessmentSchema).and(
    type('unknown').describe(
      ' The name of the updated assessment that the <code>UpdateAssessmentStatus</code> API returned. ',
    ),
  ),
})

export type UpdateAssessmentStatusResponse = typeof UpdateAssessmentStatusResponseSchema.infer

export const UpdateControlResponseSchema = type({
  'control?': type(ControlSchema).and(
    type('unknown').describe(
      ' The name of the updated control set that the <code>UpdateControl</code> API returned. ',
    ),
  ),
})

export type UpdateControlResponse = typeof UpdateControlResponseSchema.infer

export const UpdateSettingsResponseSchema = type({
  'settings?': type(SettingsSchema).and(
    type('unknown').describe(' The current list of settings. '),
  ),
})

export type UpdateSettingsResponse = typeof UpdateSettingsResponseSchema.infer

export const ValidationErrorsSchema = type(NonEmptyStringSchema).array()

export type ValidationErrors = typeof ValidationErrorsSchema.infer

export const ValidateAssessmentReportIntegrityResponseSchema = type({
  'signatureValid?': type(BooleanSchema).and(
    type('unknown').describe(' Specifies whether the signature key is valid. '),
  ),
  'signatureAlgorithm?': type(StringSchema).and(
    type('unknown').describe(
      " The signature algorithm that's used to code sign the assessment report file. ",
    ),
  ),
  'signatureDateTime?': type(StringSchema).and(
    type('unknown').describe(
      ' The date and time signature that specifies when the assessment report was created. ',
    ),
  ),
  'signatureKeyId?': type(StringSchema).and(
    type('unknown').describe(' The unique identifier for the validation signature key. '),
  ),
  'validationErrors?': type(ValidationErrorsSchema).and(
    type('unknown').describe(
      ' Represents any errors that occurred when validating the assessment report. ',
    ),
  ),
})

export type ValidateAssessmentReportIntegrityResponse =
  typeof ValidateAssessmentReportIntegrityResponseSchema.infer

export const AssociateAssessmentReportEvidenceFolderRequestSchema = type({
  evidenceFolderId: type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the folder that the evidence is stored in. '),
  ),
})

export type AssociateAssessmentReportEvidenceFolderRequest =
  typeof AssociateAssessmentReportEvidenceFolderRequestSchema.infer

export const BatchAssociateAssessmentReportEvidenceRequestSchema = type({
  evidenceFolderId: type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the folder that the evidence is stored in. '),
  ),
  evidenceIds: type(EvidenceIdsSchema).and(
    type('unknown').describe(' The list of evidence identifiers. '),
  ),
})

export type BatchAssociateAssessmentReportEvidenceRequest =
  typeof BatchAssociateAssessmentReportEvidenceRequestSchema.infer

export const CreateDelegationRequestsSchema = type(type(CreateDelegationRequestSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type CreateDelegationRequests = typeof CreateDelegationRequestsSchema.infer

export const BatchCreateDelegationByAssessmentRequestSchema = type({
  createDelegationRequests: type(CreateDelegationRequestsSchema).and(
    type('unknown').describe(' The API request to batch create delegations in Audit Manager. '),
  ),
})

export type BatchCreateDelegationByAssessmentRequest =
  typeof BatchCreateDelegationByAssessmentRequestSchema.infer

export const DelegationIdsSchema = type(type(UUIDSchema).array()).and(type('1 <= unknown[] <= 50'))

export type DelegationIds = typeof DelegationIdsSchema.infer

export const BatchDeleteDelegationByAssessmentRequestSchema = type({
  delegationIds: type(DelegationIdsSchema).and(
    type('unknown').describe(' The identifiers for the delegations. '),
  ),
})

export type BatchDeleteDelegationByAssessmentRequest =
  typeof BatchDeleteDelegationByAssessmentRequestSchema.infer

export const BatchDisassociateAssessmentReportEvidenceRequestSchema = type({
  evidenceFolderId: type(UUIDSchema).and(
    type('unknown').describe(' The identifier for the folder that the evidence is stored in. '),
  ),
  evidenceIds: type(EvidenceIdsSchema).and(
    type('unknown').describe(' The list of evidence identifiers. '),
  ),
})

export type BatchDisassociateAssessmentReportEvidenceRequest =
  typeof BatchDisassociateAssessmentReportEvidenceRequestSchema.infer

export const ManualEvidenceListSchema = type(type(ManualEvidenceSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type ManualEvidenceList = typeof ManualEvidenceListSchema.infer

export const BatchImportEvidenceToAssessmentControlRequestSchema = type({
  manualEvidence: type(ManualEvidenceListSchema).and(
    type('unknown').describe(' The list of manual evidence objects. '),
  ),
})

export type BatchImportEvidenceToAssessmentControlRequest =
  typeof BatchImportEvidenceToAssessmentControlRequestSchema.infer

export const CreateAssessmentFrameworkControlSetsSchema = type(
  type(CreateAssessmentFrameworkControlSetSchema).array(),
).and(type('unknown[] >= 1'))

export type CreateAssessmentFrameworkControlSets =
  typeof CreateAssessmentFrameworkControlSetsSchema.infer

export const CreateAssessmentFrameworkRequestSchema = type({
  name: type(FrameworkNameSchema).and(
    type('unknown').describe(' The name of the new custom framework. '),
  ),
  'description?': type(FrameworkDescriptionSchema).and(
    type('unknown').describe(' An optional description for the new custom framework. '),
  ),
  'complianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
    ),
  ),
  controlSets: type(CreateAssessmentFrameworkControlSetsSchema).and(
    type('unknown').describe(' The control sets that are associated with the framework. '),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(' The tags that are associated with the framework. '),
  ),
})

export type CreateAssessmentFrameworkRequest = typeof CreateAssessmentFrameworkRequestSchema.infer

export const QueryStatementSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type QueryStatement = typeof QueryStatementSchema.infer

export const CreateAssessmentReportRequestSchema = type({
  name: type(AssessmentReportNameSchema).and(
    type('unknown').describe(' The name of the new assessment report. '),
  ),
  'description?': type(AssessmentReportDescriptionSchema).and(
    type('unknown').describe(' The description of the assessment report. '),
  ),
  'queryStatement?': type(QueryStatementSchema).and(
    type('unknown').describe(
      '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
    ),
  ),
})

export type CreateAssessmentReportRequest = typeof CreateAssessmentReportRequestSchema.infer

export const CreateAssessmentRequestSchema = type({
  name: type(AssessmentNameSchema).and(
    type('unknown').describe(' The name of the assessment to be created. '),
  ),
  'description?': type(AssessmentDescriptionSchema).and(
    type('unknown').describe(' The optional description of the assessment to be created. '),
  ),
  assessmentReportsDestination: type(AssessmentReportsDestinationSchema).and(
    type('unknown').describe(
      " The assessment report storage destination for the assessment that's being created. ",
    ),
  ),
  scope: ScopeSchema,
  roles: type(RolesSchema).and(type('unknown').describe(' The list of roles for the assessment. ')),
  frameworkId: type(UUIDSchema).and(
    type('unknown').describe(
      ' The identifier for the framework that the assessment will be created from. ',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(' The tags that are associated with the assessment. '),
  ),
})

export type CreateAssessmentRequest = typeof CreateAssessmentRequestSchema.infer

export const CreateControlMappingSourcesSchema = type(
  type(CreateControlMappingSourceSchema).array(),
).and(type('unknown[] >= 1'))

export type CreateControlMappingSources = typeof CreateControlMappingSourcesSchema.infer

export const CreateControlRequestSchema = type({
  name: type(ControlNameSchema).and(type('unknown').describe(' The name of the control. ')),
  'description?': type(ControlDescriptionSchema).and(
    type('unknown').describe(' The description of the control. '),
  ),
  'testingInformation?': type(TestingInformationSchema).and(
    type('unknown').describe(' The steps to follow to determine if the control is satisfied. '),
  ),
  'actionPlanTitle?': type(ActionPlanTitleSchema).and(
    type('unknown').describe(' The title of the action plan for remediating the control. '),
  ),
  'actionPlanInstructions?': type(ActionPlanInstructionsSchema).and(
    type('unknown').describe(
      " The recommended actions to carry out if the control isn't fulfilled. ",
    ),
  ),
  controlMappingSources: type(CreateControlMappingSourcesSchema).and(
    type('unknown').describe(' The data mapping sources for the control. '),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(' The tags that are associated with the control. '),
  ),
})

export type CreateControlRequest = typeof CreateControlRequestSchema.infer

export const DeleteAssessmentFrameworkRequestSchema = type({})

export type DeleteAssessmentFrameworkRequest = typeof DeleteAssessmentFrameworkRequestSchema.infer

export const ShareRequestTypeSchema = type("'SENT' | 'RECEIVED'")

export type ShareRequestType = typeof ShareRequestTypeSchema.infer

export const DeleteAssessmentFrameworkShareRequestSchema = type({})

export type DeleteAssessmentFrameworkShareRequest =
  typeof DeleteAssessmentFrameworkShareRequestSchema.infer

export const DeleteAssessmentReportRequestSchema = type({})

export type DeleteAssessmentReportRequest = typeof DeleteAssessmentReportRequestSchema.infer

export const DeleteAssessmentRequestSchema = type({})

export type DeleteAssessmentRequest = typeof DeleteAssessmentRequestSchema.infer

export const DeleteControlRequestSchema = type({})

export type DeleteControlRequest = typeof DeleteControlRequestSchema.infer

export const DeregisterAccountRequestSchema = type({})

export type DeregisterAccountRequest = typeof DeregisterAccountRequestSchema.infer

export const DeregisterOrganizationAdminAccountRequestSchema = type({
  'adminAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(' The identifier for the administrator account. '),
  ),
})

export type DeregisterOrganizationAdminAccountRequest =
  typeof DeregisterOrganizationAdminAccountRequestSchema.infer

export const DisassociateAssessmentReportEvidenceFolderRequestSchema = type({
  evidenceFolderId: type(UUIDSchema).and(
    type('unknown').describe(
      ' The unique identifier for the folder that the evidence is stored in. ',
    ),
  ),
})

export type DisassociateAssessmentReportEvidenceFolderRequest =
  typeof DisassociateAssessmentReportEvidenceFolderRequestSchema.infer

export const EvidenceAttributeKeySchema = type('string')
  .and(/^[\w\W\s\S]*$/)
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type EvidenceAttributeKey = typeof EvidenceAttributeKeySchema.infer

export const GetAccountStatusRequestSchema = type({})

export type GetAccountStatusRequest = typeof GetAccountStatusRequestSchema.infer

export const GetAssessmentFrameworkRequestSchema = type({})

export type GetAssessmentFrameworkRequest = typeof GetAssessmentFrameworkRequestSchema.infer

export const GetAssessmentReportUrlRequestSchema = type({})

export type GetAssessmentReportUrlRequest = typeof GetAssessmentReportUrlRequestSchema.infer

export const GetAssessmentRequestSchema = type({})

export type GetAssessmentRequest = typeof GetAssessmentRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000').describe(
  'Max results in the page.',
)

export type MaxResults = typeof MaxResultsSchema.infer

export const GetChangeLogsRequestSchema = type({})

export type GetChangeLogsRequest = typeof GetChangeLogsRequestSchema.infer

export const GetControlRequestSchema = type({})

export type GetControlRequest = typeof GetControlRequestSchema.infer

export const GetDelegationsRequestSchema = type({})

export type GetDelegationsRequest = typeof GetDelegationsRequestSchema.infer

export const GetEvidenceByEvidenceFolderRequestSchema = type({})

export type GetEvidenceByEvidenceFolderRequest =
  typeof GetEvidenceByEvidenceFolderRequestSchema.infer

export const GetEvidenceFolderRequestSchema = type({})

export type GetEvidenceFolderRequest = typeof GetEvidenceFolderRequestSchema.infer

export const GetEvidenceFoldersByAssessmentControlRequestSchema = type({})

export type GetEvidenceFoldersByAssessmentControlRequest =
  typeof GetEvidenceFoldersByAssessmentControlRequestSchema.infer

export const GetEvidenceFoldersByAssessmentRequestSchema = type({})

export type GetEvidenceFoldersByAssessmentRequest =
  typeof GetEvidenceFoldersByAssessmentRequestSchema.infer

export const GetEvidenceRequestSchema = type({})

export type GetEvidenceRequest = typeof GetEvidenceRequestSchema.infer

export const GetInsightsByAssessmentRequestSchema = type({})

export type GetInsightsByAssessmentRequest = typeof GetInsightsByAssessmentRequestSchema.infer

export const GetInsightsRequestSchema = type({})

export type GetInsightsRequest = typeof GetInsightsRequestSchema.infer

export const GetOrganizationAdminAccountRequestSchema = type({})

export type GetOrganizationAdminAccountRequest =
  typeof GetOrganizationAdminAccountRequestSchema.infer

export const GetServicesInScopeRequestSchema = type({})

export type GetServicesInScopeRequest = typeof GetServicesInScopeRequestSchema.infer

export const SettingAttributeSchema = type(
  "'ALL' | 'IS_AWS_ORG_ENABLED' | 'SNS_TOPIC' | 'DEFAULT_ASSESSMENT_REPORTS_DESTINATION' | 'DEFAULT_PROCESS_OWNERS' | 'EVIDENCE_FINDER_ENABLEMENT' | 'DEREGISTRATION_POLICY'",
)

export type SettingAttribute = typeof SettingAttributeSchema.infer

export const GetSettingsRequestSchema = type({})

export type GetSettingsRequest = typeof GetSettingsRequestSchema.infer

export const ListAssessmentControlInsightsByControlDomainRequestSchema = type({})

export type ListAssessmentControlInsightsByControlDomainRequest =
  typeof ListAssessmentControlInsightsByControlDomainRequestSchema.infer

export const ListAssessmentFrameworkShareRequestsRequestSchema = type({})

export type ListAssessmentFrameworkShareRequestsRequest =
  typeof ListAssessmentFrameworkShareRequestsRequestSchema.infer

export const ListAssessmentFrameworksRequestSchema = type({})

export type ListAssessmentFrameworksRequest = typeof ListAssessmentFrameworksRequestSchema.infer

export const ListAssessmentReportsRequestSchema = type({})

export type ListAssessmentReportsRequest = typeof ListAssessmentReportsRequestSchema.infer

export const ListAssessmentsRequestSchema = type({})

export type ListAssessmentsRequest = typeof ListAssessmentsRequestSchema.infer

export const ListControlDomainInsightsByAssessmentRequestSchema = type({})

export type ListControlDomainInsightsByAssessmentRequest =
  typeof ListControlDomainInsightsByAssessmentRequestSchema.infer

export const ListControlDomainInsightsRequestSchema = type({})

export type ListControlDomainInsightsRequest = typeof ListControlDomainInsightsRequestSchema.infer

export const ListControlInsightsByControlDomainRequestSchema = type({})

export type ListControlInsightsByControlDomainRequest =
  typeof ListControlInsightsByControlDomainRequestSchema.infer

export const ListControlsRequestSchema = type({})

export type ListControlsRequest = typeof ListControlsRequestSchema.infer

export const ListKeywordsForDataSourceRequestSchema = type({})

export type ListKeywordsForDataSourceRequest = typeof ListKeywordsForDataSourceRequestSchema.infer

export const ListNotificationsRequestSchema = type({})

export type ListNotificationsRequest = typeof ListNotificationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const RegisterAccountRequestSchema = type({
  'kmsKey?': type(KmsKeySchema).and(type('unknown').describe(' The KMS key details. ')),
  'delegatedAdminAccount?': type(AccountIdSchema).and(
    type('unknown').describe(' The delegated administrator account for Audit Manager. '),
  ),
})

export type RegisterAccountRequest = typeof RegisterAccountRequestSchema.infer

export const RegisterOrganizationAdminAccountRequestSchema = type({
  adminAccountId: type(AccountIdSchema).and(
    type('unknown').describe(' The identifier for the delegated administrator account. '),
  ),
})

export type RegisterOrganizationAdminAccountRequest =
  typeof RegisterOrganizationAdminAccountRequestSchema.infer

export const ShareRequestActionSchema = type("'ACCEPT' | 'DECLINE' | 'REVOKE'")

export type ShareRequestAction = typeof ShareRequestActionSchema.infer

export const SnsArnSchema = type('string')
  .and(/^arn:.*:sns:.*|NONE/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SnsArn = typeof SnsArnSchema.infer

export const StartAssessmentFrameworkShareRequestSchema = type({
  destinationAccount: type(AccountIdSchema).and(
    type('unknown').describe(' The Amazon Web Services account of the recipient. '),
  ),
  destinationRegion: type(RegionSchema).and(
    type('unknown').describe(' The Amazon Web Services Region of the recipient. '),
  ),
  'comment?': type(ShareRequestCommentSchema).and(
    type('unknown').describe(' An optional comment from the sender about the share request. '),
  ),
})

export type StartAssessmentFrameworkShareRequest =
  typeof StartAssessmentFrameworkShareRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(' The tags that are associated with the resource. '),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAssessmentControlRequestSchema = type({
  'controlStatus?': type(ControlStatusSchema).and(
    type('unknown').describe(' The status of the control. '),
  ),
  'commentBody?': type(ControlCommentBodySchema).and(
    type('unknown').describe(' The comment body text for the control. '),
  ),
})

export type UpdateAssessmentControlRequest = typeof UpdateAssessmentControlRequestSchema.infer

export const UpdateAssessmentControlSetStatusRequestSchema = type({
  status: type(ControlSetStatusSchema).and(
    type('unknown').describe(" The status of the control set that's being updated. "),
  ),
  comment: type(DelegationCommentSchema).and(
    type('unknown').describe(" The comment that's related to the status update. "),
  ),
})

export type UpdateAssessmentControlSetStatusRequest =
  typeof UpdateAssessmentControlSetStatusRequestSchema.infer

export const UpdateAssessmentFrameworkControlSetsSchema = type(
  type(UpdateAssessmentFrameworkControlSetSchema).array(),
).and(type('unknown[] >= 1'))

export type UpdateAssessmentFrameworkControlSets =
  typeof UpdateAssessmentFrameworkControlSetsSchema.infer

export const UpdateAssessmentFrameworkRequestSchema = type({
  name: type(FrameworkNameSchema).and(
    type('unknown').describe(' The name of the framework to be updated. '),
  ),
  'description?': type(FrameworkDescriptionSchema).and(
    type('unknown').describe(' The description of the updated framework. '),
  ),
  'complianceType?': type(ComplianceTypeSchema).and(
    type('unknown').describe(
      ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
    ),
  ),
  controlSets: type(UpdateAssessmentFrameworkControlSetsSchema).and(
    type('unknown').describe(' The control sets that are associated with the framework. '),
  ),
})

export type UpdateAssessmentFrameworkRequest = typeof UpdateAssessmentFrameworkRequestSchema.infer

export const UpdateAssessmentFrameworkShareRequestSchema = type({
  requestType: type(ShareRequestTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the share request is a sent request or a received request.',
    ),
  ),
  action: type(ShareRequestActionSchema).and(
    type('unknown').describe('Specifies the update action for the share request.'),
  ),
})

export type UpdateAssessmentFrameworkShareRequest =
  typeof UpdateAssessmentFrameworkShareRequestSchema.infer

export const UpdateAssessmentRequestSchema = type({
  'assessmentName?': type(AssessmentNameSchema).and(
    type('unknown').describe(' The name of the assessment to be updated. '),
  ),
  'assessmentDescription?': type(AssessmentDescriptionSchema).and(
    type('unknown').describe(' The description of the assessment. '),
  ),
  scope: type(ScopeSchema).and(type('unknown').describe(' The scope of the assessment. ')),
  'assessmentReportsDestination?': type(AssessmentReportsDestinationSchema).and(
    type('unknown').describe(
      " The assessment report storage destination for the assessment that's being updated. ",
    ),
  ),
  'roles?': type(RolesSchema).and(
    type('unknown').describe(' The list of roles for the assessment. '),
  ),
})

export type UpdateAssessmentRequest = typeof UpdateAssessmentRequestSchema.infer

export const UpdateAssessmentStatusRequestSchema = type({
  status: type(AssessmentStatusSchema).and(
    type('unknown').describe(' The current status of the assessment. '),
  ),
})

export type UpdateAssessmentStatusRequest = typeof UpdateAssessmentStatusRequestSchema.infer

export const UpdateControlRequestSchema = type({
  name: type(ControlNameSchema).and(type('unknown').describe(' The name of the updated control. ')),
  'description?': type(ControlDescriptionSchema).and(
    type('unknown').describe(' The optional description of the control. '),
  ),
  'testingInformation?': type(TestingInformationSchema).and(
    type('unknown').describe(
      ' The steps that you should follow to determine if the control is met. ',
    ),
  ),
  'actionPlanTitle?': type(ActionPlanTitleSchema).and(
    type('unknown').describe(' The title of the action plan for remediating the control. '),
  ),
  'actionPlanInstructions?': type(ActionPlanInstructionsSchema).and(
    type('unknown').describe(
      " The recommended actions to carry out if the control isn't fulfilled. ",
    ),
  ),
  controlMappingSources: type(ControlMappingSourcesSchema).and(
    type('unknown').describe(' The data mapping sources for the control. '),
  ),
})

export type UpdateControlRequest = typeof UpdateControlRequestSchema.infer

export const UpdateSettingsRequestSchema = type({
  'snsTopic?': type(SnsArnSchema).and(
    type('unknown').describe(
      ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
    ),
  ),
  'defaultAssessmentReportsDestination?': type(AssessmentReportsDestinationSchema).and(
    type('unknown').describe(' The default storage destination for assessment reports. '),
  ),
  'defaultProcessOwners?': type(RolesSchema).and(
    type('unknown').describe(' A list of the default audit owners. '),
  ),
  'kmsKey?': type(KmsKeySchema).and(type('unknown').describe(' The KMS key details. ')),
  'evidenceFinderEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
    ),
  ),
  'deregistrationPolicy?': type(DeregistrationPolicySchema).and(
    type('unknown').describe(
      'The deregistration policy for your Audit Manager data. You can use this attribute to determine how your data is handled when you deregister Audit Manager.',
    ),
  ),
})

export type UpdateSettingsRequest = typeof UpdateSettingsRequestSchema.infer

export const ValidateAssessmentReportIntegrityRequestSchema = type({
  s3RelativePath: type(S3UrlSchema).and(
    type('unknown').describe(
      ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
    ),
  ),
})

export type ValidateAssessmentReportIntegrityRequest =
  typeof ValidateAssessmentReportIntegrityRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putAssessmentsAssessmentIdAssociateToAssessmentReportHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      evidenceFolderId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(' The identifier for the folder that the evidence is stored in. '),
    })['~standard'],
  },
  response: { '~standard': AssociateAssessmentReportEvidenceFolderResponseSchema['~standard'] },
})

export const putAssessmentsAssessmentIdBatchAssociateToAssessmentReportHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      evidenceFolderId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(' The identifier for the folder that the evidence is stored in. '),
      evidenceIds: type(type(UUIDSchema).array())
        .and(type('0 <= unknown[] <= 50'))
        .describe(' The list of evidence identifiers. '),
    })['~standard'],
  },
  response: { '~standard': BatchAssociateAssessmentReportEvidenceResponseSchema['~standard'] },
})

export const putAssessmentsAssessmentIdDelegationsHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      delegationIds: type(type(UUIDSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(' The identifiers for the delegations. '),
    })['~standard'],
  },
  response: { '~standard': BatchDeleteDelegationByAssessmentResponseSchema['~standard'] },
})

export const postAssessmentsAssessmentIdDelegationsHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      createDelegationRequests: type(type(CreateDelegationRequestSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(' The API request to batch create delegations in Audit Manager. '),
    })['~standard'],
  },
  response: { '~standard': BatchCreateDelegationByAssessmentResponseSchema['~standard'] },
})

export const putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportHandler = defineHandler(
  {
    param: {
      '~standard': type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(' The identifier for the folder that the evidence is stored in. '),
        evidenceIds: type(type(UUIDSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(' The list of evidence identifiers. '),
      })['~standard'],
    },
    response: { '~standard': BatchDisassociateAssessmentReportEvidenceResponseSchema['~standard'] },
  },
)

export const postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceHandler =
  defineHandler({
    param: {
      '~standard': type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        manualEvidence: type(type(ManualEvidenceSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(' The list of manual evidence objects. '),
      })['~standard'],
    },
    response: { '~standard': BatchImportEvidenceToAssessmentControlResponseSchema['~standard'] },
  })

export const getAssessmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': "'ACTIVE' | 'INACTIVE'",
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssessmentsResponseSchema['~standard'] },
})

export const postAssessmentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[^\\]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the assessment to be created. '),
      'description?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The optional description of the assessment to be created. '),
      assessmentReportsDestination: type({
        'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
          type('unknown').describe(' The destination type, such as Amazon S3. '),
        ),
        'destination?': type(S3UrlSchema).and(
          type('unknown').describe(' The destination of the assessment report. '),
        ),
      }).describe(
        ' The location where Audit Manager saves assessment reports for the given assessment. ',
      ),
      scope: type({
        'awsAccounts?': type(AWSAccountsSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
          ),
        ),
        'awsServices?': type(AWSServicesSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services services that are included in the scope of the assessment. ',
          ),
        ),
      }).describe(
        ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
      ),
      roles: type(RoleSchema).array().describe(' The list of roles for the assessment. '),
      frameworkId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(' The identifier for the framework that the assessment will be created from. '),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        ' The tags that are associated with the assessment. ',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateAssessmentResponseSchema['~standard'] },
})

export const postAssessmentsAssessmentIdReportsHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[a-zA-Z0-9-_\.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the new assessment report. '),
      'description?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description of the assessment report. '),
      'queryStatement?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateAssessmentReportResponseSchema['~standard'] },
})

export const getAssessmentsAssessmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAssessmentResponseSchema['~standard'] },
})

export const putAssessmentsAssessmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'assessmentName?': type('string')
        .and(/^[^\\]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the assessment to be updated. '),
      'assessmentDescription?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description of the assessment. '),
      scope: type({
        'awsAccounts?': type(AWSAccountsSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
          ),
        ),
        'awsServices?': type(AWSServicesSchema).and(
          type('unknown').describe(
            ' The Amazon Web Services services that are included in the scope of the assessment. ',
          ),
        ),
      }).describe(
        ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
      ),
      'assessmentReportsDestination?': type({
        'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
          type('unknown').describe(' The destination type, such as Amazon S3. '),
        ),
        'destination?': type(S3UrlSchema).and(
          type('unknown').describe(' The destination of the assessment report. '),
        ),
      }).describe(
        ' The location where Audit Manager saves assessment reports for the given assessment. ',
      ),
      'roles?': type(RoleSchema).array().describe(' The list of roles for the assessment. '),
    })['~standard'],
  },
  response: { '~standard': UpdateAssessmentResponseSchema['~standard'] },
})

export const deleteAssessmentsAssessmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAssessmentResponseSchema['~standard'] },
})

export const deleteAssessmentsAssessmentIdReportsAssessmentReportIdHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      assessmentReportId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAssessmentReportResponseSchema['~standard'] },
})

export const putAssessmentsAssessmentIdDisassociateFromAssessmentReportHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      evidenceFolderId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(' The unique identifier for the folder that the evidence is stored in. '),
    })['~standard'],
  },
  response: { '~standard': DisassociateAssessmentReportEvidenceFolderResponseSchema['~standard'] },
})

export const getAssessmentsAssessmentIdReportsAssessmentReportIdUrlHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentReportId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAssessmentReportUrlResponseSchema['~standard'] },
})

export const getAssessmentsAssessmentIdChangelogsHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'controlSetId?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      'controlId?': type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetChangeLogsResponseSchema['~standard'] },
})

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        evidenceId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetEvidenceResponseSchema['~standard'] },
  })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceHandler =
  defineHandler({
    param: {
      '~standard': type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Max results in the page.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetEvidenceByEvidenceFolderResponseSchema['~standard'] },
  })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetEvidenceFolderResponseSchema['~standard'] },
  })

export const getAssessmentsAssessmentIdEvidenceFoldersHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEvidenceFoldersByAssessmentResponseSchema['~standard'] },
})

export const getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Max results in the page.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetEvidenceFoldersByAssessmentControlResponseSchema['~standard'] },
  })

export const putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'controlStatus?': type("'UNDER_REVIEW' | 'REVIEWED' | 'INACTIVE'").describe(
          ' The status of the control. ',
        ),
        'commentBody?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(' The comment body text for the control. '),
      })['~standard'],
    },
    response: { '~standard': UpdateAssessmentControlResponseSchema['~standard'] },
  })

export const putAssessmentsAssessmentIdControlSetsControlSetIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      controlSetId: type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      status: type("'ACTIVE' | 'UNDER_REVIEW' | 'REVIEWED'").describe(
        " The status of the control set that's being updated. ",
      ),
      comment: type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
        .describe(" The comment that's related to the status update. "),
    })['~standard'],
  },
  response: { '~standard': UpdateAssessmentControlSetStatusResponseSchema['~standard'] },
})

export const putAssessmentsAssessmentIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      status: type("'ACTIVE' | 'INACTIVE'").describe(' The current status of the assessment. '),
    })['~standard'],
  },
  response: { '~standard': UpdateAssessmentStatusResponseSchema['~standard'] },
})

export const postAssessmentFrameworksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[^\\]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the new custom framework. '),
      'description?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' An optional description for the new custom framework. '),
      'complianceType?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
        ),
      controlSets: type(type(CreateAssessmentFrameworkControlSetSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(' The control sets that are associated with the framework. '),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        ' The tags that are associated with the framework. ',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateAssessmentFrameworkResponseSchema['~standard'] },
})

export const getAssessmentFrameworksFrameworkIdHandler = defineHandler({
  param: {
    '~standard': type({
      frameworkId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAssessmentFrameworkResponseSchema['~standard'] },
})

export const putAssessmentFrameworksFrameworkIdHandler = defineHandler({
  param: {
    '~standard': type({
      frameworkId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[^\\]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the framework to be updated. '),
      'description?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description of the updated framework. '),
      'complianceType?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
        ),
      controlSets: type(type(UpdateAssessmentFrameworkControlSetSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(' The control sets that are associated with the framework. '),
    })['~standard'],
  },
  response: { '~standard': UpdateAssessmentFrameworkResponseSchema['~standard'] },
})

export const deleteAssessmentFrameworksFrameworkIdHandler = defineHandler({
  param: {
    '~standard': type({
      frameworkId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAssessmentFrameworkResponseSchema['~standard'] },
})

export const postAssessmentFrameworksFrameworkIdShareRequestsHandler = defineHandler({
  param: {
    '~standard': type({
      frameworkId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      destinationAccount: type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe(' The Amazon Web Services account of the recipient. '),
      destinationRegion: type('string')
        .and(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)
        .describe(' The Amazon Web Services Region of the recipient. '),
      'comment?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(' An optional comment from the sender about the share request. '),
    })['~standard'],
  },
  response: { '~standard': StartAssessmentFrameworkShareResponseSchema['~standard'] },
})

export const postControlsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[^\\]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the control. '),
      'description?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description of the control. '),
      'testingInformation?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The steps to follow to determine if the control is satisfied. '),
      'actionPlanTitle?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The title of the action plan for remediating the control. '),
      'actionPlanInstructions?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(" The recommended actions to carry out if the control isn't fulfilled. "),
      controlMappingSources: type(type(CreateControlMappingSourceSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(' The data mapping sources for the control. '),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        ' The tags that are associated with the control. ',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateControlResponseSchema['~standard'] },
})

export const getControlsControlIdHandler = defineHandler({
  param: {
    '~standard': type({
      controlId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetControlResponseSchema['~standard'] },
})

export const putControlsControlIdHandler = defineHandler({
  param: {
    '~standard': type({
      controlId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[^\\]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The name of the updated control. '),
      'description?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The optional description of the control. '),
      'testingInformation?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The steps that you should follow to determine if the control is met. '),
      'actionPlanTitle?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe(' The title of the action plan for remediating the control. '),
      'actionPlanInstructions?': type('string')
        .and(/^[\w\W\s\S]*$/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(" The recommended actions to carry out if the control isn't fulfilled. "),
      controlMappingSources: type(type(ControlMappingSourceSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(' The data mapping sources for the control. '),
    })['~standard'],
  },
  response: { '~standard': UpdateControlResponseSchema['~standard'] },
})

export const deleteControlsControlIdHandler = defineHandler({
  param: {
    '~standard': type({
      controlId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteControlResponseSchema['~standard'] },
})

export const deleteAssessmentFrameworkShareRequestsRequestIdRequestTypeHandler = defineHandler({
  param: {
    '~standard': type({
      requestId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ requestType: "'SENT' | 'RECEIVED'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAssessmentFrameworkShareResponseSchema['~standard'] },
})

export const putAssessmentFrameworkShareRequestsRequestIdHandler = defineHandler({
  param: {
    '~standard': type({
      requestId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      requestType: type("'SENT' | 'RECEIVED'").describe(
        'Specifies whether the share request is a sent request or a received request.',
      ),
      action: type("'ACCEPT' | 'DECLINE' | 'REVOKE'").describe(
        'Specifies the update action for the share request.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateAssessmentFrameworkShareResponseSchema['~standard'] },
})

export const postAccountDeregisterAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeregisterAccountResponseSchema['~standard'] },
})

export const postAccountDeregisterOrganizationAdminAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'adminAccountId?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe(' The identifier for the administrator account. '),
    })['~standard'],
  },
  response: { '~standard': DeregisterOrganizationAdminAccountResponseSchema['~standard'] },
})

export const getAccountStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAccountStatusResponseSchema['~standard'] },
})

export const getAccountOrganizationAdminAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetOrganizationAdminAccountResponseSchema['~standard'] },
})

export const postAccountRegisterAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'kmsKey?': type('string')
        .and(/^arn:.*:kms:.*|DEFAULT/)
        .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(' The KMS key details. '),
      'delegatedAdminAccount?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe(' The delegated administrator account for Audit Manager. '),
    })['~standard'],
  },
  response: { '~standard': RegisterAccountResponseSchema['~standard'] },
})

export const postAccountRegisterOrganizationAdminAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      adminAccountId: type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe(' The identifier for the delegated administrator account. '),
    })['~standard'],
  },
  response: { '~standard': RegisterOrganizationAdminAccountResponseSchema['~standard'] },
})

export const getDelegationsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDelegationsResponseSchema['~standard'] },
})

export const getInsightsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetInsightsResponseSchema['~standard'] },
})

export const getInsightsAssessmentsAssessmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetInsightsByAssessmentResponseSchema['~standard'] },
})

export const getInsightsControlsByAssessmentControlDomainIdAssessmentIdHandler = defineHandler({
  query: {
    '~standard': type({
      controlDomainId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': ListAssessmentControlInsightsByControlDomainResponseSchema['~standard'],
  },
})

export const getInsightsControlDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListControlDomainInsightsResponseSchema['~standard'] },
})

export const getInsightsControlDomainsByAssessmentAssessmentIdHandler = defineHandler({
  query: {
    '~standard': type({
      assessmentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListControlDomainInsightsByAssessmentResponseSchema['~standard'] },
})

export const getInsightsControlsControlDomainIdHandler = defineHandler({
  query: {
    '~standard': type({
      controlDomainId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListControlInsightsByControlDomainResponseSchema['~standard'] },
})

export const getServicesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetServicesInScopeResponseSchema['~standard'] },
})

export const getSettingsAttributeHandler = defineHandler({
  param: {
    '~standard': type({
      attribute:
        "'ALL' | 'IS_AWS_ORG_ENABLED' | 'SNS_TOPIC' | 'DEFAULT_ASSESSMENT_REPORTS_DESTINATION' | 'DEFAULT_PROCESS_OWNERS' | 'EVIDENCE_FINDER_ENABLEMENT' | 'DEREGISTRATION_POLICY'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSettingsResponseSchema['~standard'] },
})

export const putSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'snsTopic?': type('string')
        .and(/^arn:.*:sns:.*|NONE/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
        ),
      'defaultAssessmentReportsDestination?': type({
        'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
          type('unknown').describe(' The destination type, such as Amazon S3. '),
        ),
        'destination?': type(S3UrlSchema).and(
          type('unknown').describe(' The destination of the assessment report. '),
        ),
      }).describe(
        ' The location where Audit Manager saves assessment reports for the given assessment. ',
      ),
      'defaultProcessOwners?': type(RoleSchema)
        .array()
        .describe(' A list of the default audit owners. '),
      'kmsKey?': type('string')
        .and(/^arn:.*:kms:.*|DEFAULT/)
        .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(' The KMS key details. '),
      'evidenceFinderEnabled?': type('boolean').describe(
        '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
      ),
      'deregistrationPolicy?': type({
        'deleteResources?': type(DeleteResourcesSchema).and(
          type('unknown').describe(
            '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
          ),
        ),
      }).describe(
        '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateSettingsResponseSchema['~standard'] },
})

export const getAssessmentFrameworkShareRequestsRequestTypeHandler = defineHandler({
  query: {
    '~standard': type({
      requestType: "'SENT' | 'RECEIVED'",
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssessmentFrameworkShareRequestsResponseSchema['~standard'] },
})

export const getAssessmentFrameworksFrameworkTypeHandler = defineHandler({
  query: {
    '~standard': type({
      frameworkType: "'Standard' | 'Custom'",
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssessmentFrameworksResponseSchema['~standard'] },
})

export const getAssessmentReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssessmentReportsResponseSchema['~standard'] },
})

export const postAssessmentReportsIntegrityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      s3RelativePath: type('string')
        .and(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
        ),
    })['~standard'],
  },
  response: { '~standard': ValidateAssessmentReportIntegrityResponseSchema['~standard'] },
})

export const getControlsControlTypeHandler = defineHandler({
  query: {
    '~standard': type({
      controlType: "'Standard' | 'Custom'",
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListControlsResponseSchema['~standard'] },
})

export const getDataSourceKeywordsSourceHandler = defineHandler({
  query: {
    '~standard': type({
      source: "'AWS_Cloudtrail' | 'AWS_Config' | 'AWS_Security_Hub' | 'AWS_API_Call' | 'MANUAL'",
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListKeywordsForDataSourceResponseSchema['~standard'] },
})

export const getNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNotificationsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:.*:auditmanager:.*/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:.*:auditmanager:.*/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        ' The tags that are associated with the resource. ',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:.*:auditmanager:.*/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
