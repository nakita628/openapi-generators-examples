import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const NoSuchEntityExceptionSchema = type('unknown')

export type NoSuchEntityException = typeof NoSuchEntityExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ServiceFailureExceptionSchema = type('unknown')

export type ServiceFailureException = typeof ServiceFailureExceptionSchema.infer

export const EntityAlreadyExistsExceptionSchema = type('unknown')

export type EntityAlreadyExistsException = typeof EntityAlreadyExistsExceptionSchema.infer

export const UnmodifiableEntityExceptionSchema = type('unknown')

export type UnmodifiableEntityException = typeof UnmodifiableEntityExceptionSchema.infer

export const PolicyNotAttachableExceptionSchema = type('unknown')

export type PolicyNotAttachableException = typeof PolicyNotAttachableExceptionSchema.infer

export const InvalidUserTypeExceptionSchema = type('unknown')

export type InvalidUserTypeException = typeof InvalidUserTypeExceptionSchema.infer

export const EntityTemporarilyUnmodifiableExceptionSchema = type('unknown')

export type EntityTemporarilyUnmodifiableException =
  typeof EntityTemporarilyUnmodifiableExceptionSchema.infer

export const PasswordPolicyViolationExceptionSchema = type('unknown')

export type PasswordPolicyViolationException = typeof PasswordPolicyViolationExceptionSchema.infer

export const UserNameTypeSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type UserNameType = typeof UserNameTypeSchema.infer

export const AccessKeyIdTypeSchema = type('string')
  .and(/[\w]+/)
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AccessKeyIdType = typeof AccessKeyIdTypeSchema.infer

export const StatusTypeSchema = type("'Active' | 'Inactive'")

export type StatusType = typeof StatusTypeSchema.infer

export const AccessKeySecretTypeSchema = type('string')

export type AccessKeySecretType = typeof AccessKeySecretTypeSchema.infer

export const DateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateType = typeof DateTypeSchema.infer

export const AccessKeySchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe('The name of the IAM user that the access key is associated with.'),
  ),
  AccessKeyId: type(AccessKeyIdTypeSchema).and(
    type('unknown').describe('The ID for this access key.'),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status of the access key. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not. ',
    ),
  ),
  SecretAccessKey: type(AccessKeySecretTypeSchema).and(
    type('unknown').describe('The secret key used to sign requests.'),
  ),
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the access key was created.'),
  ),
}).describe(
  '<p>Contains information about an Amazon Web Services access key.</p> <p> This data type is used as a response element in the <a>CreateAccessKey</a> and <a>ListAccessKeys</a> operations. </p> <note> <p>The <code>SecretAccessKey</code> value is returned only in response to <a>CreateAccessKey</a>. You can get a secret access key only when you first create an access key; you cannot recover the secret access key later. If you lose a secret access key, you must create a new access key.</p> </note>',
)

export type AccessKey = typeof AccessKeySchema.infer

export const CreateAccessKeyResponseSchema = type({
  AccessKey: type(AccessKeySchema).and(
    type('unknown').describe('A structure with details about the access key.'),
  ),
}).describe('Contains the response to a successful <a>CreateAccessKey</a> request. ')

export type CreateAccessKeyResponse = typeof CreateAccessKeyResponseSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const PathTypeSchema = type('string')
  .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PathType = typeof PathTypeSchema.infer

export const GroupNameTypeSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type GroupNameType = typeof GroupNameTypeSchema.infer

export const IdTypeSchema = type('string')
  .and(/[\w]+/)
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IdType = typeof IdTypeSchema.infer

export const ArnTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
  )

export type ArnType = typeof ArnTypeSchema.infer

export const GroupSchema = type({
  Path: type(PathTypeSchema).and(
    type('unknown').describe(
      'The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe('The friendly name that identifies the group.'),
  ),
  GroupId: type(IdTypeSchema).and(
    type('unknown').describe(
      ' The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  Arn: type(ArnTypeSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) specifying the group. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  CreateDate: type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the group was created.',
    ),
  ),
}).describe(
  '<p>Contains information about an IAM group entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateGroup</a> </p> </li> <li> <p> <a>GetGroup</a> </p> </li> <li> <p> <a>ListGroups</a> </p> </li> </ul>',
)

export type Group = typeof GroupSchema.infer

export const CreateGroupResponseSchema = type({
  Group: type(GroupSchema).and(
    type('unknown').describe('A structure containing details about the new group.'),
  ),
}).describe('Contains the response to a successful <a>CreateGroup</a> request. ')

export type CreateGroupResponse = typeof CreateGroupResponseSchema.infer

export const InstanceProfileNameTypeSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type InstanceProfileNameType = typeof InstanceProfileNameTypeSchema.infer

export const RoleNameTypeSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RoleNameType = typeof RoleNameTypeSchema.infer

export const PolicyDocumentTypeSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))

export type PolicyDocumentType = typeof PolicyDocumentTypeSchema.infer

export const RoleDescriptionTypeSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type RoleDescriptionType = typeof RoleDescriptionTypeSchema.infer

export const RoleMaxSessionDurationTypeSchema = type(
  'number.integer >= 3600 & number.integer <= 43200',
)

export type RoleMaxSessionDurationType = typeof RoleMaxSessionDurationTypeSchema.infer

export const PermissionsBoundaryAttachmentTypeSchema = type("'PermissionsBoundaryPolicy'")

export type PermissionsBoundaryAttachmentType = typeof PermissionsBoundaryAttachmentTypeSchema.infer

export const AttachedPermissionsBoundarySchema = type({
  'PermissionsBoundaryType?': type(PermissionsBoundaryAttachmentTypeSchema).and(
    type('unknown').describe(
      ' The permissions boundary usage type that indicates what type of IAM resource is used as the permissions boundary for an entity. This data type can only have a value of <code>Policy</code>.',
    ),
  ),
  'PermissionsBoundaryArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      ' The ARN of the policy used to set the permissions boundary for the user or role.',
    ),
  ),
}).describe(
  '<p>Contains information about an attached permissions boundary.</p> <p>An attached permissions boundary is a managed policy that has been attached to a user or role to set the permissions boundary.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
)

export type AttachedPermissionsBoundary = typeof AttachedPermissionsBoundarySchema.infer

export const TagKeyTypeSchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeyType = typeof TagKeyTypeSchema.infer

export const TagValueTypeSchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueType = typeof TagValueTypeSchema.infer

export const TagSchema = type({
  Key: type(TagKeyTypeSchema).and(
    type('unknown').describe(
      'The key name that can be used to look up or retrieve the associated value. For example, <code>Department</code> or <code>Cost Center</code> are common choices.',
    ),
  ),
  Value: type(TagValueTypeSchema).and(
    type('unknown').describe(
      '<p>The value associated with this tag. For example, tags with a key name of <code>Department</code> could have values such as <code>Human Resources</code>, <code>Accounting</code>, and <code>Support</code>. Tags with a key name of <code>Cost Center</code> might have values that consist of the number associated with the different cost centers in your company. Typically, many resources have tags with the same key name but with different values.</p> <note> <p>Amazon Web Services always interprets the tag <code>Value</code> as a single string. If you need to store an array, you can store comma-separated values in the string. However, you must interpret the value in your code.</p> </note>',
    ),
  ),
}).describe(
  'A structure that represents user-provided metadata that can be associated with an IAM resource. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
)

export type Tag = typeof TagSchema.infer

export const TagListTypeSchema = type(type(TagSchema).array()).and(type('unknown[] <= 50'))

export type TagListType = typeof TagListTypeSchema.infer

export const StringTypeSchema = type('string')

export type StringType = typeof StringTypeSchema.infer

export const RoleLastUsedSchema = type({
  'LastUsedDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a> that the role was last used.</p> <p>This field is null if the role has not been used within the IAM tracking period. For more information about the tracking period, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM User Guide</i>. </p>',
    ),
  ),
  'Region?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services Region in which the role was last used.',
    ),
  ),
}).describe(
  '<p>Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM user Guide</i>.</p> <p>This data type is returned as a response element in the <a>GetRole</a> and <a>GetAccountAuthorizationDetails</a> operations.</p>',
)

export type RoleLastUsed = typeof RoleLastUsedSchema.infer

export const RoleSchema = type({
  Path: type(PathTypeSchema).and(
    type('unknown').describe(
      ' The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe('The friendly name that identifies the role.'),
  ),
  RoleId: type(IdTypeSchema).and(
    type('unknown').describe(
      ' The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  Arn: type(ArnTypeSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) specifying the role. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i> guide. ',
    ),
  ),
  CreateDate: type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the role was created.',
    ),
  ),
  'AssumeRolePolicyDocument?': type(PolicyDocumentTypeSchema).and(
    type('unknown').describe('The policy that grants an entity permission to assume the role.'),
  ),
  'Description?': type(RoleDescriptionTypeSchema).and(
    type('unknown').describe('A description of the role that you provide.'),
  ),
  'MaxSessionDuration?': type(RoleMaxSessionDurationTypeSchema).and(
    type('unknown').describe(
      'The maximum session duration (in seconds) for the specified role. Anyone who uses the CLI, or API to assume the role can specify the duration using the optional <code>DurationSeconds</code> API parameter or <code>duration-seconds</code> CLI parameter.',
    ),
  ),
  'PermissionsBoundary?': type(AttachedPermissionsBoundarySchema).and(
    type('unknown').describe(
      '<p>The ARN of the policy used to set the permissions boundary for the role.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'RoleLastUsed?': type(RoleLastUsedSchema).and(
    type('unknown').describe(
      'Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM user Guide</i>.',
    ),
  ),
}).describe(
  'Contains information about an IAM role. This structure is returned as a response element in several API operations that interact with roles.',
)

export type Role = typeof RoleSchema.infer

export const RoleListTypeSchema = type(RoleSchema)
  .array()
  .describe(
    '<p>Contains a list of IAM roles.</p> <p>This data type is used as a response element in the <a>ListRoles</a> operation.</p>',
  )

export type RoleListType = typeof RoleListTypeSchema.infer

export const InstanceProfileSchema = type({
  Path: type(PathTypeSchema).and(
    type('unknown').describe(
      ' The path to the instance profile. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  InstanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe('The name identifying the instance profile.'),
  ),
  InstanceProfileId: type(IdTypeSchema).and(
    type('unknown').describe(
      ' The stable and unique string identifying the instance profile. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  Arn: type(ArnTypeSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) specifying the instance profile. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  CreateDate: type(DateTypeSchema).and(
    type('unknown').describe('The date when the instance profile was created.'),
  ),
  Roles: type(RoleListTypeSchema).and(
    type('unknown').describe('The role associated with the instance profile.'),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Contains information about an instance profile.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateInstanceProfile</a> </p> </li> <li> <p> <a>GetInstanceProfile</a> </p> </li> <li> <p> <a>ListInstanceProfiles</a> </p> </li> <li> <p> <a>ListInstanceProfilesForRole</a> </p> </li> </ul>',
)

export type InstanceProfile = typeof InstanceProfileSchema.infer

export const CreateInstanceProfileResponseSchema = type({
  InstanceProfile: type(InstanceProfileSchema).and(
    type('unknown').describe('A structure containing details about the new instance profile.'),
  ),
}).describe('Contains the response to a successful <a>CreateInstanceProfile</a> request. ')

export type CreateInstanceProfileResponse = typeof CreateInstanceProfileResponseSchema.infer

export const BooleanTypeSchema = type('boolean')

export type BooleanType = typeof BooleanTypeSchema.infer

export const LoginProfileSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      'The name of the user, which can be used for signing in to the Amazon Web Services Management Console.',
    ),
  ),
  CreateDate: type(DateTypeSchema).and(
    type('unknown').describe('The date when the password for the user was created.'),
  ),
  'PasswordResetRequired?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the user is required to set a new password on next sign-in.',
    ),
  ),
}).describe(
  '<p>Contains the user name and password create date for a user.</p> <p> This data type is used as a response element in the <a>CreateLoginProfile</a> and <a>GetLoginProfile</a> operations. </p>',
)

export type LoginProfile = typeof LoginProfileSchema.infer

export const CreateLoginProfileResponseSchema = type({
  LoginProfile: type(LoginProfileSchema).and(
    type('unknown').describe('A structure containing the user name and password create date.'),
  ),
}).describe('Contains the response to a successful <a>CreateLoginProfile</a> request. ')

export type CreateLoginProfileResponse = typeof CreateLoginProfileResponseSchema.infer

export const CreateOpenIDConnectProviderResponseSchema = type({
  'OpenIDConnectProviderArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the new IAM OpenID Connect provider that is created. For more information, see <a>OpenIDConnectProviderListEntry</a>. ',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the new IAM OIDC provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe('Contains the response to a successful <a>CreateOpenIDConnectProvider</a> request. ')

export type CreateOpenIDConnectProviderResponse =
  typeof CreateOpenIDConnectProviderResponseSchema.infer

export const ClientIDTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ClientIDType = typeof ClientIDTypeSchema.infer

export const ThumbprintTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'))
  .describe(
    "<p>Contains a thumbprint for an identity provider's server certificate.</p> <p>The identity provider's server certificate thumbprint is the hex-encoded SHA-1 hash value of the self-signed X.509 certificate. This thumbprint is used by the domain where the OpenID Connect provider makes its keys available. The thumbprint is always a 40-character string.</p>",
  )

export type ThumbprintType = typeof ThumbprintTypeSchema.infer

export const PolicyNameTypeSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PolicyNameType = typeof PolicyNameTypeSchema.infer

export const PolicyPathTypeSchema = type('string')
  .and(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PolicyPathType = typeof PolicyPathTypeSchema.infer

export const PolicyVersionIdTypeSchema = type('string').and(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/)

export type PolicyVersionIdType = typeof PolicyVersionIdTypeSchema.infer

export const AttachmentCountTypeSchema = type('number.integer')

export type AttachmentCountType = typeof AttachmentCountTypeSchema.infer

export const PolicyDescriptionTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type PolicyDescriptionType = typeof PolicyDescriptionTypeSchema.infer

export const PolicySchema = type({
  'PolicyName?': type(PolicyNameTypeSchema).and(
    type('unknown').describe('The friendly name (not ARN) identifying the policy.'),
  ),
  'PolicyId?': type(IdTypeSchema).and(
    type('unknown').describe(
      '<p>The stable and unique string identifying the policy.</p> <p>For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'Arn?': ArnTypeSchema,
  'Path?': type(PolicyPathTypeSchema).and(
    type('unknown').describe(
      '<p>The path to the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'DefaultVersionId?': type(PolicyVersionIdTypeSchema).and(
    type('unknown').describe(
      'The identifier for the version of the policy that is set as the default version.',
    ),
  ),
  'AttachmentCount?': type(AttachmentCountTypeSchema).and(
    type('unknown').describe(
      'The number of entities (users, groups, and roles) that the policy is attached to.',
    ),
  ),
  'PermissionsBoundaryUsageCount?': type(AttachmentCountTypeSchema).and(
    type('unknown').describe(
      '<p>The number of entities (users and roles) for which the policy is used to set the permissions boundary. </p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'IsAttachable?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the policy can be attached to an IAM user, group, or role.',
    ),
  ),
  'Description?': type(PolicyDescriptionTypeSchema).and(
    type('unknown').describe(
      '<p>A friendly description of the policy.</p> <p>This element is included in the response to the <a>GetPolicy</a> operation. It is not included in the response to the <a>ListPolicies</a> operation. </p>',
    ),
  ),
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was created.',
    ),
  ),
  'UpdateDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was last updated.</p> <p>When a policy has only one version, this field contains the date and time when the policy was created. When a policy has more than one version, this field contains the date and time when the most recent policy version was created.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Contains information about a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicy</a>, <a>GetPolicy</a>, and <a>ListPolicies</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
)

export type Policy = typeof PolicySchema.infer

export const CreatePolicyResponseSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('A structure containing details about the new policy.'),
  ),
}).describe('Contains the response to a successful <a>CreatePolicy</a> request. ')

export type CreatePolicyResponse = typeof CreatePolicyResponseSchema.infer

export const MalformedPolicyDocumentExceptionSchema = type('unknown')

export type MalformedPolicyDocumentException = typeof MalformedPolicyDocumentExceptionSchema.infer

export const PolicyVersionSchema = type({
  'Document?': type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The policy document.</p> <p>The policy document is returned in the response to the <a>GetPolicyVersion</a> and <a>GetAccountAuthorizationDetails</a> operations. It is not returned in the response to the <a>CreatePolicyVersion</a> or <a>ListPolicyVersions</a> operations. </p> <p>The policy document returned in this structure is URL-encoded compliant with <a href="https://tools.ietf.org/html/rfc3986">RFC 3986</a>. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the <code>decode</code> method of the <code>java.net.URLDecoder</code> utility class in the Java SDK. Other languages and SDKs provide similar functionality.</p>',
    ),
  ),
  'VersionId?': type(PolicyVersionIdTypeSchema).and(
    type('unknown').describe(
      '<p>The identifier for the policy version.</p> <p>Policy version identifiers always begin with <code>v</code> (always lowercase). When a policy is created, the first policy version is <code>v1</code>. </p>',
    ),
  ),
  'IsDefaultVersion?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "Specifies whether the policy version is set as the policy's default version.",
    ),
  ),
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy version was created.',
    ),
  ),
}).describe(
  '<p>Contains information about a version of a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicyVersion</a>, <a>GetPolicyVersion</a>, <a>ListPolicyVersions</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
)

export type PolicyVersion = typeof PolicyVersionSchema.infer

export const CreatePolicyVersionResponseSchema = type({
  'PolicyVersion?': type(PolicyVersionSchema).and(
    type('unknown').describe('A structure containing details about the new policy version.'),
  ),
}).describe('Contains the response to a successful <a>CreatePolicyVersion</a> request. ')

export type CreatePolicyVersionResponse = typeof CreatePolicyVersionResponseSchema.infer

export const CreateRoleResponseSchema = type({
  Role: type(RoleSchema).and(
    type('unknown').describe('A structure containing details about the new role.'),
  ),
}).describe('Contains the response to a successful <a>CreateRole</a> request. ')

export type CreateRoleResponse = typeof CreateRoleResponseSchema.infer

export const CreateSAMLProviderResponseSchema = type({
  'SAMLProviderArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the new SAML provider resource in IAM.',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the new IAM SAML provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe('Contains the response to a successful <a>CreateSAMLProvider</a> request. ')

export type CreateSAMLProviderResponse = typeof CreateSAMLProviderResponseSchema.infer

export const CreateServiceLinkedRoleResponseSchema = type({
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      'A <a>Role</a> object that contains details about the newly created role.',
    ),
  ),
})

export type CreateServiceLinkedRoleResponse = typeof CreateServiceLinkedRoleResponseSchema.infer

export const ServiceNameSchema = type('string')

export type ServiceName = typeof ServiceNameSchema.infer

export const ServiceUserNameSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ServiceUserName = typeof ServiceUserNameSchema.infer

export const ServicePasswordSchema = type('string')

export type ServicePassword = typeof ServicePasswordSchema.infer

export const ServiceSpecificCredentialIdSchema = type('string')
  .and(/[\w]+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ServiceSpecificCredentialId = typeof ServiceSpecificCredentialIdSchema.infer

export const ServiceSpecificCredentialSchema = type({
  CreateDate: type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the service-specific credential were created.',
    ),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe(
      'The name of the service associated with the service-specific credential.',
    ),
  ),
  ServiceUserName: type(ServiceUserNameSchema).and(
    type('unknown').describe(
      "The generated user name for the service-specific credential. This value is generated by combining the IAM user's name combined with the ID number of the Amazon Web Services account, as in <code>jane-at-123456789012</code>, for example. This value cannot be configured by the user.",
    ),
  ),
  ServicePassword: type(ServicePasswordSchema).and(
    type('unknown').describe('The generated password for the service-specific credential.'),
  ),
  ServiceSpecificCredentialId: type(ServiceSpecificCredentialIdSchema).and(
    type('unknown').describe('The unique identifier for the service-specific credential.'),
  ),
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      'The name of the IAM user associated with the service-specific credential.',
    ),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status of the service-specific credential. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
    ),
  ),
}).describe('Contains the details of a service-specific credential.')

export type ServiceSpecificCredential = typeof ServiceSpecificCredentialSchema.infer

export const CreateServiceSpecificCredentialResponseSchema = type({
  'ServiceSpecificCredential?': type(ServiceSpecificCredentialSchema).and(
    type('unknown').describe(
      '<p>A structure that contains information about the newly created service-specific credential.</p> <important> <p>This is the only time that the password for this credential set is available. It cannot be recovered later. Instead, you must reset the password with <a>ResetServiceSpecificCredential</a>.</p> </important>',
    ),
  ),
})

export type CreateServiceSpecificCredentialResponse =
  typeof CreateServiceSpecificCredentialResponseSchema.infer

export const ServiceNotSupportedExceptionSchema = type('unknown')

export type ServiceNotSupportedException = typeof ServiceNotSupportedExceptionSchema.infer

export const UserSchema = type({
  Path: type(PathTypeSchema).and(
    type('unknown').describe(
      '<p>The path to the user. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>The ARN of the policy used to set the permissions boundary for the user.</p>',
    ),
  ),
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe('The friendly name identifying the user.'),
  ),
  UserId: type(IdTypeSchema).and(
    type('unknown').describe(
      'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  Arn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the user. For more information about ARNs and how to use ARNs in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  CreateDate: type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user was created.',
    ),
  ),
  'PasswordLastUsed?': type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user\'s password was last used to sign in to an Amazon Web Services website. For a list of Amazon Web Services websites that capture a user\'s last sign-in time, see the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Credential reports</a> topic in the <i>IAM User Guide</i>. If a password is used more than once in a five-minute span, only the first use is returned in this field. If the field is null (no value), then it indicates that they never signed in with a password. This can be because:</p> <ul> <li> <p>The user never had a password.</p> </li> <li> <p>A password exists but has not been used since IAM started tracking this information on October 20, 2014.</p> </li> </ul> <p>A null value does not mean that the user <i>never</i> had a password. Also, if the user does not currently have a password but had one in the past, then this field contains the date and time the most recent password was used.</p> <p>This value is returned only in the <a>GetUser</a> and <a>ListUsers</a> operations. </p>',
    ),
  ),
  'PermissionsBoundary?': type(AttachedPermissionsBoundarySchema).and(
    type('unknown').describe(
      'For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are associated with the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Contains information about an IAM user entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateUser</a> </p> </li> <li> <p> <a>GetUser</a> </p> </li> <li> <p> <a>ListUsers</a> </p> </li> </ul>',
)

export type User = typeof UserSchema.infer

export const CreateUserResponseSchema = type({
  'User?': type(UserSchema).and(
    type('unknown').describe('A structure with details about the new IAM user.'),
  ),
}).describe('Contains the response to a successful <a>CreateUser</a> request. ')

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const SerialNumberTypeSchema = type('string')
  .and(/[\w+=\/:,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SerialNumberType = typeof SerialNumberTypeSchema.infer

export const BootstrapDatumSchema = type('string')

export type BootstrapDatum = typeof BootstrapDatumSchema.infer

export const VirtualMFADeviceSchema = type({
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe('The serial number associated with <code>VirtualMFADevice</code>.'),
  ),
  'Base32StringSeed?': type(BootstrapDatumSchema).and(
    type('unknown').describe(
      ' The base32 seed defined as specified in <a href="https://tools.ietf.org/html/rfc3548.txt">RFC3548</a>. The <code>Base32StringSeed</code> is base32-encoded. ',
    ),
  ),
  'QRCodePNG?': type(BootstrapDatumSchema).and(
    type('unknown').describe(
      ' A QR code PNG image that encodes <code>otpauth://totp/$virtualMFADeviceName@$AccountName?secret=$Base32String</code> where <code>$virtualMFADeviceName</code> is one of the create call arguments. <code>AccountName</code> is the user name if set (otherwise, the account ID otherwise), and <code>Base32String</code> is the seed in base32 format. The <code>Base32String</code> value is base64-encoded. ',
    ),
  ),
  'User?': type(UserSchema).and(
    type('unknown').describe('The IAM user associated with this virtual MFA device.'),
  ),
  'EnableDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date and time on which the virtual MFA device was enabled.'),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the virtual MFA device. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe('Contains information about a virtual MFA device.')

export type VirtualMFADevice = typeof VirtualMFADeviceSchema.infer

export const CreateVirtualMFADeviceResponseSchema = type({
  VirtualMFADevice: type(VirtualMFADeviceSchema).and(
    type('unknown').describe('A structure containing details about the new virtual MFA device.'),
  ),
}).describe('Contains the response to a successful <a>CreateVirtualMFADevice</a> request. ')

export type CreateVirtualMFADeviceResponse = typeof CreateVirtualMFADeviceResponseSchema.infer

export const DeleteConflictExceptionSchema = type('unknown')

export type DeleteConflictException = typeof DeleteConflictExceptionSchema.infer

export const DeletionTaskIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type DeletionTaskIdType = typeof DeletionTaskIdTypeSchema.infer

export const DeleteServiceLinkedRoleResponseSchema = type({
  DeletionTaskId: type(DeletionTaskIdTypeSchema).and(
    type('unknown').describe(
      'The deletion task identifier that you can use to check the status of the deletion. This identifier is returned in the format <code>task/aws-service-role/&lt;service-principal-name&gt;/&lt;role-name&gt;/&lt;task-uuid&gt;</code>.',
    ),
  ),
})

export type DeleteServiceLinkedRoleResponse = typeof DeleteServiceLinkedRoleResponseSchema.infer

export const InvalidAuthenticationCodeExceptionSchema = type('unknown')

export type InvalidAuthenticationCodeException =
  typeof InvalidAuthenticationCodeExceptionSchema.infer

export const ReportStateTypeSchema = type("'STARTED' | 'INPROGRESS' | 'COMPLETE'")

export type ReportStateType = typeof ReportStateTypeSchema.infer

export const ReportStateDescriptionTypeSchema = type('string')

export type ReportStateDescriptionType = typeof ReportStateDescriptionTypeSchema.infer

export const GenerateCredentialReportResponseSchema = type({
  'State?': type(ReportStateTypeSchema).and(
    type('unknown').describe('Information about the state of the credential report.'),
  ),
  'Description?': type(ReportStateDescriptionTypeSchema).and(
    type('unknown').describe('Information about the credential report.'),
  ),
}).describe('Contains the response to a successful <a>GenerateCredentialReport</a> request. ')

export type GenerateCredentialReportResponse = typeof GenerateCredentialReportResponseSchema.infer

export const JobIDTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
)

export type JobIDType = typeof JobIDTypeSchema.infer

export const GenerateOrganizationsAccessReportResponseSchema = type({
  'JobId?': type(JobIDTypeSchema).and(
    type('unknown').describe(
      'The job identifier that you can use in the <a>GetOrganizationsAccessReport</a> operation.',
    ),
  ),
})

export type GenerateOrganizationsAccessReportResponse =
  typeof GenerateOrganizationsAccessReportResponseSchema.infer

export const ReportGenerationLimitExceededExceptionSchema = type('unknown')

export type ReportGenerationLimitExceededException =
  typeof ReportGenerationLimitExceededExceptionSchema.infer

export const GenerateServiceLastAccessedDetailsResponseSchema = type({
  'JobId?': type(JobIDTypeSchema).and(
    type('unknown').describe(
      'The <code>JobId</code> that you can use in the <a>GetServiceLastAccessedDetails</a> or <a>GetServiceLastAccessedDetailsWithEntities</a> operations. The <code>JobId</code> returned by <code>GenerateServiceLastAccessedDetail</code> must be used by the same role within a session, or by the same user when used to call <code>GetServiceLastAccessedDetail</code>.',
    ),
  ),
})

export type GenerateServiceLastAccessedDetailsResponse =
  typeof GenerateServiceLastAccessedDetailsResponseSchema.infer

export const ExistingUserNameTypeSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ExistingUserNameType = typeof ExistingUserNameTypeSchema.infer

export const AccessKeyLastUsedSchema = type({
  LastUsedDate: type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the access key was most recently used. This field is null in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM began tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul>',
    ),
  ),
  ServiceName: type(StringTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon Web Services service with which this access key was most recently used. The value of this field is "N/A" in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM started tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul>',
    ),
  ),
  Region: type(StringTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services Region where this access key was most recently used. The value for this field is "N/A" in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM began tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul> <p>For more information about Amazon Web Services Regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and endpoints</a> in the Amazon Web Services General Reference.</p>',
    ),
  ),
}).describe(
  '<p>Contains information about the last time an Amazon Web Services access key was used since IAM began tracking this information on April 22, 2015.</p> <p>This data type is used as a response element in the <a>GetAccessKeyLastUsed</a> operation.</p>',
)

export type AccessKeyLastUsed = typeof AccessKeyLastUsedSchema.infer

export const GetAccessKeyLastUsedResponseSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe('<p>The name of the IAM user that owns this access key.</p> <p/>'),
  ),
  'AccessKeyLastUsed?': type(AccessKeyLastUsedSchema).and(
    type('unknown').describe('Contains information about the last time the access key was used.'),
  ),
}).describe(
  'Contains the response to a successful <a>GetAccessKeyLastUsed</a> request. It is also returned as a member of the <a>AccessKeyMetaData</a> structure returned by the <a>ListAccessKeys</a> action.',
)

export type GetAccessKeyLastUsedResponse = typeof GetAccessKeyLastUsedResponseSchema.infer

export const PolicyDetailSchema = type({
  'PolicyName?': type(PolicyNameTypeSchema).and(
    type('unknown').describe('The name of the policy.'),
  ),
  'PolicyDocument?': type(PolicyDocumentTypeSchema).and(
    type('unknown').describe('The policy document.'),
  ),
}).describe(
  '<p>Contains information about an IAM policy, including the policy document.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>',
)

export type PolicyDetail = typeof PolicyDetailSchema.infer

export const PolicyDetailListTypeSchema = type(PolicyDetailSchema).array()

export type PolicyDetailListType = typeof PolicyDetailListTypeSchema.infer

export const GroupNameListTypeSchema = type(GroupNameTypeSchema).array()

export type GroupNameListType = typeof GroupNameListTypeSchema.infer

export const AttachedPolicySchema = type({
  'PolicyName?': type(PolicyNameTypeSchema).and(
    type('unknown').describe('The friendly name of the attached policy.'),
  ),
  'PolicyArn?': ArnTypeSchema,
}).describe(
  '<p>Contains information about an attached policy.</p> <p>An attached policy is a managed policy that has been attached to a user, group, or role. This data type is used as a response element in the <a>ListAttachedGroupPolicies</a>, <a>ListAttachedRolePolicies</a>, <a>ListAttachedUserPolicies</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
)

export type AttachedPolicy = typeof AttachedPolicySchema.infer

export const AttachedPoliciesListTypeSchema = type(AttachedPolicySchema).array()

export type AttachedPoliciesListType = typeof AttachedPoliciesListTypeSchema.infer

export const UserDetailSchema = type({
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      'The path to the user. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe('The friendly name identifying the user.'),
  ),
  'UserId?': type(IdTypeSchema).and(
    type('unknown').describe(
      'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'Arn?': ArnTypeSchema,
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user was created.',
    ),
  ),
  'UserPolicyList?': type(PolicyDetailListTypeSchema).and(
    type('unknown').describe('A list of the inline policies embedded in the user.'),
  ),
  'GroupList?': type(GroupNameListTypeSchema).and(
    type('unknown').describe('A list of IAM groups that the user is in.'),
  ),
  'AttachedManagedPolicies?': type(AttachedPoliciesListTypeSchema).and(
    type('unknown').describe('A list of the managed policies attached to the user.'),
  ),
  'PermissionsBoundary?': type(AttachedPermissionsBoundarySchema).and(
    type('unknown').describe(
      '<p>The ARN of the policy used to set the permissions boundary for the user.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are associated with the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  "<p>Contains information about an IAM user, including all the user's policies and all the IAM groups the user is in.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
)

export type UserDetail = typeof UserDetailSchema.infer

export const UserDetailListTypeSchema = type(UserDetailSchema).array()

export type UserDetailListType = typeof UserDetailListTypeSchema.infer

export const GroupDetailSchema = type({
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      'The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'GroupName?': type(GroupNameTypeSchema).and(
    type('unknown').describe('The friendly name that identifies the group.'),
  ),
  'GroupId?': type(IdTypeSchema).and(
    type('unknown').describe(
      'The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'Arn?': ArnTypeSchema,
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the group was created.',
    ),
  ),
  'GroupPolicyList?': type(PolicyDetailListTypeSchema).and(
    type('unknown').describe('A list of the inline policies embedded in the group.'),
  ),
  'AttachedManagedPolicies?': type(AttachedPoliciesListTypeSchema).and(
    type('unknown').describe('A list of the managed policies attached to the group.'),
  ),
}).describe(
  "<p>Contains information about an IAM group, including all of the group's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
)

export type GroupDetail = typeof GroupDetailSchema.infer

export const GroupDetailListTypeSchema = type(GroupDetailSchema).array()

export type GroupDetailListType = typeof GroupDetailListTypeSchema.infer

export const InstanceProfileListTypeSchema = type(InstanceProfileSchema)
  .array()
  .describe('Contains a list of instance profiles.')

export type InstanceProfileListType = typeof InstanceProfileListTypeSchema.infer

export const RoleDetailSchema = type({
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      'The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'RoleName?': type(RoleNameTypeSchema).and(
    type('unknown').describe('The friendly name that identifies the role.'),
  ),
  'RoleId?': type(IdTypeSchema).and(
    type('unknown').describe(
      'The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'Arn?': ArnTypeSchema,
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the role was created.',
    ),
  ),
  'AssumeRolePolicyDocument?': type(PolicyDocumentTypeSchema).and(
    type('unknown').describe('The trust policy that grants permission to assume the role.'),
  ),
  'InstanceProfileList?': type(InstanceProfileListTypeSchema).and(
    type('unknown').describe('A list of instance profiles that contain this role.'),
  ),
  'RolePolicyList?': type(PolicyDetailListTypeSchema).and(
    type('unknown').describe(
      "A list of inline policies embedded in the role. These policies are the role's access (permissions) policies.",
    ),
  ),
  'AttachedManagedPolicies?': type(AttachedPoliciesListTypeSchema).and(
    type('unknown').describe(
      "A list of managed policies attached to the role. These policies are the role's access (permissions) policies.",
    ),
  ),
  'PermissionsBoundary?': type(AttachedPermissionsBoundarySchema).and(
    type('unknown').describe(
      '<p>The ARN of the policy used to set the permissions boundary for the role.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'RoleLastUsed?': type(RoleLastUsedSchema).and(
    type('unknown').describe(
      'Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  "<p>Contains information about an IAM role, including all of the role's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
)

export type RoleDetail = typeof RoleDetailSchema.infer

export const RoleDetailListTypeSchema = type(RoleDetailSchema).array()

export type RoleDetailListType = typeof RoleDetailListTypeSchema.infer

export const PolicyDocumentVersionListTypeSchema = type(PolicyVersionSchema).array()

export type PolicyDocumentVersionListType = typeof PolicyDocumentVersionListTypeSchema.infer

export const ManagedPolicyDetailSchema = type({
  'PolicyName?': type(PolicyNameTypeSchema).and(
    type('unknown').describe('The friendly name (not ARN) identifying the policy.'),
  ),
  'PolicyId?': type(IdTypeSchema).and(
    type('unknown').describe(
      '<p>The stable and unique string identifying the policy.</p> <p>For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'Arn?': ArnTypeSchema,
  'Path?': type(PolicyPathTypeSchema).and(
    type('unknown').describe(
      '<p>The path to the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'DefaultVersionId?': type(PolicyVersionIdTypeSchema).and(
    type('unknown').describe(
      '<p>The identifier for the version of the policy that is set as the default (operative) version.</p> <p>For more information about policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>. </p>',
    ),
  ),
  'AttachmentCount?': type(AttachmentCountTypeSchema).and(
    type('unknown').describe(
      'The number of principal entities (users, groups, and roles) that the policy is attached to.',
    ),
  ),
  'PermissionsBoundaryUsageCount?': type(AttachmentCountTypeSchema).and(
    type('unknown').describe(
      '<p>The number of entities (users and roles) for which the policy is used as the permissions boundary. </p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'IsAttachable?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the policy can be attached to an IAM user, group, or role.',
    ),
  ),
  'Description?': type(PolicyDescriptionTypeSchema).and(
    type('unknown').describe('A friendly description of the policy.'),
  ),
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was created.',
    ),
  ),
  'UpdateDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was last updated.</p> <p>When a policy has only one version, this field contains the date and time when the policy was created. When a policy has more than one version, this field contains the date and time when the most recent policy version was created.</p>',
    ),
  ),
  'PolicyVersionList?': type(PolicyDocumentVersionListTypeSchema).and(
    type('unknown').describe('A list containing information about the versions of the policy.'),
  ),
}).describe(
  '<p>Contains information about a managed policy, including the policy\'s ARN, versions, and the number of principal entities (users, groups, and roles) that the policy is attached to.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p> <p>For more information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
)

export type ManagedPolicyDetail = typeof ManagedPolicyDetailSchema.infer

export const ManagedPolicyDetailListTypeSchema = type(ManagedPolicyDetailSchema).array()

export type ManagedPolicyDetailListType = typeof ManagedPolicyDetailListTypeSchema.infer

export const ResponseMarkerTypeSchema = type('string')

export type ResponseMarkerType = typeof ResponseMarkerTypeSchema.infer

export const GetAccountAuthorizationDetailsResponseSchema = type({
  'UserDetailList?': type(UserDetailListTypeSchema).and(
    type('unknown').describe('A list containing information about IAM users.'),
  ),
  'GroupDetailList?': type(GroupDetailListTypeSchema).and(
    type('unknown').describe('A list containing information about IAM groups.'),
  ),
  'RoleDetailList?': type(RoleDetailListTypeSchema).and(
    type('unknown').describe('A list containing information about IAM roles.'),
  ),
  'Policies?': type(ManagedPolicyDetailListTypeSchema).and(
    type('unknown').describe('A list containing information about managed policies.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>GetAccountAuthorizationDetails</a> request. ')

export type GetAccountAuthorizationDetailsResponse =
  typeof GetAccountAuthorizationDetailsResponseSchema.infer

export const EntityTypeSchema = type(
  "'User' | 'Role' | 'Group' | 'LocalManagedPolicy' | 'AWSManagedPolicy'",
)

export type EntityType = typeof EntityTypeSchema.infer

export const MinimumPasswordLengthTypeSchema = type('number.integer >= 6 & number.integer <= 128')

export type MinimumPasswordLengthType = typeof MinimumPasswordLengthTypeSchema.infer

export const MaxPasswordAgeTypeSchema = type('number.integer >= 1 & number.integer <= 1095')

export type MaxPasswordAgeType = typeof MaxPasswordAgeTypeSchema.infer

export const PasswordReusePreventionTypeSchema = type('number.integer >= 1 & number.integer <= 24')

export type PasswordReusePreventionType = typeof PasswordReusePreventionTypeSchema.infer

export const BooleanObjectTypeSchema = type('boolean')

export type BooleanObjectType = typeof BooleanObjectTypeSchema.infer

export const PasswordPolicySchema = type({
  'MinimumPasswordLength?': type(MinimumPasswordLengthTypeSchema).and(
    type('unknown').describe('Minimum length to require for IAM user passwords.'),
  ),
  'RequireSymbols?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies whether IAM user passwords must contain at least one of the following symbols:</p> <p>! @ # $ % ^ &amp; * ( ) _ + - = [ ] { } | '</p>",
    ),
  ),
  'RequireNumbers?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether IAM user passwords must contain at least one numeric character (0 to 9).',
    ),
  ),
  'RequireUppercaseCharacters?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether IAM user passwords must contain at least one uppercase character (A to Z).',
    ),
  ),
  'RequireLowercaseCharacters?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether IAM user passwords must contain at least one lowercase character (a to z).',
    ),
  ),
  'AllowUsersToChangePassword?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether IAM users are allowed to change their own password. Gives IAM users permissions to <code>iam:ChangePassword</code> for only their user and to the <code>iam:GetAccountPasswordPolicy</code> action. This option does not attach a permissions policy to each user, rather the permissions are applied at the account-level for all users by IAM.',
    ),
  ),
  'ExpirePasswords?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Indicates whether passwords in the account expire. Returns true if <code>MaxPasswordAge</code> contains a value greater than 0. Returns false if MaxPasswordAge is 0 or not present.',
    ),
  ),
  'MaxPasswordAge?': type(MaxPasswordAgeTypeSchema).and(
    type('unknown').describe('The number of days that an IAM user password is valid.'),
  ),
  'PasswordReusePrevention?': type(PasswordReusePreventionTypeSchema).and(
    type('unknown').describe(
      'Specifies the number of previous passwords that IAM users are prevented from reusing.',
    ),
  ),
  'HardExpiry?': type(BooleanObjectTypeSchema).and(
    type('unknown').describe(
      'Specifies whether IAM users are prevented from setting a new password via the Amazon Web Services Management Console after their password has expired. The IAM user cannot access the console until an administrator resets the password. IAM users with <code>iam:ChangePassword</code> permission and active access keys can reset their own expired console password using the CLI or API.',
    ),
  ),
}).describe(
  '<p>Contains information about the account password policy.</p> <p> This data type is used as a response element in the <a>GetAccountPasswordPolicy</a> operation. </p>',
)

export type PasswordPolicy = typeof PasswordPolicySchema.infer

export const GetAccountPasswordPolicyResponseSchema = type({
  PasswordPolicy: type(PasswordPolicySchema).and(
    type('unknown').describe(
      "A structure that contains details about the account's password policy.",
    ),
  ),
}).describe('Contains the response to a successful <a>GetAccountPasswordPolicy</a> request. ')

export type GetAccountPasswordPolicyResponse = typeof GetAccountPasswordPolicyResponseSchema.infer

export const SummaryValueTypeSchema = type('number.integer')

export type SummaryValueType = typeof SummaryValueTypeSchema.infer

export const SummaryMapTypeSchema = type({ '[string]': SummaryValueTypeSchema })

export type SummaryMapType = typeof SummaryMapTypeSchema.infer

export const GetAccountSummaryResponseSchema = type({
  'SummaryMap?': type(SummaryMapTypeSchema).and(
    type('unknown').describe(
      'A set of key–value pairs containing information about IAM entity usage and IAM quotas.',
    ),
  ),
}).describe('Contains the response to a successful <a>GetAccountSummary</a> request. ')

export type GetAccountSummaryResponse = typeof GetAccountSummaryResponseSchema.infer

export const ContextKeyNameTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ContextKeyNameType = typeof ContextKeyNameTypeSchema.infer

export const ContextKeyNamesResultListTypeSchema = type(ContextKeyNameTypeSchema).array()

export type ContextKeyNamesResultListType = typeof ContextKeyNamesResultListTypeSchema.infer

export const GetContextKeysForPolicyResponseSchema = type({
  'ContextKeyNames?': type(ContextKeyNamesResultListTypeSchema).and(
    type('unknown').describe('The list of context keys that are referenced in the input policies.'),
  ),
}).describe(
  'Contains the response to a successful <a>GetContextKeysForPrincipalPolicy</a> or <a>GetContextKeysForCustomPolicy</a> request. ',
)

export type GetContextKeysForPolicyResponse = typeof GetContextKeysForPolicyResponseSchema.infer

export const ReportContentTypeSchema = type('string')

export type ReportContentType = typeof ReportContentTypeSchema.infer

export const ReportFormatTypeSchema = type("'text/csv'")

export type ReportFormatType = typeof ReportFormatTypeSchema.infer

export const GetCredentialReportResponseSchema = type({
  'Content?': type(ReportContentTypeSchema).and(
    type('unknown').describe('Contains the credential report. The report is Base64-encoded.'),
  ),
  'ReportFormat?': type(ReportFormatTypeSchema).and(
    type('unknown').describe('The format (MIME type) of the credential report.'),
  ),
  'GeneratedTime?': type(DateTypeSchema).and(
    type('unknown').describe(
      ' The date and time when the credential report was created, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>.',
    ),
  ),
}).describe('Contains the response to a successful <a>GetCredentialReport</a> request. ')

export type GetCredentialReportResponse = typeof GetCredentialReportResponseSchema.infer

export const CredentialReportNotPresentExceptionSchema = type('unknown')

export type CredentialReportNotPresentException =
  typeof CredentialReportNotPresentExceptionSchema.infer

export const CredentialReportExpiredExceptionSchema = type('unknown')

export type CredentialReportExpiredException = typeof CredentialReportExpiredExceptionSchema.infer

export const CredentialReportNotReadyExceptionSchema = type('unknown')

export type CredentialReportNotReadyException = typeof CredentialReportNotReadyExceptionSchema.infer

export const UserListTypeSchema = type(UserSchema)
  .array()
  .describe(
    '<p>Contains a list of users.</p> <p>This data type is used as a response element in the <a>GetGroup</a> and <a>ListUsers</a> operations. </p>',
  )

export type UserListType = typeof UserListTypeSchema.infer

export const GetGroupResponseSchema = type({
  Group: type(GroupSchema).and(
    type('unknown').describe('A structure that contains details about the group.'),
  ),
  Users: type(UserListTypeSchema).and(type('unknown').describe('A list of users in the group.')),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>GetGroup</a> request. ')

export type GetGroupResponse = typeof GetGroupResponseSchema.infer

export const GetGroupPolicyResponseSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe('The group the policy is associated with.'),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(type('unknown').describe('The name of the policy.')),
  PolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
    ),
  ),
}).describe('Contains the response to a successful <a>GetGroupPolicy</a> request. ')

export type GetGroupPolicyResponse = typeof GetGroupPolicyResponseSchema.infer

export const GetInstanceProfileResponseSchema = type({
  InstanceProfile: type(InstanceProfileSchema).and(
    type('unknown').describe('A structure containing details about the instance profile.'),
  ),
}).describe('Contains the response to a successful <a>GetInstanceProfile</a> request. ')

export type GetInstanceProfileResponse = typeof GetInstanceProfileResponseSchema.infer

export const GetLoginProfileResponseSchema = type({
  LoginProfile: type(LoginProfileSchema).and(
    type('unknown').describe(
      'A structure containing the user name and the profile creation date for the user.',
    ),
  ),
}).describe('Contains the response to a successful <a>GetLoginProfile</a> request. ')

export type GetLoginProfileResponse = typeof GetLoginProfileResponseSchema.infer

export const CertificationValueTypeSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type CertificationValueType = typeof CertificationValueTypeSchema.infer

export const CertificationMapTypeSchema = type({ '[string]': CertificationValueTypeSchema })

export type CertificationMapType = typeof CertificationMapTypeSchema.infer

export const GetMFADeviceResponseSchema = type({
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe('The friendly name identifying the user.'),
  ),
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      'Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO security key <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html">ARNs</a>.',
    ),
  ),
  'EnableDate?': type(DateTypeSchema).and(
    type('unknown').describe("The date that a specified user's MFA device was first enabled."),
  ),
  'Certifications?': type(CertificationMapTypeSchema).and(
    type('unknown').describe(
      'The certifications of a specified user\'s MFA device. We currently provide FIPS-140-2, FIPS-140-3, and FIDO certification levels obtained from <a href="https://fidoalliance.org/metadata/"> FIDO Alliance Metadata Service (MDS)</a>.',
    ),
  ),
})

export type GetMFADeviceResponse = typeof GetMFADeviceResponseSchema.infer

export const OpenIDConnectProviderUrlTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('Contains a URL that specifies the endpoint for an OpenID Connect provider.')

export type OpenIDConnectProviderUrlType = typeof OpenIDConnectProviderUrlTypeSchema.infer

export const ClientIDListTypeSchema = type(ClientIDTypeSchema).array()

export type ClientIDListType = typeof ClientIDListTypeSchema.infer

export const ThumbprintListTypeSchema = type(ThumbprintTypeSchema)
  .array()
  .describe('Contains a list of thumbprints of identity provider server certificates.')

export type ThumbprintListType = typeof ThumbprintListTypeSchema.infer

export const GetOpenIDConnectProviderResponseSchema = type({
  'Url?': type(OpenIDConnectProviderUrlTypeSchema).and(
    type('unknown').describe(
      'The URL that the IAM OIDC provider resource object is associated with. For more information, see <a>CreateOpenIDConnectProvider</a>.',
    ),
  ),
  'ClientIDList?': type(ClientIDListTypeSchema).and(
    type('unknown').describe(
      'A list of client IDs (also known as audiences) that are associated with the specified IAM OIDC provider resource object. For more information, see <a>CreateOpenIDConnectProvider</a>.',
    ),
  ),
  'ThumbprintList?': type(ThumbprintListTypeSchema).and(
    type('unknown').describe(
      'A list of certificate thumbprints that are associated with the specified IAM OIDC provider resource object. For more information, see <a>CreateOpenIDConnectProvider</a>. ',
    ),
  ),
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time when the IAM OIDC provider resource object was created in the Amazon Web Services account.',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the specified IAM OIDC provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe('Contains the response to a successful <a>GetOpenIDConnectProvider</a> request. ')

export type GetOpenIDConnectProviderResponse = typeof GetOpenIDConnectProviderResponseSchema.infer

export const JobStatusTypeSchema = type("'IN_PROGRESS' | 'COMPLETED' | 'FAILED'")

export type JobStatusType = typeof JobStatusTypeSchema.infer

export const IntegerTypeSchema = type('number.integer')

export type IntegerType = typeof IntegerTypeSchema.infer

export const ServiceNameTypeSchema = type('string')

export type ServiceNameType = typeof ServiceNameTypeSchema.infer

export const ServiceNamespaceTypeSchema = type('string')
  .and(/[\w-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ServiceNamespaceType = typeof ServiceNamespaceTypeSchema.infer

export const OrganizationsEntityPathTypeSchema = type('string')
  .and(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/)
  .narrow((data, ctx) => [...data].length >= 19 || ctx.mustBe('at least 19 characters'))
  .narrow((data, ctx) => [...data].length <= 427 || ctx.mustBe('at most 427 characters'))

export type OrganizationsEntityPathType = typeof OrganizationsEntityPathTypeSchema.infer

export const AccessDetailSchema = type({
  ServiceName: type(ServiceNameTypeSchema).and(
    type('unknown').describe('The name of the service in which access was attempted.'),
  ),
  ServiceNamespace: type(ServiceNamespaceTypeSchema).and(
    type('unknown').describe(
      '<p>The namespace of the service in which access was attempted.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  'Region?': type(StringTypeSchema).and(
    type('unknown').describe(
      '<p>The Region where the last service access attempt occurred.</p> <p>This field is null if no principals in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
  'EntityPath?': type(OrganizationsEntityPathTypeSchema).and(
    type('unknown').describe(
      '<p>The path of the Organizations entity (root, organizational unit, or account) from which an authenticated principal last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no principals (IAM users, IAM roles, or root user) in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
  'LastAuthenticatedTime?': type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated principal most recently attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no principals in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
  'TotalAuthenticatedEntities?': type(IntegerTypeSchema).and(
    type('unknown').describe(
      'The number of accounts with authenticated principals (root user, IAM users, and IAM roles) that attempted to access the service in the tracking period.',
    ),
  ),
}).describe(
  '<p>An object that contains details about when a principal in the reported Organizations entity last attempted to access an Amazon Web Services service. A principal can be an IAM user, an IAM role, or the Amazon Web Services account root user within the reported Organizations entity.</p> <p>This data type is a response element in the <a>GetOrganizationsAccessReport</a> operation.</p>',
)

export type AccessDetail = typeof AccessDetailSchema.infer

export const AccessDetailsSchema = type(AccessDetailSchema).array()

export type AccessDetails = typeof AccessDetailsSchema.infer

export const MarkerTypeSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))

export type MarkerType = typeof MarkerTypeSchema.infer

export const ErrorDetailsSchema = type({
  Message: type(StringTypeSchema).and(
    type('unknown').describe('Detailed information about the reason that the operation failed.'),
  ),
  Code: type(StringTypeSchema).and(
    type('unknown').describe('The error code associated with the operation failure.'),
  ),
}).describe(
  '<p>Contains information about the reason that the operation failed.</p> <p>This data type is used as a response element in the <a>GetOrganizationsAccessReport</a>, <a>GetServiceLastAccessedDetails</a>, and <a>GetServiceLastAccessedDetailsWithEntities</a> operations.</p>',
)

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const GetOrganizationsAccessReportResponseSchema = type({
  JobStatus: type(JobStatusTypeSchema).and(type('unknown').describe('The status of the job.')),
  JobCreationDate: type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
    ),
  ),
  'JobCompletionDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
    ),
  ),
  'NumberOfServicesAccessible?': type(IntegerTypeSchema).and(
    type('unknown').describe(
      'The number of services that the applicable SCPs allow account principals to access.',
    ),
  ),
  'NumberOfServicesNotAccessed?': type(IntegerTypeSchema).and(
    type('unknown').describe(
      'The number of services that account principals are allowed but did not attempt to access.',
    ),
  ),
  'AccessDetails?': type(AccessDetailsSchema).and(
    type('unknown').describe(
      'An object that contains details about the most recent attempt to access the service.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
  'ErrorDetails?': ErrorDetailsSchema,
})

export type GetOrganizationsAccessReportResponse =
  typeof GetOrganizationsAccessReportResponseSchema.infer

export const GetPolicyResponseSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('A structure containing details about the policy.'),
  ),
}).describe('Contains the response to a successful <a>GetPolicy</a> request. ')

export type GetPolicyResponse = typeof GetPolicyResponseSchema.infer

export const GetPolicyVersionResponseSchema = type({
  'PolicyVersion?': type(PolicyVersionSchema).and(
    type('unknown').describe('A structure containing details about the policy version.'),
  ),
}).describe('Contains the response to a successful <a>GetPolicyVersion</a> request. ')

export type GetPolicyVersionResponse = typeof GetPolicyVersionResponseSchema.infer

export const GetRoleResponseSchema = type({
  Role: type(RoleSchema).and(
    type('unknown').describe('A structure containing details about the IAM role.'),
  ),
}).describe('Contains the response to a successful <a>GetRole</a> request. ')

export type GetRoleResponse = typeof GetRoleResponseSchema.infer

export const GetRolePolicyResponseSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe('The role the policy is associated with.'),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(type('unknown').describe('The name of the policy.')),
  PolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
    ),
  ),
}).describe('Contains the response to a successful <a>GetRolePolicy</a> request. ')

export type GetRolePolicyResponse = typeof GetRolePolicyResponseSchema.infer

export const SAMLMetadataDocumentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1000 || ctx.mustBe('at least 1000 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))

export type SAMLMetadataDocumentType = typeof SAMLMetadataDocumentTypeSchema.infer

export const GetSAMLProviderResponseSchema = type({
  'SAMLMetadataDocument?': type(SAMLMetadataDocumentTypeSchema).and(
    type('unknown').describe(
      'The XML metadata document that includes information about an identity provider.',
    ),
  ),
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date and time when the SAML provider was created.'),
  ),
  'ValidUntil?': type(DateTypeSchema).and(
    type('unknown').describe('The expiration date and time for the SAML provider.'),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the specified IAM SAML provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe('Contains the response to a successful <a>GetSAMLProvider</a> request. ')

export type GetSAMLProviderResponse = typeof GetSAMLProviderResponseSchema.infer

export const PublicKeyIdTypeSchema = type('string')
  .and(/[\w]+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PublicKeyIdType = typeof PublicKeyIdTypeSchema.infer

export const PublicKeyFingerprintTypeSchema = type('string')
  .and(/[:\w]+/)
  .narrow((data, ctx) => [...data].length === 48 || ctx.mustBe('exactly 48 characters'))

export type PublicKeyFingerprintType = typeof PublicKeyFingerprintTypeSchema.infer

export const PublicKeyMaterialTypeSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type PublicKeyMaterialType = typeof PublicKeyMaterialTypeSchema.infer

export const SSHPublicKeySchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe('The name of the IAM user associated with the SSH public key.'),
  ),
  SSHPublicKeyId: type(PublicKeyIdTypeSchema).and(
    type('unknown').describe('The unique identifier for the SSH public key.'),
  ),
  Fingerprint: type(PublicKeyFingerprintTypeSchema).and(
    type('unknown').describe('The MD5 message digest of the SSH public key.'),
  ),
  SSHPublicKeyBody: type(PublicKeyMaterialTypeSchema).and(
    type('unknown').describe('The SSH public key.'),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status of the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
    ),
  ),
  'UploadDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the SSH public key was uploaded.',
    ),
  ),
}).describe(
  '<p>Contains information about an SSH public key.</p> <p>This data type is used as a response element in the <a>GetSSHPublicKey</a> and <a>UploadSSHPublicKey</a> operations. </p>',
)

export type SSHPublicKey = typeof SSHPublicKeySchema.infer

export const GetSSHPublicKeyResponseSchema = type({
  'SSHPublicKey?': type(SSHPublicKeySchema).and(
    type('unknown').describe('A structure containing details about the SSH public key.'),
  ),
}).describe('Contains the response to a successful <a>GetSSHPublicKey</a> request.')

export type GetSSHPublicKeyResponse = typeof GetSSHPublicKeyResponseSchema.infer

export const UnrecognizedPublicKeyEncodingExceptionSchema = type('unknown')

export type UnrecognizedPublicKeyEncodingException =
  typeof UnrecognizedPublicKeyEncodingExceptionSchema.infer

export const ServerCertificateNameTypeSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ServerCertificateNameType = typeof ServerCertificateNameTypeSchema.infer

export const ServerCertificateMetadataSchema = type({
  Path: type(PathTypeSchema).and(
    type('unknown').describe(
      ' The path to the server certificate. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  ServerCertificateName: type(ServerCertificateNameTypeSchema).and(
    type('unknown').describe('The name that identifies the server certificate.'),
  ),
  ServerCertificateId: type(IdTypeSchema).and(
    type('unknown').describe(
      ' The stable and unique string identifying the server certificate. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  Arn: type(ArnTypeSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) specifying the server certificate. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
  'UploadDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the server certificate was uploaded.'),
  ),
  'Expiration?': type(DateTypeSchema).and(
    type('unknown').describe('The date on which the certificate is set to expire.'),
  ),
}).describe(
  '<p>Contains information about a server certificate without its certificate body, certificate chain, and private key.</p> <p> This data type is used as a response element in the <a>UploadServerCertificate</a> and <a>ListServerCertificates</a> operations. </p>',
)

export type ServerCertificateMetadata = typeof ServerCertificateMetadataSchema.infer

export const CertificateBodyTypeSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type CertificateBodyType = typeof CertificateBodyTypeSchema.infer

export const CertificateChainTypeSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))

export type CertificateChainType = typeof CertificateChainTypeSchema.infer

export const ServerCertificateSchema = type({
  ServerCertificateMetadata: type(ServerCertificateMetadataSchema).and(
    type('unknown').describe(
      'The meta information of the server certificate, such as its name, path, ID, and ARN.',
    ),
  ),
  CertificateBody: type(CertificateBodyTypeSchema).and(
    type('unknown').describe('The contents of the public key certificate.'),
  ),
  'CertificateChain?': type(CertificateChainTypeSchema).and(
    type('unknown').describe('The contents of the public key certificate chain.'),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the server certificate. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Contains information about a server certificate.</p> <p> This data type is used as a response element in the <a>GetServerCertificate</a> operation. </p>',
)

export type ServerCertificate = typeof ServerCertificateSchema.infer

export const GetServerCertificateResponseSchema = type({
  ServerCertificate: type(ServerCertificateSchema).and(
    type('unknown').describe('A structure containing details about the server certificate.'),
  ),
}).describe('Contains the response to a successful <a>GetServerCertificate</a> request. ')

export type GetServerCertificateResponse = typeof GetServerCertificateResponseSchema.infer

export const AccessAdvisorUsageGranularityTypeSchema = type("'SERVICE_LEVEL' | 'ACTION_LEVEL'")

export type AccessAdvisorUsageGranularityType = typeof AccessAdvisorUsageGranularityTypeSchema.infer

export const TrackedActionLastAccessedSchema = type({
  'ActionName?': type(StringTypeSchema).and(
    type('unknown').describe(
      'The name of the tracked action to which access was attempted. Tracked actions are actions that report activity to IAM.',
    ),
  ),
  'LastAccessedEntity?': ArnTypeSchema,
  'LastAccessedTime?': type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated entity most recently attempted to access the tracked service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
  'LastAccessedRegion?': type(StringTypeSchema).and(
    type('unknown').describe(
      '<p>The Region from which the authenticated entity (user or role) last attempted to access the tracked action. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
}).describe(
  '<p>Contains details about the most recent attempt to access an action within the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
)

export type TrackedActionLastAccessed = typeof TrackedActionLastAccessedSchema.infer

export const TrackedActionsLastAccessedSchema = type(TrackedActionLastAccessedSchema).array()

export type TrackedActionsLastAccessed = typeof TrackedActionsLastAccessedSchema.infer

export const ServiceLastAccessedSchema = type({
  ServiceName: type(ServiceNameTypeSchema).and(
    type('unknown').describe('The name of the service in which access was attempted.'),
  ),
  'LastAuthenticated?': type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated entity most recently attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
  ServiceNamespace: type(ServiceNamespaceTypeSchema).and(
    type('unknown').describe(
      '<p>The namespace of the service in which access was attempted.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  'LastAuthenticatedEntity?': type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the authenticated entity (user or role) that last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
  'LastAuthenticatedRegion?': type(StringTypeSchema).and(
    type('unknown').describe(
      '<p>The Region from which the authenticated entity (user or role) last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
  'TotalAuthenticatedEntities?': type(IntegerTypeSchema).and(
    type('unknown').describe(
      '<p>The total number of authenticated principals (root user, IAM users, or IAM roles) that have attempted to access the service.</p> <p>This field is null if no principals attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
  'TrackedActionsLastAccessed?': type(TrackedActionsLastAccessedSchema).and(
    type('unknown').describe(
      '<p>An object that contains details about the most recent attempt to access a tracked action within the service.</p> <p>This field is null if there no tracked actions or if the principal did not use the tracked actions within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>. This field is also null if the report was generated at the service level and not the action level. For more information, see the <code>Granularity</code> field in <a>GenerateServiceLastAccessedDetails</a>.</p>',
    ),
  ),
}).describe(
  '<p>Contains details about the most recent attempt to access the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
)

export type ServiceLastAccessed = typeof ServiceLastAccessedSchema.infer

export const ServicesLastAccessedSchema = type(ServiceLastAccessedSchema).array()

export type ServicesLastAccessed = typeof ServicesLastAccessedSchema.infer

export const GetServiceLastAccessedDetailsResponseSchema = type({
  JobStatus: type(JobStatusTypeSchema).and(type('unknown').describe('The status of the job.')),
  'JobType?': type(AccessAdvisorUsageGranularityTypeSchema).and(
    type('unknown').describe(
      'The type of job. Service jobs return information about when each service was last accessed. Action jobs also include information about when tracked actions within the service were last accessed.',
    ),
  ),
  JobCreationDate: type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
    ),
  ),
  ServicesLastAccessed: type(ServicesLastAccessedSchema).and(
    type('unknown').describe(
      ' A <code>ServiceLastAccessed</code> object that contains details about the most recent attempt to access the service.',
    ),
  ),
  JobCompletionDate: type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
  'Error?': type(ErrorDetailsSchema).and(
    type('unknown').describe(
      'An object that contains details about the reason the operation failed.',
    ),
  ),
})

export type GetServiceLastAccessedDetailsResponse =
  typeof GetServiceLastAccessedDetailsResponseSchema.infer

export const PolicyOwnerEntityTypeSchema = type("'USER' | 'ROLE' | 'GROUP'")

export type PolicyOwnerEntityType = typeof PolicyOwnerEntityTypeSchema.infer

export const EntityInfoSchema = type({
  Arn: ArnTypeSchema,
  Name: type(UserNameTypeSchema).and(
    type('unknown').describe('The name of the entity (user or role).'),
  ),
  Type: type(PolicyOwnerEntityTypeSchema).and(
    type('unknown').describe('The type of entity (user or role).'),
  ),
  Id: type(IdTypeSchema).and(
    type('unknown').describe('The identifier of the entity (user or role).'),
  ),
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      'The path to the entity (user or role). For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
    ),
  ),
}).describe(
  '<p>Contains details about the specified entity (user or role).</p> <p>This data type is an element of the <a>EntityDetails</a> object.</p>',
)

export type EntityInfo = typeof EntityInfoSchema.infer

export const EntityDetailsSchema = type({
  EntityInfo: type(EntityInfoSchema).and(
    type('unknown').describe(
      'The <code>EntityInfo</code> object that contains details about the entity (user or role).',
    ),
  ),
  'LastAuthenticated?': type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the authenticated entity last attempted to access Amazon Web Services. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
    ),
  ),
}).describe(
  '<p>An object that contains details about when the IAM entities (users or roles) were last used in an attempt to access the specified Amazon Web Services service.</p> <p>This data type is a response element in the <a>GetServiceLastAccessedDetailsWithEntities</a> operation.</p>',
)

export type EntityDetails = typeof EntityDetailsSchema.infer

export const EntityDetailsListTypeSchema = type(EntityDetailsSchema).array()

export type EntityDetailsListType = typeof EntityDetailsListTypeSchema.infer

export const GetServiceLastAccessedDetailsWithEntitiesResponseSchema = type({
  JobStatus: type(JobStatusTypeSchema).and(type('unknown').describe('The status of the job.')),
  JobCreationDate: type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
    ),
  ),
  JobCompletionDate: type(DateTypeSchema).and(
    type('unknown').describe(
      '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
    ),
  ),
  EntityDetailsList: type(EntityDetailsListTypeSchema).and(
    type('unknown').describe(
      'An <code>EntityDetailsList</code> object that contains details about when an IAM entity (user or role) used group or policy permissions in an attempt to access the specified Amazon Web Services service.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
  'Error?': type(ErrorDetailsSchema).and(
    type('unknown').describe(
      'An object that contains details about the reason the operation failed.',
    ),
  ),
})

export type GetServiceLastAccessedDetailsWithEntitiesResponse =
  typeof GetServiceLastAccessedDetailsWithEntitiesResponseSchema.infer

export const DeletionTaskStatusTypeSchema = type(
  "'SUCCEEDED' | 'IN_PROGRESS' | 'FAILED' | 'NOT_STARTED'",
)

export type DeletionTaskStatusType = typeof DeletionTaskStatusTypeSchema.infer

export const ReasonTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type ReasonType = typeof ReasonTypeSchema.infer

export const RegionNameTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RegionNameType = typeof RegionNameTypeSchema.infer

export const ArnListTypeSchema = type(ArnTypeSchema).array()

export type ArnListType = typeof ArnListTypeSchema.infer

export const RoleUsageTypeSchema = type({
  'Region?': type(RegionNameTypeSchema).and(
    type('unknown').describe('The name of the Region where the service-linked role is being used.'),
  ),
  'Resources?': type(ArnListTypeSchema).and(
    type('unknown').describe('The name of the resource that is using the service-linked role.'),
  ),
}).describe(
  '<p>An object that contains details about how a service-linked role is used, if that information is returned by the service.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
)

export type RoleUsageType = typeof RoleUsageTypeSchema.infer

export const RoleUsageListTypeSchema = type(RoleUsageTypeSchema).array()

export type RoleUsageListType = typeof RoleUsageListTypeSchema.infer

export const DeletionTaskFailureReasonTypeSchema = type({
  'Reason?': type(ReasonTypeSchema).and(
    type('unknown').describe(
      'A short description of the reason that the service-linked role deletion failed.',
    ),
  ),
  'RoleUsageList?': type(RoleUsageListTypeSchema).and(
    type('unknown').describe(
      "A list of objects that contains details about the service-linked role deletion failure, if that information is returned by the service. If the service-linked role has active sessions or if any resources that were used by the role have not been deleted from the linked service, the role can't be deleted. This parameter includes a list of the resources that are associated with the role and the Region in which the resources are being used.",
    ),
  ),
}).describe(
  '<p>The reason that the service-linked role deletion failed.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
)

export type DeletionTaskFailureReasonType = typeof DeletionTaskFailureReasonTypeSchema.infer

export const GetServiceLinkedRoleDeletionStatusResponseSchema = type({
  Status: type(DeletionTaskStatusTypeSchema).and(
    type('unknown').describe('The status of the deletion.'),
  ),
  'Reason?': type(DeletionTaskFailureReasonTypeSchema).and(
    type('unknown').describe(
      'An object that contains details about the reason the deletion failed.',
    ),
  ),
})

export type GetServiceLinkedRoleDeletionStatusResponse =
  typeof GetServiceLinkedRoleDeletionStatusResponseSchema.infer

export const GetUserResponseSchema = type({
  User: type(UserSchema).and(
    type('unknown').describe(
      '<p>A structure containing details about the IAM user.</p> <important> <p>Due to a service issue, password last used data does not include password use from May 3, 2018 22:50 PDT to May 23, 2018 14:08 PDT. This affects <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_finding-unused.html">last sign-in</a> dates shown in the IAM console and password last used dates in the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html">IAM credential report</a>, and returned by this operation. If users signed in during the affected time, the password last used date that is returned is the date the user last signed in before May 3, 2018. For users that signed in after May 23, 2018 14:08 PDT, the returned password last used date is accurate.</p> <p>You can use password last used information to identify unused credentials for deletion. For example, you might delete users who did not sign in to Amazon Web Services in the last 90 days. In cases like this, we recommend that you adjust your evaluation window to include dates after May 23, 2018. Alternatively, if your users use access keys to access Amazon Web Services programmatically you can refer to access key last used information because it is accurate for all dates. </p> </important>',
    ),
  ),
}).describe('Contains the response to a successful <a>GetUser</a> request. ')

export type GetUserResponse = typeof GetUserResponseSchema.infer

export const GetUserPolicyResponseSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe('The user the policy is associated with.'),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(type('unknown').describe('The name of the policy.')),
  PolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
    ),
  ),
}).describe('Contains the response to a successful <a>GetUserPolicy</a> request. ')

export type GetUserPolicyResponse = typeof GetUserPolicyResponseSchema.infer

export const AccessKeyMetadataSchema = type({
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe('The name of the IAM user that the key is associated with.'),
  ),
  'AccessKeyId?': type(AccessKeyIdTypeSchema).and(
    type('unknown').describe('The ID for this access key.'),
  ),
  'Status?': type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status of the access key. <code>Active</code> means that the key is valid for API calls; <code>Inactive</code> means it is not.',
    ),
  ),
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the access key was created.'),
  ),
}).describe(
  '<p>Contains information about an Amazon Web Services access key, without its secret key.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
)

export type AccessKeyMetadata = typeof AccessKeyMetadataSchema.infer

export const AccessKeyMetadataListTypeSchema = type(AccessKeyMetadataSchema)
  .array()
  .describe(
    '<p>Contains a list of access key metadata.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
  )

export type AccessKeyMetadataListType = typeof AccessKeyMetadataListTypeSchema.infer

export const ListAccessKeysResponseSchema = type({
  AccessKeyMetadata: type(AccessKeyMetadataListTypeSchema).and(
    type('unknown').describe('A list of objects containing metadata about the access keys.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListAccessKeys</a> request. ')

export type ListAccessKeysResponse = typeof ListAccessKeysResponseSchema.infer

export const AccountAliasTypeSchema = type('string')
  .and(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type AccountAliasType = typeof AccountAliasTypeSchema.infer

export const AccountAliasListTypeSchema = type(AccountAliasTypeSchema).array()

export type AccountAliasListType = typeof AccountAliasListTypeSchema.infer

export const ListAccountAliasesResponseSchema = type({
  AccountAliases: type(AccountAliasListTypeSchema).and(
    type('unknown').describe(
      'A list of aliases associated with the account. Amazon Web Services supports only one alias per account.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListAccountAliases</a> request. ')

export type ListAccountAliasesResponse = typeof ListAccountAliasesResponseSchema.infer

export const ListAttachedGroupPoliciesResponseSchema = type({
  'AttachedPolicies?': type(AttachedPoliciesListTypeSchema).and(
    type('unknown').describe('A list of the attached policies.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListAttachedGroupPolicies</a> request. ')

export type ListAttachedGroupPoliciesResponse = typeof ListAttachedGroupPoliciesResponseSchema.infer

export const ListAttachedRolePoliciesResponseSchema = type({
  'AttachedPolicies?': type(AttachedPoliciesListTypeSchema).and(
    type('unknown').describe('A list of the attached policies.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListAttachedRolePolicies</a> request. ')

export type ListAttachedRolePoliciesResponse = typeof ListAttachedRolePoliciesResponseSchema.infer

export const ListAttachedUserPoliciesResponseSchema = type({
  'AttachedPolicies?': type(AttachedPoliciesListTypeSchema).and(
    type('unknown').describe('A list of the attached policies.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListAttachedUserPolicies</a> request. ')

export type ListAttachedUserPoliciesResponse = typeof ListAttachedUserPoliciesResponseSchema.infer

export const PolicyGroupSchema = type({
  'GroupName?': type(GroupNameTypeSchema).and(
    type('unknown').describe('The name (friendly name, not ARN) identifying the group.'),
  ),
  'GroupId?': type(IdTypeSchema).and(
    type('unknown').describe(
      'The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Contains information about a group that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
)

export type PolicyGroup = typeof PolicyGroupSchema.infer

export const PolicyGroupListTypeSchema = type(PolicyGroupSchema).array()

export type PolicyGroupListType = typeof PolicyGroupListTypeSchema.infer

export const PolicyUserSchema = type({
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe('The name (friendly name, not ARN) identifying the user.'),
  ),
  'UserId?': type(IdTypeSchema).and(
    type('unknown').describe(
      'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Contains information about a user that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
)

export type PolicyUser = typeof PolicyUserSchema.infer

export const PolicyUserListTypeSchema = type(PolicyUserSchema).array()

export type PolicyUserListType = typeof PolicyUserListTypeSchema.infer

export const PolicyRoleSchema = type({
  'RoleName?': type(RoleNameTypeSchema).and(
    type('unknown').describe('The name (friendly name, not ARN) identifying the role.'),
  ),
  'RoleId?': type(IdTypeSchema).and(
    type('unknown').describe(
      'The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Contains information about a role that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
)

export type PolicyRole = typeof PolicyRoleSchema.infer

export const PolicyRoleListTypeSchema = type(PolicyRoleSchema).array()

export type PolicyRoleListType = typeof PolicyRoleListTypeSchema.infer

export const ListEntitiesForPolicyResponseSchema = type({
  'PolicyGroups?': type(PolicyGroupListTypeSchema).and(
    type('unknown').describe('A list of IAM groups that the policy is attached to.'),
  ),
  'PolicyUsers?': type(PolicyUserListTypeSchema).and(
    type('unknown').describe('A list of IAM users that the policy is attached to.'),
  ),
  'PolicyRoles?': type(PolicyRoleListTypeSchema).and(
    type('unknown').describe('A list of IAM roles that the policy is attached to.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListEntitiesForPolicy</a> request. ')

export type ListEntitiesForPolicyResponse = typeof ListEntitiesForPolicyResponseSchema.infer

export const PolicyNameListTypeSchema = type(PolicyNameTypeSchema)
  .array()
  .describe(
    '<p>Contains a list of policy names.</p> <p>This data type is used as a response element in the <a>ListPolicies</a> operation.</p>',
  )

export type PolicyNameListType = typeof PolicyNameListTypeSchema.infer

export const ListGroupPoliciesResponseSchema = type({
  PolicyNames: type(PolicyNameListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of policy names.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListGroupPolicies</a> request. ')

export type ListGroupPoliciesResponse = typeof ListGroupPoliciesResponseSchema.infer

export const GroupListTypeSchema = type(GroupSchema)
  .array()
  .describe(
    '<p>Contains a list of IAM groups.</p> <p>This data type is used as a response element in the <a>ListGroups</a> operation.</p>',
  )

export type GroupListType = typeof GroupListTypeSchema.infer

export const ListGroupsResponseSchema = type({
  Groups: type(GroupListTypeSchema).and(type('unknown').describe('A list of groups.')),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListGroups</a> request. ')

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const ListGroupsForUserResponseSchema = type({
  Groups: type(GroupListTypeSchema).and(type('unknown').describe('A list of groups.')),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListGroupsForUser</a> request. ')

export type ListGroupsForUserResponse = typeof ListGroupsForUserResponseSchema.infer

export const ListInstanceProfileTagsResponseSchema = type({
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that are currently attached to the IAM instance profile. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListInstanceProfileTagsResponse = typeof ListInstanceProfileTagsResponseSchema.infer

export const ListInstanceProfilesResponseSchema = type({
  InstanceProfiles: type(InstanceProfileListTypeSchema).and(
    type('unknown').describe('A list of instance profiles.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListInstanceProfiles</a> request. ')

export type ListInstanceProfilesResponse = typeof ListInstanceProfilesResponseSchema.infer

export const ListInstanceProfilesForRoleResponseSchema = type({
  InstanceProfiles: type(InstanceProfileListTypeSchema).and(
    type('unknown').describe('A list of instance profiles.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListInstanceProfilesForRole</a> request. ')

export type ListInstanceProfilesForRoleResponse =
  typeof ListInstanceProfilesForRoleResponseSchema.infer

export const ListMFADeviceTagsResponseSchema = type({
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that are currently attached to the virtual MFA device. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListMFADeviceTagsResponse = typeof ListMFADeviceTagsResponseSchema.infer

export const MFADeviceSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe('The user with whom the MFA device is associated.'),
  ),
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      'The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.',
    ),
  ),
  EnableDate: type(DateTypeSchema).and(
    type('unknown').describe('The date when the MFA device was enabled for the user.'),
  ),
}).describe(
  '<p>Contains information about an MFA device.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> operation.</p>',
)

export type MFADevice = typeof MFADeviceSchema.infer

export const MfaDeviceListTypeSchema = type(MFADeviceSchema)
  .array()
  .describe(
    '<p>Contains a list of MFA devices.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> and <a>ListVirtualMFADevices</a> operations. </p>',
  )

export type MfaDeviceListType = typeof MfaDeviceListTypeSchema.infer

export const ListMFADevicesResponseSchema = type({
  MFADevices: type(MfaDeviceListTypeSchema).and(type('unknown').describe('A list of MFA devices.')),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListMFADevices</a> request. ')

export type ListMFADevicesResponse = typeof ListMFADevicesResponseSchema.infer

export const ListOpenIDConnectProviderTagsResponseSchema = type({
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that are currently attached to the OpenID Connect (OIDC) identity provider. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListOpenIDConnectProviderTagsResponse =
  typeof ListOpenIDConnectProviderTagsResponseSchema.infer

export const OpenIDConnectProviderListEntrySchema = type({ 'Arn?': ArnTypeSchema }).describe(
  'Contains the Amazon Resource Name (ARN) for an IAM OpenID Connect provider.',
)

export type OpenIDConnectProviderListEntry = typeof OpenIDConnectProviderListEntrySchema.infer

export const OpenIDConnectProviderListTypeSchema = type(OpenIDConnectProviderListEntrySchema)
  .array()
  .describe('Contains a list of IAM OpenID Connect providers.')

export type OpenIDConnectProviderListType = typeof OpenIDConnectProviderListTypeSchema.infer

export const ListOpenIDConnectProvidersResponseSchema = type({
  'OpenIDConnectProviderList?': type(OpenIDConnectProviderListTypeSchema).and(
    type('unknown').describe(
      'The list of IAM OIDC provider resource objects defined in the Amazon Web Services account.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListOpenIDConnectProviders</a> request. ')

export type ListOpenIDConnectProvidersResponse =
  typeof ListOpenIDConnectProvidersResponseSchema.infer

export const PolicyListTypeSchema = type(PolicySchema).array()

export type PolicyListType = typeof PolicyListTypeSchema.infer

export const ListPoliciesResponseSchema = type({
  'Policies?': type(PolicyListTypeSchema).and(type('unknown').describe('A list of policies.')),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListPolicies</a> request. ')

export type ListPoliciesResponse = typeof ListPoliciesResponseSchema.infer

export const PolicyTypeSchema = type("'INLINE' | 'MANAGED'")

export type PolicyType = typeof PolicyTypeSchema.infer

export const EntityNameTypeSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type EntityNameType = typeof EntityNameTypeSchema.infer

export const PolicyGrantingServiceAccessSchema = type({
  PolicyName: type(PolicyNameTypeSchema).and(type('unknown').describe('The policy name.')),
  PolicyType: type(PolicyTypeSchema).and(
    type('unknown').describe(
      'The policy type. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.',
    ),
  ),
  'PolicyArn?': ArnTypeSchema,
  'EntityType?': type(PolicyOwnerEntityTypeSchema).and(
    type('unknown').describe(
      '<p>The type of entity (user or role) that used the policy to access the service to which the inline policy is attached.</p> <p>This field is null for managed policies. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'EntityName?': type(EntityNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the entity (user or role) to which the inline policy is attached.</p> <p>This field is null for managed policies. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is an element of the <a>ListPoliciesGrantingServiceAccessEntry</a> object.</p>',
)

export type PolicyGrantingServiceAccess = typeof PolicyGrantingServiceAccessSchema.infer

export const PolicyGrantingServiceAccessListTypeSchema = type(
  PolicyGrantingServiceAccessSchema,
).array()

export type PolicyGrantingServiceAccessListType =
  typeof PolicyGrantingServiceAccessListTypeSchema.infer

export const ListPoliciesGrantingServiceAccessEntrySchema = type({
  'ServiceNamespace?': type(ServiceNamespaceTypeSchema).and(
    type('unknown').describe(
      '<p>The namespace of the service that was accessed.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  'Policies?': type(PolicyGrantingServiceAccessListTypeSchema).and(
    type('unknown').describe(
      'The <code>PoliciesGrantingServiceAccess</code> object that contains details about the policy.',
    ),
  ),
}).describe(
  '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is used as a response element in the <a>ListPoliciesGrantingServiceAccess</a> operation.</p>',
)

export type ListPoliciesGrantingServiceAccessEntry =
  typeof ListPoliciesGrantingServiceAccessEntrySchema.infer

export const ListPolicyGrantingServiceAccessResponseListTypeSchema = type(
  ListPoliciesGrantingServiceAccessEntrySchema,
).array()

export type ListPolicyGrantingServiceAccessResponseListType =
  typeof ListPolicyGrantingServiceAccessResponseListTypeSchema.infer

export const ListPoliciesGrantingServiceAccessResponseSchema = type({
  PoliciesGrantingServiceAccess: type(ListPolicyGrantingServiceAccessResponseListTypeSchema).and(
    type('unknown').describe(
      'A <code>ListPoliciesGrantingServiceAccess</code> object that contains details about the permissions policies attached to the specified identity (user, group, or role).',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListPoliciesGrantingServiceAccessResponse =
  typeof ListPoliciesGrantingServiceAccessResponseSchema.infer

export const ListPolicyTagsResponseSchema = type({
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that are currently attached to the IAM customer managed policy. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListPolicyTagsResponse = typeof ListPolicyTagsResponseSchema.infer

export const ListPolicyVersionsResponseSchema = type({
  'Versions?': type(PolicyDocumentVersionListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of policy versions.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListPolicyVersions</a> request. ')

export type ListPolicyVersionsResponse = typeof ListPolicyVersionsResponseSchema.infer

export const ListRolePoliciesResponseSchema = type({
  PolicyNames: type(PolicyNameListTypeSchema).and(
    type('unknown').describe('A list of policy names.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListRolePolicies</a> request. ')

export type ListRolePoliciesResponse = typeof ListRolePoliciesResponseSchema.infer

export const ListRoleTagsResponseSchema = type({
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that are currently attached to the role. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListRoleTagsResponse = typeof ListRoleTagsResponseSchema.infer

export const ListRolesResponseSchema = type({
  Roles: type(RoleListTypeSchema).and(type('unknown').describe('A list of roles.')),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListRoles</a> request. ')

export type ListRolesResponse = typeof ListRolesResponseSchema.infer

export const ListSAMLProviderTagsResponseSchema = type({
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that are currently attached to the Security Assertion Markup Language (SAML) identity provider. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListSAMLProviderTagsResponse = typeof ListSAMLProviderTagsResponseSchema.infer

export const SAMLProviderListEntrySchema = type({
  'Arn?': type(ArnTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the SAML provider.'),
  ),
  'ValidUntil?': type(DateTypeSchema).and(
    type('unknown').describe('The expiration date and time for the SAML provider.'),
  ),
  'CreateDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date and time when the SAML provider was created.'),
  ),
}).describe('Contains the list of SAML providers for this account.')

export type SAMLProviderListEntry = typeof SAMLProviderListEntrySchema.infer

export const SAMLProviderListTypeSchema = type(SAMLProviderListEntrySchema).array()

export type SAMLProviderListType = typeof SAMLProviderListTypeSchema.infer

export const ListSAMLProvidersResponseSchema = type({
  'SAMLProviderList?': type(SAMLProviderListTypeSchema).and(
    type('unknown').describe(
      'The list of SAML provider resource objects defined in IAM for this Amazon Web Services account.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListSAMLProviders</a> request. ')

export type ListSAMLProvidersResponse = typeof ListSAMLProvidersResponseSchema.infer

export const SSHPublicKeyMetadataSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe('The name of the IAM user associated with the SSH public key.'),
  ),
  SSHPublicKeyId: type(PublicKeyIdTypeSchema).and(
    type('unknown').describe('The unique identifier for the SSH public key.'),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status of the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
    ),
  ),
  UploadDate: type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the SSH public key was uploaded.',
    ),
  ),
}).describe(
  "<p>Contains information about an SSH public key, without the key's body or fingerprint.</p> <p>This data type is used as a response element in the <a>ListSSHPublicKeys</a> operation.</p>",
)

export type SSHPublicKeyMetadata = typeof SSHPublicKeyMetadataSchema.infer

export const SSHPublicKeyListTypeSchema = type(SSHPublicKeyMetadataSchema).array()

export type SSHPublicKeyListType = typeof SSHPublicKeyListTypeSchema.infer

export const ListSSHPublicKeysResponseSchema = type({
  'SSHPublicKeys?': type(SSHPublicKeyListTypeSchema).and(
    type('unknown').describe('A list of the SSH public keys assigned to IAM user.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListSSHPublicKeys</a> request.')

export type ListSSHPublicKeysResponse = typeof ListSSHPublicKeysResponseSchema.infer

export const ListServerCertificateTagsResponseSchema = type({
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that are currently attached to the IAM server certificate. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListServerCertificateTagsResponse = typeof ListServerCertificateTagsResponseSchema.infer

export const ServerCertificateMetadataListTypeSchema = type(ServerCertificateMetadataSchema).array()

export type ServerCertificateMetadataListType = typeof ServerCertificateMetadataListTypeSchema.infer

export const ListServerCertificatesResponseSchema = type({
  ServerCertificateMetadataList: type(ServerCertificateMetadataListTypeSchema).and(
    type('unknown').describe('A list of server certificates.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListServerCertificates</a> request. ')

export type ListServerCertificatesResponse = typeof ListServerCertificatesResponseSchema.infer

export const ServiceSpecificCredentialMetadataSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      'The name of the IAM user associated with the service-specific credential.',
    ),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status of the service-specific credential. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
    ),
  ),
  ServiceUserName: type(ServiceUserNameSchema).and(
    type('unknown').describe('The generated user name for the service-specific credential.'),
  ),
  CreateDate: type(DateTypeSchema).and(
    type('unknown').describe(
      'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the service-specific credential were created.',
    ),
  ),
  ServiceSpecificCredentialId: type(ServiceSpecificCredentialIdSchema).and(
    type('unknown').describe('The unique identifier for the service-specific credential.'),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe(
      'The name of the service associated with the service-specific credential.',
    ),
  ),
}).describe('Contains additional details about a service-specific credential.')

export type ServiceSpecificCredentialMetadata = typeof ServiceSpecificCredentialMetadataSchema.infer

export const ServiceSpecificCredentialsListTypeSchema = type(
  ServiceSpecificCredentialMetadataSchema,
).array()

export type ServiceSpecificCredentialsListType =
  typeof ServiceSpecificCredentialsListTypeSchema.infer

export const ListServiceSpecificCredentialsResponseSchema = type({
  'ServiceSpecificCredentials?': type(ServiceSpecificCredentialsListTypeSchema).and(
    type('unknown').describe(
      'A list of structures that each contain details about a service-specific credential.',
    ),
  ),
})

export type ListServiceSpecificCredentialsResponse =
  typeof ListServiceSpecificCredentialsResponseSchema.infer

export const CertificateIdTypeSchema = type('string')
  .and(/[\w]+/)
  .narrow((data, ctx) => [...data].length >= 24 || ctx.mustBe('at least 24 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CertificateIdType = typeof CertificateIdTypeSchema.infer

export const SigningCertificateSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe('The name of the user the signing certificate is associated with.'),
  ),
  CertificateId: type(CertificateIdTypeSchema).and(
    type('unknown').describe('The ID for the signing certificate.'),
  ),
  CertificateBody: type(CertificateBodyTypeSchema).and(
    type('unknown').describe('The contents of the signing certificate.'),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status of the signing certificate. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
    ),
  ),
  'UploadDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the signing certificate was uploaded.'),
  ),
}).describe(
  '<p>Contains information about an X.509 signing certificate.</p> <p>This data type is used as a response element in the <a>UploadSigningCertificate</a> and <a>ListSigningCertificates</a> operations. </p>',
)

export type SigningCertificate = typeof SigningCertificateSchema.infer

export const CertificateListTypeSchema = type(SigningCertificateSchema)
  .array()
  .describe(
    '<p>Contains a list of signing certificates.</p> <p>This data type is used as a response element in the <a>ListSigningCertificates</a> operation.</p>',
  )

export type CertificateListType = typeof CertificateListTypeSchema.infer

export const ListSigningCertificatesResponseSchema = type({
  Certificates: type(CertificateListTypeSchema).and(
    type('unknown').describe("A list of the user's signing certificate information."),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListSigningCertificates</a> request. ')

export type ListSigningCertificatesResponse = typeof ListSigningCertificatesResponseSchema.infer

export const ListUserPoliciesResponseSchema = type({
  PolicyNames: type(PolicyNameListTypeSchema).and(
    type('unknown').describe('A list of policy names.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListUserPolicies</a> request. ')

export type ListUserPoliciesResponse = typeof ListUserPoliciesResponseSchema.infer

export const ListUserTagsResponseSchema = type({
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that are currently attached to the user. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListUserTagsResponse = typeof ListUserTagsResponseSchema.infer

export const ListUsersResponseSchema = type({
  Users: type(UserListTypeSchema).and(type('unknown').describe('A list of users.')),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListUsers</a> request. ')

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const VirtualMFADeviceListTypeSchema = type(VirtualMFADeviceSchema).array()

export type VirtualMFADeviceListType = typeof VirtualMFADeviceListTypeSchema.infer

export const ListVirtualMFADevicesResponseSchema = type({
  VirtualMFADevices: type(VirtualMFADeviceListTypeSchema).and(
    type('unknown').describe(
      ' The list of virtual MFA devices in the current account that match the <code>AssignmentStatus</code> value that was passed in the request.',
    ),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe('Contains the response to a successful <a>ListVirtualMFADevices</a> request. ')

export type ListVirtualMFADevicesResponse = typeof ListVirtualMFADevicesResponseSchema.infer

export const ResetServiceSpecificCredentialResponseSchema = type({
  'ServiceSpecificCredential?': type(ServiceSpecificCredentialSchema).and(
    type('unknown').describe(
      '<p>A structure with details about the updated service-specific credential, including the new password.</p> <important> <p>This is the <b>only</b> time that you can access the password. You cannot recover the password later, but you can reset it again.</p> </important>',
    ),
  ),
})

export type ResetServiceSpecificCredentialResponse =
  typeof ResetServiceSpecificCredentialResponseSchema.infer

export const ActionNameTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ActionNameType = typeof ActionNameTypeSchema.infer

export const ResourceNameTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceNameType = typeof ResourceNameTypeSchema.infer

export const PolicyEvaluationDecisionTypeSchema = type(
  "'allowed' | 'explicitDeny' | 'implicitDeny'",
)

export type PolicyEvaluationDecisionType = typeof PolicyEvaluationDecisionTypeSchema.infer

export const PolicyIdentifierTypeSchema = type('string')

export type PolicyIdentifierType = typeof PolicyIdentifierTypeSchema.infer

export const PolicySourceTypeSchema = type(
  "'user' | 'group' | 'role' | 'aws-managed' | 'user-managed' | 'resource' | 'none'",
)

export type PolicySourceType = typeof PolicySourceTypeSchema.infer

export const LineNumberSchema = type('number.integer')

export type LineNumber = typeof LineNumberSchema.infer

export const ColumnNumberSchema = type('number.integer')

export type ColumnNumber = typeof ColumnNumberSchema.infer

export const PositionSchema = type({
  'Line?': type(LineNumberSchema).and(
    type('unknown').describe('The line containing the specified position in the document.'),
  ),
  'Column?': type(ColumnNumberSchema).and(
    type('unknown').describe(
      'The column in the line containing the specified position in the document.',
    ),
  ),
}).describe(
  '<p>Contains the row and column of a location of a <code>Statement</code> element in a policy document.</p> <p>This data type is used as a member of the <code> <a>Statement</a> </code> type.</p>',
)

export type Position = typeof PositionSchema.infer

export const StatementSchema = type({
  'SourcePolicyId?': type(PolicyIdentifierTypeSchema).and(
    type('unknown').describe('The identifier of the policy that was provided as an input.'),
  ),
  'SourcePolicyType?': type(PolicySourceTypeSchema).and(
    type('unknown').describe('The type of the policy.'),
  ),
  'StartPosition?': type(PositionSchema).and(
    type('unknown').describe(
      'The row and column of the beginning of the <code>Statement</code> in an IAM policy.',
    ),
  ),
  'EndPosition?': type(PositionSchema).and(
    type('unknown').describe(
      'The row and column of the end of a <code>Statement</code> in an IAM policy.',
    ),
  ),
}).describe(
  '<p>Contains a reference to a <code>Statement</code> element in a policy document that determines the result of the simulation.</p> <p>This data type is used by the <code>MatchedStatements</code> member of the <code> <a>EvaluationResult</a> </code> type.</p>',
)

export type Statement = typeof StatementSchema.infer

export const StatementListTypeSchema = type(StatementSchema).array()

export type StatementListType = typeof StatementListTypeSchema.infer

export const OrganizationsDecisionDetailSchema = type({
  'AllowedByOrganizations?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "Specifies whether the simulated operation is allowed by the Organizations service control policies that impact the simulated user's account.",
    ),
  ),
}).describe('Contains information about the effect that Organizations has on a policy simulation.')

export type OrganizationsDecisionDetail = typeof OrganizationsDecisionDetailSchema.infer

export const PermissionsBoundaryDecisionDetailSchema = type({
  'AllowedByPermissionsBoundary?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether an action is allowed by a permissions boundary that is applied to an IAM entity (user or role). A value of <code>true</code> means that the permissions boundary does not deny the action. This means that the policy includes an <code>Allow</code> statement that matches the request. In this case, if an identity-based policy also allows the action, the request is allowed. A value of <code>false</code> means that either the requested action is not allowed (implicitly denied) or that the action is explicitly denied by the permissions boundary. In both of these cases, the action is not allowed, regardless of the identity-based policy.',
    ),
  ),
}).describe(
  'Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM entity.',
)

export type PermissionsBoundaryDecisionDetail = typeof PermissionsBoundaryDecisionDetailSchema.infer

export const EvalDecisionDetailsTypeSchema = type({
  '[string]': PolicyEvaluationDecisionTypeSchema,
})

export type EvalDecisionDetailsType = typeof EvalDecisionDetailsTypeSchema.infer

export const ResourceSpecificResultSchema = type({
  EvalResourceName: type(ResourceNameTypeSchema).and(
    type('unknown').describe(
      'The name of the simulated resource, in Amazon Resource Name (ARN) format.',
    ),
  ),
  EvalResourceDecision: type(PolicyEvaluationDecisionTypeSchema).and(
    type('unknown').describe(
      'The result of the simulation of the simulated API operation on the resource specified in <code>EvalResourceName</code>.',
    ),
  ),
  'MatchedStatements?': type(StatementListTypeSchema).and(
    type('unknown').describe(
      'A list of the statements in the input policies that determine the result for this part of the simulation. Remember that even if multiple statements allow the operation on the resource, if <i>any</i> statement denies that operation, then the explicit deny overrides any allow. In addition, the deny statement is the only entry included in the result.',
    ),
  ),
  'MissingContextValues?': type(ContextKeyNamesResultListTypeSchema).and(
    type('unknown').describe(
      'A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This list is used when a list of ARNs is included in the <code>ResourceArns</code> parameter instead of "*". If you do not specify individual resources, by setting <code>ResourceArns</code> to "*" or by not including the <code>ResourceArns</code> parameter, then any missing context values are instead included under the <code>EvaluationResults</code> section. To discover the context keys used by a set of policies, you can call <a>GetContextKeysForCustomPolicy</a> or <a>GetContextKeysForPrincipalPolicy</a>.',
    ),
  ),
  'EvalDecisionDetails?': type(EvalDecisionDetailsTypeSchema).and(
    type('unknown').describe(
      'Additional details about the results of the evaluation decision on a single resource. This parameter is returned only for cross-account simulations. This parameter explains how each policy type contributes to the resource-specific evaluation decision.',
    ),
  ),
  'PermissionsBoundaryDecisionDetail?': type(PermissionsBoundaryDecisionDetailSchema).and(
    type('unknown').describe(
      'Contains information about the effect that a permissions boundary has on a policy simulation when that boundary is applied to an IAM entity.',
    ),
  ),
}).describe(
  '<p>Contains the result of the simulation of a single API operation call on a single resource.</p> <p>This data type is used by a member of the <a>EvaluationResult</a> data type.</p>',
)

export type ResourceSpecificResult = typeof ResourceSpecificResultSchema.infer

export const ResourceSpecificResultListTypeSchema = type(ResourceSpecificResultSchema).array()

export type ResourceSpecificResultListType = typeof ResourceSpecificResultListTypeSchema.infer

export const EvaluationResultSchema = type({
  EvalActionName: type(ActionNameTypeSchema).and(
    type('unknown').describe('The name of the API operation tested on the indicated resource.'),
  ),
  'EvalResourceName?': type(ResourceNameTypeSchema).and(
    type('unknown').describe(
      'The ARN of the resource that the indicated API operation was tested on.',
    ),
  ),
  EvalDecision: type(PolicyEvaluationDecisionTypeSchema).and(
    type('unknown').describe('The result of the simulation.'),
  ),
  'MatchedStatements?': type(StatementListTypeSchema).and(
    type('unknown').describe(
      'A list of the statements in the input policies that determine the result for this scenario. Remember that even if multiple statements allow the operation on the resource, if only one statement denies that operation, then the explicit deny overrides any allow. In addition, the deny statement is the only entry included in the result.',
    ),
  ),
  'MissingContextValues?': type(ContextKeyNamesResultListTypeSchema).and(
    type('unknown').describe(
      'A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This list is used when the resource in a simulation is "*", either explicitly, or when the <code>ResourceArns</code> parameter blank. If you include a list of resources, then any missing context values are instead included under the <code>ResourceSpecificResults</code> section. To discover the context keys used by a set of policies, you can call <a>GetContextKeysForCustomPolicy</a> or <a>GetContextKeysForPrincipalPolicy</a>.',
    ),
  ),
  'OrganizationsDecisionDetail?': type(OrganizationsDecisionDetailSchema).and(
    type('unknown').describe(
      "A structure that details how Organizations and its service control policies affect the results of the simulation. Only applies if the simulated user's account is part of an organization.",
    ),
  ),
  'PermissionsBoundaryDecisionDetail?': type(PermissionsBoundaryDecisionDetailSchema).and(
    type('unknown').describe(
      'Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM entity.',
    ),
  ),
  'EvalDecisionDetails?': type(EvalDecisionDetailsTypeSchema).and(
    type('unknown').describe(
      '<p>Additional details about the results of the cross-account evaluation decision. This parameter is populated for only cross-account simulations. It contains a brief summary of how each policy type contributes to the final evaluation decision.</p> <p>If the simulation evaluates policies within the same account and includes a resource ARN, then the parameter is present but the response is empty. If the simulation evaluates policies within the same account and specifies all resources (<code>*</code>), then the parameter is not returned.</p> <p>When you make a cross-account request, Amazon Web Services evaluates the request in the trusting account and the trusted account. The request is allowed only if both evaluations return <code>true</code>. For more information about how policies are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#policy-eval-basics">Evaluating policies within a single account</a>.</p> <p>If an Organizations SCP included in the evaluation denies access, the simulation ends. In this case, policy evaluation does not proceed any further and this parameter is not returned.</p>',
    ),
  ),
  'ResourceSpecificResults?': type(ResourceSpecificResultListTypeSchema).and(
    type('unknown').describe(
      'The individual results of the simulation of the API operation specified in EvalActionName on each resource.',
    ),
  ),
}).describe(
  '<p>Contains the results of a simulation.</p> <p>This data type is used by the return parameter of <code> <a>SimulateCustomPolicy</a> </code> and <code> <a>SimulatePrincipalPolicy</a> </code>.</p>',
)

export type EvaluationResult = typeof EvaluationResultSchema.infer

export const EvaluationResultsListTypeSchema = type(EvaluationResultSchema).array()

export type EvaluationResultsListType = typeof EvaluationResultsListTypeSchema.infer

export const SimulatePolicyResponseSchema = type({
  'EvaluationResults?': type(EvaluationResultsListTypeSchema).and(
    type('unknown').describe('The results of the simulation.'),
  ),
  'IsTruncated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
    ),
  ),
  'Marker?': type(ResponseMarkerTypeSchema).and(
    type('unknown').describe(
      'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
    ),
  ),
}).describe(
  'Contains the response to a successful <a>SimulatePrincipalPolicy</a> or <a>SimulateCustomPolicy</a> request.',
)

export type SimulatePolicyResponse = typeof SimulatePolicyResponseSchema.infer

export const ContextKeyValueTypeSchema = type('string')

export type ContextKeyValueType = typeof ContextKeyValueTypeSchema.infer

export const ContextKeyValueListTypeSchema = type(ContextKeyValueTypeSchema).array()

export type ContextKeyValueListType = typeof ContextKeyValueListTypeSchema.infer

export const ContextKeyTypeEnumSchema = type(
  "'string' | 'stringList' | 'numeric' | 'numericList' | 'boolean' | 'booleanList' | 'ip' | 'ipList' | 'binary' | 'binaryList' | 'date' | 'dateList'",
)

export type ContextKeyTypeEnum = typeof ContextKeyTypeEnumSchema.infer

export const ContextEntrySchema = type({
  'ContextKeyName?': type(ContextKeyNameTypeSchema).and(
    type('unknown').describe(
      'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
    ),
  ),
  'ContextKeyValues?': type(ContextKeyValueListTypeSchema).and(
    type('unknown').describe(
      'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
    ),
  ),
  'ContextKeyType?': type(ContextKeyTypeEnumSchema).and(
    type('unknown').describe(
      'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
    ),
  ),
}).describe(
  '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
)

export type ContextEntry = typeof ContextEntrySchema.infer

export const PolicyEvaluationExceptionSchema = type('unknown')

export type PolicyEvaluationException = typeof PolicyEvaluationExceptionSchema.infer

export const UpdateRoleResponseSchema = type({})

export type UpdateRoleResponse = typeof UpdateRoleResponseSchema.infer

export const UpdateRoleDescriptionResponseSchema = type({
  'Role?': type(RoleSchema).and(
    type('unknown').describe('A structure that contains details about the modified role.'),
  ),
})

export type UpdateRoleDescriptionResponse = typeof UpdateRoleDescriptionResponseSchema.infer

export const UpdateSAMLProviderResponseSchema = type({
  'SAMLProviderArn?': type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SAML provider that was updated.',
    ),
  ),
}).describe('Contains the response to a successful <a>UpdateSAMLProvider</a> request. ')

export type UpdateSAMLProviderResponse = typeof UpdateSAMLProviderResponseSchema.infer

export const UploadSSHPublicKeyResponseSchema = type({
  'SSHPublicKey?': type(SSHPublicKeySchema).and(
    type('unknown').describe('Contains information about the SSH public key.'),
  ),
}).describe('Contains the response to a successful <a>UploadSSHPublicKey</a> request.')

export type UploadSSHPublicKeyResponse = typeof UploadSSHPublicKeyResponseSchema.infer

export const InvalidPublicKeyExceptionSchema = type('unknown')

export type InvalidPublicKeyException = typeof InvalidPublicKeyExceptionSchema.infer

export const DuplicateSSHPublicKeyExceptionSchema = type('unknown')

export type DuplicateSSHPublicKeyException = typeof DuplicateSSHPublicKeyExceptionSchema.infer

export const UploadServerCertificateResponseSchema = type({
  'ServerCertificateMetadata?': type(ServerCertificateMetadataSchema).and(
    type('unknown').describe(
      'The meta information of the uploaded server certificate without its certificate body, certificate chain, and private key.',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'A list of tags that are attached to the new IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe('Contains the response to a successful <a>UploadServerCertificate</a> request. ')

export type UploadServerCertificateResponse = typeof UploadServerCertificateResponseSchema.infer

export const MalformedCertificateExceptionSchema = type('unknown')

export type MalformedCertificateException = typeof MalformedCertificateExceptionSchema.infer

export const KeyPairMismatchExceptionSchema = type('unknown')

export type KeyPairMismatchException = typeof KeyPairMismatchExceptionSchema.infer

export const UploadSigningCertificateResponseSchema = type({
  Certificate: type(SigningCertificateSchema).and(
    type('unknown').describe('Information about the certificate.'),
  ),
}).describe('Contains the response to a successful <a>UploadSigningCertificate</a> request. ')

export type UploadSigningCertificateResponse = typeof UploadSigningCertificateResponseSchema.infer

export const InvalidCertificateExceptionSchema = type('unknown')

export type InvalidCertificateException = typeof InvalidCertificateExceptionSchema.infer

export const DuplicateCertificateExceptionSchema = type('unknown')

export type DuplicateCertificateException = typeof DuplicateCertificateExceptionSchema.infer

export const ActionNameListTypeSchema = type(ActionNameTypeSchema).array()

export type ActionNameListType = typeof ActionNameListTypeSchema.infer

export const AddClientIDToOpenIDConnectProviderRequestSchema = type({
  OpenIDConnectProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM OpenID Connect (OIDC) provider resource to add the client ID to. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.',
    ),
  ),
  ClientID: type(ClientIDTypeSchema).and(
    type('unknown').describe(
      'The client ID (also known as audience) to add to the IAM OpenID Connect provider resource.',
    ),
  ),
})

export type AddClientIDToOpenIDConnectProviderRequest =
  typeof AddClientIDToOpenIDConnectProviderRequestSchema.infer

export const AddRoleToInstanceProfileRequestSchema = type({
  InstanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the instance profile to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the role to add.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type AddRoleToInstanceProfileRequest = typeof AddRoleToInstanceProfileRequestSchema.infer

export const AddUserToGroupRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the group to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user to add.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type AddUserToGroupRequest = typeof AddUserToGroupRequestSchema.infer

export const AttachGroupPolicyRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) of the group to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type AttachGroupPolicyRequest = typeof AttachGroupPolicyRequestSchema.infer

export const AttachRolePolicyRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) of the role to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type AttachRolePolicyRequest = typeof AttachRolePolicyRequestSchema.infer

export const AttachUserPolicyRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) of the IAM user to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type AttachUserPolicyRequest = typeof AttachUserPolicyRequestSchema.infer

export const CertificationKeyTypeSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CertificationKeyType = typeof CertificationKeyTypeSchema.infer

export const PasswordTypeSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PasswordType = typeof PasswordTypeSchema.infer

export const ChangePasswordRequestSchema = type({
  OldPassword: type(PasswordTypeSchema).and(
    type('unknown').describe("The IAM user's current password."),
  ),
  NewPassword: type(PasswordTypeSchema).and(
    type('unknown').describe(
      '<p>The new password. The new password must conform to the Amazon Web Services account\'s password policy, if one exists.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of characters. That string can include almost any printable ASCII character from the space (<code>\\u0020</code>) through the end of the ASCII character range (<code>\\u00FF</code>). You can also include the tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>) characters. Any of these characters are valid in a password. However, many tools, such as the Amazon Web Services Management Console, might restrict the ability to type certain characters because they have special meaning within that tool.</p>',
    ),
  ),
})

export type ChangePasswordRequest = typeof ChangePasswordRequestSchema.infer

export const ContextEntryListTypeSchema = type(ContextEntrySchema).array()

export type ContextEntryListType = typeof ContextEntryListTypeSchema.infer

export const CreateAccessKeyRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user that the new key will belong to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type CreateAccessKeyRequest = typeof CreateAccessKeyRequestSchema.infer

export const CreateAccountAliasRequestSchema = type({
  AccountAlias: type(AccountAliasTypeSchema).and(
    type('unknown').describe(
      '<p>The account alias to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with a dash, nor can you have two dashes in a row.</p>',
    ),
  ),
})

export type CreateAccountAliasRequest = typeof CreateAccountAliasRequestSchema.infer

export const CreateGroupRequestSchema = type({
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p> The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the group to create. Do not include the path in this value.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
    ),
  ),
})

export type CreateGroupRequest = typeof CreateGroupRequestSchema.infer

export const CreateInstanceProfileRequestSchema = type({
  InstanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the instance profile to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p> The path to the instance profile. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the newly created IAM instance profile. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
    ),
  ),
})

export type CreateInstanceProfileRequest = typeof CreateInstanceProfileRequestSchema.infer

export const CreateLoginProfileRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user to create a password for. The user must already exist.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  Password: type(PasswordTypeSchema).and(
    type('unknown').describe(
      '<p>The new password for the user.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of characters. That string can include almost any printable ASCII character from the space (<code>\\u0020</code>) through the end of the ASCII character range (<code>\\u00FF</code>). You can also include the tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>) characters. Any of these characters are valid in a password. However, many tools, such as the Amazon Web Services Management Console, might restrict the ability to type certain characters because they have special meaning within that tool.</p>',
    ),
  ),
  'PasswordResetRequired?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the user is required to set a new password on next sign-in.',
    ),
  ),
})

export type CreateLoginProfileRequest = typeof CreateLoginProfileRequestSchema.infer

export const CreateOpenIDConnectProviderRequestSchema = type({
  Url: type(OpenIDConnectProviderUrlTypeSchema).and(
    type('unknown').describe(
      "<p>The URL of the identity provider. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OpenID Connect ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. The URL should not contain a port number. </p> <p>You cannot register the same provider multiple times in a single Amazon Web Services account. If you try to submit a URL that has already been used for an OpenID Connect provider in the Amazon Web Services account, you will get an error.</p>",
    ),
  ),
  'ClientIDList?': type(ClientIDListTypeSchema).and(
    type('unknown').describe(
      "<p>Provides a list of client IDs, also known as audiences. When a mobile or web app registers with an OpenID Connect provider, they establish a value that identifies the application. This is the value that's sent as the <code>client_id</code> parameter on OAuth requests.</p> <p>You can register multiple client IDs with the same provider. For example, you might have multiple applications that use the same OIDC provider. You cannot register more than 100 client IDs with a single IAM OIDC provider.</p> <p>There is no defined format for a client ID. The <code>CreateOpenIDConnectProviderRequest</code> operation accepts client IDs up to 255 characters long.</p>",
    ),
  ),
  ThumbprintList: type(ThumbprintListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of server certificate thumbprints for the OpenID Connect (OIDC) identity provider\'s server certificates. Typically this list includes only one entry. However, IAM lets you have up to five thumbprints for an OIDC provider. This lets you maintain multiple thumbprints if the identity provider is rotating certificates.</p> <p>The server certificate thumbprint is the hex-encoded SHA-1 hash value of the X.509 certificate used by the domain where the OpenID Connect provider makes its keys available. It is always a 40-character string.</p> <p>You must provide at least one thumbprint when creating an IAM OIDC provider. For example, assume that the OIDC provider is <code>server.example.com</code> and the provider stores its keys at https://keys.server.example.com/openid-connect. In that case, the thumbprint string would be the hex-encoded SHA-1 hash value of the certificate used by <code>https://keys.server.example.com.</code> </p> <p>For more information about obtaining the OIDC provider thumbprint, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/identity-providers-oidc-obtain-thumbprint.html">Obtaining the thumbprint for an OpenID Connect provider</a> in the <i>IAM user Guide</i>.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the new IAM OpenID Connect (OIDC) provider. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
    ),
  ),
})

export type CreateOpenIDConnectProviderRequest =
  typeof CreateOpenIDConnectProviderRequestSchema.infer

export const CreatePolicyRequestSchema = type({
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The friendly name of the policy.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
    ),
  ),
  'Path?': type(PolicyPathTypeSchema).and(
    type('unknown').describe(
      '<p>The path for the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p>You cannot use an asterisk (*) in the path name.</p> </note>',
    ),
  ),
  PolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The JSON policy document that you want to use as the content for the new policy.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>To learn more about JSON policy grammar, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html">Grammar of the IAM JSON policy language</a> in the <i>IAM User Guide</i>. </p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
  'Description?': type(PolicyDescriptionTypeSchema).and(
    type('unknown').describe(
      '<p>A friendly description of the policy.</p> <p>Typically used to store information about the permissions defined in the policy. For example, "Grants access to production DynamoDB tables."</p> <p>The policy description is immutable. After a value is assigned, it cannot be changed.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the new IAM customer managed policy. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
    ),
  ),
})

export type CreatePolicyRequest = typeof CreatePolicyRequestSchema.infer

export const CreatePolicyVersionRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy to which you want to add a new version.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  PolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The JSON policy document that you want to use as the content for this new version of the policy.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
  'SetAsDefault?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to set this version as the policy\'s default version.</p> <p>When this parameter is <code>true</code>, the new policy version becomes the operative version. That is, it becomes the version that is in effect for the IAM users, groups, and roles that the policy is attached to.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
})

export type CreatePolicyVersionRequest = typeof CreatePolicyVersionRequestSchema.infer

export const CreateRoleRequestSchema = type({
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p> The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the role to create.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  AssumeRolePolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The trust relationship policy document that grants an entity permission to assume the role.</p> <p>In IAM, you must provide a JSON policy that has been converted to a string. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <p> Upon success, the response includes the same trust policy in JSON format.</p>',
    ),
  ),
  'Description?': type(RoleDescriptionTypeSchema).and(
    type('unknown').describe('A description of the role.'),
  ),
  'MaxSessionDuration?': type(RoleMaxSessionDurationTypeSchema).and(
    type('unknown').describe(
      '<p>The maximum session duration (in seconds) that you want to set for the specified role. If you do not specify a value for this setting, the default value of one hour is applied. This setting can have a value from 1 hour to 12 hours.</p> <p>Anyone who assumes the role from the CLI or API can use the <code>DurationSeconds</code> API parameter or the <code>duration-seconds</code> CLI parameter to request a longer session. The <code>MaxSessionDuration</code> setting determines the maximum duration that can be requested using the <code>DurationSeconds</code> parameter. If users don\'t specify a value for the <code>DurationSeconds</code> parameter, their security credentials are valid for one hour by default. This applies when you use the <code>AssumeRole*</code> API operations or the <code>assume-role*</code> CLI operations but does not apply when you use those operations to create a console URL. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM roles</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'PermissionsBoundary?': type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the managed policy that is used to set the permissions boundary for the role.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the new role. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
    ),
  ),
})

export type CreateRoleRequest = typeof CreateRoleRequestSchema.infer

export const SAMLProviderNameTypeSchema = type('string')
  .and(/[\w._-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SAMLProviderNameType = typeof SAMLProviderNameTypeSchema.infer

export const CreateSAMLProviderRequestSchema = type({
  SAMLMetadataDocument: type(SAMLMetadataDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>An XML document generated by an identity provider (IdP) that supports SAML 2.0. The document includes the issuer\'s name, expiration information, and keys that can be used to validate the SAML authentication response (assertions) that are received from the IdP. You must generate the metadata document using the identity management software that is used as your organization\'s IdP.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html">About SAML 2.0-based federation</a> in the <i>IAM User Guide</i> </p>',
    ),
  ),
  Name: type(SAMLProviderNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the provider to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the new IAM SAML provider. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
    ),
  ),
})

export type CreateSAMLProviderRequest = typeof CreateSAMLProviderRequestSchema.infer

export const CustomSuffixTypeSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CustomSuffixType = typeof CustomSuffixTypeSchema.infer

export const CreateServiceLinkedRoleRequestSchema = type({
  AWSServiceName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The service principal for the Amazon Web Services service to which this role is attached. You use a string similar to a URL but without the http:// in front. For example: <code>elasticbeanstalk.amazonaws.com</code>. </p> <p>Service principals are unique and case-sensitive. To find the exact service principal for your service-linked role, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-services-that-work-with-iam.html">Amazon Web Services services that work with IAM</a> in the <i>IAM User Guide</i>. Look for the services that have <b>Yes </b>in the <b>Service-Linked Role</b> column. Choose the <b>Yes</b> link to view the service-linked role documentation for that service.</p>',
    ),
  ),
  'Description?': type(RoleDescriptionTypeSchema).and(
    type('unknown').describe('The description of the role.'),
  ),
  'CustomSuffix?': type(CustomSuffixTypeSchema).and(
    type('unknown').describe(
      '<p/> <p>A string that you provide, which is combined with the service-provided prefix to form the complete role name. If you make multiple requests for the same service, then you must supply a different <code>CustomSuffix</code> for each request. Otherwise the request fails with a duplicate role name error. For example, you could add <code>-1</code> or <code>-debug</code> to the suffix.</p> <p>Some services do not support the <code>CustomSuffix</code> parameter. If you provide an optional suffix and the operation fails, try the operation again without the suffix.</p>',
    ),
  ),
})

export type CreateServiceLinkedRoleRequest = typeof CreateServiceLinkedRoleRequestSchema.infer

export const CreateServiceSpecificCredentialRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user that is to be associated with the credentials. The new service-specific credentials have the same permissions as the associated user except that they can be used only to access the specified service.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services service that is to be associated with the credentials. The service you specify here is the only service that can be accessed using these credentials.',
    ),
  ),
})

export type CreateServiceSpecificCredentialRequest =
  typeof CreateServiceSpecificCredentialRequestSchema.infer

export const CreateUserRequestSchema = type({
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p> The path for the user name. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user to create.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
    ),
  ),
  'PermissionsBoundary?': type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the managed policy that is used to set the permissions boundary for the user.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the new user. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
    ),
  ),
})

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const VirtualMFADeviceNameSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type VirtualMFADeviceName = typeof VirtualMFADeviceNameSchema.infer

export const CreateVirtualMFADeviceRequestSchema = type({
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p> The path for the virtual MFA device. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  VirtualMFADeviceName: type(VirtualMFADeviceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the virtual MFA device, which must be unique. Use with path to uniquely identify a virtual MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the new IAM virtual MFA device. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
    ),
  ),
})

export type CreateVirtualMFADeviceRequest = typeof CreateVirtualMFADeviceRequestSchema.infer

export const DeactivateMFADeviceRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user whose MFA device you want to deactivate.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
    ),
  ),
})

export type DeactivateMFADeviceRequest = typeof DeactivateMFADeviceRequestSchema.infer

export const DeleteAccessKeyRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user whose access key pair you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  AccessKeyId: type(AccessKeyIdTypeSchema).and(
    type('unknown').describe(
      '<p>The access key ID for the access key ID and secret access key you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
})

export type DeleteAccessKeyRequest = typeof DeleteAccessKeyRequestSchema.infer

export const DeleteAccountAliasRequestSchema = type({
  AccountAlias: type(AccountAliasTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the account alias to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with a dash, nor can you have two dashes in a row.</p>',
    ),
  ),
})

export type DeleteAccountAliasRequest = typeof DeleteAccountAliasRequestSchema.infer

export const DeleteGroupPolicyRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) identifying the group that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name identifying the policy document to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type DeleteGroupPolicyRequest = typeof DeleteGroupPolicyRequestSchema.infer

export const DeleteGroupRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM group to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type DeleteGroupRequest = typeof DeleteGroupRequestSchema.infer

export const DeleteInstanceProfileRequestSchema = type({
  InstanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the instance profile to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type DeleteInstanceProfileRequest = typeof DeleteInstanceProfileRequestSchema.infer

export const DeleteLoginProfileRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user whose password you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type DeleteLoginProfileRequest = typeof DeleteLoginProfileRequestSchema.infer

export const DeleteOpenIDConnectProviderRequestSchema = type({
  OpenIDConnectProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM OpenID Connect provider resource object to delete. You can get a list of OpenID Connect provider resource ARNs by using the <a>ListOpenIDConnectProviders</a> operation.',
    ),
  ),
})

export type DeleteOpenIDConnectProviderRequest =
  typeof DeleteOpenIDConnectProviderRequestSchema.infer

export const DeletePolicyRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy you want to delete.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type DeletePolicyRequest = typeof DeletePolicyRequestSchema.infer

export const DeletePolicyVersionRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy from which you want to delete a version.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  VersionId: type(PolicyVersionIdTypeSchema).and(
    type('unknown').describe(
      '<p>The policy version to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consists of the lowercase letter \'v\' followed by one or two digits, and optionally followed by a period \'.\' and a string of letters and digits.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
})

export type DeletePolicyVersionRequest = typeof DeletePolicyVersionRequestSchema.infer

export const DeleteRolePermissionsBoundaryRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      'The name (friendly name, not ARN) of the IAM role from which you want to remove the permissions boundary.',
    ),
  ),
})

export type DeleteRolePermissionsBoundaryRequest =
  typeof DeleteRolePermissionsBoundaryRequestSchema.infer

export const DeleteRolePolicyRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) identifying the role that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the inline policy to delete from the specified IAM role.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type DeleteRolePolicyRequest = typeof DeleteRolePolicyRequestSchema.infer

export const DeleteRoleRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the role to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type DeleteRoleRequest = typeof DeleteRoleRequestSchema.infer

export const DeleteSAMLProviderRequestSchema = type({
  SAMLProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the SAML provider to delete.'),
  ),
})

export type DeleteSAMLProviderRequest = typeof DeleteSAMLProviderRequestSchema.infer

export const DeleteSSHPublicKeyRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  SSHPublicKeyId: type(PublicKeyIdTypeSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
})

export type DeleteSSHPublicKeyRequest = typeof DeleteSSHPublicKeyRequestSchema.infer

export const DeleteServerCertificateRequestSchema = type({
  ServerCertificateName: type(ServerCertificateNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the server certificate you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type DeleteServerCertificateRequest = typeof DeleteServerCertificateRequestSchema.infer

export const DeleteServiceLinkedRoleRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe('The name of the service-linked role to be deleted.'),
  ),
})

export type DeleteServiceLinkedRoleRequest = typeof DeleteServiceLinkedRoleRequestSchema.infer

export const DeleteServiceSpecificCredentialRequestSchema = type({
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user associated with the service-specific credential. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  ServiceSpecificCredentialId: type(ServiceSpecificCredentialIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the service-specific credential. You can get this value by calling <a>ListServiceSpecificCredentials</a>.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
})

export type DeleteServiceSpecificCredentialRequest =
  typeof DeleteServiceSpecificCredentialRequestSchema.infer

export const DeleteSigningCertificateRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user the signing certificate belongs to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  CertificateId: type(CertificateIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ID of the signing certificate to delete.</p> <p>The format of this parameter, as described by its <a href="http://wikipedia.org/wiki/regex">regex</a> pattern, is a string of characters that can be upper- or lower-cased letters or digits.</p>',
    ),
  ),
})

export type DeleteSigningCertificateRequest = typeof DeleteSigningCertificateRequestSchema.infer

export const DeleteUserPermissionsBoundaryRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      'The name (friendly name, not ARN) of the IAM user from which you want to remove the permissions boundary.',
    ),
  ),
})

export type DeleteUserPermissionsBoundaryRequest =
  typeof DeleteUserPermissionsBoundaryRequestSchema.infer

export const DeleteUserPolicyRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) identifying the user that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name identifying the policy document to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type DeleteUserPolicyRequest = typeof DeleteUserPolicyRequestSchema.infer

export const DeleteUserRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const DeleteVirtualMFADeviceRequestSchema = type({
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
    ),
  ),
})

export type DeleteVirtualMFADeviceRequest = typeof DeleteVirtualMFADeviceRequestSchema.infer

export const DetachGroupPolicyRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) of the IAM group to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type DetachGroupPolicyRequest = typeof DetachGroupPolicyRequestSchema.infer

export const DetachRolePolicyRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) of the IAM role to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type DetachRolePolicyRequest = typeof DetachRolePolicyRequestSchema.infer

export const DetachUserPolicyRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) of the IAM user to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type DetachUserPolicyRequest = typeof DetachUserPolicyRequestSchema.infer

export const AuthenticationCodeTypeSchema = type('string')
  .and(/[\d]+/)
  .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))

export type AuthenticationCodeType = typeof AuthenticationCodeTypeSchema.infer

export const EnableMFADeviceRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user for whom you want to enable the MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
    ),
  ),
  AuthenticationCode1: type(AuthenticationCodeTypeSchema).and(
    type('unknown').describe(
      '<p>An authentication code emitted by the device. </p> <p>The format for this parameter is a string of six digits.</p> <important> <p>Submit your request immediately after generating the authentication codes. If you generate the codes and then wait too long to submit the request, the MFA device successfully associates with the user but the MFA device becomes out of sync. This happens because time-based one-time passwords (TOTP) expire after a short period of time. If this happens, you can <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_sync.html">resync the device</a>.</p> </important>',
    ),
  ),
  AuthenticationCode2: type(AuthenticationCodeTypeSchema).and(
    type('unknown').describe(
      '<p>A subsequent authentication code emitted by the device.</p> <p>The format for this parameter is a string of six digits.</p> <important> <p>Submit your request immediately after generating the authentication codes. If you generate the codes and then wait too long to submit the request, the MFA device successfully associates with the user but the MFA device becomes out of sync. This happens because time-based one-time passwords (TOTP) expire after a short period of time. If this happens, you can <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_sync.html">resync the device</a>.</p> </important>',
    ),
  ),
})

export type EnableMFADeviceRequest = typeof EnableMFADeviceRequestSchema.infer

export const EvalDecisionSourceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EvalDecisionSourceType = typeof EvalDecisionSourceTypeSchema.infer

export const OrganizationsPolicyIdTypeSchema = type('string').and(/^p-[0-9a-zA-Z_]{8,128}$/)

export type OrganizationsPolicyIdType = typeof OrganizationsPolicyIdTypeSchema.infer

export const GenerateOrganizationsAccessReportRequestSchema = type({
  EntityPath: type(OrganizationsEntityPathTypeSchema).and(
    type('unknown').describe(
      'The path of the Organizations entity (root, OU, or account). You can build an entity path using the known structure of your organization. For example, assume that your account ID is <code>123456789012</code> and its parent OU ID is <code>ou-rge0-awsabcde</code>. The organization root ID is <code>r-f6g7h8i9j0example</code> and your organization ID is <code>o-a1b2c3d4e5</code>. Your entity path is <code>o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-rge0-awsabcde/123456789012</code>.',
    ),
  ),
  'OrganizationsPolicyId?': type(OrganizationsPolicyIdTypeSchema).and(
    type('unknown').describe(
      '<p>The identifier of the Organizations service control policy (SCP). This parameter is optional.</p> <p>This ID is used to generate information about when an account principal that is limited by the SCP attempted to access an Amazon Web Services service.</p>',
    ),
  ),
})

export type GenerateOrganizationsAccessReportRequest =
  typeof GenerateOrganizationsAccessReportRequestSchema.infer

export const GenerateServiceLastAccessedDetailsRequestSchema = type({
  Arn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The ARN of the IAM resource (user, group, role, or managed policy) used to generate information about when the resource was last used in an attempt to access an Amazon Web Services service.',
    ),
  ),
  'Granularity?': type(AccessAdvisorUsageGranularityTypeSchema).and(
    type('unknown').describe(
      "The level of detail that you want to generate. You can specify whether you want to generate information about the last attempt to access services or actions. If you specify service-level granularity, this operation generates only service data. If you specify action-level granularity, it generates service and action data. If you don't include this optional parameter, the operation generates service data.",
    ),
  ),
})

export type GenerateServiceLastAccessedDetailsRequest =
  typeof GenerateServiceLastAccessedDetailsRequestSchema.infer

export const GetAccessKeyLastUsedRequestSchema = type({
  AccessKeyId: type(AccessKeyIdTypeSchema).and(
    type('unknown').describe(
      '<p>The identifier of an access key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
})

export type GetAccessKeyLastUsedRequest = typeof GetAccessKeyLastUsedRequestSchema.infer

export const EntityListTypeSchema = type(EntityTypeSchema).array()

export type EntityListType = typeof EntityListTypeSchema.infer

export const MaxItemsTypeSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxItemsType = typeof MaxItemsTypeSchema.infer

export const GetAccountAuthorizationDetailsRequestSchema = type({
  'Filter?': type(EntityListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of entity types used to filter the results. Only the entities that match the types you specify are included in the output. Use the value <code>LocalManagedPolicy</code> to include customer managed policies.</p> <p>The format for this parameter is a comma-separated (if more than one) list of strings. Each string value in the list must be one of the valid values listed below.</p>',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
})

export type GetAccountAuthorizationDetailsRequest =
  typeof GetAccountAuthorizationDetailsRequestSchema.infer

export const SimulationPolicyListTypeSchema = type(PolicyDocumentTypeSchema).array()

export type SimulationPolicyListType = typeof SimulationPolicyListTypeSchema.infer

export const GetContextKeysForCustomPolicyRequestSchema = type({
  PolicyInputList: type(SimulationPolicyListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of policies for which you want the list of context keys referenced in those policies. Each document is specified as a string containing the complete, valid JSON text of an IAM policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
})

export type GetContextKeysForCustomPolicyRequest =
  typeof GetContextKeysForCustomPolicyRequestSchema.infer

export const GetContextKeysForPrincipalPolicyRequestSchema = type({
  PolicySourceArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of a user, group, or role whose policies contain the context keys that you want listed. If you specify a user, the list includes context keys that are found in all policies that are attached to the user. The list also includes all groups that the user is a member of. If you pick a group or a role, then it includes only those context keys that are found in policies attached to that entity. Note that all parameters are shown in unencoded form here for clarity, but must be URL encoded to be included as a part of a real HTML request.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  'PolicyInputList?': type(SimulationPolicyListTypeSchema).and(
    type('unknown').describe(
      '<p>An optional list of additional policies for which you want the list of context keys that are referenced.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
})

export type GetContextKeysForPrincipalPolicyRequest =
  typeof GetContextKeysForPrincipalPolicyRequestSchema.infer

export const GetGroupPolicyRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the group the policy is associated with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type GetGroupPolicyRequest = typeof GetGroupPolicyRequestSchema.infer

export const GetGroupRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the group.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type GetGroupRequest = typeof GetGroupRequestSchema.infer

export const GetInstanceProfileRequestSchema = type({
  InstanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the instance profile to get information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type GetInstanceProfileRequest = typeof GetInstanceProfileRequestSchema.infer

export const GetLoginProfileRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user whose login profile you want to retrieve.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type GetLoginProfileRequest = typeof GetLoginProfileRequestSchema.infer

export const GetMFADeviceRequestSchema = type({
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      'Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO security key <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html">ARNs</a>.',
    ),
  ),
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe('The friendly name identifying the user.'),
  ),
})

export type GetMFADeviceRequest = typeof GetMFADeviceRequestSchema.infer

export const GetOpenIDConnectProviderRequestSchema = type({
  OpenIDConnectProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the OIDC provider resource object in IAM to get information for. You can get a list of OIDC provider resource ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type GetOpenIDConnectProviderRequest = typeof GetOpenIDConnectProviderRequestSchema.infer

export const SortKeyTypeSchema = type(
  "'SERVICE_NAMESPACE_ASCENDING' | 'SERVICE_NAMESPACE_DESCENDING' | 'LAST_AUTHENTICATED_TIME_ASCENDING' | 'LAST_AUTHENTICATED_TIME_DESCENDING'",
)

export type SortKeyType = typeof SortKeyTypeSchema.infer

export const GetOrganizationsAccessReportRequestSchema = type({
  JobId: type(JobIDTypeSchema).and(
    type('unknown').describe(
      'The identifier of the request generated by the <a>GenerateOrganizationsAccessReport</a> operation.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'SortKey?': type(SortKeyTypeSchema).and(
    type('unknown').describe(
      'The key that is used to sort the results. If you choose the namespace key, the results are returned in alphabetical order. If you choose the time key, the results are sorted numerically by the date and time.',
    ),
  ),
})

export type GetOrganizationsAccessReportRequest =
  typeof GetOrganizationsAccessReportRequestSchema.infer

export const GetPolicyRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the managed policy that you want information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type GetPolicyRequest = typeof GetPolicyRequestSchema.infer

export const GetPolicyVersionRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the managed policy that you want information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  VersionId: type(PolicyVersionIdTypeSchema).and(
    type('unknown').describe(
      "<p>Identifies the policy version to retrieve.</p> <p>This parameter allows (through its <a href=\"http://wikipedia.org/wiki/regex\">regex pattern</a>) a string of characters that consists of the lowercase letter 'v' followed by one or two digits, and optionally followed by a period '.' and a string of letters and digits.</p>",
    ),
  ),
})

export type GetPolicyVersionRequest = typeof GetPolicyVersionRequestSchema.infer

export const GetRolePolicyRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the role associated with the policy.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type GetRolePolicyRequest = typeof GetRolePolicyRequestSchema.infer

export const GetRoleRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM role to get information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type GetRoleRequest = typeof GetRoleRequestSchema.infer

export const GetSAMLProviderRequestSchema = type({
  SAMLProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the SAML provider resource object in IAM to get information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type GetSAMLProviderRequest = typeof GetSAMLProviderRequestSchema.infer

export const EncodingTypeSchema = type("'SSH' | 'PEM'")

export type EncodingType = typeof EncodingTypeSchema.infer

export const GetSSHPublicKeyRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  SSHPublicKeyId: type(PublicKeyIdTypeSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
  Encoding: type(EncodingTypeSchema).and(
    type('unknown').describe(
      'Specifies the public key encoding format to use in the response. To retrieve the public key in ssh-rsa format, use <code>SSH</code>. To retrieve the public key in PEM format, use <code>PEM</code>.',
    ),
  ),
})

export type GetSSHPublicKeyRequest = typeof GetSSHPublicKeyRequestSchema.infer

export const GetServerCertificateRequestSchema = type({
  ServerCertificateName: type(ServerCertificateNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the server certificate you want to retrieve information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type GetServerCertificateRequest = typeof GetServerCertificateRequestSchema.infer

export const GetServiceLastAccessedDetailsRequestSchema = type({
  JobId: type(JobIDTypeSchema).and(
    type('unknown').describe(
      'The ID of the request generated by the <a>GenerateServiceLastAccessedDetails</a> operation. The <code>JobId</code> returned by <code>GenerateServiceLastAccessedDetail</code> must be used by the same role within a session, or by the same user when used to call <code>GetServiceLastAccessedDetail</code>.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
})

export type GetServiceLastAccessedDetailsRequest =
  typeof GetServiceLastAccessedDetailsRequestSchema.infer

export const GetServiceLastAccessedDetailsWithEntitiesRequestSchema = type({
  JobId: type(JobIDTypeSchema).and(
    type('unknown').describe(
      'The ID of the request generated by the <code>GenerateServiceLastAccessedDetails</code> operation.',
    ),
  ),
  ServiceNamespace: type(ServiceNamespaceTypeSchema).and(
    type('unknown').describe(
      '<p>The service namespace for an Amazon Web Services service. Provide the service namespace to learn when the IAM entity last attempted to access the specified service.</p> <p>To learn the service namespace for a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>IAM User Guide</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
})

export type GetServiceLastAccessedDetailsWithEntitiesRequest =
  typeof GetServiceLastAccessedDetailsWithEntitiesRequestSchema.infer

export const GetServiceLinkedRoleDeletionStatusRequestSchema = type({
  DeletionTaskId: type(DeletionTaskIdTypeSchema).and(
    type('unknown').describe(
      'The deletion task identifier. This identifier is returned by the <a>DeleteServiceLinkedRole</a> operation in the format <code>task/aws-service-role/&lt;service-principal-name&gt;/&lt;role-name&gt;/&lt;task-uuid&gt;</code>.',
    ),
  ),
})

export type GetServiceLinkedRoleDeletionStatusRequest =
  typeof GetServiceLinkedRoleDeletionStatusRequestSchema.infer

export const GetUserPolicyRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user who the policy is associated with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type GetUserPolicyRequest = typeof GetUserPolicyRequestSchema.infer

export const GetUserRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user to get information about.</p> <p>This parameter is optional. If it is not included, it defaults to the user making the request. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type GetUserRequest = typeof GetUserRequestSchema.infer

export const ListAccessKeysRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListAccessKeysRequest = typeof ListAccessKeysRequestSchema.infer

export const ListAccountAliasesRequestSchema = type({
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListAccountAliasesRequest = typeof ListAccountAliasesRequestSchema.infer

export const ListAttachedGroupPoliciesRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) of the group to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'PathPrefix?': type(PolicyPathTypeSchema).and(
    type('unknown').describe(
      '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListAttachedGroupPoliciesRequest = typeof ListAttachedGroupPoliciesRequestSchema.infer

export const ListAttachedRolePoliciesRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) of the role to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'PathPrefix?': type(PolicyPathTypeSchema).and(
    type('unknown').describe(
      '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListAttachedRolePoliciesRequest = typeof ListAttachedRolePoliciesRequestSchema.infer

export const ListAttachedUserPoliciesRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name (friendly name, not ARN) of the user to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'PathPrefix?': type(PolicyPathTypeSchema).and(
    type('unknown').describe(
      '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListAttachedUserPoliciesRequest = typeof ListAttachedUserPoliciesRequestSchema.infer

export const PolicyUsageTypeSchema = type("'PermissionsPolicy' | 'PermissionsBoundary'").describe(
  '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
)

export type PolicyUsageType = typeof PolicyUsageTypeSchema.infer

export const ListEntitiesForPolicyRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy for which you want the versions.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  'EntityFilter?': type(EntityTypeSchema).and(
    type('unknown').describe(
      '<p>The entity type to use for filtering the results.</p> <p>For example, when <code>EntityFilter</code> is <code>Role</code>, only the roles that are attached to the specified policy are returned. This parameter is optional. If it is not included, all attached entities (users, groups, and roles) are returned. The argument for this parameter must be one of the valid values listed below.</p>',
    ),
  ),
  'PathPrefix?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all entities.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'PolicyUsageFilter?': type(PolicyUsageTypeSchema).and(
    type('unknown').describe(
      '<p>The policy usage method to use for filtering the results.</p> <p>To list only permissions policies, set <code>PolicyUsageFilter</code> to <code>PermissionsPolicy</code>. To list only the policies used to set permissions boundaries, set the value to <code>PermissionsBoundary</code>.</p> <p>This parameter is optional. If it is not included, all policies are returned. </p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListEntitiesForPolicyRequest = typeof ListEntitiesForPolicyRequestSchema.infer

export const ListGroupPoliciesRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the group to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListGroupPoliciesRequest = typeof ListGroupPoliciesRequestSchema.infer

export const ListGroupsForUserRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user to list groups for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListGroupsForUserRequest = typeof ListGroupsForUserRequestSchema.infer

export const PathPrefixTypeSchema = type('string')
  .and(/\u002F[\u0021-\u007F]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PathPrefixType = typeof PathPrefixTypeSchema.infer

export const ListGroupsRequestSchema = type({
  'PathPrefix?': type(PathPrefixTypeSchema).and(
    type('unknown').describe(
      '<p> The path prefix for filtering the results. For example, the prefix <code>/division_abc/subdivision_xyz/</code> gets all groups whose path starts with <code>/division_abc/subdivision_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all groups. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListGroupsRequest = typeof ListGroupsRequestSchema.infer

export const ListInstanceProfileTagsRequestSchema = type({
  InstanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM instance profile whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListInstanceProfileTagsRequest = typeof ListInstanceProfileTagsRequestSchema.infer

export const ListInstanceProfilesForRoleRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the role to list instance profiles for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListInstanceProfilesForRoleRequest =
  typeof ListInstanceProfilesForRoleRequestSchema.infer

export const ListInstanceProfilesRequestSchema = type({
  'PathPrefix?': type(PathPrefixTypeSchema).and(
    type('unknown').describe(
      '<p> The path prefix for filtering the results. For example, the prefix <code>/application_abc/component_xyz/</code> gets all instance profiles whose path starts with <code>/application_abc/component_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all instance profiles. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListInstanceProfilesRequest = typeof ListInstanceProfilesRequestSchema.infer

export const ListMFADeviceTagsRequestSchema = type({
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the IAM virtual MFA device whose tags you want to see. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListMFADeviceTagsRequest = typeof ListMFADeviceTagsRequestSchema.infer

export const ListMFADevicesRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user whose MFA devices you want to list.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListMFADevicesRequest = typeof ListMFADevicesRequestSchema.infer

export const ListOpenIDConnectProviderTagsRequestSchema = type({
  OpenIDConnectProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the OpenID Connect (OIDC) identity provider whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListOpenIDConnectProviderTagsRequest =
  typeof ListOpenIDConnectProviderTagsRequestSchema.infer

export const ListOpenIDConnectProvidersRequestSchema = type({})

export type ListOpenIDConnectProvidersRequest = typeof ListOpenIDConnectProvidersRequestSchema.infer

export const ServiceNamespaceListTypeSchema = type(type(ServiceNamespaceTypeSchema).array()).and(
  type('1 <= unknown[] <= 200'),
)

export type ServiceNamespaceListType = typeof ServiceNamespaceListTypeSchema.infer

export const ListPoliciesGrantingServiceAccessRequestSchema = type({
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  Arn: type(ArnTypeSchema).and(
    type('unknown').describe(
      'The ARN of the IAM identity (user, group, or role) whose policies you want to list.',
    ),
  ),
  ServiceNamespaces: type(ServiceNamespaceListTypeSchema).and(
    type('unknown').describe(
      '<p>The service namespace for the Amazon Web Services services whose policies you want to list.</p> <p>To learn the service namespace for a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>IAM User Guide</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type ListPoliciesGrantingServiceAccessRequest =
  typeof ListPoliciesGrantingServiceAccessRequestSchema.infer

export const PolicyScopeTypeSchema = type("'All' | 'AWS' | 'Local'")

export type PolicyScopeType = typeof PolicyScopeTypeSchema.infer

export const ListPoliciesRequestSchema = type({
  'Scope?': type(PolicyScopeTypeSchema).and(
    type('unknown').describe(
      '<p>The scope to use for filtering the results.</p> <p>To list only Amazon Web Services managed policies, set <code>Scope</code> to <code>AWS</code>. To list only the customer managed policies in your Amazon Web Services account, set <code>Scope</code> to <code>Local</code>.</p> <p>This parameter is optional. If it is not included, or if it is set to <code>All</code>, all policies are returned.</p>',
    ),
  ),
  'OnlyAttached?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p>A flag to filter the results to only the attached policies.</p> <p>When <code>OnlyAttached</code> is <code>true</code>, the returned list contains only the policies that are attached to an IAM user, group, or role. When <code>OnlyAttached</code> is <code>false</code>, or when the parameter is not included, all policies are returned.</p>',
    ),
  ),
  'PathPrefix?': type(PolicyPathTypeSchema).and(
    type('unknown').describe(
      'The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.',
    ),
  ),
  'PolicyUsageFilter?': type(PolicyUsageTypeSchema).and(
    type('unknown').describe(
      '<p>The policy usage method to use for filtering the results.</p> <p>To list only permissions policies, set <code>PolicyUsageFilter</code> to <code>PermissionsPolicy</code>. To list only the policies used to set permissions boundaries, set the value to <code>PermissionsBoundary</code>.</p> <p>This parameter is optional. If it is not included, all policies are returned. </p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListPoliciesRequest = typeof ListPoliciesRequestSchema.infer

export const ListPolicyTagsRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM customer managed policy whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListPolicyTagsRequest = typeof ListPolicyTagsRequestSchema.infer

export const ListPolicyVersionsRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy for which you want the versions.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListPolicyVersionsRequest = typeof ListPolicyVersionsRequestSchema.infer

export const ListRolePoliciesRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the role to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListRolePoliciesRequest = typeof ListRolePoliciesRequestSchema.infer

export const ListRoleTagsRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM role for which you want to see the list of tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListRoleTagsRequest = typeof ListRoleTagsRequestSchema.infer

export const ListRolesRequestSchema = type({
  'PathPrefix?': type(PathPrefixTypeSchema).and(
    type('unknown').describe(
      '<p> The path prefix for filtering the results. For example, the prefix <code>/application_abc/component_xyz/</code> gets all roles whose path starts with <code>/application_abc/component_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all roles. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListRolesRequest = typeof ListRolesRequestSchema.infer

export const ListSAMLProviderTagsRequestSchema = type({
  SAMLProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the Security Assertion Markup Language (SAML) identity provider whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListSAMLProviderTagsRequest = typeof ListSAMLProviderTagsRequestSchema.infer

export const ListSAMLProvidersRequestSchema = type({})

export type ListSAMLProvidersRequest = typeof ListSAMLProvidersRequestSchema.infer

export const ListSSHPublicKeysRequestSchema = type({
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user to list SSH public keys for. If none is specified, the <code>UserName</code> field is determined implicitly based on the Amazon Web Services access key used to sign the request.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListSSHPublicKeysRequest = typeof ListSSHPublicKeysRequestSchema.infer

export const ListServerCertificateTagsRequestSchema = type({
  ServerCertificateName: type(ServerCertificateNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM server certificate whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListServerCertificateTagsRequest = typeof ListServerCertificateTagsRequestSchema.infer

export const ListServerCertificatesRequestSchema = type({
  'PathPrefix?': type(PathPrefixTypeSchema).and(
    type('unknown').describe(
      '<p> The path prefix for filtering the results. For example: <code>/company/servercerts</code> would get all server certificates for which the path starts with <code>/company/servercerts</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all server certificates. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListServerCertificatesRequest = typeof ListServerCertificatesRequestSchema.infer

export const ListServiceSpecificCredentialsRequestSchema = type({
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user whose service-specific credentials you want information about. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'ServiceName?': type(ServiceNameSchema).and(
    type('unknown').describe(
      'Filters the returned results to only those for the specified Amazon Web Services service. If not specified, then Amazon Web Services returns service-specific credentials for all services.',
    ),
  ),
})

export type ListServiceSpecificCredentialsRequest =
  typeof ListServiceSpecificCredentialsRequestSchema.infer

export const ListSigningCertificatesRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user whose signing certificates you want to examine.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListSigningCertificatesRequest = typeof ListSigningCertificatesRequestSchema.infer

export const ListUserPoliciesRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListUserPoliciesRequest = typeof ListUserPoliciesRequestSchema.infer

export const ListUserTagsRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListUserTagsRequest = typeof ListUserTagsRequestSchema.infer

export const ListUsersRequestSchema = type({
  'PathPrefix?': type(PathPrefixTypeSchema).and(
    type('unknown').describe(
      '<p> The path prefix for filtering the results. For example: <code>/division_abc/subdivision_xyz/</code>, which would get all user names whose path starts with <code>/division_abc/subdivision_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all user names. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const AssignmentStatusTypeSchema = type("'Assigned' | 'Unassigned' | 'Any'")

export type AssignmentStatusType = typeof AssignmentStatusTypeSchema.infer

export const ListVirtualMFADevicesRequestSchema = type({
  'AssignmentStatus?': type(AssignmentStatusTypeSchema).and(
    type('unknown').describe(
      ' The status (<code>Unassigned</code> or <code>Assigned</code>) of the devices to list. If you do not specify an <code>AssignmentStatus</code>, the operation defaults to <code>Any</code>, which lists both assigned and unassigned virtual MFA devices.,',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
})

export type ListVirtualMFADevicesRequest = typeof ListVirtualMFADevicesRequestSchema.infer

export const PutGroupPolicyRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the group to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-.</p>',
    ),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
})

export type PutGroupPolicyRequest = typeof PutGroupPolicyRequestSchema.infer

export const PutRolePermissionsBoundaryRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      'The name (friendly name, not ARN) of the IAM role for which you want to set the permissions boundary.',
    ),
  ),
  PermissionsBoundary: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the managed policy that is used to set the permissions boundary for the role.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
})

export type PutRolePermissionsBoundaryRequest = typeof PutRolePermissionsBoundaryRequestSchema.infer

export const PutRolePolicyRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the role to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
})

export type PutRolePolicyRequest = typeof PutRolePolicyRequestSchema.infer

export const PutUserPermissionsBoundaryRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      'The name (friendly name, not ARN) of the IAM user for which you want to set the permissions boundary.',
    ),
  ),
  PermissionsBoundary: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the managed policy that is used to set the permissions boundary for the user.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
})

export type PutUserPermissionsBoundaryRequest = typeof PutUserPermissionsBoundaryRequestSchema.infer

export const PutUserPolicyRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyName: type(PolicyNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
})

export type PutUserPolicyRequest = typeof PutUserPolicyRequestSchema.infer

export const RemoveClientIDFromOpenIDConnectProviderRequestSchema = type({
  OpenIDConnectProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource to remove the client ID from. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  ClientID: type(ClientIDTypeSchema).and(
    type('unknown').describe(
      'The client ID (also known as audience) to remove from the IAM OIDC provider resource. For more information about client IDs, see <a>CreateOpenIDConnectProvider</a>.',
    ),
  ),
})

export type RemoveClientIDFromOpenIDConnectProviderRequest =
  typeof RemoveClientIDFromOpenIDConnectProviderRequestSchema.infer

export const RemoveRoleFromInstanceProfileRequestSchema = type({
  InstanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the instance profile to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the role to remove.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type RemoveRoleFromInstanceProfileRequest =
  typeof RemoveRoleFromInstanceProfileRequestSchema.infer

export const RemoveUserFromGroupRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the group to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user to remove.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type RemoveUserFromGroupRequest = typeof RemoveUserFromGroupRequestSchema.infer

export const ResetServiceSpecificCredentialRequestSchema = type({
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user associated with the service-specific credential. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  ServiceSpecificCredentialId: type(ServiceSpecificCredentialIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the service-specific credential.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
})

export type ResetServiceSpecificCredentialRequest =
  typeof ResetServiceSpecificCredentialRequestSchema.infer

export const ResourceHandlingOptionTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceHandlingOptionType = typeof ResourceHandlingOptionTypeSchema.infer

export const ResourceNameListTypeSchema = type(ResourceNameTypeSchema).array()

export type ResourceNameListType = typeof ResourceNameListTypeSchema.infer

export const ResyncMFADeviceRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user whose MFA device you want to resynchronize.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      '<p>Serial number that uniquely identifies the MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  AuthenticationCode1: type(AuthenticationCodeTypeSchema).and(
    type('unknown').describe(
      '<p>An authentication code emitted by the device.</p> <p>The format for this parameter is a sequence of six digits.</p>',
    ),
  ),
  AuthenticationCode2: type(AuthenticationCodeTypeSchema).and(
    type('unknown').describe(
      '<p>A subsequent authentication code emitted by the device.</p> <p>The format for this parameter is a sequence of six digits.</p>',
    ),
  ),
})

export type ResyncMFADeviceRequest = typeof ResyncMFADeviceRequestSchema.infer

export const SetDefaultPolicyVersionRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM policy whose default version you want to set.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  VersionId: type(PolicyVersionIdTypeSchema).and(
    type('unknown').describe(
      '<p>The version of the policy to set as the default (operative) version.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
})

export type SetDefaultPolicyVersionRequest = typeof SetDefaultPolicyVersionRequestSchema.infer

export const GlobalEndpointTokenVersionSchema = type("'v1Token' | 'v2Token'")

export type GlobalEndpointTokenVersion = typeof GlobalEndpointTokenVersionSchema.infer

export const SetSecurityTokenServicePreferencesRequestSchema = type({
  GlobalEndpointTokenVersion: type(GlobalEndpointTokenVersionSchema).and(
    type('unknown').describe(
      '<p>The version of the global endpoint token. Version 1 tokens are valid only in Amazon Web Services Regions that are available by default. These tokens do not work in manually enabled Regions, such as Asia Pacific (Hong Kong). Version 2 tokens are valid in all Regions. However, version 2 tokens are longer and might affect systems where you temporarily store tokens.</p> <p>For information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and deactivating STS in an Amazon Web Services Region</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
})

export type SetSecurityTokenServicePreferencesRequest =
  typeof SetSecurityTokenServicePreferencesRequestSchema.infer

export const SimulateCustomPolicyRequestSchema = type({
  PolicyInputList: type(SimulationPolicyListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of policy documents to include in the simulation. Each document is specified as a string containing the complete, valid JSON text of an IAM policy. Do not include any resource-based policies in this parameter. Any resource-based policy must be submitted with the <code>ResourcePolicy</code> parameter. The policies cannot be "scope-down" policies, such as you could include in a call to <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetFederationToken.html">GetFederationToken</a> or one of the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_AssumeRole.html">AssumeRole</a> API operations. In other words, do not use policies designed to restrict what a user can do while using the temporary credentials.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
  'PermissionsBoundaryPolicyInputList?': type(SimulationPolicyListTypeSchema).and(
    type('unknown').describe(
      '<p>The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that an IAM entity can have. You can input only one permissions boundary when you pass a policy to this operation. For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>. The policy input is specified as a string that contains the complete, valid JSON text of a permissions boundary policy.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
  ActionNames: type(ActionNameListTypeSchema).and(
    type('unknown').describe(
      'A list of names of API operations to evaluate in the simulation. Each operation is evaluated against each resource. Each operation must include the service identifier, such as <code>iam:CreateUser</code>. This operation does not support using wildcards (*) in an action name.',
    ),
  ),
  'ResourceArns?': type(ResourceNameListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value defaults to <code>*</code> (all resources). Each API in the <code>ActionNames</code> parameter is evaluated for each resource in this list. The simulation determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that don\'t exist in your account.</p> <p>The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the simulation, then you must include the policy as a string in the <code>ResourcePolicy</code> parameter.</p> <p>If you include a <code>ResourcePolicy</code>, then it must be applicable to all of the resources included in the simulation or you receive an invalid input error.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
    ),
  ),
  'ResourcePolicy?': type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this policy attached. You can include only one resource-based policy in a simulation.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
    ),
  ),
  'ResourceOwner?': type(ResourceNameTypeSchema).and(
    type('unknown').describe(
      '<p>An ARN representing the Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its owner in the resource ARN. Examples of resource ARNs include an S3 bucket or object. If <code>ResourceOwner</code> is specified, it is also used as the account owner of any <code>ResourcePolicy</code> included in the simulation. If the <code>ResourceOwner</code> parameter is not specified, then the owner of the resources and the resource policy defaults to the account of the identity provided in <code>CallerArn</code>. This parameter is required only if you specify a resource-based policy and account that owns the resource is different from the account that owns the simulated calling user <code>CallerArn</code>.</p> <p>The ARN for an account uses the following syntax: <code>arn:aws:iam::<i>AWS-account-ID</i>:root</code>. For example, to represent the account with the 112233445566 ID, use the following ARN: <code>arn:aws:iam::112233445566-ID:root</code>. </p>',
    ),
  ),
  'CallerArn?': type(ResourceNameTypeSchema).and(
    type('unknown').describe(
      "<p>The ARN of the IAM user that you want to use as the simulated caller of the API operations. <code>CallerArn</code> is required if you include a <code>ResourcePolicy</code> so that the policy's <code>Principal</code> element has a value to use in evaluating the policy.</p> <p>You can specify only the ARN of an IAM user. You cannot specify the ARN of an assumed role, federated user, or a service principal.</p>",
    ),
  ),
  'ContextEntries?': type(ContextEntryListTypeSchema).and(
    type('unknown').describe(
      'A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated IAM permissions policies, the corresponding value is supplied.',
    ),
  ),
  'ResourceHandlingOption?': type(ResourceHandlingOptionTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the simulation.</p> <p>Each of the EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an EBS volume, then you must specify that volume as a resource. If the EC2 scenario includes VPC, then you must supply the network interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p> <b>EC2-VPC-InstanceStore</b> </p> <p>instance, image, security group, network interface</p> </li> <li> <p> <b>EC2-VPC-InstanceStore-Subnet</b> </p> <p>instance, image, security group, network interface, subnet</p> </li> <li> <p> <b>EC2-VPC-EBS</b> </p> <p>instance, image, security group, network interface, volume</p> </li> <li> <p> <b>EC2-VPC-EBS-Subnet</b> </p> <p>instance, image, security group, network interface, subnet, volume</p> </li> </ul>',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
})

export type SimulateCustomPolicyRequest = typeof SimulateCustomPolicyRequestSchema.infer

export const SimulatePrincipalPolicyRequestSchema = type({
  PolicySourceArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of a user, group, or role whose policies you want to include in the simulation. If you specify a user, group, or role, the simulation includes all policies that are associated with that entity. If you specify a user, the simulation also includes all policies that are attached to any groups the user belongs to.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  'PolicyInputList?': type(SimulationPolicyListTypeSchema).and(
    type('unknown').describe(
      '<p>An optional list of additional policy documents to include in the simulation. Each document is specified as a string containing the complete, valid JSON text of an IAM policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
  'PermissionsBoundaryPolicyInputList?': type(SimulationPolicyListTypeSchema).and(
    type('unknown').describe(
      '<p>The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that the entity can have. You can input only one permissions boundary when you pass a policy to this operation. An IAM entity can only have one permissions boundary in effect at a time. For example, if a permissions boundary is attached to an entity and you pass in a different permissions boundary policy using this parameter, then the new permissions boundary policy is used for the simulation. For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>. The policy input is specified as a string containing the complete, valid JSON text of a permissions boundary policy.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
  ActionNames: type(ActionNameListTypeSchema).and(
    type('unknown').describe(
      'A list of names of API operations to evaluate in the simulation. Each operation is evaluated for each resource. Each operation must include the service identifier, such as <code>iam:CreateUser</code>.',
    ),
  ),
  'ResourceArns?': type(ResourceNameListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value defaults to <code>*</code> (all resources). Each API in the <code>ActionNames</code> parameter is evaluated for each resource in this list. The simulation determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that don\'t exist in your account.</p> <p>The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the simulation, then you must include the policy as a string in the <code>ResourcePolicy</code> parameter.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
    ),
  ),
  'ResourcePolicy?': type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this policy attached. You can include only one resource-based policy in a simulation.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
    ),
  ),
  'ResourceOwner?': type(ResourceNameTypeSchema).and(
    type('unknown').describe(
      'An Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its owner in the resource ARN. Examples of resource ARNs include an S3 bucket or object. If <code>ResourceOwner</code> is specified, it is also used as the account owner of any <code>ResourcePolicy</code> included in the simulation. If the <code>ResourceOwner</code> parameter is not specified, then the owner of the resources and the resource policy defaults to the account of the identity provided in <code>CallerArn</code>. This parameter is required only if you specify a resource-based policy and account that owns the resource is different from the account that owns the simulated calling user <code>CallerArn</code>.',
    ),
  ),
  'CallerArn?': type(ResourceNameTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM user that you want to specify as the simulated caller of the API operations. If you do not specify a <code>CallerArn</code>, it defaults to the ARN of the user that you specify in <code>PolicySourceArn</code>, if you specified a user. If you include both a <code>PolicySourceArn</code> (for example, <code>arn:aws:iam::123456789012:user/David</code>) and a <code>CallerArn</code> (for example, <code>arn:aws:iam::123456789012:user/Bob</code>), the result is that you simulate calling the API operations as Bob, as if Bob had David\'s policies.</p> <p>You can specify only the ARN of an IAM user. You cannot specify the ARN of an assumed role, federated user, or a service principal.</p> <p> <code>CallerArn</code> is required if you include a <code>ResourcePolicy</code> and the <code>PolicySourceArn</code> is not the ARN for an IAM user. This is required so that the resource-based policy\'s <code>Principal</code> element has a value to use in evaluating the policy.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  'ContextEntries?': type(ContextEntryListTypeSchema).and(
    type('unknown').describe(
      'A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated IAM permissions policies, the corresponding value is supplied.',
    ),
  ),
  'ResourceHandlingOption?': type(ResourceHandlingOptionTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the simulation.</p> <p>Each of the EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an EBS volume, then you must specify that volume as a resource. If the EC2 scenario includes VPC, then you must supply the network interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p> <b>EC2-VPC-InstanceStore</b> </p> <p>instance, image, security group, network interface</p> </li> <li> <p> <b>EC2-VPC-InstanceStore-Subnet</b> </p> <p>instance, image, security group, network interface, subnet</p> </li> <li> <p> <b>EC2-VPC-EBS</b> </p> <p>instance, image, security group, network interface, volume</p> </li> <li> <p> <b>EC2-VPC-EBS-Subnet</b> </p> <p>instance, image, security group, network interface, subnet, volume</p> </li> </ul>',
    ),
  ),
  'MaxItems?': type(MaxItemsTypeSchema).and(
    type('unknown').describe(
      '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
    ),
  ),
  'Marker?': type(MarkerTypeSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
    ),
  ),
})

export type SimulatePrincipalPolicyRequest = typeof SimulatePrincipalPolicyRequestSchema.infer

export const TagInstanceProfileRequestSchema = type({
  InstanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM instance profile to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that you want to attach to the IAM instance profile. Each tag consists of a key name and an associated value.',
    ),
  ),
})

export type TagInstanceProfileRequest = typeof TagInstanceProfileRequestSchema.infer

export const TagMFADeviceRequestSchema = type({
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the IAM virtual MFA device to which you want to add tags. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that you want to attach to the IAM virtual MFA device. Each tag consists of a key name and an associated value.',
    ),
  ),
})

export type TagMFADeviceRequest = typeof TagMFADeviceRequestSchema.infer

export const TagOpenIDConnectProviderRequestSchema = type({
  OpenIDConnectProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the OIDC identity provider in IAM to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that you want to attach to the OIDC identity provider in IAM. Each tag consists of a key name and an associated value.',
    ),
  ),
})

export type TagOpenIDConnectProviderRequest = typeof TagOpenIDConnectProviderRequestSchema.infer

export const TagPolicyRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM customer managed policy to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that you want to attach to the IAM customer managed policy. Each tag consists of a key name and an associated value.',
    ),
  ),
})

export type TagPolicyRequest = typeof TagPolicyRequestSchema.infer

export const TagRoleRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM role to which you want to add tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that you want to attach to the IAM role. Each tag consists of a key name and an associated value.',
    ),
  ),
})

export type TagRoleRequest = typeof TagRoleRequestSchema.infer

export const TagSAMLProviderRequestSchema = type({
  SAMLProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the SAML identity provider in IAM to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that you want to attach to the SAML identity provider in IAM. Each tag consists of a key name and an associated value.',
    ),
  ),
})

export type TagSAMLProviderRequest = typeof TagSAMLProviderRequestSchema.infer

export const TagServerCertificateRequestSchema = type({
  ServerCertificateName: type(ServerCertificateNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM server certificate to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that you want to attach to the IAM server certificate. Each tag consists of a key name and an associated value.',
    ),
  ),
})

export type TagServerCertificateRequest = typeof TagServerCertificateRequestSchema.infer

export const TagUserRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags that you want to attach to the IAM user. Each tag consists of a key name and an associated value.',
    ),
  ),
})

export type TagUserRequest = typeof TagUserRequestSchema.infer

export const TagKeyListTypeSchema = type(type(TagKeyTypeSchema).array()).and(
  type('unknown[] <= 50'),
)

export type TagKeyListType = typeof TagKeyListTypeSchema.infer

export const UntagInstanceProfileRequestSchema = type({
  InstanceProfileName: type(InstanceProfileNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM instance profile from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  TagKeys: type(TagKeyListTypeSchema).and(
    type('unknown').describe(
      'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.',
    ),
  ),
})

export type UntagInstanceProfileRequest = typeof UntagInstanceProfileRequestSchema.infer

export const UntagMFADeviceRequestSchema = type({
  SerialNumber: type(SerialNumberTypeSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the IAM virtual MFA device from which you want to remove tags. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  TagKeys: type(TagKeyListTypeSchema).and(
    type('unknown').describe(
      'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.',
    ),
  ),
})

export type UntagMFADeviceRequest = typeof UntagMFADeviceRequestSchema.infer

export const UntagOpenIDConnectProviderRequestSchema = type({
  OpenIDConnectProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the OIDC provider in IAM from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  TagKeys: type(TagKeyListTypeSchema).and(
    type('unknown').describe(
      'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified OIDC provider.',
    ),
  ),
})

export type UntagOpenIDConnectProviderRequest = typeof UntagOpenIDConnectProviderRequestSchema.infer

export const UntagPolicyRequestSchema = type({
  PolicyArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM customer managed policy from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  TagKeys: type(TagKeyListTypeSchema).and(
    type('unknown').describe(
      'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified policy.',
    ),
  ),
})

export type UntagPolicyRequest = typeof UntagPolicyRequestSchema.infer

export const UntagRoleRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM role from which you want to remove tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  TagKeys: type(TagKeyListTypeSchema).and(
    type('unknown').describe(
      'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified role.',
    ),
  ),
})

export type UntagRoleRequest = typeof UntagRoleRequestSchema.infer

export const UntagSAMLProviderRequestSchema = type({
  SAMLProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN of the SAML identity provider in IAM from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  TagKeys: type(TagKeyListTypeSchema).and(
    type('unknown').describe(
      'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified SAML identity provider.',
    ),
  ),
})

export type UntagSAMLProviderRequest = typeof UntagSAMLProviderRequestSchema.infer

export const UntagServerCertificateRequestSchema = type({
  ServerCertificateName: type(ServerCertificateNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM server certificate from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  TagKeys: type(TagKeyListTypeSchema).and(
    type('unknown').describe(
      'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified IAM server certificate.',
    ),
  ),
})

export type UntagServerCertificateRequest = typeof UntagServerCertificateRequestSchema.infer

export const UntagUserRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  TagKeys: type(TagKeyListTypeSchema).and(
    type('unknown').describe(
      'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified user.',
    ),
  ),
})

export type UntagUserRequest = typeof UntagUserRequestSchema.infer

export const UpdateAccessKeyRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user whose key you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  AccessKeyId: type(AccessKeyIdTypeSchema).and(
    type('unknown').describe(
      '<p>The access key ID of the secret access key you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe(
      ' The status you want to assign to the secret access key. <code>Active</code> means that the key can be used for programmatic calls to Amazon Web Services, while <code>Inactive</code> means that the key cannot be used.',
    ),
  ),
})

export type UpdateAccessKeyRequest = typeof UpdateAccessKeyRequestSchema.infer

export const UpdateAccountPasswordPolicyRequestSchema = type({
  'MinimumPasswordLength?': type(MinimumPasswordLengthTypeSchema).and(
    type('unknown').describe(
      '<p>The minimum number of characters allowed in an IAM user password.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>6</code>.</p>',
    ),
  ),
  'RequireSymbols?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies whether IAM user passwords must contain at least one of the following non-alphanumeric characters:</p> <p>! @ # $ % ^ &amp; * ( ) _ + - = [ ] { } | '</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one symbol character.</p>",
    ),
  ),
  'RequireNumbers?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether IAM user passwords must contain at least one numeric character (0 to 9).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one numeric character.</p>',
    ),
  ),
  'RequireUppercaseCharacters?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether IAM user passwords must contain at least one uppercase character from the ISO basic Latin alphabet (A to Z).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one uppercase character.</p>',
    ),
  ),
  'RequireLowercaseCharacters?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether IAM user passwords must contain at least one lowercase character from the ISO basic Latin alphabet (a to z).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one lowercase character.</p>',
    ),
  ),
  'AllowUsersToChangePassword?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p> Allows all IAM users in your account to use the Amazon Web Services Management Console to change their own passwords. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_enable-user-change.html">Permitting IAM users to change their own passwords</a> in the <i>IAM User Guide</i>.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that IAM users in the account do not automatically have permissions to change their own password.</p>',
    ),
  ),
  'MaxPasswordAge?': type(MaxPasswordAgeTypeSchema).and(
    type('unknown').describe(
      '<p>The number of days that an IAM user password is valid.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>0</code>. The result is that IAM user passwords never expire.</p>',
    ),
  ),
  'PasswordReusePrevention?': type(PasswordReusePreventionTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the number of previous passwords that IAM users are prevented from reusing.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>0</code>. The result is that IAM users are not prevented from reusing previous passwords.</p>',
    ),
  ),
  'HardExpiry?': type(BooleanObjectTypeSchema).and(
    type('unknown').describe(
      '<p> Prevents IAM users who are accessing the account via the Amazon Web Services Management Console from setting a new console password after their password has expired. The IAM user cannot access the console until an administrator resets the password.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that IAM users can change their passwords after they expire and continue to sign in as the user.</p> <note> <p> In the Amazon Web Services Management Console, the custom password policy option <b>Allow users to change their own password</b> gives IAM users permissions to <code>iam:ChangePassword</code> for only their user and to the <code>iam:GetAccountPasswordPolicy</code> action. This option does not attach a permissions policy to each user, rather the permissions are applied at the account-level for all users by IAM. IAM users with <code>iam:ChangePassword</code> permission and active access keys can reset their own expired console password using the CLI or API.</p> </note>',
    ),
  ),
})

export type UpdateAccountPasswordPolicyRequest =
  typeof UpdateAccountPasswordPolicyRequestSchema.infer

export const UpdateAssumeRolePolicyRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the role to update with the new policy.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  PolicyDocument: type(PolicyDocumentTypeSchema).and(
    type('unknown').describe(
      '<p>The policy that grants an entity permission to assume the role.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
})

export type UpdateAssumeRolePolicyRequest = typeof UpdateAssumeRolePolicyRequestSchema.infer

export const UpdateGroupRequestSchema = type({
  GroupName: type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>Name of the IAM group to update. If you\'re changing the name of the group, this is the original name.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'NewPath?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p>New path for the IAM group. Only include this if changing the group\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'NewGroupName?': type(GroupNameTypeSchema).and(
    type('unknown').describe(
      '<p>New name for the IAM group. Only include this if changing the group\'s name.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
    ),
  ),
})

export type UpdateGroupRequest = typeof UpdateGroupRequestSchema.infer

export const UpdateLoginProfileRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user whose password you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'Password?': type(PasswordTypeSchema).and(
    type('unknown').describe(
      '<p>The new password for the specified IAM user.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <p>However, the format can be further restricted by the account administrator by setting a password policy on the Amazon Web Services account. For more information, see <a>UpdateAccountPasswordPolicy</a>.</p>',
    ),
  ),
  'PasswordResetRequired?': type(BooleanObjectTypeSchema).and(
    type('unknown').describe(
      'Allows this new password to be used only once by requiring the specified IAM user to set a new password on next sign-in.',
    ),
  ),
})

export type UpdateLoginProfileRequest = typeof UpdateLoginProfileRequestSchema.infer

export const UpdateOpenIDConnectProviderThumbprintRequestSchema = type({
  OpenIDConnectProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource object for which you want to update the thumbprint. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  ThumbprintList: type(ThumbprintListTypeSchema).and(
    type('unknown').describe(
      'A list of certificate thumbprints that are associated with the specified IAM OpenID Connect provider. For more information, see <a>CreateOpenIDConnectProvider</a>. ',
    ),
  ),
})

export type UpdateOpenIDConnectProviderThumbprintRequest =
  typeof UpdateOpenIDConnectProviderThumbprintRequestSchema.infer

export const UpdateRoleDescriptionRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe('The name of the role that you want to modify.'),
  ),
  Description: type(RoleDescriptionTypeSchema).and(
    type('unknown').describe('The new description that you want to apply to the specified role.'),
  ),
})

export type UpdateRoleDescriptionRequest = typeof UpdateRoleDescriptionRequestSchema.infer

export const UpdateRoleRequestSchema = type({
  RoleName: type(RoleNameTypeSchema).and(
    type('unknown').describe('The name of the role that you want to modify.'),
  ),
  'Description?': type(RoleDescriptionTypeSchema).and(
    type('unknown').describe('The new description that you want to apply to the specified role.'),
  ),
  'MaxSessionDuration?': type(RoleMaxSessionDurationTypeSchema).and(
    type('unknown').describe(
      '<p>The maximum session duration (in seconds) that you want to set for the specified role. If you do not specify a value for this setting, the default value of one hour is applied. This setting can have a value from 1 hour to 12 hours.</p> <p>Anyone who assumes the role from the CLI or API can use the <code>DurationSeconds</code> API parameter or the <code>duration-seconds</code> CLI parameter to request a longer session. The <code>MaxSessionDuration</code> setting determines the maximum duration that can be requested using the <code>DurationSeconds</code> parameter. If users don\'t specify a value for the <code>DurationSeconds</code> parameter, their security credentials are valid for one hour by default. This applies when you use the <code>AssumeRole*</code> API operations or the <code>assume-role*</code> CLI operations but does not apply when you use those operations to create a console URL. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM roles</a> in the <i>IAM User Guide</i>.</p>',
    ),
  ),
})

export type UpdateRoleRequest = typeof UpdateRoleRequestSchema.infer

export const UpdateSAMLProviderRequestSchema = type({
  SAMLMetadataDocument: type(SAMLMetadataDocumentTypeSchema).and(
    type('unknown').describe(
      "An XML document generated by an identity provider (IdP) that supports SAML 2.0. The document includes the issuer's name, expiration information, and keys that can be used to validate the SAML authentication response (assertions) that are received from the IdP. You must generate the metadata document using the identity management software that is used as your organization's IdP.",
    ),
  ),
  SAMLProviderArn: type(ArnTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the SAML provider to update.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
})

export type UpdateSAMLProviderRequest = typeof UpdateSAMLProviderRequestSchema.infer

export const UpdateSSHPublicKeyRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  SSHPublicKeyId: type(PublicKeyIdTypeSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status to assign to the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
    ),
  ),
})

export type UpdateSSHPublicKeyRequest = typeof UpdateSSHPublicKeyRequestSchema.infer

export const UpdateServerCertificateRequestSchema = type({
  ServerCertificateName: type(ServerCertificateNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the server certificate that you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'NewPath?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p>The new path for the server certificate. Include this only if you are updating the server certificate\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'NewServerCertificateName?': type(ServerCertificateNameTypeSchema).and(
    type('unknown').describe(
      '<p>The new name for the server certificate. Include this only if you are updating the server certificate\'s name. The name of the certificate cannot contain any spaces.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
})

export type UpdateServerCertificateRequest = typeof UpdateServerCertificateRequestSchema.infer

export const UpdateServiceSpecificCredentialRequestSchema = type({
  'UserName?': type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user associated with the service-specific credential. If you do not specify this value, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  ServiceSpecificCredentialId: type(ServiceSpecificCredentialIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the service-specific credential.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe('The status to be assigned to the service-specific credential.'),
  ),
})

export type UpdateServiceSpecificCredentialRequest =
  typeof UpdateServiceSpecificCredentialRequestSchema.infer

export const UpdateSigningCertificateRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user the signing certificate belongs to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  CertificateId: type(CertificateIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ID of the signing certificate you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
    ),
  ),
  Status: type(StatusTypeSchema).and(
    type('unknown').describe(
      ' The status you want to assign to the certificate. <code>Active</code> means that the certificate can be used for programmatic calls to Amazon Web Services <code>Inactive</code> means that the certificate cannot be used.',
    ),
  ),
})

export type UpdateSigningCertificateRequest = typeof UpdateSigningCertificateRequestSchema.infer

export const UpdateUserRequestSchema = type({
  UserName: type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>Name of the user to update. If you\'re changing the name of the user, this is the original user name.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  'NewPath?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p>New path for the IAM user. Include this parameter only if you\'re changing the user\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
    ),
  ),
  'NewUserName?': type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>New name for the user. Include this parameter only if you\'re changing the user\'s name.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
    ),
  ),
})

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const UploadSSHPublicKeyRequestSchema = type({
  UserName: type(UserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the IAM user to associate the SSH public key with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  SSHPublicKeyBody: type(PublicKeyMaterialTypeSchema).and(
    type('unknown').describe(
      '<p>The SSH public key. The public key must be encoded in ssh-rsa format or PEM format. The minimum bit-length of the public key is 2048 bits. For example, you can generate a 2048-bit key, and the resulting PEM file is 1679 bytes long.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
})

export type UploadSSHPublicKeyRequest = typeof UploadSSHPublicKeyRequestSchema.infer

export const PrivateKeyTypeSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type PrivateKeyType = typeof PrivateKeyTypeSchema.infer

export const UploadServerCertificateRequestSchema = type({
  'Path?': type(PathTypeSchema).and(
    type('unknown').describe(
      '<p>The path for the server certificate. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/). This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p> If you are uploading a server certificate specifically for use with Amazon CloudFront distributions, you must specify a path using the <code>path</code> parameter. The path must begin with <code>/cloudfront</code> and must include a trailing slash (for example, <code>/cloudfront/test/</code>).</p> </note>',
    ),
  ),
  ServerCertificateName: type(ServerCertificateNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name for the server certificate. Do not include the path in this value. The name of the certificate cannot contain any spaces.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  CertificateBody: type(CertificateBodyTypeSchema).and(
    type('unknown').describe(
      '<p>The contents of the public key certificate in PEM-encoded format.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
  PrivateKey: type(PrivateKeyTypeSchema).and(
    type('unknown').describe(
      '<p>The contents of the private key in PEM-encoded format.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
  'CertificateChain?': type(CertificateChainTypeSchema).and(
    type('unknown').describe(
      '<p>The contents of the certificate chain. This is typically a concatenation of the PEM-encoded public key certificates of the chain.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the new IAM server certificate resource. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
    ),
  ),
})

export type UploadServerCertificateRequest = typeof UploadServerCertificateRequestSchema.infer

export const UploadSigningCertificateRequestSchema = type({
  'UserName?': type(ExistingUserNameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the user the signing certificate is for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
    ),
  ),
  CertificateBody: type(CertificateBodyTypeSchema).and(
    type('unknown').describe(
      '<p>The contents of the signing certificate.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
    ),
  ),
})

export type UploadSigningCertificateRequest = typeof UploadSigningCertificateRequestSchema.infer

export const SummaryKeyTypeSchema = type.enumerated(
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
)

export type SummaryKeyType = typeof SummaryKeyTypeSchema.infer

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

export const getActionAddClientIDToOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({
      OpenIDConnectProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      ClientID: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'AddClientIDToOpenIDConnectProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionAddClientIDToOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AddClientIDToOpenIDConnectProvider'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionAddRoleToInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceProfileName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'AddRoleToInstanceProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionAddRoleToInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AddRoleToInstanceProfile'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionAddUserToGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'AddUserToGroup'",
      Version: "'2010-05-08'",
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
})

export const postActionAddUserToGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AddUserToGroup'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionAttachGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'AttachGroupPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionAttachGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AttachGroupPolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionAttachRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'AttachRolePolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionAttachRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AttachRolePolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionAttachUserPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'AttachUserPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionAttachUserPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AttachUserPolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionChangePasswordHandler = defineHandler({
  query: {
    '~standard': type({
      OldPassword: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      NewPassword: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'ChangePassword'",
      Version: "'2010-05-08'",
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
})

export const postActionChangePasswordHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ChangePassword'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionCreateAccessKeyHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'CreateAccessKey'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateAccessKeyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateAccessKey'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionCreateAccountAliasHandler = defineHandler({
  query: {
    '~standard': type({
      AccountAlias: type('string')
        .and(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      Action: "'CreateAccountAlias'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateAccountAliasHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateAccountAlias'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionCreateGroupHandler = defineHandler({
  query: {
    '~standard': type({
      'Path?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'CreateGroup'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateGroupHandler = defineHandler({
  query: { '~standard': type({ Action: "'CreateGroup'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionCreateInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceProfileName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Path?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'CreateInstanceProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateInstanceProfile'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionCreateLoginProfileHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Password: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'PasswordResetRequired?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'CreateLoginProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateLoginProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateLoginProfile'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionCreateOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({
      Url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Contains a URL that specifies the endpoint for an OpenID Connect provider.'),
      'ClientIDList?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ClientIDTypeSchema).array(),
      ),
      ThumbprintList: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ThumbprintTypeSchema).array(),
        )
        .describe('Contains a list of thumbprints of identity provider server certificates.'),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'CreateOpenIDConnectProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateOpenIDConnectProvider'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionCreatePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Path?': type('string')
        .and(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      PolicyDocument: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'CreatePolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionCreatePolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'CreatePolicy'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionCreatePolicyVersionHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      PolicyDocument: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      'SetAsDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'CreatePolicyVersion'",
      Version: "'2010-05-08'",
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
})

export const postActionCreatePolicyVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreatePolicyVersion'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionCreateRoleHandler = defineHandler({
  query: {
    '~standard': type({
      'Path?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      AssumeRolePolicyDocument: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      'Description?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'MaxSessionDuration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 3600 & number.integer <= 43200'),
      'PermissionsBoundary?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'CreateRole'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateRoleHandler = defineHandler({
  query: { '~standard': type({ Action: "'CreateRole'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionCreateSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({
      SAMLMetadataDocument: type('string')
        .narrow((data, ctx) => [...data].length >= 1000 || ctx.mustBe('at least 1000 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
        ),
      Name: type('string')
        .and(/[\w._-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'CreateSAMLProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateSAMLProvider'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionCreateServiceLinkedRoleHandler = defineHandler({
  query: {
    '~standard': type({
      AWSServiceName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Description?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'CustomSuffix?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'CreateServiceLinkedRole'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateServiceLinkedRoleHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateServiceLinkedRole'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionCreateServiceSpecificCredentialHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      ServiceName: 'string',
      Action: "'CreateServiceSpecificCredential'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateServiceSpecificCredentialHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateServiceSpecificCredential'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionCreateUserHandler = defineHandler({
  query: {
    '~standard': type({
      'Path?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'PermissionsBoundary?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'CreateUser'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateUserHandler = defineHandler({
  query: { '~standard': type({ Action: "'CreateUser'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionCreateVirtualMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({
      'Path?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      VirtualMFADeviceName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'CreateVirtualMFADevice'",
      Version: "'2010-05-08'",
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
})

export const postActionCreateVirtualMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateVirtualMFADevice'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeactivateMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Action: "'DeactivateMFADevice'",
      Version: "'2010-05-08'",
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
})

export const postActionDeactivateMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeactivateMFADevice'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteAccessKeyHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      AccessKeyId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteAccessKey'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteAccessKeyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteAccessKey'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteAccountAliasHandler = defineHandler({
  query: {
    '~standard': type({
      AccountAlias: type('string')
        .and(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      Action: "'DeleteAccountAlias'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteAccountAliasHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteAccountAlias'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteAccountPasswordPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteAccountPasswordPolicy'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const postActionDeleteAccountPasswordPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteAccountPasswordPolicy'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionDeleteGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteGroup'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteGroupHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeleteGroup'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionDeleteGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteGroupPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteGroupPolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceProfileName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteInstanceProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteInstanceProfile'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteLoginProfileHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'DeleteLoginProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteLoginProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteLoginProfile'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({
      OpenIDConnectProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'DeleteOpenIDConnectProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteOpenIDConnectProvider'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionDeletePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'DeletePolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionDeletePolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeletePolicy'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionDeletePolicyVersionHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      VersionId: type('string').and(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/),
      Action: "'DeletePolicyVersion'",
      Version: "'2010-05-08'",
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
})

export const postActionDeletePolicyVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeletePolicyVersion'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteRoleHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'DeleteRole'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteRoleHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeleteRole'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionDeleteRolePermissionsBoundaryHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'DeleteRolePermissionsBoundary'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteRolePermissionsBoundaryHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteRolePermissionsBoundary'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionDeleteRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteRolePolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteRolePolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({
      SAMLProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'DeleteSAMLProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteSAMLProvider'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteSSHPublicKeyHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      SSHPublicKeyId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteSSHPublicKey'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteSSHPublicKeyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteSSHPublicKey'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      ServerCertificateName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteServerCertificate'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteServerCertificate'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionDeleteServiceLinkedRoleHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'DeleteServiceLinkedRole'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteServiceLinkedRoleHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteServiceLinkedRole'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionDeleteServiceSpecificCredentialHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      ServiceSpecificCredentialId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteServiceSpecificCredential'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteServiceSpecificCredentialHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteServiceSpecificCredential'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionDeleteSigningCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      CertificateId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 24 || ctx.mustBe('at least 24 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteSigningCertificate'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteSigningCertificateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteSigningCertificate'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionDeleteUserHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteUser'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteUserHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeleteUser'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionDeleteUserPermissionsBoundaryHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'DeleteUserPermissionsBoundary'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteUserPermissionsBoundaryHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteUserPermissionsBoundary'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionDeleteUserPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'DeleteUserPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteUserPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteUserPolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDeleteVirtualMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Action: "'DeleteVirtualMFADevice'",
      Version: "'2010-05-08'",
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
})

export const postActionDeleteVirtualMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteVirtualMFADevice'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDetachGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'DetachGroupPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionDetachGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetachGroupPolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDetachRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'DetachRolePolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionDetachRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetachRolePolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionDetachUserPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'DetachUserPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionDetachUserPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DetachUserPolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionEnableMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      AuthenticationCode1: type('string')
        .and(/[\d]+/)
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
      AuthenticationCode2: type('string')
        .and(/[\d]+/)
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
      Action: "'EnableMFADevice'",
      Version: "'2010-05-08'",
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
})

export const postActionEnableMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'EnableMFADevice'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGenerateCredentialReportHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GenerateCredentialReport'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const postActionGenerateCredentialReportHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GenerateCredentialReport'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGenerateOrganizationsAccessReportHandler = defineHandler({
  query: {
    '~standard': type({
      EntityPath: type('string')
        .and(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/)
        .narrow((data, ctx) => [...data].length >= 19 || ctx.mustBe('at least 19 characters'))
        .narrow((data, ctx) => [...data].length <= 427 || ctx.mustBe('at most 427 characters')),
      'OrganizationsPolicyId?': type('string').and(/^p-[0-9a-zA-Z_]{8,128}$/),
      Action: "'GenerateOrganizationsAccessReport'",
      Version: "'2010-05-08'",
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
})

export const postActionGenerateOrganizationsAccessReportHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GenerateOrganizationsAccessReport'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGenerateServiceLastAccessedDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      Arn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'Granularity?': "'SERVICE_LEVEL' | 'ACTION_LEVEL'",
      Action: "'GenerateServiceLastAccessedDetails'",
      Version: "'2010-05-08'",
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
})

export const postActionGenerateServiceLastAccessedDetailsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GenerateServiceLastAccessedDetails'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGetAccessKeyLastUsedHandler = defineHandler({
  query: {
    '~standard': type({
      AccessKeyId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'GetAccessKeyLastUsed'",
      Version: "'2010-05-08'",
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
})

export const postActionGetAccessKeyLastUsedHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetAccessKeyLastUsed'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetAccountAuthorizationDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EntityTypeSchema).array(),
      ),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      Action: "'GetAccountAuthorizationDetails'",
      Version: "'2010-05-08'",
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
})

export const postActionGetAccountAuthorizationDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'GetAccountAuthorizationDetails'",
      Version: "'2010-05-08'",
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
})

export const getActionGetAccountPasswordPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetAccountPasswordPolicy'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const postActionGetAccountPasswordPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetAccountPasswordPolicy'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGetAccountSummaryHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetAccountSummary'", Version: "'2010-05-08'" })['~standard'],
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
})

export const postActionGetAccountSummaryHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetAccountSummary'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetContextKeysForCustomPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyInputList: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyDocumentTypeSchema).array(),
      ),
      Action: "'GetContextKeysForCustomPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionGetContextKeysForCustomPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetContextKeysForCustomPolicy'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGetContextKeysForPrincipalPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicySourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'PolicyInputList?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyDocumentTypeSchema).array(),
      ),
      Action: "'GetContextKeysForPrincipalPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionGetContextKeysForPrincipalPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetContextKeysForPrincipalPolicy'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGetCredentialReportHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetCredentialReport'", Version: "'2010-05-08'" })['~standard'],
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
})

export const postActionGetCredentialReportHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetCredentialReport'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'GetGroup'",
      Version: "'2010-05-08'",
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
})

export const postActionGetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'GetGroup'",
      Version: "'2010-05-08'",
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
})

export const getActionGetGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'GetGroupPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionGetGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetGroupPolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceProfileName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'GetInstanceProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionGetInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetInstanceProfile'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetLoginProfileHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'GetLoginProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionGetLoginProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetLoginProfile'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'GetMFADevice'",
      Version: "'2010-05-08'",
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
})

export const postActionGetMFADeviceHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetMFADevice'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionGetOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({
      OpenIDConnectProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'GetOpenIDConnectProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionGetOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetOpenIDConnectProvider'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGetOrganizationsAccessReportHandler = defineHandler({
  query: {
    '~standard': type({
      JobId: type('string').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'SortKey?':
        "'SERVICE_NAMESPACE_ASCENDING' | 'SERVICE_NAMESPACE_DESCENDING' | 'LAST_AUTHENTICATED_TIME_ASCENDING' | 'LAST_AUTHENTICATED_TIME_DESCENDING'",
      Action: "'GetOrganizationsAccessReport'",
      Version: "'2010-05-08'",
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
})

export const postActionGetOrganizationsAccessReportHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetOrganizationsAccessReport'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGetPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'GetPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionGetPolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetPolicy'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionGetPolicyVersionHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      VersionId: type('string').and(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/),
      Action: "'GetPolicyVersion'",
      Version: "'2010-05-08'",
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
})

export const postActionGetPolicyVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetPolicyVersion'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetRoleHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'GetRole'",
      Version: "'2010-05-08'",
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
})

export const postActionGetRoleHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetRole'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionGetRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'GetRolePolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionGetRolePolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetRolePolicy'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionGetSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({
      SAMLProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'GetSAMLProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionGetSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetSAMLProvider'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetSSHPublicKeyHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      SSHPublicKeyId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Encoding: "'SSH' | 'PEM'",
      Action: "'GetSSHPublicKey'",
      Version: "'2010-05-08'",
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
})

export const postActionGetSSHPublicKeyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetSSHPublicKey'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      ServerCertificateName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'GetServerCertificate'",
      Version: "'2010-05-08'",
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
})

export const postActionGetServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetServerCertificate'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionGetServiceLastAccessedDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      JobId: type('string').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      Action: "'GetServiceLastAccessedDetails'",
      Version: "'2010-05-08'",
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
})

export const postActionGetServiceLastAccessedDetailsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetServiceLastAccessedDetails'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGetServiceLastAccessedDetailsWithEntitiesHandler = defineHandler({
  query: {
    '~standard': type({
      JobId: type('string').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
      ServiceNamespace: type('string')
        .and(/[\w-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      Action: "'GetServiceLastAccessedDetailsWithEntities'",
      Version: "'2010-05-08'",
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
})

export const postActionGetServiceLastAccessedDetailsWithEntitiesHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'GetServiceLastAccessedDetailsWithEntities'",
      Version: "'2010-05-08'",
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
})

export const getActionGetServiceLinkedRoleDeletionStatusHandler = defineHandler({
  query: {
    '~standard': type({
      DeletionTaskId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      Action: "'GetServiceLinkedRoleDeletionStatus'",
      Version: "'2010-05-08'",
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
})

export const postActionGetServiceLinkedRoleDeletionStatusHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'GetServiceLinkedRoleDeletionStatus'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionGetUserHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'GetUser'",
      Version: "'2010-05-08'",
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
})

export const postActionGetUserHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetUser'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionGetUserPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'GetUserPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionGetUserPolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'GetUserPolicy'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionListAccessKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListAccessKeys'",
      Version: "'2010-05-08'",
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
})

export const postActionListAccessKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListAccessKeys'",
      Version: "'2010-05-08'",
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
})

export const getActionListAccountAliasesHandler = defineHandler({
  query: {
    '~standard': type({
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListAccountAliases'",
      Version: "'2010-05-08'",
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
})

export const postActionListAccountAliasesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListAccountAliases'",
      Version: "'2010-05-08'",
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
})

export const getActionListAttachedGroupPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'PathPrefix?': type('string')
        .and(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListAttachedGroupPolicies'",
      Version: "'2010-05-08'",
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
})

export const postActionListAttachedGroupPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListAttachedGroupPolicies'",
      Version: "'2010-05-08'",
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
})

export const getActionListAttachedRolePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'PathPrefix?': type('string')
        .and(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListAttachedRolePolicies'",
      Version: "'2010-05-08'",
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
})

export const postActionListAttachedRolePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListAttachedRolePolicies'",
      Version: "'2010-05-08'",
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
})

export const getActionListAttachedUserPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'PathPrefix?': type('string')
        .and(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListAttachedUserPolicies'",
      Version: "'2010-05-08'",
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
})

export const postActionListAttachedUserPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListAttachedUserPolicies'",
      Version: "'2010-05-08'",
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
})

export const getActionListEntitiesForPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'EntityFilter?': "'User' | 'Role' | 'Group' | 'LocalManagedPolicy' | 'AWSManagedPolicy'",
      'PathPrefix?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'PolicyUsageFilter?': type("'PermissionsPolicy' | 'PermissionsBoundary'").describe(
        '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
      ),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListEntitiesForPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionListEntitiesForPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListEntitiesForPolicy'",
      Version: "'2010-05-08'",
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
})

export const getActionListGroupPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListGroupPolicies'",
      Version: "'2010-05-08'",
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
})

export const postActionListGroupPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListGroupPolicies'",
      Version: "'2010-05-08'",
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
})

export const getActionListGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'PathPrefix?': type('string')
        .and(/\u002F[\u0021-\u007F]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListGroups'",
      Version: "'2010-05-08'",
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
})

export const postActionListGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListGroups'",
      Version: "'2010-05-08'",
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
})

export const getActionListGroupsForUserHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListGroupsForUser'",
      Version: "'2010-05-08'",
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
})

export const postActionListGroupsForUserHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListGroupsForUser'",
      Version: "'2010-05-08'",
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
})

export const getActionListInstanceProfileTagsHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceProfileName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListInstanceProfileTags'",
      Version: "'2010-05-08'",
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
})

export const postActionListInstanceProfileTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListInstanceProfileTags'",
      Version: "'2010-05-08'",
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
})

export const getActionListInstanceProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'PathPrefix?': type('string')
        .and(/\u002F[\u0021-\u007F]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListInstanceProfiles'",
      Version: "'2010-05-08'",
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
})

export const postActionListInstanceProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListInstanceProfiles'",
      Version: "'2010-05-08'",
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
})

export const getActionListInstanceProfilesForRoleHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListInstanceProfilesForRole'",
      Version: "'2010-05-08'",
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
})

export const postActionListInstanceProfilesForRoleHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListInstanceProfilesForRole'",
      Version: "'2010-05-08'",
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
})

export const getActionListMFADeviceTagsHandler = defineHandler({
  query: {
    '~standard': type({
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListMFADeviceTags'",
      Version: "'2010-05-08'",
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
})

export const postActionListMFADeviceTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListMFADeviceTags'",
      Version: "'2010-05-08'",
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
})

export const getActionListMFADevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListMFADevices'",
      Version: "'2010-05-08'",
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
})

export const postActionListMFADevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListMFADevices'",
      Version: "'2010-05-08'",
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
})

export const getActionListOpenIDConnectProviderTagsHandler = defineHandler({
  query: {
    '~standard': type({
      OpenIDConnectProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListOpenIDConnectProviderTags'",
      Version: "'2010-05-08'",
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
})

export const postActionListOpenIDConnectProviderTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListOpenIDConnectProviderTags'",
      Version: "'2010-05-08'",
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
})

export const getActionListOpenIDConnectProvidersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListOpenIDConnectProviders'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const postActionListOpenIDConnectProvidersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListOpenIDConnectProviders'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionListPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'Scope?': "'All' | 'AWS' | 'Local'",
      'OnlyAttached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PathPrefix?': type('string')
        .and(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'PolicyUsageFilter?': type("'PermissionsPolicy' | 'PermissionsBoundary'").describe(
        '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
      ),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListPolicies'",
      Version: "'2010-05-08'",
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
})

export const postActionListPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListPolicies'",
      Version: "'2010-05-08'",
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
})

export const getActionListPoliciesGrantingServiceAccessHandler = defineHandler({
  query: {
    '~standard': type({
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      Arn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      ServiceNamespaces: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ServiceNamespaceTypeSchema).array()).and(type('1 <= unknown[] <= 200')),
      ),
      Action: "'ListPoliciesGrantingServiceAccess'",
      Version: "'2010-05-08'",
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
})

export const postActionListPoliciesGrantingServiceAccessHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListPoliciesGrantingServiceAccess'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionListPolicyTagsHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListPolicyTags'",
      Version: "'2010-05-08'",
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
})

export const postActionListPolicyTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListPolicyTags'",
      Version: "'2010-05-08'",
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
})

export const getActionListPolicyVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListPolicyVersions'",
      Version: "'2010-05-08'",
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
})

export const postActionListPolicyVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListPolicyVersions'",
      Version: "'2010-05-08'",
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
})

export const getActionListRolePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListRolePolicies'",
      Version: "'2010-05-08'",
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
})

export const postActionListRolePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListRolePolicies'",
      Version: "'2010-05-08'",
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
})

export const getActionListRoleTagsHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListRoleTags'",
      Version: "'2010-05-08'",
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
})

export const postActionListRoleTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListRoleTags'",
      Version: "'2010-05-08'",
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
})

export const getActionListRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'PathPrefix?': type('string')
        .and(/\u002F[\u0021-\u007F]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListRoles'",
      Version: "'2010-05-08'",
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
})

export const postActionListRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListRoles'",
      Version: "'2010-05-08'",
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
})

export const getActionListSAMLProviderTagsHandler = defineHandler({
  query: {
    '~standard': type({
      SAMLProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListSAMLProviderTags'",
      Version: "'2010-05-08'",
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
})

export const postActionListSAMLProviderTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListSAMLProviderTags'",
      Version: "'2010-05-08'",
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
})

export const getActionListSAMLProvidersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListSAMLProviders'", Version: "'2010-05-08'" })['~standard'],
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
})

export const postActionListSAMLProvidersHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListSAMLProviders'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionListSSHPublicKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListSSHPublicKeys'",
      Version: "'2010-05-08'",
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
})

export const postActionListSSHPublicKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListSSHPublicKeys'",
      Version: "'2010-05-08'",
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
})

export const getActionListServerCertificateTagsHandler = defineHandler({
  query: {
    '~standard': type({
      ServerCertificateName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListServerCertificateTags'",
      Version: "'2010-05-08'",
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
})

export const postActionListServerCertificateTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListServerCertificateTags'",
      Version: "'2010-05-08'",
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
})

export const getActionListServerCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'PathPrefix?': type('string')
        .and(/\u002F[\u0021-\u007F]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListServerCertificates'",
      Version: "'2010-05-08'",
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
})

export const postActionListServerCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListServerCertificates'",
      Version: "'2010-05-08'",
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
})

export const getActionListServiceSpecificCredentialsHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'ServiceName?': 'string',
      Action: "'ListServiceSpecificCredentials'",
      Version: "'2010-05-08'",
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
})

export const postActionListServiceSpecificCredentialsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ListServiceSpecificCredentials'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionListSigningCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListSigningCertificates'",
      Version: "'2010-05-08'",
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
})

export const postActionListSigningCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListSigningCertificates'",
      Version: "'2010-05-08'",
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
})

export const getActionListUserPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListUserPolicies'",
      Version: "'2010-05-08'",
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
})

export const postActionListUserPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListUserPolicies'",
      Version: "'2010-05-08'",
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
})

export const getActionListUserTagsHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListUserTags'",
      Version: "'2010-05-08'",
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
})

export const postActionListUserTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListUserTags'",
      Version: "'2010-05-08'",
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
})

export const getActionListUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'PathPrefix?': type('string')
        .and(/\u002F[\u0021-\u007F]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListUsers'",
      Version: "'2010-05-08'",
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
})

export const postActionListUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListUsers'",
      Version: "'2010-05-08'",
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
})

export const getActionListVirtualMFADevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'AssignmentStatus?': "'Assigned' | 'Unassigned' | 'Any'",
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      Action: "'ListVirtualMFADevices'",
      Version: "'2010-05-08'",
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
})

export const postActionListVirtualMFADevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'ListVirtualMFADevices'",
      Version: "'2010-05-08'",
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
})

export const getActionPutGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyDocument: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      Action: "'PutGroupPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionPutGroupPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutGroupPolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionPutRolePermissionsBoundaryHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PermissionsBoundary: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'PutRolePermissionsBoundary'",
      Version: "'2010-05-08'",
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
})

export const postActionPutRolePermissionsBoundaryHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutRolePermissionsBoundary'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionPutRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyDocument: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      Action: "'PutRolePolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionPutRolePolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'PutRolePolicy'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionPutUserPermissionsBoundaryHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PermissionsBoundary: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'PutUserPermissionsBoundary'",
      Version: "'2010-05-08'",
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
})

export const postActionPutUserPermissionsBoundaryHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'PutUserPermissionsBoundary'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionPutUserPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PolicyDocument: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      Action: "'PutUserPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionPutUserPolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'PutUserPolicy'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionRemoveClientIDFromOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({
      OpenIDConnectProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      ClientID: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: "'RemoveClientIDFromOpenIDConnectProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionRemoveClientIDFromOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'RemoveClientIDFromOpenIDConnectProvider'",
      Version: "'2010-05-08'",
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
})

export const getActionRemoveRoleFromInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceProfileName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'RemoveRoleFromInstanceProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionRemoveRoleFromInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RemoveRoleFromInstanceProfile'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionRemoveUserFromGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'RemoveUserFromGroup'",
      Version: "'2010-05-08'",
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
})

export const postActionRemoveUserFromGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RemoveUserFromGroup'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionResetServiceSpecificCredentialHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      ServiceSpecificCredentialId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'ResetServiceSpecificCredential'",
      Version: "'2010-05-08'",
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
})

export const postActionResetServiceSpecificCredentialHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ResetServiceSpecificCredential'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionResyncMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      AuthenticationCode1: type('string')
        .and(/[\d]+/)
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
      AuthenticationCode2: type('string')
        .and(/[\d]+/)
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
      Action: "'ResyncMFADevice'",
      Version: "'2010-05-08'",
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
})

export const postActionResyncMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ResyncMFADevice'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionSetDefaultPolicyVersionHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      VersionId: type('string').and(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/),
      Action: "'SetDefaultPolicyVersion'",
      Version: "'2010-05-08'",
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
})

export const postActionSetDefaultPolicyVersionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetDefaultPolicyVersion'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionSetSecurityTokenServicePreferencesHandler = defineHandler({
  query: {
    '~standard': type({
      GlobalEndpointTokenVersion: "'v1Token' | 'v2Token'",
      Action: "'SetSecurityTokenServicePreferences'",
      Version: "'2010-05-08'",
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
})

export const postActionSetSecurityTokenServicePreferencesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetSecurityTokenServicePreferences'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionSimulateCustomPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyInputList: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyDocumentTypeSchema).array(),
      ),
      'PermissionsBoundaryPolicyInputList?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyDocumentTypeSchema).array(),
      ),
      ActionNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ActionNameTypeSchema).array(),
      ),
      'ResourceArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceNameTypeSchema).array(),
      ),
      'ResourcePolicy?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      'ResourceOwner?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'CallerArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'ContextEntries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ContextKeyName?': type(ContextKeyNameTypeSchema).and(
              type('unknown').describe(
                'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
              ),
            ),
            'ContextKeyValues?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ContextKeyValueTypeSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
              ),
            ),
            'ContextKeyType?': type(ContextKeyTypeEnumSchema).and(
              type('unknown').describe(
                'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
              ),
            ),
          }).describe(
            '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
          ),
        ).array(),
      ),
      'ResourceHandlingOption?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      Action: "'SimulateCustomPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionSimulateCustomPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'SimulateCustomPolicy'",
      Version: "'2010-05-08'",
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
})

export const getActionSimulatePrincipalPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicySourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      'PolicyInputList?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyDocumentTypeSchema).array(),
      ),
      'PermissionsBoundaryPolicyInputList?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PolicyDocumentTypeSchema).array(),
      ),
      ActionNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ActionNameTypeSchema).array(),
      ),
      'ResourceArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceNameTypeSchema).array(),
      ),
      'ResourcePolicy?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      'ResourceOwner?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'CallerArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'ContextEntries?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'ContextKeyName?': type(ContextKeyNameTypeSchema).and(
              type('unknown').describe(
                'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
              ),
            ),
            'ContextKeyValues?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ContextKeyValueTypeSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
              ),
            ),
            'ContextKeyType?': type(ContextKeyTypeEnumSchema).and(
              type('unknown').describe(
                'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
              ),
            ),
          }).describe(
            '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
          ),
        ).array(),
      ),
      'ResourceHandlingOption?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      Action: "'SimulatePrincipalPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionSimulatePrincipalPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxItems?': 'string',
      'Marker?': 'string',
      Action: "'SimulatePrincipalPolicy'",
      Version: "'2010-05-08'",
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
})

export const getActionTagInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceProfileName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'TagInstanceProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionTagInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'TagInstanceProfile'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionTagMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'TagMFADevice'",
      Version: "'2010-05-08'",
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
})

export const postActionTagMFADeviceHandler = defineHandler({
  query: { '~standard': type({ Action: "'TagMFADevice'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionTagOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({
      OpenIDConnectProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'TagOpenIDConnectProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionTagOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'TagOpenIDConnectProvider'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionTagPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'TagPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionTagPolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'TagPolicy'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionTagRoleHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'TagRole'",
      Version: "'2010-05-08'",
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
})

export const postActionTagRoleHandler = defineHandler({
  query: { '~standard': type({ Action: "'TagRole'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionTagSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({
      SAMLProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'TagSAMLProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionTagSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'TagSAMLProvider'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionTagServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      ServerCertificateName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'TagServerCertificate'",
      Version: "'2010-05-08'",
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
})

export const postActionTagServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'TagServerCertificate'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionTagUserHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'TagUser'",
      Version: "'2010-05-08'",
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
})

export const postActionTagUserHandler = defineHandler({
  query: { '~standard': type({ Action: "'TagUser'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionUntagInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({
      InstanceProfileName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'UntagInstanceProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionUntagInstanceProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UntagInstanceProfile'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUntagMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'UntagMFADevice'",
      Version: "'2010-05-08'",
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
})

export const postActionUntagMFADeviceHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UntagMFADevice'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUntagOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({
      OpenIDConnectProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'UntagOpenIDConnectProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionUntagOpenIDConnectProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UntagOpenIDConnectProvider'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionUntagPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'UntagPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionUntagPolicyHandler = defineHandler({
  query: { '~standard': type({ Action: "'UntagPolicy'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionUntagRoleHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'UntagRole'",
      Version: "'2010-05-08'",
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
})

export const postActionUntagRoleHandler = defineHandler({
  query: { '~standard': type({ Action: "'UntagRole'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionUntagSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({
      SAMLProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'UntagSAMLProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionUntagSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UntagSAMLProvider'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUntagServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      ServerCertificateName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'UntagServerCertificate'",
      Version: "'2010-05-08'",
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
})

export const postActionUntagServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UntagServerCertificate'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUntagUserHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'UntagUser'",
      Version: "'2010-05-08'",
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
})

export const postActionUntagUserHandler = defineHandler({
  query: { '~standard': type({ Action: "'UntagUser'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionUpdateAccessKeyHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      AccessKeyId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Status: "'Active' | 'Inactive'",
      Action: "'UpdateAccessKey'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateAccessKeyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateAccessKey'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUpdateAccountPasswordPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      'MinimumPasswordLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 6 & number.integer <= 128'),
      'RequireSymbols?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'RequireNumbers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'RequireUppercaseCharacters?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'RequireLowercaseCharacters?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'AllowUsersToChangePassword?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'MaxPasswordAge?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1095'),
      'PasswordReusePrevention?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 24'),
      'HardExpiry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: "'UpdateAccountPasswordPolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateAccountPasswordPolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateAccountPasswordPolicy'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionUpdateAssumeRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      PolicyDocument: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      Action: "'UpdateAssumeRolePolicy'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateAssumeRolePolicyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateAssumeRolePolicy'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUpdateGroupHandler = defineHandler({
  query: {
    '~standard': type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'NewPath?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'NewGroupName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'UpdateGroup'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateGroupHandler = defineHandler({
  query: { '~standard': type({ Action: "'UpdateGroup'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionUpdateLoginProfileHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'Password?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'PasswordResetRequired?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: "'UpdateLoginProfile'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateLoginProfileHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateLoginProfile'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUpdateOpenIDConnectProviderThumbprintHandler = defineHandler({
  query: {
    '~standard': type({
      OpenIDConnectProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      ThumbprintList: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ThumbprintTypeSchema).array(),
        )
        .describe('Contains a list of thumbprints of identity provider server certificates.'),
      Action: "'UpdateOpenIDConnectProviderThumbprint'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateOpenIDConnectProviderThumbprintHandler = defineHandler({
  query: {
    '~standard': type({
      Action: "'UpdateOpenIDConnectProviderThumbprint'",
      Version: "'2010-05-08'",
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
})

export const getActionUpdateRoleHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'Description?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'MaxSessionDuration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 3600 & number.integer <= 43200'),
      Action: "'UpdateRole'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateRoleHandler = defineHandler({
  query: { '~standard': type({ Action: "'UpdateRole'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionUpdateRoleDescriptionHandler = defineHandler({
  query: {
    '~standard': type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Description: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      Action: "'UpdateRoleDescription'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateRoleDescriptionHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateRoleDescription'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUpdateSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({
      SAMLMetadataDocument: type('string')
        .narrow((data, ctx) => [...data].length >= 1000 || ctx.mustBe('at least 1000 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
        ),
      SAMLProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: "'UpdateSAMLProvider'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateSAMLProviderHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateSAMLProvider'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUpdateSSHPublicKeyHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      SSHPublicKeyId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Status: "'Active' | 'Inactive'",
      Action: "'UpdateSSHPublicKey'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateSSHPublicKeyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateSSHPublicKey'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUpdateServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      ServerCertificateName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'NewPath?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'NewServerCertificateName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: "'UpdateServerCertificate'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateServerCertificate'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionUpdateServiceSpecificCredentialHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      ServiceSpecificCredentialId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Status: "'Active' | 'Inactive'",
      Action: "'UpdateServiceSpecificCredential'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateServiceSpecificCredentialHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateServiceSpecificCredential'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionUpdateSigningCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      CertificateId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 24 || ctx.mustBe('at least 24 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Status: "'Active' | 'Inactive'",
      Action: "'UpdateSigningCertificate'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateSigningCertificateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UpdateSigningCertificate'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionUpdateUserHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'NewPath?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'NewUserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: "'UpdateUser'",
      Version: "'2010-05-08'",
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
})

export const postActionUpdateUserHandler = defineHandler({
  query: { '~standard': type({ Action: "'UpdateUser'", Version: "'2010-05-08'" })['~standard'] },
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
})

export const getActionUploadSSHPublicKeyHandler = defineHandler({
  query: {
    '~standard': type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      SSHPublicKeyBody: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      Action: "'UploadSSHPublicKey'",
      Version: "'2010-05-08'",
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
})

export const postActionUploadSSHPublicKeyHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UploadSSHPublicKey'", Version: "'2010-05-08'" })['~standard'],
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
})

export const getActionUploadServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      'Path?': type('string')
        .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      ServerCertificateName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      CertificateBody: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      PrivateKey: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'CertificateChain?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
        ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] <= 50')),
      ),
      Action: "'UploadServerCertificate'",
      Version: "'2010-05-08'",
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
})

export const postActionUploadServerCertificateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UploadServerCertificate'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})

export const getActionUploadSigningCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      CertificateBody: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      Action: "'UploadSigningCertificate'",
      Version: "'2010-05-08'",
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
})

export const postActionUploadSigningCertificateHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'UploadSigningCertificate'", Version: "'2010-05-08'" })[
      '~standard'
    ],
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
})
