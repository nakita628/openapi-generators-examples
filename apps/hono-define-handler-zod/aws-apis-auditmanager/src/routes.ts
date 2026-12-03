import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateAssessmentReportEvidenceFolderResponseSchema = z.object({})

export type AssociateAssessmentReportEvidenceFolderResponse = z.infer<
  typeof AssociateAssessmentReportEvidenceFolderResponseSchema
>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const UUIDSchema = z
  .string()
  .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .length(36)

export type UUID = z.infer<typeof UUIDSchema>

export const EvidenceIdsSchema = z.array(UUIDSchema).min(0).max(50)

export type EvidenceIds = z.infer<typeof EvidenceIdsSchema>

export const ErrorCodeSchema = z
  .string()
  .regex(/[0-9]{3}/)
  .length(3)

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(300)

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const AssessmentReportEvidenceErrorSchema = z
  .object({
    evidenceId: z
      .intersection(UUIDSchema, z.any().meta({ description: ' The identifier for the evidence. ' }))
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: ' The error code that was returned. ' }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: ' The error message that was returned. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An error entity for assessment report evidence errors. This is used to provide more meaningful errors than a simple string message. ',
  })

export type AssessmentReportEvidenceError = z.infer<typeof AssessmentReportEvidenceErrorSchema>

export const AssessmentReportEvidenceErrorsSchema = z.array(AssessmentReportEvidenceErrorSchema)

export type AssessmentReportEvidenceErrors = z.infer<typeof AssessmentReportEvidenceErrorsSchema>

export const BatchAssociateAssessmentReportEvidenceResponseSchema = z.object({
  evidenceIds: z
    .intersection(
      EvidenceIdsSchema,
      z.any().meta({ description: ' The list of evidence identifiers. ' }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      AssessmentReportEvidenceErrorsSchema,
      z
        .any()
        .meta({
          description:
            ' A list of errors that the <code>BatchAssociateAssessmentReportEvidence</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type BatchAssociateAssessmentReportEvidenceResponse = z.infer<
  typeof BatchAssociateAssessmentReportEvidenceResponseSchema
>

export const AssessmentNameSchema = z
  .string()
  .regex(/^[^\\]*$/)
  .min(1)
  .max(300)

export type AssessmentName = z.infer<typeof AssessmentNameSchema>

export const DelegationStatusSchema = z.enum(['IN_PROGRESS', 'UNDER_REVIEW', 'COMPLETE'])

export type DelegationStatus = z.infer<typeof DelegationStatusSchema>

export const IamArnSchema = z
  .string()
  .regex(/^arn:.*:iam:.*/)
  .min(20)
  .max(2048)

export type IamArn = z.infer<typeof IamArnSchema>

export const RoleTypeSchema = z.enum(['PROCESS_OWNER', 'RESOURCE_OWNER'])

export type RoleType = z.infer<typeof RoleTypeSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ControlSetIdSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .min(1)
  .max(300)

export type ControlSetId = z.infer<typeof ControlSetIdSchema>

export const DelegationCommentSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(350)

export type DelegationComment = z.infer<typeof DelegationCommentSchema>

export const CreatedBySchema = z
  .string()
  .regex(/^[a-zA-Z0-9\s-_()\[\]]+$/)
  .min(1)
  .max(100)

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const DelegationSchema = z
  .object({
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the delegation. ' }),
      )
      .exactOptional(),
    assessmentName: z
      .intersection(
        AssessmentNameSchema,
        z
          .any()
          .meta({
            description: " The name of the assessment that's associated with the delegation. ",
          }),
      )
      .exactOptional(),
    assessmentId: z
      .intersection(
        UUIDSchema,
        z
          .any()
          .meta({
            description:
              " The identifier for the assessment that's associated with the delegation. ",
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DelegationStatusSchema,
        z.any().meta({ description: ' The status of the delegation. ' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        IamArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the IAM role. ' }),
      )
      .exactOptional(),
    roleType: z
      .intersection(
        RoleTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' Specifies when the delegation was created. ' }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' Specifies when the delegation was last updated. ' }),
      )
      .exactOptional(),
    controlSetId: z
      .intersection(
        ControlSetIdSchema,
        z
          .any()
          .meta({
            description:
              " The identifier for the control set that's associated with the delegation. ",
          }),
      )
      .exactOptional(),
    comment: z
      .intersection(
        DelegationCommentSchema,
        z.any().meta({ description: " The comment that's related to the delegation. " }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        CreatedBySchema,
        z.any().meta({ description: ' The user or role that created the delegation. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The assignment of a control set to a delegate for review. ' })

export type Delegation = z.infer<typeof DelegationSchema>

export const DelegationsSchema = z.array(DelegationSchema)

export type Delegations = z.infer<typeof DelegationsSchema>

export const CreateDelegationRequestSchema = z
  .object({
    comment: z
      .intersection(
        DelegationCommentSchema,
        z.any().meta({ description: " A comment that's related to the delegation request. " }),
      )
      .exactOptional(),
    controlSetId: z
      .intersection(
        ControlSetIdSchema,
        z.any().meta({ description: ' The unique identifier for the control set. ' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        IamArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the IAM role. ' }),
      )
      .exactOptional(),
    roleType: z
      .intersection(
        RoleTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " A collection of attributes that's used to create a delegation for an assessment in Audit Manager. ",
  })

export type CreateDelegationRequest = z.infer<typeof CreateDelegationRequestSchema>

export const BatchCreateDelegationByAssessmentErrorSchema = z
  .object({
    createDelegationRequest: z
      .intersection(
        CreateDelegationRequestSchema,
        z
          .any()
          .meta({ description: ' The API request to batch create delegations in Audit Manager. ' }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The error code that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              ' The error message that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An error entity for the <code>BatchCreateDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
  })

export type BatchCreateDelegationByAssessmentError = z.infer<
  typeof BatchCreateDelegationByAssessmentErrorSchema
>

export const BatchCreateDelegationByAssessmentErrorsSchema = z.array(
  BatchCreateDelegationByAssessmentErrorSchema,
)

export type BatchCreateDelegationByAssessmentErrors = z.infer<
  typeof BatchCreateDelegationByAssessmentErrorsSchema
>

export const BatchCreateDelegationByAssessmentResponseSchema = z.object({
  delegations: z
    .intersection(
      DelegationsSchema,
      z.any().meta({ description: ' The delegations that are associated with the assessment. ' }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      BatchCreateDelegationByAssessmentErrorsSchema,
      z
        .any()
        .meta({
          description:
            ' A list of errors that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type BatchCreateDelegationByAssessmentResponse = z.infer<
  typeof BatchCreateDelegationByAssessmentResponseSchema
>

export const BatchDeleteDelegationByAssessmentErrorSchema = z
  .object({
    delegationId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The identifier for the delegation. ' }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The error code that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              ' The error message that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An error entity for the <code>BatchDeleteDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
  })

export type BatchDeleteDelegationByAssessmentError = z.infer<
  typeof BatchDeleteDelegationByAssessmentErrorSchema
>

export const BatchDeleteDelegationByAssessmentErrorsSchema = z.array(
  BatchDeleteDelegationByAssessmentErrorSchema,
)

export type BatchDeleteDelegationByAssessmentErrors = z.infer<
  typeof BatchDeleteDelegationByAssessmentErrorsSchema
>

export const BatchDeleteDelegationByAssessmentResponseSchema = z.object({
  errors: z
    .intersection(
      BatchDeleteDelegationByAssessmentErrorsSchema,
      z
        .any()
        .meta({
          description:
            ' A list of errors that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type BatchDeleteDelegationByAssessmentResponse = z.infer<
  typeof BatchDeleteDelegationByAssessmentResponseSchema
>

export const BatchDisassociateAssessmentReportEvidenceResponseSchema = z.object({
  evidenceIds: z
    .intersection(
      EvidenceIdsSchema,
      z.any().meta({ description: ' The identifier for the evidence. ' }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      AssessmentReportEvidenceErrorsSchema,
      z
        .any()
        .meta({
          description:
            ' A list of errors that the <code>BatchDisassociateAssessmentReportEvidence</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type BatchDisassociateAssessmentReportEvidenceResponse = z.infer<
  typeof BatchDisassociateAssessmentReportEvidenceResponseSchema
>

export const S3UrlSchema = z
  .string()
  .regex(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/)
  .min(1)
  .max(1024)

export type S3Url = z.infer<typeof S3UrlSchema>

export const ManualEvidenceSchema = z
  .object({
    s3ResourcePath: z
      .intersection(
        S3UrlSchema,
        z
          .any()
          .meta({ description: ' The Amazon S3 URL that points to a manual evidence object. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: " Evidence that's uploaded to Audit Manager manually. " })

export type ManualEvidence = z.infer<typeof ManualEvidenceSchema>

export const BatchImportEvidenceToAssessmentControlErrorSchema = z
  .object({
    manualEvidence: z
      .intersection(
        ManualEvidenceSchema,
        z
          .any()
          .meta({
            description:
              " Manual evidence that can't be collected automatically by Audit Manager. ",
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The error code that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              ' The error message that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An error entity for the <code>BatchImportEvidenceToAssessmentControl</code> API. This is used to provide more meaningful errors than a simple string message. ',
  })

export type BatchImportEvidenceToAssessmentControlError = z.infer<
  typeof BatchImportEvidenceToAssessmentControlErrorSchema
>

export const BatchImportEvidenceToAssessmentControlErrorsSchema = z.array(
  BatchImportEvidenceToAssessmentControlErrorSchema,
)

export type BatchImportEvidenceToAssessmentControlErrors = z.infer<
  typeof BatchImportEvidenceToAssessmentControlErrorsSchema
>

export const BatchImportEvidenceToAssessmentControlResponseSchema = z.object({
  errors: z
    .intersection(
      BatchImportEvidenceToAssessmentControlErrorsSchema,
      z
        .any()
        .meta({
          description:
            ' A list of errors that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type BatchImportEvidenceToAssessmentControlResponse = z.infer<
  typeof BatchImportEvidenceToAssessmentControlResponseSchema
>

export const AuditManagerArnSchema = z
  .string()
  .regex(/^arn:.*:auditmanager:.*/)
  .min(20)
  .max(2048)

export type AuditManagerArn = z.infer<typeof AuditManagerArnSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^[0-9]{12}$/)
  .length(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const EmailAddressSchema = z
  .string()
  .regex(/^.*@.*$/)
  .min(1)
  .max(320)

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const AccountNameSchema = z
  .string()
  .regex(/^[\u0020-\u007E]+$/)
  .min(1)
  .max(50)

export type AccountName = z.infer<typeof AccountNameSchema>

export const AWSAccountSchema = z
  .object({
    id: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: ' The identifier for the Amazon Web Services account. ' }),
      )
      .exactOptional(),
    emailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              " The email address that's associated with the Amazon Web Services account. ",
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        AccountNameSchema,
        z.any().meta({ description: ' The name of the Amazon Web Services account. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The wrapper of Amazon Web Services account details, such as account ID or email address. ',
  })

export type AWSAccount = z.infer<typeof AWSAccountSchema>

export const AssessmentDescriptionSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(1000)

export type AssessmentDescription = z.infer<typeof AssessmentDescriptionSchema>

export const ComplianceTypeSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(100)

export type ComplianceType = z.infer<typeof ComplianceTypeSchema>

export const AssessmentStatusSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type AssessmentStatus = z.infer<typeof AssessmentStatusSchema>

export const AssessmentReportDestinationTypeSchema = z.literal('S3')

export type AssessmentReportDestinationType = z.infer<typeof AssessmentReportDestinationTypeSchema>

export const AssessmentReportsDestinationSchema = z
  .object({
    destinationType: z
      .intersection(
        AssessmentReportDestinationTypeSchema,
        z.any().meta({ description: ' The destination type, such as Amazon S3. ' }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        S3UrlSchema,
        z.any().meta({ description: ' The destination of the assessment report. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The location where Audit Manager saves assessment reports for the given assessment. ',
  })

export type AssessmentReportsDestination = z.infer<typeof AssessmentReportsDestinationSchema>

export const AWSAccountsSchema = z.array(AWSAccountSchema)

export type AWSAccounts = z.infer<typeof AWSAccountsSchema>

export const AWSServiceNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-\s().]+$/)
  .min(1)
  .max(40)

export type AWSServiceName = z.infer<typeof AWSServiceNameSchema>

export const AWSServiceSchema = z
  .object({
    serviceName: z
      .intersection(
        AWSServiceNameSchema,
        z.any().meta({ description: ' The name of the Amazon Web Service. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> An Amazon Web Service such as Amazon S3 or CloudTrail. </p> <p>For an example of how to find an Amazon Web Service name and how to define it in your assessment scope, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_2">Finding an Amazon Web Service name to use in your assessment scope</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_3">Defining an Amazon Web Service name in your assessment scope</a> </p> </li> </ul>',
  })

export type AWSService = z.infer<typeof AWSServiceSchema>

export const AWSServicesSchema = z.array(AWSServiceSchema)

export type AWSServices = z.infer<typeof AWSServicesSchema>

export const ScopeSchema = z
  .object({
    awsAccounts: z
      .intersection(
        AWSAccountsSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
          }),
      )
      .exactOptional(),
    awsServices: z
      .intersection(
        AWSServicesSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Web Services services that are included in the scope of the assessment. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
  })

export type Scope = z.infer<typeof ScopeSchema>

export const RoleSchema = z
  .object({
    roleType: z.intersection(
      RoleTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
        }),
    ),
    roleArn: z.intersection(
      IamArnSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) of the IAM role. ' }),
    ),
  })
  .meta({
    description:
      ' The wrapper that contains the Audit Manager role information of the current user. This includes the role type and IAM Amazon Resource Name (ARN). ',
  })

export type Role = z.infer<typeof RoleSchema>

export const RolesSchema = z.array(RoleSchema)

export type Roles = z.infer<typeof RolesSchema>

export const AssessmentMetadataSchema = z
  .object({
    name: z
      .intersection(
        AssessmentNameSchema,
        z.any().meta({ description: ' The name of the assessment. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the assessment. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        AssessmentDescriptionSchema,
        z.any().meta({ description: ' The description of the assessment. ' }),
      )
      .exactOptional(),
    complianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              " The name of the compliance standard that's related to the assessment, such as PCI-DSS. ",
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AssessmentStatusSchema,
        z.any().meta({ description: ' The overall status of the assessment. ' }),
      )
      .exactOptional(),
    assessmentReportsDestination: z
      .intersection(
        AssessmentReportsDestinationSchema,
        z
          .any()
          .meta({
            description:
              ' The destination that evidence reports are stored in for the assessment. ',
          }),
      )
      .exactOptional(),
    scope: z
      .intersection(
        ScopeSchema,
        z
          .any()
          .meta({
            description:
              ' The wrapper of Amazon Web Services accounts and services that are in scope for the assessment. ',
          }),
      )
      .exactOptional(),
    roles: z
      .intersection(
        RolesSchema,
        z.any().meta({ description: ' The roles that are associated with the assessment. ' }),
      )
      .exactOptional(),
    delegations: z
      .intersection(
        DelegationsSchema,
        z.any().meta({ description: ' The delegations that are associated with the assessment. ' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' Specifies when the assessment was created. ' }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time of the most recent update. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: " The metadata that's associated with the specified assessment. " })

export type AssessmentMetadata = z.infer<typeof AssessmentMetadataSchema>

export const AssessmentFrameworkDescriptionSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .min(1)
  .max(200)

export type AssessmentFrameworkDescription = z.infer<typeof AssessmentFrameworkDescriptionSchema>

export const FilenameSchema = z
  .string()
  .regex(/^[\w,\s-]+\.[A-Za-z]+$/)
  .min(1)
  .max(255)

export type Filename = z.infer<typeof FilenameSchema>

export const FrameworkMetadataSchema = z
  .object({
    name: z
      .intersection(
        AssessmentNameSchema,
        z.any().meta({ description: ' The name of the framework. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        AssessmentFrameworkDescriptionSchema,
        z.any().meta({ description: ' The description of the framework. ' }),
      )
      .exactOptional(),
    logo: z
      .intersection(
        FilenameSchema,
        z.any().meta({ description: " The logo that's associated with the framework. " }),
      )
      .exactOptional(),
    complianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              " The compliance standard that's associated with the framework. For example, this could be PCI DSS or HIPAA. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The metadata of a framework, such as the name, ID, or description. ' })

export type FrameworkMetadata = z.infer<typeof FrameworkMetadataSchema>

export const NonEmptyStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(2048)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const ControlSetStatusSchema = z.enum(['ACTIVE', 'UNDER_REVIEW', 'REVIEWED'])

export type ControlSetStatus = z.infer<typeof ControlSetStatusSchema>

export const ControlNameSchema = z
  .string()
  .regex(/^[^\\]*$/)
  .min(1)
  .max(300)

export type ControlName = z.infer<typeof ControlNameSchema>

export const ControlDescriptionSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(1000)

export type ControlDescription = z.infer<typeof ControlDescriptionSchema>

export const ControlStatusSchema = z.enum(['UNDER_REVIEW', 'REVIEWED', 'INACTIVE'])

export type ControlStatus = z.infer<typeof ControlStatusSchema>

export const ControlResponseSchema = z.enum(['MANUAL', 'AUTOMATE', 'DEFER', 'IGNORE'])

export type ControlResponse = z.infer<typeof ControlResponseSchema>

export const UsernameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_()\s\+=,.@]+$/)
  .min(1)
  .max(128)

export type Username = z.infer<typeof UsernameSchema>

export const ControlCommentBodySchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(500)

export type ControlCommentBody = z.infer<typeof ControlCommentBodySchema>

export const ControlCommentSchema = z
  .object({
    authorName: z
      .intersection(
        UsernameSchema,
        z.any().meta({ description: ' The name of the user who authored the comment. ' }),
      )
      .exactOptional(),
    commentBody: z
      .intersection(
        ControlCommentBodySchema,
        z.any().meta({ description: ' The body text of a control comment. ' }),
      )
      .exactOptional(),
    postedDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the comment was posted. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " A comment that's posted by a user on a control. This includes the author's name, the comment text, and a timestamp. ",
  })

export type ControlComment = z.infer<typeof ControlCommentSchema>

export const ControlCommentsSchema = z.array(ControlCommentSchema)

export type ControlComments = z.infer<typeof ControlCommentsSchema>

export const EvidenceSourcesSchema = z.array(NonEmptyStringSchema)

export type EvidenceSources = z.infer<typeof EvidenceSourcesSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const AssessmentControlSchema = z
  .object({
    id: z
      .intersection(UUIDSchema, z.any().meta({ description: ' The identifier for the control. ' }))
      .exactOptional(),
    name: z
      .intersection(ControlNameSchema, z.any().meta({ description: ' The name of the control. ' }))
      .exactOptional(),
    description: z
      .intersection(
        ControlDescriptionSchema,
        z.any().meta({ description: ' The description of the control. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ControlStatusSchema,
        z.any().meta({ description: ' The status of the control. ' }),
      )
      .exactOptional(),
    response: z
      .intersection(
        ControlResponseSchema,
        z.any().meta({ description: ' The response of the control. ' }),
      )
      .exactOptional(),
    comments: z
      .intersection(
        ControlCommentsSchema,
        z.any().meta({ description: " The list of comments that's attached to the control. " }),
      )
      .exactOptional(),
    evidenceSources: z
      .intersection(
        EvidenceSourcesSchema,
        z.any().meta({ description: ' The list of data sources for the evidence. ' }),
      )
      .exactOptional(),
    evidenceCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: " The amount of evidence that's collected for the control. " }),
      )
      .exactOptional(),
    assessmentReportEvidenceCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: ' The amount of evidence in the assessment report. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The control entity that represents a standard control or a custom control in an Audit Manager assessment. ',
  })

export type AssessmentControl = z.infer<typeof AssessmentControlSchema>

export const AssessmentControlsSchema = z.array(AssessmentControlSchema)

export type AssessmentControls = z.infer<typeof AssessmentControlsSchema>

export const AssessmentControlSetSchema = z
  .object({
    id: z
      .intersection(
        ControlSetIdSchema,
        z
          .any()
          .meta({
            description:
              ' The identifier of the control set in the assessment. This is the control set name in a plain string format. ',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The description for the control set. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ControlSetStatusSchema,
        z.any().meta({ description: ' The current status of the control set. ' }),
      )
      .exactOptional(),
    roles: z
      .intersection(
        RolesSchema,
        z.any().meta({ description: ' The roles that are associated with the control set. ' }),
      )
      .exactOptional(),
    controls: z
      .intersection(
        AssessmentControlsSchema,
        z
          .any()
          .meta({ description: " The list of controls that's contained with the control set. " }),
      )
      .exactOptional(),
    delegations: z
      .intersection(
        DelegationsSchema,
        z
          .any()
          .meta({ description: ' The delegations that are associated with the control set. ' }),
      )
      .exactOptional(),
    systemEvidenceCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The total number of evidence objects that are retrieved automatically for the control set. ',
          }),
      )
      .exactOptional(),
    manualEvidenceCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The total number of evidence objects that are uploaded manually to the control set. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Represents a set of controls in an Audit Manager assessment. ' })

export type AssessmentControlSet = z.infer<typeof AssessmentControlSetSchema>

export const AssessmentControlSetsSchema = z.array(AssessmentControlSetSchema)

export type AssessmentControlSets = z.infer<typeof AssessmentControlSetsSchema>

export const AssessmentFrameworkSchema = z
  .object({
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the framework. ' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        AuditManagerArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the framework. ' }),
      )
      .exactOptional(),
    metadata: FrameworkMetadataSchema.exactOptional(),
    controlSets: z
      .intersection(
        AssessmentControlSetsSchema,
        z.any().meta({ description: ' The control sets that are associated with the framework. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The file used to structure and automate Audit Manager assessments for a given compliance standard. ',
  })

export type AssessmentFramework = z.infer<typeof AssessmentFrameworkSchema>

export const TagValueSchema = z
  .string()
  .regex(/.{0,255}/)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const AssessmentSchema = z
  .object({
    arn: z
      .intersection(
        AuditManagerArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the assessment. ' }),
      )
      .exactOptional(),
    awsAccount: z
      .intersection(
        AWSAccountSchema,
        z
          .any()
          .meta({
            description: " The Amazon Web Services account that's associated with the assessment. ",
          }),
      )
      .exactOptional(),
    metadata: z
      .intersection(
        AssessmentMetadataSchema,
        z.any().meta({ description: ' The metadata for the assessment. ' }),
      )
      .exactOptional(),
    framework: z
      .intersection(
        AssessmentFrameworkSchema,
        z.any().meta({ description: ' The framework that the assessment was created from. ' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: ' The tags that are associated with the assessment. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An entity that defines the scope of audit evidence collected by Audit Manager. An Audit Manager assessment is an implementation of an Audit Manager framework. ',
  })

export type Assessment = z.infer<typeof AssessmentSchema>

export const CreateAssessmentResponseSchema = z.object({
  assessment: AssessmentSchema.exactOptional(),
})

export type CreateAssessmentResponse = z.infer<typeof CreateAssessmentResponseSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const FrameworkNameSchema = z
  .string()
  .regex(/^[^\\]*$/)
  .min(1)
  .max(300)

export type FrameworkName = z.infer<typeof FrameworkNameSchema>

export const FrameworkTypeSchema = z.enum(['Standard', 'Custom'])

export type FrameworkType = z.infer<typeof FrameworkTypeSchema>

export const FrameworkDescriptionSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .min(1)
  .max(1000)

export type FrameworkDescription = z.infer<typeof FrameworkDescriptionSchema>

export const ControlSourcesSchema = z
  .string()
  .regex(/^[a-zA-Z_0-9-\s.,]+$/)
  .min(1)
  .max(100)

export type ControlSources = z.infer<typeof ControlSourcesSchema>

export const ControlSetNameSchema = z
  .string()
  .regex(/^[^\\\_]*$/)
  .min(1)
  .max(300)

export type ControlSetName = z.infer<typeof ControlSetNameSchema>

export const ControlTypeSchema = z.enum(['Standard', 'Custom'])

export type ControlType = z.infer<typeof ControlTypeSchema>

export const TestingInformationSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(1000)

export type TestingInformation = z.infer<typeof TestingInformationSchema>

export const ActionPlanTitleSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(300)

export type ActionPlanTitle = z.infer<typeof ActionPlanTitleSchema>

export const ActionPlanInstructionsSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(1000)

export type ActionPlanInstructions = z.infer<typeof ActionPlanInstructionsSchema>

export const SourceNameSchema = z.string().min(1).max(100)

export type SourceName = z.infer<typeof SourceNameSchema>

export const SourceDescriptionSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(1000)

export type SourceDescription = z.infer<typeof SourceDescriptionSchema>

export const SourceSetUpOptionSchema = z.enum([
  'System_Controls_Mapping',
  'Procedural_Controls_Mapping',
])

export type SourceSetUpOption = z.infer<typeof SourceSetUpOptionSchema>

export const SourceTypeSchema = z.enum([
  'AWS_Cloudtrail',
  'AWS_Config',
  'AWS_Security_Hub',
  'AWS_API_Call',
  'MANUAL',
])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const KeywordInputTypeSchema = z.literal('SELECT_FROM_LIST')

export type KeywordInputType = z.infer<typeof KeywordInputTypeSchema>

export const KeywordValueSchema = z
  .string()
  .regex(/^[a-zA-Z_0-9-\s().]+$/)
  .min(1)
  .max(100)

export type KeywordValue = z.infer<typeof KeywordValueSchema>

export const SourceKeywordSchema = z
  .object({
    keywordInputType: z
      .intersection(
        KeywordInputTypeSchema,
        z.any().meta({ description: ' The input method for the keyword. ' }),
      )
      .exactOptional(),
    keywordValue: z
      .intersection(
        KeywordValueSchema,
        z
          .any()
          .meta({
            description:
              '<p> The value of the keyword that\'s used when mapping a control data source. For example, this can be a CloudTrail event name, a rule name for Config, a Security Hub control, or the name of an Amazon Web Services API call. </p> <p>If you’re mapping a data source to a rule in Config, the <code>keywordValue</code> that you specify depends on the type of rule:</p> <ul> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">managed rules</a>, you can use the rule identifier as the <code>keywordValue</code>. You can find the rule identifier from the <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">list of Config managed rules</a>.</p> <ul> <li> <p>Managed rule name: <a href="https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-acl-prohibited.html">s3-bucket-acl-prohibited</a> </p> <p> <code>keywordValue</code>: <code>S3_BUCKET_ACL_PROHIBITED</code> </p> </li> </ul> </li> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html">custom rules</a>, you form the <code>keywordValue</code> by adding the <code>Custom_</code> prefix to the rule name. This prefix distinguishes the rule from a managed rule.</p> <ul> <li> <p>Custom rule name: my-custom-config-rule</p> <p> <code>keywordValue</code>: <code>Custom_my-custom-config-rule</code> </p> </li> </ul> </li> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/service-linked-awsconfig-rules.html">service-linked rules</a>, you form the <code>keywordValue</code> by adding the <code>Custom_</code> prefix to the rule name. In addition, you remove the suffix ID that appears at the end of the rule name.</p> <ul> <li> <p>Service-linked rule name: CustomRuleForAccount-conformance-pack-szsm1uv0w</p> <p> <code>keywordValue</code>: <code>Custom_CustomRuleForAccount-conformance-pack</code> </p> </li> <li> <p>Service-linked rule name: OrgConfigRule-s3-bucket-versioning-enabled-dbgzf8ba</p> <p> <code>keywordValue</code>: <code>Custom_OrgConfigRule-s3-bucket-versioning-enabled</code> </p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> The keyword to search for in CloudTrail logs, Config rules, Security Hub checks, and Amazon Web Services API names. </p> <p> To learn more about the supported keywords that you can use when mapping a control data source, see the following pages in the <i>Audit Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-ash.html">Config rules supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-config.html">Security Hub controls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-api.html">API calls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-cloudtrail.html">CloudTrail event names supported by Audit Manager</a> </p> </li> </ul>',
  })

export type SourceKeyword = z.infer<typeof SourceKeywordSchema>

export const SourceFrequencySchema = z.enum(['DAILY', 'WEEKLY', 'MONTHLY'])

export type SourceFrequency = z.infer<typeof SourceFrequencySchema>

export const TroubleshootingTextSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(1000)

export type TroubleshootingText = z.infer<typeof TroubleshootingTextSchema>

export const ControlMappingSourceSchema = z
  .object({
    sourceId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the source. ' }),
      )
      .exactOptional(),
    sourceName: z
      .intersection(SourceNameSchema, z.any().meta({ description: ' The name of the source. ' }))
      .exactOptional(),
    sourceDescription: z
      .intersection(
        SourceDescriptionSchema,
        z.any().meta({ description: ' The description of the source. ' }),
      )
      .exactOptional(),
    sourceSetUpOption: z
      .intersection(
        SourceSetUpOptionSchema,
        z
          .any()
          .meta({
            description:
              ' The setup option for the data source. This option reflects if the evidence collection is automated or manual. ',
          }),
      )
      .exactOptional(),
    sourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description: ' Specifies one of the five data source types for evidence collection. ',
          }),
      )
      .exactOptional(),
    sourceKeyword: SourceKeywordSchema.exactOptional(),
    sourceFrequency: z
      .intersection(
        SourceFrequencySchema,
        z
          .any()
          .meta({
            description: ' The frequency of evidence collection for the control mapping source. ',
          }),
      )
      .exactOptional(),
    troubleshootingText: z
      .intersection(
        TroubleshootingTextSchema,
        z.any().meta({ description: ' The instructions for troubleshooting the control. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The data source that determines where Audit Manager collects evidence from for the control. ',
  })

export type ControlMappingSource = z.infer<typeof ControlMappingSourceSchema>

export const ControlMappingSourcesSchema = z.array(ControlMappingSourceSchema).min(1)

export type ControlMappingSources = z.infer<typeof ControlMappingSourcesSchema>

export const LastUpdatedBySchema = z
  .string()
  .regex(/^[a-zA-Z0-9\s-_()\[\]]+$/)
  .min(1)
  .max(100)

export type LastUpdatedBy = z.infer<typeof LastUpdatedBySchema>

export const ControlSchema = z
  .object({
    arn: z
      .intersection(
        AuditManagerArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the control. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the control. ' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ControlTypeSchema,
        z
          .any()
          .meta({
            description: ' The type of control, such as a custom control or a standard control. ',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(ControlNameSchema, z.any().meta({ description: ' The name of the control. ' }))
      .exactOptional(),
    description: z
      .intersection(
        ControlDescriptionSchema,
        z.any().meta({ description: ' The description of the control. ' }),
      )
      .exactOptional(),
    testingInformation: z
      .intersection(
        TestingInformationSchema,
        z
          .any()
          .meta({
            description:
              ' The steps that you should follow to determine if the control has been satisfied. ',
          }),
      )
      .exactOptional(),
    actionPlanTitle: z
      .intersection(
        ActionPlanTitleSchema,
        z
          .any()
          .meta({ description: ' The title of the action plan for remediating the control. ' }),
      )
      .exactOptional(),
    actionPlanInstructions: z
      .intersection(
        ActionPlanInstructionsSchema,
        z
          .any()
          .meta({
            description: " The recommended actions to carry out if the control isn't fulfilled. ",
          }),
      )
      .exactOptional(),
    controlSources: z
      .intersection(
        ControlSourcesSchema,
        z
          .any()
          .meta({
            description:
              ' The data source types that determine where Audit Manager collects evidence from for the control. ',
          }),
      )
      .exactOptional(),
    controlMappingSources: z
      .intersection(
        ControlMappingSourcesSchema,
        z.any().meta({ description: ' The data mapping sources for the control. ' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the control was created. ' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the control was most recently updated. ' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        CreatedBySchema,
        z.any().meta({ description: ' The user or role that created the control. ' }),
      )
      .exactOptional(),
    lastUpdatedBy: z
      .intersection(
        LastUpdatedBySchema,
        z.any().meta({ description: ' The user or role that most recently updated the control. ' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: ' The tags associated with the control. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A control in Audit Manager. ' })

export type Control = z.infer<typeof ControlSchema>

export const ControlsSchema = z.array(ControlSchema).min(1)

export type Controls = z.infer<typeof ControlsSchema>

export const ControlSetSchema = z
  .object({
    id: z
      .intersection(
        UUIDSchema,
        z
          .any()
          .meta({
            description:
              ' The identifier of the control set in the assessment. This is the control set name in a plain string format. ',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ControlSetNameSchema,
        z.any().meta({ description: ' The name of the control set. ' }),
      )
      .exactOptional(),
    controls: z
      .intersection(
        ControlsSchema,
        z.any().meta({ description: ' The list of controls within the control set. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A set of controls in Audit Manager. ' })

export type ControlSet = z.infer<typeof ControlSetSchema>

export const ControlSetsSchema = z.array(ControlSetSchema).min(1)

export type ControlSets = z.infer<typeof ControlSetsSchema>

export const FrameworkSchema = z
  .object({
    arn: z
      .intersection(
        AuditManagerArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the framework. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the framework. ' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        FrameworkNameSchema,
        z.any().meta({ description: ' The name of the framework. ' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        FrameworkTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The framework type, such as a custom framework or a standard framework. ',
          }),
      )
      .exactOptional(),
    complianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        FrameworkDescriptionSchema,
        z.any().meta({ description: ' The description of the framework. ' }),
      )
      .exactOptional(),
    logo: z
      .intersection(
        FilenameSchema,
        z.any().meta({ description: " The logo that's associated with the framework. " }),
      )
      .exactOptional(),
    controlSources: z
      .intersection(
        ControlSourcesSchema,
        z
          .any()
          .meta({
            description: ' The sources that Audit Manager collects evidence from for the control. ',
          }),
      )
      .exactOptional(),
    controlSets: z
      .intersection(
        ControlSetsSchema,
        z.any().meta({ description: ' The control sets that are associated with the framework. ' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the framework was created. ' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the framework was most recently updated. ' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        CreatedBySchema,
        z.any().meta({ description: ' The user or role that created the framework. ' }),
      )
      .exactOptional(),
    lastUpdatedBy: z
      .intersection(
        LastUpdatedBySchema,
        z
          .any()
          .meta({ description: ' The user or role that most recently updated the framework. ' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: ' The tags that are associated with the framework. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " The file that's used to structure and automate Audit Manager assessments for a given compliance standard. ",
  })

export type Framework = z.infer<typeof FrameworkSchema>

export const CreateAssessmentFrameworkResponseSchema = z.object({
  framework: z
    .intersection(
      FrameworkSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the new framework that the <code>CreateAssessmentFramework</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type CreateAssessmentFrameworkResponse = z.infer<
  typeof CreateAssessmentFrameworkResponseSchema
>

export const CreateAssessmentFrameworkControlSchema = z
  .object({
    id: z.intersection(
      UUIDSchema,
      z.any().meta({ description: ' The unique identifier of the control. ' }),
    ),
  })
  .meta({
    description:
      ' The control entity attributes that uniquely identify an existing control to be added to a framework in Audit Manager. ',
  })

export type CreateAssessmentFrameworkControl = z.infer<
  typeof CreateAssessmentFrameworkControlSchema
>

export const CreateAssessmentFrameworkControlsSchema = z
  .array(CreateAssessmentFrameworkControlSchema)
  .min(1)

export type CreateAssessmentFrameworkControls = z.infer<
  typeof CreateAssessmentFrameworkControlsSchema
>

export const CreateAssessmentFrameworkControlSetSchema = z
  .object({
    name: z.intersection(
      ControlSetNameSchema,
      z.any().meta({ description: ' The name of the control set. ' }),
    ),
    controls: z
      .intersection(
        CreateAssessmentFrameworkControlsSchema,
        z
          .any()
          .meta({
            description:
              " The list of controls within the control set. This doesn't contain the control set ID. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
  })

export type CreateAssessmentFrameworkControlSet = z.infer<
  typeof CreateAssessmentFrameworkControlSetSchema
>

export const AssessmentReportNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_\.]+$/)
  .min(1)
  .max(300)

export type AssessmentReportName = z.infer<typeof AssessmentReportNameSchema>

export const AssessmentReportDescriptionSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(1000)

export type AssessmentReportDescription = z.infer<typeof AssessmentReportDescriptionSchema>

export const AssessmentReportStatusSchema = z.enum(['COMPLETE', 'IN_PROGRESS', 'FAILED'])

export type AssessmentReportStatus = z.infer<typeof AssessmentReportStatusSchema>

export const AssessmentReportSchema = z
  .object({
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the assessment report. ' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        AssessmentReportNameSchema,
        z.any().meta({ description: " The name that's given to the assessment report. " }),
      )
      .exactOptional(),
    description: z
      .intersection(
        AssessmentReportDescriptionSchema,
        z.any().meta({ description: ' The description of the specified assessment report. ' }),
      )
      .exactOptional(),
    awsAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({ description: ' The identifier for the specified Amazon Web Services account. ' }),
      )
      .exactOptional(),
    assessmentId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The identifier for the specified assessment. ' }),
      )
      .exactOptional(),
    assessmentName: z
      .intersection(
        AssessmentNameSchema,
        z.any().meta({ description: ' The name of the associated assessment. ' }),
      )
      .exactOptional(),
    author: z
      .intersection(
        UsernameSchema,
        z.any().meta({ description: ' The name of the user who created the assessment report. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AssessmentReportStatusSchema,
        z.any().meta({ description: ' The current status of the specified assessment report. ' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' Specifies when the assessment report was created. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " A finalized document that's generated from an Audit Manager assessment. These reports summarize the relevant evidence that was collected for your audit, and link to the relevant evidence folders. These evidence folders are named and organized according to the controls that are specified in your assessment. ",
  })

export type AssessmentReport = z.infer<typeof AssessmentReportSchema>

export const CreateAssessmentReportResponseSchema = z.object({
  assessmentReport: z
    .intersection(
      AssessmentReportSchema,
      z
        .any()
        .meta({
          description:
            ' The new assessment report that the <code>CreateAssessmentReport</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type CreateAssessmentReportResponse = z.infer<typeof CreateAssessmentReportResponseSchema>

export const CreateControlResponseSchema = z.object({
  control: z
    .intersection(
      ControlSchema,
      z
        .any()
        .meta({
          description: ' The new control that the <code>CreateControl</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type CreateControlResponse = z.infer<typeof CreateControlResponseSchema>

export const CreateControlMappingSourceSchema = z
  .object({
    sourceName: z
      .intersection(
        SourceNameSchema,
        z.any().meta({ description: ' The name of the control mapping data source. ' }),
      )
      .exactOptional(),
    sourceDescription: z
      .intersection(
        SourceDescriptionSchema,
        z
          .any()
          .meta({
            description:
              ' The description of the data source that determines where Audit Manager collects evidence from for the control. ',
          }),
      )
      .exactOptional(),
    sourceSetUpOption: z
      .intersection(
        SourceSetUpOptionSchema,
        z
          .any()
          .meta({
            description:
              ' The setup option for the data source, which reflects if the evidence collection is automated or manual. ',
          }),
      )
      .exactOptional(),
    sourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies one of the five types of data sources for evidence collection. ',
          }),
      )
      .exactOptional(),
    sourceKeyword: SourceKeywordSchema.exactOptional(),
    sourceFrequency: z
      .intersection(
        SourceFrequencySchema,
        z
          .any()
          .meta({
            description: ' The frequency of evidence collection for the control mapping source. ',
          }),
      )
      .exactOptional(),
    troubleshootingText: z
      .intersection(
        TroubleshootingTextSchema,
        z.any().meta({ description: ' The instructions for troubleshooting the control. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " The control mapping fields that represent the source for evidence collection, along with related parameters and metadata. This doesn't contain <code>mappingID</code>. ",
  })

export type CreateControlMappingSource = z.infer<typeof CreateControlMappingSourceSchema>

export const DeleteAssessmentResponseSchema = z.object({})

export type DeleteAssessmentResponse = z.infer<typeof DeleteAssessmentResponseSchema>

export const DeleteAssessmentFrameworkResponseSchema = z.object({})

export type DeleteAssessmentFrameworkResponse = z.infer<
  typeof DeleteAssessmentFrameworkResponseSchema
>

export const DeleteAssessmentFrameworkShareResponseSchema = z.object({})

export type DeleteAssessmentFrameworkShareResponse = z.infer<
  typeof DeleteAssessmentFrameworkShareResponseSchema
>

export const DeleteAssessmentReportResponseSchema = z.object({})

export type DeleteAssessmentReportResponse = z.infer<typeof DeleteAssessmentReportResponseSchema>

export const DeleteControlResponseSchema = z.object({})

export type DeleteControlResponse = z.infer<typeof DeleteControlResponseSchema>

export const AccountStatusSchema = z.enum(['ACTIVE', 'INACTIVE', 'PENDING_ACTIVATION'])

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const DeregisterAccountResponseSchema = z.object({
  status: z
    .intersection(
      AccountStatusSchema,
      z.any().meta({ description: ' The registration status of the account. ' }),
    )
    .exactOptional(),
})

export type DeregisterAccountResponse = z.infer<typeof DeregisterAccountResponseSchema>

export const DeregisterOrganizationAdminAccountResponseSchema = z.object({})

export type DeregisterOrganizationAdminAccountResponse = z.infer<
  typeof DeregisterOrganizationAdminAccountResponseSchema
>

export const DisassociateAssessmentReportEvidenceFolderResponseSchema = z.object({})

export type DisassociateAssessmentReportEvidenceFolderResponse = z.infer<
  typeof DisassociateAssessmentReportEvidenceFolderResponseSchema
>

export const GetAccountStatusResponseSchema = z.object({
  status: z
    .intersection(
      AccountStatusSchema,
      z.any().meta({ description: ' The status of the Amazon Web Services account. ' }),
    )
    .exactOptional(),
})

export type GetAccountStatusResponse = z.infer<typeof GetAccountStatusResponseSchema>

export const GetAssessmentResponseSchema = z.object({
  assessment: AssessmentSchema.exactOptional(),
  userRole: RoleSchema.exactOptional(),
})

export type GetAssessmentResponse = z.infer<typeof GetAssessmentResponseSchema>

export const GetAssessmentFrameworkResponseSchema = z.object({
  framework: z
    .intersection(
      FrameworkSchema,
      z
        .any()
        .meta({
          description: ' The framework that the <code>GetAssessmentFramework</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type GetAssessmentFrameworkResponse = z.infer<typeof GetAssessmentFrameworkResponseSchema>

export const HyperlinkNameSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .min(1)
  .max(200)

export type HyperlinkName = z.infer<typeof HyperlinkNameSchema>

export const UrlLinkSchema = z
  .string()
  .regex(/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-_]+([\.]+[a-zA-Z]+)+[\/\w]*$/)
  .min(1)
  .max(8192)

export type UrlLink = z.infer<typeof UrlLinkSchema>

export const URLSchema = z
  .object({
    hyperlinkName: z
      .intersection(
        HyperlinkNameSchema,
        z.any().meta({ description: " The name or word that's used as a hyperlink to the URL. " }),
      )
      .exactOptional(),
    link: z
      .intersection(
        UrlLinkSchema,
        z.any().meta({ description: ' The unique identifier for the internet resource. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Short for uniform resource locator. A URL is used as a unique identifier to locate a resource on the internet. ',
  })

export type URL = z.infer<typeof URLSchema>

export const GetAssessmentReportUrlResponseSchema = z.object({
  preSignedUrl: URLSchema.exactOptional(),
})

export type GetAssessmentReportUrlResponse = z.infer<typeof GetAssessmentReportUrlResponseSchema>

export const ObjectTypeEnumSchema = z.enum([
  'ASSESSMENT',
  'CONTROL_SET',
  'CONTROL',
  'DELEGATION',
  'ASSESSMENT_REPORT',
])

export type ObjectTypeEnum = z.infer<typeof ObjectTypeEnumSchema>

export const ActionEnumSchema = z.enum([
  'CREATE',
  'UPDATE_METADATA',
  'ACTIVE',
  'INACTIVE',
  'DELETE',
  'UNDER_REVIEW',
  'REVIEWED',
  'IMPORT_EVIDENCE',
])

export type ActionEnum = z.infer<typeof ActionEnumSchema>

export const ChangeLogSchema = z
  .object({
    objectType: z
      .intersection(
        ObjectTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              ' The object that was changed, such as an assessment, control, or control set. ',
          }),
      )
      .exactOptional(),
    objectName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the object that changed. This could be the name of an assessment, control, or control set.',
          }),
      )
      .exactOptional(),
    action: z
      .intersection(
        ActionEnumSchema,
        z.any().meta({ description: ' The action that was performed. ' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The time when the action was performed and the changelog record was created. ',
          }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        IamArnSchema,
        z.any().meta({ description: ' The user or role that performed the action. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The record of a change within Audit Manager. For example, this could be the status change of an assessment or the delegation of a control set. ',
  })

export type ChangeLog = z.infer<typeof ChangeLogSchema>

export const ChangeLogsSchema = z.array(ChangeLogSchema)

export type ChangeLogs = z.infer<typeof ChangeLogsSchema>

export const TokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9+\/=]*$/)
  .min(1)
  .max(1000)

export type Token = z.infer<typeof TokenSchema>

export const GetChangeLogsResponseSchema = z.object({
  changeLogs: z
    .intersection(
      ChangeLogsSchema,
      z.any().meta({ description: 'The list of user activity for the control. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type GetChangeLogsResponse = z.infer<typeof GetChangeLogsResponseSchema>

export const GetControlResponseSchema = z.object({
  control: z
    .intersection(
      ControlSchema,
      z
        .any()
        .meta({
          description: ' The name of the control that the <code>GetControl</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type GetControlResponse = z.infer<typeof GetControlResponseSchema>

export const DelegationMetadataSchema = z
  .object({
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the delegation. ' }),
      )
      .exactOptional(),
    assessmentName: z
      .intersection(
        AssessmentNameSchema,
        z.any().meta({ description: ' The name of the associated assessment. ' }),
      )
      .exactOptional(),
    assessmentId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the assessment. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DelegationStatusSchema,
        z.any().meta({ description: ' The current status of the delegation. ' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        IamArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the IAM role. ' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' Specifies when the delegation was created. ' }),
      )
      .exactOptional(),
    controlSetName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: ' Specifies the name of the control set that was delegated for review. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: " The metadata that's associated with the delegation. " })

export type DelegationMetadata = z.infer<typeof DelegationMetadataSchema>

export const DelegationMetadataListSchema = z.array(DelegationMetadataSchema)

export type DelegationMetadataList = z.infer<typeof DelegationMetadataListSchema>

export const GetDelegationsResponseSchema = z.object({
  delegations: z
    .intersection(
      DelegationMetadataListSchema,
      z
        .any()
        .meta({
          description:
            ' The list of delegations that the <code>GetDelegations</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type GetDelegationsResponse = z.infer<typeof GetDelegationsResponseSchema>

export const StringSchema = z.string().regex(/.*/).min(0).max(2048)

export type String = z.infer<typeof StringSchema>

export const EventNameSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(100)

export type EventName = z.infer<typeof EventNameSchema>

export const GenericArnSchema = z
  .string()
  .regex(/^arn:.*/)
  .min(20)
  .max(2048)

export type GenericArn = z.infer<typeof GenericArnSchema>

export const ResourceSchema = z
  .object({
    arn: z
      .intersection(
        GenericArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) for the resource. ' }),
      )
      .exactOptional(),
    value: z
      .intersection(StringSchema, z.any().meta({ description: ' The value of the resource. ' }))
      .exactOptional(),
    complianceCheck: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p> The evaluation status for a resource that was assessed when collecting compliance check evidence. </p> <ul> <li> <p>Audit Manager classes the resource as non-compliant if Security Hub reports a <i>Fail</i> result, or if Config reports a <i>Non-compliant</i> result.</p> </li> <li> <p>Audit Manager classes the resource as compliant if Security Hub reports a <i>Pass</i> result, or if Config reports a <i>Compliant</i> result.</p> </li> <li> <p>If a compliance check isn't available or applicable, then no compliance evaluation can be made for that resource. This is the case if a resource assessment uses Config or Security Hub as the underlying data source type, but those services aren't enabled. This is also the case if the resource assessment uses an underlying data source type that doesn't support compliance checks (such as manual evidence, Amazon Web Services API calls, or CloudTrail). </p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: " A system asset that's evaluated in an Audit Manager assessment. " })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourcesSchema = z.array(ResourceSchema)

export type Resources = z.infer<typeof ResourcesSchema>

export const EvidenceAttributeValueSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(200)

export type EvidenceAttributeValue = z.infer<typeof EvidenceAttributeValueSchema>

export const EvidenceAttributesSchema = z.record(z.string(), EvidenceAttributeValueSchema)

export type EvidenceAttributes = z.infer<typeof EvidenceAttributesSchema>

export const EvidenceSchema = z
  .object({
    dataSource: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The data source where the evidence was collected from. ' }),
      )
      .exactOptional(),
    evidenceAwsAccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: ' The identifier for the Amazon Web Services account. ' }),
      )
      .exactOptional(),
    time: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: ' The timestamp that represents when the evidence was collected. ',
          }),
      )
      .exactOptional(),
    eventSource: z
      .intersection(
        AWSServiceNameSchema,
        z
          .any()
          .meta({ description: ' The Amazon Web Service that the evidence is collected from. ' }),
      )
      .exactOptional(),
    eventName: z
      .intersection(
        EventNameSchema,
        z.any().meta({ description: ' The name of the evidence event. ' }),
      )
      .exactOptional(),
    evidenceByType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The type of automated evidence. ' }),
      )
      .exactOptional(),
    resourcesIncluded: z
      .intersection(
        ResourcesSchema,
        z
          .any()
          .meta({
            description: ' The list of resources that are assessed to generate the evidence. ',
          }),
      )
      .exactOptional(),
    attributes: z
      .intersection(
        EvidenceAttributesSchema,
        z
          .any()
          .meta({
            description:
              ' The names and values that are used by the evidence event. This includes an attribute name (such as <code>allowUsersToChangePassword</code>) and value (such as <code>true</code> or <code>false</code>). ',
          }),
      )
      .exactOptional(),
    iamId: z
      .intersection(
        IamArnSchema,
        z
          .any()
          .meta({
            description:
              " The unique identifier for the user or role that's associated with the evidence. ",
          }),
      )
      .exactOptional(),
    complianceCheck: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The evaluation status for automated evidence that falls under the compliance check category.</p> <ul> <li> <p>Audit Manager classes evidence as non-compliant if Security Hub reports a <i>Fail</i> result, or if Config reports a <i>Non-compliant</i> result.</p> </li> <li> <p>Audit Manager classes evidence as compliant if Security Hub reports a <i>Pass</i> result, or if Config reports a <i>Compliant</i> result.</p> </li> <li> <p>If a compliance check isn't available or applicable, then no compliance evaluation can be made for that evidence. This is the case if the evidence uses Config or Security Hub as the underlying data source type, but those services aren't enabled. This is also the case if the evidence uses an underlying data source type that doesn't support compliance checks (such as manual evidence, Amazon Web Services API calls, or CloudTrail). </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    awsOrganization: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Web Services account that the evidence is collected from, and its organization path. ',
          }),
      )
      .exactOptional(),
    awsAccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: ' The identifier for the Amazon Web Services account. ' }),
      )
      .exactOptional(),
    evidenceFolderId: z
      .intersection(
        UUIDSchema,
        z
          .any()
          .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(UUIDSchema, z.any().meta({ description: ' The identifier for the evidence. ' }))
      .exactOptional(),
    assessmentReportSelection: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: ' Specifies whether the evidence is included in the assessment report. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A record that contains the information needed to demonstrate compliance with the requirements specified by a control. Examples of evidence include change activity invoked by a user, or a system configuration snapshot. ',
  })

export type Evidence = z.infer<typeof EvidenceSchema>

export const GetEvidenceResponseSchema = z.object({
  evidence: z
    .intersection(
      EvidenceSchema,
      z
        .any()
        .meta({ description: ' The evidence that the <code>GetEvidence</code> API returned. ' }),
    )
    .exactOptional(),
})

export type GetEvidenceResponse = z.infer<typeof GetEvidenceResponseSchema>

export const EvidenceListSchema = z.array(EvidenceSchema)

export type EvidenceList = z.infer<typeof EvidenceListSchema>

export const GetEvidenceByEvidenceFolderResponseSchema = z.object({
  evidence: z
    .intersection(
      EvidenceListSchema,
      z
        .any()
        .meta({
          description:
            ' The list of evidence that the <code>GetEvidenceByEvidenceFolder</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type GetEvidenceByEvidenceFolderResponse = z.infer<
  typeof GetEvidenceByEvidenceFolderResponseSchema
>

export const AssessmentEvidenceFolderNameSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .min(1)
  .max(300)

export type AssessmentEvidenceFolderName = z.infer<typeof AssessmentEvidenceFolderNameSchema>

export const AssessmentEvidenceFolderSchema = z
  .object({
    name: z
      .intersection(
        AssessmentEvidenceFolderNameSchema,
        z.any().meta({ description: ' The name of the evidence folder. ' }),
      )
      .exactOptional(),
    date: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: ' The date when the first evidence was added to the evidence folder. ',
          }),
      )
      .exactOptional(),
    assessmentId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The identifier for the assessment. ' }),
      )
      .exactOptional(),
    controlSetId: z
      .intersection(
        ControlSetIdSchema,
        z.any().meta({ description: ' The identifier for the control set. ' }),
      )
      .exactOptional(),
    controlId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the control. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z
          .any()
          .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
      )
      .exactOptional(),
    dataSource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: ' The Amazon Web Service that the evidence was collected from. ' }),
      )
      .exactOptional(),
    author: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The name of the user who created the evidence folder. ' }),
      )
      .exactOptional(),
    totalEvidence: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: ' The total amount of evidence in the evidence folder. ' }),
      )
      .exactOptional(),
    assessmentReportSelectionCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: " The total count of evidence that's included in the assessment report. ",
          }),
      )
      .exactOptional(),
    controlName: z
      .intersection(ControlNameSchema, z.any().meta({ description: ' The name of the control. ' }))
      .exactOptional(),
    evidenceResourcesIncludedCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: " The amount of evidence that's included in the evidence folder. ",
          }),
      )
      .exactOptional(),
    evidenceByTypeConfigurationDataCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of evidence that falls under the configuration data category. This evidence is collected from configuration snapshots of other Amazon Web Services such as Amazon EC2, Amazon S3, or IAM. ',
          }),
      )
      .exactOptional(),
    evidenceByTypeManualCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of evidence that falls under the manual category. This evidence is imported manually. ',
          }),
      )
      .exactOptional(),
    evidenceByTypeComplianceCheckCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of evidence that falls under the compliance check category. This evidence is collected from Config or Security Hub. ',
          }),
      )
      .exactOptional(),
    evidenceByTypeComplianceCheckIssuesCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The total number of issues that were reported directly from Security Hub, Config, or both. ',
          }),
      )
      .exactOptional(),
    evidenceByTypeUserActivityCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of evidence that falls under the user activity category. This evidence is collected from CloudTrail logs. ',
          }),
      )
      .exactOptional(),
    evidenceAwsServiceSourceCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The total number of Amazon Web Services resources that were assessed to generate the evidence. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The folder where Audit Manager stores evidence for an assessment. ' })

export type AssessmentEvidenceFolder = z.infer<typeof AssessmentEvidenceFolderSchema>

export const GetEvidenceFolderResponseSchema = z.object({
  evidenceFolder: z
    .intersection(
      AssessmentEvidenceFolderSchema,
      z.any().meta({ description: ' The folder that the evidence is stored in. ' }),
    )
    .exactOptional(),
})

export type GetEvidenceFolderResponse = z.infer<typeof GetEvidenceFolderResponseSchema>

export const AssessmentEvidenceFoldersSchema = z.array(AssessmentEvidenceFolderSchema)

export type AssessmentEvidenceFolders = z.infer<typeof AssessmentEvidenceFoldersSchema>

export const GetEvidenceFoldersByAssessmentResponseSchema = z.object({
  evidenceFolders: z
    .intersection(
      AssessmentEvidenceFoldersSchema,
      z
        .any()
        .meta({
          description:
            ' The list of evidence folders that the <code>GetEvidenceFoldersByAssessment</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type GetEvidenceFoldersByAssessmentResponse = z.infer<
  typeof GetEvidenceFoldersByAssessmentResponseSchema
>

export const GetEvidenceFoldersByAssessmentControlResponseSchema = z.object({
  evidenceFolders: z
    .intersection(
      AssessmentEvidenceFoldersSchema,
      z
        .any()
        .meta({
          description:
            ' The list of evidence folders that the <code>GetEvidenceFoldersByAssessmentControl</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type GetEvidenceFoldersByAssessmentControlResponse = z.infer<
  typeof GetEvidenceFoldersByAssessmentControlResponseSchema
>

export const NullableIntegerSchema = z.int()

export type NullableInteger = z.infer<typeof NullableIntegerSchema>

export const InsightsSchema = z
  .object({
    activeAssessmentsCount: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'The number of active assessments in Audit Manager. ' }),
      )
      .exactOptional(),
    noncompliantEvidenceCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of compliance check evidence that Audit Manager classified as non-compliant on the <code>lastUpdated</code> date. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
          }),
      )
      .exactOptional(),
    compliantEvidenceCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of compliance check evidence that Audit Manager classified as compliant on the <code>lastUpdated</code> date. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
          }),
      )
      .exactOptional(),
    inconclusiveEvidenceCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of evidence without a compliance check ruling. Evidence is inconclusive when the associated control uses Security Hub or Config as a data source but you didn't enable those services. This is also the case when a control uses a data source that doesn’t support compliance checks (for example: manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i>, it's classed as <i>inconclusive</i> in <code>Insights</code> data.</p> </note>",
          }),
      )
      .exactOptional(),
    assessmentControlsCountByNoncompliantEvidence: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of assessment controls that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
          }),
      )
      .exactOptional(),
    totalAssessmentControlsCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({ description: 'The total number of controls across all active assessments. ' }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time when the cross-assessment insights were last updated. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A summary of the latest analytics data for all your active assessments. </p> <p>This summary is a snapshot of the data that your active assessments collected on the <code>lastUpdated</code> date. It’s important to understand that the following totals are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>Insights</code> data is eventually consistent. This means that, when you read data from <code>Insights</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response should return the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
  })

export type Insights = z.infer<typeof InsightsSchema>

export const GetInsightsResponseSchema = z.object({
  insights: z
    .intersection(
      InsightsSchema,
      z
        .any()
        .meta({
          description: 'The analytics data that the <code>GetInsights</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type GetInsightsResponse = z.infer<typeof GetInsightsResponseSchema>

export const InsightsByAssessmentSchema = z
  .object({
    noncompliantEvidenceCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of compliance check evidence that Audit Manager classified as non-compliant. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
          }),
      )
      .exactOptional(),
    compliantEvidenceCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of compliance check evidence that Audit Manager classified as compliant. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
          }),
      )
      .exactOptional(),
    inconclusiveEvidenceCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of evidence without a compliance check ruling. Evidence is inconclusive if the associated control uses Security Hub or Config as a data source and you didn't enable those services. This is also the case if a control uses a data source that doesn’t support compliance checks (for example, manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i>, it's classified as <i>inconclusive</i> in <code>InsightsByAssessment</code> data.</p> </note>",
          }),
      )
      .exactOptional(),
    assessmentControlsCountByNoncompliantEvidence: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of assessment controls that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
          }),
      )
      .exactOptional(),
    totalAssessmentControlsCount: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'The total number of controls in the assessment. ' }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the assessment insights were last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A summary of the latest analytics data for a specific active assessment.</p> <p>This summary is a snapshot of the data that was collected on the <code>lastUpdated</code> date. It’s important to understand that the totals in <code>InsightsByAssessment</code> are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>InsightsByAssessment</code> data is eventually consistent. This means that when you read data from <code>InsightsByAssessment</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response returns the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
  })

export type InsightsByAssessment = z.infer<typeof InsightsByAssessmentSchema>

export const GetInsightsByAssessmentResponseSchema = z.object({
  insights: z
    .intersection(
      InsightsByAssessmentSchema,
      z
        .any()
        .meta({
          description:
            ' The assessment analytics data that the <code>GetInsightsByAssessment</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type GetInsightsByAssessmentResponse = z.infer<typeof GetInsightsByAssessmentResponseSchema>

export const OrganizationIdSchema = z
  .string()
  .regex(/o-[a-z0-9]{10,32}/)
  .min(12)
  .max(34)

export type OrganizationId = z.infer<typeof OrganizationIdSchema>

export const GetOrganizationAdminAccountResponseSchema = z.object({
  adminAccountId: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: ' The identifier for the administrator account. ' }),
    )
    .exactOptional(),
  organizationId: z
    .intersection(
      OrganizationIdSchema,
      z.any().meta({ description: ' The identifier for the organization. ' }),
    )
    .exactOptional(),
})

export type GetOrganizationAdminAccountResponse = z.infer<
  typeof GetOrganizationAdminAccountResponseSchema
>

export const ServiceMetadataSchema = z
  .object({
    name: z
      .intersection(
        AWSServiceNameSchema,
        z.any().meta({ description: ' The name of the Amazon Web Service. ' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The display name of the Amazon Web Service. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The description of the Amazon Web Service. ' }),
      )
      .exactOptional(),
    category: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              ' The category that the Amazon Web Service belongs to, such as compute, storage, or database. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: " The metadata that's associated with the Amazon Web Service. " })

export type ServiceMetadata = z.infer<typeof ServiceMetadataSchema>

export const ServiceMetadataListSchema = z.array(ServiceMetadataSchema)

export type ServiceMetadataList = z.infer<typeof ServiceMetadataListSchema>

export const GetServicesInScopeResponseSchema = z.object({
  serviceMetadata: z
    .intersection(
      ServiceMetadataListSchema,
      z
        .any()
        .meta({ description: " The metadata that's associated with the Amazon Web Service. " }),
    )
    .exactOptional(),
})

export type GetServicesInScopeResponse = z.infer<typeof GetServicesInScopeResponseSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const SNSTopicSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_\(\)\[\]]+$/)
  .min(1)
  .max(255)

export type SNSTopic = z.infer<typeof SNSTopicSchema>

export const KmsKeySchema = z
  .string()
  .regex(/^arn:.*:kms:.*|DEFAULT/)
  .min(7)
  .max(2048)

export type KmsKey = z.infer<typeof KmsKeySchema>

export const CloudTrailArnSchema = z
  .string()
  .regex(/^arn:.*:cloudtrail:.*/)
  .min(20)
  .max(2048)

export type CloudTrailArn = z.infer<typeof CloudTrailArnSchema>

export const EvidenceFinderEnablementStatusSchema = z.enum([
  'ENABLED',
  'DISABLED',
  'ENABLE_IN_PROGRESS',
  'DISABLE_IN_PROGRESS',
])

export type EvidenceFinderEnablementStatus = z.infer<typeof EvidenceFinderEnablementStatusSchema>

export const EvidenceFinderBackfillStatusSchema = z.enum([
  'NOT_STARTED',
  'IN_PROGRESS',
  'COMPLETED',
])

export type EvidenceFinderBackfillStatus = z.infer<typeof EvidenceFinderBackfillStatusSchema>

export const EvidenceFinderEnablementSchema = z
  .object({
    eventDataStoreArn: z
      .intersection(
        CloudTrailArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the CloudTrail Lake event data store that’s used by evidence finder. The event data store is the lake of evidence data that evidence finder runs queries against.',
          }),
      )
      .exactOptional(),
    enablementStatus: z
      .intersection(
        EvidenceFinderEnablementStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current status of the evidence finder feature and the related event data store. </p> <ul> <li> <p> <code>ENABLE_IN_PROGRESS</code> means that you requested to enable evidence finder. An event data store is currently being created to support evidence finder queries.</p> </li> <li> <p> <code>ENABLED</code> means that an event data store was successfully created and evidence finder is enabled. We recommend that you wait 7 days until the event data store is backfilled with your past two years’ worth of evidence data. You can use evidence finder in the meantime, but not all data might be available until the backfill is complete.</p> </li> <li> <p> <code>DISABLE_IN_PROGRESS</code> means that you requested to disable evidence finder, and your request is pending the deletion of the event data store.</p> </li> <li> <p> <code>DISABLED</code> means that you have permanently disabled evidence finder and the event data store has been deleted. You can't re-enable evidence finder after this point.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    backfillStatus: z
      .intersection(
        EvidenceFinderBackfillStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the evidence data backfill process. </p> <p>The backfill starts after you enable evidence finder. During this task, Audit Manager populates an event data store with your past two years’ worth of evidence data so that your evidence can be queried.</p> <ul> <li> <p> <code>NOT_STARTED</code> means that the backfill hasn’t started yet. </p> </li> <li> <p> <code>IN_PROGRESS</code> means that the backfill is in progress. This can take up to 7 days to complete, depending on the amount of evidence data. </p> </li> <li> <p> <code>COMPLETED</code> means that the backfill is complete. All of your past evidence is now queryable. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    error: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'Represents any errors that occurred when enabling or disabling evidence finder. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The settings object that specifies whether evidence finder is enabled. This object also describes the related event data store, and the backfill status for populating the event data store with evidence data.',
  })

export type EvidenceFinderEnablement = z.infer<typeof EvidenceFinderEnablementSchema>

export const DeleteResourcesSchema = z.enum(['ALL', 'DEFAULT'])

export type DeleteResources = z.infer<typeof DeleteResourcesSchema>

export const DeregistrationPolicySchema = z
  .object({
    deleteResources: z
      .intersection(
        DeleteResourcesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
  })

export type DeregistrationPolicy = z.infer<typeof DeregistrationPolicySchema>

export const SettingsSchema = z
  .object({
    isAwsOrgEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' Specifies whether Organizations is enabled. ' }),
      )
      .exactOptional(),
    snsTopic: z
      .intersection(
        SNSTopicSchema,
        z
          .any()
          .meta({
            description: ' The designated Amazon Simple Notification Service (Amazon SNS) topic. ',
          }),
      )
      .exactOptional(),
    defaultAssessmentReportsDestination: z
      .intersection(
        AssessmentReportsDestinationSchema,
        z.any().meta({ description: ' The default storage destination for assessment reports. ' }),
      )
      .exactOptional(),
    defaultProcessOwners: z
      .intersection(
        RolesSchema,
        z.any().meta({ description: ' The designated default audit owners. ' }),
      )
      .exactOptional(),
    kmsKey: z
      .intersection(KmsKeySchema, z.any().meta({ description: ' The KMS key details. ' }))
      .exactOptional(),
    evidenceFinderEnablement: z
      .intersection(
        EvidenceFinderEnablementSchema,
        z
          .any()
          .meta({
            description: 'The current evidence finder status and event data store details.',
          }),
      )
      .exactOptional(),
    deregistrationPolicy: z
      .intersection(
        DeregistrationPolicySchema,
        z
          .any()
          .meta({
            description:
              'The deregistration policy for your Audit Manager data. You can use this attribute to determine how your data is handled when you deregister Audit Manager.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The settings object that holds all supported Audit Manager settings. ' })

export type Settings = z.infer<typeof SettingsSchema>

export const GetSettingsResponseSchema = z.object({
  settings: z
    .intersection(
      SettingsSchema,
      z
        .any()
        .meta({
          description: ' The settings object that holds all supported Audit Manager settings. ',
        }),
    )
    .exactOptional(),
})

export type GetSettingsResponse = z.infer<typeof GetSettingsResponseSchema>

export const EvidenceInsightsSchema = z
  .object({
    noncompliantEvidenceCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of compliance check evidence that Audit Manager classified as non-compliant. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
          }),
      )
      .exactOptional(),
    compliantEvidenceCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of compliance check evidence that Audit Manager classified as compliant. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
          }),
      )
      .exactOptional(),
    inconclusiveEvidenceCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of evidence that a compliance check ruling isn't available for. Evidence is inconclusive when the associated control uses Security Hub or Config as a data source but you didn't enable those services. This is also the case when a control uses a data source that doesn’t support compliance checks (for example, manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i> in the console, it's classified as <i>inconclusive</i> in <code>EvidenceInsights</code> data.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A breakdown of the latest compliance check status for the evidence in your Audit Manager assessments. ',
  })

export type EvidenceInsights = z.infer<typeof EvidenceInsightsSchema>

export const ControlInsightsMetadataByAssessmentItemSchema = z
  .object({
    name: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the assessment control. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'The unique identifier for the assessment control. ' }),
      )
      .exactOptional(),
    evidenceInsights: z
      .intersection(
        EvidenceInsightsSchema,
        z
          .any()
          .meta({
            description:
              'A breakdown of the compliance check status for the evidence that’s associated with the assessment control. ',
          }),
      )
      .exactOptional(),
    controlSetName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the control set that the assessment control belongs to. ',
          }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time when the assessment control insights were last updated. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A summary of the latest analytics data for a specific control in a specific active assessment.</p> <p>Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence. </p>',
  })

export type ControlInsightsMetadataByAssessmentItem = z.infer<
  typeof ControlInsightsMetadataByAssessmentItemSchema
>

export const ControlInsightsMetadataByAssessmentSchema = z.array(
  ControlInsightsMetadataByAssessmentItemSchema,
)

export type ControlInsightsMetadataByAssessment = z.infer<
  typeof ControlInsightsMetadataByAssessmentSchema
>

export const ListAssessmentControlInsightsByControlDomainResponseSchema = z.object({
  controlInsightsByAssessment: z
    .intersection(
      ControlInsightsMetadataByAssessmentSchema,
      z
        .any()
        .meta({
          description:
            'The assessment control analytics data that the <code>ListAssessmentControlInsightsByControlDomain</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListAssessmentControlInsightsByControlDomainResponse = z.infer<
  typeof ListAssessmentControlInsightsByControlDomainResponseSchema
>

export const ShareRequestStatusSchema = z.enum([
  'ACTIVE',
  'REPLICATING',
  'SHARED',
  'EXPIRING',
  'FAILED',
  'EXPIRED',
  'DECLINED',
  'REVOKED',
])

export type ShareRequestStatus = z.infer<typeof ShareRequestStatusSchema>

export const RegionSchema = z.string().regex(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)

export type Region = z.infer<typeof RegionSchema>

export const ShareRequestCommentSchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(500)

export type ShareRequestComment = z.infer<typeof ShareRequestCommentSchema>

export const AssessmentFrameworkShareRequestSchema = z
  .object({
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the share request. ' }),
      )
      .exactOptional(),
    frameworkId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'The unique identifier for the shared custom framework. ' }),
      )
      .exactOptional(),
    frameworkName: z
      .intersection(
        FrameworkNameSchema,
        z
          .any()
          .meta({
            description: ' The name of the custom framework that the share request is for. ',
          }),
      )
      .exactOptional(),
    frameworkDescription: z
      .intersection(
        FrameworkDescriptionSchema,
        z.any().meta({ description: 'The description of the shared custom framework.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ShareRequestStatusSchema,
        z.any().meta({ description: ' The status of the share request. ' }),
      )
      .exactOptional(),
    sourceAccount: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: ' The Amazon Web Services account of the sender. ' }),
      )
      .exactOptional(),
    destinationAccount: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: ' The Amazon Web Services account of the recipient. ' }),
      )
      .exactOptional(),
    destinationRegion: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: ' The Amazon Web Services Region of the recipient. ' }),
      )
      .exactOptional(),
    expirationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the share request expires. ' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the share request was created. ' }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' Specifies when the share request was last updated. ' }),
      )
      .exactOptional(),
    comment: z
      .intersection(
        ShareRequestCommentSchema,
        z
          .any()
          .meta({ description: ' An optional comment from the sender about the share request. ' }),
      )
      .exactOptional(),
    standardControlsCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of standard controls that are part of the shared custom framework. ',
          }),
      )
      .exactOptional(),
    customControlsCount: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of custom controls that are part of the shared custom framework.',
          }),
      )
      .exactOptional(),
    complianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The compliance type that the shared custom framework supports, such as CIS or HIPAA.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Represents a share request for a custom framework in Audit Manager. ' })

export type AssessmentFrameworkShareRequest = z.infer<typeof AssessmentFrameworkShareRequestSchema>

export const AssessmentFrameworkShareRequestListSchema = z.array(
  AssessmentFrameworkShareRequestSchema,
)

export type AssessmentFrameworkShareRequestList = z.infer<
  typeof AssessmentFrameworkShareRequestListSchema
>

export const ListAssessmentFrameworkShareRequestsResponseSchema = z.object({
  assessmentFrameworkShareRequests: z
    .intersection(
      AssessmentFrameworkShareRequestListSchema,
      z
        .any()
        .meta({
          description:
            ' The list of share requests that the <code>ListAssessmentFrameworkShareRequests</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListAssessmentFrameworkShareRequestsResponse = z.infer<
  typeof ListAssessmentFrameworkShareRequestsResponseSchema
>

export const ControlsCountSchema = z.int()

export type ControlsCount = z.infer<typeof ControlsCountSchema>

export const ControlSetsCountSchema = z.int()

export type ControlSetsCount = z.infer<typeof ControlSetsCountSchema>

export const AssessmentFrameworkMetadataSchema = z
  .object({
    arn: z
      .intersection(
        AuditManagerArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the framework. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the framework. ' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        FrameworkTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The framework type, such as a standard framework or a custom framework. ',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        FrameworkNameSchema,
        z.any().meta({ description: ' The name of the framework. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        FrameworkDescriptionSchema,
        z.any().meta({ description: ' The description of the framework. ' }),
      )
      .exactOptional(),
    logo: z
      .intersection(
        FilenameSchema,
        z.any().meta({ description: " The logo that's associated with the framework. " }),
      )
      .exactOptional(),
    complianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          }),
      )
      .exactOptional(),
    controlsCount: z
      .intersection(
        ControlsCountSchema,
        z
          .any()
          .meta({
            description: ' The number of controls that are associated with the framework. ',
          }),
      )
      .exactOptional(),
    controlSetsCount: z
      .intersection(
        ControlSetsCountSchema,
        z
          .any()
          .meta({
            description: ' The number of control sets that are associated with the framework. ',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the framework was created. ' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the framework was most recently updated. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " The metadata that's associated with a standard framework or a custom framework. ",
  })

export type AssessmentFrameworkMetadata = z.infer<typeof AssessmentFrameworkMetadataSchema>

export const FrameworkMetadataListSchema = z.array(AssessmentFrameworkMetadataSchema)

export type FrameworkMetadataList = z.infer<typeof FrameworkMetadataListSchema>

export const ListAssessmentFrameworksResponseSchema = z.object({
  frameworkMetadataList: z
    .intersection(
      FrameworkMetadataListSchema,
      z.any().meta({ description: ' The list of metadata objects for the framework. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListAssessmentFrameworksResponse = z.infer<
  typeof ListAssessmentFrameworksResponseSchema
>

export const AssessmentReportMetadataSchema = z
  .object({
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the assessment report. ' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        AssessmentReportNameSchema,
        z.any().meta({ description: ' The name of the assessment report. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        AssessmentReportDescriptionSchema,
        z.any().meta({ description: ' The description of the assessment report. ' }),
      )
      .exactOptional(),
    assessmentId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the associated assessment. ' }),
      )
      .exactOptional(),
    assessmentName: z
      .intersection(
        AssessmentNameSchema,
        z.any().meta({ description: 'The name of the associated assessment. ' }),
      )
      .exactOptional(),
    author: z
      .intersection(
        UsernameSchema,
        z.any().meta({ description: ' The name of the user who created the assessment report. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AssessmentReportStatusSchema,
        z.any().meta({ description: ' The current status of the assessment report. ' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' Specifies when the assessment report was created. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The metadata objects that are associated with the specified assessment report. ',
  })

export type AssessmentReportMetadata = z.infer<typeof AssessmentReportMetadataSchema>

export const AssessmentReportsMetadataSchema = z.array(AssessmentReportMetadataSchema)

export type AssessmentReportsMetadata = z.infer<typeof AssessmentReportsMetadataSchema>

export const ListAssessmentReportsResponseSchema = z.object({
  assessmentReports: z
    .intersection(
      AssessmentReportsMetadataSchema,
      z
        .any()
        .meta({
          description:
            ' The list of assessment reports that the <code>ListAssessmentReports</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListAssessmentReportsResponse = z.infer<typeof ListAssessmentReportsResponseSchema>

export const AssessmentMetadataItemSchema = z
  .object({
    name: z
      .intersection(
        AssessmentNameSchema,
        z.any().meta({ description: ' The name of the assessment. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the assessment. ' }),
      )
      .exactOptional(),
    complianceType: z
      .intersection(
        ComplianceTypeSchema,
        z
          .any()
          .meta({
            description:
              " The name of the compliance standard that's related to the assessment, such as PCI-DSS. ",
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AssessmentStatusSchema,
        z.any().meta({ description: ' The current status of the assessment. ' }),
      )
      .exactOptional(),
    roles: z
      .intersection(
        RolesSchema,
        z.any().meta({ description: ' The roles that are associated with the assessment. ' }),
      )
      .exactOptional(),
    delegations: z
      .intersection(
        DelegationsSchema,
        z.any().meta({ description: ' The delegations that are associated with the assessment. ' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' Specifies when the assessment was created. ' }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time of the most recent update. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: " A metadata object that's associated with an assessment in Audit Manager. ",
  })

export type AssessmentMetadataItem = z.infer<typeof AssessmentMetadataItemSchema>

export const ListAssessmentMetadataSchema = z.array(AssessmentMetadataItemSchema)

export type ListAssessmentMetadata = z.infer<typeof ListAssessmentMetadataSchema>

export const ListAssessmentsResponseSchema = z.object({
  assessmentMetadata: z
    .intersection(
      ListAssessmentMetadataSchema,
      z.any().meta({ description: " The metadata that's associated with the assessment. " }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListAssessmentsResponse = z.infer<typeof ListAssessmentsResponseSchema>

export const ControlDomainInsightsSchema = z
  .object({
    name: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the control domain. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'The unique identifier for the control domain. ' }),
      )
      .exactOptional(),
    controlsCountByNoncompliantEvidence: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of controls in the control domain that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
          }),
      )
      .exactOptional(),
    totalControlsCount: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'The total number of controls in the control domain. ' }),
      )
      .exactOptional(),
    evidenceInsights: z
      .intersection(
        EvidenceInsightsSchema,
        z
          .any()
          .meta({
            description:
              'A breakdown of the compliance check status for the evidence that’s associated with the control domain. ',
          }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time when the control domain insights were last updated. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A summary of the latest analytics data for a specific control domain.</p> <p>Control domain insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
  })

export type ControlDomainInsights = z.infer<typeof ControlDomainInsightsSchema>

export const ControlDomainInsightsListSchema = z.array(ControlDomainInsightsSchema)

export type ControlDomainInsightsList = z.infer<typeof ControlDomainInsightsListSchema>

export const ListControlDomainInsightsResponseSchema = z.object({
  controlDomainInsights: z
    .intersection(
      ControlDomainInsightsListSchema,
      z
        .any()
        .meta({
          description:
            'The control domain analytics data that the <code>ListControlDomainInsights</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListControlDomainInsightsResponse = z.infer<
  typeof ListControlDomainInsightsResponseSchema
>

export const ListControlDomainInsightsByAssessmentResponseSchema = z.object({
  controlDomainInsights: z
    .intersection(
      ControlDomainInsightsListSchema,
      z
        .any()
        .meta({
          description:
            'The control domain analytics data that the <code>ListControlDomainInsightsByAssessment</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListControlDomainInsightsByAssessmentResponse = z.infer<
  typeof ListControlDomainInsightsByAssessmentResponseSchema
>

export const ControlInsightsMetadataItemSchema = z
  .object({
    name: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the control. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'The unique identifier for the control. ' }),
      )
      .exactOptional(),
    evidenceInsights: z
      .intersection(
        EvidenceInsightsSchema,
        z
          .any()
          .meta({
            description:
              'A breakdown of the compliance check status for the evidence that’s associated with the control. ',
          }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the control insights were last updated. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A summary of the latest analytics data for a specific control. </p> <p>This data reflects the total counts for the specified control across all active assessments. Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
  })

export type ControlInsightsMetadataItem = z.infer<typeof ControlInsightsMetadataItemSchema>

export const ControlInsightsMetadataSchema = z.array(ControlInsightsMetadataItemSchema)

export type ControlInsightsMetadata = z.infer<typeof ControlInsightsMetadataSchema>

export const ListControlInsightsByControlDomainResponseSchema = z.object({
  controlInsightsMetadata: z
    .intersection(
      ControlInsightsMetadataSchema,
      z
        .any()
        .meta({
          description:
            'The control analytics data that the <code>ListControlInsightsByControlDomain</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListControlInsightsByControlDomainResponse = z.infer<
  typeof ListControlInsightsByControlDomainResponseSchema
>

export const ControlMetadataSchema = z
  .object({
    arn: z
      .intersection(
        AuditManagerArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the control. ' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The unique identifier for the control. ' }),
      )
      .exactOptional(),
    name: z
      .intersection(ControlNameSchema, z.any().meta({ description: ' The name of the control. ' }))
      .exactOptional(),
    controlSources: z
      .intersection(
        ControlSourcesSchema,
        z
          .any()
          .meta({
            description:
              ' The data source that determines where Audit Manager collects evidence from for the control. ',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the control was created. ' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the control was most recently updated. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: " The metadata that's associated with the standard control or custom control. ",
  })

export type ControlMetadata = z.infer<typeof ControlMetadataSchema>

export const ControlMetadataListSchema = z.array(ControlMetadataSchema)

export type ControlMetadataList = z.infer<typeof ControlMetadataListSchema>

export const ListControlsResponseSchema = z.object({
  controlMetadataList: z
    .intersection(
      ControlMetadataListSchema,
      z
        .any()
        .meta({
          description:
            ' The list of control metadata objects that the <code>ListControls</code> API returned. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListControlsResponse = z.infer<typeof ListControlsResponseSchema>

export const KeywordsSchema = z.array(KeywordValueSchema)

export type Keywords = z.infer<typeof KeywordsSchema>

export const ListKeywordsForDataSourceResponseSchema = z.object({
  keywords: z
    .intersection(
      KeywordsSchema,
      z.any().meta({ description: ' The list of keywords for the event mapping source. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListKeywordsForDataSourceResponse = z.infer<
  typeof ListKeywordsForDataSourceResponseSchema
>

export const TimestampUUIDSchema = z
  .string()
  .regex(/^[0-9]{10,13}_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .min(47)
  .max(50)

export type TimestampUUID = z.infer<typeof TimestampUUIDSchema>

export const NotificationSchema = z
  .object({
    id: z
      .intersection(
        TimestampUUIDSchema,
        z.any().meta({ description: ' The unique identifier for the notification. ' }),
      )
      .exactOptional(),
    assessmentId: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: ' The identifier for the assessment. ' }),
      )
      .exactOptional(),
    assessmentName: z
      .intersection(
        AssessmentNameSchema,
        z.any().meta({ description: ' The name of the related assessment. ' }),
      )
      .exactOptional(),
    controlSetId: z
      .intersection(
        ControlSetIdSchema,
        z.any().meta({ description: ' The identifier for the control set. ' }),
      )
      .exactOptional(),
    controlSetName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: ' Specifies the name of the control set that the notification is about. ',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The description of the notification. ' }),
      )
      .exactOptional(),
    eventTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time when the notification was sent. ' }),
      )
      .exactOptional(),
    source: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' The sender of the notification. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " The notification that informs a user of an update in Audit Manager. For example, this includes the notification that's sent when a control set is delegated for review. ",
  })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationsSchema = z.array(NotificationSchema)

export type Notifications = z.infer<typeof NotificationsSchema>

export const ListNotificationsResponseSchema = z.object({
  notifications: z
    .intersection(
      NotificationsSchema,
      z.any().meta({ description: ' The returned list of notifications. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: " The pagination token that's used to fetch the next set of results. ",
        }),
    )
    .exactOptional(),
})

export type ListNotificationsResponse = z.infer<typeof ListNotificationsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: ' The list of tags that the <code>ListTagsForResource</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const RegisterAccountResponseSchema = z.object({
  status: z
    .intersection(
      AccountStatusSchema,
      z.any().meta({ description: ' The status of the account registration request. ' }),
    )
    .exactOptional(),
})

export type RegisterAccountResponse = z.infer<typeof RegisterAccountResponseSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const RegisterOrganizationAdminAccountResponseSchema = z.object({
  adminAccountId: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: ' The identifier for the delegated administrator account. ' }),
    )
    .exactOptional(),
  organizationId: z
    .intersection(
      OrganizationIdSchema,
      z.any().meta({ description: ' The identifier for the organization. ' }),
    )
    .exactOptional(),
})

export type RegisterOrganizationAdminAccountResponse = z.infer<
  typeof RegisterOrganizationAdminAccountResponseSchema
>

export const StartAssessmentFrameworkShareResponseSchema = z.object({
  assessmentFrameworkShareRequest: z
    .intersection(
      AssessmentFrameworkShareRequestSchema,
      z
        .any()
        .meta({
          description:
            " The share request that's created by the <code>StartAssessmentFrameworkShare</code> API. ",
        }),
    )
    .exactOptional(),
})

export type StartAssessmentFrameworkShareResponse = z.infer<
  typeof StartAssessmentFrameworkShareResponseSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateAssessmentResponseSchema = z.object({
  assessment: z
    .intersection(
      AssessmentSchema,
      z
        .any()
        .meta({
          description:
            ' The response object for the <code>UpdateAssessment</code> API. This is the name of the updated assessment.',
        }),
    )
    .exactOptional(),
})

export type UpdateAssessmentResponse = z.infer<typeof UpdateAssessmentResponseSchema>

export const UpdateAssessmentControlResponseSchema = z.object({
  control: z
    .intersection(
      AssessmentControlSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the updated control set that the <code>UpdateAssessmentControl</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type UpdateAssessmentControlResponse = z.infer<typeof UpdateAssessmentControlResponseSchema>

export const UpdateAssessmentControlSetStatusResponseSchema = z.object({
  controlSet: z
    .intersection(
      AssessmentControlSetSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the updated control set that the <code>UpdateAssessmentControlSetStatus</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type UpdateAssessmentControlSetStatusResponse = z.infer<
  typeof UpdateAssessmentControlSetStatusResponseSchema
>

export const UpdateAssessmentFrameworkResponseSchema = z.object({
  framework: z
    .intersection(FrameworkSchema, z.any().meta({ description: ' The name of the framework. ' }))
    .exactOptional(),
})

export type UpdateAssessmentFrameworkResponse = z.infer<
  typeof UpdateAssessmentFrameworkResponseSchema
>

export const UpdateAssessmentFrameworkControlSetSchema = z
  .object({
    id: z
      .intersection(
        ControlSetNameSchema,
        z.any().meta({ description: ' The unique identifier for the control set. ' }),
      )
      .exactOptional(),
    name: z.intersection(
      ControlSetNameSchema,
      z.any().meta({ description: ' The name of the control set. ' }),
    ),
    controls: z.intersection(
      CreateAssessmentFrameworkControlsSchema,
      z
        .any()
        .meta({ description: ' The list of controls that are contained within the control set. ' }),
    ),
  })
  .meta({
    description:
      " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
  })

export type UpdateAssessmentFrameworkControlSet = z.infer<
  typeof UpdateAssessmentFrameworkControlSetSchema
>

export const UpdateAssessmentFrameworkShareResponseSchema = z.object({
  assessmentFrameworkShareRequest: z
    .intersection(
      AssessmentFrameworkShareRequestSchema,
      z
        .any()
        .meta({
          description:
            " The updated share request that's returned by the <code>UpdateAssessmentFrameworkShare</code> operation. ",
        }),
    )
    .exactOptional(),
})

export type UpdateAssessmentFrameworkShareResponse = z.infer<
  typeof UpdateAssessmentFrameworkShareResponseSchema
>

export const UpdateAssessmentStatusResponseSchema = z.object({
  assessment: z
    .intersection(
      AssessmentSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the updated assessment that the <code>UpdateAssessmentStatus</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type UpdateAssessmentStatusResponse = z.infer<typeof UpdateAssessmentStatusResponseSchema>

export const UpdateControlResponseSchema = z.object({
  control: z
    .intersection(
      ControlSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the updated control set that the <code>UpdateControl</code> API returned. ',
        }),
    )
    .exactOptional(),
})

export type UpdateControlResponse = z.infer<typeof UpdateControlResponseSchema>

export const UpdateSettingsResponseSchema = z.object({
  settings: z
    .intersection(SettingsSchema, z.any().meta({ description: ' The current list of settings. ' }))
    .exactOptional(),
})

export type UpdateSettingsResponse = z.infer<typeof UpdateSettingsResponseSchema>

export const ValidationErrorsSchema = z.array(NonEmptyStringSchema)

export type ValidationErrors = z.infer<typeof ValidationErrorsSchema>

export const ValidateAssessmentReportIntegrityResponseSchema = z.object({
  signatureValid: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: ' Specifies whether the signature key is valid. ' }),
    )
    .exactOptional(),
  signatureAlgorithm: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            " The signature algorithm that's used to code sign the assessment report file. ",
        }),
    )
    .exactOptional(),
  signatureDateTime: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The date and time signature that specifies when the assessment report was created. ',
        }),
    )
    .exactOptional(),
  signatureKeyId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' The unique identifier for the validation signature key. ' }),
    )
    .exactOptional(),
  validationErrors: z
    .intersection(
      ValidationErrorsSchema,
      z
        .any()
        .meta({
          description:
            ' Represents any errors that occurred when validating the assessment report. ',
        }),
    )
    .exactOptional(),
})

export type ValidateAssessmentReportIntegrityResponse = z.infer<
  typeof ValidateAssessmentReportIntegrityResponseSchema
>

export const AssociateAssessmentReportEvidenceFolderRequestSchema = z.object({
  evidenceFolderId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
  ),
})

export type AssociateAssessmentReportEvidenceFolderRequest = z.infer<
  typeof AssociateAssessmentReportEvidenceFolderRequestSchema
>

export const BatchAssociateAssessmentReportEvidenceRequestSchema = z.object({
  evidenceFolderId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
  ),
  evidenceIds: z.intersection(
    EvidenceIdsSchema,
    z.any().meta({ description: ' The list of evidence identifiers. ' }),
  ),
})

export type BatchAssociateAssessmentReportEvidenceRequest = z.infer<
  typeof BatchAssociateAssessmentReportEvidenceRequestSchema
>

export const CreateDelegationRequestsSchema = z.array(CreateDelegationRequestSchema).min(1).max(50)

export type CreateDelegationRequests = z.infer<typeof CreateDelegationRequestsSchema>

export const BatchCreateDelegationByAssessmentRequestSchema = z.object({
  createDelegationRequests: z.intersection(
    CreateDelegationRequestsSchema,
    z
      .any()
      .meta({ description: ' The API request to batch create delegations in Audit Manager. ' }),
  ),
})

export type BatchCreateDelegationByAssessmentRequest = z.infer<
  typeof BatchCreateDelegationByAssessmentRequestSchema
>

export const DelegationIdsSchema = z.array(UUIDSchema).min(1).max(50)

export type DelegationIds = z.infer<typeof DelegationIdsSchema>

export const BatchDeleteDelegationByAssessmentRequestSchema = z.object({
  delegationIds: z.intersection(
    DelegationIdsSchema,
    z.any().meta({ description: ' The identifiers for the delegations. ' }),
  ),
})

export type BatchDeleteDelegationByAssessmentRequest = z.infer<
  typeof BatchDeleteDelegationByAssessmentRequestSchema
>

export const BatchDisassociateAssessmentReportEvidenceRequestSchema = z.object({
  evidenceFolderId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
  ),
  evidenceIds: z.intersection(
    EvidenceIdsSchema,
    z.any().meta({ description: ' The list of evidence identifiers. ' }),
  ),
})

export type BatchDisassociateAssessmentReportEvidenceRequest = z.infer<
  typeof BatchDisassociateAssessmentReportEvidenceRequestSchema
>

export const ManualEvidenceListSchema = z.array(ManualEvidenceSchema).min(1).max(50)

export type ManualEvidenceList = z.infer<typeof ManualEvidenceListSchema>

export const BatchImportEvidenceToAssessmentControlRequestSchema = z.object({
  manualEvidence: z.intersection(
    ManualEvidenceListSchema,
    z.any().meta({ description: ' The list of manual evidence objects. ' }),
  ),
})

export type BatchImportEvidenceToAssessmentControlRequest = z.infer<
  typeof BatchImportEvidenceToAssessmentControlRequestSchema
>

export const CreateAssessmentFrameworkControlSetsSchema = z
  .array(CreateAssessmentFrameworkControlSetSchema)
  .min(1)

export type CreateAssessmentFrameworkControlSets = z.infer<
  typeof CreateAssessmentFrameworkControlSetsSchema
>

export const CreateAssessmentFrameworkRequestSchema = z.object({
  name: z.intersection(
    FrameworkNameSchema,
    z.any().meta({ description: ' The name of the new custom framework. ' }),
  ),
  description: z
    .intersection(
      FrameworkDescriptionSchema,
      z.any().meta({ description: ' An optional description for the new custom framework. ' }),
    )
    .exactOptional(),
  complianceType: z
    .intersection(
      ComplianceTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
        }),
    )
    .exactOptional(),
  controlSets: z.intersection(
    CreateAssessmentFrameworkControlSetsSchema,
    z.any().meta({ description: ' The control sets that are associated with the framework. ' }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: ' The tags that are associated with the framework. ' }),
    )
    .exactOptional(),
})

export type CreateAssessmentFrameworkRequest = z.infer<
  typeof CreateAssessmentFrameworkRequestSchema
>

export const QueryStatementSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .min(1)
  .max(10000)

export type QueryStatement = z.infer<typeof QueryStatementSchema>

export const CreateAssessmentReportRequestSchema = z.object({
  name: z.intersection(
    AssessmentReportNameSchema,
    z.any().meta({ description: ' The name of the new assessment report. ' }),
  ),
  description: z
    .intersection(
      AssessmentReportDescriptionSchema,
      z.any().meta({ description: ' The description of the assessment report. ' }),
    )
    .exactOptional(),
  queryStatement: z
    .intersection(
      QueryStatementSchema,
      z
        .any()
        .meta({
          description:
            '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
        }),
    )
    .exactOptional(),
})

export type CreateAssessmentReportRequest = z.infer<typeof CreateAssessmentReportRequestSchema>

export const CreateAssessmentRequestSchema = z.object({
  name: z.intersection(
    AssessmentNameSchema,
    z.any().meta({ description: ' The name of the assessment to be created. ' }),
  ),
  description: z
    .intersection(
      AssessmentDescriptionSchema,
      z.any().meta({ description: ' The optional description of the assessment to be created. ' }),
    )
    .exactOptional(),
  assessmentReportsDestination: z.intersection(
    AssessmentReportsDestinationSchema,
    z
      .any()
      .meta({
        description:
          " The assessment report storage destination for the assessment that's being created. ",
      }),
  ),
  scope: ScopeSchema,
  roles: z.intersection(
    RolesSchema,
    z.any().meta({ description: ' The list of roles for the assessment. ' }),
  ),
  frameworkId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description: ' The identifier for the framework that the assessment will be created from. ',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: ' The tags that are associated with the assessment. ' }),
    )
    .exactOptional(),
})

export type CreateAssessmentRequest = z.infer<typeof CreateAssessmentRequestSchema>

export const CreateControlMappingSourcesSchema = z.array(CreateControlMappingSourceSchema).min(1)

export type CreateControlMappingSources = z.infer<typeof CreateControlMappingSourcesSchema>

export const CreateControlRequestSchema = z.object({
  name: z.intersection(
    ControlNameSchema,
    z.any().meta({ description: ' The name of the control. ' }),
  ),
  description: z
    .intersection(
      ControlDescriptionSchema,
      z.any().meta({ description: ' The description of the control. ' }),
    )
    .exactOptional(),
  testingInformation: z
    .intersection(
      TestingInformationSchema,
      z
        .any()
        .meta({ description: ' The steps to follow to determine if the control is satisfied. ' }),
    )
    .exactOptional(),
  actionPlanTitle: z
    .intersection(
      ActionPlanTitleSchema,
      z.any().meta({ description: ' The title of the action plan for remediating the control. ' }),
    )
    .exactOptional(),
  actionPlanInstructions: z
    .intersection(
      ActionPlanInstructionsSchema,
      z
        .any()
        .meta({
          description: " The recommended actions to carry out if the control isn't fulfilled. ",
        }),
    )
    .exactOptional(),
  controlMappingSources: z.intersection(
    CreateControlMappingSourcesSchema,
    z.any().meta({ description: ' The data mapping sources for the control. ' }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: ' The tags that are associated with the control. ' }),
    )
    .exactOptional(),
})

export type CreateControlRequest = z.infer<typeof CreateControlRequestSchema>

export const DeleteAssessmentFrameworkRequestSchema = z.object({})

export type DeleteAssessmentFrameworkRequest = z.infer<
  typeof DeleteAssessmentFrameworkRequestSchema
>

export const ShareRequestTypeSchema = z.enum(['SENT', 'RECEIVED'])

export type ShareRequestType = z.infer<typeof ShareRequestTypeSchema>

export const DeleteAssessmentFrameworkShareRequestSchema = z.object({})

export type DeleteAssessmentFrameworkShareRequest = z.infer<
  typeof DeleteAssessmentFrameworkShareRequestSchema
>

export const DeleteAssessmentReportRequestSchema = z.object({})

export type DeleteAssessmentReportRequest = z.infer<typeof DeleteAssessmentReportRequestSchema>

export const DeleteAssessmentRequestSchema = z.object({})

export type DeleteAssessmentRequest = z.infer<typeof DeleteAssessmentRequestSchema>

export const DeleteControlRequestSchema = z.object({})

export type DeleteControlRequest = z.infer<typeof DeleteControlRequestSchema>

export const DeregisterAccountRequestSchema = z.object({})

export type DeregisterAccountRequest = z.infer<typeof DeregisterAccountRequestSchema>

export const DeregisterOrganizationAdminAccountRequestSchema = z.object({
  adminAccountId: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: ' The identifier for the administrator account. ' }),
    )
    .exactOptional(),
})

export type DeregisterOrganizationAdminAccountRequest = z.infer<
  typeof DeregisterOrganizationAdminAccountRequestSchema
>

export const DisassociateAssessmentReportEvidenceFolderRequestSchema = z.object({
  evidenceFolderId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description: ' The unique identifier for the folder that the evidence is stored in. ',
      }),
  ),
})

export type DisassociateAssessmentReportEvidenceFolderRequest = z.infer<
  typeof DisassociateAssessmentReportEvidenceFolderRequestSchema
>

export const EvidenceAttributeKeySchema = z
  .string()
  .regex(/^[\w\W\s\S]*$/)
  .max(100)

export type EvidenceAttributeKey = z.infer<typeof EvidenceAttributeKeySchema>

export const GetAccountStatusRequestSchema = z.object({})

export type GetAccountStatusRequest = z.infer<typeof GetAccountStatusRequestSchema>

export const GetAssessmentFrameworkRequestSchema = z.object({})

export type GetAssessmentFrameworkRequest = z.infer<typeof GetAssessmentFrameworkRequestSchema>

export const GetAssessmentReportUrlRequestSchema = z.object({})

export type GetAssessmentReportUrlRequest = z.infer<typeof GetAssessmentReportUrlRequestSchema>

export const GetAssessmentRequestSchema = z.object({})

export type GetAssessmentRequest = z.infer<typeof GetAssessmentRequestSchema>

export const MaxResultsSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ description: 'Max results in the page.' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetChangeLogsRequestSchema = z.object({})

export type GetChangeLogsRequest = z.infer<typeof GetChangeLogsRequestSchema>

export const GetControlRequestSchema = z.object({})

export type GetControlRequest = z.infer<typeof GetControlRequestSchema>

export const GetDelegationsRequestSchema = z.object({})

export type GetDelegationsRequest = z.infer<typeof GetDelegationsRequestSchema>

export const GetEvidenceByEvidenceFolderRequestSchema = z.object({})

export type GetEvidenceByEvidenceFolderRequest = z.infer<
  typeof GetEvidenceByEvidenceFolderRequestSchema
>

export const GetEvidenceFolderRequestSchema = z.object({})

export type GetEvidenceFolderRequest = z.infer<typeof GetEvidenceFolderRequestSchema>

export const GetEvidenceFoldersByAssessmentControlRequestSchema = z.object({})

export type GetEvidenceFoldersByAssessmentControlRequest = z.infer<
  typeof GetEvidenceFoldersByAssessmentControlRequestSchema
>

export const GetEvidenceFoldersByAssessmentRequestSchema = z.object({})

export type GetEvidenceFoldersByAssessmentRequest = z.infer<
  typeof GetEvidenceFoldersByAssessmentRequestSchema
>

export const GetEvidenceRequestSchema = z.object({})

export type GetEvidenceRequest = z.infer<typeof GetEvidenceRequestSchema>

export const GetInsightsByAssessmentRequestSchema = z.object({})

export type GetInsightsByAssessmentRequest = z.infer<typeof GetInsightsByAssessmentRequestSchema>

export const GetInsightsRequestSchema = z.object({})

export type GetInsightsRequest = z.infer<typeof GetInsightsRequestSchema>

export const GetOrganizationAdminAccountRequestSchema = z.object({})

export type GetOrganizationAdminAccountRequest = z.infer<
  typeof GetOrganizationAdminAccountRequestSchema
>

export const GetServicesInScopeRequestSchema = z.object({})

export type GetServicesInScopeRequest = z.infer<typeof GetServicesInScopeRequestSchema>

export const SettingAttributeSchema = z.enum([
  'ALL',
  'IS_AWS_ORG_ENABLED',
  'SNS_TOPIC',
  'DEFAULT_ASSESSMENT_REPORTS_DESTINATION',
  'DEFAULT_PROCESS_OWNERS',
  'EVIDENCE_FINDER_ENABLEMENT',
  'DEREGISTRATION_POLICY',
])

export type SettingAttribute = z.infer<typeof SettingAttributeSchema>

export const GetSettingsRequestSchema = z.object({})

export type GetSettingsRequest = z.infer<typeof GetSettingsRequestSchema>

export const ListAssessmentControlInsightsByControlDomainRequestSchema = z.object({})

export type ListAssessmentControlInsightsByControlDomainRequest = z.infer<
  typeof ListAssessmentControlInsightsByControlDomainRequestSchema
>

export const ListAssessmentFrameworkShareRequestsRequestSchema = z.object({})

export type ListAssessmentFrameworkShareRequestsRequest = z.infer<
  typeof ListAssessmentFrameworkShareRequestsRequestSchema
>

export const ListAssessmentFrameworksRequestSchema = z.object({})

export type ListAssessmentFrameworksRequest = z.infer<typeof ListAssessmentFrameworksRequestSchema>

export const ListAssessmentReportsRequestSchema = z.object({})

export type ListAssessmentReportsRequest = z.infer<typeof ListAssessmentReportsRequestSchema>

export const ListAssessmentsRequestSchema = z.object({})

export type ListAssessmentsRequest = z.infer<typeof ListAssessmentsRequestSchema>

export const ListControlDomainInsightsByAssessmentRequestSchema = z.object({})

export type ListControlDomainInsightsByAssessmentRequest = z.infer<
  typeof ListControlDomainInsightsByAssessmentRequestSchema
>

export const ListControlDomainInsightsRequestSchema = z.object({})

export type ListControlDomainInsightsRequest = z.infer<
  typeof ListControlDomainInsightsRequestSchema
>

export const ListControlInsightsByControlDomainRequestSchema = z.object({})

export type ListControlInsightsByControlDomainRequest = z.infer<
  typeof ListControlInsightsByControlDomainRequestSchema
>

export const ListControlsRequestSchema = z.object({})

export type ListControlsRequest = z.infer<typeof ListControlsRequestSchema>

export const ListKeywordsForDataSourceRequestSchema = z.object({})

export type ListKeywordsForDataSourceRequest = z.infer<
  typeof ListKeywordsForDataSourceRequestSchema
>

export const ListNotificationsRequestSchema = z.object({})

export type ListNotificationsRequest = z.infer<typeof ListNotificationsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const RegisterAccountRequestSchema = z.object({
  kmsKey: z
    .intersection(KmsKeySchema, z.any().meta({ description: ' The KMS key details. ' }))
    .exactOptional(),
  delegatedAdminAccount: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: ' The delegated administrator account for Audit Manager. ' }),
    )
    .exactOptional(),
})

export type RegisterAccountRequest = z.infer<typeof RegisterAccountRequestSchema>

export const RegisterOrganizationAdminAccountRequestSchema = z.object({
  adminAccountId: z.intersection(
    AccountIdSchema,
    z.any().meta({ description: ' The identifier for the delegated administrator account. ' }),
  ),
})

export type RegisterOrganizationAdminAccountRequest = z.infer<
  typeof RegisterOrganizationAdminAccountRequestSchema
>

export const ShareRequestActionSchema = z.enum(['ACCEPT', 'DECLINE', 'REVOKE'])

export type ShareRequestAction = z.infer<typeof ShareRequestActionSchema>

export const SnsArnSchema = z
  .string()
  .regex(/^arn:.*:sns:.*|NONE/)
  .min(4)
  .max(2048)

export type SnsArn = z.infer<typeof SnsArnSchema>

export const StartAssessmentFrameworkShareRequestSchema = z.object({
  destinationAccount: z.intersection(
    AccountIdSchema,
    z.any().meta({ description: ' The Amazon Web Services account of the recipient. ' }),
  ),
  destinationRegion: z.intersection(
    RegionSchema,
    z.any().meta({ description: ' The Amazon Web Services Region of the recipient. ' }),
  ),
  comment: z
    .intersection(
      ShareRequestCommentSchema,
      z
        .any()
        .meta({ description: ' An optional comment from the sender about the share request. ' }),
    )
    .exactOptional(),
})

export type StartAssessmentFrameworkShareRequest = z.infer<
  typeof StartAssessmentFrameworkShareRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: ' The tags that are associated with the resource. ' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAssessmentControlRequestSchema = z.object({
  controlStatus: z
    .intersection(
      ControlStatusSchema,
      z.any().meta({ description: ' The status of the control. ' }),
    )
    .exactOptional(),
  commentBody: z
    .intersection(
      ControlCommentBodySchema,
      z.any().meta({ description: ' The comment body text for the control. ' }),
    )
    .exactOptional(),
})

export type UpdateAssessmentControlRequest = z.infer<typeof UpdateAssessmentControlRequestSchema>

export const UpdateAssessmentControlSetStatusRequestSchema = z.object({
  status: z.intersection(
    ControlSetStatusSchema,
    z.any().meta({ description: " The status of the control set that's being updated. " }),
  ),
  comment: z.intersection(
    DelegationCommentSchema,
    z.any().meta({ description: " The comment that's related to the status update. " }),
  ),
})

export type UpdateAssessmentControlSetStatusRequest = z.infer<
  typeof UpdateAssessmentControlSetStatusRequestSchema
>

export const UpdateAssessmentFrameworkControlSetsSchema = z
  .array(UpdateAssessmentFrameworkControlSetSchema)
  .min(1)

export type UpdateAssessmentFrameworkControlSets = z.infer<
  typeof UpdateAssessmentFrameworkControlSetsSchema
>

export const UpdateAssessmentFrameworkRequestSchema = z.object({
  name: z.intersection(
    FrameworkNameSchema,
    z.any().meta({ description: ' The name of the framework to be updated. ' }),
  ),
  description: z
    .intersection(
      FrameworkDescriptionSchema,
      z.any().meta({ description: ' The description of the updated framework. ' }),
    )
    .exactOptional(),
  complianceType: z
    .intersection(
      ComplianceTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
        }),
    )
    .exactOptional(),
  controlSets: z.intersection(
    UpdateAssessmentFrameworkControlSetsSchema,
    z.any().meta({ description: ' The control sets that are associated with the framework. ' }),
  ),
})

export type UpdateAssessmentFrameworkRequest = z.infer<
  typeof UpdateAssessmentFrameworkRequestSchema
>

export const UpdateAssessmentFrameworkShareRequestSchema = z.object({
  requestType: z.intersection(
    ShareRequestTypeSchema,
    z
      .any()
      .meta({
        description: 'Specifies whether the share request is a sent request or a received request.',
      }),
  ),
  action: z.intersection(
    ShareRequestActionSchema,
    z.any().meta({ description: 'Specifies the update action for the share request.' }),
  ),
})

export type UpdateAssessmentFrameworkShareRequest = z.infer<
  typeof UpdateAssessmentFrameworkShareRequestSchema
>

export const UpdateAssessmentRequestSchema = z.object({
  assessmentName: z
    .intersection(
      AssessmentNameSchema,
      z.any().meta({ description: ' The name of the assessment to be updated. ' }),
    )
    .exactOptional(),
  assessmentDescription: z
    .intersection(
      AssessmentDescriptionSchema,
      z.any().meta({ description: ' The description of the assessment. ' }),
    )
    .exactOptional(),
  scope: z.intersection(
    ScopeSchema,
    z.any().meta({ description: ' The scope of the assessment. ' }),
  ),
  assessmentReportsDestination: z
    .intersection(
      AssessmentReportsDestinationSchema,
      z
        .any()
        .meta({
          description:
            " The assessment report storage destination for the assessment that's being updated. ",
        }),
    )
    .exactOptional(),
  roles: z
    .intersection(
      RolesSchema,
      z.any().meta({ description: ' The list of roles for the assessment. ' }),
    )
    .exactOptional(),
})

export type UpdateAssessmentRequest = z.infer<typeof UpdateAssessmentRequestSchema>

export const UpdateAssessmentStatusRequestSchema = z.object({
  status: z.intersection(
    AssessmentStatusSchema,
    z.any().meta({ description: ' The current status of the assessment. ' }),
  ),
})

export type UpdateAssessmentStatusRequest = z.infer<typeof UpdateAssessmentStatusRequestSchema>

export const UpdateControlRequestSchema = z.object({
  name: z.intersection(
    ControlNameSchema,
    z.any().meta({ description: ' The name of the updated control. ' }),
  ),
  description: z
    .intersection(
      ControlDescriptionSchema,
      z.any().meta({ description: ' The optional description of the control. ' }),
    )
    .exactOptional(),
  testingInformation: z
    .intersection(
      TestingInformationSchema,
      z
        .any()
        .meta({
          description: ' The steps that you should follow to determine if the control is met. ',
        }),
    )
    .exactOptional(),
  actionPlanTitle: z
    .intersection(
      ActionPlanTitleSchema,
      z.any().meta({ description: ' The title of the action plan for remediating the control. ' }),
    )
    .exactOptional(),
  actionPlanInstructions: z
    .intersection(
      ActionPlanInstructionsSchema,
      z
        .any()
        .meta({
          description: " The recommended actions to carry out if the control isn't fulfilled. ",
        }),
    )
    .exactOptional(),
  controlMappingSources: z.intersection(
    ControlMappingSourcesSchema,
    z.any().meta({ description: ' The data mapping sources for the control. ' }),
  ),
})

export type UpdateControlRequest = z.infer<typeof UpdateControlRequestSchema>

export const UpdateSettingsRequestSchema = z.object({
  snsTopic: z
    .intersection(
      SnsArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
        }),
    )
    .exactOptional(),
  defaultAssessmentReportsDestination: z
    .intersection(
      AssessmentReportsDestinationSchema,
      z.any().meta({ description: ' The default storage destination for assessment reports. ' }),
    )
    .exactOptional(),
  defaultProcessOwners: z
    .intersection(
      RolesSchema,
      z.any().meta({ description: ' A list of the default audit owners. ' }),
    )
    .exactOptional(),
  kmsKey: z
    .intersection(KmsKeySchema, z.any().meta({ description: ' The KMS key details. ' }))
    .exactOptional(),
  evidenceFinderEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
        }),
    )
    .exactOptional(),
  deregistrationPolicy: z
    .intersection(
      DeregistrationPolicySchema,
      z
        .any()
        .meta({
          description:
            'The deregistration policy for your Audit Manager data. You can use this attribute to determine how your data is handled when you deregister Audit Manager.',
        }),
    )
    .exactOptional(),
})

export type UpdateSettingsRequest = z.infer<typeof UpdateSettingsRequestSchema>

export const ValidateAssessmentReportIntegrityRequestSchema = z.object({
  s3RelativePath: z.intersection(
    S3UrlSchema,
    z
      .any()
      .meta({
        description:
          ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
      }),
  ),
})

export type ValidateAssessmentReportIntegrityRequest = z.infer<
  typeof ValidateAssessmentReportIntegrityRequestSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putAssessmentsAssessmentIdAssociateToAssessmentReportHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    evidenceFolderId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
  }),
  response: AssociateAssessmentReportEvidenceFolderResponseSchema,
})

export const putAssessmentsAssessmentIdBatchAssociateToAssessmentReportHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    evidenceFolderId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
    evidenceIds: z
      .array(UUIDSchema)
      .min(0)
      .max(50)
      .meta({ description: ' The list of evidence identifiers. ' }),
  }),
  response: BatchAssociateAssessmentReportEvidenceResponseSchema,
})

export const putAssessmentsAssessmentIdDelegationsHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    delegationIds: z
      .array(UUIDSchema)
      .min(1)
      .max(50)
      .meta({ description: ' The identifiers for the delegations. ' }),
  }),
  response: BatchDeleteDelegationByAssessmentResponseSchema,
})

export const postAssessmentsAssessmentIdDelegationsHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    createDelegationRequests: z
      .array(CreateDelegationRequestSchema)
      .min(1)
      .max(50)
      .meta({ description: ' The API request to batch create delegations in Audit Manager. ' }),
  }),
  response: BatchCreateDelegationByAssessmentResponseSchema,
})

export const putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportHandler = defineHandler(
  {
    param: z.object({
      assessmentId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      evidenceFolderId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36)
        .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
      evidenceIds: z
        .array(UUIDSchema)
        .min(0)
        .max(50)
        .meta({ description: ' The list of evidence identifiers. ' }),
    }),
    response: BatchDisassociateAssessmentReportEvidenceResponseSchema,
  },
)

export const postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceHandler =
  defineHandler({
    param: z.object({
      assessmentId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      controlSetId: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .min(1)
        .max(300),
      controlId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      manualEvidence: z
        .array(ManualEvidenceSchema)
        .min(1)
        .max(50)
        .meta({ description: ' The list of manual evidence objects. ' }),
    }),
    response: BatchImportEvidenceToAssessmentControlResponseSchema,
  })

export const getAssessmentsHandler = defineHandler({
  query: z.object({
    status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAssessmentsResponseSchema,
})

export const postAssessmentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[^\\]*$/)
      .min(1)
      .max(300)
      .meta({ description: ' The name of the assessment to be created. ' }),
    description: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(1000)
      .meta({ description: ' The optional description of the assessment to be created. ' })
      .exactOptional(),
    assessmentReportsDestination: z
      .object({
        destinationType: z
          .intersection(
            AssessmentReportDestinationTypeSchema,
            z.any().meta({ description: ' The destination type, such as Amazon S3. ' }),
          )
          .exactOptional(),
        destination: z
          .intersection(
            S3UrlSchema,
            z.any().meta({ description: ' The destination of the assessment report. ' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' The location where Audit Manager saves assessment reports for the given assessment. ',
      }),
    scope: z
      .object({
        awsAccounts: z
          .intersection(
            AWSAccountsSchema,
            z
              .any()
              .meta({
                description:
                  ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
              }),
          )
          .exactOptional(),
        awsServices: z
          .intersection(
            AWSServicesSchema,
            z
              .any()
              .meta({
                description:
                  ' The Amazon Web Services services that are included in the scope of the assessment. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
      }),
    roles: z.array(RoleSchema).meta({ description: ' The list of roles for the assessment. ' }),
    frameworkId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description: ' The identifier for the framework that the assessment will be created from. ',
      }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: ' The tags that are associated with the assessment. ' })
      .exactOptional(),
  }),
  response: CreateAssessmentResponseSchema,
})

export const postAssessmentsAssessmentIdReportsHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[a-zA-Z0-9-_\.]+$/)
      .min(1)
      .max(300)
      .meta({ description: ' The name of the new assessment report. ' }),
    description: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(1000)
      .meta({ description: ' The description of the assessment report. ' })
      .exactOptional(),
    queryStatement: z
      .string()
      .regex(/\(\?s\).*/)
      .min(1)
      .max(10000)
      .meta({
        description:
          '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
      })
      .exactOptional(),
  }),
  response: CreateAssessmentReportResponseSchema,
})

export const getAssessmentsAssessmentIdHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAssessmentResponseSchema,
})

export const putAssessmentsAssessmentIdHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    assessmentName: z
      .string()
      .regex(/^[^\\]*$/)
      .min(1)
      .max(300)
      .meta({ description: ' The name of the assessment to be updated. ' })
      .exactOptional(),
    assessmentDescription: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(1000)
      .meta({ description: ' The description of the assessment. ' })
      .exactOptional(),
    scope: z
      .object({
        awsAccounts: z
          .intersection(
            AWSAccountsSchema,
            z
              .any()
              .meta({
                description:
                  ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
              }),
          )
          .exactOptional(),
        awsServices: z
          .intersection(
            AWSServicesSchema,
            z
              .any()
              .meta({
                description:
                  ' The Amazon Web Services services that are included in the scope of the assessment. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
      }),
    assessmentReportsDestination: z
      .object({
        destinationType: z
          .intersection(
            AssessmentReportDestinationTypeSchema,
            z.any().meta({ description: ' The destination type, such as Amazon S3. ' }),
          )
          .exactOptional(),
        destination: z
          .intersection(
            S3UrlSchema,
            z.any().meta({ description: ' The destination of the assessment report. ' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' The location where Audit Manager saves assessment reports for the given assessment. ',
      })
      .exactOptional(),
    roles: z
      .array(RoleSchema)
      .meta({ description: ' The list of roles for the assessment. ' })
      .exactOptional(),
  }),
  response: UpdateAssessmentResponseSchema,
})

export const deleteAssessmentsAssessmentIdHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAssessmentResponseSchema,
})

export const deleteAssessmentsAssessmentIdReportsAssessmentReportIdHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
    assessmentReportId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAssessmentReportResponseSchema,
})

export const putAssessmentsAssessmentIdDisassociateFromAssessmentReportHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    evidenceFolderId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .meta({
        description: ' The unique identifier for the folder that the evidence is stored in. ',
      }),
  }),
  response: DisassociateAssessmentReportEvidenceFolderResponseSchema,
})

export const getAssessmentsAssessmentIdReportsAssessmentReportIdUrlHandler = defineHandler({
  param: z.object({
    assessmentReportId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAssessmentReportUrlResponseSchema,
})

export const getAssessmentsAssessmentIdChangelogsHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  query: z.object({
    controlSetId: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .min(1)
      .max(300)
      .exactOptional(),
    controlId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36)
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetChangeLogsResponseSchema,
})

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdHandler =
  defineHandler({
    param: z.object({
      assessmentId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      controlSetId: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .min(1)
        .max(300),
      evidenceFolderId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      evidenceId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetEvidenceResponseSchema,
  })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceHandler =
  defineHandler({
    param: z.object({
      assessmentId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      controlSetId: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .min(1)
        .max(300),
      evidenceFolderId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
    query: z.object({
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]*$/)
        .min(1)
        .max(1000)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetEvidenceByEvidenceFolderResponseSchema,
  })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdHandler =
  defineHandler({
    param: z.object({
      assessmentId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      controlSetId: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .min(1)
        .max(300),
      evidenceFolderId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetEvidenceFolderResponseSchema,
  })

export const getAssessmentsAssessmentIdEvidenceFoldersHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetEvidenceFoldersByAssessmentResponseSchema,
})

export const getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdHandler =
  defineHandler({
    param: z.object({
      assessmentId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      controlSetId: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .min(1)
        .max(300),
      controlId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
    query: z.object({
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]*$/)
        .min(1)
        .max(1000)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetEvidenceFoldersByAssessmentControlResponseSchema,
  })

export const putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdHandler =
  defineHandler({
    param: z.object({
      assessmentId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
      controlSetId: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .min(1)
        .max(300),
      controlId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      controlStatus: z
        .enum(['UNDER_REVIEW', 'REVIEWED', 'INACTIVE'])
        .meta({ description: ' The status of the control. ' })
        .exactOptional(),
      commentBody: z
        .string()
        .regex(/^[\w\W\s\S]*$/)
        .max(500)
        .meta({ description: ' The comment body text for the control. ' })
        .exactOptional(),
    }),
    response: UpdateAssessmentControlResponseSchema,
  })

export const putAssessmentsAssessmentIdControlSetsControlSetIdStatusHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
    controlSetId: z.string().regex(/.*/).min(0).max(2048),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    status: z
      .enum(['ACTIVE', 'UNDER_REVIEW', 'REVIEWED'])
      .meta({ description: " The status of the control set that's being updated. " }),
    comment: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(350)
      .meta({ description: " The comment that's related to the status update. " }),
  }),
  response: UpdateAssessmentControlSetStatusResponseSchema,
})

export const putAssessmentsAssessmentIdStatusHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    status: z
      .enum(['ACTIVE', 'INACTIVE'])
      .meta({ description: ' The current status of the assessment. ' }),
  }),
  response: UpdateAssessmentStatusResponseSchema,
})

export const postAssessmentFrameworksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[^\\]*$/)
      .min(1)
      .max(300)
      .meta({ description: ' The name of the new custom framework. ' }),
    description: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .min(1)
      .max(1000)
      .meta({ description: ' An optional description for the new custom framework. ' })
      .exactOptional(),
    complianceType: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(100)
      .meta({
        description:
          ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
      })
      .exactOptional(),
    controlSets: z
      .array(CreateAssessmentFrameworkControlSetSchema)
      .min(1)
      .meta({ description: ' The control sets that are associated with the framework. ' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: ' The tags that are associated with the framework. ' })
      .exactOptional(),
  }),
  response: CreateAssessmentFrameworkResponseSchema,
})

export const getAssessmentFrameworksFrameworkIdHandler = defineHandler({
  param: z.object({
    frameworkId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAssessmentFrameworkResponseSchema,
})

export const putAssessmentFrameworksFrameworkIdHandler = defineHandler({
  param: z.object({
    frameworkId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[^\\]*$/)
      .min(1)
      .max(300)
      .meta({ description: ' The name of the framework to be updated. ' }),
    description: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .min(1)
      .max(1000)
      .meta({ description: ' The description of the updated framework. ' })
      .exactOptional(),
    complianceType: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(100)
      .meta({
        description:
          ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
      })
      .exactOptional(),
    controlSets: z
      .array(UpdateAssessmentFrameworkControlSetSchema)
      .min(1)
      .meta({ description: ' The control sets that are associated with the framework. ' }),
  }),
  response: UpdateAssessmentFrameworkResponseSchema,
})

export const deleteAssessmentFrameworksFrameworkIdHandler = defineHandler({
  param: z.object({
    frameworkId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAssessmentFrameworkResponseSchema,
})

export const postAssessmentFrameworksFrameworkIdShareRequestsHandler = defineHandler({
  param: z.object({
    frameworkId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    destinationAccount: z
      .string()
      .regex(/^[0-9]{12}$/)
      .length(12)
      .meta({ description: ' The Amazon Web Services account of the recipient. ' }),
    destinationRegion: z
      .string()
      .regex(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)
      .meta({ description: ' The Amazon Web Services Region of the recipient. ' }),
    comment: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(500)
      .meta({ description: ' An optional comment from the sender about the share request. ' })
      .exactOptional(),
  }),
  response: StartAssessmentFrameworkShareResponseSchema,
})

export const postControlsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[^\\]*$/)
      .min(1)
      .max(300)
      .meta({ description: ' The name of the control. ' }),
    description: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(1000)
      .meta({ description: ' The description of the control. ' })
      .exactOptional(),
    testingInformation: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(1000)
      .meta({ description: ' The steps to follow to determine if the control is satisfied. ' })
      .exactOptional(),
    actionPlanTitle: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(300)
      .meta({ description: ' The title of the action plan for remediating the control. ' })
      .exactOptional(),
    actionPlanInstructions: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(1000)
      .meta({
        description: " The recommended actions to carry out if the control isn't fulfilled. ",
      })
      .exactOptional(),
    controlMappingSources: z
      .array(CreateControlMappingSourceSchema)
      .min(1)
      .meta({ description: ' The data mapping sources for the control. ' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: ' The tags that are associated with the control. ' })
      .exactOptional(),
  }),
  response: CreateControlResponseSchema,
})

export const getControlsControlIdHandler = defineHandler({
  param: z.object({
    controlId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetControlResponseSchema,
})

export const putControlsControlIdHandler = defineHandler({
  param: z.object({
    controlId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[^\\]*$/)
      .min(1)
      .max(300)
      .meta({ description: ' The name of the updated control. ' }),
    description: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(1000)
      .meta({ description: ' The optional description of the control. ' })
      .exactOptional(),
    testingInformation: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(1000)
      .meta({
        description: ' The steps that you should follow to determine if the control is met. ',
      })
      .exactOptional(),
    actionPlanTitle: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(300)
      .meta({ description: ' The title of the action plan for remediating the control. ' })
      .exactOptional(),
    actionPlanInstructions: z
      .string()
      .regex(/^[\w\W\s\S]*$/)
      .max(1000)
      .meta({
        description: " The recommended actions to carry out if the control isn't fulfilled. ",
      })
      .exactOptional(),
    controlMappingSources: z
      .array(ControlMappingSourceSchema)
      .min(1)
      .meta({ description: ' The data mapping sources for the control. ' }),
  }),
  response: UpdateControlResponseSchema,
})

export const deleteControlsControlIdHandler = defineHandler({
  param: z.object({
    controlId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteControlResponseSchema,
})

export const deleteAssessmentFrameworkShareRequestsRequestIdRequestTypeHandler = defineHandler({
  param: z.object({
    requestId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  query: z.object({ requestType: z.enum(['SENT', 'RECEIVED']) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAssessmentFrameworkShareResponseSchema,
})

export const putAssessmentFrameworkShareRequestsRequestIdHandler = defineHandler({
  param: z.object({
    requestId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    requestType: z
      .enum(['SENT', 'RECEIVED'])
      .meta({
        description: 'Specifies whether the share request is a sent request or a received request.',
      }),
    action: z
      .enum(['ACCEPT', 'DECLINE', 'REVOKE'])
      .meta({ description: 'Specifies the update action for the share request.' }),
  }),
  response: UpdateAssessmentFrameworkShareResponseSchema,
})

export const postAccountDeregisterAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeregisterAccountResponseSchema,
})

export const postAccountDeregisterOrganizationAdminAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    adminAccountId: z
      .string()
      .regex(/^[0-9]{12}$/)
      .length(12)
      .meta({ description: ' The identifier for the administrator account. ' })
      .exactOptional(),
  }),
  response: DeregisterOrganizationAdminAccountResponseSchema,
})

export const getAccountStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAccountStatusResponseSchema,
})

export const getAccountOrganizationAdminAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetOrganizationAdminAccountResponseSchema,
})

export const postAccountRegisterAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    kmsKey: z
      .string()
      .regex(/^arn:.*:kms:.*|DEFAULT/)
      .min(7)
      .max(2048)
      .meta({ description: ' The KMS key details. ' })
      .exactOptional(),
    delegatedAdminAccount: z
      .string()
      .regex(/^[0-9]{12}$/)
      .length(12)
      .meta({ description: ' The delegated administrator account for Audit Manager. ' })
      .exactOptional(),
  }),
  response: RegisterAccountResponseSchema,
})

export const postAccountRegisterOrganizationAdminAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    adminAccountId: z
      .string()
      .regex(/^[0-9]{12}$/)
      .length(12)
      .meta({ description: ' The identifier for the delegated administrator account. ' }),
  }),
  response: RegisterOrganizationAdminAccountResponseSchema,
})

export const getDelegationsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDelegationsResponseSchema,
})

export const getInsightsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetInsightsResponseSchema,
})

export const getInsightsAssessmentsAssessmentIdHandler = defineHandler({
  param: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetInsightsByAssessmentResponseSchema,
})

export const getInsightsControlsByAssessmentControlDomainIdAssessmentIdHandler = defineHandler({
  query: z.object({
    controlDomainId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAssessmentControlInsightsByControlDomainResponseSchema,
})

export const getInsightsControlDomainsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListControlDomainInsightsResponseSchema,
})

export const getInsightsControlDomainsByAssessmentAssessmentIdHandler = defineHandler({
  query: z.object({
    assessmentId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListControlDomainInsightsByAssessmentResponseSchema,
})

export const getInsightsControlsControlDomainIdHandler = defineHandler({
  query: z.object({
    controlDomainId: z
      .string()
      .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
      .length(36),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListControlInsightsByControlDomainResponseSchema,
})

export const getServicesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetServicesInScopeResponseSchema,
})

export const getSettingsAttributeHandler = defineHandler({
  param: z.object({
    attribute: z.enum([
      'ALL',
      'IS_AWS_ORG_ENABLED',
      'SNS_TOPIC',
      'DEFAULT_ASSESSMENT_REPORTS_DESTINATION',
      'DEFAULT_PROCESS_OWNERS',
      'EVIDENCE_FINDER_ENABLEMENT',
      'DEREGISTRATION_POLICY',
    ]),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSettingsResponseSchema,
})

export const putSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    snsTopic: z
      .string()
      .regex(/^arn:.*:sns:.*|NONE/)
      .min(4)
      .max(2048)
      .meta({
        description:
          ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
      })
      .exactOptional(),
    defaultAssessmentReportsDestination: z
      .object({
        destinationType: z
          .intersection(
            AssessmentReportDestinationTypeSchema,
            z.any().meta({ description: ' The destination type, such as Amazon S3. ' }),
          )
          .exactOptional(),
        destination: z
          .intersection(
            S3UrlSchema,
            z.any().meta({ description: ' The destination of the assessment report. ' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' The location where Audit Manager saves assessment reports for the given assessment. ',
      })
      .exactOptional(),
    defaultProcessOwners: z
      .array(RoleSchema)
      .meta({ description: ' A list of the default audit owners. ' })
      .exactOptional(),
    kmsKey: z
      .string()
      .regex(/^arn:.*:kms:.*|DEFAULT/)
      .min(7)
      .max(2048)
      .meta({ description: ' The KMS key details. ' })
      .exactOptional(),
    evidenceFinderEnabled: z
      .boolean()
      .meta({
        description:
          '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
      })
      .exactOptional(),
    deregistrationPolicy: z
      .object({
        deleteResources: z
          .intersection(
            DeleteResourcesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
      })
      .exactOptional(),
  }),
  response: UpdateSettingsResponseSchema,
})

export const getAssessmentFrameworkShareRequestsRequestTypeHandler = defineHandler({
  query: z.object({
    requestType: z.enum(['SENT', 'RECEIVED']),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAssessmentFrameworkShareRequestsResponseSchema,
})

export const getAssessmentFrameworksFrameworkTypeHandler = defineHandler({
  query: z.object({
    frameworkType: z.enum(['Standard', 'Custom']),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAssessmentFrameworksResponseSchema,
})

export const getAssessmentReportsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAssessmentReportsResponseSchema,
})

export const postAssessmentReportsIntegrityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    s3RelativePath: z
      .string()
      .regex(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/)
      .min(1)
      .max(1024)
      .meta({
        description:
          ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
      }),
  }),
  response: ValidateAssessmentReportIntegrityResponseSchema,
})

export const getControlsControlTypeHandler = defineHandler({
  query: z.object({
    controlType: z.enum(['Standard', 'Custom']),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListControlsResponseSchema,
})

export const getDataSourceKeywordsSourceHandler = defineHandler({
  query: z.object({
    source: z.enum(['AWS_Cloudtrail', 'AWS_Config', 'AWS_Security_Hub', 'AWS_API_Call', 'MANUAL']),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListKeywordsForDataSourceResponseSchema,
})

export const getNotificationsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]*$/)
      .min(1)
      .max(1000)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .meta({ description: 'Max results in the page.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListNotificationsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:.*:auditmanager:.*/)
      .min(20)
      .max(2048),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:.*:auditmanager:.*/)
      .min(20)
      .max(2048),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: ' The tags that are associated with the resource. ' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:.*:auditmanager:.*/)
      .min(20)
      .max(2048),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
