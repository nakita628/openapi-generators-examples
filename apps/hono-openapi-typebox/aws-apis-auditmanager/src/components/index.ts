import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssociateAssessmentReportEvidenceFolderResponseSchema = Type.Object(
  {},
  { ref: 'AssociateAssessmentReportEvidenceFolderResponse' },
)

export type AssociateAssessmentReportEvidenceFolderResponse = Static<
  typeof AssociateAssessmentReportEvidenceFolderResponseSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type UUID = Static<typeof UUIDSchema>

export const EvidenceIdsSchema = Type.Array(UUIDSchema, {
  ref: 'EvidenceIds',
  minItems: 0,
  maxItems: 50,
})

export type EvidenceIds = Static<typeof EvidenceIdsSchema>

export const ErrorCodeSchema = Type.String({
  ref: 'ErrorCode',
  pattern: '[0-9]{3}',
  minLength: 3,
  maxLength: 3,
})

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({
  ref: 'ErrorMessage',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 300,
})

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const AssessmentReportEvidenceErrorSchema = Type.Object(
  {
    evidenceId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: ' The identifier for the evidence. ' })]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: ' The error code that was returned. ' }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: ' The error message that was returned. ' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentReportEvidenceError',
    description:
      ' An error entity for assessment report evidence errors. This is used to provide more meaningful errors than a simple string message. ',
  },
)

export type AssessmentReportEvidenceError = Static<typeof AssessmentReportEvidenceErrorSchema>

export const AssessmentReportEvidenceErrorsSchema = Type.Array(
  AssessmentReportEvidenceErrorSchema,
  { ref: 'AssessmentReportEvidenceErrors' },
)

export type AssessmentReportEvidenceErrors = Static<typeof AssessmentReportEvidenceErrorsSchema>

export const BatchAssociateAssessmentReportEvidenceResponseSchema = Type.Object(
  {
    evidenceIds: Type.Optional(
      Type.Intersect([
        EvidenceIdsSchema,
        Type.Any({ description: ' The list of evidence identifiers. ' }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        AssessmentReportEvidenceErrorsSchema,
        Type.Any({
          description:
            ' A list of errors that the <code>BatchAssociateAssessmentReportEvidence</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchAssociateAssessmentReportEvidenceResponse' },
)

export type BatchAssociateAssessmentReportEvidenceResponse = Static<
  typeof BatchAssociateAssessmentReportEvidenceResponseSchema
>

export const AssessmentNameSchema = Type.String({
  ref: 'AssessmentName',
  pattern: '^[^\\\\]*$',
  minLength: 1,
  maxLength: 300,
})

export type AssessmentName = Static<typeof AssessmentNameSchema>

export const DelegationStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('UNDER_REVIEW'), Type.Literal('COMPLETE')],
  { ref: 'DelegationStatus' },
)

export type DelegationStatus = Static<typeof DelegationStatusSchema>

export const IamArnSchema = Type.String({
  ref: 'IamArn',
  pattern: '^arn:.*:iam:.*',
  minLength: 20,
  maxLength: 2048,
})

export type IamArn = Static<typeof IamArnSchema>

export const RoleTypeSchema = Type.Union(
  [Type.Literal('PROCESS_OWNER'), Type.Literal('RESOURCE_OWNER')],
  { ref: 'RoleType' },
)

export type RoleType = Static<typeof RoleTypeSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ControlSetIdSchema = Type.String({
  ref: 'ControlSetId',
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 300,
})

export type ControlSetId = Static<typeof ControlSetIdSchema>

export const DelegationCommentSchema = Type.String({
  ref: 'DelegationComment',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 350,
})

export type DelegationComment = Static<typeof DelegationCommentSchema>

export const CreatedBySchema = Type.String({
  ref: 'CreatedBy',
  pattern: '^[a-zA-Z0-9\\s-_()\\[\\]]+$',
  minLength: 1,
  maxLength: 100,
})

export type CreatedBy = Static<typeof CreatedBySchema>

export const DelegationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the delegation. ' }),
      ]),
    ),
    assessmentName: Type.Optional(
      Type.Intersect([
        AssessmentNameSchema,
        Type.Any({
          description: " The name of the assessment that's associated with the delegation. ",
        }),
      ]),
    ),
    assessmentId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description: " The identifier for the assessment that's associated with the delegation. ",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DelegationStatusSchema,
        Type.Any({ description: ' The status of the delegation. ' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        IamArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the IAM role. ' }),
      ]),
    ),
    roleType: Type.Optional(
      Type.Intersect([
        RoleTypeSchema,
        Type.Any({
          description:
            '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' Specifies when the delegation was created. ' }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' Specifies when the delegation was last updated. ' }),
      ]),
    ),
    controlSetId: Type.Optional(
      Type.Intersect([
        ControlSetIdSchema,
        Type.Any({
          description:
            " The identifier for the control set that's associated with the delegation. ",
        }),
      ]),
    ),
    comment: Type.Optional(
      Type.Intersect([
        DelegationCommentSchema,
        Type.Any({ description: " The comment that's related to the delegation. " }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({ description: ' The user or role that created the delegation. ' }),
      ]),
    ),
  },
  { ref: 'Delegation', description: ' The assignment of a control set to a delegate for review. ' },
)

export type Delegation = Static<typeof DelegationSchema>

export const DelegationsSchema = Type.Array(DelegationSchema, { ref: 'Delegations' })

export type Delegations = Static<typeof DelegationsSchema>

export const CreateDelegationRequestSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Intersect([
        DelegationCommentSchema,
        Type.Any({ description: " A comment that's related to the delegation request. " }),
      ]),
    ),
    controlSetId: Type.Optional(
      Type.Intersect([
        ControlSetIdSchema,
        Type.Any({ description: ' The unique identifier for the control set. ' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        IamArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the IAM role. ' }),
      ]),
    ),
    roleType: Type.Optional(
      Type.Intersect([
        RoleTypeSchema,
        Type.Any({
          description:
            '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDelegationRequest',
    description:
      " A collection of attributes that's used to create a delegation for an assessment in Audit Manager. ",
  },
)

export type CreateDelegationRequest = Static<typeof CreateDelegationRequestSchema>

export const BatchCreateDelegationByAssessmentErrorSchema = Type.Object(
  {
    createDelegationRequest: Type.Optional(
      Type.Intersect([
        CreateDelegationRequestSchema,
        Type.Any({
          description: ' The API request to batch create delegations in Audit Manager. ',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            ' The error code that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            ' The error message that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchCreateDelegationByAssessmentError',
    description:
      ' An error entity for the <code>BatchCreateDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
  },
)

export type BatchCreateDelegationByAssessmentError = Static<
  typeof BatchCreateDelegationByAssessmentErrorSchema
>

export const BatchCreateDelegationByAssessmentErrorsSchema = Type.Array(
  BatchCreateDelegationByAssessmentErrorSchema,
  { ref: 'BatchCreateDelegationByAssessmentErrors' },
)

export type BatchCreateDelegationByAssessmentErrors = Static<
  typeof BatchCreateDelegationByAssessmentErrorsSchema
>

export const BatchCreateDelegationByAssessmentResponseSchema = Type.Object(
  {
    delegations: Type.Optional(
      Type.Intersect([
        DelegationsSchema,
        Type.Any({ description: ' The delegations that are associated with the assessment. ' }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        BatchCreateDelegationByAssessmentErrorsSchema,
        Type.Any({
          description:
            ' A list of errors that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchCreateDelegationByAssessmentResponse' },
)

export type BatchCreateDelegationByAssessmentResponse = Static<
  typeof BatchCreateDelegationByAssessmentResponseSchema
>

export const BatchDeleteDelegationByAssessmentErrorSchema = Type.Object(
  {
    delegationId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The identifier for the delegation. ' }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            ' The error code that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            ' The error message that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchDeleteDelegationByAssessmentError',
    description:
      ' An error entity for the <code>BatchDeleteDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
  },
)

export type BatchDeleteDelegationByAssessmentError = Static<
  typeof BatchDeleteDelegationByAssessmentErrorSchema
>

export const BatchDeleteDelegationByAssessmentErrorsSchema = Type.Array(
  BatchDeleteDelegationByAssessmentErrorSchema,
  { ref: 'BatchDeleteDelegationByAssessmentErrors' },
)

export type BatchDeleteDelegationByAssessmentErrors = Static<
  typeof BatchDeleteDelegationByAssessmentErrorsSchema
>

export const BatchDeleteDelegationByAssessmentResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Intersect([
        BatchDeleteDelegationByAssessmentErrorsSchema,
        Type.Any({
          description:
            ' A list of errors that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteDelegationByAssessmentResponse' },
)

export type BatchDeleteDelegationByAssessmentResponse = Static<
  typeof BatchDeleteDelegationByAssessmentResponseSchema
>

export const BatchDisassociateAssessmentReportEvidenceResponseSchema = Type.Object(
  {
    evidenceIds: Type.Optional(
      Type.Intersect([
        EvidenceIdsSchema,
        Type.Any({ description: ' The identifier for the evidence. ' }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        AssessmentReportEvidenceErrorsSchema,
        Type.Any({
          description:
            ' A list of errors that the <code>BatchDisassociateAssessmentReportEvidence</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchDisassociateAssessmentReportEvidenceResponse' },
)

export type BatchDisassociateAssessmentReportEvidenceResponse = Static<
  typeof BatchDisassociateAssessmentReportEvidenceResponseSchema
>

export const S3UrlSchema = Type.String({
  ref: 'S3Url',
  pattern: "^(S|s)3:\\/\\/[a-zA-Z0-9\\-\\.\\(\\)\\'\\*\\_\\!\\/]+$",
  minLength: 1,
  maxLength: 1024,
})

export type S3Url = Static<typeof S3UrlSchema>

export const ManualEvidenceSchema = Type.Object(
  {
    s3ResourcePath: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({ description: ' The Amazon S3 URL that points to a manual evidence object. ' }),
      ]),
    ),
  },
  { ref: 'ManualEvidence', description: " Evidence that's uploaded to Audit Manager manually. " },
)

export type ManualEvidence = Static<typeof ManualEvidenceSchema>

export const BatchImportEvidenceToAssessmentControlErrorSchema = Type.Object(
  {
    manualEvidence: Type.Optional(
      Type.Intersect([
        ManualEvidenceSchema,
        Type.Any({
          description: " Manual evidence that can't be collected automatically by Audit Manager. ",
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            ' The error code that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            ' The error message that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchImportEvidenceToAssessmentControlError',
    description:
      ' An error entity for the <code>BatchImportEvidenceToAssessmentControl</code> API. This is used to provide more meaningful errors than a simple string message. ',
  },
)

export type BatchImportEvidenceToAssessmentControlError = Static<
  typeof BatchImportEvidenceToAssessmentControlErrorSchema
>

export const BatchImportEvidenceToAssessmentControlErrorsSchema = Type.Array(
  BatchImportEvidenceToAssessmentControlErrorSchema,
  { ref: 'BatchImportEvidenceToAssessmentControlErrors' },
)

export type BatchImportEvidenceToAssessmentControlErrors = Static<
  typeof BatchImportEvidenceToAssessmentControlErrorsSchema
>

export const BatchImportEvidenceToAssessmentControlResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Intersect([
        BatchImportEvidenceToAssessmentControlErrorsSchema,
        Type.Any({
          description:
            ' A list of errors that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchImportEvidenceToAssessmentControlResponse' },
)

export type BatchImportEvidenceToAssessmentControlResponse = Static<
  typeof BatchImportEvidenceToAssessmentControlResponseSchema
>

export const AuditManagerArnSchema = Type.String({
  ref: 'AuditManagerArn',
  pattern: '^arn:.*:auditmanager:.*',
  minLength: 20,
  maxLength: 2048,
})

export type AuditManagerArn = Static<typeof AuditManagerArnSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '^[0-9]{12}$',
  minLength: 12,
  maxLength: 12,
})

export type AccountId = Static<typeof AccountIdSchema>

export const EmailAddressSchema = Type.String({
  ref: 'EmailAddress',
  pattern: '^.*@.*$',
  minLength: 1,
  maxLength: 320,
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const AccountNameSchema = Type.String({
  ref: 'AccountName',
  pattern: '^[\\u0020-\\u007E]+$',
  minLength: 1,
  maxLength: 50,
})

export type AccountName = Static<typeof AccountNameSchema>

export const AWSAccountSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The identifier for the Amazon Web Services account. ' }),
      ]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            " The email address that's associated with the Amazon Web Services account. ",
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        AccountNameSchema,
        Type.Any({ description: ' The name of the Amazon Web Services account. ' }),
      ]),
    ),
  },
  {
    ref: 'AWSAccount',
    description:
      ' The wrapper of Amazon Web Services account details, such as account ID or email address. ',
  },
)

export type AWSAccount = Static<typeof AWSAccountSchema>

export const AssessmentDescriptionSchema = Type.String({
  ref: 'AssessmentDescription',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export type AssessmentDescription = Static<typeof AssessmentDescriptionSchema>

export const ComplianceTypeSchema = Type.String({
  ref: 'ComplianceType',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 100,
})

export type ComplianceType = Static<typeof ComplianceTypeSchema>

export const AssessmentStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'AssessmentStatus' },
)

export type AssessmentStatus = Static<typeof AssessmentStatusSchema>

export const AssessmentReportDestinationTypeSchema = Type.Literal('S3', {
  ref: 'AssessmentReportDestinationType',
})

export type AssessmentReportDestinationType = Static<typeof AssessmentReportDestinationTypeSchema>

export const AssessmentReportsDestinationSchema = Type.Object(
  {
    destinationType: Type.Optional(
      Type.Intersect([
        AssessmentReportDestinationTypeSchema,
        Type.Any({ description: ' The destination type, such as Amazon S3. ' }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        S3UrlSchema,
        Type.Any({ description: ' The destination of the assessment report. ' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentReportsDestination',
    description:
      ' The location where Audit Manager saves assessment reports for the given assessment. ',
  },
)

export type AssessmentReportsDestination = Static<typeof AssessmentReportsDestinationSchema>

export const AWSAccountsSchema = Type.Array(AWSAccountSchema, { ref: 'AWSAccounts' })

export type AWSAccounts = Static<typeof AWSAccountsSchema>

export const AWSServiceNameSchema = Type.String({
  ref: 'AWSServiceName',
  pattern: '^[a-zA-Z0-9-\\s().]+$',
  minLength: 1,
  maxLength: 40,
})

export type AWSServiceName = Static<typeof AWSServiceNameSchema>

export const AWSServiceSchema = Type.Object(
  {
    serviceName: Type.Optional(
      Type.Intersect([
        AWSServiceNameSchema,
        Type.Any({ description: ' The name of the Amazon Web Service. ' }),
      ]),
    ),
  },
  {
    ref: 'AWSService',
    description:
      '<p> An Amazon Web Service such as Amazon S3 or CloudTrail. </p> <p>For an example of how to find an Amazon Web Service name and how to define it in your assessment scope, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_2">Finding an Amazon Web Service name to use in your assessment scope</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_3">Defining an Amazon Web Service name in your assessment scope</a> </p> </li> </ul>',
  },
)

export type AWSService = Static<typeof AWSServiceSchema>

export const AWSServicesSchema = Type.Array(AWSServiceSchema, { ref: 'AWSServices' })

export type AWSServices = Static<typeof AWSServicesSchema>

export const ScopeSchema = Type.Object(
  {
    awsAccounts: Type.Optional(
      Type.Intersect([
        AWSAccountsSchema,
        Type.Any({
          description:
            ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
        }),
      ]),
    ),
    awsServices: Type.Optional(
      Type.Intersect([
        AWSServicesSchema,
        Type.Any({
          description:
            ' The Amazon Web Services services that are included in the scope of the assessment. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Scope',
    description:
      ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
  },
)

export type Scope = Static<typeof ScopeSchema>

export const RoleSchema = Type.Object(
  {
    roleType: Type.Intersect([
      RoleTypeSchema,
      Type.Any({
        description:
          '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
      }),
    ]),
    roleArn: Type.Intersect([
      IamArnSchema,
      Type.Any({ description: ' The Amazon Resource Name (ARN) of the IAM role. ' }),
    ]),
  },
  {
    ref: 'Role',
    description:
      ' The wrapper that contains the Audit Manager role information of the current user. This includes the role type and IAM Amazon Resource Name (ARN). ',
  },
)

export type Role = Static<typeof RoleSchema>

export const RolesSchema = Type.Array(RoleSchema, { ref: 'Roles' })

export type Roles = Static<typeof RolesSchema>

export const AssessmentMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        AssessmentNameSchema,
        Type.Any({ description: ' The name of the assessment. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the assessment. ' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AssessmentDescriptionSchema,
        Type.Any({ description: ' The description of the assessment. ' }),
      ]),
    ),
    complianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            " The name of the compliance standard that's related to the assessment, such as PCI-DSS. ",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AssessmentStatusSchema,
        Type.Any({ description: ' The overall status of the assessment. ' }),
      ]),
    ),
    assessmentReportsDestination: Type.Optional(
      Type.Intersect([
        AssessmentReportsDestinationSchema,
        Type.Any({
          description: ' The destination that evidence reports are stored in for the assessment. ',
        }),
      ]),
    ),
    scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            ' The wrapper of Amazon Web Services accounts and services that are in scope for the assessment. ',
        }),
      ]),
    ),
    roles: Type.Optional(
      Type.Intersect([
        RolesSchema,
        Type.Any({ description: ' The roles that are associated with the assessment. ' }),
      ]),
    ),
    delegations: Type.Optional(
      Type.Intersect([
        DelegationsSchema,
        Type.Any({ description: ' The delegations that are associated with the assessment. ' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' Specifies when the assessment was created. ' }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time of the most recent update. ' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentMetadata',
    description: " The metadata that's associated with the specified assessment. ",
  },
)

export type AssessmentMetadata = Static<typeof AssessmentMetadataSchema>

export const AssessmentFrameworkDescriptionSchema = Type.String({
  ref: 'AssessmentFrameworkDescription',
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 200,
})

export type AssessmentFrameworkDescription = Static<typeof AssessmentFrameworkDescriptionSchema>

export const FilenameSchema = Type.String({
  ref: 'Filename',
  pattern: '^[\\w,\\s-]+\\.[A-Za-z]+$',
  minLength: 1,
  maxLength: 255,
})

export type Filename = Static<typeof FilenameSchema>

export const FrameworkMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        AssessmentNameSchema,
        Type.Any({ description: ' The name of the framework. ' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AssessmentFrameworkDescriptionSchema,
        Type.Any({ description: ' The description of the framework. ' }),
      ]),
    ),
    logo: Type.Optional(
      Type.Intersect([
        FilenameSchema,
        Type.Any({ description: " The logo that's associated with the framework. " }),
      ]),
    ),
    complianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            " The compliance standard that's associated with the framework. For example, this could be PCI DSS or HIPAA. ",
        }),
      ]),
    ),
  },
  {
    ref: 'FrameworkMetadata',
    description: ' The metadata of a framework, such as the name, ID, or description. ',
  },
)

export type FrameworkMetadata = Static<typeof FrameworkMetadataSchema>

export const NonEmptyStringSchema = Type.String({
  ref: 'NonEmptyString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 2048,
})

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const ControlSetStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('UNDER_REVIEW'), Type.Literal('REVIEWED')],
  { ref: 'ControlSetStatus' },
)

export type ControlSetStatus = Static<typeof ControlSetStatusSchema>

export const ControlNameSchema = Type.String({
  ref: 'ControlName',
  pattern: '^[^\\\\]*$',
  minLength: 1,
  maxLength: 300,
})

export type ControlName = Static<typeof ControlNameSchema>

export const ControlDescriptionSchema = Type.String({
  ref: 'ControlDescription',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export type ControlDescription = Static<typeof ControlDescriptionSchema>

export const ControlStatusSchema = Type.Union(
  [Type.Literal('UNDER_REVIEW'), Type.Literal('REVIEWED'), Type.Literal('INACTIVE')],
  { ref: 'ControlStatus' },
)

export type ControlStatus = Static<typeof ControlStatusSchema>

export const ControlResponseSchema = Type.Union(
  [Type.Literal('MANUAL'), Type.Literal('AUTOMATE'), Type.Literal('DEFER'), Type.Literal('IGNORE')],
  { ref: 'ControlResponse' },
)

export type ControlResponse = Static<typeof ControlResponseSchema>

export const UsernameSchema = Type.String({
  ref: 'Username',
  pattern: '^[a-zA-Z0-9-_()\\s\\+=,.@]+$',
  minLength: 1,
  maxLength: 128,
})

export type Username = Static<typeof UsernameSchema>

export const ControlCommentBodySchema = Type.String({
  ref: 'ControlCommentBody',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 500,
})

export type ControlCommentBody = Static<typeof ControlCommentBodySchema>

export const ControlCommentSchema = Type.Object(
  {
    authorName: Type.Optional(
      Type.Intersect([
        UsernameSchema,
        Type.Any({ description: ' The name of the user who authored the comment. ' }),
      ]),
    ),
    commentBody: Type.Optional(
      Type.Intersect([
        ControlCommentBodySchema,
        Type.Any({ description: ' The body text of a control comment. ' }),
      ]),
    ),
    postedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the comment was posted. ' }),
      ]),
    ),
  },
  {
    ref: 'ControlComment',
    description:
      " A comment that's posted by a user on a control. This includes the author's name, the comment text, and a timestamp. ",
  },
)

export type ControlComment = Static<typeof ControlCommentSchema>

export const ControlCommentsSchema = Type.Array(ControlCommentSchema, { ref: 'ControlComments' })

export type ControlComments = Static<typeof ControlCommentsSchema>

export const EvidenceSourcesSchema = Type.Array(NonEmptyStringSchema, { ref: 'EvidenceSources' })

export type EvidenceSources = Static<typeof EvidenceSourcesSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const AssessmentControlSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: ' The identifier for the control. ' })]),
    ),
    name: Type.Optional(
      Type.Intersect([ControlNameSchema, Type.Any({ description: ' The name of the control. ' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ControlDescriptionSchema,
        Type.Any({ description: ' The description of the control. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ControlStatusSchema,
        Type.Any({ description: ' The status of the control. ' }),
      ]),
    ),
    response: Type.Optional(
      Type.Intersect([
        ControlResponseSchema,
        Type.Any({ description: ' The response of the control. ' }),
      ]),
    ),
    comments: Type.Optional(
      Type.Intersect([
        ControlCommentsSchema,
        Type.Any({ description: " The list of comments that's attached to the control. " }),
      ]),
    ),
    evidenceSources: Type.Optional(
      Type.Intersect([
        EvidenceSourcesSchema,
        Type.Any({ description: ' The list of data sources for the evidence. ' }),
      ]),
    ),
    evidenceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: " The amount of evidence that's collected for the control. " }),
      ]),
    ),
    assessmentReportEvidenceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: ' The amount of evidence in the assessment report. ' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentControl',
    description:
      ' The control entity that represents a standard control or a custom control in an Audit Manager assessment. ',
  },
)

export type AssessmentControl = Static<typeof AssessmentControlSchema>

export const AssessmentControlsSchema = Type.Array(AssessmentControlSchema, {
  ref: 'AssessmentControls',
})

export type AssessmentControls = Static<typeof AssessmentControlsSchema>

export const AssessmentControlSetSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ControlSetIdSchema,
        Type.Any({
          description:
            ' The identifier of the control set in the assessment. This is the control set name in a plain string format. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The description for the control set. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ControlSetStatusSchema,
        Type.Any({ description: ' The current status of the control set. ' }),
      ]),
    ),
    roles: Type.Optional(
      Type.Intersect([
        RolesSchema,
        Type.Any({ description: ' The roles that are associated with the control set. ' }),
      ]),
    ),
    controls: Type.Optional(
      Type.Intersect([
        AssessmentControlsSchema,
        Type.Any({ description: " The list of controls that's contained with the control set. " }),
      ]),
    ),
    delegations: Type.Optional(
      Type.Intersect([
        DelegationsSchema,
        Type.Any({ description: ' The delegations that are associated with the control set. ' }),
      ]),
    ),
    systemEvidenceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The total number of evidence objects that are retrieved automatically for the control set. ',
        }),
      ]),
    ),
    manualEvidenceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The total number of evidence objects that are uploaded manually to the control set. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AssessmentControlSet',
    description: ' Represents a set of controls in an Audit Manager assessment. ',
  },
)

export type AssessmentControlSet = Static<typeof AssessmentControlSetSchema>

export const AssessmentControlSetsSchema = Type.Array(AssessmentControlSetSchema, {
  ref: 'AssessmentControlSets',
})

export type AssessmentControlSets = Static<typeof AssessmentControlSetsSchema>

export const AssessmentFrameworkSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the framework. ' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        AuditManagerArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the framework. ' }),
      ]),
    ),
    metadata: Type.Optional(FrameworkMetadataSchema),
    controlSets: Type.Optional(
      Type.Intersect([
        AssessmentControlSetsSchema,
        Type.Any({ description: ' The control sets that are associated with the framework. ' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentFramework',
    description:
      ' The file used to structure and automate Audit Manager assessments for a given compliance standard. ',
  },
)

export type AssessmentFramework = Static<typeof AssessmentFrameworkSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '.{0,255}',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const AssessmentSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AuditManagerArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the assessment. ' }),
      ]),
    ),
    awsAccount: Type.Optional(
      Type.Intersect([
        AWSAccountSchema,
        Type.Any({
          description: " The Amazon Web Services account that's associated with the assessment. ",
        }),
      ]),
    ),
    metadata: Type.Optional(
      Type.Intersect([
        AssessmentMetadataSchema,
        Type.Any({ description: ' The metadata for the assessment. ' }),
      ]),
    ),
    framework: Type.Optional(
      Type.Intersect([
        AssessmentFrameworkSchema,
        Type.Any({ description: ' The framework that the assessment was created from. ' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: ' The tags that are associated with the assessment. ' }),
      ]),
    ),
  },
  {
    ref: 'Assessment',
    description:
      ' An entity that defines the scope of audit evidence collected by Audit Manager. An Audit Manager assessment is an implementation of an Audit Manager framework. ',
  },
)

export type Assessment = Static<typeof AssessmentSchema>

export const CreateAssessmentResponseSchema = Type.Object(
  { assessment: Type.Optional(AssessmentSchema) },
  { ref: 'CreateAssessmentResponse' },
)

export type CreateAssessmentResponse = Static<typeof CreateAssessmentResponseSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const FrameworkNameSchema = Type.String({
  ref: 'FrameworkName',
  pattern: '^[^\\\\]*$',
  minLength: 1,
  maxLength: 300,
})

export type FrameworkName = Static<typeof FrameworkNameSchema>

export const FrameworkTypeSchema = Type.Union([Type.Literal('Standard'), Type.Literal('Custom')], {
  ref: 'FrameworkType',
})

export type FrameworkType = Static<typeof FrameworkTypeSchema>

export const FrameworkDescriptionSchema = Type.String({
  ref: 'FrameworkDescription',
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 1000,
})

export type FrameworkDescription = Static<typeof FrameworkDescriptionSchema>

export const ControlSourcesSchema = Type.String({
  ref: 'ControlSources',
  pattern: '^[a-zA-Z_0-9-\\s.,]+$',
  minLength: 1,
  maxLength: 100,
})

export type ControlSources = Static<typeof ControlSourcesSchema>

export const ControlSetNameSchema = Type.String({
  ref: 'ControlSetName',
  pattern: '^[^\\\\\\_]*$',
  minLength: 1,
  maxLength: 300,
})

export type ControlSetName = Static<typeof ControlSetNameSchema>

export const ControlTypeSchema = Type.Union([Type.Literal('Standard'), Type.Literal('Custom')], {
  ref: 'ControlType',
})

export type ControlType = Static<typeof ControlTypeSchema>

export const TestingInformationSchema = Type.String({
  ref: 'TestingInformation',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export type TestingInformation = Static<typeof TestingInformationSchema>

export const ActionPlanTitleSchema = Type.String({
  ref: 'ActionPlanTitle',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 300,
})

export type ActionPlanTitle = Static<typeof ActionPlanTitleSchema>

export const ActionPlanInstructionsSchema = Type.String({
  ref: 'ActionPlanInstructions',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export type ActionPlanInstructions = Static<typeof ActionPlanInstructionsSchema>

export const SourceNameSchema = Type.String({ ref: 'SourceName', minLength: 1, maxLength: 100 })

export type SourceName = Static<typeof SourceNameSchema>

export const SourceDescriptionSchema = Type.String({
  ref: 'SourceDescription',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export type SourceDescription = Static<typeof SourceDescriptionSchema>

export const SourceSetUpOptionSchema = Type.Union(
  [Type.Literal('System_Controls_Mapping'), Type.Literal('Procedural_Controls_Mapping')],
  { ref: 'SourceSetUpOption' },
)

export type SourceSetUpOption = Static<typeof SourceSetUpOptionSchema>

export const SourceTypeSchema = Type.Union(
  [
    Type.Literal('AWS_Cloudtrail'),
    Type.Literal('AWS_Config'),
    Type.Literal('AWS_Security_Hub'),
    Type.Literal('AWS_API_Call'),
    Type.Literal('MANUAL'),
  ],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const KeywordInputTypeSchema = Type.Literal('SELECT_FROM_LIST', { ref: 'KeywordInputType' })

export type KeywordInputType = Static<typeof KeywordInputTypeSchema>

export const KeywordValueSchema = Type.String({
  ref: 'KeywordValue',
  pattern: '^[a-zA-Z_0-9-\\s().]+$',
  minLength: 1,
  maxLength: 100,
})

export type KeywordValue = Static<typeof KeywordValueSchema>

export const SourceKeywordSchema = Type.Object(
  {
    keywordInputType: Type.Optional(
      Type.Intersect([
        KeywordInputTypeSchema,
        Type.Any({ description: ' The input method for the keyword. ' }),
      ]),
    ),
    keywordValue: Type.Optional(
      Type.Intersect([
        KeywordValueSchema,
        Type.Any({
          description:
            '<p> The value of the keyword that\'s used when mapping a control data source. For example, this can be a CloudTrail event name, a rule name for Config, a Security Hub control, or the name of an Amazon Web Services API call. </p> <p>If you’re mapping a data source to a rule in Config, the <code>keywordValue</code> that you specify depends on the type of rule:</p> <ul> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">managed rules</a>, you can use the rule identifier as the <code>keywordValue</code>. You can find the rule identifier from the <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">list of Config managed rules</a>.</p> <ul> <li> <p>Managed rule name: <a href="https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-acl-prohibited.html">s3-bucket-acl-prohibited</a> </p> <p> <code>keywordValue</code>: <code>S3_BUCKET_ACL_PROHIBITED</code> </p> </li> </ul> </li> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html">custom rules</a>, you form the <code>keywordValue</code> by adding the <code>Custom_</code> prefix to the rule name. This prefix distinguishes the rule from a managed rule.</p> <ul> <li> <p>Custom rule name: my-custom-config-rule</p> <p> <code>keywordValue</code>: <code>Custom_my-custom-config-rule</code> </p> </li> </ul> </li> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/service-linked-awsconfig-rules.html">service-linked rules</a>, you form the <code>keywordValue</code> by adding the <code>Custom_</code> prefix to the rule name. In addition, you remove the suffix ID that appears at the end of the rule name.</p> <ul> <li> <p>Service-linked rule name: CustomRuleForAccount-conformance-pack-szsm1uv0w</p> <p> <code>keywordValue</code>: <code>Custom_CustomRuleForAccount-conformance-pack</code> </p> </li> <li> <p>Service-linked rule name: OrgConfigRule-s3-bucket-versioning-enabled-dbgzf8ba</p> <p> <code>keywordValue</code>: <code>Custom_OrgConfigRule-s3-bucket-versioning-enabled</code> </p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceKeyword',
    description:
      '<p> The keyword to search for in CloudTrail logs, Config rules, Security Hub checks, and Amazon Web Services API names. </p> <p> To learn more about the supported keywords that you can use when mapping a control data source, see the following pages in the <i>Audit Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-ash.html">Config rules supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-config.html">Security Hub controls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-api.html">API calls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-cloudtrail.html">CloudTrail event names supported by Audit Manager</a> </p> </li> </ul>',
  },
)

export type SourceKeyword = Static<typeof SourceKeywordSchema>

export const SourceFrequencySchema = Type.Union(
  [Type.Literal('DAILY'), Type.Literal('WEEKLY'), Type.Literal('MONTHLY')],
  { ref: 'SourceFrequency' },
)

export type SourceFrequency = Static<typeof SourceFrequencySchema>

export const TroubleshootingTextSchema = Type.String({
  ref: 'TroubleshootingText',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export type TroubleshootingText = Static<typeof TroubleshootingTextSchema>

export const ControlMappingSourceSchema = Type.Object(
  {
    sourceId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the source. ' }),
      ]),
    ),
    sourceName: Type.Optional(
      Type.Intersect([SourceNameSchema, Type.Any({ description: ' The name of the source. ' })]),
    ),
    sourceDescription: Type.Optional(
      Type.Intersect([
        SourceDescriptionSchema,
        Type.Any({ description: ' The description of the source. ' }),
      ]),
    ),
    sourceSetUpOption: Type.Optional(
      Type.Intersect([
        SourceSetUpOptionSchema,
        Type.Any({
          description:
            ' The setup option for the data source. This option reflects if the evidence collection is automated or manual. ',
        }),
      ]),
    ),
    sourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description: ' Specifies one of the five data source types for evidence collection. ',
        }),
      ]),
    ),
    sourceKeyword: Type.Optional(SourceKeywordSchema),
    sourceFrequency: Type.Optional(
      Type.Intersect([
        SourceFrequencySchema,
        Type.Any({
          description: ' The frequency of evidence collection for the control mapping source. ',
        }),
      ]),
    ),
    troubleshootingText: Type.Optional(
      Type.Intersect([
        TroubleshootingTextSchema,
        Type.Any({ description: ' The instructions for troubleshooting the control. ' }),
      ]),
    ),
  },
  {
    ref: 'ControlMappingSource',
    description:
      ' The data source that determines where Audit Manager collects evidence from for the control. ',
  },
)

export type ControlMappingSource = Static<typeof ControlMappingSourceSchema>

export const ControlMappingSourcesSchema = Type.Array(ControlMappingSourceSchema, {
  ref: 'ControlMappingSources',
  minItems: 1,
})

export type ControlMappingSources = Static<typeof ControlMappingSourcesSchema>

export const LastUpdatedBySchema = Type.String({
  ref: 'LastUpdatedBy',
  pattern: '^[a-zA-Z0-9\\s-_()\\[\\]]+$',
  minLength: 1,
  maxLength: 100,
})

export type LastUpdatedBy = Static<typeof LastUpdatedBySchema>

export const ControlSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AuditManagerArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the control. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the control. ' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ControlTypeSchema,
        Type.Any({
          description: ' The type of control, such as a custom control or a standard control. ',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ControlNameSchema, Type.Any({ description: ' The name of the control. ' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ControlDescriptionSchema,
        Type.Any({ description: ' The description of the control. ' }),
      ]),
    ),
    testingInformation: Type.Optional(
      Type.Intersect([
        TestingInformationSchema,
        Type.Any({
          description:
            ' The steps that you should follow to determine if the control has been satisfied. ',
        }),
      ]),
    ),
    actionPlanTitle: Type.Optional(
      Type.Intersect([
        ActionPlanTitleSchema,
        Type.Any({ description: ' The title of the action plan for remediating the control. ' }),
      ]),
    ),
    actionPlanInstructions: Type.Optional(
      Type.Intersect([
        ActionPlanInstructionsSchema,
        Type.Any({
          description: " The recommended actions to carry out if the control isn't fulfilled. ",
        }),
      ]),
    ),
    controlSources: Type.Optional(
      Type.Intersect([
        ControlSourcesSchema,
        Type.Any({
          description:
            ' The data source types that determine where Audit Manager collects evidence from for the control. ',
        }),
      ]),
    ),
    controlMappingSources: Type.Optional(
      Type.Intersect([
        ControlMappingSourcesSchema,
        Type.Any({ description: ' The data mapping sources for the control. ' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the control was created. ' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the control was most recently updated. ' }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({ description: ' The user or role that created the control. ' }),
      ]),
    ),
    lastUpdatedBy: Type.Optional(
      Type.Intersect([
        LastUpdatedBySchema,
        Type.Any({ description: ' The user or role that most recently updated the control. ' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: ' The tags associated with the control. ' }),
      ]),
    ),
  },
  { ref: 'Control', description: ' A control in Audit Manager. ' },
)

export type Control = Static<typeof ControlSchema>

export const ControlsSchema = Type.Array(ControlSchema, { ref: 'Controls', minItems: 1 })

export type Controls = Static<typeof ControlsSchema>

export const ControlSetSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description:
            ' The identifier of the control set in the assessment. This is the control set name in a plain string format. ',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ControlSetNameSchema,
        Type.Any({ description: ' The name of the control set. ' }),
      ]),
    ),
    controls: Type.Optional(
      Type.Intersect([
        ControlsSchema,
        Type.Any({ description: ' The list of controls within the control set. ' }),
      ]),
    ),
  },
  { ref: 'ControlSet', description: ' A set of controls in Audit Manager. ' },
)

export type ControlSet = Static<typeof ControlSetSchema>

export const ControlSetsSchema = Type.Array(ControlSetSchema, { ref: 'ControlSets', minItems: 1 })

export type ControlSets = Static<typeof ControlSetsSchema>

export const FrameworkSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AuditManagerArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the framework. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the framework. ' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        FrameworkNameSchema,
        Type.Any({ description: ' The name of the framework. ' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        FrameworkTypeSchema,
        Type.Any({
          description: ' The framework type, such as a custom framework or a standard framework. ',
        }),
      ]),
    ),
    complianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        FrameworkDescriptionSchema,
        Type.Any({ description: ' The description of the framework. ' }),
      ]),
    ),
    logo: Type.Optional(
      Type.Intersect([
        FilenameSchema,
        Type.Any({ description: " The logo that's associated with the framework. " }),
      ]),
    ),
    controlSources: Type.Optional(
      Type.Intersect([
        ControlSourcesSchema,
        Type.Any({
          description: ' The sources that Audit Manager collects evidence from for the control. ',
        }),
      ]),
    ),
    controlSets: Type.Optional(
      Type.Intersect([
        ControlSetsSchema,
        Type.Any({ description: ' The control sets that are associated with the framework. ' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the framework was created. ' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the framework was most recently updated. ' }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({ description: ' The user or role that created the framework. ' }),
      ]),
    ),
    lastUpdatedBy: Type.Optional(
      Type.Intersect([
        LastUpdatedBySchema,
        Type.Any({ description: ' The user or role that most recently updated the framework. ' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: ' The tags that are associated with the framework. ' }),
      ]),
    ),
  },
  {
    ref: 'Framework',
    description:
      " The file that's used to structure and automate Audit Manager assessments for a given compliance standard. ",
  },
)

export type Framework = Static<typeof FrameworkSchema>

export const CreateAssessmentFrameworkResponseSchema = Type.Object(
  {
    framework: Type.Optional(
      Type.Intersect([
        FrameworkSchema,
        Type.Any({
          description:
            ' The name of the new framework that the <code>CreateAssessmentFramework</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateAssessmentFrameworkResponse' },
)

export type CreateAssessmentFrameworkResponse = Static<
  typeof CreateAssessmentFrameworkResponseSchema
>

export const CreateAssessmentFrameworkControlSchema = Type.Object(
  {
    id: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: ' The unique identifier of the control. ' }),
    ]),
  },
  {
    ref: 'CreateAssessmentFrameworkControl',
    description:
      ' The control entity attributes that uniquely identify an existing control to be added to a framework in Audit Manager. ',
  },
)

export type CreateAssessmentFrameworkControl = Static<typeof CreateAssessmentFrameworkControlSchema>

export const CreateAssessmentFrameworkControlsSchema = Type.Array(
  CreateAssessmentFrameworkControlSchema,
  { ref: 'CreateAssessmentFrameworkControls', minItems: 1 },
)

export type CreateAssessmentFrameworkControls = Static<
  typeof CreateAssessmentFrameworkControlsSchema
>

export const CreateAssessmentFrameworkControlSetSchema = Type.Object(
  {
    name: Type.Intersect([
      ControlSetNameSchema,
      Type.Any({ description: ' The name of the control set. ' }),
    ]),
    controls: Type.Optional(
      Type.Intersect([
        CreateAssessmentFrameworkControlsSchema,
        Type.Any({
          description:
            " The list of controls within the control set. This doesn't contain the control set ID. ",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateAssessmentFrameworkControlSet',
    description:
      " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
  },
)

export type CreateAssessmentFrameworkControlSet = Static<
  typeof CreateAssessmentFrameworkControlSetSchema
>

export const AssessmentReportNameSchema = Type.String({
  ref: 'AssessmentReportName',
  pattern: '^[a-zA-Z0-9-_\\.]+$',
  minLength: 1,
  maxLength: 300,
})

export type AssessmentReportName = Static<typeof AssessmentReportNameSchema>

export const AssessmentReportDescriptionSchema = Type.String({
  ref: 'AssessmentReportDescription',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 1000,
})

export type AssessmentReportDescription = Static<typeof AssessmentReportDescriptionSchema>

export const AssessmentReportStatusSchema = Type.Union(
  [Type.Literal('COMPLETE'), Type.Literal('IN_PROGRESS'), Type.Literal('FAILED')],
  { ref: 'AssessmentReportStatus' },
)

export type AssessmentReportStatus = Static<typeof AssessmentReportStatusSchema>

export const AssessmentReportSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the assessment report. ' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        AssessmentReportNameSchema,
        Type.Any({ description: " The name that's given to the assessment report. " }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AssessmentReportDescriptionSchema,
        Type.Any({ description: ' The description of the specified assessment report. ' }),
      ]),
    ),
    awsAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: ' The identifier for the specified Amazon Web Services account. ',
        }),
      ]),
    ),
    assessmentId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The identifier for the specified assessment. ' }),
      ]),
    ),
    assessmentName: Type.Optional(
      Type.Intersect([
        AssessmentNameSchema,
        Type.Any({ description: ' The name of the associated assessment. ' }),
      ]),
    ),
    author: Type.Optional(
      Type.Intersect([
        UsernameSchema,
        Type.Any({ description: ' The name of the user who created the assessment report. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AssessmentReportStatusSchema,
        Type.Any({ description: ' The current status of the specified assessment report. ' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' Specifies when the assessment report was created. ' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentReport',
    description:
      " A finalized document that's generated from an Audit Manager assessment. These reports summarize the relevant evidence that was collected for your audit, and link to the relevant evidence folders. These evidence folders are named and organized according to the controls that are specified in your assessment. ",
  },
)

export type AssessmentReport = Static<typeof AssessmentReportSchema>

export const CreateAssessmentReportResponseSchema = Type.Object(
  {
    assessmentReport: Type.Optional(
      Type.Intersect([
        AssessmentReportSchema,
        Type.Any({
          description:
            ' The new assessment report that the <code>CreateAssessmentReport</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateAssessmentReportResponse' },
)

export type CreateAssessmentReportResponse = Static<typeof CreateAssessmentReportResponseSchema>

export const CreateControlResponseSchema = Type.Object(
  {
    control: Type.Optional(
      Type.Intersect([
        ControlSchema,
        Type.Any({
          description: ' The new control that the <code>CreateControl</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateControlResponse' },
)

export type CreateControlResponse = Static<typeof CreateControlResponseSchema>

export const CreateControlMappingSourceSchema = Type.Object(
  {
    sourceName: Type.Optional(
      Type.Intersect([
        SourceNameSchema,
        Type.Any({ description: ' The name of the control mapping data source. ' }),
      ]),
    ),
    sourceDescription: Type.Optional(
      Type.Intersect([
        SourceDescriptionSchema,
        Type.Any({
          description:
            ' The description of the data source that determines where Audit Manager collects evidence from for the control. ',
        }),
      ]),
    ),
    sourceSetUpOption: Type.Optional(
      Type.Intersect([
        SourceSetUpOptionSchema,
        Type.Any({
          description:
            ' The setup option for the data source, which reflects if the evidence collection is automated or manual. ',
        }),
      ]),
    ),
    sourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description: ' Specifies one of the five types of data sources for evidence collection. ',
        }),
      ]),
    ),
    sourceKeyword: Type.Optional(SourceKeywordSchema),
    sourceFrequency: Type.Optional(
      Type.Intersect([
        SourceFrequencySchema,
        Type.Any({
          description: ' The frequency of evidence collection for the control mapping source. ',
        }),
      ]),
    ),
    troubleshootingText: Type.Optional(
      Type.Intersect([
        TroubleshootingTextSchema,
        Type.Any({ description: ' The instructions for troubleshooting the control. ' }),
      ]),
    ),
  },
  {
    ref: 'CreateControlMappingSource',
    description:
      " The control mapping fields that represent the source for evidence collection, along with related parameters and metadata. This doesn't contain <code>mappingID</code>. ",
  },
)

export type CreateControlMappingSource = Static<typeof CreateControlMappingSourceSchema>

export const DeleteAssessmentResponseSchema = Type.Object({}, { ref: 'DeleteAssessmentResponse' })

export type DeleteAssessmentResponse = Static<typeof DeleteAssessmentResponseSchema>

export const DeleteAssessmentFrameworkResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAssessmentFrameworkResponse' },
)

export type DeleteAssessmentFrameworkResponse = Static<
  typeof DeleteAssessmentFrameworkResponseSchema
>

export const DeleteAssessmentFrameworkShareResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAssessmentFrameworkShareResponse' },
)

export type DeleteAssessmentFrameworkShareResponse = Static<
  typeof DeleteAssessmentFrameworkShareResponseSchema
>

export const DeleteAssessmentReportResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAssessmentReportResponse' },
)

export type DeleteAssessmentReportResponse = Static<typeof DeleteAssessmentReportResponseSchema>

export const DeleteControlResponseSchema = Type.Object({}, { ref: 'DeleteControlResponse' })

export type DeleteControlResponse = Static<typeof DeleteControlResponseSchema>

export const AccountStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('PENDING_ACTIVATION')],
  { ref: 'AccountStatus' },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const DeregisterAccountResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        AccountStatusSchema,
        Type.Any({ description: ' The registration status of the account. ' }),
      ]),
    ),
  },
  { ref: 'DeregisterAccountResponse' },
)

export type DeregisterAccountResponse = Static<typeof DeregisterAccountResponseSchema>

export const DeregisterOrganizationAdminAccountResponseSchema = Type.Object(
  {},
  { ref: 'DeregisterOrganizationAdminAccountResponse' },
)

export type DeregisterOrganizationAdminAccountResponse = Static<
  typeof DeregisterOrganizationAdminAccountResponseSchema
>

export const DisassociateAssessmentReportEvidenceFolderResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateAssessmentReportEvidenceFolderResponse' },
)

export type DisassociateAssessmentReportEvidenceFolderResponse = Static<
  typeof DisassociateAssessmentReportEvidenceFolderResponseSchema
>

export const GetAccountStatusResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        AccountStatusSchema,
        Type.Any({ description: ' The status of the Amazon Web Services account. ' }),
      ]),
    ),
  },
  { ref: 'GetAccountStatusResponse' },
)

export type GetAccountStatusResponse = Static<typeof GetAccountStatusResponseSchema>

export const GetAssessmentResponseSchema = Type.Object(
  { assessment: Type.Optional(AssessmentSchema), userRole: Type.Optional(RoleSchema) },
  { ref: 'GetAssessmentResponse' },
)

export type GetAssessmentResponse = Static<typeof GetAssessmentResponseSchema>

export const GetAssessmentFrameworkResponseSchema = Type.Object(
  {
    framework: Type.Optional(
      Type.Intersect([
        FrameworkSchema,
        Type.Any({
          description: ' The framework that the <code>GetAssessmentFramework</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'GetAssessmentFrameworkResponse' },
)

export type GetAssessmentFrameworkResponse = Static<typeof GetAssessmentFrameworkResponseSchema>

export const HyperlinkNameSchema = Type.String({
  ref: 'HyperlinkName',
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 200,
})

export type HyperlinkName = Static<typeof HyperlinkNameSchema>

export const UrlLinkSchema = Type.String({
  ref: 'UrlLink',
  pattern: '^(https?:\\/\\/)?(www\\.)?[a-zA-Z0-9-_]+([\\.]+[a-zA-Z]+)+[\\/\\w]*$',
  minLength: 1,
  maxLength: 8192,
})

export type UrlLink = Static<typeof UrlLinkSchema>

export const URLSchema = Type.Object(
  {
    hyperlinkName: Type.Optional(
      Type.Intersect([
        HyperlinkNameSchema,
        Type.Any({ description: " The name or word that's used as a hyperlink to the URL. " }),
      ]),
    ),
    link: Type.Optional(
      Type.Intersect([
        UrlLinkSchema,
        Type.Any({ description: ' The unique identifier for the internet resource. ' }),
      ]),
    ),
  },
  {
    ref: 'URL',
    description:
      ' Short for uniform resource locator. A URL is used as a unique identifier to locate a resource on the internet. ',
  },
)

export type URL = Static<typeof URLSchema>

export const GetAssessmentReportUrlResponseSchema = Type.Object(
  { preSignedUrl: Type.Optional(URLSchema) },
  { ref: 'GetAssessmentReportUrlResponse' },
)

export type GetAssessmentReportUrlResponse = Static<typeof GetAssessmentReportUrlResponseSchema>

export const ObjectTypeEnumSchema = Type.Union(
  [
    Type.Literal('ASSESSMENT'),
    Type.Literal('CONTROL_SET'),
    Type.Literal('CONTROL'),
    Type.Literal('DELEGATION'),
    Type.Literal('ASSESSMENT_REPORT'),
  ],
  { ref: 'ObjectTypeEnum' },
)

export type ObjectTypeEnum = Static<typeof ObjectTypeEnumSchema>

export const ActionEnumSchema = Type.Union(
  [
    Type.Literal('CREATE'),
    Type.Literal('UPDATE_METADATA'),
    Type.Literal('ACTIVE'),
    Type.Literal('INACTIVE'),
    Type.Literal('DELETE'),
    Type.Literal('UNDER_REVIEW'),
    Type.Literal('REVIEWED'),
    Type.Literal('IMPORT_EVIDENCE'),
  ],
  { ref: 'ActionEnum' },
)

export type ActionEnum = Static<typeof ActionEnumSchema>

export const ChangeLogSchema = Type.Object(
  {
    objectType: Type.Optional(
      Type.Intersect([
        ObjectTypeEnumSchema,
        Type.Any({
          description:
            ' The object that was changed, such as an assessment, control, or control set. ',
        }),
      ]),
    ),
    objectName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            ' The name of the object that changed. This could be the name of an assessment, control, or control set.',
        }),
      ]),
    ),
    action: Type.Optional(
      Type.Intersect([
        ActionEnumSchema,
        Type.Any({ description: ' The action that was performed. ' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The time when the action was performed and the changelog record was created. ',
        }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        IamArnSchema,
        Type.Any({ description: ' The user or role that performed the action. ' }),
      ]),
    ),
  },
  {
    ref: 'ChangeLog',
    description:
      ' The record of a change within Audit Manager. For example, this could be the status change of an assessment or the delegation of a control set. ',
  },
)

export type ChangeLog = Static<typeof ChangeLogSchema>

export const ChangeLogsSchema = Type.Array(ChangeLogSchema, { ref: 'ChangeLogs' })

export type ChangeLogs = Static<typeof ChangeLogsSchema>

export const TokenSchema = Type.String({
  ref: 'Token',
  pattern: '^[A-Za-z0-9+\\/=]*$',
  minLength: 1,
  maxLength: 1000,
})

export type Token = Static<typeof TokenSchema>

export const GetChangeLogsResponseSchema = Type.Object(
  {
    changeLogs: Type.Optional(
      Type.Intersect([
        ChangeLogsSchema,
        Type.Any({ description: 'The list of user activity for the control. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'GetChangeLogsResponse' },
)

export type GetChangeLogsResponse = Static<typeof GetChangeLogsResponseSchema>

export const GetControlResponseSchema = Type.Object(
  {
    control: Type.Optional(
      Type.Intersect([
        ControlSchema,
        Type.Any({
          description: ' The name of the control that the <code>GetControl</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'GetControlResponse' },
)

export type GetControlResponse = Static<typeof GetControlResponseSchema>

export const DelegationMetadataSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the delegation. ' }),
      ]),
    ),
    assessmentName: Type.Optional(
      Type.Intersect([
        AssessmentNameSchema,
        Type.Any({ description: ' The name of the associated assessment. ' }),
      ]),
    ),
    assessmentId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the assessment. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DelegationStatusSchema,
        Type.Any({ description: ' The current status of the delegation. ' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        IamArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the IAM role. ' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' Specifies when the delegation was created. ' }),
      ]),
    ),
    controlSetName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: ' Specifies the name of the control set that was delegated for review. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DelegationMetadata',
    description: " The metadata that's associated with the delegation. ",
  },
)

export type DelegationMetadata = Static<typeof DelegationMetadataSchema>

export const DelegationMetadataListSchema = Type.Array(DelegationMetadataSchema, {
  ref: 'DelegationMetadataList',
})

export type DelegationMetadataList = Static<typeof DelegationMetadataListSchema>

export const GetDelegationsResponseSchema = Type.Object(
  {
    delegations: Type.Optional(
      Type.Intersect([
        DelegationMetadataListSchema,
        Type.Any({
          description:
            ' The list of delegations that the <code>GetDelegations</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'GetDelegationsResponse' },
)

export type GetDelegationsResponse = Static<typeof GetDelegationsResponseSchema>

export const StringSchema = Type.String({
  ref: 'String',
  pattern: '.*',
  minLength: 0,
  maxLength: 2048,
})

export type String = Static<typeof StringSchema>

export const EventNameSchema = Type.String({
  ref: 'EventName',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 100,
})

export type EventName = Static<typeof EventNameSchema>

export const GenericArnSchema = Type.String({
  ref: 'GenericArn',
  pattern: '^arn:.*',
  minLength: 20,
  maxLength: 2048,
})

export type GenericArn = Static<typeof GenericArnSchema>

export const ResourceSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        GenericArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) for the resource. ' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The value of the resource. ' })]),
    ),
    complianceCheck: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p> The evaluation status for a resource that was assessed when collecting compliance check evidence. </p> <ul> <li> <p>Audit Manager classes the resource as non-compliant if Security Hub reports a <i>Fail</i> result, or if Config reports a <i>Non-compliant</i> result.</p> </li> <li> <p>Audit Manager classes the resource as compliant if Security Hub reports a <i>Pass</i> result, or if Config reports a <i>Compliant</i> result.</p> </li> <li> <p>If a compliance check isn't available or applicable, then no compliance evaluation can be made for that resource. This is the case if a resource assessment uses Config or Security Hub as the underlying data source type, but those services aren't enabled. This is also the case if the resource assessment uses an underlying data source type that doesn't support compliance checks (such as manual evidence, Amazon Web Services API calls, or CloudTrail). </p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'Resource',
    description: " A system asset that's evaluated in an Audit Manager assessment. ",
  },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourcesSchema = Type.Array(ResourceSchema, { ref: 'Resources' })

export type Resources = Static<typeof ResourcesSchema>

export const EvidenceAttributeValueSchema = Type.String({
  ref: 'EvidenceAttributeValue',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 200,
})

export type EvidenceAttributeValue = Static<typeof EvidenceAttributeValueSchema>

export const EvidenceAttributesSchema = Type.Record(Type.String(), EvidenceAttributeValueSchema, {
  ref: 'EvidenceAttributes',
})

export type EvidenceAttributes = Static<typeof EvidenceAttributesSchema>

export const EvidenceSchema = Type.Object(
  {
    dataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The data source where the evidence was collected from. ' }),
      ]),
    ),
    evidenceAwsAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The identifier for the Amazon Web Services account. ' }),
      ]),
    ),
    time: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' The timestamp that represents when the evidence was collected. ',
        }),
      ]),
    ),
    eventSource: Type.Optional(
      Type.Intersect([
        AWSServiceNameSchema,
        Type.Any({ description: ' The Amazon Web Service that the evidence is collected from. ' }),
      ]),
    ),
    eventName: Type.Optional(
      Type.Intersect([
        EventNameSchema,
        Type.Any({ description: ' The name of the evidence event. ' }),
      ]),
    ),
    evidenceByType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The type of automated evidence. ' }),
      ]),
    ),
    resourcesIncluded: Type.Optional(
      Type.Intersect([
        ResourcesSchema,
        Type.Any({
          description: ' The list of resources that are assessed to generate the evidence. ',
        }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        EvidenceAttributesSchema,
        Type.Any({
          description:
            ' The names and values that are used by the evidence event. This includes an attribute name (such as <code>allowUsersToChangePassword</code>) and value (such as <code>true</code> or <code>false</code>). ',
        }),
      ]),
    ),
    iamId: Type.Optional(
      Type.Intersect([
        IamArnSchema,
        Type.Any({
          description:
            " The unique identifier for the user or role that's associated with the evidence. ",
        }),
      ]),
    ),
    complianceCheck: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The evaluation status for automated evidence that falls under the compliance check category.</p> <ul> <li> <p>Audit Manager classes evidence as non-compliant if Security Hub reports a <i>Fail</i> result, or if Config reports a <i>Non-compliant</i> result.</p> </li> <li> <p>Audit Manager classes evidence as compliant if Security Hub reports a <i>Pass</i> result, or if Config reports a <i>Compliant</i> result.</p> </li> <li> <p>If a compliance check isn't available or applicable, then no compliance evaluation can be made for that evidence. This is the case if the evidence uses Config or Security Hub as the underlying data source type, but those services aren't enabled. This is also the case if the evidence uses an underlying data source type that doesn't support compliance checks (such as manual evidence, Amazon Web Services API calls, or CloudTrail). </p> </li> </ul>",
        }),
      ]),
    ),
    awsOrganization: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The Amazon Web Services account that the evidence is collected from, and its organization path. ',
        }),
      ]),
    ),
    awsAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The identifier for the Amazon Web Services account. ' }),
      ]),
    ),
    evidenceFolderId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description: ' The identifier for the folder that the evidence is stored in. ',
        }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: ' The identifier for the evidence. ' })]),
    ),
    assessmentReportSelection: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: ' Specifies whether the evidence is included in the assessment report. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Evidence',
    description:
      ' A record that contains the information needed to demonstrate compliance with the requirements specified by a control. Examples of evidence include change activity invoked by a user, or a system configuration snapshot. ',
  },
)

export type Evidence = Static<typeof EvidenceSchema>

export const GetEvidenceResponseSchema = Type.Object(
  {
    evidence: Type.Optional(
      Type.Intersect([
        EvidenceSchema,
        Type.Any({ description: ' The evidence that the <code>GetEvidence</code> API returned. ' }),
      ]),
    ),
  },
  { ref: 'GetEvidenceResponse' },
)

export type GetEvidenceResponse = Static<typeof GetEvidenceResponseSchema>

export const EvidenceListSchema = Type.Array(EvidenceSchema, { ref: 'EvidenceList' })

export type EvidenceList = Static<typeof EvidenceListSchema>

export const GetEvidenceByEvidenceFolderResponseSchema = Type.Object(
  {
    evidence: Type.Optional(
      Type.Intersect([
        EvidenceListSchema,
        Type.Any({
          description:
            ' The list of evidence that the <code>GetEvidenceByEvidenceFolder</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'GetEvidenceByEvidenceFolderResponse' },
)

export type GetEvidenceByEvidenceFolderResponse = Static<
  typeof GetEvidenceByEvidenceFolderResponseSchema
>

export const AssessmentEvidenceFolderNameSchema = Type.String({
  ref: 'AssessmentEvidenceFolderName',
  pattern: '^[\\w\\W\\s\\S]*$',
  minLength: 1,
  maxLength: 300,
})

export type AssessmentEvidenceFolderName = Static<typeof AssessmentEvidenceFolderNameSchema>

export const AssessmentEvidenceFolderSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        AssessmentEvidenceFolderNameSchema,
        Type.Any({ description: ' The name of the evidence folder. ' }),
      ]),
    ),
    date: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' The date when the first evidence was added to the evidence folder. ',
        }),
      ]),
    ),
    assessmentId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The identifier for the assessment. ' }),
      ]),
    ),
    controlSetId: Type.Optional(
      Type.Intersect([
        ControlSetIdSchema,
        Type.Any({ description: ' The identifier for the control set. ' }),
      ]),
    ),
    controlId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the control. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description: ' The identifier for the folder that the evidence is stored in. ',
        }),
      ]),
    ),
    dataSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The Amazon Web Service that the evidence was collected from. ' }),
      ]),
    ),
    author: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The name of the user who created the evidence folder. ' }),
      ]),
    ),
    totalEvidence: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: ' The total amount of evidence in the evidence folder. ' }),
      ]),
    ),
    assessmentReportSelectionCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: " The total count of evidence that's included in the assessment report. ",
        }),
      ]),
    ),
    controlName: Type.Optional(
      Type.Intersect([ControlNameSchema, Type.Any({ description: ' The name of the control. ' })]),
    ),
    evidenceResourcesIncludedCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: " The amount of evidence that's included in the evidence folder. ",
        }),
      ]),
    ),
    evidenceByTypeConfigurationDataCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of evidence that falls under the configuration data category. This evidence is collected from configuration snapshots of other Amazon Web Services such as Amazon EC2, Amazon S3, or IAM. ',
        }),
      ]),
    ),
    evidenceByTypeManualCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of evidence that falls under the manual category. This evidence is imported manually. ',
        }),
      ]),
    ),
    evidenceByTypeComplianceCheckCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of evidence that falls under the compliance check category. This evidence is collected from Config or Security Hub. ',
        }),
      ]),
    ),
    evidenceByTypeComplianceCheckIssuesCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The total number of issues that were reported directly from Security Hub, Config, or both. ',
        }),
      ]),
    ),
    evidenceByTypeUserActivityCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of evidence that falls under the user activity category. This evidence is collected from CloudTrail logs. ',
        }),
      ]),
    ),
    evidenceAwsServiceSourceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The total number of Amazon Web Services resources that were assessed to generate the evidence. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AssessmentEvidenceFolder',
    description: ' The folder where Audit Manager stores evidence for an assessment. ',
  },
)

export type AssessmentEvidenceFolder = Static<typeof AssessmentEvidenceFolderSchema>

export const GetEvidenceFolderResponseSchema = Type.Object(
  {
    evidenceFolder: Type.Optional(
      Type.Intersect([
        AssessmentEvidenceFolderSchema,
        Type.Any({ description: ' The folder that the evidence is stored in. ' }),
      ]),
    ),
  },
  { ref: 'GetEvidenceFolderResponse' },
)

export type GetEvidenceFolderResponse = Static<typeof GetEvidenceFolderResponseSchema>

export const AssessmentEvidenceFoldersSchema = Type.Array(AssessmentEvidenceFolderSchema, {
  ref: 'AssessmentEvidenceFolders',
})

export type AssessmentEvidenceFolders = Static<typeof AssessmentEvidenceFoldersSchema>

export const GetEvidenceFoldersByAssessmentResponseSchema = Type.Object(
  {
    evidenceFolders: Type.Optional(
      Type.Intersect([
        AssessmentEvidenceFoldersSchema,
        Type.Any({
          description:
            ' The list of evidence folders that the <code>GetEvidenceFoldersByAssessment</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'GetEvidenceFoldersByAssessmentResponse' },
)

export type GetEvidenceFoldersByAssessmentResponse = Static<
  typeof GetEvidenceFoldersByAssessmentResponseSchema
>

export const GetEvidenceFoldersByAssessmentControlResponseSchema = Type.Object(
  {
    evidenceFolders: Type.Optional(
      Type.Intersect([
        AssessmentEvidenceFoldersSchema,
        Type.Any({
          description:
            ' The list of evidence folders that the <code>GetEvidenceFoldersByAssessmentControl</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'GetEvidenceFoldersByAssessmentControlResponse' },
)

export type GetEvidenceFoldersByAssessmentControlResponse = Static<
  typeof GetEvidenceFoldersByAssessmentControlResponseSchema
>

export const NullableIntegerSchema = Type.Integer({ ref: 'NullableInteger' })

export type NullableInteger = Static<typeof NullableIntegerSchema>

export const InsightsSchema = Type.Object(
  {
    activeAssessmentsCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'The number of active assessments in Audit Manager. ' }),
      ]),
    ),
    noncompliantEvidenceCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of compliance check evidence that Audit Manager classified as non-compliant on the <code>lastUpdated</code> date. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
        }),
      ]),
    ),
    compliantEvidenceCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of compliance check evidence that Audit Manager classified as compliant on the <code>lastUpdated</code> date. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
        }),
      ]),
    ),
    inconclusiveEvidenceCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            "<p>The number of evidence without a compliance check ruling. Evidence is inconclusive when the associated control uses Security Hub or Config as a data source but you didn't enable those services. This is also the case when a control uses a data source that doesn’t support compliance checks (for example: manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i>, it's classed as <i>inconclusive</i> in <code>Insights</code> data.</p> </note>",
        }),
      ]),
    ),
    assessmentControlsCountByNoncompliantEvidence: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of assessment controls that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
        }),
      ]),
    ),
    totalAssessmentControlsCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'The total number of controls across all active assessments. ' }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time when the cross-assessment insights were last updated. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Insights',
    description:
      "<p>A summary of the latest analytics data for all your active assessments. </p> <p>This summary is a snapshot of the data that your active assessments collected on the <code>lastUpdated</code> date. It’s important to understand that the following totals are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>Insights</code> data is eventually consistent. This means that, when you read data from <code>Insights</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response should return the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
  },
)

export type Insights = Static<typeof InsightsSchema>

export const GetInsightsResponseSchema = Type.Object(
  {
    insights: Type.Optional(
      Type.Intersect([
        InsightsSchema,
        Type.Any({
          description: 'The analytics data that the <code>GetInsights</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'GetInsightsResponse' },
)

export type GetInsightsResponse = Static<typeof GetInsightsResponseSchema>

export const InsightsByAssessmentSchema = Type.Object(
  {
    noncompliantEvidenceCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of compliance check evidence that Audit Manager classified as non-compliant. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
        }),
      ]),
    ),
    compliantEvidenceCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of compliance check evidence that Audit Manager classified as compliant. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
        }),
      ]),
    ),
    inconclusiveEvidenceCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            "<p>The amount of evidence without a compliance check ruling. Evidence is inconclusive if the associated control uses Security Hub or Config as a data source and you didn't enable those services. This is also the case if a control uses a data source that doesn’t support compliance checks (for example, manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i>, it's classified as <i>inconclusive</i> in <code>InsightsByAssessment</code> data.</p> </note>",
        }),
      ]),
    ),
    assessmentControlsCountByNoncompliantEvidence: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of assessment controls that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
        }),
      ]),
    ),
    totalAssessmentControlsCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'The total number of controls in the assessment. ' }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the assessment insights were last updated.' }),
      ]),
    ),
  },
  {
    ref: 'InsightsByAssessment',
    description:
      "<p>A summary of the latest analytics data for a specific active assessment.</p> <p>This summary is a snapshot of the data that was collected on the <code>lastUpdated</code> date. It’s important to understand that the totals in <code>InsightsByAssessment</code> are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>InsightsByAssessment</code> data is eventually consistent. This means that when you read data from <code>InsightsByAssessment</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response returns the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
  },
)

export type InsightsByAssessment = Static<typeof InsightsByAssessmentSchema>

export const GetInsightsByAssessmentResponseSchema = Type.Object(
  {
    insights: Type.Optional(
      Type.Intersect([
        InsightsByAssessmentSchema,
        Type.Any({
          description:
            ' The assessment analytics data that the <code>GetInsightsByAssessment</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'GetInsightsByAssessmentResponse' },
)

export type GetInsightsByAssessmentResponse = Static<typeof GetInsightsByAssessmentResponseSchema>

export const OrganizationIdSchema = Type.String({
  ref: 'organizationId',
  pattern: 'o-[a-z0-9]{10,32}',
  minLength: 12,
  maxLength: 34,
})

export type OrganizationId = Static<typeof OrganizationIdSchema>

export const GetOrganizationAdminAccountResponseSchema = Type.Object(
  {
    adminAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The identifier for the administrator account. ' }),
      ]),
    ),
    organizationId: Type.Optional(
      Type.Intersect([
        OrganizationIdSchema,
        Type.Any({ description: ' The identifier for the organization. ' }),
      ]),
    ),
  },
  { ref: 'GetOrganizationAdminAccountResponse' },
)

export type GetOrganizationAdminAccountResponse = Static<
  typeof GetOrganizationAdminAccountResponseSchema
>

export const ServiceMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        AWSServiceNameSchema,
        Type.Any({ description: ' The name of the Amazon Web Service. ' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The display name of the Amazon Web Service. ' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The description of the Amazon Web Service. ' }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            ' The category that the Amazon Web Service belongs to, such as compute, storage, or database. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceMetadata',
    description: " The metadata that's associated with the Amazon Web Service. ",
  },
)

export type ServiceMetadata = Static<typeof ServiceMetadataSchema>

export const ServiceMetadataListSchema = Type.Array(ServiceMetadataSchema, {
  ref: 'ServiceMetadataList',
})

export type ServiceMetadataList = Static<typeof ServiceMetadataListSchema>

export const GetServicesInScopeResponseSchema = Type.Object(
  {
    serviceMetadata: Type.Optional(
      Type.Intersect([
        ServiceMetadataListSchema,
        Type.Any({ description: " The metadata that's associated with the Amazon Web Service. " }),
      ]),
    ),
  },
  { ref: 'GetServicesInScopeResponse' },
)

export type GetServicesInScopeResponse = Static<typeof GetServicesInScopeResponseSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const SNSTopicSchema = Type.String({
  ref: 'SNSTopic',
  pattern: '^[a-zA-Z0-9-_\\(\\)\\[\\]]+$',
  minLength: 1,
  maxLength: 255,
})

export type SNSTopic = Static<typeof SNSTopicSchema>

export const KmsKeySchema = Type.String({
  ref: 'KmsKey',
  pattern: '^arn:.*:kms:.*|DEFAULT',
  minLength: 7,
  maxLength: 2048,
})

export type KmsKey = Static<typeof KmsKeySchema>

export const CloudTrailArnSchema = Type.String({
  ref: 'CloudTrailArn',
  pattern: '^arn:.*:cloudtrail:.*',
  minLength: 20,
  maxLength: 2048,
})

export type CloudTrailArn = Static<typeof CloudTrailArnSchema>

export const EvidenceFinderEnablementStatusSchema = Type.Union(
  [
    Type.Literal('ENABLED'),
    Type.Literal('DISABLED'),
    Type.Literal('ENABLE_IN_PROGRESS'),
    Type.Literal('DISABLE_IN_PROGRESS'),
  ],
  { ref: 'EvidenceFinderEnablementStatus' },
)

export type EvidenceFinderEnablementStatus = Static<typeof EvidenceFinderEnablementStatusSchema>

export const EvidenceFinderBackfillStatusSchema = Type.Union(
  [Type.Literal('NOT_STARTED'), Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED')],
  { ref: 'EvidenceFinderBackfillStatus' },
)

export type EvidenceFinderBackfillStatus = Static<typeof EvidenceFinderBackfillStatusSchema>

export const EvidenceFinderEnablementSchema = Type.Object(
  {
    eventDataStoreArn: Type.Optional(
      Type.Intersect([
        CloudTrailArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the CloudTrail Lake event data store that’s used by evidence finder. The event data store is the lake of evidence data that evidence finder runs queries against.',
        }),
      ]),
    ),
    enablementStatus: Type.Optional(
      Type.Intersect([
        EvidenceFinderEnablementStatusSchema,
        Type.Any({
          description:
            "<p>The current status of the evidence finder feature and the related event data store. </p> <ul> <li> <p> <code>ENABLE_IN_PROGRESS</code> means that you requested to enable evidence finder. An event data store is currently being created to support evidence finder queries.</p> </li> <li> <p> <code>ENABLED</code> means that an event data store was successfully created and evidence finder is enabled. We recommend that you wait 7 days until the event data store is backfilled with your past two years’ worth of evidence data. You can use evidence finder in the meantime, but not all data might be available until the backfill is complete.</p> </li> <li> <p> <code>DISABLE_IN_PROGRESS</code> means that you requested to disable evidence finder, and your request is pending the deletion of the event data store.</p> </li> <li> <p> <code>DISABLED</code> means that you have permanently disabled evidence finder and the event data store has been deleted. You can't re-enable evidence finder after this point.</p> </li> </ul>",
        }),
      ]),
    ),
    backfillStatus: Type.Optional(
      Type.Intersect([
        EvidenceFinderBackfillStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the evidence data backfill process. </p> <p>The backfill starts after you enable evidence finder. During this task, Audit Manager populates an event data store with your past two years’ worth of evidence data so that your evidence can be queried.</p> <ul> <li> <p> <code>NOT_STARTED</code> means that the backfill hasn’t started yet. </p> </li> <li> <p> <code>IN_PROGRESS</code> means that the backfill is in progress. This can take up to 7 days to complete, depending on the amount of evidence data. </p> </li> <li> <p> <code>COMPLETED</code> means that the backfill is complete. All of your past evidence is now queryable. </p> </li> </ul>',
        }),
      ]),
    ),
    error: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'Represents any errors that occurred when enabling or disabling evidence finder. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EvidenceFinderEnablement',
    description:
      'The settings object that specifies whether evidence finder is enabled. This object also describes the related event data store, and the backfill status for populating the event data store with evidence data.',
  },
)

export type EvidenceFinderEnablement = Static<typeof EvidenceFinderEnablementSchema>

export const DeleteResourcesSchema = Type.Union([Type.Literal('ALL'), Type.Literal('DEFAULT')], {
  ref: 'DeleteResources',
})

export type DeleteResources = Static<typeof DeleteResourcesSchema>

export const DeregistrationPolicySchema = Type.Object(
  {
    deleteResources: Type.Optional(
      Type.Intersect([
        DeleteResourcesSchema,
        Type.Any({
          description:
            '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeregistrationPolicy',
    description:
      '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
  },
)

export type DeregistrationPolicy = Static<typeof DeregistrationPolicySchema>

export const SettingsSchema = Type.Object(
  {
    isAwsOrgEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Specifies whether Organizations is enabled. ' }),
      ]),
    ),
    snsTopic: Type.Optional(
      Type.Intersect([
        SNSTopicSchema,
        Type.Any({
          description: ' The designated Amazon Simple Notification Service (Amazon SNS) topic. ',
        }),
      ]),
    ),
    defaultAssessmentReportsDestination: Type.Optional(
      Type.Intersect([
        AssessmentReportsDestinationSchema,
        Type.Any({ description: ' The default storage destination for assessment reports. ' }),
      ]),
    ),
    defaultProcessOwners: Type.Optional(
      Type.Intersect([
        RolesSchema,
        Type.Any({ description: ' The designated default audit owners. ' }),
      ]),
    ),
    kmsKey: Type.Optional(
      Type.Intersect([KmsKeySchema, Type.Any({ description: ' The KMS key details. ' })]),
    ),
    evidenceFinderEnablement: Type.Optional(
      Type.Intersect([
        EvidenceFinderEnablementSchema,
        Type.Any({
          description: 'The current evidence finder status and event data store details.',
        }),
      ]),
    ),
    deregistrationPolicy: Type.Optional(
      Type.Intersect([
        DeregistrationPolicySchema,
        Type.Any({
          description:
            'The deregistration policy for your Audit Manager data. You can use this attribute to determine how your data is handled when you deregister Audit Manager.',
        }),
      ]),
    ),
  },
  {
    ref: 'Settings',
    description: ' The settings object that holds all supported Audit Manager settings. ',
  },
)

export type Settings = Static<typeof SettingsSchema>

export const GetSettingsResponseSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Intersect([
        SettingsSchema,
        Type.Any({
          description: ' The settings object that holds all supported Audit Manager settings. ',
        }),
      ]),
    ),
  },
  { ref: 'GetSettingsResponse' },
)

export type GetSettingsResponse = Static<typeof GetSettingsResponseSchema>

export const EvidenceInsightsSchema = Type.Object(
  {
    noncompliantEvidenceCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of compliance check evidence that Audit Manager classified as non-compliant. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
        }),
      ]),
    ),
    compliantEvidenceCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of compliance check evidence that Audit Manager classified as compliant. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
        }),
      ]),
    ),
    inconclusiveEvidenceCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            "<p>The number of evidence that a compliance check ruling isn't available for. Evidence is inconclusive when the associated control uses Security Hub or Config as a data source but you didn't enable those services. This is also the case when a control uses a data source that doesn’t support compliance checks (for example, manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i> in the console, it's classified as <i>inconclusive</i> in <code>EvidenceInsights</code> data.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'EvidenceInsights',
    description:
      'A breakdown of the latest compliance check status for the evidence in your Audit Manager assessments. ',
  },
)

export type EvidenceInsights = Static<typeof EvidenceInsightsSchema>

export const ControlInsightsMetadataByAssessmentItemSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the assessment control. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'The unique identifier for the assessment control. ' }),
      ]),
    ),
    evidenceInsights: Type.Optional(
      Type.Intersect([
        EvidenceInsightsSchema,
        Type.Any({
          description:
            'A breakdown of the compliance check status for the evidence that’s associated with the assessment control. ',
        }),
      ]),
    ),
    controlSetName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The name of the control set that the assessment control belongs to. ',
        }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time when the assessment control insights were last updated. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ControlInsightsMetadataByAssessmentItem',
    description:
      '<p>A summary of the latest analytics data for a specific control in a specific active assessment.</p> <p>Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence. </p>',
  },
)

export type ControlInsightsMetadataByAssessmentItem = Static<
  typeof ControlInsightsMetadataByAssessmentItemSchema
>

export const ControlInsightsMetadataByAssessmentSchema = Type.Array(
  ControlInsightsMetadataByAssessmentItemSchema,
  { ref: 'ControlInsightsMetadataByAssessment' },
)

export type ControlInsightsMetadataByAssessment = Static<
  typeof ControlInsightsMetadataByAssessmentSchema
>

export const ListAssessmentControlInsightsByControlDomainResponseSchema = Type.Object(
  {
    controlInsightsByAssessment: Type.Optional(
      Type.Intersect([
        ControlInsightsMetadataByAssessmentSchema,
        Type.Any({
          description:
            'The assessment control analytics data that the <code>ListAssessmentControlInsightsByControlDomain</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListAssessmentControlInsightsByControlDomainResponse' },
)

export type ListAssessmentControlInsightsByControlDomainResponse = Static<
  typeof ListAssessmentControlInsightsByControlDomainResponseSchema
>

export const ShareRequestStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('REPLICATING'),
    Type.Literal('SHARED'),
    Type.Literal('EXPIRING'),
    Type.Literal('FAILED'),
    Type.Literal('EXPIRED'),
    Type.Literal('DECLINED'),
    Type.Literal('REVOKED'),
  ],
  { ref: 'ShareRequestStatus' },
)

export type ShareRequestStatus = Static<typeof ShareRequestStatusSchema>

export const RegionSchema = Type.String({ ref: 'Region', pattern: '^[a-z]{2}-[a-z]+-[0-9]{1}$' })

export type Region = Static<typeof RegionSchema>

export const ShareRequestCommentSchema = Type.String({
  ref: 'ShareRequestComment',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 500,
})

export type ShareRequestComment = Static<typeof ShareRequestCommentSchema>

export const AssessmentFrameworkShareRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the share request. ' }),
      ]),
    ),
    frameworkId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'The unique identifier for the shared custom framework. ' }),
      ]),
    ),
    frameworkName: Type.Optional(
      Type.Intersect([
        FrameworkNameSchema,
        Type.Any({
          description: ' The name of the custom framework that the share request is for. ',
        }),
      ]),
    ),
    frameworkDescription: Type.Optional(
      Type.Intersect([
        FrameworkDescriptionSchema,
        Type.Any({ description: 'The description of the shared custom framework.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ShareRequestStatusSchema,
        Type.Any({ description: ' The status of the share request. ' }),
      ]),
    ),
    sourceAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The Amazon Web Services account of the sender. ' }),
      ]),
    ),
    destinationAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The Amazon Web Services account of the recipient. ' }),
      ]),
    ),
    destinationRegion: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: ' The Amazon Web Services Region of the recipient. ' }),
      ]),
    ),
    expirationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the share request expires. ' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the share request was created. ' }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' Specifies when the share request was last updated. ' }),
      ]),
    ),
    comment: Type.Optional(
      Type.Intersect([
        ShareRequestCommentSchema,
        Type.Any({ description: ' An optional comment from the sender about the share request. ' }),
      ]),
    ),
    standardControlsCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of standard controls that are part of the shared custom framework. ',
        }),
      ]),
    ),
    customControlsCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of custom controls that are part of the shared custom framework.',
        }),
      ]),
    ),
    complianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            'The compliance type that the shared custom framework supports, such as CIS or HIPAA.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssessmentFrameworkShareRequest',
    description: ' Represents a share request for a custom framework in Audit Manager. ',
  },
)

export type AssessmentFrameworkShareRequest = Static<typeof AssessmentFrameworkShareRequestSchema>

export const AssessmentFrameworkShareRequestListSchema = Type.Array(
  AssessmentFrameworkShareRequestSchema,
  { ref: 'AssessmentFrameworkShareRequestList' },
)

export type AssessmentFrameworkShareRequestList = Static<
  typeof AssessmentFrameworkShareRequestListSchema
>

export const ListAssessmentFrameworkShareRequestsResponseSchema = Type.Object(
  {
    assessmentFrameworkShareRequests: Type.Optional(
      Type.Intersect([
        AssessmentFrameworkShareRequestListSchema,
        Type.Any({
          description:
            ' The list of share requests that the <code>ListAssessmentFrameworkShareRequests</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListAssessmentFrameworkShareRequestsResponse' },
)

export type ListAssessmentFrameworkShareRequestsResponse = Static<
  typeof ListAssessmentFrameworkShareRequestsResponseSchema
>

export const ControlsCountSchema = Type.Integer({ ref: 'ControlsCount' })

export type ControlsCount = Static<typeof ControlsCountSchema>

export const ControlSetsCountSchema = Type.Integer({ ref: 'ControlSetsCount' })

export type ControlSetsCount = Static<typeof ControlSetsCountSchema>

export const AssessmentFrameworkMetadataSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AuditManagerArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the framework. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the framework. ' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        FrameworkTypeSchema,
        Type.Any({
          description: ' The framework type, such as a standard framework or a custom framework. ',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        FrameworkNameSchema,
        Type.Any({ description: ' The name of the framework. ' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        FrameworkDescriptionSchema,
        Type.Any({ description: ' The description of the framework. ' }),
      ]),
    ),
    logo: Type.Optional(
      Type.Intersect([
        FilenameSchema,
        Type.Any({ description: " The logo that's associated with the framework. " }),
      ]),
    ),
    complianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
        }),
      ]),
    ),
    controlsCount: Type.Optional(
      Type.Intersect([
        ControlsCountSchema,
        Type.Any({
          description: ' The number of controls that are associated with the framework. ',
        }),
      ]),
    ),
    controlSetsCount: Type.Optional(
      Type.Intersect([
        ControlSetsCountSchema,
        Type.Any({
          description: ' The number of control sets that are associated with the framework. ',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the framework was created. ' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the framework was most recently updated. ' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentFrameworkMetadata',
    description:
      " The metadata that's associated with a standard framework or a custom framework. ",
  },
)

export type AssessmentFrameworkMetadata = Static<typeof AssessmentFrameworkMetadataSchema>

export const FrameworkMetadataListSchema = Type.Array(AssessmentFrameworkMetadataSchema, {
  ref: 'FrameworkMetadataList',
})

export type FrameworkMetadataList = Static<typeof FrameworkMetadataListSchema>

export const ListAssessmentFrameworksResponseSchema = Type.Object(
  {
    frameworkMetadataList: Type.Optional(
      Type.Intersect([
        FrameworkMetadataListSchema,
        Type.Any({ description: ' The list of metadata objects for the framework. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListAssessmentFrameworksResponse' },
)

export type ListAssessmentFrameworksResponse = Static<typeof ListAssessmentFrameworksResponseSchema>

export const AssessmentReportMetadataSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the assessment report. ' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        AssessmentReportNameSchema,
        Type.Any({ description: ' The name of the assessment report. ' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AssessmentReportDescriptionSchema,
        Type.Any({ description: ' The description of the assessment report. ' }),
      ]),
    ),
    assessmentId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the associated assessment. ' }),
      ]),
    ),
    assessmentName: Type.Optional(
      Type.Intersect([
        AssessmentNameSchema,
        Type.Any({ description: 'The name of the associated assessment. ' }),
      ]),
    ),
    author: Type.Optional(
      Type.Intersect([
        UsernameSchema,
        Type.Any({ description: ' The name of the user who created the assessment report. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AssessmentReportStatusSchema,
        Type.Any({ description: ' The current status of the assessment report. ' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' Specifies when the assessment report was created. ' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentReportMetadata',
    description: ' The metadata objects that are associated with the specified assessment report. ',
  },
)

export type AssessmentReportMetadata = Static<typeof AssessmentReportMetadataSchema>

export const AssessmentReportsMetadataSchema = Type.Array(AssessmentReportMetadataSchema, {
  ref: 'AssessmentReportsMetadata',
})

export type AssessmentReportsMetadata = Static<typeof AssessmentReportsMetadataSchema>

export const ListAssessmentReportsResponseSchema = Type.Object(
  {
    assessmentReports: Type.Optional(
      Type.Intersect([
        AssessmentReportsMetadataSchema,
        Type.Any({
          description:
            ' The list of assessment reports that the <code>ListAssessmentReports</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListAssessmentReportsResponse' },
)

export type ListAssessmentReportsResponse = Static<typeof ListAssessmentReportsResponseSchema>

export const AssessmentMetadataItemSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        AssessmentNameSchema,
        Type.Any({ description: ' The name of the assessment. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the assessment. ' }),
      ]),
    ),
    complianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            " The name of the compliance standard that's related to the assessment, such as PCI-DSS. ",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AssessmentStatusSchema,
        Type.Any({ description: ' The current status of the assessment. ' }),
      ]),
    ),
    roles: Type.Optional(
      Type.Intersect([
        RolesSchema,
        Type.Any({ description: ' The roles that are associated with the assessment. ' }),
      ]),
    ),
    delegations: Type.Optional(
      Type.Intersect([
        DelegationsSchema,
        Type.Any({ description: ' The delegations that are associated with the assessment. ' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' Specifies when the assessment was created. ' }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time of the most recent update. ' }),
      ]),
    ),
  },
  {
    ref: 'AssessmentMetadataItem',
    description: " A metadata object that's associated with an assessment in Audit Manager. ",
  },
)

export type AssessmentMetadataItem = Static<typeof AssessmentMetadataItemSchema>

export const ListAssessmentMetadataSchema = Type.Array(AssessmentMetadataItemSchema, {
  ref: 'ListAssessmentMetadata',
})

export type ListAssessmentMetadata = Static<typeof ListAssessmentMetadataSchema>

export const ListAssessmentsResponseSchema = Type.Object(
  {
    assessmentMetadata: Type.Optional(
      Type.Intersect([
        ListAssessmentMetadataSchema,
        Type.Any({ description: " The metadata that's associated with the assessment. " }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListAssessmentsResponse' },
)

export type ListAssessmentsResponse = Static<typeof ListAssessmentsResponseSchema>

export const ControlDomainInsightsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the control domain. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'The unique identifier for the control domain. ' }),
      ]),
    ),
    controlsCountByNoncompliantEvidence: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of controls in the control domain that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
        }),
      ]),
    ),
    totalControlsCount: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'The total number of controls in the control domain. ' }),
      ]),
    ),
    evidenceInsights: Type.Optional(
      Type.Intersect([
        EvidenceInsightsSchema,
        Type.Any({
          description:
            'A breakdown of the compliance check status for the evidence that’s associated with the control domain. ',
        }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the control domain insights were last updated. ' }),
      ]),
    ),
  },
  {
    ref: 'ControlDomainInsights',
    description:
      '<p>A summary of the latest analytics data for a specific control domain.</p> <p>Control domain insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
  },
)

export type ControlDomainInsights = Static<typeof ControlDomainInsightsSchema>

export const ControlDomainInsightsListSchema = Type.Array(ControlDomainInsightsSchema, {
  ref: 'ControlDomainInsightsList',
})

export type ControlDomainInsightsList = Static<typeof ControlDomainInsightsListSchema>

export const ListControlDomainInsightsResponseSchema = Type.Object(
  {
    controlDomainInsights: Type.Optional(
      Type.Intersect([
        ControlDomainInsightsListSchema,
        Type.Any({
          description:
            'The control domain analytics data that the <code>ListControlDomainInsights</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListControlDomainInsightsResponse' },
)

export type ListControlDomainInsightsResponse = Static<
  typeof ListControlDomainInsightsResponseSchema
>

export const ListControlDomainInsightsByAssessmentResponseSchema = Type.Object(
  {
    controlDomainInsights: Type.Optional(
      Type.Intersect([
        ControlDomainInsightsListSchema,
        Type.Any({
          description:
            'The control domain analytics data that the <code>ListControlDomainInsightsByAssessment</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListControlDomainInsightsByAssessmentResponse' },
)

export type ListControlDomainInsightsByAssessmentResponse = Static<
  typeof ListControlDomainInsightsByAssessmentResponseSchema
>

export const ControlInsightsMetadataItemSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the control. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'The unique identifier for the control. ' }),
      ]),
    ),
    evidenceInsights: Type.Optional(
      Type.Intersect([
        EvidenceInsightsSchema,
        Type.Any({
          description:
            'A breakdown of the compliance check status for the evidence that’s associated with the control. ',
        }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the control insights were last updated. ' }),
      ]),
    ),
  },
  {
    ref: 'ControlInsightsMetadataItem',
    description:
      '<p>A summary of the latest analytics data for a specific control. </p> <p>This data reflects the total counts for the specified control across all active assessments. Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
  },
)

export type ControlInsightsMetadataItem = Static<typeof ControlInsightsMetadataItemSchema>

export const ControlInsightsMetadataSchema = Type.Array(ControlInsightsMetadataItemSchema, {
  ref: 'ControlInsightsMetadata',
})

export type ControlInsightsMetadata = Static<typeof ControlInsightsMetadataSchema>

export const ListControlInsightsByControlDomainResponseSchema = Type.Object(
  {
    controlInsightsMetadata: Type.Optional(
      Type.Intersect([
        ControlInsightsMetadataSchema,
        Type.Any({
          description:
            'The control analytics data that the <code>ListControlInsightsByControlDomain</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListControlInsightsByControlDomainResponse' },
)

export type ListControlInsightsByControlDomainResponse = Static<
  typeof ListControlInsightsByControlDomainResponseSchema
>

export const ControlMetadataSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AuditManagerArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the control. ' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The unique identifier for the control. ' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ControlNameSchema, Type.Any({ description: ' The name of the control. ' })]),
    ),
    controlSources: Type.Optional(
      Type.Intersect([
        ControlSourcesSchema,
        Type.Any({
          description:
            ' The data source that determines where Audit Manager collects evidence from for the control. ',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the control was created. ' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the control was most recently updated. ' }),
      ]),
    ),
  },
  {
    ref: 'ControlMetadata',
    description: " The metadata that's associated with the standard control or custom control. ",
  },
)

export type ControlMetadata = Static<typeof ControlMetadataSchema>

export const ControlMetadataListSchema = Type.Array(ControlMetadataSchema, {
  ref: 'ControlMetadataList',
})

export type ControlMetadataList = Static<typeof ControlMetadataListSchema>

export const ListControlsResponseSchema = Type.Object(
  {
    controlMetadataList: Type.Optional(
      Type.Intersect([
        ControlMetadataListSchema,
        Type.Any({
          description:
            ' The list of control metadata objects that the <code>ListControls</code> API returned. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListControlsResponse' },
)

export type ListControlsResponse = Static<typeof ListControlsResponseSchema>

export const KeywordsSchema = Type.Array(KeywordValueSchema, { ref: 'Keywords' })

export type Keywords = Static<typeof KeywordsSchema>

export const ListKeywordsForDataSourceResponseSchema = Type.Object(
  {
    keywords: Type.Optional(
      Type.Intersect([
        KeywordsSchema,
        Type.Any({ description: ' The list of keywords for the event mapping source. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListKeywordsForDataSourceResponse' },
)

export type ListKeywordsForDataSourceResponse = Static<
  typeof ListKeywordsForDataSourceResponseSchema
>

export const TimestampUUIDSchema = Type.String({
  ref: 'TimestampUUID',
  pattern: '^[0-9]{10,13}_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 47,
  maxLength: 50,
})

export type TimestampUUID = Static<typeof TimestampUUIDSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        TimestampUUIDSchema,
        Type.Any({ description: ' The unique identifier for the notification. ' }),
      ]),
    ),
    assessmentId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: ' The identifier for the assessment. ' }),
      ]),
    ),
    assessmentName: Type.Optional(
      Type.Intersect([
        AssessmentNameSchema,
        Type.Any({ description: ' The name of the related assessment. ' }),
      ]),
    ),
    controlSetId: Type.Optional(
      Type.Intersect([
        ControlSetIdSchema,
        Type.Any({ description: ' The identifier for the control set. ' }),
      ]),
    ),
    controlSetName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: ' Specifies the name of the control set that the notification is about. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The description of the notification. ' }),
      ]),
    ),
    eventTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time when the notification was sent. ' }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' The sender of the notification. ' }),
      ]),
    ),
  },
  {
    ref: 'Notification',
    description:
      " The notification that informs a user of an update in Audit Manager. For example, this includes the notification that's sent when a control set is delegated for review. ",
  },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationsSchema = Type.Array(NotificationSchema, { ref: 'Notifications' })

export type Notifications = Static<typeof NotificationsSchema>

export const ListNotificationsResponseSchema = Type.Object(
  {
    notifications: Type.Optional(
      Type.Intersect([
        NotificationsSchema,
        Type.Any({ description: ' The returned list of notifications. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
      ]),
    ),
  },
  { ref: 'ListNotificationsResponse' },
)

export type ListNotificationsResponse = Static<typeof ListNotificationsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: ' The list of tags that the <code>ListTagsForResource</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const RegisterAccountResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        AccountStatusSchema,
        Type.Any({ description: ' The status of the account registration request. ' }),
      ]),
    ),
  },
  { ref: 'RegisterAccountResponse' },
)

export type RegisterAccountResponse = Static<typeof RegisterAccountResponseSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const RegisterOrganizationAdminAccountResponseSchema = Type.Object(
  {
    adminAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The identifier for the delegated administrator account. ' }),
      ]),
    ),
    organizationId: Type.Optional(
      Type.Intersect([
        OrganizationIdSchema,
        Type.Any({ description: ' The identifier for the organization. ' }),
      ]),
    ),
  },
  { ref: 'RegisterOrganizationAdminAccountResponse' },
)

export type RegisterOrganizationAdminAccountResponse = Static<
  typeof RegisterOrganizationAdminAccountResponseSchema
>

export const StartAssessmentFrameworkShareResponseSchema = Type.Object(
  {
    assessmentFrameworkShareRequest: Type.Optional(
      Type.Intersect([
        AssessmentFrameworkShareRequestSchema,
        Type.Any({
          description:
            " The share request that's created by the <code>StartAssessmentFrameworkShare</code> API. ",
        }),
      ]),
    ),
  },
  { ref: 'StartAssessmentFrameworkShareResponse' },
)

export type StartAssessmentFrameworkShareResponse = Static<
  typeof StartAssessmentFrameworkShareResponseSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateAssessmentResponseSchema = Type.Object(
  {
    assessment: Type.Optional(
      Type.Intersect([
        AssessmentSchema,
        Type.Any({
          description:
            ' The response object for the <code>UpdateAssessment</code> API. This is the name of the updated assessment.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAssessmentResponse' },
)

export type UpdateAssessmentResponse = Static<typeof UpdateAssessmentResponseSchema>

export const UpdateAssessmentControlResponseSchema = Type.Object(
  {
    control: Type.Optional(
      Type.Intersect([
        AssessmentControlSchema,
        Type.Any({
          description:
            ' The name of the updated control set that the <code>UpdateAssessmentControl</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAssessmentControlResponse' },
)

export type UpdateAssessmentControlResponse = Static<typeof UpdateAssessmentControlResponseSchema>

export const UpdateAssessmentControlSetStatusResponseSchema = Type.Object(
  {
    controlSet: Type.Optional(
      Type.Intersect([
        AssessmentControlSetSchema,
        Type.Any({
          description:
            ' The name of the updated control set that the <code>UpdateAssessmentControlSetStatus</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAssessmentControlSetStatusResponse' },
)

export type UpdateAssessmentControlSetStatusResponse = Static<
  typeof UpdateAssessmentControlSetStatusResponseSchema
>

export const UpdateAssessmentFrameworkResponseSchema = Type.Object(
  {
    framework: Type.Optional(
      Type.Intersect([FrameworkSchema, Type.Any({ description: ' The name of the framework. ' })]),
    ),
  },
  { ref: 'UpdateAssessmentFrameworkResponse' },
)

export type UpdateAssessmentFrameworkResponse = Static<
  typeof UpdateAssessmentFrameworkResponseSchema
>

export const UpdateAssessmentFrameworkControlSetSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ControlSetNameSchema,
        Type.Any({ description: ' The unique identifier for the control set. ' }),
      ]),
    ),
    name: Type.Intersect([
      ControlSetNameSchema,
      Type.Any({ description: ' The name of the control set. ' }),
    ]),
    controls: Type.Intersect([
      CreateAssessmentFrameworkControlsSchema,
      Type.Any({
        description: ' The list of controls that are contained within the control set. ',
      }),
    ]),
  },
  {
    ref: 'UpdateAssessmentFrameworkControlSet',
    description:
      " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
  },
)

export type UpdateAssessmentFrameworkControlSet = Static<
  typeof UpdateAssessmentFrameworkControlSetSchema
>

export const UpdateAssessmentFrameworkShareResponseSchema = Type.Object(
  {
    assessmentFrameworkShareRequest: Type.Optional(
      Type.Intersect([
        AssessmentFrameworkShareRequestSchema,
        Type.Any({
          description:
            " The updated share request that's returned by the <code>UpdateAssessmentFrameworkShare</code> operation. ",
        }),
      ]),
    ),
  },
  { ref: 'UpdateAssessmentFrameworkShareResponse' },
)

export type UpdateAssessmentFrameworkShareResponse = Static<
  typeof UpdateAssessmentFrameworkShareResponseSchema
>

export const UpdateAssessmentStatusResponseSchema = Type.Object(
  {
    assessment: Type.Optional(
      Type.Intersect([
        AssessmentSchema,
        Type.Any({
          description:
            ' The name of the updated assessment that the <code>UpdateAssessmentStatus</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAssessmentStatusResponse' },
)

export type UpdateAssessmentStatusResponse = Static<typeof UpdateAssessmentStatusResponseSchema>

export const UpdateControlResponseSchema = Type.Object(
  {
    control: Type.Optional(
      Type.Intersect([
        ControlSchema,
        Type.Any({
          description:
            ' The name of the updated control set that the <code>UpdateControl</code> API returned. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateControlResponse' },
)

export type UpdateControlResponse = Static<typeof UpdateControlResponseSchema>

export const UpdateSettingsResponseSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Intersect([
        SettingsSchema,
        Type.Any({ description: ' The current list of settings. ' }),
      ]),
    ),
  },
  { ref: 'UpdateSettingsResponse' },
)

export type UpdateSettingsResponse = Static<typeof UpdateSettingsResponseSchema>

export const ValidationErrorsSchema = Type.Array(NonEmptyStringSchema, { ref: 'ValidationErrors' })

export type ValidationErrors = Static<typeof ValidationErrorsSchema>

export const ValidateAssessmentReportIntegrityResponseSchema = Type.Object(
  {
    signatureValid: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Specifies whether the signature key is valid. ' }),
      ]),
    ),
    signatureAlgorithm: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            " The signature algorithm that's used to code sign the assessment report file. ",
        }),
      ]),
    ),
    signatureDateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The date and time signature that specifies when the assessment report was created. ',
        }),
      ]),
    ),
    signatureKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The unique identifier for the validation signature key. ' }),
      ]),
    ),
    validationErrors: Type.Optional(
      Type.Intersect([
        ValidationErrorsSchema,
        Type.Any({
          description:
            ' Represents any errors that occurred when validating the assessment report. ',
        }),
      ]),
    ),
  },
  { ref: 'ValidateAssessmentReportIntegrityResponse' },
)

export type ValidateAssessmentReportIntegrityResponse = Static<
  typeof ValidateAssessmentReportIntegrityResponseSchema
>

export const AssociateAssessmentReportEvidenceFolderRequestSchema = Type.Object(
  {
    evidenceFolderId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: ' The identifier for the folder that the evidence is stored in. ' }),
    ]),
  },
  { ref: 'AssociateAssessmentReportEvidenceFolderRequest' },
)

export type AssociateAssessmentReportEvidenceFolderRequest = Static<
  typeof AssociateAssessmentReportEvidenceFolderRequestSchema
>

export const BatchAssociateAssessmentReportEvidenceRequestSchema = Type.Object(
  {
    evidenceFolderId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: ' The identifier for the folder that the evidence is stored in. ' }),
    ]),
    evidenceIds: Type.Intersect([
      EvidenceIdsSchema,
      Type.Any({ description: ' The list of evidence identifiers. ' }),
    ]),
  },
  { ref: 'BatchAssociateAssessmentReportEvidenceRequest' },
)

export type BatchAssociateAssessmentReportEvidenceRequest = Static<
  typeof BatchAssociateAssessmentReportEvidenceRequestSchema
>

export const CreateDelegationRequestsSchema = Type.Array(CreateDelegationRequestSchema, {
  ref: 'CreateDelegationRequests',
  minItems: 1,
  maxItems: 50,
})

export type CreateDelegationRequests = Static<typeof CreateDelegationRequestsSchema>

export const BatchCreateDelegationByAssessmentRequestSchema = Type.Object(
  {
    createDelegationRequests: Type.Intersect([
      CreateDelegationRequestsSchema,
      Type.Any({ description: ' The API request to batch create delegations in Audit Manager. ' }),
    ]),
  },
  { ref: 'BatchCreateDelegationByAssessmentRequest' },
)

export type BatchCreateDelegationByAssessmentRequest = Static<
  typeof BatchCreateDelegationByAssessmentRequestSchema
>

export const DelegationIdsSchema = Type.Array(UUIDSchema, {
  ref: 'DelegationIds',
  minItems: 1,
  maxItems: 50,
})

export type DelegationIds = Static<typeof DelegationIdsSchema>

export const BatchDeleteDelegationByAssessmentRequestSchema = Type.Object(
  {
    delegationIds: Type.Intersect([
      DelegationIdsSchema,
      Type.Any({ description: ' The identifiers for the delegations. ' }),
    ]),
  },
  { ref: 'BatchDeleteDelegationByAssessmentRequest' },
)

export type BatchDeleteDelegationByAssessmentRequest = Static<
  typeof BatchDeleteDelegationByAssessmentRequestSchema
>

export const BatchDisassociateAssessmentReportEvidenceRequestSchema = Type.Object(
  {
    evidenceFolderId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: ' The identifier for the folder that the evidence is stored in. ' }),
    ]),
    evidenceIds: Type.Intersect([
      EvidenceIdsSchema,
      Type.Any({ description: ' The list of evidence identifiers. ' }),
    ]),
  },
  { ref: 'BatchDisassociateAssessmentReportEvidenceRequest' },
)

export type BatchDisassociateAssessmentReportEvidenceRequest = Static<
  typeof BatchDisassociateAssessmentReportEvidenceRequestSchema
>

export const ManualEvidenceListSchema = Type.Array(ManualEvidenceSchema, {
  ref: 'ManualEvidenceList',
  minItems: 1,
  maxItems: 50,
})

export type ManualEvidenceList = Static<typeof ManualEvidenceListSchema>

export const BatchImportEvidenceToAssessmentControlRequestSchema = Type.Object(
  {
    manualEvidence: Type.Intersect([
      ManualEvidenceListSchema,
      Type.Any({ description: ' The list of manual evidence objects. ' }),
    ]),
  },
  { ref: 'BatchImportEvidenceToAssessmentControlRequest' },
)

export type BatchImportEvidenceToAssessmentControlRequest = Static<
  typeof BatchImportEvidenceToAssessmentControlRequestSchema
>

export const CreateAssessmentFrameworkControlSetsSchema = Type.Array(
  CreateAssessmentFrameworkControlSetSchema,
  { ref: 'CreateAssessmentFrameworkControlSets', minItems: 1 },
)

export type CreateAssessmentFrameworkControlSets = Static<
  typeof CreateAssessmentFrameworkControlSetsSchema
>

export const CreateAssessmentFrameworkRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FrameworkNameSchema,
      Type.Any({ description: ' The name of the new custom framework. ' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        FrameworkDescriptionSchema,
        Type.Any({ description: ' An optional description for the new custom framework. ' }),
      ]),
    ),
    complianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
        }),
      ]),
    ),
    controlSets: Type.Intersect([
      CreateAssessmentFrameworkControlSetsSchema,
      Type.Any({ description: ' The control sets that are associated with the framework. ' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: ' The tags that are associated with the framework. ' }),
      ]),
    ),
  },
  { ref: 'CreateAssessmentFrameworkRequest' },
)

export type CreateAssessmentFrameworkRequest = Static<typeof CreateAssessmentFrameworkRequestSchema>

export const QueryStatementSchema = Type.String({
  ref: 'QueryStatement',
  pattern: '\\(\\?s\\).*',
  minLength: 1,
  maxLength: 10000,
})

export type QueryStatement = Static<typeof QueryStatementSchema>

export const CreateAssessmentReportRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      AssessmentReportNameSchema,
      Type.Any({ description: ' The name of the new assessment report. ' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        AssessmentReportDescriptionSchema,
        Type.Any({ description: ' The description of the assessment report. ' }),
      ]),
    ),
    queryStatement: Type.Optional(
      Type.Intersect([
        QueryStatementSchema,
        Type.Any({
          description:
            '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAssessmentReportRequest' },
)

export type CreateAssessmentReportRequest = Static<typeof CreateAssessmentReportRequestSchema>

export const CreateAssessmentRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      AssessmentNameSchema,
      Type.Any({ description: ' The name of the assessment to be created. ' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        AssessmentDescriptionSchema,
        Type.Any({ description: ' The optional description of the assessment to be created. ' }),
      ]),
    ),
    assessmentReportsDestination: Type.Intersect([
      AssessmentReportsDestinationSchema,
      Type.Any({
        description:
          " The assessment report storage destination for the assessment that's being created. ",
      }),
    ]),
    scope: ScopeSchema,
    roles: Type.Intersect([
      RolesSchema,
      Type.Any({ description: ' The list of roles for the assessment. ' }),
    ]),
    frameworkId: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description: ' The identifier for the framework that the assessment will be created from. ',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: ' The tags that are associated with the assessment. ' }),
      ]),
    ),
  },
  { ref: 'CreateAssessmentRequest' },
)

export type CreateAssessmentRequest = Static<typeof CreateAssessmentRequestSchema>

export const CreateControlMappingSourcesSchema = Type.Array(CreateControlMappingSourceSchema, {
  ref: 'CreateControlMappingSources',
  minItems: 1,
})

export type CreateControlMappingSources = Static<typeof CreateControlMappingSourcesSchema>

export const CreateControlRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ControlNameSchema,
      Type.Any({ description: ' The name of the control. ' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        ControlDescriptionSchema,
        Type.Any({ description: ' The description of the control. ' }),
      ]),
    ),
    testingInformation: Type.Optional(
      Type.Intersect([
        TestingInformationSchema,
        Type.Any({
          description: ' The steps to follow to determine if the control is satisfied. ',
        }),
      ]),
    ),
    actionPlanTitle: Type.Optional(
      Type.Intersect([
        ActionPlanTitleSchema,
        Type.Any({ description: ' The title of the action plan for remediating the control. ' }),
      ]),
    ),
    actionPlanInstructions: Type.Optional(
      Type.Intersect([
        ActionPlanInstructionsSchema,
        Type.Any({
          description: " The recommended actions to carry out if the control isn't fulfilled. ",
        }),
      ]),
    ),
    controlMappingSources: Type.Intersect([
      CreateControlMappingSourcesSchema,
      Type.Any({ description: ' The data mapping sources for the control. ' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: ' The tags that are associated with the control. ' }),
      ]),
    ),
  },
  { ref: 'CreateControlRequest' },
)

export type CreateControlRequest = Static<typeof CreateControlRequestSchema>

export const DeleteAssessmentFrameworkRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAssessmentFrameworkRequest' },
)

export type DeleteAssessmentFrameworkRequest = Static<typeof DeleteAssessmentFrameworkRequestSchema>

export const ShareRequestTypeSchema = Type.Union([Type.Literal('SENT'), Type.Literal('RECEIVED')], {
  ref: 'ShareRequestType',
})

export type ShareRequestType = Static<typeof ShareRequestTypeSchema>

export const DeleteAssessmentFrameworkShareRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAssessmentFrameworkShareRequest' },
)

export type DeleteAssessmentFrameworkShareRequest = Static<
  typeof DeleteAssessmentFrameworkShareRequestSchema
>

export const DeleteAssessmentReportRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAssessmentReportRequest' },
)

export type DeleteAssessmentReportRequest = Static<typeof DeleteAssessmentReportRequestSchema>

export const DeleteAssessmentRequestSchema = Type.Object({}, { ref: 'DeleteAssessmentRequest' })

export type DeleteAssessmentRequest = Static<typeof DeleteAssessmentRequestSchema>

export const DeleteControlRequestSchema = Type.Object({}, { ref: 'DeleteControlRequest' })

export type DeleteControlRequest = Static<typeof DeleteControlRequestSchema>

export const DeregisterAccountRequestSchema = Type.Object({}, { ref: 'DeregisterAccountRequest' })

export type DeregisterAccountRequest = Static<typeof DeregisterAccountRequestSchema>

export const DeregisterOrganizationAdminAccountRequestSchema = Type.Object(
  {
    adminAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The identifier for the administrator account. ' }),
      ]),
    ),
  },
  { ref: 'DeregisterOrganizationAdminAccountRequest' },
)

export type DeregisterOrganizationAdminAccountRequest = Static<
  typeof DeregisterOrganizationAdminAccountRequestSchema
>

export const DisassociateAssessmentReportEvidenceFolderRequestSchema = Type.Object(
  {
    evidenceFolderId: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description: ' The unique identifier for the folder that the evidence is stored in. ',
      }),
    ]),
  },
  { ref: 'DisassociateAssessmentReportEvidenceFolderRequest' },
)

export type DisassociateAssessmentReportEvidenceFolderRequest = Static<
  typeof DisassociateAssessmentReportEvidenceFolderRequestSchema
>

export const EvidenceAttributeKeySchema = Type.String({
  ref: 'EvidenceAttributeKey',
  pattern: '^[\\w\\W\\s\\S]*$',
  maxLength: 100,
})

export type EvidenceAttributeKey = Static<typeof EvidenceAttributeKeySchema>

export const GetAccountStatusRequestSchema = Type.Object({}, { ref: 'GetAccountStatusRequest' })

export type GetAccountStatusRequest = Static<typeof GetAccountStatusRequestSchema>

export const GetAssessmentFrameworkRequestSchema = Type.Object(
  {},
  { ref: 'GetAssessmentFrameworkRequest' },
)

export type GetAssessmentFrameworkRequest = Static<typeof GetAssessmentFrameworkRequestSchema>

export const GetAssessmentReportUrlRequestSchema = Type.Object(
  {},
  { ref: 'GetAssessmentReportUrlRequest' },
)

export type GetAssessmentReportUrlRequest = Static<typeof GetAssessmentReportUrlRequestSchema>

export const GetAssessmentRequestSchema = Type.Object({}, { ref: 'GetAssessmentRequest' })

export type GetAssessmentRequest = Static<typeof GetAssessmentRequestSchema>

export const MaxResultsSchema = Type.Integer({
  ref: 'MaxResults',
  minimum: 1,
  maximum: 1000,
  description: 'Max results in the page.',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetChangeLogsRequestSchema = Type.Object({}, { ref: 'GetChangeLogsRequest' })

export type GetChangeLogsRequest = Static<typeof GetChangeLogsRequestSchema>

export const GetControlRequestSchema = Type.Object({}, { ref: 'GetControlRequest' })

export type GetControlRequest = Static<typeof GetControlRequestSchema>

export const GetDelegationsRequestSchema = Type.Object({}, { ref: 'GetDelegationsRequest' })

export type GetDelegationsRequest = Static<typeof GetDelegationsRequestSchema>

export const GetEvidenceByEvidenceFolderRequestSchema = Type.Object(
  {},
  { ref: 'GetEvidenceByEvidenceFolderRequest' },
)

export type GetEvidenceByEvidenceFolderRequest = Static<
  typeof GetEvidenceByEvidenceFolderRequestSchema
>

export const GetEvidenceFolderRequestSchema = Type.Object({}, { ref: 'GetEvidenceFolderRequest' })

export type GetEvidenceFolderRequest = Static<typeof GetEvidenceFolderRequestSchema>

export const GetEvidenceFoldersByAssessmentControlRequestSchema = Type.Object(
  {},
  { ref: 'GetEvidenceFoldersByAssessmentControlRequest' },
)

export type GetEvidenceFoldersByAssessmentControlRequest = Static<
  typeof GetEvidenceFoldersByAssessmentControlRequestSchema
>

export const GetEvidenceFoldersByAssessmentRequestSchema = Type.Object(
  {},
  { ref: 'GetEvidenceFoldersByAssessmentRequest' },
)

export type GetEvidenceFoldersByAssessmentRequest = Static<
  typeof GetEvidenceFoldersByAssessmentRequestSchema
>

export const GetEvidenceRequestSchema = Type.Object({}, { ref: 'GetEvidenceRequest' })

export type GetEvidenceRequest = Static<typeof GetEvidenceRequestSchema>

export const GetInsightsByAssessmentRequestSchema = Type.Object(
  {},
  { ref: 'GetInsightsByAssessmentRequest' },
)

export type GetInsightsByAssessmentRequest = Static<typeof GetInsightsByAssessmentRequestSchema>

export const GetInsightsRequestSchema = Type.Object({}, { ref: 'GetInsightsRequest' })

export type GetInsightsRequest = Static<typeof GetInsightsRequestSchema>

export const GetOrganizationAdminAccountRequestSchema = Type.Object(
  {},
  { ref: 'GetOrganizationAdminAccountRequest' },
)

export type GetOrganizationAdminAccountRequest = Static<
  typeof GetOrganizationAdminAccountRequestSchema
>

export const GetServicesInScopeRequestSchema = Type.Object({}, { ref: 'GetServicesInScopeRequest' })

export type GetServicesInScopeRequest = Static<typeof GetServicesInScopeRequestSchema>

export const SettingAttributeSchema = Type.Union(
  [
    Type.Literal('ALL'),
    Type.Literal('IS_AWS_ORG_ENABLED'),
    Type.Literal('SNS_TOPIC'),
    Type.Literal('DEFAULT_ASSESSMENT_REPORTS_DESTINATION'),
    Type.Literal('DEFAULT_PROCESS_OWNERS'),
    Type.Literal('EVIDENCE_FINDER_ENABLEMENT'),
    Type.Literal('DEREGISTRATION_POLICY'),
  ],
  { ref: 'SettingAttribute' },
)

export type SettingAttribute = Static<typeof SettingAttributeSchema>

export const GetSettingsRequestSchema = Type.Object({}, { ref: 'GetSettingsRequest' })

export type GetSettingsRequest = Static<typeof GetSettingsRequestSchema>

export const ListAssessmentControlInsightsByControlDomainRequestSchema = Type.Object(
  {},
  { ref: 'ListAssessmentControlInsightsByControlDomainRequest' },
)

export type ListAssessmentControlInsightsByControlDomainRequest = Static<
  typeof ListAssessmentControlInsightsByControlDomainRequestSchema
>

export const ListAssessmentFrameworkShareRequestsRequestSchema = Type.Object(
  {},
  { ref: 'ListAssessmentFrameworkShareRequestsRequest' },
)

export type ListAssessmentFrameworkShareRequestsRequest = Static<
  typeof ListAssessmentFrameworkShareRequestsRequestSchema
>

export const ListAssessmentFrameworksRequestSchema = Type.Object(
  {},
  { ref: 'ListAssessmentFrameworksRequest' },
)

export type ListAssessmentFrameworksRequest = Static<typeof ListAssessmentFrameworksRequestSchema>

export const ListAssessmentReportsRequestSchema = Type.Object(
  {},
  { ref: 'ListAssessmentReportsRequest' },
)

export type ListAssessmentReportsRequest = Static<typeof ListAssessmentReportsRequestSchema>

export const ListAssessmentsRequestSchema = Type.Object({}, { ref: 'ListAssessmentsRequest' })

export type ListAssessmentsRequest = Static<typeof ListAssessmentsRequestSchema>

export const ListControlDomainInsightsByAssessmentRequestSchema = Type.Object(
  {},
  { ref: 'ListControlDomainInsightsByAssessmentRequest' },
)

export type ListControlDomainInsightsByAssessmentRequest = Static<
  typeof ListControlDomainInsightsByAssessmentRequestSchema
>

export const ListControlDomainInsightsRequestSchema = Type.Object(
  {},
  { ref: 'ListControlDomainInsightsRequest' },
)

export type ListControlDomainInsightsRequest = Static<typeof ListControlDomainInsightsRequestSchema>

export const ListControlInsightsByControlDomainRequestSchema = Type.Object(
  {},
  { ref: 'ListControlInsightsByControlDomainRequest' },
)

export type ListControlInsightsByControlDomainRequest = Static<
  typeof ListControlInsightsByControlDomainRequestSchema
>

export const ListControlsRequestSchema = Type.Object({}, { ref: 'ListControlsRequest' })

export type ListControlsRequest = Static<typeof ListControlsRequestSchema>

export const ListKeywordsForDataSourceRequestSchema = Type.Object(
  {},
  { ref: 'ListKeywordsForDataSourceRequest' },
)

export type ListKeywordsForDataSourceRequest = Static<typeof ListKeywordsForDataSourceRequestSchema>

export const ListNotificationsRequestSchema = Type.Object({}, { ref: 'ListNotificationsRequest' })

export type ListNotificationsRequest = Static<typeof ListNotificationsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const RegisterAccountRequestSchema = Type.Object(
  {
    kmsKey: Type.Optional(
      Type.Intersect([KmsKeySchema, Type.Any({ description: ' The KMS key details. ' })]),
    ),
    delegatedAdminAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: ' The delegated administrator account for Audit Manager. ' }),
      ]),
    ),
  },
  { ref: 'RegisterAccountRequest' },
)

export type RegisterAccountRequest = Static<typeof RegisterAccountRequestSchema>

export const RegisterOrganizationAdminAccountRequestSchema = Type.Object(
  {
    adminAccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: ' The identifier for the delegated administrator account. ' }),
    ]),
  },
  { ref: 'RegisterOrganizationAdminAccountRequest' },
)

export type RegisterOrganizationAdminAccountRequest = Static<
  typeof RegisterOrganizationAdminAccountRequestSchema
>

export const ShareRequestActionSchema = Type.Union(
  [Type.Literal('ACCEPT'), Type.Literal('DECLINE'), Type.Literal('REVOKE')],
  { ref: 'ShareRequestAction' },
)

export type ShareRequestAction = Static<typeof ShareRequestActionSchema>

export const SnsArnSchema = Type.String({
  ref: 'SnsArn',
  pattern: '^arn:.*:sns:.*|NONE',
  minLength: 4,
  maxLength: 2048,
})

export type SnsArn = Static<typeof SnsArnSchema>

export const StartAssessmentFrameworkShareRequestSchema = Type.Object(
  {
    destinationAccount: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: ' The Amazon Web Services account of the recipient. ' }),
    ]),
    destinationRegion: Type.Intersect([
      RegionSchema,
      Type.Any({ description: ' The Amazon Web Services Region of the recipient. ' }),
    ]),
    comment: Type.Optional(
      Type.Intersect([
        ShareRequestCommentSchema,
        Type.Any({ description: ' An optional comment from the sender about the share request. ' }),
      ]),
    ),
  },
  { ref: 'StartAssessmentFrameworkShareRequest' },
)

export type StartAssessmentFrameworkShareRequest = Static<
  typeof StartAssessmentFrameworkShareRequestSchema
>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: ' The tags that are associated with the resource. ' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAssessmentControlRequestSchema = Type.Object(
  {
    controlStatus: Type.Optional(
      Type.Intersect([
        ControlStatusSchema,
        Type.Any({ description: ' The status of the control. ' }),
      ]),
    ),
    commentBody: Type.Optional(
      Type.Intersect([
        ControlCommentBodySchema,
        Type.Any({ description: ' The comment body text for the control. ' }),
      ]),
    ),
  },
  { ref: 'UpdateAssessmentControlRequest' },
)

export type UpdateAssessmentControlRequest = Static<typeof UpdateAssessmentControlRequestSchema>

export const UpdateAssessmentControlSetStatusRequestSchema = Type.Object(
  {
    status: Type.Intersect([
      ControlSetStatusSchema,
      Type.Any({ description: " The status of the control set that's being updated. " }),
    ]),
    comment: Type.Intersect([
      DelegationCommentSchema,
      Type.Any({ description: " The comment that's related to the status update. " }),
    ]),
  },
  { ref: 'UpdateAssessmentControlSetStatusRequest' },
)

export type UpdateAssessmentControlSetStatusRequest = Static<
  typeof UpdateAssessmentControlSetStatusRequestSchema
>

export const UpdateAssessmentFrameworkControlSetsSchema = Type.Array(
  UpdateAssessmentFrameworkControlSetSchema,
  { ref: 'UpdateAssessmentFrameworkControlSets', minItems: 1 },
)

export type UpdateAssessmentFrameworkControlSets = Static<
  typeof UpdateAssessmentFrameworkControlSetsSchema
>

export const UpdateAssessmentFrameworkRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FrameworkNameSchema,
      Type.Any({ description: ' The name of the framework to be updated. ' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        FrameworkDescriptionSchema,
        Type.Any({ description: ' The description of the updated framework. ' }),
      ]),
    ),
    complianceType: Type.Optional(
      Type.Intersect([
        ComplianceTypeSchema,
        Type.Any({
          description:
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
        }),
      ]),
    ),
    controlSets: Type.Intersect([
      UpdateAssessmentFrameworkControlSetsSchema,
      Type.Any({ description: ' The control sets that are associated with the framework. ' }),
    ]),
  },
  { ref: 'UpdateAssessmentFrameworkRequest' },
)

export type UpdateAssessmentFrameworkRequest = Static<typeof UpdateAssessmentFrameworkRequestSchema>

export const UpdateAssessmentFrameworkShareRequestSchema = Type.Object(
  {
    requestType: Type.Intersect([
      ShareRequestTypeSchema,
      Type.Any({
        description: 'Specifies whether the share request is a sent request or a received request.',
      }),
    ]),
    action: Type.Intersect([
      ShareRequestActionSchema,
      Type.Any({ description: 'Specifies the update action for the share request.' }),
    ]),
  },
  { ref: 'UpdateAssessmentFrameworkShareRequest' },
)

export type UpdateAssessmentFrameworkShareRequest = Static<
  typeof UpdateAssessmentFrameworkShareRequestSchema
>

export const UpdateAssessmentRequestSchema = Type.Object(
  {
    assessmentName: Type.Optional(
      Type.Intersect([
        AssessmentNameSchema,
        Type.Any({ description: ' The name of the assessment to be updated. ' }),
      ]),
    ),
    assessmentDescription: Type.Optional(
      Type.Intersect([
        AssessmentDescriptionSchema,
        Type.Any({ description: ' The description of the assessment. ' }),
      ]),
    ),
    scope: Type.Intersect([
      ScopeSchema,
      Type.Any({ description: ' The scope of the assessment. ' }),
    ]),
    assessmentReportsDestination: Type.Optional(
      Type.Intersect([
        AssessmentReportsDestinationSchema,
        Type.Any({
          description:
            " The assessment report storage destination for the assessment that's being updated. ",
        }),
      ]),
    ),
    roles: Type.Optional(
      Type.Intersect([
        RolesSchema,
        Type.Any({ description: ' The list of roles for the assessment. ' }),
      ]),
    ),
  },
  { ref: 'UpdateAssessmentRequest' },
)

export type UpdateAssessmentRequest = Static<typeof UpdateAssessmentRequestSchema>

export const UpdateAssessmentStatusRequestSchema = Type.Object(
  {
    status: Type.Intersect([
      AssessmentStatusSchema,
      Type.Any({ description: ' The current status of the assessment. ' }),
    ]),
  },
  { ref: 'UpdateAssessmentStatusRequest' },
)

export type UpdateAssessmentStatusRequest = Static<typeof UpdateAssessmentStatusRequestSchema>

export const UpdateControlRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ControlNameSchema,
      Type.Any({ description: ' The name of the updated control. ' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        ControlDescriptionSchema,
        Type.Any({ description: ' The optional description of the control. ' }),
      ]),
    ),
    testingInformation: Type.Optional(
      Type.Intersect([
        TestingInformationSchema,
        Type.Any({
          description: ' The steps that you should follow to determine if the control is met. ',
        }),
      ]),
    ),
    actionPlanTitle: Type.Optional(
      Type.Intersect([
        ActionPlanTitleSchema,
        Type.Any({ description: ' The title of the action plan for remediating the control. ' }),
      ]),
    ),
    actionPlanInstructions: Type.Optional(
      Type.Intersect([
        ActionPlanInstructionsSchema,
        Type.Any({
          description: " The recommended actions to carry out if the control isn't fulfilled. ",
        }),
      ]),
    ),
    controlMappingSources: Type.Intersect([
      ControlMappingSourcesSchema,
      Type.Any({ description: ' The data mapping sources for the control. ' }),
    ]),
  },
  { ref: 'UpdateControlRequest' },
)

export type UpdateControlRequest = Static<typeof UpdateControlRequestSchema>

export const UpdateSettingsRequestSchema = Type.Object(
  {
    snsTopic: Type.Optional(
      Type.Intersect([
        SnsArnSchema,
        Type.Any({
          description:
            ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
        }),
      ]),
    ),
    defaultAssessmentReportsDestination: Type.Optional(
      Type.Intersect([
        AssessmentReportsDestinationSchema,
        Type.Any({ description: ' The default storage destination for assessment reports. ' }),
      ]),
    ),
    defaultProcessOwners: Type.Optional(
      Type.Intersect([
        RolesSchema,
        Type.Any({ description: ' A list of the default audit owners. ' }),
      ]),
    ),
    kmsKey: Type.Optional(
      Type.Intersect([KmsKeySchema, Type.Any({ description: ' The KMS key details. ' })]),
    ),
    evidenceFinderEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
        }),
      ]),
    ),
    deregistrationPolicy: Type.Optional(
      Type.Intersect([
        DeregistrationPolicySchema,
        Type.Any({
          description:
            'The deregistration policy for your Audit Manager data. You can use this attribute to determine how your data is handled when you deregister Audit Manager.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSettingsRequest' },
)

export type UpdateSettingsRequest = Static<typeof UpdateSettingsRequestSchema>

export const ValidateAssessmentReportIntegrityRequestSchema = Type.Object(
  {
    s3RelativePath: Type.Intersect([
      S3UrlSchema,
      Type.Any({
        description:
          ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
      }),
    ]),
  },
  { ref: 'ValidateAssessmentReportIntegrityRequest' },
)

export type ValidateAssessmentReportIntegrityRequest = Static<
  typeof ValidateAssessmentReportIntegrityRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
