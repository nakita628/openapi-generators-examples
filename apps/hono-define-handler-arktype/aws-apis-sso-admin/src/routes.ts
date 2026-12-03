import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema = type({})

export type AttachCustomerManagedPolicyReferenceToPermissionSetResponse =
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema.infer

export const InstanceArnSchema = type('string')
  .and(/arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\/(sso)?ins-[a-zA-Z0-9-.]{16}/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type InstanceArn = typeof InstanceArnSchema.infer

export const PermissionSetArnSchema = type('string')
  .and(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
  )
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type PermissionSetArn = typeof PermissionSetArnSchema.infer

export const ManagedPolicyNameSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ManagedPolicyName = typeof ManagedPolicyNameSchema.infer

export const ManagedPolicyPathSchema = type('string')
  .and(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ManagedPolicyPath = typeof ManagedPolicyPathSchema.infer

export const CustomerManagedPolicyReferenceSchema = type({
  Name: type(ManagedPolicyNameSchema).and(
    type('unknown').describe(
      'The name of the IAM policy that you have configured in each account where you want to deploy your permission set.',
    ),
  ),
  'Path?': type(ManagedPolicyPathSchema).and(
    type('unknown').describe(
      'The path to the IAM policy that you have configured in each account where you want to deploy your permission set. The default is <code>/</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
)

export type CustomerManagedPolicyReference = typeof CustomerManagedPolicyReferenceSchema.infer

export const AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the <code>PermissionSet</code>.'),
  ),
  CustomerManagedPolicyReference: type(CustomerManagedPolicyReferenceSchema).and(
    type('unknown').describe(
      'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
    ),
  ),
})

export type AttachCustomerManagedPolicyReferenceToPermissionSetRequest =
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const AttachManagedPolicyToPermissionSetResponseSchema = type({})

export type AttachManagedPolicyToPermissionSetResponse =
  typeof AttachManagedPolicyToPermissionSetResponseSchema.infer

export const ManagedPolicyArnSchema = type('string')
  .and(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::aws:policy\/[\p{L}\p{M}\p{Z}\p{S}\p{N}\p{P}]+/u,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ManagedPolicyArn = typeof ManagedPolicyArnSchema.infer

export const AttachManagedPolicyToPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe(
      'The ARN of the <a>PermissionSet</a> that the managed policy should be attached to.',
    ),
  ),
  ManagedPolicyArn: type(ManagedPolicyArnSchema).and(
    type('unknown').describe('The AWS managed policy ARN to be attached to a permission set.'),
  ),
})

export type AttachManagedPolicyToPermissionSetRequest =
  typeof AttachManagedPolicyToPermissionSetRequestSchema.infer

export const StatusValuesSchema = type("'IN_PROGRESS' | 'FAILED' | 'SUCCEEDED'")

export type StatusValues = typeof StatusValuesSchema.infer

export const UUIdSchema = type('string')
  .and(/\b[0-9a-f]{8}\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\b[0-9a-f]{12}\b/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type UUId = typeof UUIdSchema.infer

export const ReasonSchema = type('string').and(/[\p{L}\p{M}\p{Z}\p{S}\p{N}\p{P}]*/u)

export type Reason = typeof ReasonSchema.infer

export const TargetIdSchema = type('string')
  .and(/\d{12}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type TargetId = typeof TargetIdSchema.infer

export const TargetTypeSchema = type("'AWS_ACCOUNT'")

export type TargetType = typeof TargetTypeSchema.infer

export const PrincipalTypeSchema = type("'USER' | 'GROUP'")

export type PrincipalType = typeof PrincipalTypeSchema.infer

export const PrincipalIdSchema = type('string')
  .and(
    /^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 47 || ctx.mustBe('at most 47 characters'))

export type PrincipalId = typeof PrincipalIdSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const AccountAssignmentOperationStatusSchema = type({
  'Status?': type(StatusValuesSchema).and(
    type('unknown').describe('The status of the permission set provisioning process.'),
  ),
  'RequestId?': type(UUIdSchema).and(
    type('unknown').describe(
      'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
    ),
  ),
  'FailureReason?': type(ReasonSchema).and(
    type('unknown').describe(
      'The message that contains an error or exception in case of an operation failure.',
    ),
  ),
  'TargetId?': type(TargetIdSchema).and(
    type('unknown').describe(
      'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
    ),
  ),
  'TargetType?': type(TargetTypeSchema).and(
    type('unknown').describe('The entity type for which the assignment will be created.'),
  ),
  'PermissionSetArn?': type(PermissionSetArnSchema).and(
    type('unknown').describe(
      'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'PrincipalType?': type(PrincipalTypeSchema).and(
    type('unknown').describe('The entity type for which the assignment will be created.'),
  ),
  'PrincipalId?': type(PrincipalIdSchema).and(
    type('unknown').describe(
      'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
    ),
  ),
  'CreatedDate?': type(DateSchema).and(
    type('unknown').describe('The date that the permission set was created.'),
  ),
}).describe(
  'The status of the creation or deletion operation of an assignment that a principal needs to access an account.',
)

export type AccountAssignmentOperationStatus = typeof AccountAssignmentOperationStatusSchema.infer

export const CreateAccountAssignmentResponseSchema = type({
  'AccountAssignmentCreationStatus?': type(AccountAssignmentOperationStatusSchema).and(
    type('unknown').describe('The status object for the account assignment creation operation.'),
  ),
})

export type CreateAccountAssignmentResponse = typeof CreateAccountAssignmentResponseSchema.infer

export const CreateAccountAssignmentRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  TargetId: type(TargetIdSchema).and(
    type('unknown').describe(
      'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
    ),
  ),
  TargetType: type(TargetTypeSchema).and(
    type('unknown').describe('The entity type for which the assignment will be created.'),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe(
      'The ARN of the permission set that the admin wants to grant the principal access to.',
    ),
  ),
  PrincipalType: type(PrincipalTypeSchema).and(
    type('unknown').describe('The entity type for which the assignment will be created.'),
  ),
  PrincipalId: type(PrincipalIdSchema).and(
    type('unknown').describe(
      'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
    ),
  ),
})

export type CreateAccountAssignmentRequest = typeof CreateAccountAssignmentRequestSchema.infer

export const CreateInstanceAccessControlAttributeConfigurationResponseSchema = type({})

export type CreateInstanceAccessControlAttributeConfigurationResponse =
  typeof CreateInstanceAccessControlAttributeConfigurationResponseSchema.infer

export const AccessControlAttributeKeySchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AccessControlAttributeKey = typeof AccessControlAttributeKeySchema.infer

export const AccessControlAttributeValueSourceSchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@\[\]\{\}\$\\"]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AccessControlAttributeValueSource = typeof AccessControlAttributeValueSourceSchema.infer

export const AccessControlAttributeValueSourceListSchema = type(
  type(AccessControlAttributeValueSourceSchema).array(),
).and(type('unknown[] == 1'))

export type AccessControlAttributeValueSourceList =
  typeof AccessControlAttributeValueSourceListSchema.infer

export const AccessControlAttributeValueSchema = type({
  Source: type(AccessControlAttributeValueSourceListSchema).and(
    type('unknown').describe(
      'The identity source to use when mapping a specified attribute to IAM Identity Center.',
    ),
  ),
}).describe(
  'The value used for mapping a specified attribute to an identity source. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/attributemappingsconcept.html">Attribute mappings</a> in the <i>IAM Identity Center User Guide</i>.',
)

export type AccessControlAttributeValue = typeof AccessControlAttributeValueSchema.infer

export const AccessControlAttributeSchema = type({
  Key: type(AccessControlAttributeKeySchema).and(
    type('unknown').describe(
      'The name of the attribute associated with your identities in your identity source. This is used to map a specified attribute in your identity source with an attribute in IAM Identity Center.',
    ),
  ),
  Value: type(AccessControlAttributeValueSchema).and(
    type('unknown').describe(
      'The value used for mapping a specified attribute to an identity source.',
    ),
  ),
}).describe(
  'These are IAM Identity Center identity store attributes that you can configure for use in attributes-based access control (ABAC). You can create permissions policies that determine who can access your AWS resources based upon the configured attribute values. When you enable ABAC and specify <code>AccessControlAttributes</code>, IAM Identity Center passes the attribute values of the authenticated user into IAM for use in policy evaluation.',
)

export type AccessControlAttribute = typeof AccessControlAttributeSchema.infer

export const AccessControlAttributeListSchema = type(
  type(AccessControlAttributeSchema).array(),
).and(type('0 <= unknown[] <= 50'))

export type AccessControlAttributeList = typeof AccessControlAttributeListSchema.infer

export const InstanceAccessControlAttributeConfigurationSchema = type({
  AccessControlAttributes: type(AccessControlAttributeListSchema).and(
    type('unknown').describe(
      'Lists the attributes that are configured for ABAC in the specified IAM Identity Center instance.',
    ),
  ),
}).describe(
  'Specifies the attributes to add to your attribute-based access control (ABAC) configuration.',
)

export type InstanceAccessControlAttributeConfiguration =
  typeof InstanceAccessControlAttributeConfigurationSchema.infer

export const CreateInstanceAccessControlAttributeConfigurationRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed.',
    ),
  ),
  InstanceAccessControlAttributeConfiguration: type(
    InstanceAccessControlAttributeConfigurationSchema,
  ).and(
    type('unknown').describe(
      'Specifies the IAM Identity Center identity store attributes to add to your ABAC configuration. When using an external identity provider as an identity source, you can pass attributes through the SAML assertion. Doing so provides an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center will replace the attribute value with the value from the IAM Identity Center identity store.',
    ),
  ),
})

export type CreateInstanceAccessControlAttributeConfigurationRequest =
  typeof CreateInstanceAccessControlAttributeConfigurationRequestSchema.infer

export const PermissionSetNameSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type PermissionSetName = typeof PermissionSetNameSchema.infer

export const PermissionSetDescriptionSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A0-\u00FF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 700 || ctx.mustBe('at most 700 characters'))

export type PermissionSetDescription = typeof PermissionSetDescriptionSchema.infer

export const DurationSchema = type('string')
  .and(
    /^(-?)P(?=\d|T\d)(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)([DW]))?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Duration = typeof DurationSchema.infer

export const RelayStateSchema = type('string')
  .and(/[a-zA-Z0-9&$@#\\\/%?=~\-_'"|!:,.;*+\[\]\ \(\)\{\}]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters'))

export type RelayState = typeof RelayStateSchema.infer

export const PermissionSetSchema = type({
  'Name?': type(PermissionSetNameSchema).and(
    type('unknown').describe('The name of the permission set.'),
  ),
  'PermissionSetArn?': type(PermissionSetArnSchema).and(
    type('unknown').describe(
      'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'Description?': type(PermissionSetDescriptionSchema).and(
    type('unknown').describe('The description of the <a>PermissionSet</a>.'),
  ),
  'CreatedDate?': type(DateSchema).and(
    type('unknown').describe('The date that the permission set was created.'),
  ),
  'SessionDuration?': type(DurationSchema).and(
    type('unknown').describe(
      'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
    ),
  ),
  'RelayState?': type(RelayStateSchema).and(
    type('unknown').describe(
      'Used to redirect users within the application during the federation authentication process.',
    ),
  ),
}).describe('An entity that contains IAM policies.')

export type PermissionSet = typeof PermissionSetSchema.infer

export const CreatePermissionSetResponseSchema = type({
  'PermissionSet?': type(PermissionSetSchema).and(
    type('unknown').describe('Defines the level of access on an AWS account.'),
  ),
})

export type CreatePermissionSetResponse = typeof CreatePermissionSetResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key for the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe(
  'A set of key-value pairs that are used to manage the resource. Tags can only be applied to permission sets and cannot be applied to corresponding roles that IAM Identity Center creates in AWS accounts.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagList = typeof TagListSchema.infer

export const CreatePermissionSetRequestSchema = type({
  Name: type(PermissionSetNameSchema).and(
    type('unknown').describe('The name of the <a>PermissionSet</a>.'),
  ),
  'Description?': type(PermissionSetDescriptionSchema).and(
    type('unknown').describe('The description of the <a>PermissionSet</a>.'),
  ),
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'SessionDuration?': type(DurationSchema).and(
    type('unknown').describe(
      'The length of time that the application user sessions are valid in the ISO-8601 standard.',
    ),
  ),
  'RelayState?': type(RelayStateSchema).and(
    type('unknown').describe(
      'Used to redirect users within the application during the federation authentication process.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to attach to the new <a>PermissionSet</a>.'),
  ),
})

export type CreatePermissionSetRequest = typeof CreatePermissionSetRequestSchema.infer

export const DeleteAccountAssignmentResponseSchema = type({
  'AccountAssignmentDeletionStatus?': type(AccountAssignmentOperationStatusSchema).and(
    type('unknown').describe('The status object for the account assignment deletion operation.'),
  ),
})

export type DeleteAccountAssignmentResponse = typeof DeleteAccountAssignmentResponseSchema.infer

export const DeleteAccountAssignmentRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  TargetId: type(TargetIdSchema).and(
    type('unknown').describe(
      'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
    ),
  ),
  TargetType: type(TargetTypeSchema).and(
    type('unknown').describe('The entity type for which the assignment will be deleted.'),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the permission set that will be used to remove access.'),
  ),
  PrincipalType: type(PrincipalTypeSchema).and(
    type('unknown').describe('The entity type for which the assignment will be deleted.'),
  ),
  PrincipalId: type(PrincipalIdSchema).and(
    type('unknown').describe(
      'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
    ),
  ),
})

export type DeleteAccountAssignmentRequest = typeof DeleteAccountAssignmentRequestSchema.infer

export const DeleteInlinePolicyFromPermissionSetResponseSchema = type({})

export type DeleteInlinePolicyFromPermissionSetResponse =
  typeof DeleteInlinePolicyFromPermissionSetResponseSchema.infer

export const DeleteInlinePolicyFromPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the permission set that will be used to remove access.'),
  ),
})

export type DeleteInlinePolicyFromPermissionSetRequest =
  typeof DeleteInlinePolicyFromPermissionSetRequestSchema.infer

export const DeleteInstanceAccessControlAttributeConfigurationResponseSchema = type({})

export type DeleteInstanceAccessControlAttributeConfigurationResponse =
  typeof DeleteInstanceAccessControlAttributeConfigurationResponseSchema.infer

export const DeleteInstanceAccessControlAttributeConfigurationRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed.',
    ),
  ),
})

export type DeleteInstanceAccessControlAttributeConfigurationRequest =
  typeof DeleteInstanceAccessControlAttributeConfigurationRequestSchema.infer

export const DeletePermissionSetResponseSchema = type({})

export type DeletePermissionSetResponse = typeof DeletePermissionSetResponseSchema.infer

export const DeletePermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the permission set that should be deleted.'),
  ),
})

export type DeletePermissionSetRequest = typeof DeletePermissionSetRequestSchema.infer

export const DeletePermissionsBoundaryFromPermissionSetResponseSchema = type({})

export type DeletePermissionsBoundaryFromPermissionSetResponse =
  typeof DeletePermissionsBoundaryFromPermissionSetResponseSchema.infer

export const DeletePermissionsBoundaryFromPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the <code>PermissionSet</code>.'),
  ),
})

export type DeletePermissionsBoundaryFromPermissionSetRequest =
  typeof DeletePermissionsBoundaryFromPermissionSetRequestSchema.infer

export const DescribeAccountAssignmentCreationStatusResponseSchema = type({
  'AccountAssignmentCreationStatus?': type(AccountAssignmentOperationStatusSchema).and(
    type('unknown').describe('The status object for the account assignment creation operation.'),
  ),
})

export type DescribeAccountAssignmentCreationStatusResponse =
  typeof DescribeAccountAssignmentCreationStatusResponseSchema.infer

export const DescribeAccountAssignmentCreationStatusRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  AccountAssignmentCreationRequestId: type(UUIdSchema).and(
    type('unknown').describe(
      'The identifier that is used to track the request operation progress.',
    ),
  ),
})

export type DescribeAccountAssignmentCreationStatusRequest =
  typeof DescribeAccountAssignmentCreationStatusRequestSchema.infer

export const DescribeAccountAssignmentDeletionStatusResponseSchema = type({
  'AccountAssignmentDeletionStatus?': type(AccountAssignmentOperationStatusSchema).and(
    type('unknown').describe('The status object for the account assignment deletion operation.'),
  ),
})

export type DescribeAccountAssignmentDeletionStatusResponse =
  typeof DescribeAccountAssignmentDeletionStatusResponseSchema.infer

export const DescribeAccountAssignmentDeletionStatusRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  AccountAssignmentDeletionRequestId: type(UUIdSchema).and(
    type('unknown').describe(
      'The identifier that is used to track the request operation progress.',
    ),
  ),
})

export type DescribeAccountAssignmentDeletionStatusRequest =
  typeof DescribeAccountAssignmentDeletionStatusRequestSchema.infer

export const InstanceAccessControlAttributeConfigurationStatusSchema = type(
  "'ENABLED' | 'CREATION_IN_PROGRESS' | 'CREATION_FAILED'",
)

export type InstanceAccessControlAttributeConfigurationStatus =
  typeof InstanceAccessControlAttributeConfigurationStatusSchema.infer

export const InstanceAccessControlAttributeConfigurationStatusReasonSchema = type('string')

export type InstanceAccessControlAttributeConfigurationStatusReason =
  typeof InstanceAccessControlAttributeConfigurationStatusReasonSchema.infer

export const DescribeInstanceAccessControlAttributeConfigurationResponseSchema = type({
  'Status?': type(InstanceAccessControlAttributeConfigurationStatusSchema).and(
    type('unknown').describe('The status of the attribute configuration process.'),
  ),
  'StatusReason?': type(InstanceAccessControlAttributeConfigurationStatusReasonSchema).and(
    type('unknown').describe(
      'Provides more details about the current status of the specified attribute.',
    ),
  ),
  'InstanceAccessControlAttributeConfiguration?': type(
    InstanceAccessControlAttributeConfigurationSchema,
  ).and(
    type('unknown').describe(
      'Gets the list of IAM Identity Center identity store attributes that have been added to your ABAC configuration.',
    ),
  ),
})

export type DescribeInstanceAccessControlAttributeConfigurationResponse =
  typeof DescribeInstanceAccessControlAttributeConfigurationResponseSchema.infer

export const DescribeInstanceAccessControlAttributeConfigurationRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed.',
    ),
  ),
})

export type DescribeInstanceAccessControlAttributeConfigurationRequest =
  typeof DescribeInstanceAccessControlAttributeConfigurationRequestSchema.infer

export const DescribePermissionSetResponseSchema = type({
  'PermissionSet?': type(PermissionSetSchema).and(
    type('unknown').describe('Describes the level of access on an AWS account.'),
  ),
})

export type DescribePermissionSetResponse = typeof DescribePermissionSetResponseSchema.infer

export const DescribePermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the permission set. '),
  ),
})

export type DescribePermissionSetRequest = typeof DescribePermissionSetRequestSchema.infer

export const AccountIdSchema = type('string')
  .and(/\d{12}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const PermissionSetProvisioningStatusSchema = type({
  'Status?': type(StatusValuesSchema).and(
    type('unknown').describe('The status of the permission set provisioning process.'),
  ),
  'RequestId?': type(UUIdSchema).and(
    type('unknown').describe(
      'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
    ),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The identifier of the AWS account from which to list the assignments.',
    ),
  ),
  'PermissionSetArn?': type(PermissionSetArnSchema).and(
    type('unknown').describe(
      'The ARN of the permission set that is being provisioned. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'FailureReason?': type(ReasonSchema).and(
    type('unknown').describe(
      'The message that contains an error or exception in case of an operation failure.',
    ),
  ),
  'CreatedDate?': type(DateSchema).and(
    type('unknown').describe('The date that the permission set was created.'),
  ),
}).describe(
  'A structure that is used to provide the status of the provisioning operation for a specified permission set.',
)

export type PermissionSetProvisioningStatus = typeof PermissionSetProvisioningStatusSchema.infer

export const DescribePermissionSetProvisioningStatusResponseSchema = type({
  'PermissionSetProvisioningStatus?': type(PermissionSetProvisioningStatusSchema).and(
    type('unknown').describe('The status object for the permission set provisioning operation.'),
  ),
})

export type DescribePermissionSetProvisioningStatusResponse =
  typeof DescribePermissionSetProvisioningStatusResponseSchema.infer

export const DescribePermissionSetProvisioningStatusRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  ProvisionPermissionSetRequestId: type(UUIdSchema).and(
    type('unknown').describe(
      'The identifier that is provided by the <a>ProvisionPermissionSet</a> call to retrieve the current status of the provisioning workflow.',
    ),
  ),
})

export type DescribePermissionSetProvisioningStatusRequest =
  typeof DescribePermissionSetProvisioningStatusRequestSchema.infer

export const DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema = type({})

export type DetachCustomerManagedPolicyReferenceFromPermissionSetResponse =
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema.infer

export const DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the <code>PermissionSet</code>.'),
  ),
  CustomerManagedPolicyReference: type(CustomerManagedPolicyReferenceSchema).and(
    type('unknown').describe(
      'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
    ),
  ),
})

export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequest =
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema.infer

export const DetachManagedPolicyFromPermissionSetResponseSchema = type({})

export type DetachManagedPolicyFromPermissionSetResponse =
  typeof DetachManagedPolicyFromPermissionSetResponseSchema.infer

export const DetachManagedPolicyFromPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe(
      'The ARN of the <a>PermissionSet</a> from which the policy should be detached.',
    ),
  ),
  ManagedPolicyArn: type(ManagedPolicyArnSchema).and(
    type('unknown').describe('The AWS managed policy ARN to be detached from a permission set.'),
  ),
})

export type DetachManagedPolicyFromPermissionSetRequest =
  typeof DetachManagedPolicyFromPermissionSetRequestSchema.infer

export const PermissionSetPolicyDocumentSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))

export type PermissionSetPolicyDocument = typeof PermissionSetPolicyDocumentSchema.infer

export const GetInlinePolicyForPermissionSetResponseSchema = type({
  'InlinePolicy?': type(PermissionSetPolicyDocumentSchema).and(
    type('unknown').describe('The inline policy that is attached to the permission set.'),
  ),
})

export type GetInlinePolicyForPermissionSetResponse =
  typeof GetInlinePolicyForPermissionSetResponseSchema.infer

export const GetInlinePolicyForPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the permission set.'),
  ),
})

export type GetInlinePolicyForPermissionSetRequest =
  typeof GetInlinePolicyForPermissionSetRequestSchema.infer

export const PermissionsBoundarySchema = type({
  'CustomerManagedPolicyReference?': type(CustomerManagedPolicyReferenceSchema).and(
    type('unknown').describe(
      'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
    ),
  ),
  'ManagedPolicyArn?': type(ManagedPolicyArnSchema).and(
    type('unknown').describe(
      'The AWS managed policy ARN that you want to attach to a permission set as a permissions boundary.',
    ),
  ),
}).describe(
  '<p>Specifies the configuration of the AWS managed or customer managed policy that you want to set as a permissions boundary. Specify either <code>CustomerManagedPolicyReference</code> to use the name and path of a customer managed policy, or <code>ManagedPolicyArn</code> to use the ARN of an AWS managed policy. A permissions boundary represents the maximum permissions that any policy can grant your role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <important> <p>Policies used as permissions boundaries don\'t provide permissions. You must also attach an IAM policy to the role. To learn how the effective permissions for a role are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the <i>IAM User Guide</i>.</p> </important>',
)

export type PermissionsBoundary = typeof PermissionsBoundarySchema.infer

export const GetPermissionsBoundaryForPermissionSetResponseSchema = type({
  'PermissionsBoundary?': type(PermissionsBoundarySchema).and(
    type('unknown').describe('The permissions boundary attached to the specified permission set.'),
  ),
})

export type GetPermissionsBoundaryForPermissionSetResponse =
  typeof GetPermissionsBoundaryForPermissionSetResponseSchema.infer

export const GetPermissionsBoundaryForPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the <code>PermissionSet</code>.'),
  ),
})

export type GetPermissionsBoundaryForPermissionSetRequest =
  typeof GetPermissionsBoundaryForPermissionSetRequestSchema.infer

export const AccountAssignmentOperationStatusMetadataSchema = type({
  'Status?': type(StatusValuesSchema).and(
    type('unknown').describe('The status of the permission set provisioning process.'),
  ),
  'RequestId?': type(UUIdSchema).and(
    type('unknown').describe(
      'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
    ),
  ),
  'CreatedDate?': type(DateSchema).and(
    type('unknown').describe('The date that the permission set was created.'),
  ),
}).describe('Provides information about the <a>AccountAssignment</a> creation request.')

export type AccountAssignmentOperationStatusMetadata =
  typeof AccountAssignmentOperationStatusMetadataSchema.infer

export const AccountAssignmentOperationStatusListSchema = type(
  AccountAssignmentOperationStatusMetadataSchema,
).array()

export type AccountAssignmentOperationStatusList =
  typeof AccountAssignmentOperationStatusListSchema.infer

export const TokenSchema = type('string')
  .and(/^[-a-zA-Z0-9+=\/_]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Token = typeof TokenSchema.infer

export const ListAccountAssignmentCreationStatusResponseSchema = type({
  'AccountAssignmentsCreationStatus?': type(AccountAssignmentOperationStatusListSchema).and(
    type('unknown').describe('The status object for the account assignment creation operation.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListAccountAssignmentCreationStatusResponse =
  typeof ListAccountAssignmentCreationStatusResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const OperationStatusFilterSchema = type({
  'Status?': type(StatusValuesSchema).and(
    type('unknown').describe('Filters the list operations result based on the status attribute.'),
  ),
}).describe('Filters he operation status list based on the passed attribute value.')

export type OperationStatusFilter = typeof OperationStatusFilterSchema.infer

export const ListAccountAssignmentCreationStatusRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to display for the assignment.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
  'Filter?': type(OperationStatusFilterSchema).and(
    type('unknown').describe('Filters results based on the passed attribute value.'),
  ),
})

export type ListAccountAssignmentCreationStatusRequest =
  typeof ListAccountAssignmentCreationStatusRequestSchema.infer

export const ListAccountAssignmentDeletionStatusResponseSchema = type({
  'AccountAssignmentsDeletionStatus?': type(AccountAssignmentOperationStatusListSchema).and(
    type('unknown').describe('The status object for the account assignment deletion operation.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListAccountAssignmentDeletionStatusResponse =
  typeof ListAccountAssignmentDeletionStatusResponseSchema.infer

export const ListAccountAssignmentDeletionStatusRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to display for the assignment.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
  'Filter?': type(OperationStatusFilterSchema).and(
    type('unknown').describe('Filters results based on the passed attribute value.'),
  ),
})

export type ListAccountAssignmentDeletionStatusRequest =
  typeof ListAccountAssignmentDeletionStatusRequestSchema.infer

export const AccountAssignmentSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The identifier of the AWS account.'),
  ),
  'PermissionSetArn?': type(PermissionSetArnSchema).and(
    type('unknown').describe(
      'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'PrincipalType?': type(PrincipalTypeSchema).and(
    type('unknown').describe('The entity type for which the assignment will be created.'),
  ),
  'PrincipalId?': type(PrincipalIdSchema).and(
    type('unknown').describe(
      'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
    ),
  ),
}).describe(
  "<p>The assignment that indicates a principal's limited access to a specified AWS account with a specified permission set.</p> <note> <p>The term <i>principal</i> here refers to a user or group that is defined in IAM Identity Center.</p> </note>",
)

export type AccountAssignment = typeof AccountAssignmentSchema.infer

export const AccountAssignmentListSchema = type(AccountAssignmentSchema).array()

export type AccountAssignmentList = typeof AccountAssignmentListSchema.infer

export const ListAccountAssignmentsResponseSchema = type({
  'AccountAssignments?': type(AccountAssignmentListSchema).and(
    type('unknown').describe(
      'The list of assignments that match the input AWS account and permission set.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListAccountAssignmentsResponse = typeof ListAccountAssignmentsResponseSchema.infer

export const ListAccountAssignmentsRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  AccountId: type(TargetIdSchema).and(
    type('unknown').describe(
      'The identifier of the AWS account from which to list the assignments.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the permission set from which to list assignments.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to display for the assignment.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListAccountAssignmentsRequest = typeof ListAccountAssignmentsRequestSchema.infer

export const AccountListSchema = type(AccountIdSchema).array()

export type AccountList = typeof AccountListSchema.infer

export const ListAccountsForProvisionedPermissionSetResponseSchema = type({
  'AccountIds?': type(AccountListSchema).and(
    type('unknown').describe('The list of AWS <code>AccountIds</code>.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListAccountsForProvisionedPermissionSetResponse =
  typeof ListAccountsForProvisionedPermissionSetResponseSchema.infer

export const ProvisioningStatusSchema = type(
  "'LATEST_PERMISSION_SET_PROVISIONED' | 'LATEST_PERMISSION_SET_NOT_PROVISIONED'",
)

export type ProvisioningStatus = typeof ProvisioningStatusSchema.infer

export const ListAccountsForProvisionedPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe(
      'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
    ),
  ),
  'ProvisioningStatus?': type(ProvisioningStatusSchema).and(
    type('unknown').describe('The permission set provisioning status for an AWS account.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to display for the <a>PermissionSet</a>.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListAccountsForProvisionedPermissionSetRequest =
  typeof ListAccountsForProvisionedPermissionSetRequestSchema.infer

export const CustomerManagedPolicyReferenceListSchema = type(
  CustomerManagedPolicyReferenceSchema,
).array()

export type CustomerManagedPolicyReferenceList =
  typeof CustomerManagedPolicyReferenceListSchema.infer

export const ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema = type({
  'CustomerManagedPolicyReferences?': type(CustomerManagedPolicyReferenceListSchema).and(
    type('unknown').describe(
      'Specifies the names and paths of the customer managed policies that you have attached to your permission set.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListCustomerManagedPolicyReferencesInPermissionSetResponse =
  typeof ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema.infer

export const ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the <code>PermissionSet</code>. '),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to display for the list call.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListCustomerManagedPolicyReferencesInPermissionSetRequest =
  typeof ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema.infer

export const IdSchema = type('string')
  .and(/^[a-zA-Z0-9-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Id = typeof IdSchema.infer

export const InstanceMetadataSchema = type({
  'InstanceArn?': type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'IdentityStoreId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the identity store that is connected to the IAM Identity Center instance.',
    ),
  ),
}).describe('Provides information about the IAM Identity Center instance.')

export type InstanceMetadata = typeof InstanceMetadataSchema.infer

export const InstanceListSchema = type(InstanceMetadataSchema).array()

export type InstanceList = typeof InstanceListSchema.infer

export const ListInstancesResponseSchema = type({
  'Instances?': type(InstanceListSchema).and(
    type('unknown').describe(
      'Lists the IAM Identity Center instances that the caller has access to.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListInstancesResponse = typeof ListInstancesResponseSchema.infer

export const ListInstancesRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to display for the instance.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListInstancesRequest = typeof ListInstancesRequestSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Name = typeof NameSchema.infer

export const AttachedManagedPolicySchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the AWS managed policy.')),
  'Arn?': type(ManagedPolicyArnSchema).and(
    type('unknown').describe(
      'The ARN of the AWS managed policy. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
}).describe('A structure that stores the details of the AWS managed policy.')

export type AttachedManagedPolicy = typeof AttachedManagedPolicySchema.infer

export const AttachedManagedPolicyListSchema = type(AttachedManagedPolicySchema).array()

export type AttachedManagedPolicyList = typeof AttachedManagedPolicyListSchema.infer

export const ListManagedPoliciesInPermissionSetResponseSchema = type({
  'AttachedManagedPolicies?': type(AttachedManagedPolicyListSchema).and(
    type('unknown').describe('An array of the <a>AttachedManagedPolicy</a> data type object.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListManagedPoliciesInPermissionSetResponse =
  typeof ListManagedPoliciesInPermissionSetResponseSchema.infer

export const ListManagedPoliciesInPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe(
      'The ARN of the <a>PermissionSet</a> whose managed policies will be listed.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to display for the <a>PermissionSet</a>.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListManagedPoliciesInPermissionSetRequest =
  typeof ListManagedPoliciesInPermissionSetRequestSchema.infer

export const PermissionSetProvisioningStatusMetadataSchema = type({
  'Status?': type(StatusValuesSchema).and(
    type('unknown').describe('The status of the permission set provisioning process.'),
  ),
  'RequestId?': type(UUIdSchema).and(
    type('unknown').describe(
      'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
    ),
  ),
  'CreatedDate?': type(DateSchema).and(
    type('unknown').describe('The date that the permission set was created.'),
  ),
}).describe('Provides information about the permission set provisioning status.')

export type PermissionSetProvisioningStatusMetadata =
  typeof PermissionSetProvisioningStatusMetadataSchema.infer

export const PermissionSetProvisioningStatusListSchema = type(
  PermissionSetProvisioningStatusMetadataSchema,
).array()

export type PermissionSetProvisioningStatusList =
  typeof PermissionSetProvisioningStatusListSchema.infer

export const ListPermissionSetProvisioningStatusResponseSchema = type({
  'PermissionSetsProvisioningStatus?': type(PermissionSetProvisioningStatusListSchema).and(
    type('unknown').describe('The status object for the permission set provisioning operation.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListPermissionSetProvisioningStatusResponse =
  typeof ListPermissionSetProvisioningStatusResponseSchema.infer

export const ListPermissionSetProvisioningStatusRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to display for the assignment.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
  'Filter?': type(OperationStatusFilterSchema).and(
    type('unknown').describe('Filters results based on the passed attribute value.'),
  ),
})

export type ListPermissionSetProvisioningStatusRequest =
  typeof ListPermissionSetProvisioningStatusRequestSchema.infer

export const PermissionSetListSchema = type(PermissionSetArnSchema).array()

export type PermissionSetList = typeof PermissionSetListSchema.infer

export const ListPermissionSetsResponseSchema = type({
  'PermissionSets?': type(PermissionSetListSchema).and(
    type('unknown').describe('Defines the level of access on an AWS account.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListPermissionSetsResponse = typeof ListPermissionSetsResponseSchema.infer

export const ListPermissionSetsRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to display for the assignment.'),
  ),
})

export type ListPermissionSetsRequest = typeof ListPermissionSetsRequestSchema.infer

export const ListPermissionSetsProvisionedToAccountResponseSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
  'PermissionSets?': type(PermissionSetListSchema).and(
    type('unknown').describe('Defines the level of access that an AWS account has.'),
  ),
})

export type ListPermissionSetsProvisionedToAccountResponse =
  typeof ListPermissionSetsProvisionedToAccountResponseSchema.infer

export const ListPermissionSetsProvisionedToAccountRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The identifier of the AWS account from which to list the assignments.',
    ),
  ),
  'ProvisioningStatus?': type(ProvisioningStatusSchema).and(
    type('unknown').describe('The status object for the permission set provisioning operation.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to display for the assignment.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListPermissionSetsProvisionedToAccountRequest =
  typeof ListPermissionSetsProvisionedToAccountRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A set of key-value pairs that are used to manage the resource.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TaggableResourceArnSchema = type('string')
  .and(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
  )
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type TaggableResourceArn = typeof TaggableResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  ResourceArn: type(TaggableResourceArnSchema).and(
    type('unknown').describe('The ARN of the resource with the tags to be listed.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ProvisionPermissionSetResponseSchema = type({
  'PermissionSetProvisioningStatus?': type(PermissionSetProvisioningStatusSchema).and(
    type('unknown').describe('The status object for the permission set provisioning operation.'),
  ),
})

export type ProvisionPermissionSetResponse = typeof ProvisionPermissionSetResponseSchema.infer

export const ProvisionTargetTypeSchema = type("'AWS_ACCOUNT' | 'ALL_PROVISIONED_ACCOUNTS'")

export type ProvisionTargetType = typeof ProvisionTargetTypeSchema.infer

export const ProvisionPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the permission set.'),
  ),
  'TargetId?': type(TargetIdSchema).and(
    type('unknown').describe(
      'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
    ),
  ),
  TargetType: type(ProvisionTargetTypeSchema).and(
    type('unknown').describe('The entity type for which the assignment will be created.'),
  ),
})

export type ProvisionPermissionSetRequest = typeof ProvisionPermissionSetRequestSchema.infer

export const PutInlinePolicyToPermissionSetResponseSchema = type({})

export type PutInlinePolicyToPermissionSetResponse =
  typeof PutInlinePolicyToPermissionSetResponseSchema.infer

export const PutInlinePolicyToPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the permission set.'),
  ),
  InlinePolicy: type(PermissionSetPolicyDocumentSchema).and(
    type('unknown').describe('The inline policy to attach to a <a>PermissionSet</a>.'),
  ),
})

export type PutInlinePolicyToPermissionSetRequest =
  typeof PutInlinePolicyToPermissionSetRequestSchema.infer

export const PutPermissionsBoundaryToPermissionSetResponseSchema = type({})

export type PutPermissionsBoundaryToPermissionSetResponse =
  typeof PutPermissionsBoundaryToPermissionSetResponseSchema.infer

export const PutPermissionsBoundaryToPermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the <code>PermissionSet</code>.'),
  ),
  PermissionsBoundary: type(PermissionsBoundarySchema).and(
    type('unknown').describe(
      'The permissions boundary that you want to attach to a <code>PermissionSet</code>.',
    ),
  ),
})

export type PutPermissionsBoundaryToPermissionSetRequest =
  typeof PutPermissionsBoundaryToPermissionSetRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  ResourceArn: type(TaggableResourceArnSchema).and(
    type('unknown').describe('The ARN of the resource with the tags to be listed.'),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('A set of key-value pairs that are used to manage the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  ResourceArn: type(TaggableResourceArnSchema).and(
    type('unknown').describe('The ARN of the resource with the tags to be listed.'),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The keys of tags that are attached to the resource.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateInstanceAccessControlAttributeConfigurationResponseSchema = type({})

export type UpdateInstanceAccessControlAttributeConfigurationResponse =
  typeof UpdateInstanceAccessControlAttributeConfigurationResponseSchema.infer

export const UpdateInstanceAccessControlAttributeConfigurationRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed.',
    ),
  ),
  InstanceAccessControlAttributeConfiguration: type(
    InstanceAccessControlAttributeConfigurationSchema,
  ).and(type('unknown').describe('Updates the attributes for your ABAC configuration.')),
})

export type UpdateInstanceAccessControlAttributeConfigurationRequest =
  typeof UpdateInstanceAccessControlAttributeConfigurationRequestSchema.infer

export const UpdatePermissionSetResponseSchema = type({})

export type UpdatePermissionSetResponse = typeof UpdatePermissionSetResponseSchema.infer

export const UpdatePermissionSetRequestSchema = type({
  InstanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    ),
  ),
  PermissionSetArn: type(PermissionSetArnSchema).and(
    type('unknown').describe('The ARN of the permission set.'),
  ),
  'Description?': type(PermissionSetDescriptionSchema).and(
    type('unknown').describe('The description of the <a>PermissionSet</a>.'),
  ),
  'SessionDuration?': type(DurationSchema).and(
    type('unknown').describe(
      'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
    ),
  ),
  'RelayState?': type(RelayStateSchema).and(
    type('unknown').describe(
      'Used to redirect users within the application during the federation authentication process.',
    ),
  ),
})

export type UpdatePermissionSetRequest = typeof UpdatePermissionSetRequestSchema.infer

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

export const postXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet'",
      })['~standard'],
    },
    json: {
      '~standard': AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema['~standard'],
    },
    response: {
      '~standard': AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema['~standard'],
    },
  })

export const postXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.AttachManagedPolicyToPermissionSet'",
      })['~standard'],
    },
    json: { '~standard': AttachManagedPolicyToPermissionSetRequestSchema['~standard'] },
    response: { '~standard': AttachManagedPolicyToPermissionSetResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceCreateAccountAssignmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.CreateAccountAssignment'",
    })['~standard'],
  },
  json: { '~standard': CreateAccountAssignmentRequestSchema['~standard'] },
  response: { '~standard': CreateAccountAssignmentResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.CreateInstanceAccessControlAttributeConfiguration'",
      })['~standard'],
    },
    json: {
      '~standard': CreateInstanceAccessControlAttributeConfigurationRequestSchema['~standard'],
    },
    response: {
      '~standard': CreateInstanceAccessControlAttributeConfigurationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetSWBExternalServiceCreatePermissionSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.CreatePermissionSet'",
    })['~standard'],
  },
  json: { '~standard': CreatePermissionSetRequestSchema['~standard'] },
  response: { '~standard': CreatePermissionSetResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceDeleteAccountAssignmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.DeleteAccountAssignment'",
    })['~standard'],
  },
  json: { '~standard': DeleteAccountAssignmentRequestSchema['~standard'] },
  response: { '~standard': DeleteAccountAssignmentResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.DeleteInlinePolicyFromPermissionSet'",
      })['~standard'],
    },
    json: { '~standard': DeleteInlinePolicyFromPermissionSetRequestSchema['~standard'] },
    response: { '~standard': DeleteInlinePolicyFromPermissionSetResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration'",
      })['~standard'],
    },
    json: {
      '~standard': DeleteInstanceAccessControlAttributeConfigurationRequestSchema['~standard'],
    },
    response: {
      '~standard': DeleteInstanceAccessControlAttributeConfigurationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetSWBExternalServiceDeletePermissionSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.DeletePermissionSet'",
    })['~standard'],
  },
  json: { '~standard': DeletePermissionSetRequestSchema['~standard'] },
  response: { '~standard': DeletePermissionSetResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.DeletePermissionsBoundaryFromPermissionSet'",
      })['~standard'],
    },
    json: { '~standard': DeletePermissionsBoundaryFromPermissionSetRequestSchema['~standard'] },
    response: {
      '~standard': DeletePermissionsBoundaryFromPermissionSetResponseSchema['~standard'],
    },
  })

export const postXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.DescribeAccountAssignmentCreationStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribeAccountAssignmentCreationStatusRequestSchema['~standard'] },
    response: { '~standard': DescribeAccountAssignmentCreationStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.DescribeAccountAssignmentDeletionStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribeAccountAssignmentDeletionStatusRequestSchema['~standard'] },
    response: { '~standard': DescribeAccountAssignmentDeletionStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration'",
      })['~standard'],
    },
    json: {
      '~standard': DescribeInstanceAccessControlAttributeConfigurationRequestSchema['~standard'],
    },
    response: {
      '~standard': DescribeInstanceAccessControlAttributeConfigurationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetSWBExternalServiceDescribePermissionSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.DescribePermissionSet'",
    })['~standard'],
  },
  json: { '~standard': DescribePermissionSetRequestSchema['~standard'] },
  response: { '~standard': DescribePermissionSetResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.DescribePermissionSetProvisioningStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribePermissionSetProvisioningStatusRequestSchema['~standard'] },
    response: { '~standard': DescribePermissionSetProvisioningStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet'",
      })['~standard'],
    },
    json: {
      '~standard': DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema['~standard'],
    },
    response: {
      '~standard': DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema['~standard'],
    },
  })

export const postXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.DetachManagedPolicyFromPermissionSet'",
      })['~standard'],
    },
    json: { '~standard': DetachManagedPolicyFromPermissionSetRequestSchema['~standard'] },
    response: { '~standard': DetachManagedPolicyFromPermissionSetResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.GetInlinePolicyForPermissionSet'",
      })['~standard'],
    },
    json: { '~standard': GetInlinePolicyForPermissionSetRequestSchema['~standard'] },
    response: { '~standard': GetInlinePolicyForPermissionSetResponseSchema['~standard'] },
  },
)

export const postXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.GetPermissionsBoundaryForPermissionSet'",
      })['~standard'],
    },
    json: { '~standard': GetPermissionsBoundaryForPermissionSetRequestSchema['~standard'] },
    response: { '~standard': GetPermissionsBoundaryForPermissionSetResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.ListAccountAssignmentCreationStatus'",
      })['~standard'],
    },
    json: { '~standard': ListAccountAssignmentCreationStatusRequestSchema['~standard'] },
    response: { '~standard': ListAccountAssignmentCreationStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.ListAccountAssignmentDeletionStatus'",
      })['~standard'],
    },
    json: { '~standard': ListAccountAssignmentDeletionStatusRequestSchema['~standard'] },
    response: { '~standard': ListAccountAssignmentDeletionStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceListAccountAssignmentsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.ListAccountAssignments'",
    })['~standard'],
  },
  json: { '~standard': ListAccountAssignmentsRequestSchema['~standard'] },
  response: { '~standard': ListAccountAssignmentsResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.ListAccountsForProvisionedPermissionSet'",
      })['~standard'],
    },
    json: { '~standard': ListAccountsForProvisionedPermissionSetRequestSchema['~standard'] },
    response: { '~standard': ListAccountsForProvisionedPermissionSetResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet'",
      })['~standard'],
    },
    json: {
      '~standard': ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema['~standard'],
    },
    response: {
      '~standard': ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema['~standard'],
    },
  })

export const postXAmzTargetSWBExternalServiceListInstancesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.ListInstances'",
    })['~standard'],
  },
  json: { '~standard': ListInstancesRequestSchema['~standard'] },
  response: { '~standard': ListInstancesResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.ListManagedPoliciesInPermissionSet'",
      })['~standard'],
    },
    json: { '~standard': ListManagedPoliciesInPermissionSetRequestSchema['~standard'] },
    response: { '~standard': ListManagedPoliciesInPermissionSetResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.ListPermissionSetProvisioningStatus'",
      })['~standard'],
    },
    json: { '~standard': ListPermissionSetProvisioningStatusRequestSchema['~standard'] },
    response: { '~standard': ListPermissionSetProvisioningStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceListPermissionSetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.ListPermissionSets'",
    })['~standard'],
  },
  json: { '~standard': ListPermissionSetsRequestSchema['~standard'] },
  response: { '~standard': ListPermissionSetsResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.ListPermissionSetsProvisionedToAccount'",
      })['~standard'],
    },
    json: { '~standard': ListPermissionSetsProvisionedToAccountRequestSchema['~standard'] },
    response: { '~standard': ListPermissionSetsProvisionedToAccountResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceProvisionPermissionSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.ProvisionPermissionSet'",
    })['~standard'],
  },
  json: { '~standard': ProvisionPermissionSetRequestSchema['~standard'] },
  response: { '~standard': ProvisionPermissionSetResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.PutInlinePolicyToPermissionSet'",
    })['~standard'],
  },
  json: { '~standard': PutInlinePolicyToPermissionSetRequestSchema['~standard'] },
  response: { '~standard': PutInlinePolicyToPermissionSetResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.PutPermissionsBoundaryToPermissionSet'",
      })['~standard'],
    },
    json: { '~standard': PutPermissionsBoundaryToPermissionSetRequestSchema['~standard'] },
    response: { '~standard': PutPermissionsBoundaryToPermissionSetResponseSchema['~standard'] },
  })

export const postXAmzTargetSWBExternalServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration'",
      })['~standard'],
    },
    json: {
      '~standard': UpdateInstanceAccessControlAttributeConfigurationRequestSchema['~standard'],
    },
    response: {
      '~standard': UpdateInstanceAccessControlAttributeConfigurationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetSWBExternalServiceUpdatePermissionSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SWBExternalService.UpdatePermissionSet'",
    })['~standard'],
  },
  json: { '~standard': UpdatePermissionSetRequestSchema['~standard'] },
  response: { '~standard': UpdatePermissionSetResponseSchema['~standard'] },
})
