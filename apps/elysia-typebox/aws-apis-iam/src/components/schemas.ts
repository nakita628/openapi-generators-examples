import { t } from 'elysia'

export const InvalidInputExceptionSchema = t.Unknown()

export const NoSuchEntityExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ServiceFailureExceptionSchema = t.Unknown()

export const EntityAlreadyExistsExceptionSchema = t.Unknown()

export const UnmodifiableEntityExceptionSchema = t.Unknown()

export const PolicyNotAttachableExceptionSchema = t.Unknown()

export const InvalidUserTypeExceptionSchema = t.Unknown()

export const EntityTemporarilyUnmodifiableExceptionSchema = t.Unknown()

export const PasswordPolicyViolationExceptionSchema = t.Unknown()

export const UserNameTypeSchema = t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 })

export const AccessKeyIdTypeSchema = t.String({ pattern: '[\\w]+', minLength: 16, maxLength: 128 })

export const StatusTypeSchema = t.UnionEnum(['Active', 'Inactive'], { default: undefined })

export const AccessKeySecretTypeSchema = t.String()

export const DateTypeSchema = t.Date()

export const AccessKeySchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    AccessKeyId: t.Intersect([AccessKeyIdTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
    SecretAccessKey: t.Intersect([AccessKeySecretTypeSchema, t.Unknown()]),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about an Amazon Web Services access key.</p> <p> This data type is used as a response element in the <a>CreateAccessKey</a> and <a>ListAccessKeys</a> operations. </p> <note> <p>The <code>SecretAccessKey</code> value is returned only in response to <a>CreateAccessKey</a>. You can get a secret access key only when you first create an access key; you cannot recover the secret access key later. If you lose a secret access key, you must create a new access key.</p> </note>',
  },
)

export const CreateAccessKeyResponseSchema = t.Object(
  { AccessKey: t.Intersect([AccessKeySchema, t.Unknown()]) },
  {
    example: {
      AccessKey: {
        AccessKeyId: 'AKIAIOSFODNN7EXAMPLE',
        CreateDate: '2015-03-09T18:39:23.411Z',
        SecretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYzEXAMPLEKEY',
        Status: 'Active',
        UserName: 'Bob',
      },
    },
    description: 'Contains the response to a successful <a>CreateAccessKey</a> request. ',
  },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const PathTypeSchema = t.String({
  pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
  minLength: 1,
  maxLength: 512,
})

export const GroupNameTypeSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const IdTypeSchema = t.String({ pattern: '[\\w]+', minLength: 16, maxLength: 128 })

export const ArnTypeSchema = t.String({
  minLength: 20,
  maxLength: 2048,
  description:
    '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
})

export const GroupSchema = t.Object(
  {
    Path: t.Intersect([PathTypeSchema, t.Unknown()]),
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    GroupId: t.Intersect([IdTypeSchema, t.Unknown()]),
    Arn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    CreateDate: t.Intersect([DateTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains information about an IAM group entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateGroup</a> </p> </li> <li> <p> <a>GetGroup</a> </p> </li> <li> <p> <a>ListGroups</a> </p> </li> </ul>',
  },
)

export const CreateGroupResponseSchema = t.Object(
  { Group: t.Intersect([GroupSchema, t.Unknown()]) },
  {
    example: {
      Group: {
        Arn: 'arn:aws:iam::123456789012:group/Admins',
        CreateDate: '2015-03-09T20:30:24.940Z',
        GroupId: 'AIDGPMS9RO4H3FEXAMPLE',
        GroupName: 'Admins',
        Path: '/',
      },
    },
    description: 'Contains the response to a successful <a>CreateGroup</a> request. ',
  },
)

export const InstanceProfileNameTypeSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const RoleNameTypeSchema = t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 })

export const PolicyDocumentTypeSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 131072,
})

export const RoleDescriptionTypeSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*',
  maxLength: 1000,
})

export const RoleMaxSessionDurationTypeSchema = t.Integer({ minimum: 3600, maximum: 43200 })

export const PermissionsBoundaryAttachmentTypeSchema = t.Literal('PermissionsBoundaryPolicy')

export const AttachedPermissionsBoundarySchema = t.Object(
  {
    PermissionsBoundaryType: t.Optional(
      t.Intersect([PermissionsBoundaryAttachmentTypeSchema, t.Unknown()]),
    ),
    PermissionsBoundaryArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about an attached permissions boundary.</p> <p>An attached permissions boundary is a managed policy that has been attached to a user or role to set the permissions boundary.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
  },
)

export const TagKeyTypeSchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+',
  minLength: 1,
  maxLength: 128,
})

export const TagValueTypeSchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeyTypeSchema, t.Unknown()]),
    Value: t.Intersect([TagValueTypeSchema, t.Unknown()]),
  },
  {
    description:
      'A structure that represents user-provided metadata that can be associated with an IAM resource. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
  },
)

export const TagListTypeSchema = t.Array(TagSchema, { maxItems: 50 })

export const StringTypeSchema = t.String()

export const RoleLastUsedSchema = t.Object(
  {
    LastUsedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM user Guide</i>.</p> <p>This data type is returned as a response element in the <a>GetRole</a> and <a>GetAccountAuthorizationDetails</a> operations.</p>',
  },
)

export const RoleSchema = t.Object(
  {
    Path: t.Intersect([PathTypeSchema, t.Unknown()]),
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    RoleId: t.Intersect([IdTypeSchema, t.Unknown()]),
    Arn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    CreateDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    AssumeRolePolicyDocument: t.Optional(t.Intersect([PolicyDocumentTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RoleDescriptionTypeSchema, t.Unknown()])),
    MaxSessionDuration: t.Optional(t.Intersect([RoleMaxSessionDurationTypeSchema, t.Unknown()])),
    PermissionsBoundary: t.Optional(t.Intersect([AttachedPermissionsBoundarySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
    RoleLastUsed: t.Optional(t.Intersect([RoleLastUsedSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about an IAM role. This structure is returned as a response element in several API operations that interact with roles.',
  },
)

export const RoleListTypeSchema = t.Array(RoleSchema, {
  description:
    '<p>Contains a list of IAM roles.</p> <p>This data type is used as a response element in the <a>ListRoles</a> operation.</p>',
})

export const InstanceProfileSchema = t.Object(
  {
    Path: t.Intersect([PathTypeSchema, t.Unknown()]),
    InstanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]),
    InstanceProfileId: t.Intersect([IdTypeSchema, t.Unknown()]),
    Arn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    CreateDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    Roles: t.Intersect([RoleListTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about an instance profile.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateInstanceProfile</a> </p> </li> <li> <p> <a>GetInstanceProfile</a> </p> </li> <li> <p> <a>ListInstanceProfiles</a> </p> </li> <li> <p> <a>ListInstanceProfilesForRole</a> </p> </li> </ul>',
  },
)

export const CreateInstanceProfileResponseSchema = t.Object(
  { InstanceProfile: t.Intersect([InstanceProfileSchema, t.Unknown()]) },
  {
    example: {
      InstanceProfile: {
        Arn: 'arn:aws:iam::123456789012:instance-profile/Webserver',
        CreateDate: '2015-03-09T20:33:19.626Z',
        InstanceProfileId: 'AIPAJMBYC7DLSPEXAMPLE',
        InstanceProfileName: 'Webserver',
        Path: '/',
        Roles: [],
      },
    },
    description: 'Contains the response to a successful <a>CreateInstanceProfile</a> request. ',
  },
)

export const BooleanTypeSchema = t.Boolean()

export const LoginProfileSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    CreateDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    PasswordResetRequired: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the user name and password create date for a user.</p> <p> This data type is used as a response element in the <a>CreateLoginProfile</a> and <a>GetLoginProfile</a> operations. </p>',
  },
)

export const CreateLoginProfileResponseSchema = t.Object(
  { LoginProfile: t.Intersect([LoginProfileSchema, t.Unknown()]) },
  {
    example: {
      LoginProfile: {
        CreateDate: '2015-03-10T20:55:40.274Z',
        PasswordResetRequired: true,
        UserName: 'Bob',
      },
    },
    description: 'Contains the response to a successful <a>CreateLoginProfile</a> request. ',
  },
)

export const CreateOpenIDConnectProviderResponseSchema = t.Object(
  {
    OpenIDConnectProviderArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  {
    example: {
      OpenIDConnectProviderArn: 'arn:aws:iam::123456789012:oidc-provider/server.example.com',
    },
    description:
      'Contains the response to a successful <a>CreateOpenIDConnectProvider</a> request. ',
  },
)

export const ClientIDTypeSchema = t.String({ minLength: 1, maxLength: 255 })

export const ThumbprintTypeSchema = t.String({
  minLength: 40,
  maxLength: 40,
  description:
    "<p>Contains a thumbprint for an identity provider's server certificate.</p> <p>The identity provider's server certificate thumbprint is the hex-encoded SHA-1 hash value of the self-signed X.509 certificate. This thumbprint is used by the domain where the OpenID Connect provider makes its keys available. The thumbprint is always a 40-character string.</p>",
})

export const PolicyNameTypeSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const PolicyPathTypeSchema = t.String({
  pattern: '((/[A-Za-z0-9\\.,\\+@=_-]+)*)/',
  minLength: 1,
  maxLength: 512,
})

export const PolicyVersionIdTypeSchema = t.String({ pattern: 'v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?' })

export const AttachmentCountTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const PolicyDescriptionTypeSchema = t.String({ maxLength: 1000 })

export const PolicySchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([PolicyNameTypeSchema, t.Unknown()])),
    PolicyId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Arn: t.Optional(ArnTypeSchema),
    Path: t.Optional(t.Intersect([PolicyPathTypeSchema, t.Unknown()])),
    DefaultVersionId: t.Optional(t.Intersect([PolicyVersionIdTypeSchema, t.Unknown()])),
    AttachmentCount: t.Optional(t.Intersect([AttachmentCountTypeSchema, t.Unknown()])),
    PermissionsBoundaryUsageCount: t.Optional(
      t.Intersect([AttachmentCountTypeSchema, t.Unknown()]),
    ),
    IsAttachable: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PolicyDescriptionTypeSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    UpdateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicy</a>, <a>GetPolicy</a>, and <a>ListPolicies</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export const CreatePolicyResponseSchema = t.Object(
  { Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])) },
  { description: 'Contains the response to a successful <a>CreatePolicy</a> request. ' },
)

export const MalformedPolicyDocumentExceptionSchema = t.Unknown()

export const PolicyVersionSchema = t.Object(
  {
    Document: t.Optional(t.Intersect([PolicyDocumentTypeSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([PolicyVersionIdTypeSchema, t.Unknown()])),
    IsDefaultVersion: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a version of a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicyVersion</a>, <a>GetPolicyVersion</a>, <a>ListPolicyVersions</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export const CreatePolicyVersionResponseSchema = t.Object(
  { PolicyVersion: t.Optional(t.Intersect([PolicyVersionSchema, t.Unknown()])) },
  { description: 'Contains the response to a successful <a>CreatePolicyVersion</a> request. ' },
)

export const CreateRoleResponseSchema = t.Object(
  { Role: t.Intersect([RoleSchema, t.Unknown()]) },
  {
    example: {
      Role: {
        Arn: 'arn:aws:iam::123456789012:role/Test-Role',
        AssumeRolePolicyDocument: '<URL-encoded-JSON>',
        CreateDate: '2013-06-07T20:43:32.821Z',
        Path: '/',
        RoleId: 'AKIAIOSFODNN7EXAMPLE',
        RoleName: 'Test-Role',
      },
    },
    description: 'Contains the response to a successful <a>CreateRole</a> request. ',
  },
)

export const CreateSAMLProviderResponseSchema = t.Object(
  {
    SAMLProviderArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>CreateSAMLProvider</a> request. ' },
)

export const CreateServiceLinkedRoleResponseSchema = t.Object({
  Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
})

export const ServiceNameSchema = t.String()

export const ServiceUserNameSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 17,
  maxLength: 200,
})

export const ServicePasswordSchema = t.String()

export const ServiceSpecificCredentialIdSchema = t.String({
  pattern: '[\\w]+',
  minLength: 20,
  maxLength: 128,
})

export const ServiceSpecificCredentialSchema = t.Object(
  {
    CreateDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
    ServiceUserName: t.Intersect([ServiceUserNameSchema, t.Unknown()]),
    ServicePassword: t.Intersect([ServicePasswordSchema, t.Unknown()]),
    ServiceSpecificCredentialId: t.Intersect([ServiceSpecificCredentialIdSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
  },
  { description: 'Contains the details of a service-specific credential.' },
)

export const CreateServiceSpecificCredentialResponseSchema = t.Object({
  ServiceSpecificCredential: t.Optional(
    t.Intersect([ServiceSpecificCredentialSchema, t.Unknown()]),
  ),
})

export const ServiceNotSupportedExceptionSchema = t.Unknown()

export const UserSchema = t.Object(
  {
    Path: t.Intersect([PathTypeSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    UserId: t.Intersect([IdTypeSchema, t.Unknown()]),
    Arn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    CreateDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    PasswordLastUsed: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    PermissionsBoundary: t.Optional(t.Intersect([AttachedPermissionsBoundarySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about an IAM user entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateUser</a> </p> </li> <li> <p> <a>GetUser</a> </p> </li> <li> <p> <a>ListUsers</a> </p> </li> </ul>',
  },
)

export const CreateUserResponseSchema = t.Object(
  { User: t.Optional(t.Intersect([UserSchema, t.Unknown()])) },
  {
    example: {
      User: {
        Arn: 'arn:aws:iam::123456789012:user/Bob',
        CreateDate: '2013-06-08T03:20:41.270Z',
        Path: '/',
        UserId: 'AKIAIOSFODNN7EXAMPLE',
        UserName: 'Bob',
      },
    },
    description: 'Contains the response to a successful <a>CreateUser</a> request. ',
  },
)

export const SerialNumberTypeSchema = t.String({
  pattern: '[\\w+=/:,.@-]+',
  minLength: 9,
  maxLength: 256,
})

export const BootstrapDatumSchema = t.String()

export const VirtualMFADeviceSchema = t.Object(
  {
    SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
    Base32StringSeed: t.Optional(t.Intersect([BootstrapDatumSchema, t.Unknown()])),
    QRCodePNG: t.Optional(t.Intersect([BootstrapDatumSchema, t.Unknown()])),
    User: t.Optional(t.Intersect([UserSchema, t.Unknown()])),
    EnableDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { description: 'Contains information about a virtual MFA device.' },
)

export const CreateVirtualMFADeviceResponseSchema = t.Object(
  { VirtualMFADevice: t.Intersect([VirtualMFADeviceSchema, t.Unknown()]) },
  { description: 'Contains the response to a successful <a>CreateVirtualMFADevice</a> request. ' },
)

export const DeleteConflictExceptionSchema = t.Unknown()

export const DeletionTaskIdTypeSchema = t.String({ minLength: 1, maxLength: 1000 })

export const DeleteServiceLinkedRoleResponseSchema = t.Object({
  DeletionTaskId: t.Intersect([DeletionTaskIdTypeSchema, t.Unknown()]),
})

export const InvalidAuthenticationCodeExceptionSchema = t.Unknown()

export const ReportStateTypeSchema = t.UnionEnum(['STARTED', 'INPROGRESS', 'COMPLETE'], {
  default: undefined,
})

export const ReportStateDescriptionTypeSchema = t.String()

export const GenerateCredentialReportResponseSchema = t.Object(
  {
    State: t.Optional(t.Intersect([ReportStateTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ReportStateDescriptionTypeSchema, t.Unknown()])),
  },
  {
    description: 'Contains the response to a successful <a>GenerateCredentialReport</a> request. ',
  },
)

export const JobIDTypeSchema = t.String({ minLength: 36, maxLength: 36 })

export const GenerateOrganizationsAccessReportResponseSchema = t.Object(
  { JobId: t.Optional(t.Intersect([JobIDTypeSchema, t.Unknown()])) },
  { example: { JobId: 'examplea-1234-b567-cde8-90fg123abcd4' } },
)

export const ReportGenerationLimitExceededExceptionSchema = t.Unknown()

export const GenerateServiceLastAccessedDetailsResponseSchema = t.Object(
  { JobId: t.Optional(t.Intersect([JobIDTypeSchema, t.Unknown()])) },
  { example: { JobId: 'examplef-1305-c245-eba4-71fe298bcda7' } },
)

export const ExistingUserNameTypeSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const AccessKeyLastUsedSchema = t.Object(
  {
    LastUsedDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    ServiceName: t.Intersect([StringTypeSchema, t.Unknown()]),
    Region: t.Intersect([StringTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains information about the last time an Amazon Web Services access key was used since IAM began tracking this information on April 22, 2015.</p> <p>This data type is used as a response element in the <a>GetAccessKeyLastUsed</a> operation.</p>',
  },
)

export const GetAccessKeyLastUsedResponseSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])),
    AccessKeyLastUsed: t.Optional(t.Intersect([AccessKeyLastUsedSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the response to a successful <a>GetAccessKeyLastUsed</a> request. It is also returned as a member of the <a>AccessKeyMetaData</a> structure returned by the <a>ListAccessKeys</a> action.',
  },
)

export const PolicyDetailSchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([PolicyNameTypeSchema, t.Unknown()])),
    PolicyDocument: t.Optional(t.Intersect([PolicyDocumentTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about an IAM policy, including the policy document.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>',
  },
)

export const PolicyDetailListTypeSchema = t.Array(PolicyDetailSchema)

export const GroupNameListTypeSchema = t.Array(GroupNameTypeSchema)

export const AttachedPolicySchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([PolicyNameTypeSchema, t.Unknown()])),
    PolicyArn: t.Optional(ArnTypeSchema),
  },
  {
    description:
      '<p>Contains information about an attached policy.</p> <p>An attached policy is a managed policy that has been attached to a user, group, or role. This data type is used as a response element in the <a>ListAttachedGroupPolicies</a>, <a>ListAttachedRolePolicies</a>, <a>ListAttachedUserPolicies</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export const AttachedPoliciesListTypeSchema = t.Array(AttachedPolicySchema)

export const UserDetailSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Arn: t.Optional(ArnTypeSchema),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    UserPolicyList: t.Optional(t.Intersect([PolicyDetailListTypeSchema, t.Unknown()])),
    GroupList: t.Optional(t.Intersect([GroupNameListTypeSchema, t.Unknown()])),
    AttachedManagedPolicies: t.Optional(t.Intersect([AttachedPoliciesListTypeSchema, t.Unknown()])),
    PermissionsBoundary: t.Optional(t.Intersect([AttachedPermissionsBoundarySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Contains information about an IAM user, including all the user's policies and all the IAM groups the user is in.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  },
)

export const UserDetailListTypeSchema = t.Array(UserDetailSchema)

export const GroupDetailSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([GroupNameTypeSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Arn: t.Optional(ArnTypeSchema),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    GroupPolicyList: t.Optional(t.Intersect([PolicyDetailListTypeSchema, t.Unknown()])),
    AttachedManagedPolicies: t.Optional(t.Intersect([AttachedPoliciesListTypeSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Contains information about an IAM group, including all of the group's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  },
)

export const GroupDetailListTypeSchema = t.Array(GroupDetailSchema)

export const InstanceProfileListTypeSchema = t.Array(InstanceProfileSchema, {
  description: 'Contains a list of instance profiles.',
})

export const RoleDetailSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    RoleName: t.Optional(t.Intersect([RoleNameTypeSchema, t.Unknown()])),
    RoleId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Arn: t.Optional(ArnTypeSchema),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    AssumeRolePolicyDocument: t.Optional(t.Intersect([PolicyDocumentTypeSchema, t.Unknown()])),
    InstanceProfileList: t.Optional(t.Intersect([InstanceProfileListTypeSchema, t.Unknown()])),
    RolePolicyList: t.Optional(t.Intersect([PolicyDetailListTypeSchema, t.Unknown()])),
    AttachedManagedPolicies: t.Optional(t.Intersect([AttachedPoliciesListTypeSchema, t.Unknown()])),
    PermissionsBoundary: t.Optional(t.Intersect([AttachedPermissionsBoundarySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
    RoleLastUsed: t.Optional(t.Intersect([RoleLastUsedSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Contains information about an IAM role, including all of the role's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  },
)

export const RoleDetailListTypeSchema = t.Array(RoleDetailSchema)

export const PolicyDocumentVersionListTypeSchema = t.Array(PolicyVersionSchema)

export const ManagedPolicyDetailSchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([PolicyNameTypeSchema, t.Unknown()])),
    PolicyId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    Arn: t.Optional(ArnTypeSchema),
    Path: t.Optional(t.Intersect([PolicyPathTypeSchema, t.Unknown()])),
    DefaultVersionId: t.Optional(t.Intersect([PolicyVersionIdTypeSchema, t.Unknown()])),
    AttachmentCount: t.Optional(t.Intersect([AttachmentCountTypeSchema, t.Unknown()])),
    PermissionsBoundaryUsageCount: t.Optional(
      t.Intersect([AttachmentCountTypeSchema, t.Unknown()]),
    ),
    IsAttachable: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PolicyDescriptionTypeSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    UpdateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    PolicyVersionList: t.Optional(t.Intersect([PolicyDocumentVersionListTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a managed policy, including the policy\'s ARN, versions, and the number of principal entities (users, groups, and roles) that the policy is attached to.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p> <p>For more information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export const ManagedPolicyDetailListTypeSchema = t.Array(ManagedPolicyDetailSchema)

export const ResponseMarkerTypeSchema = t.String()

export const GetAccountAuthorizationDetailsResponseSchema = t.Object(
  {
    UserDetailList: t.Optional(t.Intersect([UserDetailListTypeSchema, t.Unknown()])),
    GroupDetailList: t.Optional(t.Intersect([GroupDetailListTypeSchema, t.Unknown()])),
    RoleDetailList: t.Optional(t.Intersect([RoleDetailListTypeSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([ManagedPolicyDetailListTypeSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the response to a successful <a>GetAccountAuthorizationDetails</a> request. ',
  },
)

export const EntityTypeSchema = t.UnionEnum(
  ['User', 'Role', 'Group', 'LocalManagedPolicy', 'AWSManagedPolicy'],
  { default: undefined },
)

export const MinimumPasswordLengthTypeSchema = t.Integer({ minimum: 6, maximum: 128 })

export const MaxPasswordAgeTypeSchema = t.Integer({ minimum: 1, maximum: 1095 })

export const PasswordReusePreventionTypeSchema = t.Integer({ minimum: 1, maximum: 24 })

export const BooleanObjectTypeSchema = t.Boolean()

export const PasswordPolicySchema = t.Object(
  {
    MinimumPasswordLength: t.Optional(t.Intersect([MinimumPasswordLengthTypeSchema, t.Unknown()])),
    RequireSymbols: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    RequireNumbers: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    RequireUppercaseCharacters: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    RequireLowercaseCharacters: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    AllowUsersToChangePassword: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    ExpirePasswords: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    MaxPasswordAge: t.Optional(t.Intersect([MaxPasswordAgeTypeSchema, t.Unknown()])),
    PasswordReusePrevention: t.Optional(
      t.Intersect([PasswordReusePreventionTypeSchema, t.Unknown()]),
    ),
    HardExpiry: t.Optional(t.Intersect([BooleanObjectTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about the account password policy.</p> <p> This data type is used as a response element in the <a>GetAccountPasswordPolicy</a> operation. </p>',
  },
)

export const GetAccountPasswordPolicyResponseSchema = t.Object(
  { PasswordPolicy: t.Intersect([PasswordPolicySchema, t.Unknown()]) },
  {
    example: {
      PasswordPolicy: {
        AllowUsersToChangePassword: false,
        ExpirePasswords: false,
        HardExpiry: false,
        MaxPasswordAge: 90,
        MinimumPasswordLength: 8,
        PasswordReusePrevention: 12,
        RequireLowercaseCharacters: false,
        RequireNumbers: true,
        RequireSymbols: true,
        RequireUppercaseCharacters: false,
      },
    },
    description: 'Contains the response to a successful <a>GetAccountPasswordPolicy</a> request. ',
  },
)

export const SummaryValueTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const SummaryMapTypeSchema = t.Record(t.String(), SummaryValueTypeSchema)

export const GetAccountSummaryResponseSchema = t.Object(
  { SummaryMap: t.Optional(t.Intersect([SummaryMapTypeSchema, t.Unknown()])) },
  {
    example: {
      SummaryMap: {
        AccessKeysPerUserQuota: 2,
        AccountAccessKeysPresent: 1,
        AccountMFAEnabled: 0,
        AccountSigningCertificatesPresent: 0,
        AttachedPoliciesPerGroupQuota: 10,
        AttachedPoliciesPerRoleQuota: 10,
        AttachedPoliciesPerUserQuota: 10,
        GlobalEndpointTokenVersion: 2,
        GroupPolicySizeQuota: 5120,
        Groups: 15,
        GroupsPerUserQuota: 10,
        GroupsQuota: 100,
        MFADevices: 6,
        MFADevicesInUse: 3,
        Policies: 8,
        PoliciesQuota: 1000,
        PolicySizeQuota: 5120,
        PolicyVersionsInUse: 22,
        PolicyVersionsInUseQuota: 10000,
        ServerCertificates: 1,
        ServerCertificatesQuota: 20,
        SigningCertificatesPerUserQuota: 2,
        UserPolicySizeQuota: 2048,
        Users: 27,
        UsersQuota: 5000,
        VersionsPerPolicyQuota: 5,
      },
    },
    description: 'Contains the response to a successful <a>GetAccountSummary</a> request. ',
  },
)

export const ContextKeyNameTypeSchema = t.String({ minLength: 5, maxLength: 256 })

export const ContextKeyNamesResultListTypeSchema = t.Array(ContextKeyNameTypeSchema)

export const GetContextKeysForPolicyResponseSchema = t.Object(
  { ContextKeyNames: t.Optional(t.Intersect([ContextKeyNamesResultListTypeSchema, t.Unknown()])) },
  {
    description:
      'Contains the response to a successful <a>GetContextKeysForPrincipalPolicy</a> or <a>GetContextKeysForCustomPolicy</a> request. ',
  },
)

export const ReportContentTypeSchema = t.String()

export const ReportFormatTypeSchema = t.Literal('text/csv')

export const GetCredentialReportResponseSchema = t.Object(
  {
    Content: t.Optional(t.Intersect([ReportContentTypeSchema, t.Unknown()])),
    ReportFormat: t.Optional(t.Intersect([ReportFormatTypeSchema, t.Unknown()])),
    GeneratedTime: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>GetCredentialReport</a> request. ' },
)

export const CredentialReportNotPresentExceptionSchema = t.Unknown()

export const CredentialReportExpiredExceptionSchema = t.Unknown()

export const CredentialReportNotReadyExceptionSchema = t.Unknown()

export const UserListTypeSchema = t.Array(UserSchema, {
  description:
    '<p>Contains a list of users.</p> <p>This data type is used as a response element in the <a>GetGroup</a> and <a>ListUsers</a> operations. </p>',
})

export const GetGroupResponseSchema = t.Object(
  {
    Group: t.Intersect([GroupSchema, t.Unknown()]),
    Users: t.Intersect([UserListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>GetGroup</a> request. ' },
)

export const GetGroupPolicyResponseSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
    PolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
  },
  { description: 'Contains the response to a successful <a>GetGroupPolicy</a> request. ' },
)

export const GetInstanceProfileResponseSchema = t.Object(
  { InstanceProfile: t.Intersect([InstanceProfileSchema, t.Unknown()]) },
  {
    example: {
      InstanceProfile: {
        Arn: 'arn:aws:iam::336924118301:instance-profile/ExampleInstanceProfile',
        CreateDate: '2013-06-12T23:52:02Z',
        InstanceProfileId: 'AID2MAB8DPLSRHEXAMPLE',
        InstanceProfileName: 'ExampleInstanceProfile',
        Path: '/',
        Roles: [
          {
            Arn: 'arn:aws:iam::336924118301:role/Test-Role',
            AssumeRolePolicyDocument: '<URL-encoded-JSON>',
            CreateDate: '2013-01-09T06:33:26Z',
            Path: '/',
            RoleId: 'AIDGPMS9RO4H3FEXAMPLE',
            RoleName: 'Test-Role',
          },
        ],
      },
    },
    description: 'Contains the response to a successful <a>GetInstanceProfile</a> request. ',
  },
)

export const GetLoginProfileResponseSchema = t.Object(
  { LoginProfile: t.Intersect([LoginProfileSchema, t.Unknown()]) },
  {
    example: { LoginProfile: { CreateDate: '2012-09-21T23:03:39Z', UserName: 'Anika' } },
    description: 'Contains the response to a successful <a>GetLoginProfile</a> request. ',
  },
)

export const CertificationValueTypeSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 32,
})

export const CertificationMapTypeSchema = t.Record(t.String(), CertificationValueTypeSchema)

export const GetMFADeviceResponseSchema = t.Object({
  UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
  SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
  EnableDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  Certifications: t.Optional(t.Intersect([CertificationMapTypeSchema, t.Unknown()])),
})

export const OpenIDConnectProviderUrlTypeSchema = t.String({
  minLength: 1,
  maxLength: 255,
  description: 'Contains a URL that specifies the endpoint for an OpenID Connect provider.',
})

export const ClientIDListTypeSchema = t.Array(ClientIDTypeSchema)

export const ThumbprintListTypeSchema = t.Array(ThumbprintTypeSchema, {
  description: 'Contains a list of thumbprints of identity provider server certificates.',
})

export const GetOpenIDConnectProviderResponseSchema = t.Object(
  {
    Url: t.Optional(t.Intersect([OpenIDConnectProviderUrlTypeSchema, t.Unknown()])),
    ClientIDList: t.Optional(t.Intersect([ClientIDListTypeSchema, t.Unknown()])),
    ThumbprintList: t.Optional(t.Intersect([ThumbprintListTypeSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  {
    description: 'Contains the response to a successful <a>GetOpenIDConnectProvider</a> request. ',
  },
)

export const JobStatusTypeSchema = t.UnionEnum(['IN_PROGRESS', 'COMPLETED', 'FAILED'], {
  default: undefined,
})

export const IntegerTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const ServiceNameTypeSchema = t.String()

export const ServiceNamespaceTypeSchema = t.String({
  pattern: '[\\w-]*',
  minLength: 1,
  maxLength: 64,
})

export const OrganizationsEntityPathTypeSchema = t.String({
  pattern: '^o-[0-9a-z]{10,32}\\/r-[0-9a-z]{4,32}[0-9a-z-\\/]*',
  minLength: 19,
  maxLength: 427,
})

export const AccessDetailSchema = t.Object(
  {
    ServiceName: t.Intersect([ServiceNameTypeSchema, t.Unknown()]),
    ServiceNamespace: t.Intersect([ServiceNamespaceTypeSchema, t.Unknown()]),
    Region: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    EntityPath: t.Optional(t.Intersect([OrganizationsEntityPathTypeSchema, t.Unknown()])),
    LastAuthenticatedTime: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    TotalAuthenticatedEntities: t.Optional(t.Intersect([IntegerTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that contains details about when a principal in the reported Organizations entity last attempted to access an Amazon Web Services service. A principal can be an IAM user, an IAM role, or the Amazon Web Services account root user within the reported Organizations entity.</p> <p>This data type is a response element in the <a>GetOrganizationsAccessReport</a> operation.</p>',
  },
)

export const AccessDetailsSchema = t.Array(AccessDetailSchema)

export const MarkerTypeSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 320,
})

export const ErrorDetailsSchema = t.Object(
  {
    Message: t.Intersect([StringTypeSchema, t.Unknown()]),
    Code: t.Intersect([StringTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains information about the reason that the operation failed.</p> <p>This data type is used as a response element in the <a>GetOrganizationsAccessReport</a>, <a>GetServiceLastAccessedDetails</a>, and <a>GetServiceLastAccessedDetailsWithEntities</a> operations.</p>',
  },
)

export const GetOrganizationsAccessReportResponseSchema = t.Object(
  {
    JobStatus: t.Intersect([JobStatusTypeSchema, t.Unknown()]),
    JobCreationDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    JobCompletionDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    NumberOfServicesAccessible: t.Optional(t.Intersect([IntegerTypeSchema, t.Unknown()])),
    NumberOfServicesNotAccessed: t.Optional(t.Intersect([IntegerTypeSchema, t.Unknown()])),
    AccessDetails: t.Optional(t.Intersect([AccessDetailsSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    ErrorDetails: t.Optional(ErrorDetailsSchema),
  },
  {
    example: {
      AccessDetails: [
        {
          EntityPath: 'o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-1a2b3c-k9l8m7n6o5example/111122223333',
          LastAuthenticatedTime: '2019-05-25T16:29:52Z',
          Region: 'us-east-1',
          ServiceName: 'Amazon DynamoDB',
          ServiceNamespace: 'dynamodb',
          TotalAuthenticatedEntities: 2,
        },
        {
          EntityPath: 'o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-1a2b3c-k9l8m7n6o5example/123456789012',
          LastAuthenticatedTime: '2019-06-15T13:12:06Z',
          Region: 'us-east-1',
          ServiceName: 'AWS Identity and Access Management',
          ServiceNamespace: 'iam',
          TotalAuthenticatedEntities: 4,
        },
        {
          ServiceName: 'Amazon Simple Storage Service',
          ServiceNamespace: 's3',
          TotalAuthenticatedEntities: 0,
        },
      ],
      IsTruncated: false,
      JobCompletionDate: '2019-06-18T19:47:35.241Z',
      JobCreationDate: '2019-06-18T19:47:31.466Z',
      JobStatus: 'COMPLETED',
      NumberOfServicesAccessible: 3,
      NumberOfServicesNotAccessed: 1,
    },
  },
)

export const GetPolicyResponseSchema = t.Object(
  { Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])) },
  { description: 'Contains the response to a successful <a>GetPolicy</a> request. ' },
)

export const GetPolicyVersionResponseSchema = t.Object(
  { PolicyVersion: t.Optional(t.Intersect([PolicyVersionSchema, t.Unknown()])) },
  { description: 'Contains the response to a successful <a>GetPolicyVersion</a> request. ' },
)

export const GetRoleResponseSchema = t.Object(
  { Role: t.Intersect([RoleSchema, t.Unknown()]) },
  {
    example: {
      Role: {
        Arn: 'arn:aws:iam::123456789012:role/Test-Role',
        AssumeRolePolicyDocument: '<URL-encoded-JSON>',
        CreateDate: '2013-04-18T05:01:58Z',
        MaxSessionDuration: 3600,
        Path: '/',
        RoleId: 'AROADBQP57FF2AEXAMPLE',
        RoleLastUsed: { LastUsedDate: '2019-11-18T05:01:58Z', Region: 'us-east-1' },
        RoleName: 'Test-Role',
      },
    },
    description: 'Contains the response to a successful <a>GetRole</a> request. ',
  },
)

export const GetRolePolicyResponseSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
    PolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
  },
  { description: 'Contains the response to a successful <a>GetRolePolicy</a> request. ' },
)

export const SAMLMetadataDocumentTypeSchema = t.String({ minLength: 1000, maxLength: 10000000 })

export const GetSAMLProviderResponseSchema = t.Object(
  {
    SAMLMetadataDocument: t.Optional(t.Intersect([SAMLMetadataDocumentTypeSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>GetSAMLProvider</a> request. ' },
)

export const PublicKeyIdTypeSchema = t.String({ pattern: '[\\w]+', minLength: 20, maxLength: 128 })

export const PublicKeyFingerprintTypeSchema = t.String({
  pattern: '[:\\w]+',
  minLength: 48,
  maxLength: 48,
})

export const PublicKeyMaterialTypeSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 16384,
})

export const SSHPublicKeySchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    SSHPublicKeyId: t.Intersect([PublicKeyIdTypeSchema, t.Unknown()]),
    Fingerprint: t.Intersect([PublicKeyFingerprintTypeSchema, t.Unknown()]),
    SSHPublicKeyBody: t.Intersect([PublicKeyMaterialTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
    UploadDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about an SSH public key.</p> <p>This data type is used as a response element in the <a>GetSSHPublicKey</a> and <a>UploadSSHPublicKey</a> operations. </p>',
  },
)

export const GetSSHPublicKeyResponseSchema = t.Object(
  { SSHPublicKey: t.Optional(t.Intersect([SSHPublicKeySchema, t.Unknown()])) },
  { description: 'Contains the response to a successful <a>GetSSHPublicKey</a> request.' },
)

export const UnrecognizedPublicKeyEncodingExceptionSchema = t.Unknown()

export const ServerCertificateNameTypeSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const ServerCertificateMetadataSchema = t.Object(
  {
    Path: t.Intersect([PathTypeSchema, t.Unknown()]),
    ServerCertificateName: t.Intersect([ServerCertificateNameTypeSchema, t.Unknown()]),
    ServerCertificateId: t.Intersect([IdTypeSchema, t.Unknown()]),
    Arn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    UploadDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    Expiration: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a server certificate without its certificate body, certificate chain, and private key.</p> <p> This data type is used as a response element in the <a>UploadServerCertificate</a> and <a>ListServerCertificates</a> operations. </p>',
  },
)

export const CertificateBodyTypeSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 16384,
})

export const CertificateChainTypeSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 2097152,
})

export const ServerCertificateSchema = t.Object(
  {
    ServerCertificateMetadata: t.Intersect([ServerCertificateMetadataSchema, t.Unknown()]),
    CertificateBody: t.Intersect([CertificateBodyTypeSchema, t.Unknown()]),
    CertificateChain: t.Optional(t.Intersect([CertificateChainTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a server certificate.</p> <p> This data type is used as a response element in the <a>GetServerCertificate</a> operation. </p>',
  },
)

export const GetServerCertificateResponseSchema = t.Object(
  { ServerCertificate: t.Intersect([ServerCertificateSchema, t.Unknown()]) },
  { description: 'Contains the response to a successful <a>GetServerCertificate</a> request. ' },
)

export const AccessAdvisorUsageGranularityTypeSchema = t.UnionEnum(
  ['SERVICE_LEVEL', 'ACTION_LEVEL'],
  { default: undefined },
)

export const TrackedActionLastAccessedSchema = t.Object(
  {
    ActionName: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    LastAccessedEntity: t.Optional(ArnTypeSchema),
    LastAccessedTime: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    LastAccessedRegion: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains details about the most recent attempt to access an action within the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
  },
)

export const TrackedActionsLastAccessedSchema = t.Array(TrackedActionLastAccessedSchema)

export const ServiceLastAccessedSchema = t.Object(
  {
    ServiceName: t.Intersect([ServiceNameTypeSchema, t.Unknown()]),
    LastAuthenticated: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    ServiceNamespace: t.Intersect([ServiceNamespaceTypeSchema, t.Unknown()]),
    LastAuthenticatedEntity: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    LastAuthenticatedRegion: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    TotalAuthenticatedEntities: t.Optional(t.Intersect([IntegerTypeSchema, t.Unknown()])),
    TrackedActionsLastAccessed: t.Optional(
      t.Intersect([TrackedActionsLastAccessedSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Contains details about the most recent attempt to access the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
  },
)

export const ServicesLastAccessedSchema = t.Array(ServiceLastAccessedSchema)

export const GetServiceLastAccessedDetailsResponseSchema = t.Object(
  {
    JobStatus: t.Intersect([JobStatusTypeSchema, t.Unknown()]),
    JobType: t.Optional(t.Intersect([AccessAdvisorUsageGranularityTypeSchema, t.Unknown()])),
    JobCreationDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    ServicesLastAccessed: t.Intersect([ServicesLastAccessedSchema, t.Unknown()]),
    JobCompletionDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  },
  {
    example: {
      IsTruncated: false,
      JobCompletionDate: '2018-10-24T19:47:35.241Z',
      JobCreationDate: '2018-10-24T19:47:31.466Z',
      JobStatus: 'COMPLETED',
      ServicesLastAccessed: [
        {
          LastAuthenticated: '2018-10-24T19:11:00Z',
          LastAuthenticatedEntity: 'arn:aws:iam::123456789012:user/AWSExampleUser01',
          ServiceName: 'AWS Identity and Access Management',
          ServiceNamespace: 'iam',
          TotalAuthenticatedEntities: 2,
        },
        {
          ServiceName: 'Amazon Simple Storage Service',
          ServiceNamespace: 's3',
          TotalAuthenticatedEntities: 0,
        },
      ],
    },
  },
)

export const PolicyOwnerEntityTypeSchema = t.UnionEnum(['USER', 'ROLE', 'GROUP'], {
  default: undefined,
})

export const EntityInfoSchema = t.Object(
  {
    Arn: ArnTypeSchema,
    Name: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    Type: t.Intersect([PolicyOwnerEntityTypeSchema, t.Unknown()]),
    Id: t.Intersect([IdTypeSchema, t.Unknown()]),
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains details about the specified entity (user or role).</p> <p>This data type is an element of the <a>EntityDetails</a> object.</p>',
  },
)

export const EntityDetailsSchema = t.Object(
  {
    EntityInfo: t.Intersect([EntityInfoSchema, t.Unknown()]),
    LastAuthenticated: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that contains details about when the IAM entities (users or roles) were last used in an attempt to access the specified Amazon Web Services service.</p> <p>This data type is a response element in the <a>GetServiceLastAccessedDetailsWithEntities</a> operation.</p>',
  },
)

export const EntityDetailsListTypeSchema = t.Array(EntityDetailsSchema)

export const GetServiceLastAccessedDetailsWithEntitiesResponseSchema = t.Object(
  {
    JobStatus: t.Intersect([JobStatusTypeSchema, t.Unknown()]),
    JobCreationDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    JobCompletionDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    EntityDetailsList: t.Intersect([EntityDetailsListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  },
  {
    example: {
      EntityDetailsList: [
        {
          EntityInfo: {
            Arn: 'arn:aws:iam::123456789012:user/AWSExampleUser01',
            Id: 'AIDAEX2EXAMPLEB6IGCDC',
            Name: 'AWSExampleUser01',
            Path: '/',
            Type: 'USER',
          },
          LastAuthenticated: '2018-10-24T19:10:00Z',
        },
        {
          EntityInfo: {
            Arn: 'arn:aws:iam::123456789012:role/AWSExampleRole01',
            Id: 'AROAEAEXAMPLEIANXSIU4',
            Name: 'AWSExampleRole01',
            Path: '/',
            Type: 'ROLE',
          },
        },
      ],
      IsTruncated: false,
      JobCompletionDate: '2018-10-24T19:47:35.241Z',
      JobCreationDate: '2018-10-24T19:47:31.466Z',
      JobStatus: 'COMPLETED',
    },
  },
)

export const DeletionTaskStatusTypeSchema = t.UnionEnum(
  ['SUCCEEDED', 'IN_PROGRESS', 'FAILED', 'NOT_STARTED'],
  { default: undefined },
)

export const ReasonTypeSchema = t.String({ maxLength: 1000 })

export const RegionNameTypeSchema = t.String({ minLength: 1, maxLength: 100 })

export const ArnListTypeSchema = t.Array(ArnTypeSchema)

export const RoleUsageTypeSchema = t.Object(
  {
    Region: t.Optional(t.Intersect([RegionNameTypeSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([ArnListTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that contains details about how a service-linked role is used, if that information is returned by the service.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
  },
)

export const RoleUsageListTypeSchema = t.Array(RoleUsageTypeSchema)

export const DeletionTaskFailureReasonTypeSchema = t.Object(
  {
    Reason: t.Optional(t.Intersect([ReasonTypeSchema, t.Unknown()])),
    RoleUsageList: t.Optional(t.Intersect([RoleUsageListTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The reason that the service-linked role deletion failed.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
  },
)

export const GetServiceLinkedRoleDeletionStatusResponseSchema = t.Object({
  Status: t.Intersect([DeletionTaskStatusTypeSchema, t.Unknown()]),
  Reason: t.Optional(t.Intersect([DeletionTaskFailureReasonTypeSchema, t.Unknown()])),
})

export const GetUserResponseSchema = t.Object(
  { User: t.Intersect([UserSchema, t.Unknown()]) },
  {
    example: {
      User: {
        Arn: 'arn:aws:iam::123456789012:user/Bob',
        CreateDate: '2012-09-21T23:03:13Z',
        Path: '/',
        UserId: 'AKIAIOSFODNN7EXAMPLE',
        UserName: 'Bob',
      },
    },
    description: 'Contains the response to a successful <a>GetUser</a> request. ',
  },
)

export const GetUserPolicyResponseSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
    PolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
  },
  { description: 'Contains the response to a successful <a>GetUserPolicy</a> request. ' },
)

export const AccessKeyMetadataSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
    AccessKeyId: t.Optional(t.Intersect([AccessKeyIdTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about an Amazon Web Services access key, without its secret key.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
  },
)

export const AccessKeyMetadataListTypeSchema = t.Array(AccessKeyMetadataSchema, {
  description:
    '<p>Contains a list of access key metadata.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
})

export const ListAccessKeysResponseSchema = t.Object(
  {
    AccessKeyMetadata: t.Intersect([AccessKeyMetadataListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      AccessKeyMetadata: [
        {
          AccessKeyId: 'AKIA111111111EXAMPLE',
          CreateDate: '2016-12-01T22:19:58Z',
          Status: 'Active',
          UserName: 'Alice',
        },
        {
          AccessKeyId: 'AKIA222222222EXAMPLE',
          CreateDate: '2016-12-01T22:20:01Z',
          Status: 'Active',
          UserName: 'Alice',
        },
      ],
    },
    description: 'Contains the response to a successful <a>ListAccessKeys</a> request. ',
  },
)

export const AccountAliasTypeSchema = t.String({
  pattern: '^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$',
  minLength: 3,
  maxLength: 63,
})

export const AccountAliasListTypeSchema = t.Array(AccountAliasTypeSchema)

export const ListAccountAliasesResponseSchema = t.Object(
  {
    AccountAliases: t.Intersect([AccountAliasListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: { AccountAliases: ['exmaple-corporation'] },
    description: 'Contains the response to a successful <a>ListAccountAliases</a> request. ',
  },
)

export const ListAttachedGroupPoliciesResponseSchema = t.Object(
  {
    AttachedPolicies: t.Optional(t.Intersect([AttachedPoliciesListTypeSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    description: 'Contains the response to a successful <a>ListAttachedGroupPolicies</a> request. ',
  },
)

export const ListAttachedRolePoliciesResponseSchema = t.Object(
  {
    AttachedPolicies: t.Optional(t.Intersect([AttachedPoliciesListTypeSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    description: 'Contains the response to a successful <a>ListAttachedRolePolicies</a> request. ',
  },
)

export const ListAttachedUserPoliciesResponseSchema = t.Object(
  {
    AttachedPolicies: t.Optional(t.Intersect([AttachedPoliciesListTypeSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    description: 'Contains the response to a successful <a>ListAttachedUserPolicies</a> request. ',
  },
)

export const PolicyGroupSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameTypeSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a group that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export const PolicyGroupListTypeSchema = t.Array(PolicyGroupSchema)

export const PolicyUserSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a user that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export const PolicyUserListTypeSchema = t.Array(PolicyUserSchema)

export const PolicyRoleSchema = t.Object(
  {
    RoleName: t.Optional(t.Intersect([RoleNameTypeSchema, t.Unknown()])),
    RoleId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a role that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export const PolicyRoleListTypeSchema = t.Array(PolicyRoleSchema)

export const ListEntitiesForPolicyResponseSchema = t.Object(
  {
    PolicyGroups: t.Optional(t.Intersect([PolicyGroupListTypeSchema, t.Unknown()])),
    PolicyUsers: t.Optional(t.Intersect([PolicyUserListTypeSchema, t.Unknown()])),
    PolicyRoles: t.Optional(t.Intersect([PolicyRoleListTypeSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListEntitiesForPolicy</a> request. ' },
)

export const PolicyNameListTypeSchema = t.Array(PolicyNameTypeSchema, {
  description:
    '<p>Contains a list of policy names.</p> <p>This data type is used as a response element in the <a>ListPolicies</a> operation.</p>',
})

export const ListGroupPoliciesResponseSchema = t.Object(
  {
    PolicyNames: t.Intersect([PolicyNameListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: { PolicyNames: ['AdminRoot', 'KeyPolicy'] },
    description: 'Contains the response to a successful <a>ListGroupPolicies</a> request. ',
  },
)

export const GroupListTypeSchema = t.Array(GroupSchema, {
  description:
    '<p>Contains a list of IAM groups.</p> <p>This data type is used as a response element in the <a>ListGroups</a> operation.</p>',
})

export const ListGroupsResponseSchema = t.Object(
  {
    Groups: t.Intersect([GroupListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Groups: [
        {
          Arn: 'arn:aws:iam::123456789012:group/Admins',
          CreateDate: '2016-12-15T21:40:08.121Z',
          GroupId: 'AGPA1111111111EXAMPLE',
          GroupName: 'Admins',
          Path: '/division_abc/subdivision_xyz/',
        },
        {
          Arn: 'arn:aws:iam::123456789012:group/division_abc/subdivision_xyz/product_1234/engineering/Test',
          CreateDate: '2016-11-30T14:10:01.156Z',
          GroupId: 'AGP22222222222EXAMPLE',
          GroupName: 'Test',
          Path: '/division_abc/subdivision_xyz/product_1234/engineering/',
        },
        {
          Arn: 'arn:aws:iam::123456789012:group/division_abc/subdivision_xyz/product_1234/Managers',
          CreateDate: '2016-06-12T20:14:52.032Z',
          GroupId: 'AGPI3333333333EXAMPLE',
          GroupName: 'Managers',
          Path: '/division_abc/subdivision_xyz/product_1234/',
        },
      ],
    },
    description: 'Contains the response to a successful <a>ListGroups</a> request. ',
  },
)

export const ListGroupsForUserResponseSchema = t.Object(
  {
    Groups: t.Intersect([GroupListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Groups: [
        {
          Arn: 'arn:aws:iam::123456789012:group/division_abc/subdivision_xyz/product_1234/engineering/Test',
          CreateDate: '2016-11-30T14:10:01.156Z',
          GroupId: 'AGP2111111111EXAMPLE',
          GroupName: 'Test',
          Path: '/division_abc/subdivision_xyz/product_1234/engineering/',
        },
        {
          Arn: 'arn:aws:iam::123456789012:group/division_abc/subdivision_xyz/product_1234/Managers',
          CreateDate: '2016-06-12T20:14:52.032Z',
          GroupId: 'AGPI222222222SEXAMPLE',
          GroupName: 'Managers',
          Path: '/division_abc/subdivision_xyz/product_1234/',
        },
      ],
    },
    description: 'Contains the response to a successful <a>ListGroupsForUser</a> request. ',
  },
)

export const ListInstanceProfileTagsResponseSchema = t.Object({
  Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
})

export const ListInstanceProfilesResponseSchema = t.Object(
  {
    InstanceProfiles: t.Intersect([InstanceProfileListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListInstanceProfiles</a> request. ' },
)

export const ListInstanceProfilesForRoleResponseSchema = t.Object(
  {
    InstanceProfiles: t.Intersect([InstanceProfileListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the response to a successful <a>ListInstanceProfilesForRole</a> request. ',
  },
)

export const ListMFADeviceTagsResponseSchema = t.Object({
  Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
})

export const MFADeviceSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
    EnableDate: t.Intersect([DateTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains information about an MFA device.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> operation.</p>',
  },
)

export const MfaDeviceListTypeSchema = t.Array(MFADeviceSchema, {
  description:
    '<p>Contains a list of MFA devices.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> and <a>ListVirtualMFADevices</a> operations. </p>',
})

export const ListMFADevicesResponseSchema = t.Object(
  {
    MFADevices: t.Intersect([MfaDeviceListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListMFADevices</a> request. ' },
)

export const ListOpenIDConnectProviderTagsResponseSchema = t.Object({
  Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
})

export const OpenIDConnectProviderListEntrySchema = t.Object(
  { Arn: t.Optional(ArnTypeSchema) },
  { description: 'Contains the Amazon Resource Name (ARN) for an IAM OpenID Connect provider.' },
)

export const OpenIDConnectProviderListTypeSchema = t.Array(OpenIDConnectProviderListEntrySchema, {
  description: 'Contains a list of IAM OpenID Connect providers.',
})

export const ListOpenIDConnectProvidersResponseSchema = t.Object(
  {
    OpenIDConnectProviderList: t.Optional(
      t.Intersect([OpenIDConnectProviderListTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains the response to a successful <a>ListOpenIDConnectProviders</a> request. ',
  },
)

export const PolicyListTypeSchema = t.Array(PolicySchema)

export const ListPoliciesResponseSchema = t.Object(
  {
    Policies: t.Optional(t.Intersect([PolicyListTypeSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListPolicies</a> request. ' },
)

export const PolicyTypeSchema = t.UnionEnum(['INLINE', 'MANAGED'], { default: undefined })

export const EntityNameTypeSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const PolicyGrantingServiceAccessSchema = t.Object(
  {
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
    PolicyType: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    PolicyArn: t.Optional(ArnTypeSchema),
    EntityType: t.Optional(t.Intersect([PolicyOwnerEntityTypeSchema, t.Unknown()])),
    EntityName: t.Optional(t.Intersect([EntityNameTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is an element of the <a>ListPoliciesGrantingServiceAccessEntry</a> object.</p>',
  },
)

export const PolicyGrantingServiceAccessListTypeSchema = t.Array(PolicyGrantingServiceAccessSchema)

export const ListPoliciesGrantingServiceAccessEntrySchema = t.Object(
  {
    ServiceNamespace: t.Optional(t.Intersect([ServiceNamespaceTypeSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([PolicyGrantingServiceAccessListTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is used as a response element in the <a>ListPoliciesGrantingServiceAccess</a> operation.</p>',
  },
)

export const ListPolicyGrantingServiceAccessResponseListTypeSchema = t.Array(
  ListPoliciesGrantingServiceAccessEntrySchema,
)

export const ListPoliciesGrantingServiceAccessResponseSchema = t.Object(
  {
    PoliciesGrantingServiceAccess: t.Intersect([
      ListPolicyGrantingServiceAccessResponseListTypeSchema,
      t.Unknown(),
    ]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      IsTruncated: false,
      PoliciesGrantingServiceAccess: [
        {
          Policies: [
            {
              PolicyArn: 'arn:aws:iam::123456789012:policy/ExampleIamPolicy',
              PolicyName: 'ExampleIamPolicy',
              PolicyType: 'MANAGED',
            },
            {
              EntityName: 'AWSExampleGroup1',
              EntityType: 'GROUP',
              PolicyName: 'ExampleGroup1Policy',
              PolicyType: 'INLINE',
            },
          ],
          ServiceNamespace: 'iam',
        },
        {
          Policies: [
            {
              PolicyArn: 'arn:aws:iam::123456789012:policy/ExampleEc2Policy',
              PolicyName: 'ExampleEc2Policy',
              PolicyType: 'MANAGED',
            },
          ],
          ServiceNamespace: 'ec2',
        },
      ],
    },
  },
)

export const ListPolicyTagsResponseSchema = t.Object({
  Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
})

export const ListPolicyVersionsResponseSchema = t.Object(
  {
    Versions: t.Optional(t.Intersect([PolicyDocumentVersionListTypeSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListPolicyVersions</a> request. ' },
)

export const ListRolePoliciesResponseSchema = t.Object(
  {
    PolicyNames: t.Intersect([PolicyNameListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListRolePolicies</a> request. ' },
)

export const ListRoleTagsResponseSchema = t.Object(
  {
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      IsTruncated: false,
      Tags: [
        { Key: 'Dept', Value: '12345' },
        { Key: 'Team', Value: 'Accounting' },
      ],
    },
  },
)

export const ListRolesResponseSchema = t.Object(
  {
    Roles: t.Intersect([RoleListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListRoles</a> request. ' },
)

export const ListSAMLProviderTagsResponseSchema = t.Object({
  Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
})

export const SAMLProviderListEntrySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the list of SAML providers for this account.' },
)

export const SAMLProviderListTypeSchema = t.Array(SAMLProviderListEntrySchema)

export const ListSAMLProvidersResponseSchema = t.Object(
  { SAMLProviderList: t.Optional(t.Intersect([SAMLProviderListTypeSchema, t.Unknown()])) },
  { description: 'Contains the response to a successful <a>ListSAMLProviders</a> request. ' },
)

export const SSHPublicKeyMetadataSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    SSHPublicKeyId: t.Intersect([PublicKeyIdTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
    UploadDate: t.Intersect([DateTypeSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Contains information about an SSH public key, without the key's body or fingerprint.</p> <p>This data type is used as a response element in the <a>ListSSHPublicKeys</a> operation.</p>",
  },
)

export const SSHPublicKeyListTypeSchema = t.Array(SSHPublicKeyMetadataSchema)

export const ListSSHPublicKeysResponseSchema = t.Object(
  {
    SSHPublicKeys: t.Optional(t.Intersect([SSHPublicKeyListTypeSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListSSHPublicKeys</a> request.' },
)

export const ListServerCertificateTagsResponseSchema = t.Object({
  Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
})

export const ServerCertificateMetadataListTypeSchema = t.Array(ServerCertificateMetadataSchema)

export const ListServerCertificatesResponseSchema = t.Object(
  {
    ServerCertificateMetadataList: t.Intersect([
      ServerCertificateMetadataListTypeSchema,
      t.Unknown(),
    ]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListServerCertificates</a> request. ' },
)

export const ServiceSpecificCredentialMetadataSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
    ServiceUserName: t.Intersect([ServiceUserNameSchema, t.Unknown()]),
    CreateDate: t.Intersect([DateTypeSchema, t.Unknown()]),
    ServiceSpecificCredentialId: t.Intersect([ServiceSpecificCredentialIdSchema, t.Unknown()]),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  { description: 'Contains additional details about a service-specific credential.' },
)

export const ServiceSpecificCredentialsListTypeSchema = t.Array(
  ServiceSpecificCredentialMetadataSchema,
)

export const ListServiceSpecificCredentialsResponseSchema = t.Object({
  ServiceSpecificCredentials: t.Optional(
    t.Intersect([ServiceSpecificCredentialsListTypeSchema, t.Unknown()]),
  ),
})

export const CertificateIdTypeSchema = t.String({
  pattern: '[\\w]+',
  minLength: 24,
  maxLength: 128,
})

export const SigningCertificateSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    CertificateId: t.Intersect([CertificateIdTypeSchema, t.Unknown()]),
    CertificateBody: t.Intersect([CertificateBodyTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
    UploadDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about an X.509 signing certificate.</p> <p>This data type is used as a response element in the <a>UploadSigningCertificate</a> and <a>ListSigningCertificates</a> operations. </p>',
  },
)

export const CertificateListTypeSchema = t.Array(SigningCertificateSchema, {
  description:
    '<p>Contains a list of signing certificates.</p> <p>This data type is used as a response element in the <a>ListSigningCertificates</a> operation.</p>',
})

export const ListSigningCertificatesResponseSchema = t.Object(
  {
    Certificates: t.Intersect([CertificateListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Certificates: [
        {
          CertificateBody: '-----BEGIN CERTIFICATE-----<certificate-body>-----END CERTIFICATE-----',
          CertificateId: 'TA7SMP42TDN5Z26OBPJE7EXAMPLE',
          Status: 'Active',
          UploadDate: '2013-06-06T21:40:08Z',
          UserName: 'Bob',
        },
      ],
    },
    description: 'Contains the response to a successful <a>ListSigningCertificates</a> request. ',
  },
)

export const ListUserPoliciesResponseSchema = t.Object(
  {
    PolicyNames: t.Intersect([PolicyNameListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a successful <a>ListUserPolicies</a> request. ' },
)

export const ListUserTagsResponseSchema = t.Object(
  {
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      IsTruncated: false,
      Tags: [
        { Key: 'Dept', Value: '12345' },
        { Key: 'Team', Value: 'Accounting' },
      ],
    },
  },
)

export const ListUsersResponseSchema = t.Object(
  {
    Users: t.Intersect([UserListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Users: [
        {
          Arn: 'arn:aws:iam::123456789012:user/division_abc/subdivision_xyz/engineering/Juan',
          CreateDate: '2012-09-05T19:38:48Z',
          PasswordLastUsed: '2016-09-08T21:47:36Z',
          Path: '/division_abc/subdivision_xyz/engineering/',
          UserId: 'AID2MAB8DPLSRHEXAMPLE',
          UserName: 'Juan',
        },
        {
          Arn: 'arn:aws:iam::123456789012:user/division_abc/subdivision_xyz/engineering/Anika',
          CreateDate: '2014-04-09T15:43:45Z',
          PasswordLastUsed: '2016-09-24T16:18:07Z',
          Path: '/division_abc/subdivision_xyz/engineering/',
          UserId: 'AIDIODR4TAW7CSEXAMPLE',
          UserName: 'Anika',
        },
      ],
    },
    description: 'Contains the response to a successful <a>ListUsers</a> request. ',
  },
)

export const VirtualMFADeviceListTypeSchema = t.Array(VirtualMFADeviceSchema)

export const ListVirtualMFADevicesResponseSchema = t.Object(
  {
    VirtualMFADevices: t.Intersect([VirtualMFADeviceListTypeSchema, t.Unknown()]),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    example: {
      VirtualMFADevices: [
        { SerialNumber: 'arn:aws:iam::123456789012:mfa/ExampleMFADevice' },
        { SerialNumber: 'arn:aws:iam::123456789012:mfa/Juan' },
      ],
    },
    description: 'Contains the response to a successful <a>ListVirtualMFADevices</a> request. ',
  },
)

export const ResetServiceSpecificCredentialResponseSchema = t.Object({
  ServiceSpecificCredential: t.Optional(
    t.Intersect([ServiceSpecificCredentialSchema, t.Unknown()]),
  ),
})

export const ActionNameTypeSchema = t.String({ minLength: 3, maxLength: 128 })

export const ResourceNameTypeSchema = t.String({ minLength: 1, maxLength: 2048 })

export const PolicyEvaluationDecisionTypeSchema = t.UnionEnum(
  ['allowed', 'explicitDeny', 'implicitDeny'],
  { default: undefined },
)

export const PolicyIdentifierTypeSchema = t.String()

export const PolicySourceTypeSchema = t.UnionEnum(
  ['user', 'group', 'role', 'aws-managed', 'user-managed', 'resource', 'none'],
  { default: undefined },
)

export const LineNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const ColumnNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const PositionSchema = t.Object(
  {
    Line: t.Optional(t.Intersect([LineNumberSchema, t.Unknown()])),
    Column: t.Optional(t.Intersect([ColumnNumberSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the row and column of a location of a <code>Statement</code> element in a policy document.</p> <p>This data type is used as a member of the <code> <a>Statement</a> </code> type.</p>',
  },
)

export const StatementSchema = t.Object(
  {
    SourcePolicyId: t.Optional(t.Intersect([PolicyIdentifierTypeSchema, t.Unknown()])),
    SourcePolicyType: t.Optional(t.Intersect([PolicySourceTypeSchema, t.Unknown()])),
    StartPosition: t.Optional(t.Intersect([PositionSchema, t.Unknown()])),
    EndPosition: t.Optional(t.Intersect([PositionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains a reference to a <code>Statement</code> element in a policy document that determines the result of the simulation.</p> <p>This data type is used by the <code>MatchedStatements</code> member of the <code> <a>EvaluationResult</a> </code> type.</p>',
  },
)

export const StatementListTypeSchema = t.Array(StatementSchema)

export const OrganizationsDecisionDetailSchema = t.Object(
  { AllowedByOrganizations: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])) },
  {
    description:
      'Contains information about the effect that Organizations has on a policy simulation.',
  },
)

export const PermissionsBoundaryDecisionDetailSchema = t.Object(
  { AllowedByPermissionsBoundary: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])) },
  {
    description:
      'Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM entity.',
  },
)

export const EvalDecisionDetailsTypeSchema = t.Record(
  t.String(),
  PolicyEvaluationDecisionTypeSchema,
)

export const ResourceSpecificResultSchema = t.Object(
  {
    EvalResourceName: t.Intersect([ResourceNameTypeSchema, t.Unknown()]),
    EvalResourceDecision: t.Intersect([PolicyEvaluationDecisionTypeSchema, t.Unknown()]),
    MatchedStatements: t.Optional(t.Intersect([StatementListTypeSchema, t.Unknown()])),
    MissingContextValues: t.Optional(
      t.Intersect([ContextKeyNamesResultListTypeSchema, t.Unknown()]),
    ),
    EvalDecisionDetails: t.Optional(t.Intersect([EvalDecisionDetailsTypeSchema, t.Unknown()])),
    PermissionsBoundaryDecisionDetail: t.Optional(
      t.Intersect([PermissionsBoundaryDecisionDetailSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Contains the result of the simulation of a single API operation call on a single resource.</p> <p>This data type is used by a member of the <a>EvaluationResult</a> data type.</p>',
  },
)

export const ResourceSpecificResultListTypeSchema = t.Array(ResourceSpecificResultSchema)

export const EvaluationResultSchema = t.Object(
  {
    EvalActionName: t.Intersect([ActionNameTypeSchema, t.Unknown()]),
    EvalResourceName: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    EvalDecision: t.Intersect([PolicyEvaluationDecisionTypeSchema, t.Unknown()]),
    MatchedStatements: t.Optional(t.Intersect([StatementListTypeSchema, t.Unknown()])),
    MissingContextValues: t.Optional(
      t.Intersect([ContextKeyNamesResultListTypeSchema, t.Unknown()]),
    ),
    OrganizationsDecisionDetail: t.Optional(
      t.Intersect([OrganizationsDecisionDetailSchema, t.Unknown()]),
    ),
    PermissionsBoundaryDecisionDetail: t.Optional(
      t.Intersect([PermissionsBoundaryDecisionDetailSchema, t.Unknown()]),
    ),
    EvalDecisionDetails: t.Optional(t.Intersect([EvalDecisionDetailsTypeSchema, t.Unknown()])),
    ResourceSpecificResults: t.Optional(
      t.Intersect([ResourceSpecificResultListTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Contains the results of a simulation.</p> <p>This data type is used by the return parameter of <code> <a>SimulateCustomPolicy</a> </code> and <code> <a>SimulatePrincipalPolicy</a> </code>.</p>',
  },
)

export const EvaluationResultsListTypeSchema = t.Array(EvaluationResultSchema)

export const SimulatePolicyResponseSchema = t.Object(
  {
    EvaluationResults: t.Optional(t.Intersect([EvaluationResultsListTypeSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([ResponseMarkerTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the response to a successful <a>SimulatePrincipalPolicy</a> or <a>SimulateCustomPolicy</a> request.',
  },
)

export const ContextKeyValueTypeSchema = t.String()

export const ContextKeyValueListTypeSchema = t.Array(ContextKeyValueTypeSchema)

export const ContextKeyTypeEnumSchema = t.UnionEnum(
  [
    'string',
    'stringList',
    'numeric',
    'numericList',
    'boolean',
    'booleanList',
    'ip',
    'ipList',
    'binary',
    'binaryList',
    'date',
    'dateList',
  ],
  { default: undefined },
)

export const ContextEntrySchema = t.Object(
  {
    ContextKeyName: t.Optional(t.Intersect([ContextKeyNameTypeSchema, t.Unknown()])),
    ContextKeyValues: t.Optional(t.Intersect([ContextKeyValueListTypeSchema, t.Unknown()])),
    ContextKeyType: t.Optional(t.Intersect([ContextKeyTypeEnumSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
  },
)

export const PolicyEvaluationExceptionSchema = t.Unknown()

export const UpdateRoleResponseSchema = t.Object({})

export const UpdateRoleDescriptionResponseSchema = t.Object({
  Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
})

export const UpdateSAMLProviderResponseSchema = t.Object(
  { SAMLProviderArn: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])) },
  { description: 'Contains the response to a successful <a>UpdateSAMLProvider</a> request. ' },
)

export const UploadSSHPublicKeyResponseSchema = t.Object(
  { SSHPublicKey: t.Optional(t.Intersect([SSHPublicKeySchema, t.Unknown()])) },
  { description: 'Contains the response to a successful <a>UploadSSHPublicKey</a> request.' },
)

export const InvalidPublicKeyExceptionSchema = t.Unknown()

export const DuplicateSSHPublicKeyExceptionSchema = t.Unknown()

export const UploadServerCertificateResponseSchema = t.Object(
  {
    ServerCertificateMetadata: t.Optional(
      t.Intersect([ServerCertificateMetadataSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  {
    example: {
      ServerCertificateMetadata: {
        Arn: 'arn:aws:iam::123456789012:server-certificate/company/servercerts/ProdServerCert',
        Expiration: '2012-05-08T01:02:03.004Z',
        Path: '/company/servercerts/',
        ServerCertificateId: 'ASCA1111111111EXAMPLE',
        ServerCertificateName: 'ProdServerCert',
        UploadDate: '2010-05-08T01:02:03.004Z',
      },
    },
    description: 'Contains the response to a successful <a>UploadServerCertificate</a> request. ',
  },
)

export const MalformedCertificateExceptionSchema = t.Unknown()

export const KeyPairMismatchExceptionSchema = t.Unknown()

export const UploadSigningCertificateResponseSchema = t.Object(
  { Certificate: t.Intersect([SigningCertificateSchema, t.Unknown()]) },
  {
    example: {
      Certificate: {
        CertificateBody: '-----BEGIN CERTIFICATE-----<certificate-body>-----END CERTIFICATE-----',
        CertificateId: 'ID123456789012345EXAMPLE',
        Status: 'Active',
        UploadDate: '2015-06-06T21:40:08.121Z',
        UserName: 'Bob',
      },
    },
    description: 'Contains the response to a successful <a>UploadSigningCertificate</a> request. ',
  },
)

export const InvalidCertificateExceptionSchema = t.Unknown()

export const DuplicateCertificateExceptionSchema = t.Unknown()

export const ActionNameListTypeSchema = t.Array(ActionNameTypeSchema)

export const AddClientIDToOpenIDConnectProviderRequestSchema = t.Object(
  {
    OpenIDConnectProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    ClientID: t.Intersect([ClientIDTypeSchema, t.Unknown()]),
  },
  { title: 'AddClientIDToOpenIDConnectProviderRequest' },
)

export const AddRoleToInstanceProfileRequestSchema = t.Object(
  {
    InstanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]),
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
  },
  { title: 'AddRoleToInstanceProfileRequest' },
)

export const AddUserToGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
  },
  { title: 'AddUserToGroupRequest' },
)

export const AttachGroupPolicyRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'AttachGroupPolicyRequest' },
)

export const AttachRolePolicyRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'AttachRolePolicyRequest' },
)

export const AttachUserPolicyRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'AttachUserPolicyRequest' },
)

export const CertificationKeyTypeSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 128,
})

export const PasswordTypeSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 128,
})

export const ChangePasswordRequestSchema = t.Object(
  {
    OldPassword: t.Intersect([PasswordTypeSchema, t.Unknown()]),
    NewPassword: t.Intersect([PasswordTypeSchema, t.Unknown()]),
  },
  { title: 'ChangePasswordRequest' },
)

export const ContextEntryListTypeSchema = t.Array(ContextEntrySchema)

export const CreateAccessKeyRequestSchema = t.Object(
  { UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])) },
  { title: 'CreateAccessKeyRequest' },
)

export const CreateAccountAliasRequestSchema = t.Object(
  { AccountAlias: t.Intersect([AccountAliasTypeSchema, t.Unknown()]) },
  { title: 'CreateAccountAliasRequest' },
)

export const CreateGroupRequestSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
  },
  { title: 'CreateGroupRequest' },
)

export const CreateInstanceProfileRequestSchema = t.Object(
  {
    InstanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]),
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { title: 'CreateInstanceProfileRequest' },
)

export const CreateLoginProfileRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    Password: t.Intersect([PasswordTypeSchema, t.Unknown()]),
    PasswordResetRequired: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'CreateLoginProfileRequest' },
)

export const CreateOpenIDConnectProviderRequestSchema = t.Object(
  {
    Url: t.Intersect([OpenIDConnectProviderUrlTypeSchema, t.Unknown()]),
    ClientIDList: t.Optional(t.Intersect([ClientIDListTypeSchema, t.Unknown()])),
    ThumbprintList: t.Intersect([ThumbprintListTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { title: 'CreateOpenIDConnectProviderRequest' },
)

export const CreatePolicyRequestSchema = t.Object(
  {
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
    Path: t.Optional(t.Intersect([PolicyPathTypeSchema, t.Unknown()])),
    PolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([PolicyDescriptionTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { title: 'CreatePolicyRequest' },
)

export const CreatePolicyVersionRequestSchema = t.Object(
  {
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    PolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
    SetAsDefault: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
  },
  { title: 'CreatePolicyVersionRequest' },
)

export const CreateRoleRequestSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    AssumeRolePolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([RoleDescriptionTypeSchema, t.Unknown()])),
    MaxSessionDuration: t.Optional(t.Intersect([RoleMaxSessionDurationTypeSchema, t.Unknown()])),
    PermissionsBoundary: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { title: 'CreateRoleRequest' },
)

export const SAMLProviderNameTypeSchema = t.String({
  pattern: '[\\w._-]+',
  minLength: 1,
  maxLength: 128,
})

export const CreateSAMLProviderRequestSchema = t.Object(
  {
    SAMLMetadataDocument: t.Intersect([SAMLMetadataDocumentTypeSchema, t.Unknown()]),
    Name: t.Intersect([SAMLProviderNameTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { title: 'CreateSAMLProviderRequest' },
)

export const CustomSuffixTypeSchema = t.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 64,
})

export const CreateServiceLinkedRoleRequestSchema = t.Object(
  {
    AWSServiceName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([RoleDescriptionTypeSchema, t.Unknown()])),
    CustomSuffix: t.Optional(t.Intersect([CustomSuffixTypeSchema, t.Unknown()])),
  },
  { title: 'CreateServiceLinkedRoleRequest' },
)

export const CreateServiceSpecificCredentialRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  { title: 'CreateServiceSpecificCredentialRequest' },
)

export const CreateUserRequestSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    PermissionsBoundary: t.Optional(t.Intersect([ArnTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { title: 'CreateUserRequest' },
)

export const VirtualMFADeviceNameSchema = t.String({ pattern: '[\\w+=,.@-]+', minLength: 1 })

export const CreateVirtualMFADeviceRequestSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    VirtualMFADeviceName: t.Intersect([VirtualMFADeviceNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { title: 'CreateVirtualMFADeviceRequest' },
)

export const DeactivateMFADeviceRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
  },
  { title: 'DeactivateMFADeviceRequest' },
)

export const DeleteAccessKeyRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])),
    AccessKeyId: t.Intersect([AccessKeyIdTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteAccessKeyRequest' },
)

export const DeleteAccountAliasRequestSchema = t.Object(
  { AccountAlias: t.Intersect([AccountAliasTypeSchema, t.Unknown()]) },
  { title: 'DeleteAccountAliasRequest' },
)

export const DeleteGroupPolicyRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteGroupPolicyRequest' },
)

export const DeleteGroupRequestSchema = t.Object(
  { GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteGroupRequest' },
)

export const DeleteInstanceProfileRequestSchema = t.Object(
  { InstanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteInstanceProfileRequest' },
)

export const DeleteLoginProfileRequestSchema = t.Object(
  { UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteLoginProfileRequest' },
)

export const DeleteOpenIDConnectProviderRequestSchema = t.Object(
  { OpenIDConnectProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]) },
  { title: 'DeleteOpenIDConnectProviderRequest' },
)

export const DeletePolicyRequestSchema = t.Object(
  { PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]) },
  { title: 'DeletePolicyRequest' },
)

export const DeletePolicyVersionRequestSchema = t.Object(
  {
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    VersionId: t.Intersect([PolicyVersionIdTypeSchema, t.Unknown()]),
  },
  { title: 'DeletePolicyVersionRequest' },
)

export const DeleteRolePermissionsBoundaryRequestSchema = t.Object(
  { RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteRolePermissionsBoundaryRequest' },
)

export const DeleteRolePolicyRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteRolePolicyRequest' },
)

export const DeleteRoleRequestSchema = t.Object(
  { RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteRoleRequest' },
)

export const DeleteSAMLProviderRequestSchema = t.Object(
  { SAMLProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]) },
  { title: 'DeleteSAMLProviderRequest' },
)

export const DeleteSSHPublicKeyRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    SSHPublicKeyId: t.Intersect([PublicKeyIdTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteSSHPublicKeyRequest' },
)

export const DeleteServerCertificateRequestSchema = t.Object(
  { ServerCertificateName: t.Intersect([ServerCertificateNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteServerCertificateRequest' },
)

export const DeleteServiceLinkedRoleRequestSchema = t.Object(
  { RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteServiceLinkedRoleRequest' },
)

export const DeleteServiceSpecificCredentialRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
    ServiceSpecificCredentialId: t.Intersect([ServiceSpecificCredentialIdSchema, t.Unknown()]),
  },
  { title: 'DeleteServiceSpecificCredentialRequest' },
)

export const DeleteSigningCertificateRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])),
    CertificateId: t.Intersect([CertificateIdTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteSigningCertificateRequest' },
)

export const DeleteUserPermissionsBoundaryRequestSchema = t.Object(
  { UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteUserPermissionsBoundaryRequest' },
)

export const DeleteUserPolicyRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteUserPolicyRequest' },
)

export const DeleteUserRequestSchema = t.Object(
  { UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]) },
  { title: 'DeleteUserRequest' },
)

export const DeleteVirtualMFADeviceRequestSchema = t.Object(
  { SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]) },
  { title: 'DeleteVirtualMFADeviceRequest' },
)

export const DetachGroupPolicyRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'DetachGroupPolicyRequest' },
)

export const DetachRolePolicyRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'DetachRolePolicyRequest' },
)

export const DetachUserPolicyRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'DetachUserPolicyRequest' },
)

export const AuthenticationCodeTypeSchema = t.String({
  pattern: '[\\d]+',
  minLength: 6,
  maxLength: 6,
})

export const EnableMFADeviceRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
    AuthenticationCode1: t.Intersect([AuthenticationCodeTypeSchema, t.Unknown()]),
    AuthenticationCode2: t.Intersect([AuthenticationCodeTypeSchema, t.Unknown()]),
  },
  { title: 'EnableMFADeviceRequest' },
)

export const EvalDecisionSourceTypeSchema = t.String({ minLength: 3, maxLength: 256 })

export const OrganizationsPolicyIdTypeSchema = t.String({ pattern: '^p-[0-9a-zA-Z_]{8,128}$' })

export const GenerateOrganizationsAccessReportRequestSchema = t.Object(
  {
    EntityPath: t.Intersect([OrganizationsEntityPathTypeSchema, t.Unknown()]),
    OrganizationsPolicyId: t.Optional(t.Intersect([OrganizationsPolicyIdTypeSchema, t.Unknown()])),
  },
  { title: 'GenerateOrganizationsAccessReportRequest' },
)

export const GenerateServiceLastAccessedDetailsRequestSchema = t.Object(
  {
    Arn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    Granularity: t.Optional(t.Intersect([AccessAdvisorUsageGranularityTypeSchema, t.Unknown()])),
  },
  { title: 'GenerateServiceLastAccessedDetailsRequest' },
)

export const GetAccessKeyLastUsedRequestSchema = t.Object(
  { AccessKeyId: t.Intersect([AccessKeyIdTypeSchema, t.Unknown()]) },
  { title: 'GetAccessKeyLastUsedRequest' },
)

export const EntityListTypeSchema = t.Array(EntityTypeSchema)

export const MaxItemsTypeSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const GetAccountAuthorizationDetailsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([EntityListTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'GetAccountAuthorizationDetailsRequest' },
)

export const SimulationPolicyListTypeSchema = t.Array(PolicyDocumentTypeSchema)

export const GetContextKeysForCustomPolicyRequestSchema = t.Object(
  { PolicyInputList: t.Intersect([SimulationPolicyListTypeSchema, t.Unknown()]) },
  { title: 'GetContextKeysForCustomPolicyRequest' },
)

export const GetContextKeysForPrincipalPolicyRequestSchema = t.Object(
  {
    PolicySourceArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    PolicyInputList: t.Optional(t.Intersect([SimulationPolicyListTypeSchema, t.Unknown()])),
  },
  { title: 'GetContextKeysForPrincipalPolicyRequest' },
)

export const GetGroupPolicyRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
  },
  { title: 'GetGroupPolicyRequest' },
)

export const GetGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'GetGroupRequest' },
)

export const GetInstanceProfileRequestSchema = t.Object(
  { InstanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]) },
  { title: 'GetInstanceProfileRequest' },
)

export const GetLoginProfileRequestSchema = t.Object(
  { UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]) },
  { title: 'GetLoginProfileRequest' },
)

export const GetMFADeviceRequestSchema = t.Object(
  {
    SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
    UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
  },
  { title: 'GetMFADeviceRequest' },
)

export const GetOpenIDConnectProviderRequestSchema = t.Object(
  { OpenIDConnectProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]) },
  { title: 'GetOpenIDConnectProviderRequest' },
)

export const SortKeyTypeSchema = t.UnionEnum(
  [
    'SERVICE_NAMESPACE_ASCENDING',
    'SERVICE_NAMESPACE_DESCENDING',
    'LAST_AUTHENTICATED_TIME_ASCENDING',
    'LAST_AUTHENTICATED_TIME_DESCENDING',
  ],
  { default: undefined },
)

export const GetOrganizationsAccessReportRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIDTypeSchema, t.Unknown()]),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    SortKey: t.Optional(t.Intersect([SortKeyTypeSchema, t.Unknown()])),
  },
  { title: 'GetOrganizationsAccessReportRequest' },
)

export const GetPolicyRequestSchema = t.Object(
  { PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]) },
  { title: 'GetPolicyRequest' },
)

export const GetPolicyVersionRequestSchema = t.Object(
  {
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    VersionId: t.Intersect([PolicyVersionIdTypeSchema, t.Unknown()]),
  },
  { title: 'GetPolicyVersionRequest' },
)

export const GetRolePolicyRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
  },
  { title: 'GetRolePolicyRequest' },
)

export const GetRoleRequestSchema = t.Object(
  { RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]) },
  { title: 'GetRoleRequest' },
)

export const GetSAMLProviderRequestSchema = t.Object(
  { SAMLProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]) },
  { title: 'GetSAMLProviderRequest' },
)

export const EncodingTypeSchema = t.UnionEnum(['SSH', 'PEM'], { default: undefined })

export const GetSSHPublicKeyRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    SSHPublicKeyId: t.Intersect([PublicKeyIdTypeSchema, t.Unknown()]),
    Encoding: t.Intersect([EncodingTypeSchema, t.Unknown()]),
  },
  { title: 'GetSSHPublicKeyRequest' },
)

export const GetServerCertificateRequestSchema = t.Object(
  { ServerCertificateName: t.Intersect([ServerCertificateNameTypeSchema, t.Unknown()]) },
  { title: 'GetServerCertificateRequest' },
)

export const GetServiceLastAccessedDetailsRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIDTypeSchema, t.Unknown()]),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'GetServiceLastAccessedDetailsRequest' },
)

export const GetServiceLastAccessedDetailsWithEntitiesRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIDTypeSchema, t.Unknown()]),
    ServiceNamespace: t.Intersect([ServiceNamespaceTypeSchema, t.Unknown()]),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'GetServiceLastAccessedDetailsWithEntitiesRequest' },
)

export const GetServiceLinkedRoleDeletionStatusRequestSchema = t.Object(
  { DeletionTaskId: t.Intersect([DeletionTaskIdTypeSchema, t.Unknown()]) },
  { title: 'GetServiceLinkedRoleDeletionStatusRequest' },
)

export const GetUserPolicyRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
  },
  { title: 'GetUserPolicyRequest' },
)

export const GetUserRequestSchema = t.Object(
  { UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])) },
  { title: 'GetUserRequest' },
)

export const ListAccessKeysRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListAccessKeysRequest' },
)

export const ListAccountAliasesRequestSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListAccountAliasesRequest' },
)

export const ListAttachedGroupPoliciesRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    PathPrefix: t.Optional(t.Intersect([PolicyPathTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListAttachedGroupPoliciesRequest' },
)

export const ListAttachedRolePoliciesRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    PathPrefix: t.Optional(t.Intersect([PolicyPathTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListAttachedRolePoliciesRequest' },
)

export const ListAttachedUserPoliciesRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    PathPrefix: t.Optional(t.Intersect([PolicyPathTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListAttachedUserPoliciesRequest' },
)

export const PolicyUsageTypeSchema = t.UnionEnum(['PermissionsPolicy', 'PermissionsBoundary'], {
  description:
    '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
  default: undefined,
})

export const ListEntitiesForPolicyRequestSchema = t.Object(
  {
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    EntityFilter: t.Optional(t.Intersect([EntityTypeSchema, t.Unknown()])),
    PathPrefix: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    PolicyUsageFilter: t.Optional(t.Intersect([PolicyUsageTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListEntitiesForPolicyRequest' },
)

export const ListGroupPoliciesRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListGroupPoliciesRequest' },
)

export const ListGroupsForUserRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListGroupsForUserRequest' },
)

export const PathPrefixTypeSchema = t.String({
  pattern: '\\u002F[\\u0021-\\u007F]*',
  minLength: 1,
  maxLength: 512,
})

export const ListGroupsRequestSchema = t.Object(
  {
    PathPrefix: t.Optional(t.Intersect([PathPrefixTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListGroupsRequest' },
)

export const ListInstanceProfileTagsRequestSchema = t.Object(
  {
    InstanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListInstanceProfileTagsRequest' },
)

export const ListInstanceProfilesForRoleRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListInstanceProfilesForRoleRequest' },
)

export const ListInstanceProfilesRequestSchema = t.Object(
  {
    PathPrefix: t.Optional(t.Intersect([PathPrefixTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListInstanceProfilesRequest' },
)

export const ListMFADeviceTagsRequestSchema = t.Object(
  {
    SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListMFADeviceTagsRequest' },
)

export const ListMFADevicesRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListMFADevicesRequest' },
)

export const ListOpenIDConnectProviderTagsRequestSchema = t.Object(
  {
    OpenIDConnectProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListOpenIDConnectProviderTagsRequest' },
)

export const ListOpenIDConnectProvidersRequestSchema = t.Object(
  {},
  { title: 'ListOpenIDConnectProvidersRequest' },
)

export const ServiceNamespaceListTypeSchema = t.Array(ServiceNamespaceTypeSchema, {
  minItems: 1,
  maxItems: 200,
})

export const ListPoliciesGrantingServiceAccessRequestSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    Arn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    ServiceNamespaces: t.Intersect([ServiceNamespaceListTypeSchema, t.Unknown()]),
  },
  { title: 'ListPoliciesGrantingServiceAccessRequest' },
)

export const PolicyScopeTypeSchema = t.UnionEnum(['All', 'AWS', 'Local'], { default: undefined })

export const ListPoliciesRequestSchema = t.Object(
  {
    Scope: t.Optional(t.Intersect([PolicyScopeTypeSchema, t.Unknown()])),
    OnlyAttached: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    PathPrefix: t.Optional(t.Intersect([PolicyPathTypeSchema, t.Unknown()])),
    PolicyUsageFilter: t.Optional(t.Intersect([PolicyUsageTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListPoliciesRequest' },
)

export const ListPolicyTagsRequestSchema = t.Object(
  {
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListPolicyTagsRequest' },
)

export const ListPolicyVersionsRequestSchema = t.Object(
  {
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListPolicyVersionsRequest' },
)

export const ListRolePoliciesRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListRolePoliciesRequest' },
)

export const ListRoleTagsRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListRoleTagsRequest' },
)

export const ListRolesRequestSchema = t.Object(
  {
    PathPrefix: t.Optional(t.Intersect([PathPrefixTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListRolesRequest' },
)

export const ListSAMLProviderTagsRequestSchema = t.Object(
  {
    SAMLProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListSAMLProviderTagsRequest' },
)

export const ListSAMLProvidersRequestSchema = t.Object({}, { title: 'ListSAMLProvidersRequest' })

export const ListSSHPublicKeysRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListSSHPublicKeysRequest' },
)

export const ListServerCertificateTagsRequestSchema = t.Object(
  {
    ServerCertificateName: t.Intersect([ServerCertificateNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListServerCertificateTagsRequest' },
)

export const ListServerCertificatesRequestSchema = t.Object(
  {
    PathPrefix: t.Optional(t.Intersect([PathPrefixTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListServerCertificatesRequest' },
)

export const ListServiceSpecificCredentialsRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
  },
  { title: 'ListServiceSpecificCredentialsRequest' },
)

export const ListSigningCertificatesRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListSigningCertificatesRequest' },
)

export const ListUserPoliciesRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListUserPoliciesRequest' },
)

export const ListUserTagsRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListUserTagsRequest' },
)

export const ListUsersRequestSchema = t.Object(
  {
    PathPrefix: t.Optional(t.Intersect([PathPrefixTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListUsersRequest' },
)

export const AssignmentStatusTypeSchema = t.UnionEnum(['Assigned', 'Unassigned', 'Any'], {
  default: undefined,
})

export const ListVirtualMFADevicesRequestSchema = t.Object(
  {
    AssignmentStatus: t.Optional(t.Intersect([AssignmentStatusTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
  },
  { title: 'ListVirtualMFADevicesRequest' },
)

export const PutGroupPolicyRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
    PolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
  },
  { title: 'PutGroupPolicyRequest' },
)

export const PutRolePermissionsBoundaryRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    PermissionsBoundary: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'PutRolePermissionsBoundaryRequest' },
)

export const PutRolePolicyRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
    PolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
  },
  { title: 'PutRolePolicyRequest' },
)

export const PutUserPermissionsBoundaryRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    PermissionsBoundary: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'PutUserPermissionsBoundaryRequest' },
)

export const PutUserPolicyRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameTypeSchema, t.Unknown()]),
    PolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
  },
  { title: 'PutUserPolicyRequest' },
)

export const RemoveClientIDFromOpenIDConnectProviderRequestSchema = t.Object(
  {
    OpenIDConnectProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    ClientID: t.Intersect([ClientIDTypeSchema, t.Unknown()]),
  },
  { title: 'RemoveClientIDFromOpenIDConnectProviderRequest' },
)

export const RemoveRoleFromInstanceProfileRequestSchema = t.Object(
  {
    InstanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]),
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
  },
  { title: 'RemoveRoleFromInstanceProfileRequest' },
)

export const RemoveUserFromGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
  },
  { title: 'RemoveUserFromGroupRequest' },
)

export const ResetServiceSpecificCredentialRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
    ServiceSpecificCredentialId: t.Intersect([ServiceSpecificCredentialIdSchema, t.Unknown()]),
  },
  { title: 'ResetServiceSpecificCredentialRequest' },
)

export const ResourceHandlingOptionTypeSchema = t.String({ minLength: 1, maxLength: 64 })

export const ResourceNameListTypeSchema = t.Array(ResourceNameTypeSchema)

export const ResyncMFADeviceRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
    AuthenticationCode1: t.Intersect([AuthenticationCodeTypeSchema, t.Unknown()]),
    AuthenticationCode2: t.Intersect([AuthenticationCodeTypeSchema, t.Unknown()]),
  },
  { title: 'ResyncMFADeviceRequest' },
)

export const SetDefaultPolicyVersionRequestSchema = t.Object(
  {
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    VersionId: t.Intersect([PolicyVersionIdTypeSchema, t.Unknown()]),
  },
  { title: 'SetDefaultPolicyVersionRequest' },
)

export const GlobalEndpointTokenVersionSchema = t.UnionEnum(['v1Token', 'v2Token'], {
  default: undefined,
})

export const SetSecurityTokenServicePreferencesRequestSchema = t.Object(
  { GlobalEndpointTokenVersion: t.Intersect([GlobalEndpointTokenVersionSchema, t.Unknown()]) },
  { title: 'SetSecurityTokenServicePreferencesRequest' },
)

export const SimulateCustomPolicyRequestSchema = t.Object(
  {
    PolicyInputList: t.Intersect([SimulationPolicyListTypeSchema, t.Unknown()]),
    PermissionsBoundaryPolicyInputList: t.Optional(
      t.Intersect([SimulationPolicyListTypeSchema, t.Unknown()]),
    ),
    ActionNames: t.Intersect([ActionNameListTypeSchema, t.Unknown()]),
    ResourceArns: t.Optional(t.Intersect([ResourceNameListTypeSchema, t.Unknown()])),
    ResourcePolicy: t.Optional(t.Intersect([PolicyDocumentTypeSchema, t.Unknown()])),
    ResourceOwner: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    CallerArn: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    ContextEntries: t.Optional(t.Intersect([ContextEntryListTypeSchema, t.Unknown()])),
    ResourceHandlingOption: t.Optional(
      t.Intersect([ResourceHandlingOptionTypeSchema, t.Unknown()]),
    ),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'SimulateCustomPolicyRequest' },
)

export const SimulatePrincipalPolicyRequestSchema = t.Object(
  {
    PolicySourceArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    PolicyInputList: t.Optional(t.Intersect([SimulationPolicyListTypeSchema, t.Unknown()])),
    PermissionsBoundaryPolicyInputList: t.Optional(
      t.Intersect([SimulationPolicyListTypeSchema, t.Unknown()]),
    ),
    ActionNames: t.Intersect([ActionNameListTypeSchema, t.Unknown()]),
    ResourceArns: t.Optional(t.Intersect([ResourceNameListTypeSchema, t.Unknown()])),
    ResourcePolicy: t.Optional(t.Intersect([PolicyDocumentTypeSchema, t.Unknown()])),
    ResourceOwner: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    CallerArn: t.Optional(t.Intersect([ResourceNameTypeSchema, t.Unknown()])),
    ContextEntries: t.Optional(t.Intersect([ContextEntryListTypeSchema, t.Unknown()])),
    ResourceHandlingOption: t.Optional(
      t.Intersect([ResourceHandlingOptionTypeSchema, t.Unknown()]),
    ),
    MaxItems: t.Optional(t.Intersect([MaxItemsTypeSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerTypeSchema, t.Unknown()])),
  },
  { title: 'SimulatePrincipalPolicyRequest' },
)

export const TagInstanceProfileRequestSchema = t.Object(
  {
    InstanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  },
  { title: 'TagInstanceProfileRequest' },
)

export const TagMFADeviceRequestSchema = t.Object(
  {
    SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  },
  { title: 'TagMFADeviceRequest' },
)

export const TagOpenIDConnectProviderRequestSchema = t.Object(
  {
    OpenIDConnectProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  },
  { title: 'TagOpenIDConnectProviderRequest' },
)

export const TagPolicyRequestSchema = t.Object(
  {
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  },
  { title: 'TagPolicyRequest' },
)

export const TagRoleRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  },
  { title: 'TagRoleRequest' },
)

export const TagSAMLProviderRequestSchema = t.Object(
  {
    SAMLProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  },
  { title: 'TagSAMLProviderRequest' },
)

export const TagServerCertificateRequestSchema = t.Object(
  {
    ServerCertificateName: t.Intersect([ServerCertificateNameTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  },
  { title: 'TagServerCertificateRequest' },
)

export const TagUserRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    Tags: t.Intersect([TagListTypeSchema, t.Unknown()]),
  },
  { title: 'TagUserRequest' },
)

export const TagKeyListTypeSchema = t.Array(TagKeyTypeSchema, { maxItems: 50 })

export const UntagInstanceProfileRequestSchema = t.Object(
  {
    InstanceProfileName: t.Intersect([InstanceProfileNameTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagInstanceProfileRequest' },
)

export const UntagMFADeviceRequestSchema = t.Object(
  {
    SerialNumber: t.Intersect([SerialNumberTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagMFADeviceRequest' },
)

export const UntagOpenIDConnectProviderRequestSchema = t.Object(
  {
    OpenIDConnectProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagOpenIDConnectProviderRequest' },
)

export const UntagPolicyRequestSchema = t.Object(
  {
    PolicyArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagPolicyRequest' },
)

export const UntagRoleRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagRoleRequest' },
)

export const UntagSAMLProviderRequestSchema = t.Object(
  {
    SAMLProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagSAMLProviderRequest' },
)

export const UntagServerCertificateRequestSchema = t.Object(
  {
    ServerCertificateName: t.Intersect([ServerCertificateNameTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagServerCertificateRequest' },
)

export const UntagUserRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagUserRequest' },
)

export const UpdateAccessKeyRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])),
    AccessKeyId: t.Intersect([AccessKeyIdTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateAccessKeyRequest' },
)

export const UpdateAccountPasswordPolicyRequestSchema = t.Object(
  {
    MinimumPasswordLength: t.Optional(t.Intersect([MinimumPasswordLengthTypeSchema, t.Unknown()])),
    RequireSymbols: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    RequireNumbers: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    RequireUppercaseCharacters: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    RequireLowercaseCharacters: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    AllowUsersToChangePassword: t.Optional(t.Intersect([BooleanTypeSchema, t.Unknown()])),
    MaxPasswordAge: t.Optional(t.Intersect([MaxPasswordAgeTypeSchema, t.Unknown()])),
    PasswordReusePrevention: t.Optional(
      t.Intersect([PasswordReusePreventionTypeSchema, t.Unknown()]),
    ),
    HardExpiry: t.Optional(t.Intersect([BooleanObjectTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateAccountPasswordPolicyRequest' },
)

export const UpdateAssumeRolePolicyRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    PolicyDocument: t.Intersect([PolicyDocumentTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateAssumeRolePolicyRequest' },
)

export const UpdateGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameTypeSchema, t.Unknown()]),
    NewPath: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    NewGroupName: t.Optional(t.Intersect([GroupNameTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateGroupRequest' },
)

export const UpdateLoginProfileRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    Password: t.Optional(t.Intersect([PasswordTypeSchema, t.Unknown()])),
    PasswordResetRequired: t.Optional(t.Intersect([BooleanObjectTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateLoginProfileRequest' },
)

export const UpdateOpenIDConnectProviderThumbprintRequestSchema = t.Object(
  {
    OpenIDConnectProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
    ThumbprintList: t.Intersect([ThumbprintListTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateOpenIDConnectProviderThumbprintRequest' },
)

export const UpdateRoleDescriptionRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    Description: t.Intersect([RoleDescriptionTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateRoleDescriptionRequest' },
)

export const UpdateRoleRequestSchema = t.Object(
  {
    RoleName: t.Intersect([RoleNameTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([RoleDescriptionTypeSchema, t.Unknown()])),
    MaxSessionDuration: t.Optional(t.Intersect([RoleMaxSessionDurationTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateRoleRequest' },
)

export const UpdateSAMLProviderRequestSchema = t.Object(
  {
    SAMLMetadataDocument: t.Intersect([SAMLMetadataDocumentTypeSchema, t.Unknown()]),
    SAMLProviderArn: t.Intersect([ArnTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateSAMLProviderRequest' },
)

export const UpdateSSHPublicKeyRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    SSHPublicKeyId: t.Intersect([PublicKeyIdTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateSSHPublicKeyRequest' },
)

export const UpdateServerCertificateRequestSchema = t.Object(
  {
    ServerCertificateName: t.Intersect([ServerCertificateNameTypeSchema, t.Unknown()]),
    NewPath: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    NewServerCertificateName: t.Optional(
      t.Intersect([ServerCertificateNameTypeSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateServerCertificateRequest' },
)

export const UpdateServiceSpecificCredentialRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
    ServiceSpecificCredentialId: t.Intersect([ServiceSpecificCredentialIdSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateServiceSpecificCredentialRequest' },
)

export const UpdateSigningCertificateRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])),
    CertificateId: t.Intersect([CertificateIdTypeSchema, t.Unknown()]),
    Status: t.Intersect([StatusTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateSigningCertificateRequest' },
)

export const UpdateUserRequestSchema = t.Object(
  {
    UserName: t.Intersect([ExistingUserNameTypeSchema, t.Unknown()]),
    NewPath: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    NewUserName: t.Optional(t.Intersect([UserNameTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateUserRequest' },
)

export const UploadSSHPublicKeyRequestSchema = t.Object(
  {
    UserName: t.Intersect([UserNameTypeSchema, t.Unknown()]),
    SSHPublicKeyBody: t.Intersect([PublicKeyMaterialTypeSchema, t.Unknown()]),
  },
  { title: 'UploadSSHPublicKeyRequest' },
)

export const PrivateKeyTypeSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 16384,
})

export const UploadServerCertificateRequestSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathTypeSchema, t.Unknown()])),
    ServerCertificateName: t.Intersect([ServerCertificateNameTypeSchema, t.Unknown()]),
    CertificateBody: t.Intersect([CertificateBodyTypeSchema, t.Unknown()]),
    PrivateKey: t.Intersect([PrivateKeyTypeSchema, t.Unknown()]),
    CertificateChain: t.Optional(t.Intersect([CertificateChainTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListTypeSchema, t.Unknown()])),
  },
  { title: 'UploadServerCertificateRequest' },
)

export const UploadSigningCertificateRequestSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([ExistingUserNameTypeSchema, t.Unknown()])),
    CertificateBody: t.Intersect([CertificateBodyTypeSchema, t.Unknown()]),
  },
  { title: 'UploadSigningCertificateRequest' },
)

export const SummaryKeyTypeSchema = t.UnionEnum(
  [
    'Users',
    'UsersQuota',
    'Groups',
    'GroupsQuota',
    'ServerCertificates',
    'ServerCertificatesQuota',
    'UserPolicySizeQuota',
    'GroupPolicySizeQuota',
    'GroupsPerUserQuota',
    'SigningCertificatesPerUserQuota',
    'AccessKeysPerUserQuota',
    'MFADevices',
    'MFADevicesInUse',
    'AccountMFAEnabled',
    'AccountAccessKeysPresent',
    'AccountSigningCertificatesPresent',
    'AttachedPoliciesPerGroupQuota',
    'AttachedPoliciesPerRoleQuota',
    'AttachedPoliciesPerUserQuota',
    'Policies',
    'PoliciesQuota',
    'PolicySizeQuota',
    'PolicyVersionsInUse',
    'PolicyVersionsInUseQuota',
    'VersionsPerPolicyQuota',
    'GlobalEndpointTokenVersion',
  ],
  { default: undefined },
)
