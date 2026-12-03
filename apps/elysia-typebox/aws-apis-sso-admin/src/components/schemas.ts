import { t } from 'elysia'

export const AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema = t.Object({})

export const InstanceArnSchema = t.String({
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance/(sso)?ins-[a-zA-Z0-9-.]{16}',
  minLength: 10,
  maxLength: 1224,
})

export const PermissionSetArnSchema = t.String({
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet/(sso)?ins-[a-zA-Z0-9-.]{16}/ps-[a-zA-Z0-9-./]{16}',
  minLength: 10,
  maxLength: 1224,
})

export const ManagedPolicyNameSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const ManagedPolicyPathSchema = t.String({
  pattern: '((/[A-Za-z0-9\\.,\\+@=_-]+)*)/',
  minLength: 1,
  maxLength: 512,
})

export const CustomerManagedPolicyReferenceSchema = t.Object(
  {
    Name: t.Intersect([ManagedPolicyNameSchema, t.Unknown()]),
    Path: t.Optional(t.Intersect([ManagedPolicyPathSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
  },
)

export const AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    CustomerManagedPolicyReference: t.Intersect([
      CustomerManagedPolicyReferenceSchema,
      t.Unknown(),
    ]),
  },
  { title: 'AttachCustomerManagedPolicyReferenceToPermissionSetRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const AttachManagedPolicyToPermissionSetResponseSchema = t.Object({})

export const ManagedPolicyArnSchema = t.String({
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::aws:policy/[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]+',
  minLength: 20,
  maxLength: 2048,
})

export const AttachManagedPolicyToPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    ManagedPolicyArn: t.Intersect([ManagedPolicyArnSchema, t.Unknown()]),
  },
  { title: 'AttachManagedPolicyToPermissionSetRequest' },
)

export const StatusValuesSchema = t.UnionEnum(['IN_PROGRESS', 'FAILED', 'SUCCEEDED'], {
  default: undefined,
})

export const UUIdSchema = t.String({
  pattern: '\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b',
  minLength: 36,
  maxLength: 36,
})

export const ReasonSchema = t.String({ pattern: '[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*' })

export const TargetIdSchema = t.String({ pattern: '\\d{12}', minLength: 12, maxLength: 12 })

export const TargetTypeSchema = t.Literal('AWS_ACCOUNT')

export const PrincipalTypeSchema = t.UnionEnum(['USER', 'GROUP'], { default: undefined })

export const PrincipalIdSchema = t.String({
  pattern:
    '^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$',
  minLength: 1,
  maxLength: 47,
})

export const DateSchema = t.Date()

export const AccountAssignmentOperationStatusSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StatusValuesSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([UUIdSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([ReasonSchema, t.Unknown()])),
    TargetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
    PermissionSetArn: t.Optional(t.Intersect([PermissionSetArnSchema, t.Unknown()])),
    PrincipalType: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
    PrincipalId: t.Optional(t.Intersect([PrincipalIdSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'The status of the creation or deletion operation of an assignment that a principal needs to access an account.',
  },
)

export const CreateAccountAssignmentResponseSchema = t.Object({
  AccountAssignmentCreationStatus: t.Optional(
    t.Intersect([AccountAssignmentOperationStatusSchema, t.Unknown()]),
  ),
})

export const CreateAccountAssignmentRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    TargetId: t.Intersect([TargetIdSchema, t.Unknown()]),
    TargetType: t.Intersect([TargetTypeSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    PrincipalType: t.Intersect([PrincipalTypeSchema, t.Unknown()]),
    PrincipalId: t.Intersect([PrincipalIdSchema, t.Unknown()]),
  },
  { title: 'CreateAccountAssignmentRequest' },
)

export const CreateInstanceAccessControlAttributeConfigurationResponseSchema = t.Object({})

export const AccessControlAttributeKeySchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]+',
  minLength: 1,
  maxLength: 128,
})

export const AccessControlAttributeValueSourceSchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@\\[\\]\\{\\}\\$\\\\"]*',
  minLength: 0,
  maxLength: 256,
})

export const AccessControlAttributeValueSourceListSchema = t.Array(
  AccessControlAttributeValueSourceSchema,
  { minItems: 1, maxItems: 1 },
)

export const AccessControlAttributeValueSchema = t.Object(
  { Source: t.Intersect([AccessControlAttributeValueSourceListSchema, t.Unknown()]) },
  {
    description:
      'The value used for mapping a specified attribute to an identity source. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/attributemappingsconcept.html">Attribute mappings</a> in the <i>IAM Identity Center User Guide</i>.',
  },
)

export const AccessControlAttributeSchema = t.Object(
  {
    Key: t.Intersect([AccessControlAttributeKeySchema, t.Unknown()]),
    Value: t.Intersect([AccessControlAttributeValueSchema, t.Unknown()]),
  },
  {
    description:
      'These are IAM Identity Center identity store attributes that you can configure for use in attributes-based access control (ABAC). You can create permissions policies that determine who can access your AWS resources based upon the configured attribute values. When you enable ABAC and specify <code>AccessControlAttributes</code>, IAM Identity Center passes the attribute values of the authenticated user into IAM for use in policy evaluation.',
  },
)

export const AccessControlAttributeListSchema = t.Array(AccessControlAttributeSchema, {
  minItems: 0,
  maxItems: 50,
})

export const InstanceAccessControlAttributeConfigurationSchema = t.Object(
  { AccessControlAttributes: t.Intersect([AccessControlAttributeListSchema, t.Unknown()]) },
  {
    description:
      'Specifies the attributes to add to your attribute-based access control (ABAC) configuration.',
  },
)

export const CreateInstanceAccessControlAttributeConfigurationRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    InstanceAccessControlAttributeConfiguration: t.Intersect([
      InstanceAccessControlAttributeConfigurationSchema,
      t.Unknown(),
    ]),
  },
  { title: 'CreateInstanceAccessControlAttributeConfigurationRequest' },
)

export const PermissionSetNameSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 32,
})

export const PermissionSetDescriptionSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A0-\\u00FF]*',
  minLength: 1,
  maxLength: 700,
})

export const DurationSchema = t.String({
  pattern:
    '^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$',
  minLength: 1,
  maxLength: 100,
})

export const RelayStateSchema = t.String({
  pattern: '[a-zA-Z0-9&$@#\\\\\\/%?=~\\-_\'"|!:,.;*+\\[\\]\\ \\(\\)\\{\\}]+',
  minLength: 1,
  maxLength: 240,
})

export const PermissionSetSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([PermissionSetNameSchema, t.Unknown()])),
    PermissionSetArn: t.Optional(t.Intersect([PermissionSetArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PermissionSetDescriptionSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    SessionDuration: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    RelayState: t.Optional(t.Intersect([RelayStateSchema, t.Unknown()])),
  },
  { description: 'An entity that contains IAM policies.' },
)

export const CreatePermissionSetResponseSchema = t.Object({
  PermissionSet: t.Optional(t.Intersect([PermissionSetSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A set of key-value pairs that are used to manage the resource. Tags can only be applied to permission sets and cannot be applied to corresponding roles that IAM Identity Center creates in AWS accounts.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const CreatePermissionSetRequestSchema = t.Object(
  {
    Name: t.Intersect([PermissionSetNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([PermissionSetDescriptionSchema, t.Unknown()])),
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    SessionDuration: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    RelayState: t.Optional(t.Intersect([RelayStateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreatePermissionSetRequest' },
)

export const DeleteAccountAssignmentResponseSchema = t.Object({
  AccountAssignmentDeletionStatus: t.Optional(
    t.Intersect([AccountAssignmentOperationStatusSchema, t.Unknown()]),
  ),
})

export const DeleteAccountAssignmentRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    TargetId: t.Intersect([TargetIdSchema, t.Unknown()]),
    TargetType: t.Intersect([TargetTypeSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    PrincipalType: t.Intersect([PrincipalTypeSchema, t.Unknown()]),
    PrincipalId: t.Intersect([PrincipalIdSchema, t.Unknown()]),
  },
  { title: 'DeleteAccountAssignmentRequest' },
)

export const DeleteInlinePolicyFromPermissionSetResponseSchema = t.Object({})

export const DeleteInlinePolicyFromPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
  },
  { title: 'DeleteInlinePolicyFromPermissionSetRequest' },
)

export const DeleteInstanceAccessControlAttributeConfigurationResponseSchema = t.Object({})

export const DeleteInstanceAccessControlAttributeConfigurationRequestSchema = t.Object(
  { InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]) },
  { title: 'DeleteInstanceAccessControlAttributeConfigurationRequest' },
)

export const DeletePermissionSetResponseSchema = t.Object({})

export const DeletePermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
  },
  { title: 'DeletePermissionSetRequest' },
)

export const DeletePermissionsBoundaryFromPermissionSetResponseSchema = t.Object({})

export const DeletePermissionsBoundaryFromPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
  },
  { title: 'DeletePermissionsBoundaryFromPermissionSetRequest' },
)

export const DescribeAccountAssignmentCreationStatusResponseSchema = t.Object({
  AccountAssignmentCreationStatus: t.Optional(
    t.Intersect([AccountAssignmentOperationStatusSchema, t.Unknown()]),
  ),
})

export const DescribeAccountAssignmentCreationStatusRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    AccountAssignmentCreationRequestId: t.Intersect([UUIdSchema, t.Unknown()]),
  },
  { title: 'DescribeAccountAssignmentCreationStatusRequest' },
)

export const DescribeAccountAssignmentDeletionStatusResponseSchema = t.Object({
  AccountAssignmentDeletionStatus: t.Optional(
    t.Intersect([AccountAssignmentOperationStatusSchema, t.Unknown()]),
  ),
})

export const DescribeAccountAssignmentDeletionStatusRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    AccountAssignmentDeletionRequestId: t.Intersect([UUIdSchema, t.Unknown()]),
  },
  { title: 'DescribeAccountAssignmentDeletionStatusRequest' },
)

export const InstanceAccessControlAttributeConfigurationStatusSchema = t.UnionEnum(
  ['ENABLED', 'CREATION_IN_PROGRESS', 'CREATION_FAILED'],
  { default: undefined },
)

export const InstanceAccessControlAttributeConfigurationStatusReasonSchema = t.String()

export const DescribeInstanceAccessControlAttributeConfigurationResponseSchema = t.Object({
  Status: t.Optional(
    t.Intersect([InstanceAccessControlAttributeConfigurationStatusSchema, t.Unknown()]),
  ),
  StatusReason: t.Optional(
    t.Intersect([InstanceAccessControlAttributeConfigurationStatusReasonSchema, t.Unknown()]),
  ),
  InstanceAccessControlAttributeConfiguration: t.Optional(
    t.Intersect([InstanceAccessControlAttributeConfigurationSchema, t.Unknown()]),
  ),
})

export const DescribeInstanceAccessControlAttributeConfigurationRequestSchema = t.Object(
  { InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]) },
  { title: 'DescribeInstanceAccessControlAttributeConfigurationRequest' },
)

export const DescribePermissionSetResponseSchema = t.Object({
  PermissionSet: t.Optional(t.Intersect([PermissionSetSchema, t.Unknown()])),
})

export const DescribePermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
  },
  { title: 'DescribePermissionSetRequest' },
)

export const AccountIdSchema = t.String({ pattern: '\\d{12}', minLength: 12, maxLength: 12 })

export const PermissionSetProvisioningStatusSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StatusValuesSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([UUIdSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    PermissionSetArn: t.Optional(t.Intersect([PermissionSetArnSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([ReasonSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that is used to provide the status of the provisioning operation for a specified permission set.',
  },
)

export const DescribePermissionSetProvisioningStatusResponseSchema = t.Object({
  PermissionSetProvisioningStatus: t.Optional(
    t.Intersect([PermissionSetProvisioningStatusSchema, t.Unknown()]),
  ),
})

export const DescribePermissionSetProvisioningStatusRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    ProvisionPermissionSetRequestId: t.Intersect([UUIdSchema, t.Unknown()]),
  },
  { title: 'DescribePermissionSetProvisioningStatusRequest' },
)

export const DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema = t.Object({})

export const DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    CustomerManagedPolicyReference: t.Intersect([
      CustomerManagedPolicyReferenceSchema,
      t.Unknown(),
    ]),
  },
  { title: 'DetachCustomerManagedPolicyReferenceFromPermissionSetRequest' },
)

export const DetachManagedPolicyFromPermissionSetResponseSchema = t.Object({})

export const DetachManagedPolicyFromPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    ManagedPolicyArn: t.Intersect([ManagedPolicyArnSchema, t.Unknown()]),
  },
  { title: 'DetachManagedPolicyFromPermissionSetRequest' },
)

export const PermissionSetPolicyDocumentSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 10240,
})

export const GetInlinePolicyForPermissionSetResponseSchema = t.Object({
  InlinePolicy: t.Optional(t.Intersect([PermissionSetPolicyDocumentSchema, t.Unknown()])),
})

export const GetInlinePolicyForPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
  },
  { title: 'GetInlinePolicyForPermissionSetRequest' },
)

export const PermissionsBoundarySchema = t.Object(
  {
    CustomerManagedPolicyReference: t.Optional(
      t.Intersect([CustomerManagedPolicyReferenceSchema, t.Unknown()]),
    ),
    ManagedPolicyArn: t.Optional(t.Intersect([ManagedPolicyArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies the configuration of the AWS managed or customer managed policy that you want to set as a permissions boundary. Specify either <code>CustomerManagedPolicyReference</code> to use the name and path of a customer managed policy, or <code>ManagedPolicyArn</code> to use the ARN of an AWS managed policy. A permissions boundary represents the maximum permissions that any policy can grant your role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <important> <p>Policies used as permissions boundaries don\'t provide permissions. You must also attach an IAM policy to the role. To learn how the effective permissions for a role are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the <i>IAM User Guide</i>.</p> </important>',
  },
)

export const GetPermissionsBoundaryForPermissionSetResponseSchema = t.Object({
  PermissionsBoundary: t.Optional(t.Intersect([PermissionsBoundarySchema, t.Unknown()])),
})

export const GetPermissionsBoundaryForPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
  },
  { title: 'GetPermissionsBoundaryForPermissionSetRequest' },
)

export const AccountAssignmentOperationStatusMetadataSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StatusValuesSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([UUIdSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Provides information about the <a>AccountAssignment</a> creation request.' },
)

export const AccountAssignmentOperationStatusListSchema = t.Array(
  AccountAssignmentOperationStatusMetadataSchema,
)

export const TokenSchema = t.String({ pattern: '^[-a-zA-Z0-9+=/_]*', maxLength: 2048 })

export const ListAccountAssignmentCreationStatusResponseSchema = t.Object({
  AccountAssignmentsCreationStatus: t.Optional(
    t.Intersect([AccountAssignmentOperationStatusListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const OperationStatusFilterSchema = t.Object(
  { Status: t.Optional(t.Intersect([StatusValuesSchema, t.Unknown()])) },
  { description: 'Filters he operation status list based on the passed attribute value.' },
)

export const ListAccountAssignmentCreationStatusRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([OperationStatusFilterSchema, t.Unknown()])),
  },
  { title: 'ListAccountAssignmentCreationStatusRequest' },
)

export const ListAccountAssignmentDeletionStatusResponseSchema = t.Object({
  AccountAssignmentsDeletionStatus: t.Optional(
    t.Intersect([AccountAssignmentOperationStatusListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListAccountAssignmentDeletionStatusRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([OperationStatusFilterSchema, t.Unknown()])),
  },
  { title: 'ListAccountAssignmentDeletionStatusRequest' },
)

export const AccountAssignmentSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    PermissionSetArn: t.Optional(t.Intersect([PermissionSetArnSchema, t.Unknown()])),
    PrincipalType: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
    PrincipalId: t.Optional(t.Intersect([PrincipalIdSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The assignment that indicates a principal's limited access to a specified AWS account with a specified permission set.</p> <note> <p>The term <i>principal</i> here refers to a user or group that is defined in IAM Identity Center.</p> </note>",
  },
)

export const AccountAssignmentListSchema = t.Array(AccountAssignmentSchema)

export const ListAccountAssignmentsResponseSchema = t.Object({
  AccountAssignments: t.Optional(t.Intersect([AccountAssignmentListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListAccountAssignmentsRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    AccountId: t.Intersect([TargetIdSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListAccountAssignmentsRequest' },
)

export const AccountListSchema = t.Array(AccountIdSchema)

export const ListAccountsForProvisionedPermissionSetResponseSchema = t.Object({
  AccountIds: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ProvisioningStatusSchema = t.UnionEnum(
  ['LATEST_PERMISSION_SET_PROVISIONED', 'LATEST_PERMISSION_SET_NOT_PROVISIONED'],
  { default: undefined },
)

export const ListAccountsForProvisionedPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    ProvisioningStatus: t.Optional(t.Intersect([ProvisioningStatusSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListAccountsForProvisionedPermissionSetRequest' },
)

export const CustomerManagedPolicyReferenceListSchema = t.Array(
  CustomerManagedPolicyReferenceSchema,
)

export const ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema = t.Object({
  CustomerManagedPolicyReferences: t.Optional(
    t.Intersect([CustomerManagedPolicyReferenceListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListCustomerManagedPolicyReferencesInPermissionSetRequest' },
)

export const IdSchema = t.String({ pattern: '^[a-zA-Z0-9-]*', minLength: 1, maxLength: 64 })

export const InstanceMetadataSchema = t.Object(
  {
    InstanceArn: t.Optional(t.Intersect([InstanceArnSchema, t.Unknown()])),
    IdentityStoreId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { description: 'Provides information about the IAM Identity Center instance.' },
)

export const InstanceListSchema = t.Array(InstanceMetadataSchema)

export const ListInstancesResponseSchema = t.Object({
  Instances: t.Optional(t.Intersect([InstanceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListInstancesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListInstancesRequest' },
)

export const NameSchema = t.String({ minLength: 1, maxLength: 100 })

export const AttachedManagedPolicySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ManagedPolicyArnSchema, t.Unknown()])),
  },
  { description: 'A structure that stores the details of the AWS managed policy.' },
)

export const AttachedManagedPolicyListSchema = t.Array(AttachedManagedPolicySchema)

export const ListManagedPoliciesInPermissionSetResponseSchema = t.Object({
  AttachedManagedPolicies: t.Optional(t.Intersect([AttachedManagedPolicyListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListManagedPoliciesInPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListManagedPoliciesInPermissionSetRequest' },
)

export const PermissionSetProvisioningStatusMetadataSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StatusValuesSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([UUIdSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Provides information about the permission set provisioning status.' },
)

export const PermissionSetProvisioningStatusListSchema = t.Array(
  PermissionSetProvisioningStatusMetadataSchema,
)

export const ListPermissionSetProvisioningStatusResponseSchema = t.Object({
  PermissionSetsProvisioningStatus: t.Optional(
    t.Intersect([PermissionSetProvisioningStatusListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListPermissionSetProvisioningStatusRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([OperationStatusFilterSchema, t.Unknown()])),
  },
  { title: 'ListPermissionSetProvisioningStatusRequest' },
)

export const PermissionSetListSchema = t.Array(PermissionSetArnSchema)

export const ListPermissionSetsResponseSchema = t.Object({
  PermissionSets: t.Optional(t.Intersect([PermissionSetListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListPermissionSetsRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPermissionSetsRequest' },
)

export const ListPermissionSetsProvisionedToAccountResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  PermissionSets: t.Optional(t.Intersect([PermissionSetListSchema, t.Unknown()])),
})

export const ListPermissionSetsProvisionedToAccountRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    ProvisioningStatus: t.Optional(t.Intersect([ProvisioningStatusSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListPermissionSetsProvisionedToAccountRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const TaggableResourceArnSchema = t.String({
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet/(sso)?ins-[a-zA-Z0-9-.]{16}/ps-[a-zA-Z0-9-./]{16}',
  minLength: 10,
  maxLength: 2048,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    ResourceArn: t.Intersect([TaggableResourceArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const ProvisionPermissionSetResponseSchema = t.Object({
  PermissionSetProvisioningStatus: t.Optional(
    t.Intersect([PermissionSetProvisioningStatusSchema, t.Unknown()]),
  ),
})

export const ProvisionTargetTypeSchema = t.UnionEnum(['AWS_ACCOUNT', 'ALL_PROVISIONED_ACCOUNTS'], {
  default: undefined,
})

export const ProvisionPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    TargetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
    TargetType: t.Intersect([ProvisionTargetTypeSchema, t.Unknown()]),
  },
  { title: 'ProvisionPermissionSetRequest' },
)

export const PutInlinePolicyToPermissionSetResponseSchema = t.Object({})

export const PutInlinePolicyToPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    InlinePolicy: t.Intersect([PermissionSetPolicyDocumentSchema, t.Unknown()]),
  },
  { title: 'PutInlinePolicyToPermissionSetRequest' },
)

export const PutPermissionsBoundaryToPermissionSetResponseSchema = t.Object({})

export const PutPermissionsBoundaryToPermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    PermissionsBoundary: t.Intersect([PermissionsBoundarySchema, t.Unknown()]),
  },
  { title: 'PutPermissionsBoundaryToPermissionSetRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    ResourceArn: t.Intersect([TaggableResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    ResourceArn: t.Intersect([TaggableResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateInstanceAccessControlAttributeConfigurationResponseSchema = t.Object({})

export const UpdateInstanceAccessControlAttributeConfigurationRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    InstanceAccessControlAttributeConfiguration: t.Intersect([
      InstanceAccessControlAttributeConfigurationSchema,
      t.Unknown(),
    ]),
  },
  { title: 'UpdateInstanceAccessControlAttributeConfigurationRequest' },
)

export const UpdatePermissionSetResponseSchema = t.Object({})

export const UpdatePermissionSetRequestSchema = t.Object(
  {
    InstanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    PermissionSetArn: t.Intersect([PermissionSetArnSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([PermissionSetDescriptionSchema, t.Unknown()])),
    SessionDuration: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    RelayState: t.Optional(t.Intersect([RelayStateSchema, t.Unknown()])),
  },
  { title: 'UpdatePermissionSetRequest' },
)
