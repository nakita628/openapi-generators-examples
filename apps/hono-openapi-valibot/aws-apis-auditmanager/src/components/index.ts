import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssociateAssessmentReportEvidenceFolderResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateAssessmentReportEvidenceFolderResponse' }),
)

export type AssociateAssessmentReportEvidenceFolderResponse = v.InferOutput<
  typeof AssociateAssessmentReportEvidenceFolderResponseSchema
>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const UUIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'UUID' }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const EvidenceIdsSchema = v.pipe(
  v.pipe(v.array(UUIDSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'EvidenceIds' }),
)

export type EvidenceIds = v.InferOutput<typeof EvidenceIdsSchema>

export const ErrorCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]{3}/), v.codePoints(3)),
  v.metadata({ ref: 'ErrorCode' }),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(300)),
  v.metadata({ ref: 'ErrorMessage' }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const AssessmentReportEvidenceErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evidenceId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The identifier for the evidence. ')),
        ]),
        errorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(v.any(), v.description(' The error code that was returned. ')),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description(' The error message that was returned. ')),
        ]),
      }),
    ),
    v.description(
      ' An error entity for assessment report evidence errors. This is used to provide more meaningful errors than a simple string message. ',
    ),
  ),
  v.metadata({ ref: 'AssessmentReportEvidenceError' }),
)

export type AssessmentReportEvidenceError = v.InferOutput<
  typeof AssessmentReportEvidenceErrorSchema
>

export const AssessmentReportEvidenceErrorsSchema = v.pipe(
  v.array(AssessmentReportEvidenceErrorSchema),
  v.metadata({ ref: 'AssessmentReportEvidenceErrors' }),
)

export type AssessmentReportEvidenceErrors = v.InferOutput<
  typeof AssessmentReportEvidenceErrorsSchema
>

export const BatchAssociateAssessmentReportEvidenceResponseSchema = v.pipe(
  v.partial(
    v.object({
      evidenceIds: v.intersect([
        EvidenceIdsSchema,
        v.pipe(v.any(), v.description(' The list of evidence identifiers. ')),
      ]),
      errors: v.intersect([
        AssessmentReportEvidenceErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of errors that the <code>BatchAssociateAssessmentReportEvidence</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchAssociateAssessmentReportEvidenceResponse' }),
)

export type BatchAssociateAssessmentReportEvidenceResponse = v.InferOutput<
  typeof BatchAssociateAssessmentReportEvidenceResponseSchema
>

export const AssessmentNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'AssessmentName' }),
)

export type AssessmentName = v.InferOutput<typeof AssessmentNameSchema>

export const DelegationStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'UNDER_REVIEW', 'COMPLETE']),
  v.metadata({ ref: 'DelegationStatus' }),
)

export type DelegationStatus = v.InferOutput<typeof DelegationStatusSchema>

export const IamArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:.*:iam:.*/), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'IamArn' }),
)

export type IamArn = v.InferOutput<typeof IamArnSchema>

export const RoleTypeSchema = v.pipe(
  v.picklist(['PROCESS_OWNER', 'RESOURCE_OWNER']),
  v.metadata({ ref: 'RoleType' }),
)

export type RoleType = v.InferOutput<typeof RoleTypeSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ControlSetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'ControlSetId' }),
)

export type ControlSetId = v.InferOutput<typeof ControlSetIdSchema>

export const DelegationCommentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(350)),
  v.metadata({ ref: 'DelegationComment' }),
)

export type DelegationComment = v.InferOutput<typeof DelegationCommentSchema>

export const CreatedBySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\s-_()\[\]]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'CreatedBy' }),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const DelegationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the delegation. ')),
        ]),
        assessmentName: v.intersect([
          AssessmentNameSchema,
          v.pipe(
            v.any(),
            v.description(" The name of the assessment that's associated with the delegation. "),
          ),
        ]),
        assessmentId: v.intersect([
          UUIDSchema,
          v.pipe(
            v.any(),
            v.description(
              " The identifier for the assessment that's associated with the delegation. ",
            ),
          ),
        ]),
        status: v.intersect([
          DelegationStatusSchema,
          v.pipe(v.any(), v.description(' The status of the delegation. ')),
        ]),
        roleArn: v.intersect([
          IamArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the IAM role. ')),
        ]),
        roleType: v.intersect([
          RoleTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
            ),
          ),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' Specifies when the delegation was created. ')),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' Specifies when the delegation was last updated. ')),
        ]),
        controlSetId: v.intersect([
          ControlSetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              " The identifier for the control set that's associated with the delegation. ",
            ),
          ),
        ]),
        comment: v.intersect([
          DelegationCommentSchema,
          v.pipe(v.any(), v.description(" The comment that's related to the delegation. ")),
        ]),
        createdBy: v.intersect([
          CreatedBySchema,
          v.pipe(v.any(), v.description(' The user or role that created the delegation. ')),
        ]),
      }),
    ),
    v.description(' The assignment of a control set to a delegate for review. '),
  ),
  v.metadata({ ref: 'Delegation' }),
)

export type Delegation = v.InferOutput<typeof DelegationSchema>

export const DelegationsSchema = v.pipe(
  v.array(DelegationSchema),
  v.metadata({ ref: 'Delegations' }),
)

export type Delegations = v.InferOutput<typeof DelegationsSchema>

export const CreateDelegationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comment: v.intersect([
          DelegationCommentSchema,
          v.pipe(v.any(), v.description(" A comment that's related to the delegation request. ")),
        ]),
        controlSetId: v.intersect([
          ControlSetIdSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the control set. ')),
        ]),
        roleArn: v.intersect([
          IamArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the IAM role. ')),
        ]),
        roleType: v.intersect([
          RoleTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      " A collection of attributes that's used to create a delegation for an assessment in Audit Manager. ",
    ),
  ),
  v.metadata({ ref: 'CreateDelegationRequest' }),
)

export type CreateDelegationRequest = v.InferOutput<typeof CreateDelegationRequestSchema>

export const BatchCreateDelegationByAssessmentErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createDelegationRequest: v.intersect([
          CreateDelegationRequestSchema,
          v.pipe(
            v.any(),
            v.description(' The API request to batch create delegations in Audit Manager. '),
          ),
        ]),
        errorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The error code that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
            ),
          ),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The error message that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' An error entity for the <code>BatchCreateDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
    ),
  ),
  v.metadata({ ref: 'BatchCreateDelegationByAssessmentError' }),
)

export type BatchCreateDelegationByAssessmentError = v.InferOutput<
  typeof BatchCreateDelegationByAssessmentErrorSchema
>

export const BatchCreateDelegationByAssessmentErrorsSchema = v.pipe(
  v.array(BatchCreateDelegationByAssessmentErrorSchema),
  v.metadata({ ref: 'BatchCreateDelegationByAssessmentErrors' }),
)

export type BatchCreateDelegationByAssessmentErrors = v.InferOutput<
  typeof BatchCreateDelegationByAssessmentErrorsSchema
>

export const BatchCreateDelegationByAssessmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      delegations: v.intersect([
        DelegationsSchema,
        v.pipe(
          v.any(),
          v.description(' The delegations that are associated with the assessment. '),
        ),
      ]),
      errors: v.intersect([
        BatchCreateDelegationByAssessmentErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of errors that the <code>BatchCreateDelegationByAssessment</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchCreateDelegationByAssessmentResponse' }),
)

export type BatchCreateDelegationByAssessmentResponse = v.InferOutput<
  typeof BatchCreateDelegationByAssessmentResponseSchema
>

export const BatchDeleteDelegationByAssessmentErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        delegationId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The identifier for the delegation. ')),
        ]),
        errorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The error code that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
            ),
          ),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The error message that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' An error entity for the <code>BatchDeleteDelegationByAssessment</code> API. This is used to provide more meaningful errors than a simple string message. ',
    ),
  ),
  v.metadata({ ref: 'BatchDeleteDelegationByAssessmentError' }),
)

export type BatchDeleteDelegationByAssessmentError = v.InferOutput<
  typeof BatchDeleteDelegationByAssessmentErrorSchema
>

export const BatchDeleteDelegationByAssessmentErrorsSchema = v.pipe(
  v.array(BatchDeleteDelegationByAssessmentErrorSchema),
  v.metadata({ ref: 'BatchDeleteDelegationByAssessmentErrors' }),
)

export type BatchDeleteDelegationByAssessmentErrors = v.InferOutput<
  typeof BatchDeleteDelegationByAssessmentErrorsSchema
>

export const BatchDeleteDelegationByAssessmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.intersect([
        BatchDeleteDelegationByAssessmentErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of errors that the <code>BatchDeleteDelegationByAssessment</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDeleteDelegationByAssessmentResponse' }),
)

export type BatchDeleteDelegationByAssessmentResponse = v.InferOutput<
  typeof BatchDeleteDelegationByAssessmentResponseSchema
>

export const BatchDisassociateAssessmentReportEvidenceResponseSchema = v.pipe(
  v.partial(
    v.object({
      evidenceIds: v.intersect([
        EvidenceIdsSchema,
        v.pipe(v.any(), v.description(' The identifier for the evidence. ')),
      ]),
      errors: v.intersect([
        AssessmentReportEvidenceErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of errors that the <code>BatchDisassociateAssessmentReportEvidence</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDisassociateAssessmentReportEvidenceResponse' }),
)

export type BatchDisassociateAssessmentReportEvidenceResponse = v.InferOutput<
  typeof BatchDisassociateAssessmentReportEvidenceResponseSchema
>

export const S3UrlSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'S3Url' }),
)

export type S3Url = v.InferOutput<typeof S3UrlSchema>

export const ManualEvidenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        s3ResourcePath: v.intersect([
          S3UrlSchema,
          v.pipe(
            v.any(),
            v.description(' The Amazon S3 URL that points to a manual evidence object. '),
          ),
        ]),
      }),
    ),
    v.description(" Evidence that's uploaded to Audit Manager manually. "),
  ),
  v.metadata({ ref: 'ManualEvidence' }),
)

export type ManualEvidence = v.InferOutput<typeof ManualEvidenceSchema>

export const BatchImportEvidenceToAssessmentControlErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        manualEvidence: v.intersect([
          ManualEvidenceSchema,
          v.pipe(
            v.any(),
            v.description(
              " Manual evidence that can't be collected automatically by Audit Manager. ",
            ),
          ),
        ]),
        errorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The error code that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
            ),
          ),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The error message that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' An error entity for the <code>BatchImportEvidenceToAssessmentControl</code> API. This is used to provide more meaningful errors than a simple string message. ',
    ),
  ),
  v.metadata({ ref: 'BatchImportEvidenceToAssessmentControlError' }),
)

export type BatchImportEvidenceToAssessmentControlError = v.InferOutput<
  typeof BatchImportEvidenceToAssessmentControlErrorSchema
>

export const BatchImportEvidenceToAssessmentControlErrorsSchema = v.pipe(
  v.array(BatchImportEvidenceToAssessmentControlErrorSchema),
  v.metadata({ ref: 'BatchImportEvidenceToAssessmentControlErrors' }),
)

export type BatchImportEvidenceToAssessmentControlErrors = v.InferOutput<
  typeof BatchImportEvidenceToAssessmentControlErrorsSchema
>

export const BatchImportEvidenceToAssessmentControlResponseSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.intersect([
        BatchImportEvidenceToAssessmentControlErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of errors that the <code>BatchImportEvidenceToAssessmentControl</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchImportEvidenceToAssessmentControlResponse' }),
)

export type BatchImportEvidenceToAssessmentControlResponse = v.InferOutput<
  typeof BatchImportEvidenceToAssessmentControlResponseSchema
>

export const AuditManagerArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:.*:auditmanager:.*/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'AuditManagerArn' }),
)

export type AuditManagerArn = v.InferOutput<typeof AuditManagerArnSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const EmailAddressSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.*@.*$/), v.minCodePoints(1), v.maxCodePoints(320)),
  v.metadata({ ref: 'EmailAddress' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const AccountNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\u0020-\u007E]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'AccountName' }),
)

export type AccountName = v.InferOutput<typeof AccountNameSchema>

export const AWSAccountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description(' The identifier for the Amazon Web Services account. ')),
        ]),
        emailAddress: v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              " The email address that's associated with the Amazon Web Services account. ",
            ),
          ),
        ]),
        name: v.intersect([
          AccountNameSchema,
          v.pipe(v.any(), v.description(' The name of the Amazon Web Services account. ')),
        ]),
      }),
    ),
    v.description(
      ' The wrapper of Amazon Web Services account details, such as account ID or email address. ',
    ),
  ),
  v.metadata({ ref: 'AWSAccount' }),
)

export type AWSAccount = v.InferOutput<typeof AWSAccountSchema>

export const AssessmentDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'AssessmentDescription' }),
)

export type AssessmentDescription = v.InferOutput<typeof AssessmentDescriptionSchema>

export const ComplianceTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(100)),
  v.metadata({ ref: 'ComplianceType' }),
)

export type ComplianceType = v.InferOutput<typeof ComplianceTypeSchema>

export const AssessmentStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE']),
  v.metadata({ ref: 'AssessmentStatus' }),
)

export type AssessmentStatus = v.InferOutput<typeof AssessmentStatusSchema>

export const AssessmentReportDestinationTypeSchema = v.pipe(
  v.literal('S3'),
  v.metadata({ ref: 'AssessmentReportDestinationType' }),
)

export type AssessmentReportDestinationType = v.InferOutput<
  typeof AssessmentReportDestinationTypeSchema
>

export const AssessmentReportsDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationType: v.intersect([
          AssessmentReportDestinationTypeSchema,
          v.pipe(v.any(), v.description(' The destination type, such as Amazon S3. ')),
        ]),
        destination: v.intersect([
          S3UrlSchema,
          v.pipe(v.any(), v.description(' The destination of the assessment report. ')),
        ]),
      }),
    ),
    v.description(
      ' The location where Audit Manager saves assessment reports for the given assessment. ',
    ),
  ),
  v.metadata({ ref: 'AssessmentReportsDestination' }),
)

export type AssessmentReportsDestination = v.InferOutput<typeof AssessmentReportsDestinationSchema>

export const AWSAccountsSchema = v.pipe(
  v.array(AWSAccountSchema),
  v.metadata({ ref: 'AWSAccounts' }),
)

export type AWSAccounts = v.InferOutput<typeof AWSAccountsSchema>

export const AWSServiceNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-\s().]+$/), v.minCodePoints(1), v.maxCodePoints(40)),
  v.metadata({ ref: 'AWSServiceName' }),
)

export type AWSServiceName = v.InferOutput<typeof AWSServiceNameSchema>

export const AWSServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serviceName: v.intersect([
          AWSServiceNameSchema,
          v.pipe(v.any(), v.description(' The name of the Amazon Web Service. ')),
        ]),
      }),
    ),
    v.description(
      '<p> An Amazon Web Service such as Amazon S3 or CloudTrail. </p> <p>For an example of how to find an Amazon Web Service name and how to define it in your assessment scope, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_2">Finding an Amazon Web Service name to use in your assessment scope</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_GetServicesInScope.html#API_GetServicesInScope_Example_3">Defining an Amazon Web Service name in your assessment scope</a> </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'AWSService' }),
)

export type AWSService = v.InferOutput<typeof AWSServiceSchema>

export const AWSServicesSchema = v.pipe(
  v.array(AWSServiceSchema),
  v.metadata({ ref: 'AWSServices' }),
)

export type AWSServices = v.InferOutput<typeof AWSServicesSchema>

export const ScopeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        awsAccounts: v.intersect([
          AWSAccountsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
            ),
          ),
        ]),
        awsServices: v.intersect([
          AWSServicesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Web Services services that are included in the scope of the assessment. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
    ),
  ),
  v.metadata({ ref: 'Scope' }),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const RoleSchema = v.pipe(
  v.pipe(
    v.object({
      roleType: v.intersect([
        RoleTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The type of customer persona. </p> <note> <p>In <code>CreateAssessment</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>. </p> <p>In <code>UpdateSettings</code>, <code>roleType</code> can only be <code>PROCESS_OWNER</code>.</p> <p>In <code>BatchCreateDelegationByAssessment</code>, <code>roleType</code> can only be <code>RESOURCE_OWNER</code>.</p> </note>',
          ),
        ),
      ]),
      roleArn: v.intersect([
        IamArnSchema,
        v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the IAM role. ')),
      ]),
    }),
    v.description(
      ' The wrapper that contains the Audit Manager role information of the current user. This includes the role type and IAM Amazon Resource Name (ARN). ',
    ),
  ),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RolesSchema = v.pipe(v.array(RoleSchema), v.metadata({ ref: 'Roles' }))

export type Roles = v.InferOutput<typeof RolesSchema>

export const AssessmentMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          AssessmentNameSchema,
          v.pipe(v.any(), v.description(' The name of the assessment. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the assessment. ')),
        ]),
        description: v.intersect([
          AssessmentDescriptionSchema,
          v.pipe(v.any(), v.description(' The description of the assessment. ')),
        ]),
        complianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              " The name of the compliance standard that's related to the assessment, such as PCI-DSS. ",
            ),
          ),
        ]),
        status: v.intersect([
          AssessmentStatusSchema,
          v.pipe(v.any(), v.description(' The overall status of the assessment. ')),
        ]),
        assessmentReportsDestination: v.intersect([
          AssessmentReportsDestinationSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The destination that evidence reports are stored in for the assessment. ',
            ),
          ),
        ]),
        scope: v.intersect([
          ScopeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The wrapper of Amazon Web Services accounts and services that are in scope for the assessment. ',
            ),
          ),
        ]),
        roles: v.intersect([
          RolesSchema,
          v.pipe(v.any(), v.description(' The roles that are associated with the assessment. ')),
        ]),
        delegations: v.intersect([
          DelegationsSchema,
          v.pipe(
            v.any(),
            v.description(' The delegations that are associated with the assessment. '),
          ),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' Specifies when the assessment was created. ')),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time of the most recent update. ')),
        ]),
      }),
    ),
    v.description(" The metadata that's associated with the specified assessment. "),
  ),
  v.metadata({ ref: 'AssessmentMetadata' }),
)

export type AssessmentMetadata = v.InferOutput<typeof AssessmentMetadataSchema>

export const AssessmentFrameworkDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'AssessmentFrameworkDescription' }),
)

export type AssessmentFrameworkDescription = v.InferOutput<
  typeof AssessmentFrameworkDescriptionSchema
>

export const FilenameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w,\s-]+\.[A-Za-z]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'Filename' }),
)

export type Filename = v.InferOutput<typeof FilenameSchema>

export const FrameworkMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          AssessmentNameSchema,
          v.pipe(v.any(), v.description(' The name of the framework. ')),
        ]),
        description: v.intersect([
          AssessmentFrameworkDescriptionSchema,
          v.pipe(v.any(), v.description(' The description of the framework. ')),
        ]),
        logo: v.intersect([
          FilenameSchema,
          v.pipe(v.any(), v.description(" The logo that's associated with the framework. ")),
        ]),
        complianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              " The compliance standard that's associated with the framework. For example, this could be PCI DSS or HIPAA. ",
            ),
          ),
        ]),
      }),
    ),
    v.description(' The metadata of a framework, such as the name, ID, or description. '),
  ),
  v.metadata({ ref: 'FrameworkMetadata' }),
)

export type FrameworkMetadata = v.InferOutput<typeof FrameworkMetadataSchema>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const ControlSetStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'UNDER_REVIEW', 'REVIEWED']),
  v.metadata({ ref: 'ControlSetStatus' }),
)

export type ControlSetStatus = v.InferOutput<typeof ControlSetStatusSchema>

export const ControlNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'ControlName' }),
)

export type ControlName = v.InferOutput<typeof ControlNameSchema>

export const ControlDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ControlDescription' }),
)

export type ControlDescription = v.InferOutput<typeof ControlDescriptionSchema>

export const ControlStatusSchema = v.pipe(
  v.picklist(['UNDER_REVIEW', 'REVIEWED', 'INACTIVE']),
  v.metadata({ ref: 'ControlStatus' }),
)

export type ControlStatus = v.InferOutput<typeof ControlStatusSchema>

export const ControlResponseSchema = v.pipe(
  v.picklist(['MANUAL', 'AUTOMATE', 'DEFER', 'IGNORE']),
  v.metadata({ ref: 'ControlResponse' }),
)

export type ControlResponse = v.InferOutput<typeof ControlResponseSchema>

export const UsernameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9-_()\s\+=,.@]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'Username' }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const ControlCommentBodySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(500)),
  v.metadata({ ref: 'ControlCommentBody' }),
)

export type ControlCommentBody = v.InferOutput<typeof ControlCommentBodySchema>

export const ControlCommentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authorName: v.intersect([
          UsernameSchema,
          v.pipe(v.any(), v.description(' The name of the user who authored the comment. ')),
        ]),
        commentBody: v.intersect([
          ControlCommentBodySchema,
          v.pipe(v.any(), v.description(' The body text of a control comment. ')),
        ]),
        postedDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the comment was posted. ')),
        ]),
      }),
    ),
    v.description(
      " A comment that's posted by a user on a control. This includes the author's name, the comment text, and a timestamp. ",
    ),
  ),
  v.metadata({ ref: 'ControlComment' }),
)

export type ControlComment = v.InferOutput<typeof ControlCommentSchema>

export const ControlCommentsSchema = v.pipe(
  v.array(ControlCommentSchema),
  v.metadata({ ref: 'ControlComments' }),
)

export type ControlComments = v.InferOutput<typeof ControlCommentsSchema>

export const EvidenceSourcesSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.metadata({ ref: 'EvidenceSources' }),
)

export type EvidenceSources = v.InferOutput<typeof EvidenceSourcesSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const AssessmentControlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The identifier for the control. ')),
        ]),
        name: v.intersect([
          ControlNameSchema,
          v.pipe(v.any(), v.description(' The name of the control. ')),
        ]),
        description: v.intersect([
          ControlDescriptionSchema,
          v.pipe(v.any(), v.description(' The description of the control. ')),
        ]),
        status: v.intersect([
          ControlStatusSchema,
          v.pipe(v.any(), v.description(' The status of the control. ')),
        ]),
        response: v.intersect([
          ControlResponseSchema,
          v.pipe(v.any(), v.description(' The response of the control. ')),
        ]),
        comments: v.intersect([
          ControlCommentsSchema,
          v.pipe(v.any(), v.description(" The list of comments that's attached to the control. ")),
        ]),
        evidenceSources: v.intersect([
          EvidenceSourcesSchema,
          v.pipe(v.any(), v.description(' The list of data sources for the evidence. ')),
        ]),
        evidenceCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(" The amount of evidence that's collected for the control. "),
          ),
        ]),
        assessmentReportEvidenceCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description(' The amount of evidence in the assessment report. ')),
        ]),
      }),
    ),
    v.description(
      ' The control entity that represents a standard control or a custom control in an Audit Manager assessment. ',
    ),
  ),
  v.metadata({ ref: 'AssessmentControl' }),
)

export type AssessmentControl = v.InferOutput<typeof AssessmentControlSchema>

export const AssessmentControlsSchema = v.pipe(
  v.array(AssessmentControlSchema),
  v.metadata({ ref: 'AssessmentControls' }),
)

export type AssessmentControls = v.InferOutput<typeof AssessmentControlsSchema>

export const AssessmentControlSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          ControlSetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The identifier of the control set in the assessment. This is the control set name in a plain string format. ',
            ),
          ),
        ]),
        description: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description(' The description for the control set. ')),
        ]),
        status: v.intersect([
          ControlSetStatusSchema,
          v.pipe(v.any(), v.description(' The current status of the control set. ')),
        ]),
        roles: v.intersect([
          RolesSchema,
          v.pipe(v.any(), v.description(' The roles that are associated with the control set. ')),
        ]),
        controls: v.intersect([
          AssessmentControlsSchema,
          v.pipe(
            v.any(),
            v.description(" The list of controls that's contained with the control set. "),
          ),
        ]),
        delegations: v.intersect([
          DelegationsSchema,
          v.pipe(
            v.any(),
            v.description(' The delegations that are associated with the control set. '),
          ),
        ]),
        systemEvidenceCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The total number of evidence objects that are retrieved automatically for the control set. ',
            ),
          ),
        ]),
        manualEvidenceCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The total number of evidence objects that are uploaded manually to the control set. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Represents a set of controls in an Audit Manager assessment. '),
  ),
  v.metadata({ ref: 'AssessmentControlSet' }),
)

export type AssessmentControlSet = v.InferOutput<typeof AssessmentControlSetSchema>

export const AssessmentControlSetsSchema = v.pipe(
  v.array(AssessmentControlSetSchema),
  v.metadata({ ref: 'AssessmentControlSets' }),
)

export type AssessmentControlSets = v.InferOutput<typeof AssessmentControlSetsSchema>

export const AssessmentFrameworkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the framework. ')),
        ]),
        arn: v.intersect([
          AuditManagerArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the framework. ')),
        ]),
        metadata: FrameworkMetadataSchema,
        controlSets: v.intersect([
          AssessmentControlSetsSchema,
          v.pipe(
            v.any(),
            v.description(' The control sets that are associated with the framework. '),
          ),
        ]),
      }),
    ),
    v.description(
      ' The file used to structure and automate Audit Manager assessments for a given compliance standard. ',
    ),
  ),
  v.metadata({ ref: 'AssessmentFramework' }),
)

export type AssessmentFramework = v.InferOutput<typeof AssessmentFrameworkSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.{0,255}/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const AssessmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arn: v.intersect([
          AuditManagerArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the assessment. ')),
        ]),
        awsAccount: v.intersect([
          AWSAccountSchema,
          v.pipe(
            v.any(),
            v.description(
              " The Amazon Web Services account that's associated with the assessment. ",
            ),
          ),
        ]),
        metadata: v.intersect([
          AssessmentMetadataSchema,
          v.pipe(v.any(), v.description(' The metadata for the assessment. ')),
        ]),
        framework: v.intersect([
          AssessmentFrameworkSchema,
          v.pipe(v.any(), v.description(' The framework that the assessment was created from. ')),
        ]),
        tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description(' The tags that are associated with the assessment. ')),
        ]),
      }),
    ),
    v.description(
      ' An entity that defines the scope of audit evidence collected by Audit Manager. An Audit Manager assessment is an implementation of an Audit Manager framework. ',
    ),
  ),
  v.metadata({ ref: 'Assessment' }),
)

export type Assessment = v.InferOutput<typeof AssessmentSchema>

export const CreateAssessmentResponseSchema = v.pipe(
  v.partial(v.object({ assessment: AssessmentSchema })),
  v.metadata({ ref: 'CreateAssessmentResponse' }),
)

export type CreateAssessmentResponse = v.InferOutput<typeof CreateAssessmentResponseSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const FrameworkNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'FrameworkName' }),
)

export type FrameworkName = v.InferOutput<typeof FrameworkNameSchema>

export const FrameworkTypeSchema = v.pipe(
  v.picklist(['Standard', 'Custom']),
  v.metadata({ ref: 'FrameworkType' }),
)

export type FrameworkType = v.InferOutput<typeof FrameworkTypeSchema>

export const FrameworkDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'FrameworkDescription' }),
)

export type FrameworkDescription = v.InferOutput<typeof FrameworkDescriptionSchema>

export const ControlSourcesSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z_0-9-\s.,]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ControlSources' }),
)

export type ControlSources = v.InferOutput<typeof ControlSourcesSchema>

export const ControlSetNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\\\_]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'ControlSetName' }),
)

export type ControlSetName = v.InferOutput<typeof ControlSetNameSchema>

export const ControlTypeSchema = v.pipe(
  v.picklist(['Standard', 'Custom']),
  v.metadata({ ref: 'ControlType' }),
)

export type ControlType = v.InferOutput<typeof ControlTypeSchema>

export const TestingInformationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'TestingInformation' }),
)

export type TestingInformation = v.InferOutput<typeof TestingInformationSchema>

export const ActionPlanTitleSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(300)),
  v.metadata({ ref: 'ActionPlanTitle' }),
)

export type ActionPlanTitle = v.InferOutput<typeof ActionPlanTitleSchema>

export const ActionPlanInstructionsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ActionPlanInstructions' }),
)

export type ActionPlanInstructions = v.InferOutput<typeof ActionPlanInstructionsSchema>

export const SourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'SourceName' }),
)

export type SourceName = v.InferOutput<typeof SourceNameSchema>

export const SourceDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'SourceDescription' }),
)

export type SourceDescription = v.InferOutput<typeof SourceDescriptionSchema>

export const SourceSetUpOptionSchema = v.pipe(
  v.picklist(['System_Controls_Mapping', 'Procedural_Controls_Mapping']),
  v.metadata({ ref: 'SourceSetUpOption' }),
)

export type SourceSetUpOption = v.InferOutput<typeof SourceSetUpOptionSchema>

export const SourceTypeSchema = v.pipe(
  v.picklist(['AWS_Cloudtrail', 'AWS_Config', 'AWS_Security_Hub', 'AWS_API_Call', 'MANUAL']),
  v.metadata({ ref: 'SourceType' }),
)

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const KeywordInputTypeSchema = v.pipe(
  v.literal('SELECT_FROM_LIST'),
  v.metadata({ ref: 'KeywordInputType' }),
)

export type KeywordInputType = v.InferOutput<typeof KeywordInputTypeSchema>

export const KeywordValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z_0-9-\s().]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'KeywordValue' }),
)

export type KeywordValue = v.InferOutput<typeof KeywordValueSchema>

export const SourceKeywordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        keywordInputType: v.intersect([
          KeywordInputTypeSchema,
          v.pipe(v.any(), v.description(' The input method for the keyword. ')),
        ]),
        keywordValue: v.intersect([
          KeywordValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The value of the keyword that\'s used when mapping a control data source. For example, this can be a CloudTrail event name, a rule name for Config, a Security Hub control, or the name of an Amazon Web Services API call. </p> <p>If you’re mapping a data source to a rule in Config, the <code>keywordValue</code> that you specify depends on the type of rule:</p> <ul> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html">managed rules</a>, you can use the rule identifier as the <code>keywordValue</code>. You can find the rule identifier from the <a href="https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html">list of Config managed rules</a>.</p> <ul> <li> <p>Managed rule name: <a href="https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-acl-prohibited.html">s3-bucket-acl-prohibited</a> </p> <p> <code>keywordValue</code>: <code>S3_BUCKET_ACL_PROHIBITED</code> </p> </li> </ul> </li> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html">custom rules</a>, you form the <code>keywordValue</code> by adding the <code>Custom_</code> prefix to the rule name. This prefix distinguishes the rule from a managed rule.</p> <ul> <li> <p>Custom rule name: my-custom-config-rule</p> <p> <code>keywordValue</code>: <code>Custom_my-custom-config-rule</code> </p> </li> </ul> </li> <li> <p>For <a href="https://docs.aws.amazon.com/config/latest/developerguide/service-linked-awsconfig-rules.html">service-linked rules</a>, you form the <code>keywordValue</code> by adding the <code>Custom_</code> prefix to the rule name. In addition, you remove the suffix ID that appears at the end of the rule name.</p> <ul> <li> <p>Service-linked rule name: CustomRuleForAccount-conformance-pack-szsm1uv0w</p> <p> <code>keywordValue</code>: <code>Custom_CustomRuleForAccount-conformance-pack</code> </p> </li> <li> <p>Service-linked rule name: OrgConfigRule-s3-bucket-versioning-enabled-dbgzf8ba</p> <p> <code>keywordValue</code>: <code>Custom_OrgConfigRule-s3-bucket-versioning-enabled</code> </p> </li> </ul> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> The keyword to search for in CloudTrail logs, Config rules, Security Hub checks, and Amazon Web Services API names. </p> <p> To learn more about the supported keywords that you can use when mapping a control data source, see the following pages in the <i>Audit Manager User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-ash.html">Config rules supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-config.html">Security Hub controls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-api.html">API calls supported by Audit Manager</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/control-data-sources-cloudtrail.html">CloudTrail event names supported by Audit Manager</a> </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'SourceKeyword' }),
)

export type SourceKeyword = v.InferOutput<typeof SourceKeywordSchema>

export const SourceFrequencySchema = v.pipe(
  v.picklist(['DAILY', 'WEEKLY', 'MONTHLY']),
  v.metadata({ ref: 'SourceFrequency' }),
)

export type SourceFrequency = v.InferOutput<typeof SourceFrequencySchema>

export const TroubleshootingTextSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'TroubleshootingText' }),
)

export type TroubleshootingText = v.InferOutput<typeof TroubleshootingTextSchema>

export const ControlMappingSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sourceId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the source. ')),
        ]),
        sourceName: v.intersect([
          SourceNameSchema,
          v.pipe(v.any(), v.description(' The name of the source. ')),
        ]),
        sourceDescription: v.intersect([
          SourceDescriptionSchema,
          v.pipe(v.any(), v.description(' The description of the source. ')),
        ]),
        sourceSetUpOption: v.intersect([
          SourceSetUpOptionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The setup option for the data source. This option reflects if the evidence collection is automated or manual. ',
            ),
          ),
        ]),
        sourceType: v.intersect([
          SourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(' Specifies one of the five data source types for evidence collection. '),
          ),
        ]),
        sourceKeyword: SourceKeywordSchema,
        sourceFrequency: v.intersect([
          SourceFrequencySchema,
          v.pipe(
            v.any(),
            v.description(' The frequency of evidence collection for the control mapping source. '),
          ),
        ]),
        troubleshootingText: v.intersect([
          TroubleshootingTextSchema,
          v.pipe(v.any(), v.description(' The instructions for troubleshooting the control. ')),
        ]),
      }),
    ),
    v.description(
      ' The data source that determines where Audit Manager collects evidence from for the control. ',
    ),
  ),
  v.metadata({ ref: 'ControlMappingSource' }),
)

export type ControlMappingSource = v.InferOutput<typeof ControlMappingSourceSchema>

export const ControlMappingSourcesSchema = v.pipe(
  v.pipe(v.array(ControlMappingSourceSchema), v.minLength(1)),
  v.metadata({ ref: 'ControlMappingSources' }),
)

export type ControlMappingSources = v.InferOutput<typeof ControlMappingSourcesSchema>

export const LastUpdatedBySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\s-_()\[\]]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'LastUpdatedBy' }),
)

export type LastUpdatedBy = v.InferOutput<typeof LastUpdatedBySchema>

export const ControlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arn: v.intersect([
          AuditManagerArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the control. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the control. ')),
        ]),
        type: v.intersect([
          ControlTypeSchema,
          v.pipe(
            v.any(),
            v.description(' The type of control, such as a custom control or a standard control. '),
          ),
        ]),
        name: v.intersect([
          ControlNameSchema,
          v.pipe(v.any(), v.description(' The name of the control. ')),
        ]),
        description: v.intersect([
          ControlDescriptionSchema,
          v.pipe(v.any(), v.description(' The description of the control. ')),
        ]),
        testingInformation: v.intersect([
          TestingInformationSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The steps that you should follow to determine if the control has been satisfied. ',
            ),
          ),
        ]),
        actionPlanTitle: v.intersect([
          ActionPlanTitleSchema,
          v.pipe(
            v.any(),
            v.description(' The title of the action plan for remediating the control. '),
          ),
        ]),
        actionPlanInstructions: v.intersect([
          ActionPlanInstructionsSchema,
          v.pipe(
            v.any(),
            v.description(" The recommended actions to carry out if the control isn't fulfilled. "),
          ),
        ]),
        controlSources: v.intersect([
          ControlSourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The data source types that determine where Audit Manager collects evidence from for the control. ',
            ),
          ),
        ]),
        controlMappingSources: v.intersect([
          ControlMappingSourcesSchema,
          v.pipe(v.any(), v.description(' The data mapping sources for the control. ')),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the control was created. ')),
        ]),
        lastUpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the control was most recently updated. ')),
        ]),
        createdBy: v.intersect([
          CreatedBySchema,
          v.pipe(v.any(), v.description(' The user or role that created the control. ')),
        ]),
        lastUpdatedBy: v.intersect([
          LastUpdatedBySchema,
          v.pipe(
            v.any(),
            v.description(' The user or role that most recently updated the control. '),
          ),
        ]),
        tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description(' The tags associated with the control. ')),
        ]),
      }),
    ),
    v.description(' A control in Audit Manager. '),
  ),
  v.metadata({ ref: 'Control' }),
)

export type Control = v.InferOutput<typeof ControlSchema>

export const ControlsSchema = v.pipe(
  v.pipe(v.array(ControlSchema), v.minLength(1)),
  v.metadata({ ref: 'Controls' }),
)

export type Controls = v.InferOutput<typeof ControlsSchema>

export const ControlSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          UUIDSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The identifier of the control set in the assessment. This is the control set name in a plain string format. ',
            ),
          ),
        ]),
        name: v.intersect([
          ControlSetNameSchema,
          v.pipe(v.any(), v.description(' The name of the control set. ')),
        ]),
        controls: v.intersect([
          ControlsSchema,
          v.pipe(v.any(), v.description(' The list of controls within the control set. ')),
        ]),
      }),
    ),
    v.description(' A set of controls in Audit Manager. '),
  ),
  v.metadata({ ref: 'ControlSet' }),
)

export type ControlSet = v.InferOutput<typeof ControlSetSchema>

export const ControlSetsSchema = v.pipe(
  v.pipe(v.array(ControlSetSchema), v.minLength(1)),
  v.metadata({ ref: 'ControlSets' }),
)

export type ControlSets = v.InferOutput<typeof ControlSetsSchema>

export const FrameworkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arn: v.intersect([
          AuditManagerArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the framework. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the framework. ')),
        ]),
        name: v.intersect([
          FrameworkNameSchema,
          v.pipe(v.any(), v.description(' The name of the framework. ')),
        ]),
        type: v.intersect([
          FrameworkTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The framework type, such as a custom framework or a standard framework. ',
            ),
          ),
        ]),
        complianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            ),
          ),
        ]),
        description: v.intersect([
          FrameworkDescriptionSchema,
          v.pipe(v.any(), v.description(' The description of the framework. ')),
        ]),
        logo: v.intersect([
          FilenameSchema,
          v.pipe(v.any(), v.description(" The logo that's associated with the framework. ")),
        ]),
        controlSources: v.intersect([
          ControlSourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The sources that Audit Manager collects evidence from for the control. ',
            ),
          ),
        ]),
        controlSets: v.intersect([
          ControlSetsSchema,
          v.pipe(
            v.any(),
            v.description(' The control sets that are associated with the framework. '),
          ),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the framework was created. ')),
        ]),
        lastUpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(' The time when the framework was most recently updated. '),
          ),
        ]),
        createdBy: v.intersect([
          CreatedBySchema,
          v.pipe(v.any(), v.description(' The user or role that created the framework. ')),
        ]),
        lastUpdatedBy: v.intersect([
          LastUpdatedBySchema,
          v.pipe(
            v.any(),
            v.description(' The user or role that most recently updated the framework. '),
          ),
        ]),
        tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description(' The tags that are associated with the framework. ')),
        ]),
      }),
    ),
    v.description(
      " The file that's used to structure and automate Audit Manager assessments for a given compliance standard. ",
    ),
  ),
  v.metadata({ ref: 'Framework' }),
)

export type Framework = v.InferOutput<typeof FrameworkSchema>

export const CreateAssessmentFrameworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      framework: v.intersect([
        FrameworkSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the new framework that the <code>CreateAssessmentFramework</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAssessmentFrameworkResponse' }),
)

export type CreateAssessmentFrameworkResponse = v.InferOutput<
  typeof CreateAssessmentFrameworkResponseSchema
>

export const CreateAssessmentFrameworkControlSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description(' The unique identifier of the control. ')),
      ]),
    }),
    v.description(
      ' The control entity attributes that uniquely identify an existing control to be added to a framework in Audit Manager. ',
    ),
  ),
  v.metadata({ ref: 'CreateAssessmentFrameworkControl' }),
)

export type CreateAssessmentFrameworkControl = v.InferOutput<
  typeof CreateAssessmentFrameworkControlSchema
>

export const CreateAssessmentFrameworkControlsSchema = v.pipe(
  v.pipe(v.array(CreateAssessmentFrameworkControlSchema), v.minLength(1)),
  v.metadata({ ref: 'CreateAssessmentFrameworkControls' }),
)

export type CreateAssessmentFrameworkControls = v.InferOutput<
  typeof CreateAssessmentFrameworkControlsSchema
>

export const CreateAssessmentFrameworkControlSetSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        ControlSetNameSchema,
        v.pipe(v.any(), v.description(' The name of the control set. ')),
      ]),
      controls: v.optional(
        v.intersect([
          CreateAssessmentFrameworkControlsSchema,
          v.pipe(
            v.any(),
            v.description(
              " The list of controls within the control set. This doesn't contain the control set ID. ",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
    ),
  ),
  v.metadata({ ref: 'CreateAssessmentFrameworkControlSet' }),
)

export type CreateAssessmentFrameworkControlSet = v.InferOutput<
  typeof CreateAssessmentFrameworkControlSetSchema
>

export const AssessmentReportNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_\.]+$/), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'AssessmentReportName' }),
)

export type AssessmentReportName = v.InferOutput<typeof AssessmentReportNameSchema>

export const AssessmentReportDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'AssessmentReportDescription' }),
)

export type AssessmentReportDescription = v.InferOutput<typeof AssessmentReportDescriptionSchema>

export const AssessmentReportStatusSchema = v.pipe(
  v.picklist(['COMPLETE', 'IN_PROGRESS', 'FAILED']),
  v.metadata({ ref: 'AssessmentReportStatus' }),
)

export type AssessmentReportStatus = v.InferOutput<typeof AssessmentReportStatusSchema>

export const AssessmentReportSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the assessment report. ')),
        ]),
        name: v.intersect([
          AssessmentReportNameSchema,
          v.pipe(v.any(), v.description(" The name that's given to the assessment report. ")),
        ]),
        description: v.intersect([
          AssessmentReportDescriptionSchema,
          v.pipe(v.any(), v.description(' The description of the specified assessment report. ')),
        ]),
        awsAccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(' The identifier for the specified Amazon Web Services account. '),
          ),
        ]),
        assessmentId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The identifier for the specified assessment. ')),
        ]),
        assessmentName: v.intersect([
          AssessmentNameSchema,
          v.pipe(v.any(), v.description(' The name of the associated assessment. ')),
        ]),
        author: v.intersect([
          UsernameSchema,
          v.pipe(
            v.any(),
            v.description(' The name of the user who created the assessment report. '),
          ),
        ]),
        status: v.intersect([
          AssessmentReportStatusSchema,
          v.pipe(
            v.any(),
            v.description(' The current status of the specified assessment report. '),
          ),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' Specifies when the assessment report was created. ')),
        ]),
      }),
    ),
    v.description(
      " A finalized document that's generated from an Audit Manager assessment. These reports summarize the relevant evidence that was collected for your audit, and link to the relevant evidence folders. These evidence folders are named and organized according to the controls that are specified in your assessment. ",
    ),
  ),
  v.metadata({ ref: 'AssessmentReport' }),
)

export type AssessmentReport = v.InferOutput<typeof AssessmentReportSchema>

export const CreateAssessmentReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      assessmentReport: v.intersect([
        AssessmentReportSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The new assessment report that the <code>CreateAssessmentReport</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAssessmentReportResponse' }),
)

export type CreateAssessmentReportResponse = v.InferOutput<
  typeof CreateAssessmentReportResponseSchema
>

export const CreateControlResponseSchema = v.pipe(
  v.partial(
    v.object({
      control: v.intersect([
        ControlSchema,
        v.pipe(
          v.any(),
          v.description(' The new control that the <code>CreateControl</code> API returned. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateControlResponse' }),
)

export type CreateControlResponse = v.InferOutput<typeof CreateControlResponseSchema>

export const CreateControlMappingSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sourceName: v.intersect([
          SourceNameSchema,
          v.pipe(v.any(), v.description(' The name of the control mapping data source. ')),
        ]),
        sourceDescription: v.intersect([
          SourceDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The description of the data source that determines where Audit Manager collects evidence from for the control. ',
            ),
          ),
        ]),
        sourceSetUpOption: v.intersect([
          SourceSetUpOptionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The setup option for the data source, which reflects if the evidence collection is automated or manual. ',
            ),
          ),
        ]),
        sourceType: v.intersect([
          SourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies one of the five types of data sources for evidence collection. ',
            ),
          ),
        ]),
        sourceKeyword: SourceKeywordSchema,
        sourceFrequency: v.intersect([
          SourceFrequencySchema,
          v.pipe(
            v.any(),
            v.description(' The frequency of evidence collection for the control mapping source. '),
          ),
        ]),
        troubleshootingText: v.intersect([
          TroubleshootingTextSchema,
          v.pipe(v.any(), v.description(' The instructions for troubleshooting the control. ')),
        ]),
      }),
    ),
    v.description(
      " The control mapping fields that represent the source for evidence collection, along with related parameters and metadata. This doesn't contain <code>mappingID</code>. ",
    ),
  ),
  v.metadata({ ref: 'CreateControlMappingSource' }),
)

export type CreateControlMappingSource = v.InferOutput<typeof CreateControlMappingSourceSchema>

export const DeleteAssessmentResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssessmentResponse' }),
)

export type DeleteAssessmentResponse = v.InferOutput<typeof DeleteAssessmentResponseSchema>

export const DeleteAssessmentFrameworkResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssessmentFrameworkResponse' }),
)

export type DeleteAssessmentFrameworkResponse = v.InferOutput<
  typeof DeleteAssessmentFrameworkResponseSchema
>

export const DeleteAssessmentFrameworkShareResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssessmentFrameworkShareResponse' }),
)

export type DeleteAssessmentFrameworkShareResponse = v.InferOutput<
  typeof DeleteAssessmentFrameworkShareResponseSchema
>

export const DeleteAssessmentReportResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssessmentReportResponse' }),
)

export type DeleteAssessmentReportResponse = v.InferOutput<
  typeof DeleteAssessmentReportResponseSchema
>

export const DeleteControlResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteControlResponse' }),
)

export type DeleteControlResponse = v.InferOutput<typeof DeleteControlResponseSchema>

export const AccountStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE', 'PENDING_ACTIVATION']),
  v.metadata({ ref: 'AccountStatus' }),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const DeregisterAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        AccountStatusSchema,
        v.pipe(v.any(), v.description(' The registration status of the account. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeregisterAccountResponse' }),
)

export type DeregisterAccountResponse = v.InferOutput<typeof DeregisterAccountResponseSchema>

export const DeregisterOrganizationAdminAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeregisterOrganizationAdminAccountResponse' }),
)

export type DeregisterOrganizationAdminAccountResponse = v.InferOutput<
  typeof DeregisterOrganizationAdminAccountResponseSchema
>

export const DisassociateAssessmentReportEvidenceFolderResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateAssessmentReportEvidenceFolderResponse' }),
)

export type DisassociateAssessmentReportEvidenceFolderResponse = v.InferOutput<
  typeof DisassociateAssessmentReportEvidenceFolderResponseSchema
>

export const GetAccountStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        AccountStatusSchema,
        v.pipe(v.any(), v.description(' The status of the Amazon Web Services account. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAccountStatusResponse' }),
)

export type GetAccountStatusResponse = v.InferOutput<typeof GetAccountStatusResponseSchema>

export const GetAssessmentResponseSchema = v.pipe(
  v.partial(v.object({ assessment: AssessmentSchema, userRole: RoleSchema })),
  v.metadata({ ref: 'GetAssessmentResponse' }),
)

export type GetAssessmentResponse = v.InferOutput<typeof GetAssessmentResponseSchema>

export const GetAssessmentFrameworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      framework: v.intersect([
        FrameworkSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The framework that the <code>GetAssessmentFramework</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAssessmentFrameworkResponse' }),
)

export type GetAssessmentFrameworkResponse = v.InferOutput<
  typeof GetAssessmentFrameworkResponseSchema
>

export const HyperlinkNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'HyperlinkName' }),
)

export type HyperlinkName = v.InferOutput<typeof HyperlinkNameSchema>

export const UrlLinkSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-_]+([\.]+[a-zA-Z]+)+[\/\w]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(8192),
  ),
  v.metadata({ ref: 'UrlLink' }),
)

export type UrlLink = v.InferOutput<typeof UrlLinkSchema>

export const URLSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hyperlinkName: v.intersect([
          HyperlinkNameSchema,
          v.pipe(
            v.any(),
            v.description(" The name or word that's used as a hyperlink to the URL. "),
          ),
        ]),
        link: v.intersect([
          UrlLinkSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the internet resource. ')),
        ]),
      }),
    ),
    v.description(
      ' Short for uniform resource locator. A URL is used as a unique identifier to locate a resource on the internet. ',
    ),
  ),
  v.metadata({ ref: 'URL' }),
)

export type URL = v.InferOutput<typeof URLSchema>

export const GetAssessmentReportUrlResponseSchema = v.pipe(
  v.partial(v.object({ preSignedUrl: URLSchema })),
  v.metadata({ ref: 'GetAssessmentReportUrlResponse' }),
)

export type GetAssessmentReportUrlResponse = v.InferOutput<
  typeof GetAssessmentReportUrlResponseSchema
>

export const ObjectTypeEnumSchema = v.pipe(
  v.picklist(['ASSESSMENT', 'CONTROL_SET', 'CONTROL', 'DELEGATION', 'ASSESSMENT_REPORT']),
  v.metadata({ ref: 'ObjectTypeEnum' }),
)

export type ObjectTypeEnum = v.InferOutput<typeof ObjectTypeEnumSchema>

export const ActionEnumSchema = v.pipe(
  v.picklist([
    'CREATE',
    'UPDATE_METADATA',
    'ACTIVE',
    'INACTIVE',
    'DELETE',
    'UNDER_REVIEW',
    'REVIEWED',
    'IMPORT_EVIDENCE',
  ]),
  v.metadata({ ref: 'ActionEnum' }),
)

export type ActionEnum = v.InferOutput<typeof ActionEnumSchema>

export const ChangeLogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectType: v.intersect([
          ObjectTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The object that was changed, such as an assessment, control, or control set. ',
            ),
          ),
        ]),
        objectName: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the object that changed. This could be the name of an assessment, control, or control set.',
            ),
          ),
        ]),
        action: v.intersect([
          ActionEnumSchema,
          v.pipe(v.any(), v.description(' The action that was performed. ')),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The time when the action was performed and the changelog record was created. ',
            ),
          ),
        ]),
        createdBy: v.intersect([
          IamArnSchema,
          v.pipe(v.any(), v.description(' The user or role that performed the action. ')),
        ]),
      }),
    ),
    v.description(
      ' The record of a change within Audit Manager. For example, this could be the status change of an assessment or the delegation of a control set. ',
    ),
  ),
  v.metadata({ ref: 'ChangeLog' }),
)

export type ChangeLog = v.InferOutput<typeof ChangeLogSchema>

export const ChangeLogsSchema = v.pipe(v.array(ChangeLogSchema), v.metadata({ ref: 'ChangeLogs' }))

export type ChangeLogs = v.InferOutput<typeof ChangeLogsSchema>

export const TokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=]*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const GetChangeLogsResponseSchema = v.pipe(
  v.partial(
    v.object({
      changeLogs: v.intersect([
        ChangeLogsSchema,
        v.pipe(v.any(), v.description('The list of user activity for the control. ')),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetChangeLogsResponse' }),
)

export type GetChangeLogsResponse = v.InferOutput<typeof GetChangeLogsResponseSchema>

export const GetControlResponseSchema = v.pipe(
  v.partial(
    v.object({
      control: v.intersect([
        ControlSchema,
        v.pipe(
          v.any(),
          v.description(' The name of the control that the <code>GetControl</code> API returned. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetControlResponse' }),
)

export type GetControlResponse = v.InferOutput<typeof GetControlResponseSchema>

export const DelegationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the delegation. ')),
        ]),
        assessmentName: v.intersect([
          AssessmentNameSchema,
          v.pipe(v.any(), v.description(' The name of the associated assessment. ')),
        ]),
        assessmentId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the assessment. ')),
        ]),
        status: v.intersect([
          DelegationStatusSchema,
          v.pipe(v.any(), v.description(' The current status of the delegation. ')),
        ]),
        roleArn: v.intersect([
          IamArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the IAM role. ')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' Specifies when the delegation was created. ')),
        ]),
        controlSetName: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(' Specifies the name of the control set that was delegated for review. '),
          ),
        ]),
      }),
    ),
    v.description(" The metadata that's associated with the delegation. "),
  ),
  v.metadata({ ref: 'DelegationMetadata' }),
)

export type DelegationMetadata = v.InferOutput<typeof DelegationMetadataSchema>

export const DelegationMetadataListSchema = v.pipe(
  v.array(DelegationMetadataSchema),
  v.metadata({ ref: 'DelegationMetadataList' }),
)

export type DelegationMetadataList = v.InferOutput<typeof DelegationMetadataListSchema>

export const GetDelegationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      delegations: v.intersect([
        DelegationMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of delegations that the <code>GetDelegations</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDelegationsResponse' }),
)

export type GetDelegationsResponse = v.InferOutput<typeof GetDelegationsResponseSchema>

export const StringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'String' }),
)

export type String = v.InferOutput<typeof StringSchema>

export const EventNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(100)),
  v.metadata({ ref: 'EventName' }),
)

export type EventName = v.InferOutput<typeof EventNameSchema>

export const GenericArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:.*/), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'GenericArn' }),
)

export type GenericArn = v.InferOutput<typeof GenericArnSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arn: v.intersect([
          GenericArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) for the resource. ')),
        ]),
        value: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description(' The value of the resource. ')),
        ]),
        complianceCheck: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> The evaluation status for a resource that was assessed when collecting compliance check evidence. </p> <ul> <li> <p>Audit Manager classes the resource as non-compliant if Security Hub reports a <i>Fail</i> result, or if Config reports a <i>Non-compliant</i> result.</p> </li> <li> <p>Audit Manager classes the resource as compliant if Security Hub reports a <i>Pass</i> result, or if Config reports a <i>Compliant</i> result.</p> </li> <li> <p>If a compliance check isn't available or applicable, then no compliance evaluation can be made for that resource. This is the case if a resource assessment uses Config or Security Hub as the underlying data source type, but those services aren't enabled. This is also the case if the resource assessment uses an underlying data source type that doesn't support compliance checks (such as manual evidence, Amazon Web Services API calls, or CloudTrail). </p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(" A system asset that's evaluated in an Audit Manager assessment. "),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourcesSchema = v.pipe(v.array(ResourceSchema), v.metadata({ ref: 'Resources' }))

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const EvidenceAttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(200)),
  v.metadata({ ref: 'EvidenceAttributeValue' }),
)

export type EvidenceAttributeValue = v.InferOutput<typeof EvidenceAttributeValueSchema>

export const EvidenceAttributesSchema = v.pipe(
  v.record(v.string(), EvidenceAttributeValueSchema),
  v.metadata({ ref: 'EvidenceAttributes' }),
)

export type EvidenceAttributes = v.InferOutput<typeof EvidenceAttributesSchema>

export const EvidenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSource: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(' The data source where the evidence was collected from. '),
          ),
        ]),
        evidenceAwsAccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description(' The identifier for the Amazon Web Services account. ')),
        ]),
        time: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(' The timestamp that represents when the evidence was collected. '),
          ),
        ]),
        eventSource: v.intersect([
          AWSServiceNameSchema,
          v.pipe(
            v.any(),
            v.description(' The Amazon Web Service that the evidence is collected from. '),
          ),
        ]),
        eventName: v.intersect([
          EventNameSchema,
          v.pipe(v.any(), v.description(' The name of the evidence event. ')),
        ]),
        evidenceByType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description(' The type of automated evidence. ')),
        ]),
        resourcesIncluded: v.intersect([
          ResourcesSchema,
          v.pipe(
            v.any(),
            v.description(' The list of resources that are assessed to generate the evidence. '),
          ),
        ]),
        attributes: v.intersect([
          EvidenceAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The names and values that are used by the evidence event. This includes an attribute name (such as <code>allowUsersToChangePassword</code>) and value (such as <code>true</code> or <code>false</code>). ',
            ),
          ),
        ]),
        iamId: v.intersect([
          IamArnSchema,
          v.pipe(
            v.any(),
            v.description(
              " The unique identifier for the user or role that's associated with the evidence. ",
            ),
          ),
        ]),
        complianceCheck: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The evaluation status for automated evidence that falls under the compliance check category.</p> <ul> <li> <p>Audit Manager classes evidence as non-compliant if Security Hub reports a <i>Fail</i> result, or if Config reports a <i>Non-compliant</i> result.</p> </li> <li> <p>Audit Manager classes evidence as compliant if Security Hub reports a <i>Pass</i> result, or if Config reports a <i>Compliant</i> result.</p> </li> <li> <p>If a compliance check isn't available or applicable, then no compliance evaluation can be made for that evidence. This is the case if the evidence uses Config or Security Hub as the underlying data source type, but those services aren't enabled. This is also the case if the evidence uses an underlying data source type that doesn't support compliance checks (such as manual evidence, Amazon Web Services API calls, or CloudTrail). </p> </li> </ul>",
            ),
          ),
        ]),
        awsOrganization: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Web Services account that the evidence is collected from, and its organization path. ',
            ),
          ),
        ]),
        awsAccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description(' The identifier for the Amazon Web Services account. ')),
        ]),
        evidenceFolderId: v.intersect([
          UUIDSchema,
          v.pipe(
            v.any(),
            v.description(' The identifier for the folder that the evidence is stored in. '),
          ),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The identifier for the evidence. ')),
        ]),
        assessmentReportSelection: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(' Specifies whether the evidence is included in the assessment report. '),
          ),
        ]),
      }),
    ),
    v.description(
      ' A record that contains the information needed to demonstrate compliance with the requirements specified by a control. Examples of evidence include change activity invoked by a user, or a system configuration snapshot. ',
    ),
  ),
  v.metadata({ ref: 'Evidence' }),
)

export type Evidence = v.InferOutput<typeof EvidenceSchema>

export const GetEvidenceResponseSchema = v.pipe(
  v.partial(
    v.object({
      evidence: v.intersect([
        EvidenceSchema,
        v.pipe(
          v.any(),
          v.description(' The evidence that the <code>GetEvidence</code> API returned. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEvidenceResponse' }),
)

export type GetEvidenceResponse = v.InferOutput<typeof GetEvidenceResponseSchema>

export const EvidenceListSchema = v.pipe(
  v.array(EvidenceSchema),
  v.metadata({ ref: 'EvidenceList' }),
)

export type EvidenceList = v.InferOutput<typeof EvidenceListSchema>

export const GetEvidenceByEvidenceFolderResponseSchema = v.pipe(
  v.partial(
    v.object({
      evidence: v.intersect([
        EvidenceListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of evidence that the <code>GetEvidenceByEvidenceFolder</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEvidenceByEvidenceFolderResponse' }),
)

export type GetEvidenceByEvidenceFolderResponse = v.InferOutput<
  typeof GetEvidenceByEvidenceFolderResponseSchema
>

export const AssessmentEvidenceFolderNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'AssessmentEvidenceFolderName' }),
)

export type AssessmentEvidenceFolderName = v.InferOutput<typeof AssessmentEvidenceFolderNameSchema>

export const AssessmentEvidenceFolderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          AssessmentEvidenceFolderNameSchema,
          v.pipe(v.any(), v.description(' The name of the evidence folder. ')),
        ]),
        date: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(' The date when the first evidence was added to the evidence folder. '),
          ),
        ]),
        assessmentId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The identifier for the assessment. ')),
        ]),
        controlSetId: v.intersect([
          ControlSetIdSchema,
          v.pipe(v.any(), v.description(' The identifier for the control set. ')),
        ]),
        controlId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the control. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(
            v.any(),
            v.description(' The identifier for the folder that the evidence is stored in. '),
          ),
        ]),
        dataSource: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(' The Amazon Web Service that the evidence was collected from. '),
          ),
        ]),
        author: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description(' The name of the user who created the evidence folder. ')),
        ]),
        totalEvidence: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description(' The total amount of evidence in the evidence folder. ')),
        ]),
        assessmentReportSelectionCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              " The total count of evidence that's included in the assessment report. ",
            ),
          ),
        ]),
        controlName: v.intersect([
          ControlNameSchema,
          v.pipe(v.any(), v.description(' The name of the control. ')),
        ]),
        evidenceResourcesIncludedCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(" The amount of evidence that's included in the evidence folder. "),
          ),
        ]),
        evidenceByTypeConfigurationDataCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of evidence that falls under the configuration data category. This evidence is collected from configuration snapshots of other Amazon Web Services such as Amazon EC2, Amazon S3, or IAM. ',
            ),
          ),
        ]),
        evidenceByTypeManualCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of evidence that falls under the manual category. This evidence is imported manually. ',
            ),
          ),
        ]),
        evidenceByTypeComplianceCheckCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of evidence that falls under the compliance check category. This evidence is collected from Config or Security Hub. ',
            ),
          ),
        ]),
        evidenceByTypeComplianceCheckIssuesCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The total number of issues that were reported directly from Security Hub, Config, or both. ',
            ),
          ),
        ]),
        evidenceByTypeUserActivityCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of evidence that falls under the user activity category. This evidence is collected from CloudTrail logs. ',
            ),
          ),
        ]),
        evidenceAwsServiceSourceCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The total number of Amazon Web Services resources that were assessed to generate the evidence. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' The folder where Audit Manager stores evidence for an assessment. '),
  ),
  v.metadata({ ref: 'AssessmentEvidenceFolder' }),
)

export type AssessmentEvidenceFolder = v.InferOutput<typeof AssessmentEvidenceFolderSchema>

export const GetEvidenceFolderResponseSchema = v.pipe(
  v.partial(
    v.object({
      evidenceFolder: v.intersect([
        AssessmentEvidenceFolderSchema,
        v.pipe(v.any(), v.description(' The folder that the evidence is stored in. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEvidenceFolderResponse' }),
)

export type GetEvidenceFolderResponse = v.InferOutput<typeof GetEvidenceFolderResponseSchema>

export const AssessmentEvidenceFoldersSchema = v.pipe(
  v.array(AssessmentEvidenceFolderSchema),
  v.metadata({ ref: 'AssessmentEvidenceFolders' }),
)

export type AssessmentEvidenceFolders = v.InferOutput<typeof AssessmentEvidenceFoldersSchema>

export const GetEvidenceFoldersByAssessmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      evidenceFolders: v.intersect([
        AssessmentEvidenceFoldersSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of evidence folders that the <code>GetEvidenceFoldersByAssessment</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEvidenceFoldersByAssessmentResponse' }),
)

export type GetEvidenceFoldersByAssessmentResponse = v.InferOutput<
  typeof GetEvidenceFoldersByAssessmentResponseSchema
>

export const GetEvidenceFoldersByAssessmentControlResponseSchema = v.pipe(
  v.partial(
    v.object({
      evidenceFolders: v.intersect([
        AssessmentEvidenceFoldersSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of evidence folders that the <code>GetEvidenceFoldersByAssessmentControl</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEvidenceFoldersByAssessmentControlResponse' }),
)

export type GetEvidenceFoldersByAssessmentControlResponse = v.InferOutput<
  typeof GetEvidenceFoldersByAssessmentControlResponseSchema
>

export const NullableIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NullableInteger' }),
)

export type NullableInteger = v.InferOutput<typeof NullableIntegerSchema>

export const InsightsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activeAssessmentsCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(v.any(), v.description('The number of active assessments in Audit Manager. ')),
        ]),
        noncompliantEvidenceCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of compliance check evidence that Audit Manager classified as non-compliant on the <code>lastUpdated</code> date. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
            ),
          ),
        ]),
        compliantEvidenceCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of compliance check evidence that Audit Manager classified as compliant on the <code>lastUpdated</code> date. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
            ),
          ),
        ]),
        inconclusiveEvidenceCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The number of evidence without a compliance check ruling. Evidence is inconclusive when the associated control uses Security Hub or Config as a data source but you didn't enable those services. This is also the case when a control uses a data source that doesn’t support compliance checks (for example: manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i>, it's classed as <i>inconclusive</i> in <code>Insights</code> data.</p> </note>",
            ),
          ),
        ]),
        assessmentControlsCountByNoncompliantEvidence: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of assessment controls that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
            ),
          ),
        ]),
        totalAssessmentControlsCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description('The total number of controls across all active assessments. '),
          ),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when the cross-assessment insights were last updated. '),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>A summary of the latest analytics data for all your active assessments. </p> <p>This summary is a snapshot of the data that your active assessments collected on the <code>lastUpdated</code> date. It’s important to understand that the following totals are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>Insights</code> data is eventually consistent. This means that, when you read data from <code>Insights</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response should return the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
    ),
  ),
  v.metadata({ ref: 'Insights' }),
)

export type Insights = v.InferOutput<typeof InsightsSchema>

export const GetInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      insights: v.intersect([
        InsightsSchema,
        v.pipe(
          v.any(),
          v.description('The analytics data that the <code>GetInsights</code> API returned. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetInsightsResponse' }),
)

export type GetInsightsResponse = v.InferOutput<typeof GetInsightsResponseSchema>

export const InsightsByAssessmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        noncompliantEvidenceCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of compliance check evidence that Audit Manager classified as non-compliant. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
            ),
          ),
        ]),
        compliantEvidenceCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of compliance check evidence that Audit Manager classified as compliant. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
            ),
          ),
        ]),
        inconclusiveEvidenceCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The amount of evidence without a compliance check ruling. Evidence is inconclusive if the associated control uses Security Hub or Config as a data source and you didn't enable those services. This is also the case if a control uses a data source that doesn’t support compliance checks (for example, manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i>, it's classified as <i>inconclusive</i> in <code>InsightsByAssessment</code> data.</p> </note>",
            ),
          ),
        ]),
        assessmentControlsCountByNoncompliantEvidence: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of assessment controls that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
            ),
          ),
        ]),
        totalAssessmentControlsCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(v.any(), v.description('The total number of controls in the assessment. ')),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when the assessment insights were last updated.'),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>A summary of the latest analytics data for a specific active assessment.</p> <p>This summary is a snapshot of the data that was collected on the <code>lastUpdated</code> date. It’s important to understand that the totals in <code>InsightsByAssessment</code> are daily counts based on this date — they aren’t a total sum to date. </p> <p>The <code>InsightsByAssessment</code> data is eventually consistent. This means that when you read data from <code>InsightsByAssessment</code>, the response might not instantly reflect the results of a recently completed write or update operation. If you repeat your read request after a few hours, the response returns the latest data.</p> <note> <p>If you delete an assessment or change its status to inactive, <code>InsightsByAssessment</code> includes data for that assessment as follows.</p> <ul> <li> <p> <b>Inactive assessments</b> - If Audit Manager collected evidence for your assessment before you changed it inactive, that evidence is included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> <li> <p> <b>Deleted assessments</b> - If Audit Manager collected evidence for your assessment before you deleted it, that evidence isn't included in the <code>InsightsByAssessment</code> counts for that day.</p> </li> </ul> </note>",
    ),
  ),
  v.metadata({ ref: 'InsightsByAssessment' }),
)

export type InsightsByAssessment = v.InferOutput<typeof InsightsByAssessmentSchema>

export const GetInsightsByAssessmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      insights: v.intersect([
        InsightsByAssessmentSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The assessment analytics data that the <code>GetInsightsByAssessment</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetInsightsByAssessmentResponse' }),
)

export type GetInsightsByAssessmentResponse = v.InferOutput<
  typeof GetInsightsByAssessmentResponseSchema
>

export const OrganizationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/o-[a-z0-9]{10,32}/), v.minCodePoints(12), v.maxCodePoints(34)),
  v.metadata({ ref: 'organizationId' }),
)

export type OrganizationId = v.InferOutput<typeof OrganizationIdSchema>

export const GetOrganizationAdminAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      adminAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description(' The identifier for the administrator account. ')),
      ]),
      organizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(v.any(), v.description(' The identifier for the organization. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetOrganizationAdminAccountResponse' }),
)

export type GetOrganizationAdminAccountResponse = v.InferOutput<
  typeof GetOrganizationAdminAccountResponseSchema
>

export const ServiceMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          AWSServiceNameSchema,
          v.pipe(v.any(), v.description(' The name of the Amazon Web Service. ')),
        ]),
        displayName: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description(' The display name of the Amazon Web Service. ')),
        ]),
        description: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description(' The description of the Amazon Web Service. ')),
        ]),
        category: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The category that the Amazon Web Service belongs to, such as compute, storage, or database. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(" The metadata that's associated with the Amazon Web Service. "),
  ),
  v.metadata({ ref: 'ServiceMetadata' }),
)

export type ServiceMetadata = v.InferOutput<typeof ServiceMetadataSchema>

export const ServiceMetadataListSchema = v.pipe(
  v.array(ServiceMetadataSchema),
  v.metadata({ ref: 'ServiceMetadataList' }),
)

export type ServiceMetadataList = v.InferOutput<typeof ServiceMetadataListSchema>

export const GetServicesInScopeResponseSchema = v.pipe(
  v.partial(
    v.object({
      serviceMetadata: v.intersect([
        ServiceMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(" The metadata that's associated with the Amazon Web Service. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServicesInScopeResponse' }),
)

export type GetServicesInScopeResponse = v.InferOutput<typeof GetServicesInScopeResponseSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const SNSTopicSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_\(\)\[\]]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'SNSTopic' }),
)

export type SNSTopic = v.InferOutput<typeof SNSTopicSchema>

export const KmsKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:.*:kms:.*|DEFAULT/), v.minCodePoints(7), v.maxCodePoints(2048)),
  v.metadata({ ref: 'KmsKey' }),
)

export type KmsKey = v.InferOutput<typeof KmsKeySchema>

export const CloudTrailArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:.*:cloudtrail:.*/), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'CloudTrailArn' }),
)

export type CloudTrailArn = v.InferOutput<typeof CloudTrailArnSchema>

export const EvidenceFinderEnablementStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED', 'ENABLE_IN_PROGRESS', 'DISABLE_IN_PROGRESS']),
  v.metadata({ ref: 'EvidenceFinderEnablementStatus' }),
)

export type EvidenceFinderEnablementStatus = v.InferOutput<
  typeof EvidenceFinderEnablementStatusSchema
>

export const EvidenceFinderBackfillStatusSchema = v.pipe(
  v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']),
  v.metadata({ ref: 'EvidenceFinderBackfillStatus' }),
)

export type EvidenceFinderBackfillStatus = v.InferOutput<typeof EvidenceFinderBackfillStatusSchema>

export const EvidenceFinderEnablementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eventDataStoreArn: v.intersect([
          CloudTrailArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the CloudTrail Lake event data store that’s used by evidence finder. The event data store is the lake of evidence data that evidence finder runs queries against.',
            ),
          ),
        ]),
        enablementStatus: v.intersect([
          EvidenceFinderEnablementStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The current status of the evidence finder feature and the related event data store. </p> <ul> <li> <p> <code>ENABLE_IN_PROGRESS</code> means that you requested to enable evidence finder. An event data store is currently being created to support evidence finder queries.</p> </li> <li> <p> <code>ENABLED</code> means that an event data store was successfully created and evidence finder is enabled. We recommend that you wait 7 days until the event data store is backfilled with your past two years’ worth of evidence data. You can use evidence finder in the meantime, but not all data might be available until the backfill is complete.</p> </li> <li> <p> <code>DISABLE_IN_PROGRESS</code> means that you requested to disable evidence finder, and your request is pending the deletion of the event data store.</p> </li> <li> <p> <code>DISABLED</code> means that you have permanently disabled evidence finder and the event data store has been deleted. You can't re-enable evidence finder after this point.</p> </li> </ul>",
            ),
          ),
        ]),
        backfillStatus: v.intersect([
          EvidenceFinderBackfillStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current status of the evidence data backfill process. </p> <p>The backfill starts after you enable evidence finder. During this task, Audit Manager populates an event data store with your past two years’ worth of evidence data so that your evidence can be queried.</p> <ul> <li> <p> <code>NOT_STARTED</code> means that the backfill hasn’t started yet. </p> </li> <li> <p> <code>IN_PROGRESS</code> means that the backfill is in progress. This can take up to 7 days to complete, depending on the amount of evidence data. </p> </li> <li> <p> <code>COMPLETED</code> means that the backfill is complete. All of your past evidence is now queryable. </p> </li> </ul>',
            ),
          ),
        ]),
        error: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents any errors that occurred when enabling or disabling evidence finder. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The settings object that specifies whether evidence finder is enabled. This object also describes the related event data store, and the backfill status for populating the event data store with evidence data.',
    ),
  ),
  v.metadata({ ref: 'EvidenceFinderEnablement' }),
)

export type EvidenceFinderEnablement = v.InferOutput<typeof EvidenceFinderEnablementSchema>

export const DeleteResourcesSchema = v.pipe(
  v.picklist(['ALL', 'DEFAULT']),
  v.metadata({ ref: 'DeleteResources' }),
)

export type DeleteResources = v.InferOutput<typeof DeleteResourcesSchema>

export const DeregistrationPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deleteResources: v.intersect([
          DeleteResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'DeregistrationPolicy' }),
)

export type DeregistrationPolicy = v.InferOutput<typeof DeregistrationPolicySchema>

export const SettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isAwsOrgEnabled: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description(' Specifies whether Organizations is enabled. ')),
        ]),
        snsTopic: v.intersect([
          SNSTopicSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The designated Amazon Simple Notification Service (Amazon SNS) topic. ',
            ),
          ),
        ]),
        defaultAssessmentReportsDestination: v.intersect([
          AssessmentReportsDestinationSchema,
          v.pipe(
            v.any(),
            v.description(' The default storage destination for assessment reports. '),
          ),
        ]),
        defaultProcessOwners: v.intersect([
          RolesSchema,
          v.pipe(v.any(), v.description(' The designated default audit owners. ')),
        ]),
        kmsKey: v.intersect([
          KmsKeySchema,
          v.pipe(v.any(), v.description(' The KMS key details. ')),
        ]),
        evidenceFinderEnablement: v.intersect([
          EvidenceFinderEnablementSchema,
          v.pipe(
            v.any(),
            v.description('The current evidence finder status and event data store details.'),
          ),
        ]),
        deregistrationPolicy: v.intersect([
          DeregistrationPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'The deregistration policy for your Audit Manager data. You can use this attribute to determine how your data is handled when you deregister Audit Manager.',
            ),
          ),
        ]),
      }),
    ),
    v.description(' The settings object that holds all supported Audit Manager settings. '),
  ),
  v.metadata({ ref: 'Settings' }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const GetSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      settings: v.intersect([
        SettingsSchema,
        v.pipe(
          v.any(),
          v.description(' The settings object that holds all supported Audit Manager settings. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSettingsResponse' }),
)

export type GetSettingsResponse = v.InferOutput<typeof GetSettingsResponseSchema>

export const EvidenceInsightsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        noncompliantEvidenceCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of compliance check evidence that Audit Manager classified as non-compliant. This includes evidence that was collected from Security Hub with a <i>Fail</i> ruling, or collected from Config with a <i>Non-compliant</i> ruling. ',
            ),
          ),
        ]),
        compliantEvidenceCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of compliance check evidence that Audit Manager classified as compliant. This includes evidence that was collected from Security Hub with a <i>Pass</i> ruling, or collected from Config with a <i>Compliant</i> ruling. ',
            ),
          ),
        ]),
        inconclusiveEvidenceCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The number of evidence that a compliance check ruling isn't available for. Evidence is inconclusive when the associated control uses Security Hub or Config as a data source but you didn't enable those services. This is also the case when a control uses a data source that doesn’t support compliance checks (for example, manual evidence, API calls, or CloudTrail). </p> <note> <p>If evidence has a compliance check status of <i>not applicable</i> in the console, it's classified as <i>inconclusive</i> in <code>EvidenceInsights</code> data.</p> </note>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A breakdown of the latest compliance check status for the evidence in your Audit Manager assessments. ',
    ),
  ),
  v.metadata({ ref: 'EvidenceInsights' }),
)

export type EvidenceInsights = v.InferOutput<typeof EvidenceInsightsSchema>

export const ControlInsightsMetadataByAssessmentItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The name of the assessment control. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description('The unique identifier for the assessment control. ')),
        ]),
        evidenceInsights: v.intersect([
          EvidenceInsightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A breakdown of the compliance check status for the evidence that’s associated with the assessment control. ',
            ),
          ),
        ]),
        controlSetName: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the control set that the assessment control belongs to. '),
          ),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when the assessment control insights were last updated. '),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A summary of the latest analytics data for a specific control in a specific active assessment.</p> <p>Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence. </p>',
    ),
  ),
  v.metadata({ ref: 'ControlInsightsMetadataByAssessmentItem' }),
)

export type ControlInsightsMetadataByAssessmentItem = v.InferOutput<
  typeof ControlInsightsMetadataByAssessmentItemSchema
>

export const ControlInsightsMetadataByAssessmentSchema = v.pipe(
  v.array(ControlInsightsMetadataByAssessmentItemSchema),
  v.metadata({ ref: 'ControlInsightsMetadataByAssessment' }),
)

export type ControlInsightsMetadataByAssessment = v.InferOutput<
  typeof ControlInsightsMetadataByAssessmentSchema
>

export const ListAssessmentControlInsightsByControlDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      controlInsightsByAssessment: v.intersect([
        ControlInsightsMetadataByAssessmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The assessment control analytics data that the <code>ListAssessmentControlInsightsByControlDomain</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssessmentControlInsightsByControlDomainResponse' }),
)

export type ListAssessmentControlInsightsByControlDomainResponse = v.InferOutput<
  typeof ListAssessmentControlInsightsByControlDomainResponseSchema
>

export const ShareRequestStatusSchema = v.pipe(
  v.picklist([
    'ACTIVE',
    'REPLICATING',
    'SHARED',
    'EXPIRING',
    'FAILED',
    'EXPIRED',
    'DECLINED',
    'REVOKED',
  ]),
  v.metadata({ ref: 'ShareRequestStatus' }),
)

export type ShareRequestStatus = v.InferOutput<typeof ShareRequestStatusSchema>

export const RegionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)),
  v.metadata({ ref: 'Region' }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const ShareRequestCommentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(500)),
  v.metadata({ ref: 'ShareRequestComment' }),
)

export type ShareRequestComment = v.InferOutput<typeof ShareRequestCommentSchema>

export const AssessmentFrameworkShareRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the share request. ')),
        ]),
        frameworkId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description('The unique identifier for the shared custom framework. ')),
        ]),
        frameworkName: v.intersect([
          FrameworkNameSchema,
          v.pipe(
            v.any(),
            v.description(' The name of the custom framework that the share request is for. '),
          ),
        ]),
        frameworkDescription: v.intersect([
          FrameworkDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the shared custom framework.')),
        ]),
        status: v.intersect([
          ShareRequestStatusSchema,
          v.pipe(v.any(), v.description(' The status of the share request. ')),
        ]),
        sourceAccount: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description(' The Amazon Web Services account of the sender. ')),
        ]),
        destinationAccount: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description(' The Amazon Web Services account of the recipient. ')),
        ]),
        destinationRegion: v.intersect([
          RegionSchema,
          v.pipe(v.any(), v.description(' The Amazon Web Services Region of the recipient. ')),
        ]),
        expirationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the share request expires. ')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the share request was created. ')),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' Specifies when the share request was last updated. ')),
        ]),
        comment: v.intersect([
          ShareRequestCommentSchema,
          v.pipe(
            v.any(),
            v.description(' An optional comment from the sender about the share request. '),
          ),
        ]),
        standardControlsCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of standard controls that are part of the shared custom framework. ',
            ),
          ),
        ]),
        customControlsCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of custom controls that are part of the shared custom framework.',
            ),
          ),
        ]),
        complianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The compliance type that the shared custom framework supports, such as CIS or HIPAA.',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Represents a share request for a custom framework in Audit Manager. '),
  ),
  v.metadata({ ref: 'AssessmentFrameworkShareRequest' }),
)

export type AssessmentFrameworkShareRequest = v.InferOutput<
  typeof AssessmentFrameworkShareRequestSchema
>

export const AssessmentFrameworkShareRequestListSchema = v.pipe(
  v.array(AssessmentFrameworkShareRequestSchema),
  v.metadata({ ref: 'AssessmentFrameworkShareRequestList' }),
)

export type AssessmentFrameworkShareRequestList = v.InferOutput<
  typeof AssessmentFrameworkShareRequestListSchema
>

export const ListAssessmentFrameworkShareRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assessmentFrameworkShareRequests: v.intersect([
        AssessmentFrameworkShareRequestListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of share requests that the <code>ListAssessmentFrameworkShareRequests</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssessmentFrameworkShareRequestsResponse' }),
)

export type ListAssessmentFrameworkShareRequestsResponse = v.InferOutput<
  typeof ListAssessmentFrameworkShareRequestsResponseSchema
>

export const ControlsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ControlsCount' }),
)

export type ControlsCount = v.InferOutput<typeof ControlsCountSchema>

export const ControlSetsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ControlSetsCount' }),
)

export type ControlSetsCount = v.InferOutput<typeof ControlSetsCountSchema>

export const AssessmentFrameworkMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arn: v.intersect([
          AuditManagerArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the framework. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the framework. ')),
        ]),
        type: v.intersect([
          FrameworkTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The framework type, such as a standard framework or a custom framework. ',
            ),
          ),
        ]),
        name: v.intersect([
          FrameworkNameSchema,
          v.pipe(v.any(), v.description(' The name of the framework. ')),
        ]),
        description: v.intersect([
          FrameworkDescriptionSchema,
          v.pipe(v.any(), v.description(' The description of the framework. ')),
        ]),
        logo: v.intersect([
          FilenameSchema,
          v.pipe(v.any(), v.description(" The logo that's associated with the framework. ")),
        ]),
        complianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            ),
          ),
        ]),
        controlsCount: v.intersect([
          ControlsCountSchema,
          v.pipe(
            v.any(),
            v.description(' The number of controls that are associated with the framework. '),
          ),
        ]),
        controlSetsCount: v.intersect([
          ControlSetsCountSchema,
          v.pipe(
            v.any(),
            v.description(' The number of control sets that are associated with the framework. '),
          ),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the framework was created. ')),
        ]),
        lastUpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(' The time when the framework was most recently updated. '),
          ),
        ]),
      }),
    ),
    v.description(
      " The metadata that's associated with a standard framework or a custom framework. ",
    ),
  ),
  v.metadata({ ref: 'AssessmentFrameworkMetadata' }),
)

export type AssessmentFrameworkMetadata = v.InferOutput<typeof AssessmentFrameworkMetadataSchema>

export const FrameworkMetadataListSchema = v.pipe(
  v.array(AssessmentFrameworkMetadataSchema),
  v.metadata({ ref: 'FrameworkMetadataList' }),
)

export type FrameworkMetadataList = v.InferOutput<typeof FrameworkMetadataListSchema>

export const ListAssessmentFrameworksResponseSchema = v.pipe(
  v.partial(
    v.object({
      frameworkMetadataList: v.intersect([
        FrameworkMetadataListSchema,
        v.pipe(v.any(), v.description(' The list of metadata objects for the framework. ')),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssessmentFrameworksResponse' }),
)

export type ListAssessmentFrameworksResponse = v.InferOutput<
  typeof ListAssessmentFrameworksResponseSchema
>

export const AssessmentReportMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the assessment report. ')),
        ]),
        name: v.intersect([
          AssessmentReportNameSchema,
          v.pipe(v.any(), v.description(' The name of the assessment report. ')),
        ]),
        description: v.intersect([
          AssessmentReportDescriptionSchema,
          v.pipe(v.any(), v.description(' The description of the assessment report. ')),
        ]),
        assessmentId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the associated assessment. ')),
        ]),
        assessmentName: v.intersect([
          AssessmentNameSchema,
          v.pipe(v.any(), v.description('The name of the associated assessment. ')),
        ]),
        author: v.intersect([
          UsernameSchema,
          v.pipe(
            v.any(),
            v.description(' The name of the user who created the assessment report. '),
          ),
        ]),
        status: v.intersect([
          AssessmentReportStatusSchema,
          v.pipe(v.any(), v.description(' The current status of the assessment report. ')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' Specifies when the assessment report was created. ')),
        ]),
      }),
    ),
    v.description(
      ' The metadata objects that are associated with the specified assessment report. ',
    ),
  ),
  v.metadata({ ref: 'AssessmentReportMetadata' }),
)

export type AssessmentReportMetadata = v.InferOutput<typeof AssessmentReportMetadataSchema>

export const AssessmentReportsMetadataSchema = v.pipe(
  v.array(AssessmentReportMetadataSchema),
  v.metadata({ ref: 'AssessmentReportsMetadata' }),
)

export type AssessmentReportsMetadata = v.InferOutput<typeof AssessmentReportsMetadataSchema>

export const ListAssessmentReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assessmentReports: v.intersect([
        AssessmentReportsMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of assessment reports that the <code>ListAssessmentReports</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssessmentReportsResponse' }),
)

export type ListAssessmentReportsResponse = v.InferOutput<
  typeof ListAssessmentReportsResponseSchema
>

export const AssessmentMetadataItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          AssessmentNameSchema,
          v.pipe(v.any(), v.description(' The name of the assessment. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the assessment. ')),
        ]),
        complianceType: v.intersect([
          ComplianceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              " The name of the compliance standard that's related to the assessment, such as PCI-DSS. ",
            ),
          ),
        ]),
        status: v.intersect([
          AssessmentStatusSchema,
          v.pipe(v.any(), v.description(' The current status of the assessment. ')),
        ]),
        roles: v.intersect([
          RolesSchema,
          v.pipe(v.any(), v.description(' The roles that are associated with the assessment. ')),
        ]),
        delegations: v.intersect([
          DelegationsSchema,
          v.pipe(
            v.any(),
            v.description(' The delegations that are associated with the assessment. '),
          ),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' Specifies when the assessment was created. ')),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time of the most recent update. ')),
        ]),
      }),
    ),
    v.description(" A metadata object that's associated with an assessment in Audit Manager. "),
  ),
  v.metadata({ ref: 'AssessmentMetadataItem' }),
)

export type AssessmentMetadataItem = v.InferOutput<typeof AssessmentMetadataItemSchema>

export const ListAssessmentMetadataSchema = v.pipe(
  v.array(AssessmentMetadataItemSchema),
  v.metadata({ ref: 'ListAssessmentMetadata' }),
)

export type ListAssessmentMetadata = v.InferOutput<typeof ListAssessmentMetadataSchema>

export const ListAssessmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assessmentMetadata: v.intersect([
        ListAssessmentMetadataSchema,
        v.pipe(v.any(), v.description(" The metadata that's associated with the assessment. ")),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssessmentsResponse' }),
)

export type ListAssessmentsResponse = v.InferOutput<typeof ListAssessmentsResponseSchema>

export const ControlDomainInsightsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The name of the control domain. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description('The unique identifier for the control domain. ')),
        ]),
        controlsCountByNoncompliantEvidence: v.intersect([
          NullableIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of controls in the control domain that collected non-compliant evidence on the <code>lastUpdated</code> date. ',
            ),
          ),
        ]),
        totalControlsCount: v.intersect([
          NullableIntegerSchema,
          v.pipe(v.any(), v.description('The total number of controls in the control domain. ')),
        ]),
        evidenceInsights: v.intersect([
          EvidenceInsightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A breakdown of the compliance check status for the evidence that’s associated with the control domain. ',
            ),
          ),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when the control domain insights were last updated. '),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A summary of the latest analytics data for a specific control domain.</p> <p>Control domain insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
    ),
  ),
  v.metadata({ ref: 'ControlDomainInsights' }),
)

export type ControlDomainInsights = v.InferOutput<typeof ControlDomainInsightsSchema>

export const ControlDomainInsightsListSchema = v.pipe(
  v.array(ControlDomainInsightsSchema),
  v.metadata({ ref: 'ControlDomainInsightsList' }),
)

export type ControlDomainInsightsList = v.InferOutput<typeof ControlDomainInsightsListSchema>

export const ListControlDomainInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      controlDomainInsights: v.intersect([
        ControlDomainInsightsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The control domain analytics data that the <code>ListControlDomainInsights</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListControlDomainInsightsResponse' }),
)

export type ListControlDomainInsightsResponse = v.InferOutput<
  typeof ListControlDomainInsightsResponseSchema
>

export const ListControlDomainInsightsByAssessmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      controlDomainInsights: v.intersect([
        ControlDomainInsightsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The control domain analytics data that the <code>ListControlDomainInsightsByAssessment</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListControlDomainInsightsByAssessmentResponse' }),
)

export type ListControlDomainInsightsByAssessmentResponse = v.InferOutput<
  typeof ListControlDomainInsightsByAssessmentResponseSchema
>

export const ControlInsightsMetadataItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The name of the control. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description('The unique identifier for the control. ')),
        ]),
        evidenceInsights: v.intersect([
          EvidenceInsightsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A breakdown of the compliance check status for the evidence that’s associated with the control. ',
            ),
          ),
        ]),
        lastUpdated: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time when the control insights were last updated. ')),
        ]),
      }),
    ),
    v.description(
      '<p>A summary of the latest analytics data for a specific control. </p> <p>This data reflects the total counts for the specified control across all active assessments. Control insights are grouped by control domain, and ranked by the highest total count of non-compliant evidence.</p>',
    ),
  ),
  v.metadata({ ref: 'ControlInsightsMetadataItem' }),
)

export type ControlInsightsMetadataItem = v.InferOutput<typeof ControlInsightsMetadataItemSchema>

export const ControlInsightsMetadataSchema = v.pipe(
  v.array(ControlInsightsMetadataItemSchema),
  v.metadata({ ref: 'ControlInsightsMetadata' }),
)

export type ControlInsightsMetadata = v.InferOutput<typeof ControlInsightsMetadataSchema>

export const ListControlInsightsByControlDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      controlInsightsMetadata: v.intersect([
        ControlInsightsMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The control analytics data that the <code>ListControlInsightsByControlDomain</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListControlInsightsByControlDomainResponse' }),
)

export type ListControlInsightsByControlDomainResponse = v.InferOutput<
  typeof ListControlInsightsByControlDomainResponseSchema
>

export const ControlMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arn: v.intersect([
          AuditManagerArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the control. ')),
        ]),
        id: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the control. ')),
        ]),
        name: v.intersect([
          ControlNameSchema,
          v.pipe(v.any(), v.description(' The name of the control. ')),
        ]),
        controlSources: v.intersect([
          ControlSourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The data source that determines where Audit Manager collects evidence from for the control. ',
            ),
          ),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the control was created. ')),
        ]),
        lastUpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the control was most recently updated. ')),
        ]),
      }),
    ),
    v.description(" The metadata that's associated with the standard control or custom control. "),
  ),
  v.metadata({ ref: 'ControlMetadata' }),
)

export type ControlMetadata = v.InferOutput<typeof ControlMetadataSchema>

export const ControlMetadataListSchema = v.pipe(
  v.array(ControlMetadataSchema),
  v.metadata({ ref: 'ControlMetadataList' }),
)

export type ControlMetadataList = v.InferOutput<typeof ControlMetadataListSchema>

export const ListControlsResponseSchema = v.pipe(
  v.partial(
    v.object({
      controlMetadataList: v.intersect([
        ControlMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of control metadata objects that the <code>ListControls</code> API returned. ',
          ),
        ),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListControlsResponse' }),
)

export type ListControlsResponse = v.InferOutput<typeof ListControlsResponseSchema>

export const KeywordsSchema = v.pipe(v.array(KeywordValueSchema), v.metadata({ ref: 'Keywords' }))

export type Keywords = v.InferOutput<typeof KeywordsSchema>

export const ListKeywordsForDataSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      keywords: v.intersect([
        KeywordsSchema,
        v.pipe(v.any(), v.description(' The list of keywords for the event mapping source. ')),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListKeywordsForDataSourceResponse' }),
)

export type ListKeywordsForDataSourceResponse = v.InferOutput<
  typeof ListKeywordsForDataSourceResponseSchema
>

export const TimestampUUIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9]{10,13}_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
    v.minCodePoints(47),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'TimestampUUID' }),
)

export type TimestampUUID = v.InferOutput<typeof TimestampUUIDSchema>

export const NotificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          TimestampUUIDSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the notification. ')),
        ]),
        assessmentId: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description(' The identifier for the assessment. ')),
        ]),
        assessmentName: v.intersect([
          AssessmentNameSchema,
          v.pipe(v.any(), v.description(' The name of the related assessment. ')),
        ]),
        controlSetId: v.intersect([
          ControlSetIdSchema,
          v.pipe(v.any(), v.description(' The identifier for the control set. ')),
        ]),
        controlSetName: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies the name of the control set that the notification is about. ',
            ),
          ),
        ]),
        description: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description(' The description of the notification. ')),
        ]),
        eventTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description(' The time when the notification was sent. ')),
        ]),
        source: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description(' The sender of the notification. ')),
        ]),
      }),
    ),
    v.description(
      " The notification that informs a user of an update in Audit Manager. For example, this includes the notification that's sent when a control set is delegated for review. ",
    ),
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationsSchema = v.pipe(
  v.array(NotificationSchema),
  v.metadata({ ref: 'Notifications' }),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const ListNotificationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      notifications: v.intersect([
        NotificationsSchema,
        v.pipe(v.any(), v.description(' The returned list of notifications. ')),
      ]),
      nextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(" The pagination token that's used to fetch the next set of results. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNotificationsResponse' }),
)

export type ListNotificationsResponse = v.InferOutput<typeof ListNotificationsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of tags that the <code>ListTagsForResource</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const RegisterAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        AccountStatusSchema,
        v.pipe(v.any(), v.description(' The status of the account registration request. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterAccountResponse' }),
)

export type RegisterAccountResponse = v.InferOutput<typeof RegisterAccountResponseSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const RegisterOrganizationAdminAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      adminAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description(' The identifier for the delegated administrator account. ')),
      ]),
      organizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(v.any(), v.description(' The identifier for the organization. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterOrganizationAdminAccountResponse' }),
)

export type RegisterOrganizationAdminAccountResponse = v.InferOutput<
  typeof RegisterOrganizationAdminAccountResponseSchema
>

export const StartAssessmentFrameworkShareResponseSchema = v.pipe(
  v.partial(
    v.object({
      assessmentFrameworkShareRequest: v.intersect([
        AssessmentFrameworkShareRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            " The share request that's created by the <code>StartAssessmentFrameworkShare</code> API. ",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartAssessmentFrameworkShareResponse' }),
)

export type StartAssessmentFrameworkShareResponse = v.InferOutput<
  typeof StartAssessmentFrameworkShareResponseSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateAssessmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      assessment: v.intersect([
        AssessmentSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The response object for the <code>UpdateAssessment</code> API. This is the name of the updated assessment.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAssessmentResponse' }),
)

export type UpdateAssessmentResponse = v.InferOutput<typeof UpdateAssessmentResponseSchema>

export const UpdateAssessmentControlResponseSchema = v.pipe(
  v.partial(
    v.object({
      control: v.intersect([
        AssessmentControlSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the updated control set that the <code>UpdateAssessmentControl</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAssessmentControlResponse' }),
)

export type UpdateAssessmentControlResponse = v.InferOutput<
  typeof UpdateAssessmentControlResponseSchema
>

export const UpdateAssessmentControlSetStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      controlSet: v.intersect([
        AssessmentControlSetSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the updated control set that the <code>UpdateAssessmentControlSetStatus</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAssessmentControlSetStatusResponse' }),
)

export type UpdateAssessmentControlSetStatusResponse = v.InferOutput<
  typeof UpdateAssessmentControlSetStatusResponseSchema
>

export const UpdateAssessmentFrameworkResponseSchema = v.pipe(
  v.partial(
    v.object({
      framework: v.intersect([
        FrameworkSchema,
        v.pipe(v.any(), v.description(' The name of the framework. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAssessmentFrameworkResponse' }),
)

export type UpdateAssessmentFrameworkResponse = v.InferOutput<
  typeof UpdateAssessmentFrameworkResponseSchema
>

export const UpdateAssessmentFrameworkControlSetSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.intersect([
          ControlSetNameSchema,
          v.pipe(v.any(), v.description(' The unique identifier for the control set. ')),
        ]),
      ),
      name: v.intersect([
        ControlSetNameSchema,
        v.pipe(v.any(), v.description(' The name of the control set. ')),
      ]),
      controls: v.intersect([
        CreateAssessmentFrameworkControlsSchema,
        v.pipe(
          v.any(),
          v.description(' The list of controls that are contained within the control set. '),
        ),
      ]),
    }),
    v.description(
      " A <code>controlSet</code> entity that represents a collection of controls in Audit Manager. This doesn't contain the control set ID. ",
    ),
  ),
  v.metadata({ ref: 'UpdateAssessmentFrameworkControlSet' }),
)

export type UpdateAssessmentFrameworkControlSet = v.InferOutput<
  typeof UpdateAssessmentFrameworkControlSetSchema
>

export const UpdateAssessmentFrameworkShareResponseSchema = v.pipe(
  v.partial(
    v.object({
      assessmentFrameworkShareRequest: v.intersect([
        AssessmentFrameworkShareRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            " The updated share request that's returned by the <code>UpdateAssessmentFrameworkShare</code> operation. ",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAssessmentFrameworkShareResponse' }),
)

export type UpdateAssessmentFrameworkShareResponse = v.InferOutput<
  typeof UpdateAssessmentFrameworkShareResponseSchema
>

export const UpdateAssessmentStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      assessment: v.intersect([
        AssessmentSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the updated assessment that the <code>UpdateAssessmentStatus</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAssessmentStatusResponse' }),
)

export type UpdateAssessmentStatusResponse = v.InferOutput<
  typeof UpdateAssessmentStatusResponseSchema
>

export const UpdateControlResponseSchema = v.pipe(
  v.partial(
    v.object({
      control: v.intersect([
        ControlSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the updated control set that the <code>UpdateControl</code> API returned. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateControlResponse' }),
)

export type UpdateControlResponse = v.InferOutput<typeof UpdateControlResponseSchema>

export const UpdateSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      settings: v.intersect([
        SettingsSchema,
        v.pipe(v.any(), v.description(' The current list of settings. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSettingsResponse' }),
)

export type UpdateSettingsResponse = v.InferOutput<typeof UpdateSettingsResponseSchema>

export const ValidationErrorsSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.metadata({ ref: 'ValidationErrors' }),
)

export type ValidationErrors = v.InferOutput<typeof ValidationErrorsSchema>

export const ValidateAssessmentReportIntegrityResponseSchema = v.pipe(
  v.partial(
    v.object({
      signatureValid: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description(' Specifies whether the signature key is valid. ')),
      ]),
      signatureAlgorithm: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            " The signature algorithm that's used to code sign the assessment report file. ",
          ),
        ),
      ]),
      signatureDateTime: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The date and time signature that specifies when the assessment report was created. ',
          ),
        ),
      ]),
      signatureKeyId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The unique identifier for the validation signature key. ')),
      ]),
      validationErrors: v.intersect([
        ValidationErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Represents any errors that occurred when validating the assessment report. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ValidateAssessmentReportIntegrityResponse' }),
)

export type ValidateAssessmentReportIntegrityResponse = v.InferOutput<
  typeof ValidateAssessmentReportIntegrityResponseSchema
>

export const AssociateAssessmentReportEvidenceFolderRequestSchema = v.pipe(
  v.object({
    evidenceFolderId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(' The identifier for the folder that the evidence is stored in. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateAssessmentReportEvidenceFolderRequest' }),
)

export type AssociateAssessmentReportEvidenceFolderRequest = v.InferOutput<
  typeof AssociateAssessmentReportEvidenceFolderRequestSchema
>

export const BatchAssociateAssessmentReportEvidenceRequestSchema = v.pipe(
  v.object({
    evidenceFolderId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(' The identifier for the folder that the evidence is stored in. '),
      ),
    ]),
    evidenceIds: v.intersect([
      EvidenceIdsSchema,
      v.pipe(v.any(), v.description(' The list of evidence identifiers. ')),
    ]),
  }),
  v.metadata({ ref: 'BatchAssociateAssessmentReportEvidenceRequest' }),
)

export type BatchAssociateAssessmentReportEvidenceRequest = v.InferOutput<
  typeof BatchAssociateAssessmentReportEvidenceRequestSchema
>

export const CreateDelegationRequestsSchema = v.pipe(
  v.pipe(v.array(CreateDelegationRequestSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'CreateDelegationRequests' }),
)

export type CreateDelegationRequests = v.InferOutput<typeof CreateDelegationRequestsSchema>

export const BatchCreateDelegationByAssessmentRequestSchema = v.pipe(
  v.object({
    createDelegationRequests: v.intersect([
      CreateDelegationRequestsSchema,
      v.pipe(
        v.any(),
        v.description(' The API request to batch create delegations in Audit Manager. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchCreateDelegationByAssessmentRequest' }),
)

export type BatchCreateDelegationByAssessmentRequest = v.InferOutput<
  typeof BatchCreateDelegationByAssessmentRequestSchema
>

export const DelegationIdsSchema = v.pipe(
  v.pipe(v.array(UUIDSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'DelegationIds' }),
)

export type DelegationIds = v.InferOutput<typeof DelegationIdsSchema>

export const BatchDeleteDelegationByAssessmentRequestSchema = v.pipe(
  v.object({
    delegationIds: v.intersect([
      DelegationIdsSchema,
      v.pipe(v.any(), v.description(' The identifiers for the delegations. ')),
    ]),
  }),
  v.metadata({ ref: 'BatchDeleteDelegationByAssessmentRequest' }),
)

export type BatchDeleteDelegationByAssessmentRequest = v.InferOutput<
  typeof BatchDeleteDelegationByAssessmentRequestSchema
>

export const BatchDisassociateAssessmentReportEvidenceRequestSchema = v.pipe(
  v.object({
    evidenceFolderId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(' The identifier for the folder that the evidence is stored in. '),
      ),
    ]),
    evidenceIds: v.intersect([
      EvidenceIdsSchema,
      v.pipe(v.any(), v.description(' The list of evidence identifiers. ')),
    ]),
  }),
  v.metadata({ ref: 'BatchDisassociateAssessmentReportEvidenceRequest' }),
)

export type BatchDisassociateAssessmentReportEvidenceRequest = v.InferOutput<
  typeof BatchDisassociateAssessmentReportEvidenceRequestSchema
>

export const ManualEvidenceListSchema = v.pipe(
  v.pipe(v.array(ManualEvidenceSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'ManualEvidenceList' }),
)

export type ManualEvidenceList = v.InferOutput<typeof ManualEvidenceListSchema>

export const BatchImportEvidenceToAssessmentControlRequestSchema = v.pipe(
  v.object({
    manualEvidence: v.intersect([
      ManualEvidenceListSchema,
      v.pipe(v.any(), v.description(' The list of manual evidence objects. ')),
    ]),
  }),
  v.metadata({ ref: 'BatchImportEvidenceToAssessmentControlRequest' }),
)

export type BatchImportEvidenceToAssessmentControlRequest = v.InferOutput<
  typeof BatchImportEvidenceToAssessmentControlRequestSchema
>

export const CreateAssessmentFrameworkControlSetsSchema = v.pipe(
  v.pipe(v.array(CreateAssessmentFrameworkControlSetSchema), v.minLength(1)),
  v.metadata({ ref: 'CreateAssessmentFrameworkControlSets' }),
)

export type CreateAssessmentFrameworkControlSets = v.InferOutput<
  typeof CreateAssessmentFrameworkControlSetsSchema
>

export const CreateAssessmentFrameworkRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      FrameworkNameSchema,
      v.pipe(v.any(), v.description(' The name of the new custom framework. ')),
    ]),
    description: v.optional(
      v.intersect([
        FrameworkDescriptionSchema,
        v.pipe(v.any(), v.description(' An optional description for the new custom framework. ')),
      ]),
    ),
    complianceType: v.optional(
      v.intersect([
        ComplianceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          ),
        ),
      ]),
    ),
    controlSets: v.intersect([
      CreateAssessmentFrameworkControlSetsSchema,
      v.pipe(v.any(), v.description(' The control sets that are associated with the framework. ')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description(' The tags that are associated with the framework. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAssessmentFrameworkRequest' }),
)

export type CreateAssessmentFrameworkRequest = v.InferOutput<
  typeof CreateAssessmentFrameworkRequestSchema
>

export const QueryStatementSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(1), v.maxCodePoints(10000)),
  v.metadata({ ref: 'QueryStatement' }),
)

export type QueryStatement = v.InferOutput<typeof QueryStatementSchema>

export const CreateAssessmentReportRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      AssessmentReportNameSchema,
      v.pipe(v.any(), v.description(' The name of the new assessment report. ')),
    ]),
    description: v.optional(
      v.intersect([
        AssessmentReportDescriptionSchema,
        v.pipe(v.any(), v.description(' The description of the assessment report. ')),
      ]),
    ),
    queryStatement: v.optional(
      v.intersect([
        QueryStatementSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAssessmentReportRequest' }),
)

export type CreateAssessmentReportRequest = v.InferOutput<
  typeof CreateAssessmentReportRequestSchema
>

export const CreateAssessmentRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      AssessmentNameSchema,
      v.pipe(v.any(), v.description(' The name of the assessment to be created. ')),
    ]),
    description: v.optional(
      v.intersect([
        AssessmentDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(' The optional description of the assessment to be created. '),
        ),
      ]),
    ),
    assessmentReportsDestination: v.intersect([
      AssessmentReportsDestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          " The assessment report storage destination for the assessment that's being created. ",
        ),
      ),
    ]),
    scope: ScopeSchema,
    roles: v.intersect([
      RolesSchema,
      v.pipe(v.any(), v.description(' The list of roles for the assessment. ')),
    ]),
    frameworkId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The identifier for the framework that the assessment will be created from. ',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description(' The tags that are associated with the assessment. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAssessmentRequest' }),
)

export type CreateAssessmentRequest = v.InferOutput<typeof CreateAssessmentRequestSchema>

export const CreateControlMappingSourcesSchema = v.pipe(
  v.pipe(v.array(CreateControlMappingSourceSchema), v.minLength(1)),
  v.metadata({ ref: 'CreateControlMappingSources' }),
)

export type CreateControlMappingSources = v.InferOutput<typeof CreateControlMappingSourcesSchema>

export const CreateControlRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      ControlNameSchema,
      v.pipe(v.any(), v.description(' The name of the control. ')),
    ]),
    description: v.optional(
      v.intersect([
        ControlDescriptionSchema,
        v.pipe(v.any(), v.description(' The description of the control. ')),
      ]),
    ),
    testingInformation: v.optional(
      v.intersect([
        TestingInformationSchema,
        v.pipe(
          v.any(),
          v.description(' The steps to follow to determine if the control is satisfied. '),
        ),
      ]),
    ),
    actionPlanTitle: v.optional(
      v.intersect([
        ActionPlanTitleSchema,
        v.pipe(
          v.any(),
          v.description(' The title of the action plan for remediating the control. '),
        ),
      ]),
    ),
    actionPlanInstructions: v.optional(
      v.intersect([
        ActionPlanInstructionsSchema,
        v.pipe(
          v.any(),
          v.description(" The recommended actions to carry out if the control isn't fulfilled. "),
        ),
      ]),
    ),
    controlMappingSources: v.intersect([
      CreateControlMappingSourcesSchema,
      v.pipe(v.any(), v.description(' The data mapping sources for the control. ')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description(' The tags that are associated with the control. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateControlRequest' }),
)

export type CreateControlRequest = v.InferOutput<typeof CreateControlRequestSchema>

export const DeleteAssessmentFrameworkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssessmentFrameworkRequest' }),
)

export type DeleteAssessmentFrameworkRequest = v.InferOutput<
  typeof DeleteAssessmentFrameworkRequestSchema
>

export const ShareRequestTypeSchema = v.pipe(
  v.picklist(['SENT', 'RECEIVED']),
  v.metadata({ ref: 'ShareRequestType' }),
)

export type ShareRequestType = v.InferOutput<typeof ShareRequestTypeSchema>

export const DeleteAssessmentFrameworkShareRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssessmentFrameworkShareRequest' }),
)

export type DeleteAssessmentFrameworkShareRequest = v.InferOutput<
  typeof DeleteAssessmentFrameworkShareRequestSchema
>

export const DeleteAssessmentReportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssessmentReportRequest' }),
)

export type DeleteAssessmentReportRequest = v.InferOutput<
  typeof DeleteAssessmentReportRequestSchema
>

export const DeleteAssessmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssessmentRequest' }),
)

export type DeleteAssessmentRequest = v.InferOutput<typeof DeleteAssessmentRequestSchema>

export const DeleteControlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteControlRequest' }),
)

export type DeleteControlRequest = v.InferOutput<typeof DeleteControlRequestSchema>

export const DeregisterAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeregisterAccountRequest' }),
)

export type DeregisterAccountRequest = v.InferOutput<typeof DeregisterAccountRequestSchema>

export const DeregisterOrganizationAdminAccountRequestSchema = v.pipe(
  v.partial(
    v.object({
      adminAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description(' The identifier for the administrator account. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeregisterOrganizationAdminAccountRequest' }),
)

export type DeregisterOrganizationAdminAccountRequest = v.InferOutput<
  typeof DeregisterOrganizationAdminAccountRequestSchema
>

export const DisassociateAssessmentReportEvidenceFolderRequestSchema = v.pipe(
  v.object({
    evidenceFolderId: v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(' The unique identifier for the folder that the evidence is stored in. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateAssessmentReportEvidenceFolderRequest' }),
)

export type DisassociateAssessmentReportEvidenceFolderRequest = v.InferOutput<
  typeof DisassociateAssessmentReportEvidenceFolderRequestSchema
>

export const EvidenceAttributeKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(100)),
  v.metadata({ ref: 'EvidenceAttributeKey' }),
)

export type EvidenceAttributeKey = v.InferOutput<typeof EvidenceAttributeKeySchema>

export const GetAccountStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAccountStatusRequest' }),
)

export type GetAccountStatusRequest = v.InferOutput<typeof GetAccountStatusRequestSchema>

export const GetAssessmentFrameworkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAssessmentFrameworkRequest' }),
)

export type GetAssessmentFrameworkRequest = v.InferOutput<
  typeof GetAssessmentFrameworkRequestSchema
>

export const GetAssessmentReportUrlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAssessmentReportUrlRequest' }),
)

export type GetAssessmentReportUrlRequest = v.InferOutput<
  typeof GetAssessmentReportUrlRequestSchema
>

export const GetAssessmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAssessmentRequest' }),
)

export type GetAssessmentRequest = v.InferOutput<typeof GetAssessmentRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
    v.description('Max results in the page.'),
  ),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetChangeLogsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetChangeLogsRequest' }),
)

export type GetChangeLogsRequest = v.InferOutput<typeof GetChangeLogsRequestSchema>

export const GetControlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetControlRequest' }),
)

export type GetControlRequest = v.InferOutput<typeof GetControlRequestSchema>

export const GetDelegationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDelegationsRequest' }),
)

export type GetDelegationsRequest = v.InferOutput<typeof GetDelegationsRequestSchema>

export const GetEvidenceByEvidenceFolderRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetEvidenceByEvidenceFolderRequest' }),
)

export type GetEvidenceByEvidenceFolderRequest = v.InferOutput<
  typeof GetEvidenceByEvidenceFolderRequestSchema
>

export const GetEvidenceFolderRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetEvidenceFolderRequest' }),
)

export type GetEvidenceFolderRequest = v.InferOutput<typeof GetEvidenceFolderRequestSchema>

export const GetEvidenceFoldersByAssessmentControlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetEvidenceFoldersByAssessmentControlRequest' }),
)

export type GetEvidenceFoldersByAssessmentControlRequest = v.InferOutput<
  typeof GetEvidenceFoldersByAssessmentControlRequestSchema
>

export const GetEvidenceFoldersByAssessmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetEvidenceFoldersByAssessmentRequest' }),
)

export type GetEvidenceFoldersByAssessmentRequest = v.InferOutput<
  typeof GetEvidenceFoldersByAssessmentRequestSchema
>

export const GetEvidenceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetEvidenceRequest' }),
)

export type GetEvidenceRequest = v.InferOutput<typeof GetEvidenceRequestSchema>

export const GetInsightsByAssessmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetInsightsByAssessmentRequest' }),
)

export type GetInsightsByAssessmentRequest = v.InferOutput<
  typeof GetInsightsByAssessmentRequestSchema
>

export const GetInsightsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetInsightsRequest' }),
)

export type GetInsightsRequest = v.InferOutput<typeof GetInsightsRequestSchema>

export const GetOrganizationAdminAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetOrganizationAdminAccountRequest' }),
)

export type GetOrganizationAdminAccountRequest = v.InferOutput<
  typeof GetOrganizationAdminAccountRequestSchema
>

export const GetServicesInScopeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetServicesInScopeRequest' }),
)

export type GetServicesInScopeRequest = v.InferOutput<typeof GetServicesInScopeRequestSchema>

export const SettingAttributeSchema = v.pipe(
  v.picklist([
    'ALL',
    'IS_AWS_ORG_ENABLED',
    'SNS_TOPIC',
    'DEFAULT_ASSESSMENT_REPORTS_DESTINATION',
    'DEFAULT_PROCESS_OWNERS',
    'EVIDENCE_FINDER_ENABLEMENT',
    'DEREGISTRATION_POLICY',
  ]),
  v.metadata({ ref: 'SettingAttribute' }),
)

export type SettingAttribute = v.InferOutput<typeof SettingAttributeSchema>

export const GetSettingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSettingsRequest' }),
)

export type GetSettingsRequest = v.InferOutput<typeof GetSettingsRequestSchema>

export const ListAssessmentControlInsightsByControlDomainRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAssessmentControlInsightsByControlDomainRequest' }),
)

export type ListAssessmentControlInsightsByControlDomainRequest = v.InferOutput<
  typeof ListAssessmentControlInsightsByControlDomainRequestSchema
>

export const ListAssessmentFrameworkShareRequestsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAssessmentFrameworkShareRequestsRequest' }),
)

export type ListAssessmentFrameworkShareRequestsRequest = v.InferOutput<
  typeof ListAssessmentFrameworkShareRequestsRequestSchema
>

export const ListAssessmentFrameworksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAssessmentFrameworksRequest' }),
)

export type ListAssessmentFrameworksRequest = v.InferOutput<
  typeof ListAssessmentFrameworksRequestSchema
>

export const ListAssessmentReportsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAssessmentReportsRequest' }),
)

export type ListAssessmentReportsRequest = v.InferOutput<typeof ListAssessmentReportsRequestSchema>

export const ListAssessmentsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAssessmentsRequest' }),
)

export type ListAssessmentsRequest = v.InferOutput<typeof ListAssessmentsRequestSchema>

export const ListControlDomainInsightsByAssessmentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListControlDomainInsightsByAssessmentRequest' }),
)

export type ListControlDomainInsightsByAssessmentRequest = v.InferOutput<
  typeof ListControlDomainInsightsByAssessmentRequestSchema
>

export const ListControlDomainInsightsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListControlDomainInsightsRequest' }),
)

export type ListControlDomainInsightsRequest = v.InferOutput<
  typeof ListControlDomainInsightsRequestSchema
>

export const ListControlInsightsByControlDomainRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListControlInsightsByControlDomainRequest' }),
)

export type ListControlInsightsByControlDomainRequest = v.InferOutput<
  typeof ListControlInsightsByControlDomainRequestSchema
>

export const ListControlsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListControlsRequest' }),
)

export type ListControlsRequest = v.InferOutput<typeof ListControlsRequestSchema>

export const ListKeywordsForDataSourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListKeywordsForDataSourceRequest' }),
)

export type ListKeywordsForDataSourceRequest = v.InferOutput<
  typeof ListKeywordsForDataSourceRequestSchema
>

export const ListNotificationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListNotificationsRequest' }),
)

export type ListNotificationsRequest = v.InferOutput<typeof ListNotificationsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const RegisterAccountRequestSchema = v.pipe(
  v.partial(
    v.object({
      kmsKey: v.intersect([KmsKeySchema, v.pipe(v.any(), v.description(' The KMS key details. '))]),
      delegatedAdminAccount: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description(' The delegated administrator account for Audit Manager. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterAccountRequest' }),
)

export type RegisterAccountRequest = v.InferOutput<typeof RegisterAccountRequestSchema>

export const RegisterOrganizationAdminAccountRequestSchema = v.pipe(
  v.object({
    adminAccountId: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description(' The identifier for the delegated administrator account. ')),
    ]),
  }),
  v.metadata({ ref: 'RegisterOrganizationAdminAccountRequest' }),
)

export type RegisterOrganizationAdminAccountRequest = v.InferOutput<
  typeof RegisterOrganizationAdminAccountRequestSchema
>

export const ShareRequestActionSchema = v.pipe(
  v.picklist(['ACCEPT', 'DECLINE', 'REVOKE']),
  v.metadata({ ref: 'ShareRequestAction' }),
)

export type ShareRequestAction = v.InferOutput<typeof ShareRequestActionSchema>

export const SnsArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:.*:sns:.*|NONE/), v.minCodePoints(4), v.maxCodePoints(2048)),
  v.metadata({ ref: 'SnsArn' }),
)

export type SnsArn = v.InferOutput<typeof SnsArnSchema>

export const StartAssessmentFrameworkShareRequestSchema = v.pipe(
  v.object({
    destinationAccount: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description(' The Amazon Web Services account of the recipient. ')),
    ]),
    destinationRegion: v.intersect([
      RegionSchema,
      v.pipe(v.any(), v.description(' The Amazon Web Services Region of the recipient. ')),
    ]),
    comment: v.optional(
      v.intersect([
        ShareRequestCommentSchema,
        v.pipe(
          v.any(),
          v.description(' An optional comment from the sender about the share request. '),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartAssessmentFrameworkShareRequest' }),
)

export type StartAssessmentFrameworkShareRequest = v.InferOutput<
  typeof StartAssessmentFrameworkShareRequestSchema
>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description(' The tags that are associated with the resource. ')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAssessmentControlRequestSchema = v.pipe(
  v.partial(
    v.object({
      controlStatus: v.intersect([
        ControlStatusSchema,
        v.pipe(v.any(), v.description(' The status of the control. ')),
      ]),
      commentBody: v.intersect([
        ControlCommentBodySchema,
        v.pipe(v.any(), v.description(' The comment body text for the control. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAssessmentControlRequest' }),
)

export type UpdateAssessmentControlRequest = v.InferOutput<
  typeof UpdateAssessmentControlRequestSchema
>

export const UpdateAssessmentControlSetStatusRequestSchema = v.pipe(
  v.object({
    status: v.intersect([
      ControlSetStatusSchema,
      v.pipe(v.any(), v.description(" The status of the control set that's being updated. ")),
    ]),
    comment: v.intersect([
      DelegationCommentSchema,
      v.pipe(v.any(), v.description(" The comment that's related to the status update. ")),
    ]),
  }),
  v.metadata({ ref: 'UpdateAssessmentControlSetStatusRequest' }),
)

export type UpdateAssessmentControlSetStatusRequest = v.InferOutput<
  typeof UpdateAssessmentControlSetStatusRequestSchema
>

export const UpdateAssessmentFrameworkControlSetsSchema = v.pipe(
  v.pipe(v.array(UpdateAssessmentFrameworkControlSetSchema), v.minLength(1)),
  v.metadata({ ref: 'UpdateAssessmentFrameworkControlSets' }),
)

export type UpdateAssessmentFrameworkControlSets = v.InferOutput<
  typeof UpdateAssessmentFrameworkControlSetsSchema
>

export const UpdateAssessmentFrameworkRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      FrameworkNameSchema,
      v.pipe(v.any(), v.description(' The name of the framework to be updated. ')),
    ]),
    description: v.optional(
      v.intersect([
        FrameworkDescriptionSchema,
        v.pipe(v.any(), v.description(' The description of the updated framework. ')),
      ]),
    ),
    complianceType: v.optional(
      v.intersect([
        ComplianceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          ),
        ),
      ]),
    ),
    controlSets: v.intersect([
      UpdateAssessmentFrameworkControlSetsSchema,
      v.pipe(v.any(), v.description(' The control sets that are associated with the framework. ')),
    ]),
  }),
  v.metadata({ ref: 'UpdateAssessmentFrameworkRequest' }),
)

export type UpdateAssessmentFrameworkRequest = v.InferOutput<
  typeof UpdateAssessmentFrameworkRequestSchema
>

export const UpdateAssessmentFrameworkShareRequestSchema = v.pipe(
  v.object({
    requestType: v.intersect([
      ShareRequestTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the share request is a sent request or a received request.',
        ),
      ),
    ]),
    action: v.intersect([
      ShareRequestActionSchema,
      v.pipe(v.any(), v.description('Specifies the update action for the share request.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateAssessmentFrameworkShareRequest' }),
)

export type UpdateAssessmentFrameworkShareRequest = v.InferOutput<
  typeof UpdateAssessmentFrameworkShareRequestSchema
>

export const UpdateAssessmentRequestSchema = v.pipe(
  v.object({
    assessmentName: v.optional(
      v.intersect([
        AssessmentNameSchema,
        v.pipe(v.any(), v.description(' The name of the assessment to be updated. ')),
      ]),
    ),
    assessmentDescription: v.optional(
      v.intersect([
        AssessmentDescriptionSchema,
        v.pipe(v.any(), v.description(' The description of the assessment. ')),
      ]),
    ),
    scope: v.intersect([
      ScopeSchema,
      v.pipe(v.any(), v.description(' The scope of the assessment. ')),
    ]),
    assessmentReportsDestination: v.optional(
      v.intersect([
        AssessmentReportsDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            " The assessment report storage destination for the assessment that's being updated. ",
          ),
        ),
      ]),
    ),
    roles: v.optional(
      v.intersect([
        RolesSchema,
        v.pipe(v.any(), v.description(' The list of roles for the assessment. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAssessmentRequest' }),
)

export type UpdateAssessmentRequest = v.InferOutput<typeof UpdateAssessmentRequestSchema>

export const UpdateAssessmentStatusRequestSchema = v.pipe(
  v.object({
    status: v.intersect([
      AssessmentStatusSchema,
      v.pipe(v.any(), v.description(' The current status of the assessment. ')),
    ]),
  }),
  v.metadata({ ref: 'UpdateAssessmentStatusRequest' }),
)

export type UpdateAssessmentStatusRequest = v.InferOutput<
  typeof UpdateAssessmentStatusRequestSchema
>

export const UpdateControlRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      ControlNameSchema,
      v.pipe(v.any(), v.description(' The name of the updated control. ')),
    ]),
    description: v.optional(
      v.intersect([
        ControlDescriptionSchema,
        v.pipe(v.any(), v.description(' The optional description of the control. ')),
      ]),
    ),
    testingInformation: v.optional(
      v.intersect([
        TestingInformationSchema,
        v.pipe(
          v.any(),
          v.description(' The steps that you should follow to determine if the control is met. '),
        ),
      ]),
    ),
    actionPlanTitle: v.optional(
      v.intersect([
        ActionPlanTitleSchema,
        v.pipe(
          v.any(),
          v.description(' The title of the action plan for remediating the control. '),
        ),
      ]),
    ),
    actionPlanInstructions: v.optional(
      v.intersect([
        ActionPlanInstructionsSchema,
        v.pipe(
          v.any(),
          v.description(" The recommended actions to carry out if the control isn't fulfilled. "),
        ),
      ]),
    ),
    controlMappingSources: v.intersect([
      ControlMappingSourcesSchema,
      v.pipe(v.any(), v.description(' The data mapping sources for the control. ')),
    ]),
  }),
  v.metadata({ ref: 'UpdateControlRequest' }),
)

export type UpdateControlRequest = v.InferOutput<typeof UpdateControlRequestSchema>

export const UpdateSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      snsTopic: v.intersect([
        SnsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
          ),
        ),
      ]),
      defaultAssessmentReportsDestination: v.intersect([
        AssessmentReportsDestinationSchema,
        v.pipe(v.any(), v.description(' The default storage destination for assessment reports. ')),
      ]),
      defaultProcessOwners: v.intersect([
        RolesSchema,
        v.pipe(v.any(), v.description(' A list of the default audit owners. ')),
      ]),
      kmsKey: v.intersect([KmsKeySchema, v.pipe(v.any(), v.description(' The KMS key details. '))]),
      evidenceFinderEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
          ),
        ),
      ]),
      deregistrationPolicy: v.intersect([
        DeregistrationPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The deregistration policy for your Audit Manager data. You can use this attribute to determine how your data is handled when you deregister Audit Manager.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSettingsRequest' }),
)

export type UpdateSettingsRequest = v.InferOutput<typeof UpdateSettingsRequestSchema>

export const ValidateAssessmentReportIntegrityRequestSchema = v.pipe(
  v.object({
    s3RelativePath: v.intersect([
      S3UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ValidateAssessmentReportIntegrityRequest' }),
)

export type ValidateAssessmentReportIntegrityRequest = v.InferOutput<
  typeof ValidateAssessmentReportIntegrityRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
