import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const NoSuchEntityExceptionSchema = v.any()

export type NoSuchEntityException = v.InferOutput<typeof NoSuchEntityExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ServiceFailureExceptionSchema = v.any()

export type ServiceFailureException = v.InferOutput<typeof ServiceFailureExceptionSchema>

export const EntityAlreadyExistsExceptionSchema = v.any()

export type EntityAlreadyExistsException = v.InferOutput<typeof EntityAlreadyExistsExceptionSchema>

export const UnmodifiableEntityExceptionSchema = v.any()

export type UnmodifiableEntityException = v.InferOutput<typeof UnmodifiableEntityExceptionSchema>

export const PolicyNotAttachableExceptionSchema = v.any()

export type PolicyNotAttachableException = v.InferOutput<typeof PolicyNotAttachableExceptionSchema>

export const InvalidUserTypeExceptionSchema = v.any()

export type InvalidUserTypeException = v.InferOutput<typeof InvalidUserTypeExceptionSchema>

export const EntityTemporarilyUnmodifiableExceptionSchema = v.any()

export type EntityTemporarilyUnmodifiableException = v.InferOutput<
  typeof EntityTemporarilyUnmodifiableExceptionSchema
>

export const PasswordPolicyViolationExceptionSchema = v.any()

export type PasswordPolicyViolationException = v.InferOutput<
  typeof PasswordPolicyViolationExceptionSchema
>

export const UserNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type UserNameType = v.InferOutput<typeof UserNameTypeSchema>

export const AccessKeyIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w]+/),
  v.minCodePoints(16),
  v.maxCodePoints(128),
)

export type AccessKeyIdType = v.InferOutput<typeof AccessKeyIdTypeSchema>

export const StatusTypeSchema = v.picklist(['Active', 'Inactive'])

export type StatusType = v.InferOutput<typeof StatusTypeSchema>

export const AccessKeySecretTypeSchema = v.string()

export type AccessKeySecretType = v.InferOutput<typeof AccessKeySecretTypeSchema>

export const DateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateType = v.InferOutput<typeof DateTypeSchema>

export const AccessKeySchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IAM user that the access key is associated with.'),
      ),
    ]),
    AccessKeyId: v.intersect([
      AccessKeyIdTypeSchema,
      v.pipe(v.any(), v.description('The ID for this access key.')),
    ]),
    Status: v.intersect([
      StatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the access key. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not. ',
        ),
      ),
    ]),
    SecretAccessKey: v.intersect([
      AccessKeySecretTypeSchema,
      v.pipe(v.any(), v.description('The secret key used to sign requests.')),
    ]),
    CreateDate: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the access key was created.')),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about an Amazon Web Services access key.</p> <p> This data type is used as a response element in the <a>CreateAccessKey</a> and <a>ListAccessKeys</a> operations. </p> <note> <p>The <code>SecretAccessKey</code> value is returned only in response to <a>CreateAccessKey</a>. You can get a secret access key only when you first create an access key; you cannot recover the secret access key later. If you lose a secret access key, you must create a new access key.</p> </note>',
  ),
)

export type AccessKey = v.InferOutput<typeof AccessKeySchema>

export const CreateAccessKeyResponseSchema = v.pipe(
  v.object({
    AccessKey: v.intersect([
      AccessKeySchema,
      v.pipe(v.any(), v.description('A structure with details about the access key.')),
    ]),
  }),
  v.description('Contains the response to a successful <a>CreateAccessKey</a> request. '),
  v.metadata({
    examples: [
      {
        AccessKey: {
          AccessKeyId: 'AKIAIOSFODNN7EXAMPLE',
          CreateDate: '2015-03-09T18:39:23.411Z',
          SecretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYzEXAMPLEKEY',
          Status: 'Active',
          UserName: 'Bob',
        },
      },
    ],
  }),
)

export type CreateAccessKeyResponse = v.InferOutput<typeof CreateAccessKeyResponseSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const PathTypeSchema = v.pipe(
  v.string(),
  v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type PathType = v.InferOutput<typeof PathTypeSchema>

export const GroupNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type GroupNameType = v.InferOutput<typeof GroupNameTypeSchema>

export const IdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w]+/),
  v.minCodePoints(16),
  v.maxCodePoints(128),
)

export type IdType = v.InferOutput<typeof IdTypeSchema>

export const ArnTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.description(
    '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
  ),
)

export type ArnType = v.InferOutput<typeof ArnTypeSchema>

export const GroupSchema = v.pipe(
  v.object({
    Path: v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    GroupName: v.intersect([
      GroupNameTypeSchema,
      v.pipe(v.any(), v.description('The friendly name that identifies the group.')),
    ]),
    GroupId: v.intersect([
      IdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    Arn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) specifying the group. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    CreateDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the group was created.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains information about an IAM group entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateGroup</a> </p> </li> <li> <p> <a>GetGroup</a> </p> </li> <li> <p> <a>ListGroups</a> </p> </li> </ul>',
  ),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const CreateGroupResponseSchema = v.pipe(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(v.any(), v.description('A structure containing details about the new group.')),
    ]),
  }),
  v.description('Contains the response to a successful <a>CreateGroup</a> request. '),
  v.metadata({
    examples: [
      {
        Group: {
          Arn: 'arn:aws:iam::123456789012:group/Admins',
          CreateDate: '2015-03-09T20:30:24.940Z',
          GroupId: 'AIDGPMS9RO4H3FEXAMPLE',
          GroupName: 'Admins',
          Path: '/',
        },
      },
    ],
  }),
)

export type CreateGroupResponse = v.InferOutput<typeof CreateGroupResponseSchema>

export const InstanceProfileNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type InstanceProfileNameType = v.InferOutput<typeof InstanceProfileNameTypeSchema>

export const RoleNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type RoleNameType = v.InferOutput<typeof RoleNameTypeSchema>

export const PolicyDocumentTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(131072),
)

export type PolicyDocumentType = v.InferOutput<typeof PolicyDocumentTypeSchema>

export const RoleDescriptionTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
  v.maxCodePoints(1000),
)

export type RoleDescriptionType = v.InferOutput<typeof RoleDescriptionTypeSchema>

export const RoleMaxSessionDurationTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(3600),
  v.maxValue(43200),
)

export type RoleMaxSessionDurationType = v.InferOutput<typeof RoleMaxSessionDurationTypeSchema>

export const PermissionsBoundaryAttachmentTypeSchema = v.literal('PermissionsBoundaryPolicy')

export type PermissionsBoundaryAttachmentType = v.InferOutput<
  typeof PermissionsBoundaryAttachmentTypeSchema
>

export const AttachedPermissionsBoundarySchema = v.pipe(
  v.partial(
    v.object({
      PermissionsBoundaryType: v.intersect([
        PermissionsBoundaryAttachmentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The permissions boundary usage type that indicates what type of IAM resource is used as the permissions boundary for an entity. This data type can only have a value of <code>Policy</code>.',
          ),
        ),
      ]),
      PermissionsBoundaryArn: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ARN of the policy used to set the permissions boundary for the user or role.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about an attached permissions boundary.</p> <p>An attached permissions boundary is a managed policy that has been attached to a user or role to set the permissions boundary.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
  ),
)

export type AttachedPermissionsBoundary = v.InferOutput<typeof AttachedPermissionsBoundarySchema>

export const TagKeyTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeyType = v.InferOutput<typeof TagKeyTypeSchema>

export const TagValueTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValueType = v.InferOutput<typeof TagValueTypeSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key name that can be used to look up or retrieve the associated value. For example, <code>Department</code> or <code>Cost Center</code> are common choices.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The value associated with this tag. For example, tags with a key name of <code>Department</code> could have values such as <code>Human Resources</code>, <code>Accounting</code>, and <code>Support</code>. Tags with a key name of <code>Cost Center</code> might have values that consist of the number associated with the different cost centers in your company. Typically, many resources have tags with the same key name but with different values.</p> <note> <p>Amazon Web Services always interprets the tag <code>Value</code> as a single string. If you need to store an array, you can store comma-separated values in the string. However, you must interpret the value in your code.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description(
    'A structure that represents user-provided metadata that can be associated with an IAM resource. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListTypeSchema = v.pipe(v.array(TagSchema), v.maxLength(50))

export type TagListType = v.InferOutput<typeof TagListTypeSchema>

export const StringTypeSchema = v.string()

export type StringType = v.InferOutput<typeof StringTypeSchema>

export const RoleLastUsedSchema = v.pipe(
  v.partial(
    v.object({
      LastUsedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a> that the role was last used.</p> <p>This field is null if the role has not been used within the IAM tracking period. For more information about the tracking period, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM User Guide</i>. </p>',
          ),
        ),
      ]),
      Region: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Web Services Region in which the role was last used.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM user Guide</i>.</p> <p>This data type is returned as a response element in the <a>GetRole</a> and <a>GetAccountAuthorizationDetails</a> operations.</p>',
  ),
)

export type RoleLastUsed = v.InferOutput<typeof RoleLastUsedSchema>

export const RoleSchema = v.pipe(
  v.object({
    Path: v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    RoleName: v.intersect([
      RoleNameTypeSchema,
      v.pipe(v.any(), v.description('The friendly name that identifies the role.')),
    ]),
    RoleId: v.intersect([
      IdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    Arn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) specifying the role. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i> guide. ',
        ),
      ),
    ]),
    CreateDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the role was created.',
        ),
      ),
    ]),
    AssumeRolePolicyDocument: v.optional(
      v.intersect([
        PolicyDocumentTypeSchema,
        v.pipe(
          v.any(),
          v.description('The policy that grants an entity permission to assume the role.'),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        RoleDescriptionTypeSchema,
        v.pipe(v.any(), v.description('A description of the role that you provide.')),
      ]),
    ),
    MaxSessionDuration: v.optional(
      v.intersect([
        RoleMaxSessionDurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum session duration (in seconds) for the specified role. Anyone who uses the CLI, or API to assume the role can specify the duration using the optional <code>DurationSeconds</code> API parameter or <code>duration-seconds</code> CLI parameter.',
          ),
        ),
      ]),
    ),
    PermissionsBoundary: v.optional(
      v.intersect([
        AttachedPermissionsBoundarySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the policy used to set the permissions boundary for the role.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    ),
    RoleLastUsed: v.optional(
      v.intersect([
        RoleLastUsedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM user Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains information about an IAM role. This structure is returned as a response element in several API operations that interact with roles.',
  ),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RoleListTypeSchema = v.pipe(
  v.array(RoleSchema),
  v.description(
    '<p>Contains a list of IAM roles.</p> <p>This data type is used as a response element in the <a>ListRoles</a> operation.</p>',
  ),
)

export type RoleListType = v.InferOutput<typeof RoleListTypeSchema>

export const InstanceProfileSchema = v.pipe(
  v.object({
    Path: v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The path to the instance profile. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    InstanceProfileName: v.intersect([
      InstanceProfileNameTypeSchema,
      v.pipe(v.any(), v.description('The name identifying the instance profile.')),
    ]),
    InstanceProfileId: v.intersect([
      IdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The stable and unique string identifying the instance profile. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    Arn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) specifying the instance profile. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    CreateDate: v.intersect([
      DateTypeSchema,
      v.pipe(v.any(), v.description('The date when the instance profile was created.')),
    ]),
    Roles: v.intersect([
      RoleListTypeSchema,
      v.pipe(v.any(), v.description('The role associated with the instance profile.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about an instance profile.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateInstanceProfile</a> </p> </li> <li> <p> <a>GetInstanceProfile</a> </p> </li> <li> <p> <a>ListInstanceProfiles</a> </p> </li> <li> <p> <a>ListInstanceProfilesForRole</a> </p> </li> </ul>',
  ),
)

export type InstanceProfile = v.InferOutput<typeof InstanceProfileSchema>

export const CreateInstanceProfileResponseSchema = v.pipe(
  v.object({
    InstanceProfile: v.intersect([
      InstanceProfileSchema,
      v.pipe(
        v.any(),
        v.description('A structure containing details about the new instance profile.'),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>CreateInstanceProfile</a> request. '),
  v.metadata({
    examples: [
      {
        InstanceProfile: {
          Arn: 'arn:aws:iam::123456789012:instance-profile/Webserver',
          CreateDate: '2015-03-09T20:33:19.626Z',
          InstanceProfileId: 'AIPAJMBYC7DLSPEXAMPLE',
          InstanceProfileName: 'Webserver',
          Path: '/',
          Roles: [],
        },
      },
    ],
  }),
)

export type CreateInstanceProfileResponse = v.InferOutput<
  typeof CreateInstanceProfileResponseSchema
>

export const BooleanTypeSchema = v.boolean()

export type BooleanType = v.InferOutput<typeof BooleanTypeSchema>

export const LoginProfileSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the user, which can be used for signing in to the Amazon Web Services Management Console.',
        ),
      ),
    ]),
    CreateDate: v.intersect([
      DateTypeSchema,
      v.pipe(v.any(), v.description('The date when the password for the user was created.')),
    ]),
    PasswordResetRequired: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the user is required to set a new password on next sign-in.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains the user name and password create date for a user.</p> <p> This data type is used as a response element in the <a>CreateLoginProfile</a> and <a>GetLoginProfile</a> operations. </p>',
  ),
)

export type LoginProfile = v.InferOutput<typeof LoginProfileSchema>

export const CreateLoginProfileResponseSchema = v.pipe(
  v.object({
    LoginProfile: v.intersect([
      LoginProfileSchema,
      v.pipe(
        v.any(),
        v.description('A structure containing the user name and password create date.'),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>CreateLoginProfile</a> request. '),
  v.metadata({
    examples: [
      {
        LoginProfile: {
          CreateDate: '2015-03-10T20:55:40.274Z',
          PasswordResetRequired: true,
          UserName: 'Bob',
        },
      },
    ],
  }),
)

export type CreateLoginProfileResponse = v.InferOutput<typeof CreateLoginProfileResponseSchema>

export const CreateOpenIDConnectProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      OpenIDConnectProviderArn: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the new IAM OpenID Connect provider that is created. For more information, see <a>OpenIDConnectProviderListEntry</a>. ',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the new IAM OIDC provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the response to a successful <a>CreateOpenIDConnectProvider</a> request. ',
  ),
  v.metadata({
    examples: [
      { OpenIDConnectProviderArn: 'arn:aws:iam::123456789012:oidc-provider/server.example.com' },
    ],
  }),
)

export type CreateOpenIDConnectProviderResponse = v.InferOutput<
  typeof CreateOpenIDConnectProviderResponseSchema
>

export const ClientIDTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type ClientIDType = v.InferOutput<typeof ClientIDTypeSchema>

export const ThumbprintTypeSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(40)),
  v.description(
    "<p>Contains a thumbprint for an identity provider's server certificate.</p> <p>The identity provider's server certificate thumbprint is the hex-encoded SHA-1 hash value of the self-signed X.509 certificate. This thumbprint is used by the domain where the OpenID Connect provider makes its keys available. The thumbprint is always a 40-character string.</p>",
  ),
)

export type ThumbprintType = v.InferOutput<typeof ThumbprintTypeSchema>

export const PolicyNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PolicyNameType = v.InferOutput<typeof PolicyNameTypeSchema>

export const PolicyPathTypeSchema = v.pipe(
  v.string(),
  v.regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type PolicyPathType = v.InferOutput<typeof PolicyPathTypeSchema>

export const PolicyVersionIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/),
)

export type PolicyVersionIdType = v.InferOutput<typeof PolicyVersionIdTypeSchema>

export const AttachmentCountTypeSchema = v.pipe(v.number(), v.integer())

export type AttachmentCountType = v.InferOutput<typeof AttachmentCountTypeSchema>

export const PolicyDescriptionTypeSchema = v.pipe(v.string(), v.maxCodePoints(1000))

export type PolicyDescriptionType = v.InferOutput<typeof PolicyDescriptionTypeSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      PolicyName: v.intersect([
        PolicyNameTypeSchema,
        v.pipe(v.any(), v.description('The friendly name (not ARN) identifying the policy.')),
      ]),
      PolicyId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The stable and unique string identifying the policy.</p> <p>For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
      Arn: ArnTypeSchema,
      Path: v.intersect([
        PolicyPathTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path to the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
      DefaultVersionId: v.intersect([
        PolicyVersionIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the version of the policy that is set as the default version.',
          ),
        ),
      ]),
      AttachmentCount: v.intersect([
        AttachmentCountTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of entities (users, groups, and roles) that the policy is attached to.',
          ),
        ),
      ]),
      PermissionsBoundaryUsageCount: v.intersect([
        AttachmentCountTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of entities (users and roles) for which the policy is used to set the permissions boundary. </p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
      IsAttachable: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the policy can be attached to an IAM user, group, or role.',
          ),
        ),
      ]),
      Description: v.intersect([
        PolicyDescriptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A friendly description of the policy.</p> <p>This element is included in the response to the <a>GetPolicy</a> operation. It is not included in the response to the <a>ListPolicies</a> operation. </p>',
          ),
        ),
      ]),
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was created.',
          ),
        ),
      ]),
      UpdateDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was last updated.</p> <p>When a policy has only one version, this field contains the date and time when the policy was created. When a policy has more than one version, this field contains the date and time when the most recent policy version was created.</p>',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicy</a>, <a>GetPolicy</a>, and <a>ListPolicies</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const CreatePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        PolicySchema,
        v.pipe(v.any(), v.description('A structure containing details about the new policy.')),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>CreatePolicy</a> request. '),
)

export type CreatePolicyResponse = v.InferOutput<typeof CreatePolicyResponseSchema>

export const MalformedPolicyDocumentExceptionSchema = v.any()

export type MalformedPolicyDocumentException = v.InferOutput<
  typeof MalformedPolicyDocumentExceptionSchema
>

export const PolicyVersionSchema = v.pipe(
  v.partial(
    v.object({
      Document: v.intersect([
        PolicyDocumentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The policy document.</p> <p>The policy document is returned in the response to the <a>GetPolicyVersion</a> and <a>GetAccountAuthorizationDetails</a> operations. It is not returned in the response to the <a>CreatePolicyVersion</a> or <a>ListPolicyVersions</a> operations. </p> <p>The policy document returned in this structure is URL-encoded compliant with <a href="https://tools.ietf.org/html/rfc3986">RFC 3986</a>. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the <code>decode</code> method of the <code>java.net.URLDecoder</code> utility class in the Java SDK. Other languages and SDKs provide similar functionality.</p>',
          ),
        ),
      ]),
      VersionId: v.intersect([
        PolicyVersionIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier for the policy version.</p> <p>Policy version identifiers always begin with <code>v</code> (always lowercase). When a policy is created, the first policy version is <code>v1</code>. </p>',
          ),
        ),
      ]),
      IsDefaultVersion: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the policy version is set as the policy's default version.",
          ),
        ),
      ]),
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy version was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about a version of a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicyVersion</a>, <a>GetPolicyVersion</a>, <a>ListPolicyVersions</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  ),
)

export type PolicyVersion = v.InferOutput<typeof PolicyVersionSchema>

export const CreatePolicyVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyVersion: v.intersect([
        PolicyVersionSchema,
        v.pipe(
          v.any(),
          v.description('A structure containing details about the new policy version.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>CreatePolicyVersion</a> request. '),
)

export type CreatePolicyVersionResponse = v.InferOutput<typeof CreatePolicyVersionResponseSchema>

export const CreateRoleResponseSchema = v.pipe(
  v.object({
    Role: v.intersect([
      RoleSchema,
      v.pipe(v.any(), v.description('A structure containing details about the new role.')),
    ]),
  }),
  v.description('Contains the response to a successful <a>CreateRole</a> request. '),
  v.metadata({
    examples: [
      {
        Role: {
          Arn: 'arn:aws:iam::123456789012:role/Test-Role',
          AssumeRolePolicyDocument: '<URL-encoded-JSON>',
          CreateDate: '2013-06-07T20:43:32.821Z',
          Path: '/',
          RoleId: 'AKIAIOSFODNN7EXAMPLE',
          RoleName: 'Test-Role',
        },
      },
    ],
  }),
)

export type CreateRoleResponse = v.InferOutput<typeof CreateRoleResponseSchema>

export const CreateSAMLProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      SAMLProviderArn: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the new SAML provider resource in IAM.'),
        ),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the new IAM SAML provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>CreateSAMLProvider</a> request. '),
)

export type CreateSAMLProviderResponse = v.InferOutput<typeof CreateSAMLProviderResponseSchema>

export const CreateServiceLinkedRoleResponseSchema = v.partial(
  v.object({
    Role: v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description('A <a>Role</a> object that contains details about the newly created role.'),
      ),
    ]),
  }),
)

export type CreateServiceLinkedRoleResponse = v.InferOutput<
  typeof CreateServiceLinkedRoleResponseSchema
>

export const ServiceNameSchema = v.string()

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const ServiceUserNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(17),
  v.maxCodePoints(200),
)

export type ServiceUserName = v.InferOutput<typeof ServiceUserNameSchema>

export const ServicePasswordSchema = v.string()

export type ServicePassword = v.InferOutput<typeof ServicePasswordSchema>

export const ServiceSpecificCredentialIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w]+/),
  v.minCodePoints(20),
  v.maxCodePoints(128),
)

export type ServiceSpecificCredentialId = v.InferOutput<typeof ServiceSpecificCredentialIdSchema>

export const ServiceSpecificCredentialSchema = v.pipe(
  v.object({
    CreateDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the service-specific credential were created.',
        ),
      ),
    ]),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service associated with the service-specific credential.'),
      ),
    ]),
    ServiceUserName: v.intersect([
      ServiceUserNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The generated user name for the service-specific credential. This value is generated by combining the IAM user's name combined with the ID number of the Amazon Web Services account, as in <code>jane-at-123456789012</code>, for example. This value cannot be configured by the user.",
        ),
      ),
    ]),
    ServicePassword: v.intersect([
      ServicePasswordSchema,
      v.pipe(v.any(), v.description('The generated password for the service-specific credential.')),
    ]),
    ServiceSpecificCredentialId: v.intersect([
      ServiceSpecificCredentialIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the service-specific credential.')),
    ]),
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IAM user associated with the service-specific credential.'),
      ),
    ]),
    Status: v.intersect([
      StatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the service-specific credential. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
        ),
      ),
    ]),
  }),
  v.description('Contains the details of a service-specific credential.'),
)

export type ServiceSpecificCredential = v.InferOutput<typeof ServiceSpecificCredentialSchema>

export const CreateServiceSpecificCredentialResponseSchema = v.partial(
  v.object({
    ServiceSpecificCredential: v.intersect([
      ServiceSpecificCredentialSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A structure that contains information about the newly created service-specific credential.</p> <important> <p>This is the only time that the password for this credential set is available. It cannot be recovered later. Instead, you must reset the password with <a>ResetServiceSpecificCredential</a>.</p> </important>',
        ),
      ),
    ]),
  }),
)

export type CreateServiceSpecificCredentialResponse = v.InferOutput<
  typeof CreateServiceSpecificCredentialResponseSchema
>

export const ServiceNotSupportedExceptionSchema = v.any()

export type ServiceNotSupportedException = v.InferOutput<typeof ServiceNotSupportedExceptionSchema>

export const UserSchema = v.pipe(
  v.object({
    Path: v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The path to the user. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>The ARN of the policy used to set the permissions boundary for the user.</p>',
        ),
      ),
    ]),
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(v.any(), v.description('The friendly name identifying the user.')),
    ]),
    UserId: v.intersect([
      IdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        ),
      ),
    ]),
    Arn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the user. For more information about ARNs and how to use ARNs in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    CreateDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user was created.',
        ),
      ),
    ]),
    PasswordLastUsed: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user\'s password was last used to sign in to an Amazon Web Services website. For a list of Amazon Web Services websites that capture a user\'s last sign-in time, see the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Credential reports</a> topic in the <i>IAM User Guide</i>. If a password is used more than once in a five-minute span, only the first use is returned in this field. If the field is null (no value), then it indicates that they never signed in with a password. This can be because:</p> <ul> <li> <p>The user never had a password.</p> </li> <li> <p>A password exists but has not been used since IAM started tracking this information on October 20, 2014.</p> </li> </ul> <p>A null value does not mean that the user <i>never</i> had a password. Also, if the user does not currently have a password but had one in the past, then this field contains the date and time the most recent password was used.</p> <p>This value is returned only in the <a>GetUser</a> and <a>ListUsers</a> operations. </p>',
          ),
        ),
      ]),
    ),
    PermissionsBoundary: v.optional(
      v.intersect([
        AttachedPermissionsBoundarySchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are associated with the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about an IAM user entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateUser</a> </p> </li> <li> <p> <a>GetUser</a> </p> </li> <li> <p> <a>ListUsers</a> </p> </li> </ul>',
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const CreateUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([
        UserSchema,
        v.pipe(v.any(), v.description('A structure with details about the new IAM user.')),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>CreateUser</a> request. '),
  v.metadata({
    examples: [
      {
        User: {
          Arn: 'arn:aws:iam::123456789012:user/Bob',
          CreateDate: '2013-06-08T03:20:41.270Z',
          Path: '/',
          UserId: 'AKIAIOSFODNN7EXAMPLE',
          UserName: 'Bob',
        },
      },
    ],
  }),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const SerialNumberTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=\/:,.@-]+/),
  v.minCodePoints(9),
  v.maxCodePoints(256),
)

export type SerialNumberType = v.InferOutput<typeof SerialNumberTypeSchema>

export const BootstrapDatumSchema = v.string()

export type BootstrapDatum = v.InferOutput<typeof BootstrapDatumSchema>

export const VirtualMFADeviceSchema = v.pipe(
  v.object({
    SerialNumber: v.intersect([
      SerialNumberTypeSchema,
      v.pipe(
        v.any(),
        v.description('The serial number associated with <code>VirtualMFADevice</code>.'),
      ),
    ]),
    Base32StringSeed: v.optional(
      v.intersect([
        BootstrapDatumSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The base32 seed defined as specified in <a href="https://tools.ietf.org/html/rfc3548.txt">RFC3548</a>. The <code>Base32StringSeed</code> is base32-encoded. ',
          ),
        ),
      ]),
    ),
    QRCodePNG: v.optional(
      v.intersect([
        BootstrapDatumSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A QR code PNG image that encodes <code>otpauth://totp/$virtualMFADeviceName@$AccountName?secret=$Base32String</code> where <code>$virtualMFADeviceName</code> is one of the create call arguments. <code>AccountName</code> is the user name if set (otherwise, the account ID otherwise), and <code>Base32String</code> is the seed in base32 format. The <code>Base32String</code> value is base64-encoded. ',
          ),
        ),
      ]),
    ),
    User: v.optional(
      v.intersect([
        UserSchema,
        v.pipe(v.any(), v.description('The IAM user associated with this virtual MFA device.')),
      ]),
    ),
    EnableDate: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time on which the virtual MFA device was enabled.'),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the virtual MFA device. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains information about a virtual MFA device.'),
)

export type VirtualMFADevice = v.InferOutput<typeof VirtualMFADeviceSchema>

export const CreateVirtualMFADeviceResponseSchema = v.pipe(
  v.object({
    VirtualMFADevice: v.intersect([
      VirtualMFADeviceSchema,
      v.pipe(
        v.any(),
        v.description('A structure containing details about the new virtual MFA device.'),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>CreateVirtualMFADevice</a> request. '),
)

export type CreateVirtualMFADeviceResponse = v.InferOutput<
  typeof CreateVirtualMFADeviceResponseSchema
>

export const DeleteConflictExceptionSchema = v.any()

export type DeleteConflictException = v.InferOutput<typeof DeleteConflictExceptionSchema>

export const DeletionTaskIdTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type DeletionTaskIdType = v.InferOutput<typeof DeletionTaskIdTypeSchema>

export const DeleteServiceLinkedRoleResponseSchema = v.object({
  DeletionTaskId: v.intersect([
    DeletionTaskIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The deletion task identifier that you can use to check the status of the deletion. This identifier is returned in the format <code>task/aws-service-role/&lt;service-principal-name&gt;/&lt;role-name&gt;/&lt;task-uuid&gt;</code>.',
      ),
    ),
  ]),
})

export type DeleteServiceLinkedRoleResponse = v.InferOutput<
  typeof DeleteServiceLinkedRoleResponseSchema
>

export const InvalidAuthenticationCodeExceptionSchema = v.any()

export type InvalidAuthenticationCodeException = v.InferOutput<
  typeof InvalidAuthenticationCodeExceptionSchema
>

export const ReportStateTypeSchema = v.picklist(['STARTED', 'INPROGRESS', 'COMPLETE'])

export type ReportStateType = v.InferOutput<typeof ReportStateTypeSchema>

export const ReportStateDescriptionTypeSchema = v.string()

export type ReportStateDescriptionType = v.InferOutput<typeof ReportStateDescriptionTypeSchema>

export const GenerateCredentialReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        ReportStateTypeSchema,
        v.pipe(v.any(), v.description('Information about the state of the credential report.')),
      ]),
      Description: v.intersect([
        ReportStateDescriptionTypeSchema,
        v.pipe(v.any(), v.description('Information about the credential report.')),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>GenerateCredentialReport</a> request. '),
)

export type GenerateCredentialReportResponse = v.InferOutput<
  typeof GenerateCredentialReportResponseSchema
>

export const JobIDTypeSchema = v.pipe(v.string(), v.codePoints(36))

export type JobIDType = v.InferOutput<typeof JobIDTypeSchema>

export const GenerateOrganizationsAccessReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIDTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The job identifier that you can use in the <a>GetOrganizationsAccessReport</a> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ JobId: 'examplea-1234-b567-cde8-90fg123abcd4' }] }),
)

export type GenerateOrganizationsAccessReportResponse = v.InferOutput<
  typeof GenerateOrganizationsAccessReportResponseSchema
>

export const ReportGenerationLimitExceededExceptionSchema = v.any()

export type ReportGenerationLimitExceededException = v.InferOutput<
  typeof ReportGenerationLimitExceededExceptionSchema
>

export const GenerateServiceLastAccessedDetailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIDTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>JobId</code> that you can use in the <a>GetServiceLastAccessedDetails</a> or <a>GetServiceLastAccessedDetailsWithEntities</a> operations. The <code>JobId</code> returned by <code>GenerateServiceLastAccessedDetail</code> must be used by the same role within a session, or by the same user when used to call <code>GetServiceLastAccessedDetail</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ JobId: 'examplef-1305-c245-eba4-71fe298bcda7' }] }),
)

export type GenerateServiceLastAccessedDetailsResponse = v.InferOutput<
  typeof GenerateServiceLastAccessedDetailsResponseSchema
>

export const ExistingUserNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ExistingUserNameType = v.InferOutput<typeof ExistingUserNameTypeSchema>

export const AccessKeyLastUsedSchema = v.pipe(
  v.object({
    LastUsedDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the access key was most recently used. This field is null in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM began tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul>',
        ),
      ),
    ]),
    ServiceName: v.intersect([
      StringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the Amazon Web Services service with which this access key was most recently used. The value of this field is "N/A" in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM started tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul>',
        ),
      ),
    ]),
    Region: v.intersect([
      StringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Web Services Region where this access key was most recently used. The value for this field is "N/A" in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM began tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul> <p>For more information about Amazon Web Services Regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and endpoints</a> in the Amazon Web Services General Reference.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains information about the last time an Amazon Web Services access key was used since IAM began tracking this information on April 22, 2015.</p> <p>This data type is used as a response element in the <a>GetAccessKeyLastUsed</a> operation.</p>',
  ),
)

export type AccessKeyLastUsed = v.InferOutput<typeof AccessKeyLastUsedSchema>

export const GetAccessKeyLastUsedResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserName: v.intersect([
        ExistingUserNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('<p>The name of the IAM user that owns this access key.</p> <p/>'),
        ),
      ]),
      AccessKeyLastUsed: v.intersect([
        AccessKeyLastUsedSchema,
        v.pipe(
          v.any(),
          v.description('Contains information about the last time the access key was used.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the response to a successful <a>GetAccessKeyLastUsed</a> request. It is also returned as a member of the <a>AccessKeyMetaData</a> structure returned by the <a>ListAccessKeys</a> action.',
  ),
)

export type GetAccessKeyLastUsedResponse = v.InferOutput<typeof GetAccessKeyLastUsedResponseSchema>

export const PolicyDetailSchema = v.pipe(
  v.partial(
    v.object({
      PolicyName: v.intersect([
        PolicyNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the policy.')),
      ]),
      PolicyDocument: v.intersect([
        PolicyDocumentTypeSchema,
        v.pipe(v.any(), v.description('The policy document.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about an IAM policy, including the policy document.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>',
  ),
)

export type PolicyDetail = v.InferOutput<typeof PolicyDetailSchema>

export const PolicyDetailListTypeSchema = v.array(PolicyDetailSchema)

export type PolicyDetailListType = v.InferOutput<typeof PolicyDetailListTypeSchema>

export const GroupNameListTypeSchema = v.array(GroupNameTypeSchema)

export type GroupNameListType = v.InferOutput<typeof GroupNameListTypeSchema>

export const AttachedPolicySchema = v.pipe(
  v.partial(
    v.object({
      PolicyName: v.intersect([
        PolicyNameTypeSchema,
        v.pipe(v.any(), v.description('The friendly name of the attached policy.')),
      ]),
      PolicyArn: ArnTypeSchema,
    }),
  ),
  v.description(
    '<p>Contains information about an attached policy.</p> <p>An attached policy is a managed policy that has been attached to a user, group, or role. This data type is used as a response element in the <a>ListAttachedGroupPolicies</a>, <a>ListAttachedRolePolicies</a>, <a>ListAttachedUserPolicies</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  ),
)

export type AttachedPolicy = v.InferOutput<typeof AttachedPolicySchema>

export const AttachedPoliciesListTypeSchema = v.array(AttachedPolicySchema)

export type AttachedPoliciesListType = v.InferOutput<typeof AttachedPoliciesListTypeSchema>

export const UserDetailSchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        PathTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the user. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
      UserName: v.intersect([
        UserNameTypeSchema,
        v.pipe(v.any(), v.description('The friendly name identifying the user.')),
      ]),
      UserId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
      Arn: ArnTypeSchema,
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user was created.',
          ),
        ),
      ]),
      UserPolicyList: v.intersect([
        PolicyDetailListTypeSchema,
        v.pipe(v.any(), v.description('A list of the inline policies embedded in the user.')),
      ]),
      GroupList: v.intersect([
        GroupNameListTypeSchema,
        v.pipe(v.any(), v.description('A list of IAM groups that the user is in.')),
      ]),
      AttachedManagedPolicies: v.intersect([
        AttachedPoliciesListTypeSchema,
        v.pipe(v.any(), v.description('A list of the managed policies attached to the user.')),
      ]),
      PermissionsBoundary: v.intersect([
        AttachedPermissionsBoundarySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the policy used to set the permissions boundary for the user.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are associated with the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Contains information about an IAM user, including all the user's policies and all the IAM groups the user is in.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  ),
)

export type UserDetail = v.InferOutput<typeof UserDetailSchema>

export const UserDetailListTypeSchema = v.array(UserDetailSchema)

export type UserDetailListType = v.InferOutput<typeof UserDetailListTypeSchema>

export const GroupDetailSchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        PathTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
      GroupName: v.intersect([
        GroupNameTypeSchema,
        v.pipe(v.any(), v.description('The friendly name that identifies the group.')),
      ]),
      GroupId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
      Arn: ArnTypeSchema,
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the group was created.',
          ),
        ),
      ]),
      GroupPolicyList: v.intersect([
        PolicyDetailListTypeSchema,
        v.pipe(v.any(), v.description('A list of the inline policies embedded in the group.')),
      ]),
      AttachedManagedPolicies: v.intersect([
        AttachedPoliciesListTypeSchema,
        v.pipe(v.any(), v.description('A list of the managed policies attached to the group.')),
      ]),
    }),
  ),
  v.description(
    "<p>Contains information about an IAM group, including all of the group's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  ),
)

export type GroupDetail = v.InferOutput<typeof GroupDetailSchema>

export const GroupDetailListTypeSchema = v.array(GroupDetailSchema)

export type GroupDetailListType = v.InferOutput<typeof GroupDetailListTypeSchema>

export const InstanceProfileListTypeSchema = v.pipe(
  v.array(InstanceProfileSchema),
  v.description('Contains a list of instance profiles.'),
)

export type InstanceProfileListType = v.InferOutput<typeof InstanceProfileListTypeSchema>

export const RoleDetailSchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        PathTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
      RoleName: v.intersect([
        RoleNameTypeSchema,
        v.pipe(v.any(), v.description('The friendly name that identifies the role.')),
      ]),
      RoleId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
      Arn: ArnTypeSchema,
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the role was created.',
          ),
        ),
      ]),
      AssumeRolePolicyDocument: v.intersect([
        PolicyDocumentTypeSchema,
        v.pipe(
          v.any(),
          v.description('The trust policy that grants permission to assume the role.'),
        ),
      ]),
      InstanceProfileList: v.intersect([
        InstanceProfileListTypeSchema,
        v.pipe(v.any(), v.description('A list of instance profiles that contain this role.')),
      ]),
      RolePolicyList: v.intersect([
        PolicyDetailListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of inline policies embedded in the role. These policies are the role's access (permissions) policies.",
          ),
        ),
      ]),
      AttachedManagedPolicies: v.intersect([
        AttachedPoliciesListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of managed policies attached to the role. These policies are the role's access (permissions) policies.",
          ),
        ),
      ]),
      PermissionsBoundary: v.intersect([
        AttachedPermissionsBoundarySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the policy used to set the permissions boundary for the role.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
      RoleLastUsed: v.intersect([
        RoleLastUsedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Contains information about an IAM role, including all of the role's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  ),
)

export type RoleDetail = v.InferOutput<typeof RoleDetailSchema>

export const RoleDetailListTypeSchema = v.array(RoleDetailSchema)

export type RoleDetailListType = v.InferOutput<typeof RoleDetailListTypeSchema>

export const PolicyDocumentVersionListTypeSchema = v.array(PolicyVersionSchema)

export type PolicyDocumentVersionListType = v.InferOutput<
  typeof PolicyDocumentVersionListTypeSchema
>

export const ManagedPolicyDetailSchema = v.pipe(
  v.partial(
    v.object({
      PolicyName: v.intersect([
        PolicyNameTypeSchema,
        v.pipe(v.any(), v.description('The friendly name (not ARN) identifying the policy.')),
      ]),
      PolicyId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The stable and unique string identifying the policy.</p> <p>For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
      Arn: ArnTypeSchema,
      Path: v.intersect([
        PolicyPathTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path to the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
      DefaultVersionId: v.intersect([
        PolicyVersionIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier for the version of the policy that is set as the default (operative) version.</p> <p>For more information about policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>. </p>',
          ),
        ),
      ]),
      AttachmentCount: v.intersect([
        AttachmentCountTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of principal entities (users, groups, and roles) that the policy is attached to.',
          ),
        ),
      ]),
      PermissionsBoundaryUsageCount: v.intersect([
        AttachmentCountTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of entities (users and roles) for which the policy is used as the permissions boundary. </p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
      IsAttachable: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the policy can be attached to an IAM user, group, or role.',
          ),
        ),
      ]),
      Description: v.intersect([
        PolicyDescriptionTypeSchema,
        v.pipe(v.any(), v.description('A friendly description of the policy.')),
      ]),
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was created.',
          ),
        ),
      ]),
      UpdateDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was last updated.</p> <p>When a policy has only one version, this field contains the date and time when the policy was created. When a policy has more than one version, this field contains the date and time when the most recent policy version was created.</p>',
          ),
        ),
      ]),
      PolicyVersionList: v.intersect([
        PolicyDocumentVersionListTypeSchema,
        v.pipe(
          v.any(),
          v.description('A list containing information about the versions of the policy.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about a managed policy, including the policy\'s ARN, versions, and the number of principal entities (users, groups, and roles) that the policy is attached to.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p> <p>For more information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  ),
)

export type ManagedPolicyDetail = v.InferOutput<typeof ManagedPolicyDetailSchema>

export const ManagedPolicyDetailListTypeSchema = v.array(ManagedPolicyDetailSchema)

export type ManagedPolicyDetailListType = v.InferOutput<typeof ManagedPolicyDetailListTypeSchema>

export const ResponseMarkerTypeSchema = v.string()

export type ResponseMarkerType = v.InferOutput<typeof ResponseMarkerTypeSchema>

export const GetAccountAuthorizationDetailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      UserDetailList: v.intersect([
        UserDetailListTypeSchema,
        v.pipe(v.any(), v.description('A list containing information about IAM users.')),
      ]),
      GroupDetailList: v.intersect([
        GroupDetailListTypeSchema,
        v.pipe(v.any(), v.description('A list containing information about IAM groups.')),
      ]),
      RoleDetailList: v.intersect([
        RoleDetailListTypeSchema,
        v.pipe(v.any(), v.description('A list containing information about IAM roles.')),
      ]),
      Policies: v.intersect([
        ManagedPolicyDetailListTypeSchema,
        v.pipe(v.any(), v.description('A list containing information about managed policies.')),
      ]),
      IsTruncated: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the response to a successful <a>GetAccountAuthorizationDetails</a> request. ',
  ),
)

export type GetAccountAuthorizationDetailsResponse = v.InferOutput<
  typeof GetAccountAuthorizationDetailsResponseSchema
>

export const EntityTypeSchema = v.picklist([
  'User',
  'Role',
  'Group',
  'LocalManagedPolicy',
  'AWSManagedPolicy',
])

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const MinimumPasswordLengthTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(6),
  v.maxValue(128),
)

export type MinimumPasswordLengthType = v.InferOutput<typeof MinimumPasswordLengthTypeSchema>

export const MaxPasswordAgeTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1095),
)

export type MaxPasswordAgeType = v.InferOutput<typeof MaxPasswordAgeTypeSchema>

export const PasswordReusePreventionTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(24),
)

export type PasswordReusePreventionType = v.InferOutput<typeof PasswordReusePreventionTypeSchema>

export const BooleanObjectTypeSchema = v.boolean()

export type BooleanObjectType = v.InferOutput<typeof BooleanObjectTypeSchema>

export const PasswordPolicySchema = v.pipe(
  v.partial(
    v.object({
      MinimumPasswordLength: v.intersect([
        MinimumPasswordLengthTypeSchema,
        v.pipe(v.any(), v.description('Minimum length to require for IAM user passwords.')),
      ]),
      RequireSymbols: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether IAM user passwords must contain at least one of the following symbols:</p> <p>! @ # $ % ^ &amp; * ( ) _ + - = [ ] { } | '</p>",
          ),
        ),
      ]),
      RequireNumbers: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether IAM user passwords must contain at least one numeric character (0 to 9).',
          ),
        ),
      ]),
      RequireUppercaseCharacters: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether IAM user passwords must contain at least one uppercase character (A to Z).',
          ),
        ),
      ]),
      RequireLowercaseCharacters: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether IAM user passwords must contain at least one lowercase character (a to z).',
          ),
        ),
      ]),
      AllowUsersToChangePassword: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether IAM users are allowed to change their own password. Gives IAM users permissions to <code>iam:ChangePassword</code> for only their user and to the <code>iam:GetAccountPasswordPolicy</code> action. This option does not attach a permissions policy to each user, rather the permissions are applied at the account-level for all users by IAM.',
          ),
        ),
      ]),
      ExpirePasswords: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether passwords in the account expire. Returns true if <code>MaxPasswordAge</code> contains a value greater than 0. Returns false if MaxPasswordAge is 0 or not present.',
          ),
        ),
      ]),
      MaxPasswordAge: v.intersect([
        MaxPasswordAgeTypeSchema,
        v.pipe(v.any(), v.description('The number of days that an IAM user password is valid.')),
      ]),
      PasswordReusePrevention: v.intersect([
        PasswordReusePreventionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of previous passwords that IAM users are prevented from reusing.',
          ),
        ),
      ]),
      HardExpiry: v.intersect([
        BooleanObjectTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether IAM users are prevented from setting a new password via the Amazon Web Services Management Console after their password has expired. The IAM user cannot access the console until an administrator resets the password. IAM users with <code>iam:ChangePassword</code> permission and active access keys can reset their own expired console password using the CLI or API.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about the account password policy.</p> <p> This data type is used as a response element in the <a>GetAccountPasswordPolicy</a> operation. </p>',
  ),
)

export type PasswordPolicy = v.InferOutput<typeof PasswordPolicySchema>

export const GetAccountPasswordPolicyResponseSchema = v.pipe(
  v.object({
    PasswordPolicy: v.intersect([
      PasswordPolicySchema,
      v.pipe(
        v.any(),
        v.description("A structure that contains details about the account's password policy."),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>GetAccountPasswordPolicy</a> request. '),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type GetAccountPasswordPolicyResponse = v.InferOutput<
  typeof GetAccountPasswordPolicyResponseSchema
>

export const SummaryValueTypeSchema = v.pipe(v.number(), v.integer())

export type SummaryValueType = v.InferOutput<typeof SummaryValueTypeSchema>

export const SummaryMapTypeSchema = v.record(v.string(), SummaryValueTypeSchema)

export type SummaryMapType = v.InferOutput<typeof SummaryMapTypeSchema>

export const GetAccountSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      SummaryMap: v.intersect([
        SummaryMapTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of key–value pairs containing information about IAM entity usage and IAM quotas.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>GetAccountSummary</a> request. '),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type GetAccountSummaryResponse = v.InferOutput<typeof GetAccountSummaryResponseSchema>

export const ContextKeyNameTypeSchema = v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(256))

export type ContextKeyNameType = v.InferOutput<typeof ContextKeyNameTypeSchema>

export const ContextKeyNamesResultListTypeSchema = v.array(ContextKeyNameTypeSchema)

export type ContextKeyNamesResultListType = v.InferOutput<
  typeof ContextKeyNamesResultListTypeSchema
>

export const GetContextKeysForPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ContextKeyNames: v.intersect([
        ContextKeyNamesResultListTypeSchema,
        v.pipe(
          v.any(),
          v.description('The list of context keys that are referenced in the input policies.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the response to a successful <a>GetContextKeysForPrincipalPolicy</a> or <a>GetContextKeysForCustomPolicy</a> request. ',
  ),
)

export type GetContextKeysForPolicyResponse = v.InferOutput<
  typeof GetContextKeysForPolicyResponseSchema
>

export const ReportContentTypeSchema = v.string()

export type ReportContentType = v.InferOutput<typeof ReportContentTypeSchema>

export const ReportFormatTypeSchema = v.literal('text/csv')

export type ReportFormatType = v.InferOutput<typeof ReportFormatTypeSchema>

export const GetCredentialReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        ReportContentTypeSchema,
        v.pipe(
          v.any(),
          v.description('Contains the credential report. The report is Base64-encoded.'),
        ),
      ]),
      ReportFormat: v.intersect([
        ReportFormatTypeSchema,
        v.pipe(v.any(), v.description('The format (MIME type) of the credential report.')),
      ]),
      GeneratedTime: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The date and time when the credential report was created, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>GetCredentialReport</a> request. '),
)

export type GetCredentialReportResponse = v.InferOutput<typeof GetCredentialReportResponseSchema>

export const CredentialReportNotPresentExceptionSchema = v.any()

export type CredentialReportNotPresentException = v.InferOutput<
  typeof CredentialReportNotPresentExceptionSchema
>

export const CredentialReportExpiredExceptionSchema = v.any()

export type CredentialReportExpiredException = v.InferOutput<
  typeof CredentialReportExpiredExceptionSchema
>

export const CredentialReportNotReadyExceptionSchema = v.any()

export type CredentialReportNotReadyException = v.InferOutput<
  typeof CredentialReportNotReadyExceptionSchema
>

export const UserListTypeSchema = v.pipe(
  v.array(UserSchema),
  v.description(
    '<p>Contains a list of users.</p> <p>This data type is used as a response element in the <a>GetGroup</a> and <a>ListUsers</a> operations. </p>',
  ),
)

export type UserListType = v.InferOutput<typeof UserListTypeSchema>

export const GetGroupResponseSchema = v.pipe(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(v.any(), v.description('A structure that contains details about the group.')),
    ]),
    Users: v.intersect([
      UserListTypeSchema,
      v.pipe(v.any(), v.description('A list of users in the group.')),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>GetGroup</a> request. '),
)

export type GetGroupResponse = v.InferOutput<typeof GetGroupResponseSchema>

export const GetGroupPolicyResponseSchema = v.pipe(
  v.object({
    GroupName: v.intersect([
      GroupNameTypeSchema,
      v.pipe(v.any(), v.description('The group the policy is associated with.')),
    ]),
    PolicyName: v.intersect([
      PolicyNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the policy.')),
    ]),
    PolicyDocument: v.intersect([
      PolicyDocumentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
        ),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>GetGroupPolicy</a> request. '),
)

export type GetGroupPolicyResponse = v.InferOutput<typeof GetGroupPolicyResponseSchema>

export const GetInstanceProfileResponseSchema = v.pipe(
  v.object({
    InstanceProfile: v.intersect([
      InstanceProfileSchema,
      v.pipe(v.any(), v.description('A structure containing details about the instance profile.')),
    ]),
  }),
  v.description('Contains the response to a successful <a>GetInstanceProfile</a> request. '),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type GetInstanceProfileResponse = v.InferOutput<typeof GetInstanceProfileResponseSchema>

export const GetLoginProfileResponseSchema = v.pipe(
  v.object({
    LoginProfile: v.intersect([
      LoginProfileSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure containing the user name and the profile creation date for the user.',
        ),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>GetLoginProfile</a> request. '),
  v.metadata({
    examples: [{ LoginProfile: { CreateDate: '2012-09-21T23:03:39Z', UserName: 'Anika' } }],
  }),
)

export type GetLoginProfileResponse = v.InferOutput<typeof GetLoginProfileResponseSchema>

export const CertificationValueTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type CertificationValueType = v.InferOutput<typeof CertificationValueTypeSchema>

export const CertificationMapTypeSchema = v.record(v.string(), CertificationValueTypeSchema)

export type CertificationMapType = v.InferOutput<typeof CertificationMapTypeSchema>

export const GetMFADeviceResponseSchema = v.object({
  UserName: v.optional(
    v.intersect([
      UserNameTypeSchema,
      v.pipe(v.any(), v.description('The friendly name identifying the user.')),
    ]),
  ),
  SerialNumber: v.intersect([
    SerialNumberTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO security key <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html">ARNs</a>.',
      ),
    ),
  ]),
  EnableDate: v.optional(
    v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description("The date that a specified user's MFA device was first enabled."),
      ),
    ]),
  ),
  Certifications: v.optional(
    v.intersect([
      CertificationMapTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The certifications of a specified user\'s MFA device. We currently provide FIPS-140-2, FIPS-140-3, and FIDO certification levels obtained from <a href="https://fidoalliance.org/metadata/"> FIDO Alliance Metadata Service (MDS)</a>.',
        ),
      ),
    ]),
  ),
})

export type GetMFADeviceResponse = v.InferOutput<typeof GetMFADeviceResponseSchema>

export const OpenIDConnectProviderUrlTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.description('Contains a URL that specifies the endpoint for an OpenID Connect provider.'),
)

export type OpenIDConnectProviderUrlType = v.InferOutput<typeof OpenIDConnectProviderUrlTypeSchema>

export const ClientIDListTypeSchema = v.array(ClientIDTypeSchema)

export type ClientIDListType = v.InferOutput<typeof ClientIDListTypeSchema>

export const ThumbprintListTypeSchema = v.pipe(
  v.array(ThumbprintTypeSchema),
  v.description('Contains a list of thumbprints of identity provider server certificates.'),
)

export type ThumbprintListType = v.InferOutput<typeof ThumbprintListTypeSchema>

export const GetOpenIDConnectProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      Url: v.intersect([
        OpenIDConnectProviderUrlTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the IAM OIDC provider resource object is associated with. For more information, see <a>CreateOpenIDConnectProvider</a>.',
          ),
        ),
      ]),
      ClientIDList: v.intersect([
        ClientIDListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of client IDs (also known as audiences) that are associated with the specified IAM OIDC provider resource object. For more information, see <a>CreateOpenIDConnectProvider</a>.',
          ),
        ),
      ]),
      ThumbprintList: v.intersect([
        ThumbprintListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of certificate thumbprints that are associated with the specified IAM OIDC provider resource object. For more information, see <a>CreateOpenIDConnectProvider</a>. ',
          ),
        ),
      ]),
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the IAM OIDC provider resource object was created in the Amazon Web Services account.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the specified IAM OIDC provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>GetOpenIDConnectProvider</a> request. '),
)

export type GetOpenIDConnectProviderResponse = v.InferOutput<
  typeof GetOpenIDConnectProviderResponseSchema
>

export const JobStatusTypeSchema = v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED'])

export type JobStatusType = v.InferOutput<typeof JobStatusTypeSchema>

export const IntegerTypeSchema = v.pipe(v.number(), v.integer())

export type IntegerType = v.InferOutput<typeof IntegerTypeSchema>

export const ServiceNameTypeSchema = v.string()

export type ServiceNameType = v.InferOutput<typeof ServiceNameTypeSchema>

export const ServiceNamespaceTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ServiceNamespaceType = v.InferOutput<typeof ServiceNamespaceTypeSchema>

export const OrganizationsEntityPathTypeSchema = v.pipe(
  v.string(),
  v.regex(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/),
  v.minCodePoints(19),
  v.maxCodePoints(427),
)

export type OrganizationsEntityPathType = v.InferOutput<typeof OrganizationsEntityPathTypeSchema>

export const AccessDetailSchema = v.pipe(
  v.object({
    ServiceName: v.intersect([
      ServiceNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the service in which access was attempted.')),
    ]),
    ServiceNamespace: v.intersect([
      ServiceNamespaceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace of the service in which access was attempted.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        ),
      ),
    ]),
    Region: v.optional(
      v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Region where the last service access attempt occurred.</p> <p>This field is null if no principals in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
    ),
    EntityPath: v.optional(
      v.intersect([
        OrganizationsEntityPathTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path of the Organizations entity (root, organizational unit, or account) from which an authenticated principal last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no principals (IAM users, IAM roles, or root user) in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
    ),
    LastAuthenticatedTime: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated principal most recently attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no principals in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
    ),
    TotalAuthenticatedEntities: v.optional(
      v.intersect([
        IntegerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of accounts with authenticated principals (root user, IAM users, and IAM roles) that attempted to access the service in the tracking period.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>An object that contains details about when a principal in the reported Organizations entity last attempted to access an Amazon Web Services service. A principal can be an IAM user, an IAM role, or the Amazon Web Services account root user within the reported Organizations entity.</p> <p>This data type is a response element in the <a>GetOrganizationsAccessReport</a> operation.</p>',
  ),
)

export type AccessDetail = v.InferOutput<typeof AccessDetailSchema>

export const AccessDetailsSchema = v.array(AccessDetailSchema)

export type AccessDetails = v.InferOutput<typeof AccessDetailsSchema>

export const MarkerTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(320),
)

export type MarkerType = v.InferOutput<typeof MarkerTypeSchema>

export const ErrorDetailsSchema = v.pipe(
  v.object({
    Message: v.intersect([
      StringTypeSchema,
      v.pipe(
        v.any(),
        v.description('Detailed information about the reason that the operation failed.'),
      ),
    ]),
    Code: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description('The error code associated with the operation failure.')),
    ]),
  }),
  v.description(
    '<p>Contains information about the reason that the operation failed.</p> <p>This data type is used as a response element in the <a>GetOrganizationsAccessReport</a>, <a>GetServiceLastAccessedDetails</a>, and <a>GetServiceLastAccessedDetailsWithEntities</a> operations.</p>',
  ),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const GetOrganizationsAccessReportResponseSchema = v.pipe(
  v.object({
    JobStatus: v.intersect([
      JobStatusTypeSchema,
      v.pipe(v.any(), v.description('The status of the job.')),
    ]),
    JobCreationDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
        ),
      ),
    ]),
    JobCompletionDate: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
          ),
        ),
      ]),
    ),
    NumberOfServicesAccessible: v.optional(
      v.intersect([
        IntegerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of services that the applicable SCPs allow account principals to access.',
          ),
        ),
      ]),
    ),
    NumberOfServicesNotAccessed: v.optional(
      v.intersect([
        IntegerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of services that account principals are allowed but did not attempt to access.',
          ),
        ),
      ]),
    ),
    AccessDetails: v.optional(
      v.intersect([
        AccessDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains details about the most recent attempt to access the service.',
          ),
        ),
      ]),
    ),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        MarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
    ErrorDetails: v.optional(ErrorDetailsSchema),
  }),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type GetOrganizationsAccessReportResponse = v.InferOutput<
  typeof GetOrganizationsAccessReportResponseSchema
>

export const GetPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        PolicySchema,
        v.pipe(v.any(), v.description('A structure containing details about the policy.')),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>GetPolicy</a> request. '),
)

export type GetPolicyResponse = v.InferOutput<typeof GetPolicyResponseSchema>

export const GetPolicyVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyVersion: v.intersect([
        PolicyVersionSchema,
        v.pipe(v.any(), v.description('A structure containing details about the policy version.')),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>GetPolicyVersion</a> request. '),
)

export type GetPolicyVersionResponse = v.InferOutput<typeof GetPolicyVersionResponseSchema>

export const GetRoleResponseSchema = v.pipe(
  v.object({
    Role: v.intersect([
      RoleSchema,
      v.pipe(v.any(), v.description('A structure containing details about the IAM role.')),
    ]),
  }),
  v.description('Contains the response to a successful <a>GetRole</a> request. '),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type GetRoleResponse = v.InferOutput<typeof GetRoleResponseSchema>

export const GetRolePolicyResponseSchema = v.pipe(
  v.object({
    RoleName: v.intersect([
      RoleNameTypeSchema,
      v.pipe(v.any(), v.description('The role the policy is associated with.')),
    ]),
    PolicyName: v.intersect([
      PolicyNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the policy.')),
    ]),
    PolicyDocument: v.intersect([
      PolicyDocumentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
        ),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>GetRolePolicy</a> request. '),
)

export type GetRolePolicyResponse = v.InferOutput<typeof GetRolePolicyResponseSchema>

export const SAMLMetadataDocumentTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1000),
  v.maxCodePoints(10000000),
)

export type SAMLMetadataDocumentType = v.InferOutput<typeof SAMLMetadataDocumentTypeSchema>

export const GetSAMLProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      SAMLMetadataDocument: v.intersect([
        SAMLMetadataDocumentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The XML metadata document that includes information about an identity provider.',
          ),
        ),
      ]),
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date and time when the SAML provider was created.')),
      ]),
      ValidUntil: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The expiration date and time for the SAML provider.')),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the specified IAM SAML provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>GetSAMLProvider</a> request. '),
)

export type GetSAMLProviderResponse = v.InferOutput<typeof GetSAMLProviderResponseSchema>

export const PublicKeyIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w]+/),
  v.minCodePoints(20),
  v.maxCodePoints(128),
)

export type PublicKeyIdType = v.InferOutput<typeof PublicKeyIdTypeSchema>

export const PublicKeyFingerprintTypeSchema = v.pipe(
  v.string(),
  v.regex(/[:\w]+/),
  v.codePoints(48),
)

export type PublicKeyFingerprintType = v.InferOutput<typeof PublicKeyFingerprintTypeSchema>

export const PublicKeyMaterialTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(16384),
)

export type PublicKeyMaterialType = v.InferOutput<typeof PublicKeyMaterialTypeSchema>

export const SSHPublicKeySchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IAM user associated with the SSH public key.'),
      ),
    ]),
    SSHPublicKeyId: v.intersect([
      PublicKeyIdTypeSchema,
      v.pipe(v.any(), v.description('The unique identifier for the SSH public key.')),
    ]),
    Fingerprint: v.intersect([
      PublicKeyFingerprintTypeSchema,
      v.pipe(v.any(), v.description('The MD5 message digest of the SSH public key.')),
    ]),
    SSHPublicKeyBody: v.intersect([
      PublicKeyMaterialTypeSchema,
      v.pipe(v.any(), v.description('The SSH public key.')),
    ]),
    Status: v.intersect([
      StatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
        ),
      ),
    ]),
    UploadDate: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the SSH public key was uploaded.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about an SSH public key.</p> <p>This data type is used as a response element in the <a>GetSSHPublicKey</a> and <a>UploadSSHPublicKey</a> operations. </p>',
  ),
)

export type SSHPublicKey = v.InferOutput<typeof SSHPublicKeySchema>

export const GetSSHPublicKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      SSHPublicKey: v.intersect([
        SSHPublicKeySchema,
        v.pipe(v.any(), v.description('A structure containing details about the SSH public key.')),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>GetSSHPublicKey</a> request.'),
)

export type GetSSHPublicKeyResponse = v.InferOutput<typeof GetSSHPublicKeyResponseSchema>

export const UnrecognizedPublicKeyEncodingExceptionSchema = v.any()

export type UnrecognizedPublicKeyEncodingException = v.InferOutput<
  typeof UnrecognizedPublicKeyEncodingExceptionSchema
>

export const ServerCertificateNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ServerCertificateNameType = v.InferOutput<typeof ServerCertificateNameTypeSchema>

export const ServerCertificateMetadataSchema = v.pipe(
  v.object({
    Path: v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The path to the server certificate. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    ServerCertificateName: v.intersect([
      ServerCertificateNameTypeSchema,
      v.pipe(v.any(), v.description('The name that identifies the server certificate.')),
    ]),
    ServerCertificateId: v.intersect([
      IdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The stable and unique string identifying the server certificate. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    Arn: v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) specifying the server certificate. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        ),
      ),
    ]),
    UploadDate: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the server certificate was uploaded.')),
      ]),
    ),
    Expiration: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date on which the certificate is set to expire.')),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about a server certificate without its certificate body, certificate chain, and private key.</p> <p> This data type is used as a response element in the <a>UploadServerCertificate</a> and <a>ListServerCertificates</a> operations. </p>',
  ),
)

export type ServerCertificateMetadata = v.InferOutput<typeof ServerCertificateMetadataSchema>

export const CertificateBodyTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(16384),
)

export type CertificateBodyType = v.InferOutput<typeof CertificateBodyTypeSchema>

export const CertificateChainTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2097152),
)

export type CertificateChainType = v.InferOutput<typeof CertificateChainTypeSchema>

export const ServerCertificateSchema = v.pipe(
  v.object({
    ServerCertificateMetadata: v.intersect([
      ServerCertificateMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The meta information of the server certificate, such as its name, path, ID, and ARN.',
        ),
      ),
    ]),
    CertificateBody: v.intersect([
      CertificateBodyTypeSchema,
      v.pipe(v.any(), v.description('The contents of the public key certificate.')),
    ]),
    CertificateChain: v.optional(
      v.intersect([
        CertificateChainTypeSchema,
        v.pipe(v.any(), v.description('The contents of the public key certificate chain.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the server certificate. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about a server certificate.</p> <p> This data type is used as a response element in the <a>GetServerCertificate</a> operation. </p>',
  ),
)

export type ServerCertificate = v.InferOutput<typeof ServerCertificateSchema>

export const GetServerCertificateResponseSchema = v.pipe(
  v.object({
    ServerCertificate: v.intersect([
      ServerCertificateSchema,
      v.pipe(
        v.any(),
        v.description('A structure containing details about the server certificate.'),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>GetServerCertificate</a> request. '),
)

export type GetServerCertificateResponse = v.InferOutput<typeof GetServerCertificateResponseSchema>

export const AccessAdvisorUsageGranularityTypeSchema = v.picklist(['SERVICE_LEVEL', 'ACTION_LEVEL'])

export type AccessAdvisorUsageGranularityType = v.InferOutput<
  typeof AccessAdvisorUsageGranularityTypeSchema
>

export const TrackedActionLastAccessedSchema = v.pipe(
  v.partial(
    v.object({
      ActionName: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the tracked action to which access was attempted. Tracked actions are actions that report activity to IAM.',
          ),
        ),
      ]),
      LastAccessedEntity: ArnTypeSchema,
      LastAccessedTime: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated entity most recently attempted to access the tracked service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
      LastAccessedRegion: v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Region from which the authenticated entity (user or role) last attempted to access the tracked action. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains details about the most recent attempt to access an action within the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
  ),
)

export type TrackedActionLastAccessed = v.InferOutput<typeof TrackedActionLastAccessedSchema>

export const TrackedActionsLastAccessedSchema = v.array(TrackedActionLastAccessedSchema)

export type TrackedActionsLastAccessed = v.InferOutput<typeof TrackedActionsLastAccessedSchema>

export const ServiceLastAccessedSchema = v.pipe(
  v.object({
    ServiceName: v.intersect([
      ServiceNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the service in which access was attempted.')),
    ]),
    LastAuthenticated: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated entity most recently attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
    ),
    ServiceNamespace: v.intersect([
      ServiceNamespaceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace of the service in which access was attempted.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        ),
      ),
    ]),
    LastAuthenticatedEntity: v.optional(
      v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the authenticated entity (user or role) that last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
    ),
    LastAuthenticatedRegion: v.optional(
      v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Region from which the authenticated entity (user or role) last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
    ),
    TotalAuthenticatedEntities: v.optional(
      v.intersect([
        IntegerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The total number of authenticated principals (root user, IAM users, or IAM roles) that have attempted to access the service.</p> <p>This field is null if no principals attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
    ),
    TrackedActionsLastAccessed: v.optional(
      v.intersect([
        TrackedActionsLastAccessedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that contains details about the most recent attempt to access a tracked action within the service.</p> <p>This field is null if there no tracked actions or if the principal did not use the tracked actions within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>. This field is also null if the report was generated at the service level and not the action level. For more information, see the <code>Granularity</code> field in <a>GenerateServiceLastAccessedDetails</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains details about the most recent attempt to access the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
  ),
)

export type ServiceLastAccessed = v.InferOutput<typeof ServiceLastAccessedSchema>

export const ServicesLastAccessedSchema = v.array(ServiceLastAccessedSchema)

export type ServicesLastAccessed = v.InferOutput<typeof ServicesLastAccessedSchema>

export const GetServiceLastAccessedDetailsResponseSchema = v.pipe(
  v.object({
    JobStatus: v.intersect([
      JobStatusTypeSchema,
      v.pipe(v.any(), v.description('The status of the job.')),
    ]),
    JobType: v.optional(
      v.intersect([
        AccessAdvisorUsageGranularityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of job. Service jobs return information about when each service was last accessed. Action jobs also include information about when tracked actions within the service were last accessed.',
          ),
        ),
      ]),
    ),
    JobCreationDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
        ),
      ),
    ]),
    ServicesLastAccessed: v.intersect([
      ServicesLastAccessedSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A <code>ServiceLastAccessed</code> object that contains details about the most recent attempt to access the service.',
        ),
      ),
    ]),
    JobCompletionDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
        ),
      ),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
    Error: v.optional(
      v.intersect([
        ErrorDetailsSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains details about the reason the operation failed.'),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type GetServiceLastAccessedDetailsResponse = v.InferOutput<
  typeof GetServiceLastAccessedDetailsResponseSchema
>

export const PolicyOwnerEntityTypeSchema = v.picklist(['USER', 'ROLE', 'GROUP'])

export type PolicyOwnerEntityType = v.InferOutput<typeof PolicyOwnerEntityTypeSchema>

export const EntityInfoSchema = v.pipe(
  v.object({
    Arn: ArnTypeSchema,
    Name: v.intersect([
      UserNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the entity (user or role).')),
    ]),
    Type: v.intersect([
      PolicyOwnerEntityTypeSchema,
      v.pipe(v.any(), v.description('The type of entity (user or role).')),
    ]),
    Id: v.intersect([
      IdTypeSchema,
      v.pipe(v.any(), v.description('The identifier of the entity (user or role).')),
    ]),
    Path: v.optional(
      v.intersect([
        PathTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the entity (user or role). For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains details about the specified entity (user or role).</p> <p>This data type is an element of the <a>EntityDetails</a> object.</p>',
  ),
)

export type EntityInfo = v.InferOutput<typeof EntityInfoSchema>

export const EntityDetailsSchema = v.pipe(
  v.object({
    EntityInfo: v.intersect([
      EntityInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>EntityInfo</code> object that contains details about the entity (user or role).',
        ),
      ),
    ]),
    LastAuthenticated: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the authenticated entity last attempted to access Amazon Web Services. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>An object that contains details about when the IAM entities (users or roles) were last used in an attempt to access the specified Amazon Web Services service.</p> <p>This data type is a response element in the <a>GetServiceLastAccessedDetailsWithEntities</a> operation.</p>',
  ),
)

export type EntityDetails = v.InferOutput<typeof EntityDetailsSchema>

export const EntityDetailsListTypeSchema = v.array(EntityDetailsSchema)

export type EntityDetailsListType = v.InferOutput<typeof EntityDetailsListTypeSchema>

export const GetServiceLastAccessedDetailsWithEntitiesResponseSchema = v.pipe(
  v.object({
    JobStatus: v.intersect([
      JobStatusTypeSchema,
      v.pipe(v.any(), v.description('The status of the job.')),
    ]),
    JobCreationDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
        ),
      ),
    ]),
    JobCompletionDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
        ),
      ),
    ]),
    EntityDetailsList: v.intersect([
      EntityDetailsListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'An <code>EntityDetailsList</code> object that contains details about when an IAM entity (user or role) used group or policy permissions in an attempt to access the specified Amazon Web Services service.',
        ),
      ),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
    Error: v.optional(
      v.intersect([
        ErrorDetailsSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains details about the reason the operation failed.'),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type GetServiceLastAccessedDetailsWithEntitiesResponse = v.InferOutput<
  typeof GetServiceLastAccessedDetailsWithEntitiesResponseSchema
>

export const DeletionTaskStatusTypeSchema = v.picklist([
  'SUCCEEDED',
  'IN_PROGRESS',
  'FAILED',
  'NOT_STARTED',
])

export type DeletionTaskStatusType = v.InferOutput<typeof DeletionTaskStatusTypeSchema>

export const ReasonTypeSchema = v.pipe(v.string(), v.maxCodePoints(1000))

export type ReasonType = v.InferOutput<typeof ReasonTypeSchema>

export const RegionNameTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type RegionNameType = v.InferOutput<typeof RegionNameTypeSchema>

export const ArnListTypeSchema = v.array(ArnTypeSchema)

export type ArnListType = v.InferOutput<typeof ArnListTypeSchema>

export const RoleUsageTypeSchema = v.pipe(
  v.partial(
    v.object({
      Region: v.intersect([
        RegionNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Region where the service-linked role is being used.'),
        ),
      ]),
      Resources: v.intersect([
        ArnListTypeSchema,
        v.pipe(
          v.any(),
          v.description('The name of the resource that is using the service-linked role.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>An object that contains details about how a service-linked role is used, if that information is returned by the service.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
  ),
)

export type RoleUsageType = v.InferOutput<typeof RoleUsageTypeSchema>

export const RoleUsageListTypeSchema = v.array(RoleUsageTypeSchema)

export type RoleUsageListType = v.InferOutput<typeof RoleUsageListTypeSchema>

export const DeletionTaskFailureReasonTypeSchema = v.pipe(
  v.partial(
    v.object({
      Reason: v.intersect([
        ReasonTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A short description of the reason that the service-linked role deletion failed.',
          ),
        ),
      ]),
      RoleUsageList: v.intersect([
        RoleUsageListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of objects that contains details about the service-linked role deletion failure, if that information is returned by the service. If the service-linked role has active sessions or if any resources that were used by the role have not been deleted from the linked service, the role can't be deleted. This parameter includes a list of the resources that are associated with the role and the Region in which the resources are being used.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The reason that the service-linked role deletion failed.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
  ),
)

export type DeletionTaskFailureReasonType = v.InferOutput<
  typeof DeletionTaskFailureReasonTypeSchema
>

export const GetServiceLinkedRoleDeletionStatusResponseSchema = v.object({
  Status: v.intersect([
    DeletionTaskStatusTypeSchema,
    v.pipe(v.any(), v.description('The status of the deletion.')),
  ]),
  Reason: v.optional(
    v.intersect([
      DeletionTaskFailureReasonTypeSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains details about the reason the deletion failed.'),
      ),
    ]),
  ),
})

export type GetServiceLinkedRoleDeletionStatusResponse = v.InferOutput<
  typeof GetServiceLinkedRoleDeletionStatusResponseSchema
>

export const GetUserResponseSchema = v.pipe(
  v.object({
    User: v.intersect([
      UserSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A structure containing details about the IAM user.</p> <important> <p>Due to a service issue, password last used data does not include password use from May 3, 2018 22:50 PDT to May 23, 2018 14:08 PDT. This affects <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_finding-unused.html">last sign-in</a> dates shown in the IAM console and password last used dates in the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html">IAM credential report</a>, and returned by this operation. If users signed in during the affected time, the password last used date that is returned is the date the user last signed in before May 3, 2018. For users that signed in after May 23, 2018 14:08 PDT, the returned password last used date is accurate.</p> <p>You can use password last used information to identify unused credentials for deletion. For example, you might delete users who did not sign in to Amazon Web Services in the last 90 days. In cases like this, we recommend that you adjust your evaluation window to include dates after May 23, 2018. Alternatively, if your users use access keys to access Amazon Web Services programmatically you can refer to access key last used information because it is accurate for all dates. </p> </important>',
        ),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>GetUser</a> request. '),
  v.metadata({
    examples: [
      {
        User: {
          Arn: 'arn:aws:iam::123456789012:user/Bob',
          CreateDate: '2012-09-21T23:03:13Z',
          Path: '/',
          UserId: 'AKIAIOSFODNN7EXAMPLE',
          UserName: 'Bob',
        },
      },
    ],
  }),
)

export type GetUserResponse = v.InferOutput<typeof GetUserResponseSchema>

export const GetUserPolicyResponseSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(v.any(), v.description('The user the policy is associated with.')),
    ]),
    PolicyName: v.intersect([
      PolicyNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the policy.')),
    ]),
    PolicyDocument: v.intersect([
      PolicyDocumentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
        ),
      ),
    ]),
  }),
  v.description('Contains the response to a successful <a>GetUserPolicy</a> request. '),
)

export type GetUserPolicyResponse = v.InferOutput<typeof GetUserPolicyResponseSchema>

export const AccessKeyMetadataSchema = v.pipe(
  v.partial(
    v.object({
      UserName: v.intersect([
        UserNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the IAM user that the key is associated with.')),
      ]),
      AccessKeyId: v.intersect([
        AccessKeyIdTypeSchema,
        v.pipe(v.any(), v.description('The ID for this access key.')),
      ]),
      Status: v.intersect([
        StatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the access key. <code>Active</code> means that the key is valid for API calls; <code>Inactive</code> means it is not.',
          ),
        ),
      ]),
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the access key was created.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about an Amazon Web Services access key, without its secret key.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
  ),
)

export type AccessKeyMetadata = v.InferOutput<typeof AccessKeyMetadataSchema>

export const AccessKeyMetadataListTypeSchema = v.pipe(
  v.array(AccessKeyMetadataSchema),
  v.description(
    '<p>Contains a list of access key metadata.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
  ),
)

export type AccessKeyMetadataListType = v.InferOutput<typeof AccessKeyMetadataListTypeSchema>

export const ListAccessKeysResponseSchema = v.pipe(
  v.object({
    AccessKeyMetadata: v.intersect([
      AccessKeyMetadataListTypeSchema,
      v.pipe(
        v.any(),
        v.description('A list of objects containing metadata about the access keys.'),
      ),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListAccessKeys</a> request. '),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type ListAccessKeysResponse = v.InferOutput<typeof ListAccessKeysResponseSchema>

export const AccountAliasTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type AccountAliasType = v.InferOutput<typeof AccountAliasTypeSchema>

export const AccountAliasListTypeSchema = v.array(AccountAliasTypeSchema)

export type AccountAliasListType = v.InferOutput<typeof AccountAliasListTypeSchema>

export const ListAccountAliasesResponseSchema = v.pipe(
  v.object({
    AccountAliases: v.intersect([
      AccountAliasListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of aliases associated with the account. Amazon Web Services supports only one alias per account.',
        ),
      ),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListAccountAliases</a> request. '),
  v.metadata({ examples: [{ AccountAliases: ['exmaple-corporation'] }] }),
)

export type ListAccountAliasesResponse = v.InferOutput<typeof ListAccountAliasesResponseSchema>

export const ListAttachedGroupPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AttachedPolicies: v.intersect([
        AttachedPoliciesListTypeSchema,
        v.pipe(v.any(), v.description('A list of the attached policies.')),
      ]),
      IsTruncated: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>ListAttachedGroupPolicies</a> request. '),
)

export type ListAttachedGroupPoliciesResponse = v.InferOutput<
  typeof ListAttachedGroupPoliciesResponseSchema
>

export const ListAttachedRolePoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AttachedPolicies: v.intersect([
        AttachedPoliciesListTypeSchema,
        v.pipe(v.any(), v.description('A list of the attached policies.')),
      ]),
      IsTruncated: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>ListAttachedRolePolicies</a> request. '),
)

export type ListAttachedRolePoliciesResponse = v.InferOutput<
  typeof ListAttachedRolePoliciesResponseSchema
>

export const ListAttachedUserPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AttachedPolicies: v.intersect([
        AttachedPoliciesListTypeSchema,
        v.pipe(v.any(), v.description('A list of the attached policies.')),
      ]),
      IsTruncated: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>ListAttachedUserPolicies</a> request. '),
)

export type ListAttachedUserPoliciesResponse = v.InferOutput<
  typeof ListAttachedUserPoliciesResponseSchema
>

export const PolicyGroupSchema = v.pipe(
  v.partial(
    v.object({
      GroupName: v.intersect([
        GroupNameTypeSchema,
        v.pipe(v.any(), v.description('The name (friendly name, not ARN) identifying the group.')),
      ]),
      GroupId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about a group that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  ),
)

export type PolicyGroup = v.InferOutput<typeof PolicyGroupSchema>

export const PolicyGroupListTypeSchema = v.array(PolicyGroupSchema)

export type PolicyGroupListType = v.InferOutput<typeof PolicyGroupListTypeSchema>

export const PolicyUserSchema = v.pipe(
  v.partial(
    v.object({
      UserName: v.intersect([
        UserNameTypeSchema,
        v.pipe(v.any(), v.description('The name (friendly name, not ARN) identifying the user.')),
      ]),
      UserId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about a user that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  ),
)

export type PolicyUser = v.InferOutput<typeof PolicyUserSchema>

export const PolicyUserListTypeSchema = v.array(PolicyUserSchema)

export type PolicyUserListType = v.InferOutput<typeof PolicyUserListTypeSchema>

export const PolicyRoleSchema = v.pipe(
  v.partial(
    v.object({
      RoleName: v.intersect([
        RoleNameTypeSchema,
        v.pipe(v.any(), v.description('The name (friendly name, not ARN) identifying the role.')),
      ]),
      RoleId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about a role that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  ),
)

export type PolicyRole = v.InferOutput<typeof PolicyRoleSchema>

export const PolicyRoleListTypeSchema = v.array(PolicyRoleSchema)

export type PolicyRoleListType = v.InferOutput<typeof PolicyRoleListTypeSchema>

export const ListEntitiesForPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyGroups: v.intersect([
        PolicyGroupListTypeSchema,
        v.pipe(v.any(), v.description('A list of IAM groups that the policy is attached to.')),
      ]),
      PolicyUsers: v.intersect([
        PolicyUserListTypeSchema,
        v.pipe(v.any(), v.description('A list of IAM users that the policy is attached to.')),
      ]),
      PolicyRoles: v.intersect([
        PolicyRoleListTypeSchema,
        v.pipe(v.any(), v.description('A list of IAM roles that the policy is attached to.')),
      ]),
      IsTruncated: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>ListEntitiesForPolicy</a> request. '),
)

export type ListEntitiesForPolicyResponse = v.InferOutput<
  typeof ListEntitiesForPolicyResponseSchema
>

export const PolicyNameListTypeSchema = v.pipe(
  v.array(PolicyNameTypeSchema),
  v.description(
    '<p>Contains a list of policy names.</p> <p>This data type is used as a response element in the <a>ListPolicies</a> operation.</p>',
  ),
)

export type PolicyNameListType = v.InferOutput<typeof PolicyNameListTypeSchema>

export const ListGroupPoliciesResponseSchema = v.pipe(
  v.object({
    PolicyNames: v.intersect([
      PolicyNameListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of policy names.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListGroupPolicies</a> request. '),
  v.metadata({ examples: [{ PolicyNames: ['AdminRoot', 'KeyPolicy'] }] }),
)

export type ListGroupPoliciesResponse = v.InferOutput<typeof ListGroupPoliciesResponseSchema>

export const GroupListTypeSchema = v.pipe(
  v.array(GroupSchema),
  v.description(
    '<p>Contains a list of IAM groups.</p> <p>This data type is used as a response element in the <a>ListGroups</a> operation.</p>',
  ),
)

export type GroupListType = v.InferOutput<typeof GroupListTypeSchema>

export const ListGroupsResponseSchema = v.pipe(
  v.object({
    Groups: v.intersect([GroupListTypeSchema, v.pipe(v.any(), v.description('A list of groups.'))]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListGroups</a> request. '),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type ListGroupsResponse = v.InferOutput<typeof ListGroupsResponseSchema>

export const ListGroupsForUserResponseSchema = v.pipe(
  v.object({
    Groups: v.intersect([GroupListTypeSchema, v.pipe(v.any(), v.description('A list of groups.'))]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListGroupsForUser</a> request. '),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type ListGroupsForUserResponse = v.InferOutput<typeof ListGroupsForUserResponseSchema>

export const ListInstanceProfileTagsResponseSchema = v.object({
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that are currently attached to the IAM instance profile. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      ),
    ),
  ]),
  IsTruncated: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      ResponseMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        ),
      ),
    ]),
  ),
})

export type ListInstanceProfileTagsResponse = v.InferOutput<
  typeof ListInstanceProfileTagsResponseSchema
>

export const ListInstanceProfilesResponseSchema = v.pipe(
  v.object({
    InstanceProfiles: v.intersect([
      InstanceProfileListTypeSchema,
      v.pipe(v.any(), v.description('A list of instance profiles.')),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListInstanceProfiles</a> request. '),
)

export type ListInstanceProfilesResponse = v.InferOutput<typeof ListInstanceProfilesResponseSchema>

export const ListInstanceProfilesForRoleResponseSchema = v.pipe(
  v.object({
    InstanceProfiles: v.intersect([
      InstanceProfileListTypeSchema,
      v.pipe(v.any(), v.description('A list of instance profiles.')),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains the response to a successful <a>ListInstanceProfilesForRole</a> request. ',
  ),
)

export type ListInstanceProfilesForRoleResponse = v.InferOutput<
  typeof ListInstanceProfilesForRoleResponseSchema
>

export const ListMFADeviceTagsResponseSchema = v.object({
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that are currently attached to the virtual MFA device. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      ),
    ),
  ]),
  IsTruncated: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      ResponseMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        ),
      ),
    ]),
  ),
})

export type ListMFADeviceTagsResponse = v.InferOutput<typeof ListMFADeviceTagsResponseSchema>

export const MFADeviceSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(v.any(), v.description('The user with whom the MFA device is associated.')),
    ]),
    SerialNumber: v.intersect([
      SerialNumberTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.',
        ),
      ),
    ]),
    EnableDate: v.intersect([
      DateTypeSchema,
      v.pipe(v.any(), v.description('The date when the MFA device was enabled for the user.')),
    ]),
  }),
  v.description(
    '<p>Contains information about an MFA device.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> operation.</p>',
  ),
)

export type MFADevice = v.InferOutput<typeof MFADeviceSchema>

export const MfaDeviceListTypeSchema = v.pipe(
  v.array(MFADeviceSchema),
  v.description(
    '<p>Contains a list of MFA devices.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> and <a>ListVirtualMFADevices</a> operations. </p>',
  ),
)

export type MfaDeviceListType = v.InferOutput<typeof MfaDeviceListTypeSchema>

export const ListMFADevicesResponseSchema = v.pipe(
  v.object({
    MFADevices: v.intersect([
      MfaDeviceListTypeSchema,
      v.pipe(v.any(), v.description('A list of MFA devices.')),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListMFADevices</a> request. '),
)

export type ListMFADevicesResponse = v.InferOutput<typeof ListMFADevicesResponseSchema>

export const ListOpenIDConnectProviderTagsResponseSchema = v.object({
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that are currently attached to the OpenID Connect (OIDC) identity provider. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      ),
    ),
  ]),
  IsTruncated: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      ResponseMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        ),
      ),
    ]),
  ),
})

export type ListOpenIDConnectProviderTagsResponse = v.InferOutput<
  typeof ListOpenIDConnectProviderTagsResponseSchema
>

export const OpenIDConnectProviderListEntrySchema = v.pipe(
  v.partial(v.object({ Arn: ArnTypeSchema })),
  v.description('Contains the Amazon Resource Name (ARN) for an IAM OpenID Connect provider.'),
)

export type OpenIDConnectProviderListEntry = v.InferOutput<
  typeof OpenIDConnectProviderListEntrySchema
>

export const OpenIDConnectProviderListTypeSchema = v.pipe(
  v.array(OpenIDConnectProviderListEntrySchema),
  v.description('Contains a list of IAM OpenID Connect providers.'),
)

export type OpenIDConnectProviderListType = v.InferOutput<
  typeof OpenIDConnectProviderListTypeSchema
>

export const ListOpenIDConnectProvidersResponseSchema = v.pipe(
  v.partial(
    v.object({
      OpenIDConnectProviderList: v.intersect([
        OpenIDConnectProviderListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of IAM OIDC provider resource objects defined in the Amazon Web Services account.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the response to a successful <a>ListOpenIDConnectProviders</a> request. ',
  ),
)

export type ListOpenIDConnectProvidersResponse = v.InferOutput<
  typeof ListOpenIDConnectProvidersResponseSchema
>

export const PolicyListTypeSchema = v.array(PolicySchema)

export type PolicyListType = v.InferOutput<typeof PolicyListTypeSchema>

export const ListPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policies: v.intersect([
        PolicyListTypeSchema,
        v.pipe(v.any(), v.description('A list of policies.')),
      ]),
      IsTruncated: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>ListPolicies</a> request. '),
)

export type ListPoliciesResponse = v.InferOutput<typeof ListPoliciesResponseSchema>

export const PolicyTypeSchema = v.picklist(['INLINE', 'MANAGED'])

export type PolicyType = v.InferOutput<typeof PolicyTypeSchema>

export const EntityNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type EntityNameType = v.InferOutput<typeof EntityNameTypeSchema>

export const PolicyGrantingServiceAccessSchema = v.pipe(
  v.object({
    PolicyName: v.intersect([
      PolicyNameTypeSchema,
      v.pipe(v.any(), v.description('The policy name.')),
    ]),
    PolicyType: v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The policy type. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.',
        ),
      ),
    ]),
    PolicyArn: v.optional(ArnTypeSchema),
    EntityType: v.optional(
      v.intersect([
        PolicyOwnerEntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of entity (user or role) that used the policy to access the service to which the inline policy is attached.</p> <p>This field is null for managed policies. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    EntityName: v.optional(
      v.intersect([
        EntityNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the entity (user or role) to which the inline policy is attached.</p> <p>This field is null for managed policies. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is an element of the <a>ListPoliciesGrantingServiceAccessEntry</a> object.</p>',
  ),
)

export type PolicyGrantingServiceAccess = v.InferOutput<typeof PolicyGrantingServiceAccessSchema>

export const PolicyGrantingServiceAccessListTypeSchema = v.array(PolicyGrantingServiceAccessSchema)

export type PolicyGrantingServiceAccessListType = v.InferOutput<
  typeof PolicyGrantingServiceAccessListTypeSchema
>

export const ListPoliciesGrantingServiceAccessEntrySchema = v.pipe(
  v.partial(
    v.object({
      ServiceNamespace: v.intersect([
        ServiceNamespaceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The namespace of the service that was accessed.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
          ),
        ),
      ]),
      Policies: v.intersect([
        PolicyGrantingServiceAccessListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>PoliciesGrantingServiceAccess</code> object that contains details about the policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is used as a response element in the <a>ListPoliciesGrantingServiceAccess</a> operation.</p>',
  ),
)

export type ListPoliciesGrantingServiceAccessEntry = v.InferOutput<
  typeof ListPoliciesGrantingServiceAccessEntrySchema
>

export const ListPolicyGrantingServiceAccessResponseListTypeSchema = v.array(
  ListPoliciesGrantingServiceAccessEntrySchema,
)

export type ListPolicyGrantingServiceAccessResponseListType = v.InferOutput<
  typeof ListPolicyGrantingServiceAccessResponseListTypeSchema
>

export const ListPoliciesGrantingServiceAccessResponseSchema = v.pipe(
  v.object({
    PoliciesGrantingServiceAccess: v.intersect([
      ListPolicyGrantingServiceAccessResponseListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>ListPoliciesGrantingServiceAccess</code> object that contains details about the permissions policies attached to the specified identity (user, group, or role).',
        ),
      ),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type ListPoliciesGrantingServiceAccessResponse = v.InferOutput<
  typeof ListPoliciesGrantingServiceAccessResponseSchema
>

export const ListPolicyTagsResponseSchema = v.object({
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that are currently attached to the IAM customer managed policy. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      ),
    ),
  ]),
  IsTruncated: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      ResponseMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        ),
      ),
    ]),
  ),
})

export type ListPolicyTagsResponse = v.InferOutput<typeof ListPolicyTagsResponseSchema>

export const ListPolicyVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Versions: v.intersect([
        PolicyDocumentVersionListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of policy versions.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
          ),
        ),
      ]),
      IsTruncated: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>ListPolicyVersions</a> request. '),
)

export type ListPolicyVersionsResponse = v.InferOutput<typeof ListPolicyVersionsResponseSchema>

export const ListRolePoliciesResponseSchema = v.pipe(
  v.object({
    PolicyNames: v.intersect([
      PolicyNameListTypeSchema,
      v.pipe(v.any(), v.description('A list of policy names.')),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListRolePolicies</a> request. '),
)

export type ListRolePoliciesResponse = v.InferOutput<typeof ListRolePoliciesResponseSchema>

export const ListRoleTagsResponseSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of tags that are currently attached to the role. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
        ),
      ),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
      {
        IsTruncated: false,
        Tags: [
          { Key: 'Dept', Value: '12345' },
          { Key: 'Team', Value: 'Accounting' },
        ],
      },
    ],
  }),
)

export type ListRoleTagsResponse = v.InferOutput<typeof ListRoleTagsResponseSchema>

export const ListRolesResponseSchema = v.pipe(
  v.object({
    Roles: v.intersect([RoleListTypeSchema, v.pipe(v.any(), v.description('A list of roles.'))]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListRoles</a> request. '),
)

export type ListRolesResponse = v.InferOutput<typeof ListRolesResponseSchema>

export const ListSAMLProviderTagsResponseSchema = v.object({
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that are currently attached to the Security Assertion Markup Language (SAML) identity provider. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      ),
    ),
  ]),
  IsTruncated: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      ResponseMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        ),
      ),
    ]),
  ),
})

export type ListSAMLProviderTagsResponse = v.InferOutput<typeof ListSAMLProviderTagsResponseSchema>

export const SAMLProviderListEntrySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the SAML provider.')),
      ]),
      ValidUntil: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The expiration date and time for the SAML provider.')),
      ]),
      CreateDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date and time when the SAML provider was created.')),
      ]),
    }),
  ),
  v.description('Contains the list of SAML providers for this account.'),
)

export type SAMLProviderListEntry = v.InferOutput<typeof SAMLProviderListEntrySchema>

export const SAMLProviderListTypeSchema = v.array(SAMLProviderListEntrySchema)

export type SAMLProviderListType = v.InferOutput<typeof SAMLProviderListTypeSchema>

export const ListSAMLProvidersResponseSchema = v.pipe(
  v.partial(
    v.object({
      SAMLProviderList: v.intersect([
        SAMLProviderListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of SAML provider resource objects defined in IAM for this Amazon Web Services account.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>ListSAMLProviders</a> request. '),
)

export type ListSAMLProvidersResponse = v.InferOutput<typeof ListSAMLProvidersResponseSchema>

export const SSHPublicKeyMetadataSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IAM user associated with the SSH public key.'),
      ),
    ]),
    SSHPublicKeyId: v.intersect([
      PublicKeyIdTypeSchema,
      v.pipe(v.any(), v.description('The unique identifier for the SSH public key.')),
    ]),
    Status: v.intersect([
      StatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
        ),
      ),
    ]),
    UploadDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the SSH public key was uploaded.',
        ),
      ),
    ]),
  }),
  v.description(
    "<p>Contains information about an SSH public key, without the key's body or fingerprint.</p> <p>This data type is used as a response element in the <a>ListSSHPublicKeys</a> operation.</p>",
  ),
)

export type SSHPublicKeyMetadata = v.InferOutput<typeof SSHPublicKeyMetadataSchema>

export const SSHPublicKeyListTypeSchema = v.array(SSHPublicKeyMetadataSchema)

export type SSHPublicKeyListType = v.InferOutput<typeof SSHPublicKeyListTypeSchema>

export const ListSSHPublicKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      SSHPublicKeys: v.intersect([
        SSHPublicKeyListTypeSchema,
        v.pipe(v.any(), v.description('A list of the SSH public keys assigned to IAM user.')),
      ]),
      IsTruncated: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>ListSSHPublicKeys</a> request.'),
)

export type ListSSHPublicKeysResponse = v.InferOutput<typeof ListSSHPublicKeysResponseSchema>

export const ListServerCertificateTagsResponseSchema = v.object({
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that are currently attached to the IAM server certificate. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      ),
    ),
  ]),
  IsTruncated: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      ResponseMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        ),
      ),
    ]),
  ),
})

export type ListServerCertificateTagsResponse = v.InferOutput<
  typeof ListServerCertificateTagsResponseSchema
>

export const ServerCertificateMetadataListTypeSchema = v.array(ServerCertificateMetadataSchema)

export type ServerCertificateMetadataListType = v.InferOutput<
  typeof ServerCertificateMetadataListTypeSchema
>

export const ListServerCertificatesResponseSchema = v.pipe(
  v.object({
    ServerCertificateMetadataList: v.intersect([
      ServerCertificateMetadataListTypeSchema,
      v.pipe(v.any(), v.description('A list of server certificates.')),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListServerCertificates</a> request. '),
)

export type ListServerCertificatesResponse = v.InferOutput<
  typeof ListServerCertificatesResponseSchema
>

export const ServiceSpecificCredentialMetadataSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IAM user associated with the service-specific credential.'),
      ),
    ]),
    Status: v.intersect([
      StatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the service-specific credential. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
        ),
      ),
    ]),
    ServiceUserName: v.intersect([
      ServiceUserNameSchema,
      v.pipe(
        v.any(),
        v.description('The generated user name for the service-specific credential.'),
      ),
    ]),
    CreateDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the service-specific credential were created.',
        ),
      ),
    ]),
    ServiceSpecificCredentialId: v.intersect([
      ServiceSpecificCredentialIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the service-specific credential.')),
    ]),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service associated with the service-specific credential.'),
      ),
    ]),
  }),
  v.description('Contains additional details about a service-specific credential.'),
)

export type ServiceSpecificCredentialMetadata = v.InferOutput<
  typeof ServiceSpecificCredentialMetadataSchema
>

export const ServiceSpecificCredentialsListTypeSchema = v.array(
  ServiceSpecificCredentialMetadataSchema,
)

export type ServiceSpecificCredentialsListType = v.InferOutput<
  typeof ServiceSpecificCredentialsListTypeSchema
>

export const ListServiceSpecificCredentialsResponseSchema = v.partial(
  v.object({
    ServiceSpecificCredentials: v.intersect([
      ServiceSpecificCredentialsListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of structures that each contain details about a service-specific credential.',
        ),
      ),
    ]),
  }),
)

export type ListServiceSpecificCredentialsResponse = v.InferOutput<
  typeof ListServiceSpecificCredentialsResponseSchema
>

export const CertificateIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w]+/),
  v.minCodePoints(24),
  v.maxCodePoints(128),
)

export type CertificateIdType = v.InferOutput<typeof CertificateIdTypeSchema>

export const SigningCertificateSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The name of the user the signing certificate is associated with.'),
      ),
    ]),
    CertificateId: v.intersect([
      CertificateIdTypeSchema,
      v.pipe(v.any(), v.description('The ID for the signing certificate.')),
    ]),
    CertificateBody: v.intersect([
      CertificateBodyTypeSchema,
      v.pipe(v.any(), v.description('The contents of the signing certificate.')),
    ]),
    Status: v.intersect([
      StatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the signing certificate. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
        ),
      ),
    ]),
    UploadDate: v.optional(
      v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the signing certificate was uploaded.')),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about an X.509 signing certificate.</p> <p>This data type is used as a response element in the <a>UploadSigningCertificate</a> and <a>ListSigningCertificates</a> operations. </p>',
  ),
)

export type SigningCertificate = v.InferOutput<typeof SigningCertificateSchema>

export const CertificateListTypeSchema = v.pipe(
  v.array(SigningCertificateSchema),
  v.description(
    '<p>Contains a list of signing certificates.</p> <p>This data type is used as a response element in the <a>ListSigningCertificates</a> operation.</p>',
  ),
)

export type CertificateListType = v.InferOutput<typeof CertificateListTypeSchema>

export const ListSigningCertificatesResponseSchema = v.pipe(
  v.object({
    Certificates: v.intersect([
      CertificateListTypeSchema,
      v.pipe(v.any(), v.description("A list of the user's signing certificate information.")),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListSigningCertificates</a> request. '),
  v.metadata({
    examples: [
      {
        Certificates: [
          {
            CertificateBody:
              '-----BEGIN CERTIFICATE-----<certificate-body>-----END CERTIFICATE-----',
            CertificateId: 'TA7SMP42TDN5Z26OBPJE7EXAMPLE',
            Status: 'Active',
            UploadDate: '2013-06-06T21:40:08Z',
            UserName: 'Bob',
          },
        ],
      },
    ],
  }),
)

export type ListSigningCertificatesResponse = v.InferOutput<
  typeof ListSigningCertificatesResponseSchema
>

export const ListUserPoliciesResponseSchema = v.pipe(
  v.object({
    PolicyNames: v.intersect([
      PolicyNameListTypeSchema,
      v.pipe(v.any(), v.description('A list of policy names.')),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListUserPolicies</a> request. '),
)

export type ListUserPoliciesResponse = v.InferOutput<typeof ListUserPoliciesResponseSchema>

export const ListUserTagsResponseSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of tags that are currently attached to the user. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
        ),
      ),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
    examples: [
      {
        IsTruncated: false,
        Tags: [
          { Key: 'Dept', Value: '12345' },
          { Key: 'Team', Value: 'Accounting' },
        ],
      },
    ],
  }),
)

export type ListUserTagsResponse = v.InferOutput<typeof ListUserTagsResponseSchema>

export const ListUsersResponseSchema = v.pipe(
  v.object({
    Users: v.intersect([UserListTypeSchema, v.pipe(v.any(), v.description('A list of users.'))]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListUsers</a> request. '),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const VirtualMFADeviceListTypeSchema = v.array(VirtualMFADeviceSchema)

export type VirtualMFADeviceListType = v.InferOutput<typeof VirtualMFADeviceListTypeSchema>

export const ListVirtualMFADevicesResponseSchema = v.pipe(
  v.object({
    VirtualMFADevices: v.intersect([
      VirtualMFADeviceListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of virtual MFA devices in the current account that match the <code>AssignmentStatus</code> value that was passed in the request.',
        ),
      ),
    ]),
    IsTruncated: v.optional(
      v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the response to a successful <a>ListVirtualMFADevices</a> request. '),
  v.metadata({
    examples: [
      {
        VirtualMFADevices: [
          { SerialNumber: 'arn:aws:iam::123456789012:mfa/ExampleMFADevice' },
          { SerialNumber: 'arn:aws:iam::123456789012:mfa/Juan' },
        ],
      },
    ],
  }),
)

export type ListVirtualMFADevicesResponse = v.InferOutput<
  typeof ListVirtualMFADevicesResponseSchema
>

export const ResetServiceSpecificCredentialResponseSchema = v.partial(
  v.object({
    ServiceSpecificCredential: v.intersect([
      ServiceSpecificCredentialSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A structure with details about the updated service-specific credential, including the new password.</p> <important> <p>This is the <b>only</b> time that you can access the password. You cannot recover the password later, but you can reset it again.</p> </important>',
        ),
      ),
    ]),
  }),
)

export type ResetServiceSpecificCredentialResponse = v.InferOutput<
  typeof ResetServiceSpecificCredentialResponseSchema
>

export const ActionNameTypeSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(128))

export type ActionNameType = v.InferOutput<typeof ActionNameTypeSchema>

export const ResourceNameTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type ResourceNameType = v.InferOutput<typeof ResourceNameTypeSchema>

export const PolicyEvaluationDecisionTypeSchema = v.picklist([
  'allowed',
  'explicitDeny',
  'implicitDeny',
])

export type PolicyEvaluationDecisionType = v.InferOutput<typeof PolicyEvaluationDecisionTypeSchema>

export const PolicyIdentifierTypeSchema = v.string()

export type PolicyIdentifierType = v.InferOutput<typeof PolicyIdentifierTypeSchema>

export const PolicySourceTypeSchema = v.picklist([
  'user',
  'group',
  'role',
  'aws-managed',
  'user-managed',
  'resource',
  'none',
])

export type PolicySourceType = v.InferOutput<typeof PolicySourceTypeSchema>

export const LineNumberSchema = v.pipe(v.number(), v.integer())

export type LineNumber = v.InferOutput<typeof LineNumberSchema>

export const ColumnNumberSchema = v.pipe(v.number(), v.integer())

export type ColumnNumber = v.InferOutput<typeof ColumnNumberSchema>

export const PositionSchema = v.pipe(
  v.partial(
    v.object({
      Line: v.intersect([
        LineNumberSchema,
        v.pipe(
          v.any(),
          v.description('The line containing the specified position in the document.'),
        ),
      ]),
      Column: v.intersect([
        ColumnNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The column in the line containing the specified position in the document.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the row and column of a location of a <code>Statement</code> element in a policy document.</p> <p>This data type is used as a member of the <code> <a>Statement</a> </code> type.</p>',
  ),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const StatementSchema = v.pipe(
  v.partial(
    v.object({
      SourcePolicyId: v.intersect([
        PolicyIdentifierTypeSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the policy that was provided as an input.'),
        ),
      ]),
      SourcePolicyType: v.intersect([
        PolicySourceTypeSchema,
        v.pipe(v.any(), v.description('The type of the policy.')),
      ]),
      StartPosition: v.intersect([
        PositionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The row and column of the beginning of the <code>Statement</code> in an IAM policy.',
          ),
        ),
      ]),
      EndPosition: v.intersect([
        PositionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The row and column of the end of a <code>Statement</code> in an IAM policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains a reference to a <code>Statement</code> element in a policy document that determines the result of the simulation.</p> <p>This data type is used by the <code>MatchedStatements</code> member of the <code> <a>EvaluationResult</a> </code> type.</p>',
  ),
)

export type Statement = v.InferOutput<typeof StatementSchema>

export const StatementListTypeSchema = v.array(StatementSchema)

export type StatementListType = v.InferOutput<typeof StatementListTypeSchema>

export const OrganizationsDecisionDetailSchema = v.pipe(
  v.partial(
    v.object({
      AllowedByOrganizations: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether the simulated operation is allowed by the Organizations service control policies that impact the simulated user's account.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the effect that Organizations has on a policy simulation.',
  ),
)

export type OrganizationsDecisionDetail = v.InferOutput<typeof OrganizationsDecisionDetailSchema>

export const PermissionsBoundaryDecisionDetailSchema = v.pipe(
  v.partial(
    v.object({
      AllowedByPermissionsBoundary: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an action is allowed by a permissions boundary that is applied to an IAM entity (user or role). A value of <code>true</code> means that the permissions boundary does not deny the action. This means that the policy includes an <code>Allow</code> statement that matches the request. In this case, if an identity-based policy also allows the action, the request is allowed. A value of <code>false</code> means that either the requested action is not allowed (implicitly denied) or that the action is explicitly denied by the permissions boundary. In both of these cases, the action is not allowed, regardless of the identity-based policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM entity.',
  ),
)

export type PermissionsBoundaryDecisionDetail = v.InferOutput<
  typeof PermissionsBoundaryDecisionDetailSchema
>

export const EvalDecisionDetailsTypeSchema = v.record(
  v.string(),
  PolicyEvaluationDecisionTypeSchema,
)

export type EvalDecisionDetailsType = v.InferOutput<typeof EvalDecisionDetailsTypeSchema>

export const ResourceSpecificResultSchema = v.pipe(
  v.object({
    EvalResourceName: v.intersect([
      ResourceNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The name of the simulated resource, in Amazon Resource Name (ARN) format.'),
      ),
    ]),
    EvalResourceDecision: v.intersect([
      PolicyEvaluationDecisionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The result of the simulation of the simulated API operation on the resource specified in <code>EvalResourceName</code>.',
        ),
      ),
    ]),
    MatchedStatements: v.optional(
      v.intersect([
        StatementListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the statements in the input policies that determine the result for this part of the simulation. Remember that even if multiple statements allow the operation on the resource, if <i>any</i> statement denies that operation, then the explicit deny overrides any allow. In addition, the deny statement is the only entry included in the result.',
          ),
        ),
      ]),
    ),
    MissingContextValues: v.optional(
      v.intersect([
        ContextKeyNamesResultListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This list is used when a list of ARNs is included in the <code>ResourceArns</code> parameter instead of "*". If you do not specify individual resources, by setting <code>ResourceArns</code> to "*" or by not including the <code>ResourceArns</code> parameter, then any missing context values are instead included under the <code>EvaluationResults</code> section. To discover the context keys used by a set of policies, you can call <a>GetContextKeysForCustomPolicy</a> or <a>GetContextKeysForPrincipalPolicy</a>.',
          ),
        ),
      ]),
    ),
    EvalDecisionDetails: v.optional(
      v.intersect([
        EvalDecisionDetailsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional details about the results of the evaluation decision on a single resource. This parameter is returned only for cross-account simulations. This parameter explains how each policy type contributes to the resource-specific evaluation decision.',
          ),
        ),
      ]),
    ),
    PermissionsBoundaryDecisionDetail: v.optional(
      v.intersect([
        PermissionsBoundaryDecisionDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the effect that a permissions boundary has on a policy simulation when that boundary is applied to an IAM entity.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains the result of the simulation of a single API operation call on a single resource.</p> <p>This data type is used by a member of the <a>EvaluationResult</a> data type.</p>',
  ),
)

export type ResourceSpecificResult = v.InferOutput<typeof ResourceSpecificResultSchema>

export const ResourceSpecificResultListTypeSchema = v.array(ResourceSpecificResultSchema)

export type ResourceSpecificResultListType = v.InferOutput<
  typeof ResourceSpecificResultListTypeSchema
>

export const EvaluationResultSchema = v.pipe(
  v.object({
    EvalActionName: v.intersect([
      ActionNameTypeSchema,
      v.pipe(
        v.any(),
        v.description('The name of the API operation tested on the indicated resource.'),
      ),
    ]),
    EvalResourceName: v.optional(
      v.intersect([
        ResourceNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the resource that the indicated API operation was tested on.'),
        ),
      ]),
    ),
    EvalDecision: v.intersect([
      PolicyEvaluationDecisionTypeSchema,
      v.pipe(v.any(), v.description('The result of the simulation.')),
    ]),
    MatchedStatements: v.optional(
      v.intersect([
        StatementListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the statements in the input policies that determine the result for this scenario. Remember that even if multiple statements allow the operation on the resource, if only one statement denies that operation, then the explicit deny overrides any allow. In addition, the deny statement is the only entry included in the result.',
          ),
        ),
      ]),
    ),
    MissingContextValues: v.optional(
      v.intersect([
        ContextKeyNamesResultListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This list is used when the resource in a simulation is "*", either explicitly, or when the <code>ResourceArns</code> parameter blank. If you include a list of resources, then any missing context values are instead included under the <code>ResourceSpecificResults</code> section. To discover the context keys used by a set of policies, you can call <a>GetContextKeysForCustomPolicy</a> or <a>GetContextKeysForPrincipalPolicy</a>.',
          ),
        ),
      ]),
    ),
    OrganizationsDecisionDetail: v.optional(
      v.intersect([
        OrganizationsDecisionDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            "A structure that details how Organizations and its service control policies affect the results of the simulation. Only applies if the simulated user's account is part of an organization.",
          ),
        ),
      ]),
    ),
    PermissionsBoundaryDecisionDetail: v.optional(
      v.intersect([
        PermissionsBoundaryDecisionDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM entity.',
          ),
        ),
      ]),
    ),
    EvalDecisionDetails: v.optional(
      v.intersect([
        EvalDecisionDetailsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Additional details about the results of the cross-account evaluation decision. This parameter is populated for only cross-account simulations. It contains a brief summary of how each policy type contributes to the final evaluation decision.</p> <p>If the simulation evaluates policies within the same account and includes a resource ARN, then the parameter is present but the response is empty. If the simulation evaluates policies within the same account and specifies all resources (<code>*</code>), then the parameter is not returned.</p> <p>When you make a cross-account request, Amazon Web Services evaluates the request in the trusting account and the trusted account. The request is allowed only if both evaluations return <code>true</code>. For more information about how policies are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#policy-eval-basics">Evaluating policies within a single account</a>.</p> <p>If an Organizations SCP included in the evaluation denies access, the simulation ends. In this case, policy evaluation does not proceed any further and this parameter is not returned.</p>',
          ),
        ),
      ]),
    ),
    ResourceSpecificResults: v.optional(
      v.intersect([
        ResourceSpecificResultListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The individual results of the simulation of the API operation specified in EvalActionName on each resource.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains the results of a simulation.</p> <p>This data type is used by the return parameter of <code> <a>SimulateCustomPolicy</a> </code> and <code> <a>SimulatePrincipalPolicy</a> </code>.</p>',
  ),
)

export type EvaluationResult = v.InferOutput<typeof EvaluationResultSchema>

export const EvaluationResultsListTypeSchema = v.array(EvaluationResultSchema)

export type EvaluationResultsListType = v.InferOutput<typeof EvaluationResultsListTypeSchema>

export const SimulatePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      EvaluationResults: v.intersect([
        EvaluationResultsListTypeSchema,
        v.pipe(v.any(), v.description('The results of the simulation.')),
      ]),
      IsTruncated: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        ResponseMarkerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the response to a successful <a>SimulatePrincipalPolicy</a> or <a>SimulateCustomPolicy</a> request.',
  ),
)

export type SimulatePolicyResponse = v.InferOutput<typeof SimulatePolicyResponseSchema>

export const ContextKeyValueTypeSchema = v.string()

export type ContextKeyValueType = v.InferOutput<typeof ContextKeyValueTypeSchema>

export const ContextKeyValueListTypeSchema = v.array(ContextKeyValueTypeSchema)

export type ContextKeyValueListType = v.InferOutput<typeof ContextKeyValueListTypeSchema>

export const ContextKeyTypeEnumSchema = v.picklist([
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
])

export type ContextKeyTypeEnum = v.InferOutput<typeof ContextKeyTypeEnumSchema>

export const ContextEntrySchema = v.pipe(
  v.partial(
    v.object({
      ContextKeyName: v.intersect([
        ContextKeyNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
          ),
        ),
      ]),
      ContextKeyValues: v.intersect([
        ContextKeyValueListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
          ),
        ),
      ]),
      ContextKeyType: v.intersect([
        ContextKeyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
  ),
)

export type ContextEntry = v.InferOutput<typeof ContextEntrySchema>

export const PolicyEvaluationExceptionSchema = v.any()

export type PolicyEvaluationException = v.InferOutput<typeof PolicyEvaluationExceptionSchema>

export const UpdateRoleResponseSchema = v.partial(v.object({}))

export type UpdateRoleResponse = v.InferOutput<typeof UpdateRoleResponseSchema>

export const UpdateRoleDescriptionResponseSchema = v.partial(
  v.object({
    Role: v.intersect([
      RoleSchema,
      v.pipe(v.any(), v.description('A structure that contains details about the modified role.')),
    ]),
  }),
)

export type UpdateRoleDescriptionResponse = v.InferOutput<
  typeof UpdateRoleDescriptionResponseSchema
>

export const UpdateSAMLProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      SAMLProviderArn: v.intersect([
        ArnTypeSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the SAML provider that was updated.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>UpdateSAMLProvider</a> request. '),
)

export type UpdateSAMLProviderResponse = v.InferOutput<typeof UpdateSAMLProviderResponseSchema>

export const UploadSSHPublicKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      SSHPublicKey: v.intersect([
        SSHPublicKeySchema,
        v.pipe(v.any(), v.description('Contains information about the SSH public key.')),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>UploadSSHPublicKey</a> request.'),
)

export type UploadSSHPublicKeyResponse = v.InferOutput<typeof UploadSSHPublicKeyResponseSchema>

export const InvalidPublicKeyExceptionSchema = v.any()

export type InvalidPublicKeyException = v.InferOutput<typeof InvalidPublicKeyExceptionSchema>

export const DuplicateSSHPublicKeyExceptionSchema = v.any()

export type DuplicateSSHPublicKeyException = v.InferOutput<
  typeof DuplicateSSHPublicKeyExceptionSchema
>

export const UploadServerCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ServerCertificateMetadata: v.intersect([
        ServerCertificateMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The meta information of the uploaded server certificate without its certificate body, certificate chain, and private key.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags that are attached to the new IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to a successful <a>UploadServerCertificate</a> request. '),
  v.metadata({
    examples: [
      {
        ServerCertificateMetadata: {
          Arn: 'arn:aws:iam::123456789012:server-certificate/company/servercerts/ProdServerCert',
          Expiration: '2012-05-08T01:02:03.004Z',
          Path: '/company/servercerts/',
          ServerCertificateId: 'ASCA1111111111EXAMPLE',
          ServerCertificateName: 'ProdServerCert',
          UploadDate: '2010-05-08T01:02:03.004Z',
        },
      },
    ],
  }),
)

export type UploadServerCertificateResponse = v.InferOutput<
  typeof UploadServerCertificateResponseSchema
>

export const MalformedCertificateExceptionSchema = v.any()

export type MalformedCertificateException = v.InferOutput<
  typeof MalformedCertificateExceptionSchema
>

export const KeyPairMismatchExceptionSchema = v.any()

export type KeyPairMismatchException = v.InferOutput<typeof KeyPairMismatchExceptionSchema>

export const UploadSigningCertificateResponseSchema = v.pipe(
  v.object({
    Certificate: v.intersect([
      SigningCertificateSchema,
      v.pipe(v.any(), v.description('Information about the certificate.')),
    ]),
  }),
  v.description('Contains the response to a successful <a>UploadSigningCertificate</a> request. '),
  v.metadata({
    examples: [
      {
        Certificate: {
          CertificateBody: '-----BEGIN CERTIFICATE-----<certificate-body>-----END CERTIFICATE-----',
          CertificateId: 'ID123456789012345EXAMPLE',
          Status: 'Active',
          UploadDate: '2015-06-06T21:40:08.121Z',
          UserName: 'Bob',
        },
      },
    ],
  }),
)

export type UploadSigningCertificateResponse = v.InferOutput<
  typeof UploadSigningCertificateResponseSchema
>

export const InvalidCertificateExceptionSchema = v.any()

export type InvalidCertificateException = v.InferOutput<typeof InvalidCertificateExceptionSchema>

export const DuplicateCertificateExceptionSchema = v.any()

export type DuplicateCertificateException = v.InferOutput<
  typeof DuplicateCertificateExceptionSchema
>

export const ActionNameListTypeSchema = v.array(ActionNameTypeSchema)

export type ActionNameListType = v.InferOutput<typeof ActionNameListTypeSchema>

export const AddClientIDToOpenIDConnectProviderRequestSchema = v.object({
  OpenIDConnectProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM OpenID Connect (OIDC) provider resource to add the client ID to. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.',
      ),
    ),
  ]),
  ClientID: v.intersect([
    ClientIDTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The client ID (also known as audience) to add to the IAM OpenID Connect provider resource.',
      ),
    ),
  ]),
})

export type AddClientIDToOpenIDConnectProviderRequest = v.InferOutput<
  typeof AddClientIDToOpenIDConnectProviderRequestSchema
>

export const AddRoleToInstanceProfileRequestSchema = v.object({
  InstanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the instance profile to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the role to add.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type AddRoleToInstanceProfileRequest = v.InferOutput<
  typeof AddRoleToInstanceProfileRequestSchema
>

export const AddUserToGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the group to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user to add.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type AddUserToGroupRequest = v.InferOutput<typeof AddUserToGroupRequestSchema>

export const AttachGroupPolicyRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) of the group to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type AttachGroupPolicyRequest = v.InferOutput<typeof AttachGroupPolicyRequestSchema>

export const AttachRolePolicyRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) of the role to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type AttachRolePolicyRequest = v.InferOutput<typeof AttachRolePolicyRequestSchema>

export const AttachUserPolicyRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) of the IAM user to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type AttachUserPolicyRequest = v.InferOutput<typeof AttachUserPolicyRequestSchema>

export const CertificationKeyTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CertificationKeyType = v.InferOutput<typeof CertificationKeyTypeSchema>

export const PasswordTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PasswordType = v.InferOutput<typeof PasswordTypeSchema>

export const ChangePasswordRequestSchema = v.object({
  OldPassword: v.intersect([
    PasswordTypeSchema,
    v.pipe(v.any(), v.description("The IAM user's current password.")),
  ]),
  NewPassword: v.intersect([
    PasswordTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The new password. The new password must conform to the Amazon Web Services account\'s password policy, if one exists.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of characters. That string can include almost any printable ASCII character from the space (<code>\\u0020</code>) through the end of the ASCII character range (<code>\\u00FF</code>). You can also include the tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>) characters. Any of these characters are valid in a password. However, many tools, such as the Amazon Web Services Management Console, might restrict the ability to type certain characters because they have special meaning within that tool.</p>',
      ),
    ),
  ]),
})

export type ChangePasswordRequest = v.InferOutput<typeof ChangePasswordRequestSchema>

export const ContextEntryListTypeSchema = v.array(ContextEntrySchema)

export type ContextEntryListType = v.InferOutput<typeof ContextEntryListTypeSchema>

export const CreateAccessKeyRequestSchema = v.partial(
  v.object({
    UserName: v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IAM user that the new key will belong to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  }),
)

export type CreateAccessKeyRequest = v.InferOutput<typeof CreateAccessKeyRequestSchema>

export const CreateAccountAliasRequestSchema = v.object({
  AccountAlias: v.intersect([
    AccountAliasTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The account alias to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with a dash, nor can you have two dashes in a row.</p>',
      ),
    ),
  ]),
})

export type CreateAccountAliasRequest = v.InferOutput<typeof CreateAccountAliasRequestSchema>

export const CreateGroupRequestSchema = v.object({
  Path: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the group to create. Do not include the path in this value.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
      ),
    ),
  ]),
})

export type CreateGroupRequest = v.InferOutput<typeof CreateGroupRequestSchema>

export const CreateInstanceProfileRequestSchema = v.object({
  InstanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the instance profile to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Path: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path to the instance profile. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of tags that you want to attach to the newly created IAM instance profile. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateInstanceProfileRequest = v.InferOutput<typeof CreateInstanceProfileRequestSchema>

export const CreateLoginProfileRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user to create a password for. The user must already exist.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Password: v.intersect([
    PasswordTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The new password for the user.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of characters. That string can include almost any printable ASCII character from the space (<code>\\u0020</code>) through the end of the ASCII character range (<code>\\u00FF</code>). You can also include the tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>) characters. Any of these characters are valid in a password. However, many tools, such as the Amazon Web Services Management Console, might restrict the ability to type certain characters because they have special meaning within that tool.</p>',
      ),
    ),
  ]),
  PasswordResetRequired: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the user is required to set a new password on next sign-in.',
        ),
      ),
    ]),
  ),
})

export type CreateLoginProfileRequest = v.InferOutput<typeof CreateLoginProfileRequestSchema>

export const CreateOpenIDConnectProviderRequestSchema = v.object({
  Url: v.intersect([
    OpenIDConnectProviderUrlTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The URL of the identity provider. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OpenID Connect ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. The URL should not contain a port number. </p> <p>You cannot register the same provider multiple times in a single Amazon Web Services account. If you try to submit a URL that has already been used for an OpenID Connect provider in the Amazon Web Services account, you will get an error.</p>",
      ),
    ),
  ]),
  ClientIDList: v.optional(
    v.intersect([
      ClientIDListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Provides a list of client IDs, also known as audiences. When a mobile or web app registers with an OpenID Connect provider, they establish a value that identifies the application. This is the value that's sent as the <code>client_id</code> parameter on OAuth requests.</p> <p>You can register multiple client IDs with the same provider. For example, you might have multiple applications that use the same OIDC provider. You cannot register more than 100 client IDs with a single IAM OIDC provider.</p> <p>There is no defined format for a client ID. The <code>CreateOpenIDConnectProviderRequest</code> operation accepts client IDs up to 255 characters long.</p>",
        ),
      ),
    ]),
  ),
  ThumbprintList: v.intersect([
    ThumbprintListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of server certificate thumbprints for the OpenID Connect (OIDC) identity provider\'s server certificates. Typically this list includes only one entry. However, IAM lets you have up to five thumbprints for an OIDC provider. This lets you maintain multiple thumbprints if the identity provider is rotating certificates.</p> <p>The server certificate thumbprint is the hex-encoded SHA-1 hash value of the X.509 certificate used by the domain where the OpenID Connect provider makes its keys available. It is always a 40-character string.</p> <p>You must provide at least one thumbprint when creating an IAM OIDC provider. For example, assume that the OIDC provider is <code>server.example.com</code> and the provider stores its keys at https://keys.server.example.com/openid-connect. In that case, the thumbprint string would be the hex-encoded SHA-1 hash value of the certificate used by <code>https://keys.server.example.com.</code> </p> <p>For more information about obtaining the OIDC provider thumbprint, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/identity-providers-oidc-obtain-thumbprint.html">Obtaining the thumbprint for an OpenID Connect provider</a> in the <i>IAM user Guide</i>.</p>',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of tags that you want to attach to the new IAM OpenID Connect (OIDC) provider. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateOpenIDConnectProviderRequest = v.InferOutput<
  typeof CreateOpenIDConnectProviderRequestSchema
>

export const CreatePolicyRequestSchema = v.object({
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The friendly name of the policy.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
      ),
    ),
  ]),
  Path: v.optional(
    v.intersect([
      PolicyPathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The path for the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p>You cannot use an asterisk (*) in the path name.</p> </note>',
        ),
      ),
    ]),
  ),
  PolicyDocument: v.intersect([
    PolicyDocumentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The JSON policy document that you want to use as the content for the new policy.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>To learn more about JSON policy grammar, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html">Grammar of the IAM JSON policy language</a> in the <i>IAM User Guide</i>. </p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      PolicyDescriptionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A friendly description of the policy.</p> <p>Typically used to store information about the permissions defined in the policy. For example, "Grants access to production DynamoDB tables."</p> <p>The policy description is immutable. After a value is assigned, it cannot be changed.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of tags that you want to attach to the new IAM customer managed policy. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreatePolicyRequest = v.InferOutput<typeof CreatePolicyRequestSchema>

export const CreatePolicyVersionRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy to which you want to add a new version.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  PolicyDocument: v.intersect([
    PolicyDocumentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The JSON policy document that you want to use as the content for this new version of the policy.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
  SetAsDefault: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether to set this version as the policy\'s default version.</p> <p>When this parameter is <code>true</code>, the new policy version becomes the operative version. That is, it becomes the version that is in effect for the IAM users, groups, and roles that the policy is attached to.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreatePolicyVersionRequest = v.InferOutput<typeof CreatePolicyVersionRequestSchema>

export const CreateRoleRequestSchema = v.object({
  Path: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the role to create.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  AssumeRolePolicyDocument: v.intersect([
    PolicyDocumentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The trust relationship policy document that grants an entity permission to assume the role.</p> <p>In IAM, you must provide a JSON policy that has been converted to a string. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <p> Upon success, the response includes the same trust policy in JSON format.</p>',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      RoleDescriptionTypeSchema,
      v.pipe(v.any(), v.description('A description of the role.')),
    ]),
  ),
  MaxSessionDuration: v.optional(
    v.intersect([
      RoleMaxSessionDurationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum session duration (in seconds) that you want to set for the specified role. If you do not specify a value for this setting, the default value of one hour is applied. This setting can have a value from 1 hour to 12 hours.</p> <p>Anyone who assumes the role from the CLI or API can use the <code>DurationSeconds</code> API parameter or the <code>duration-seconds</code> CLI parameter to request a longer session. The <code>MaxSessionDuration</code> setting determines the maximum duration that can be requested using the <code>DurationSeconds</code> parameter. If users don\'t specify a value for the <code>DurationSeconds</code> parameter, their security credentials are valid for one hour by default. This applies when you use the <code>AssumeRole*</code> API operations or the <code>assume-role*</code> CLI operations but does not apply when you use those operations to create a console URL. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM roles</a> in the <i>IAM User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  PermissionsBoundary: v.optional(
    v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the managed policy that is used to set the permissions boundary for the role.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of tags that you want to attach to the new role. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateRoleRequest = v.InferOutput<typeof CreateRoleRequestSchema>

export const SAMLProviderNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w._-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type SAMLProviderNameType = v.InferOutput<typeof SAMLProviderNameTypeSchema>

export const CreateSAMLProviderRequestSchema = v.object({
  SAMLMetadataDocument: v.intersect([
    SAMLMetadataDocumentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An XML document generated by an identity provider (IdP) that supports SAML 2.0. The document includes the issuer\'s name, expiration information, and keys that can be used to validate the SAML authentication response (assertions) that are received from the IdP. You must generate the metadata document using the identity management software that is used as your organization\'s IdP.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html">About SAML 2.0-based federation</a> in the <i>IAM User Guide</i> </p>',
      ),
    ),
  ]),
  Name: v.intersect([
    SAMLProviderNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the provider to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of tags that you want to attach to the new IAM SAML provider. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateSAMLProviderRequest = v.InferOutput<typeof CreateSAMLProviderRequestSchema>

export const CustomSuffixTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type CustomSuffixType = v.InferOutput<typeof CustomSuffixTypeSchema>

export const CreateServiceLinkedRoleRequestSchema = v.object({
  AWSServiceName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The service principal for the Amazon Web Services service to which this role is attached. You use a string similar to a URL but without the http:// in front. For example: <code>elasticbeanstalk.amazonaws.com</code>. </p> <p>Service principals are unique and case-sensitive. To find the exact service principal for your service-linked role, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-services-that-work-with-iam.html">Amazon Web Services services that work with IAM</a> in the <i>IAM User Guide</i>. Look for the services that have <b>Yes </b>in the <b>Service-Linked Role</b> column. Choose the <b>Yes</b> link to view the service-linked role documentation for that service.</p>',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      RoleDescriptionTypeSchema,
      v.pipe(v.any(), v.description('The description of the role.')),
    ]),
  ),
  CustomSuffix: v.optional(
    v.intersect([
      CustomSuffixTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p/> <p>A string that you provide, which is combined with the service-provided prefix to form the complete role name. If you make multiple requests for the same service, then you must supply a different <code>CustomSuffix</code> for each request. Otherwise the request fails with a duplicate role name error. For example, you could add <code>-1</code> or <code>-debug</code> to the suffix.</p> <p>Some services do not support the <code>CustomSuffix</code> parameter. If you provide an optional suffix and the operation fails, try the operation again without the suffix.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateServiceLinkedRoleRequest = v.InferOutput<
  typeof CreateServiceLinkedRoleRequestSchema
>

export const CreateServiceSpecificCredentialRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user that is to be associated with the credentials. The new service-specific credentials have the same permissions as the associated user except that they can be used only to access the specified service.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  ServiceName: v.intersect([
    ServiceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the Amazon Web Services service that is to be associated with the credentials. The service you specify here is the only service that can be accessed using these credentials.',
      ),
    ),
  ]),
})

export type CreateServiceSpecificCredentialRequest = v.InferOutput<
  typeof CreateServiceSpecificCredentialRequestSchema
>

export const CreateUserRequestSchema = v.object({
  Path: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path for the user name. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user to create.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
      ),
    ),
  ]),
  PermissionsBoundary: v.optional(
    v.intersect([
      ArnTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the managed policy that is used to set the permissions boundary for the user.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of tags that you want to attach to the new user. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const VirtualMFADeviceNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
)

export type VirtualMFADeviceName = v.InferOutput<typeof VirtualMFADeviceNameSchema>

export const CreateVirtualMFADeviceRequestSchema = v.object({
  Path: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path for the virtual MFA device. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  VirtualMFADeviceName: v.intersect([
    VirtualMFADeviceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the virtual MFA device, which must be unique. Use with path to uniquely identify a virtual MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of tags that you want to attach to the new IAM virtual MFA device. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateVirtualMFADeviceRequest = v.InferOutput<
  typeof CreateVirtualMFADeviceRequestSchema
>

export const DeactivateMFADeviceRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user whose MFA device you want to deactivate.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  SerialNumber: v.intersect([
    SerialNumberTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
      ),
    ),
  ]),
})

export type DeactivateMFADeviceRequest = v.InferOutput<typeof DeactivateMFADeviceRequestSchema>

export const DeleteAccessKeyRequestSchema = v.object({
  UserName: v.optional(
    v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the user whose access key pair you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  ),
  AccessKeyId: v.intersect([
    AccessKeyIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The access key ID for the access key ID and secret access key you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
})

export type DeleteAccessKeyRequest = v.InferOutput<typeof DeleteAccessKeyRequestSchema>

export const DeleteAccountAliasRequestSchema = v.object({
  AccountAlias: v.intersect([
    AccountAliasTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the account alias to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with a dash, nor can you have two dashes in a row.</p>',
      ),
    ),
  ]),
})

export type DeleteAccountAliasRequest = v.InferOutput<typeof DeleteAccountAliasRequestSchema>

export const DeleteGroupPolicyRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) identifying the group that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name identifying the policy document to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type DeleteGroupPolicyRequest = v.InferOutput<typeof DeleteGroupPolicyRequestSchema>

export const DeleteGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM group to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type DeleteGroupRequest = v.InferOutput<typeof DeleteGroupRequestSchema>

export const DeleteInstanceProfileRequestSchema = v.object({
  InstanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the instance profile to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type DeleteInstanceProfileRequest = v.InferOutput<typeof DeleteInstanceProfileRequestSchema>

export const DeleteLoginProfileRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user whose password you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type DeleteLoginProfileRequest = v.InferOutput<typeof DeleteLoginProfileRequestSchema>

export const DeleteOpenIDConnectProviderRequestSchema = v.object({
  OpenIDConnectProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM OpenID Connect provider resource object to delete. You can get a list of OpenID Connect provider resource ARNs by using the <a>ListOpenIDConnectProviders</a> operation.',
      ),
    ),
  ]),
})

export type DeleteOpenIDConnectProviderRequest = v.InferOutput<
  typeof DeleteOpenIDConnectProviderRequestSchema
>

export const DeletePolicyRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy you want to delete.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type DeletePolicyRequest = v.InferOutput<typeof DeletePolicyRequestSchema>

export const DeletePolicyVersionRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy from which you want to delete a version.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  VersionId: v.intersect([
    PolicyVersionIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The policy version to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consists of the lowercase letter \'v\' followed by one or two digits, and optionally followed by a period \'.\' and a string of letters and digits.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      ),
    ),
  ]),
})

export type DeletePolicyVersionRequest = v.InferOutput<typeof DeletePolicyVersionRequestSchema>

export const DeleteRolePermissionsBoundaryRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name (friendly name, not ARN) of the IAM role from which you want to remove the permissions boundary.',
      ),
    ),
  ]),
})

export type DeleteRolePermissionsBoundaryRequest = v.InferOutput<
  typeof DeleteRolePermissionsBoundaryRequestSchema
>

export const DeleteRolePolicyRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) identifying the role that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the inline policy to delete from the specified IAM role.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type DeleteRolePolicyRequest = v.InferOutput<typeof DeleteRolePolicyRequestSchema>

export const DeleteRoleRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the role to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type DeleteRoleRequest = v.InferOutput<typeof DeleteRoleRequestSchema>

export const DeleteSAMLProviderRequestSchema = v.object({
  SAMLProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the SAML provider to delete.'),
    ),
  ]),
})

export type DeleteSAMLProviderRequest = v.InferOutput<typeof DeleteSAMLProviderRequestSchema>

export const DeleteSSHPublicKeyRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  SSHPublicKeyId: v.intersect([
    PublicKeyIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
})

export type DeleteSSHPublicKeyRequest = v.InferOutput<typeof DeleteSSHPublicKeyRequestSchema>

export const DeleteServerCertificateRequestSchema = v.object({
  ServerCertificateName: v.intersect([
    ServerCertificateNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the server certificate you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type DeleteServerCertificateRequest = v.InferOutput<
  typeof DeleteServerCertificateRequestSchema
>

export const DeleteServiceLinkedRoleRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(v.any(), v.description('The name of the service-linked role to be deleted.')),
  ]),
})

export type DeleteServiceLinkedRoleRequest = v.InferOutput<
  typeof DeleteServiceLinkedRoleRequestSchema
>

export const DeleteServiceSpecificCredentialRequestSchema = v.object({
  UserName: v.optional(
    v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IAM user associated with the service-specific credential. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  ),
  ServiceSpecificCredentialId: v.intersect([
    ServiceSpecificCredentialIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier of the service-specific credential. You can get this value by calling <a>ListServiceSpecificCredentials</a>.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
})

export type DeleteServiceSpecificCredentialRequest = v.InferOutput<
  typeof DeleteServiceSpecificCredentialRequestSchema
>

export const DeleteSigningCertificateRequestSchema = v.object({
  UserName: v.optional(
    v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the user the signing certificate belongs to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  ),
  CertificateId: v.intersect([
    CertificateIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the signing certificate to delete.</p> <p>The format of this parameter, as described by its <a href="http://wikipedia.org/wiki/regex">regex</a> pattern, is a string of characters that can be upper- or lower-cased letters or digits.</p>',
      ),
    ),
  ]),
})

export type DeleteSigningCertificateRequest = v.InferOutput<
  typeof DeleteSigningCertificateRequestSchema
>

export const DeleteUserPermissionsBoundaryRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name (friendly name, not ARN) of the IAM user from which you want to remove the permissions boundary.',
      ),
    ),
  ]),
})

export type DeleteUserPermissionsBoundaryRequest = v.InferOutput<
  typeof DeleteUserPermissionsBoundaryRequestSchema
>

export const DeleteUserPolicyRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) identifying the user that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name identifying the policy document to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type DeleteUserPolicyRequest = v.InferOutput<typeof DeleteUserPolicyRequestSchema>

export const DeleteUserRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const DeleteVirtualMFADeviceRequestSchema = v.object({
  SerialNumber: v.intersect([
    SerialNumberTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
      ),
    ),
  ]),
})

export type DeleteVirtualMFADeviceRequest = v.InferOutput<
  typeof DeleteVirtualMFADeviceRequestSchema
>

export const DetachGroupPolicyRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) of the IAM group to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type DetachGroupPolicyRequest = v.InferOutput<typeof DetachGroupPolicyRequestSchema>

export const DetachRolePolicyRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) of the IAM role to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type DetachRolePolicyRequest = v.InferOutput<typeof DetachRolePolicyRequestSchema>

export const DetachUserPolicyRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) of the IAM user to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type DetachUserPolicyRequest = v.InferOutput<typeof DetachUserPolicyRequestSchema>

export const AuthenticationCodeTypeSchema = v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6))

export type AuthenticationCodeType = v.InferOutput<typeof AuthenticationCodeTypeSchema>

export const EnableMFADeviceRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user for whom you want to enable the MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  SerialNumber: v.intersect([
    SerialNumberTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
      ),
    ),
  ]),
  AuthenticationCode1: v.intersect([
    AuthenticationCodeTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An authentication code emitted by the device. </p> <p>The format for this parameter is a string of six digits.</p> <important> <p>Submit your request immediately after generating the authentication codes. If you generate the codes and then wait too long to submit the request, the MFA device successfully associates with the user but the MFA device becomes out of sync. This happens because time-based one-time passwords (TOTP) expire after a short period of time. If this happens, you can <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_sync.html">resync the device</a>.</p> </important>',
      ),
    ),
  ]),
  AuthenticationCode2: v.intersect([
    AuthenticationCodeTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A subsequent authentication code emitted by the device.</p> <p>The format for this parameter is a string of six digits.</p> <important> <p>Submit your request immediately after generating the authentication codes. If you generate the codes and then wait too long to submit the request, the MFA device successfully associates with the user but the MFA device becomes out of sync. This happens because time-based one-time passwords (TOTP) expire after a short period of time. If this happens, you can <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_sync.html">resync the device</a>.</p> </important>',
      ),
    ),
  ]),
})

export type EnableMFADeviceRequest = v.InferOutput<typeof EnableMFADeviceRequestSchema>

export const EvalDecisionSourceTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(3),
  v.maxCodePoints(256),
)

export type EvalDecisionSourceType = v.InferOutput<typeof EvalDecisionSourceTypeSchema>

export const OrganizationsPolicyIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/^p-[0-9a-zA-Z_]{8,128}$/),
)

export type OrganizationsPolicyIdType = v.InferOutput<typeof OrganizationsPolicyIdTypeSchema>

export const GenerateOrganizationsAccessReportRequestSchema = v.object({
  EntityPath: v.intersect([
    OrganizationsEntityPathTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The path of the Organizations entity (root, OU, or account). You can build an entity path using the known structure of your organization. For example, assume that your account ID is <code>123456789012</code> and its parent OU ID is <code>ou-rge0-awsabcde</code>. The organization root ID is <code>r-f6g7h8i9j0example</code> and your organization ID is <code>o-a1b2c3d4e5</code>. Your entity path is <code>o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-rge0-awsabcde/123456789012</code>.',
      ),
    ),
  ]),
  OrganizationsPolicyId: v.optional(
    v.intersect([
      OrganizationsPolicyIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the Organizations service control policy (SCP). This parameter is optional.</p> <p>This ID is used to generate information about when an account principal that is limited by the SCP attempted to access an Amazon Web Services service.</p>',
        ),
      ),
    ]),
  ),
})

export type GenerateOrganizationsAccessReportRequest = v.InferOutput<
  typeof GenerateOrganizationsAccessReportRequestSchema
>

export const GenerateServiceLastAccessedDetailsRequestSchema = v.object({
  Arn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM resource (user, group, role, or managed policy) used to generate information about when the resource was last used in an attempt to access an Amazon Web Services service.',
      ),
    ),
  ]),
  Granularity: v.optional(
    v.intersect([
      AccessAdvisorUsageGranularityTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The level of detail that you want to generate. You can specify whether you want to generate information about the last attempt to access services or actions. If you specify service-level granularity, this operation generates only service data. If you specify action-level granularity, it generates service and action data. If you don't include this optional parameter, the operation generates service data.",
        ),
      ),
    ]),
  ),
})

export type GenerateServiceLastAccessedDetailsRequest = v.InferOutput<
  typeof GenerateServiceLastAccessedDetailsRequestSchema
>

export const GetAccessKeyLastUsedRequestSchema = v.object({
  AccessKeyId: v.intersect([
    AccessKeyIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier of an access key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
})

export type GetAccessKeyLastUsedRequest = v.InferOutput<typeof GetAccessKeyLastUsedRequestSchema>

export const EntityListTypeSchema = v.array(EntityTypeSchema)

export type EntityListType = v.InferOutput<typeof EntityListTypeSchema>

export const MaxItemsTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxItemsType = v.InferOutput<typeof MaxItemsTypeSchema>

export const GetAccountAuthorizationDetailsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      EntityListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of entity types used to filter the results. Only the entities that match the types you specify are included in the output. Use the value <code>LocalManagedPolicy</code> to include customer managed policies.</p> <p>The format for this parameter is a comma-separated (if more than one) list of strings. Each string value in the list must be one of the valid values listed below.</p>',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  }),
)

export type GetAccountAuthorizationDetailsRequest = v.InferOutput<
  typeof GetAccountAuthorizationDetailsRequestSchema
>

export const SimulationPolicyListTypeSchema = v.array(PolicyDocumentTypeSchema)

export type SimulationPolicyListType = v.InferOutput<typeof SimulationPolicyListTypeSchema>

export const GetContextKeysForCustomPolicyRequestSchema = v.object({
  PolicyInputList: v.intersect([
    SimulationPolicyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of policies for which you want the list of context keys referenced in those policies. Each document is specified as a string containing the complete, valid JSON text of an IAM policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
})

export type GetContextKeysForCustomPolicyRequest = v.InferOutput<
  typeof GetContextKeysForCustomPolicyRequestSchema
>

export const GetContextKeysForPrincipalPolicyRequestSchema = v.object({
  PolicySourceArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of a user, group, or role whose policies contain the context keys that you want listed. If you specify a user, the list includes context keys that are found in all policies that are attached to the user. The list also includes all groups that the user is a member of. If you pick a group or a role, then it includes only those context keys that are found in policies attached to that entity. Note that all parameters are shown in unencoded form here for clarity, but must be URL encoded to be included as a part of a real HTML request.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  PolicyInputList: v.optional(
    v.intersect([
      SimulationPolicyListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional list of additional policies for which you want the list of context keys that are referenced.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type GetContextKeysForPrincipalPolicyRequest = v.InferOutput<
  typeof GetContextKeysForPrincipalPolicyRequestSchema
>

export const GetGroupPolicyRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the group the policy is associated with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type GetGroupPolicyRequest = v.InferOutput<typeof GetGroupPolicyRequestSchema>

export const GetGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the group.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type GetGroupRequest = v.InferOutput<typeof GetGroupRequestSchema>

export const GetInstanceProfileRequestSchema = v.object({
  InstanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the instance profile to get information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type GetInstanceProfileRequest = v.InferOutput<typeof GetInstanceProfileRequestSchema>

export const GetLoginProfileRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user whose login profile you want to retrieve.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type GetLoginProfileRequest = v.InferOutput<typeof GetLoginProfileRequestSchema>

export const GetMFADeviceRequestSchema = v.object({
  SerialNumber: v.intersect([
    SerialNumberTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO security key <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html">ARNs</a>.',
      ),
    ),
  ]),
  UserName: v.optional(
    v.intersect([
      UserNameTypeSchema,
      v.pipe(v.any(), v.description('The friendly name identifying the user.')),
    ]),
  ),
})

export type GetMFADeviceRequest = v.InferOutput<typeof GetMFADeviceRequestSchema>

export const GetOpenIDConnectProviderRequestSchema = v.object({
  OpenIDConnectProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the OIDC provider resource object in IAM to get information for. You can get a list of OIDC provider resource ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type GetOpenIDConnectProviderRequest = v.InferOutput<
  typeof GetOpenIDConnectProviderRequestSchema
>

export const SortKeyTypeSchema = v.picklist([
  'SERVICE_NAMESPACE_ASCENDING',
  'SERVICE_NAMESPACE_DESCENDING',
  'LAST_AUTHENTICATED_TIME_ASCENDING',
  'LAST_AUTHENTICATED_TIME_DESCENDING',
])

export type SortKeyType = v.InferOutput<typeof SortKeyTypeSchema>

export const GetOrganizationsAccessReportRequestSchema = v.object({
  JobId: v.intersect([
    JobIDTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the request generated by the <a>GenerateOrganizationsAccessReport</a> operation.',
      ),
    ),
  ]),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  SortKey: v.optional(
    v.intersect([
      SortKeyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key that is used to sort the results. If you choose the namespace key, the results are returned in alphabetical order. If you choose the time key, the results are sorted numerically by the date and time.',
        ),
      ),
    ]),
  ),
})

export type GetOrganizationsAccessReportRequest = v.InferOutput<
  typeof GetOrganizationsAccessReportRequestSchema
>

export const GetPolicyRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the managed policy that you want information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type GetPolicyRequest = v.InferOutput<typeof GetPolicyRequestSchema>

export const GetPolicyVersionRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the managed policy that you want information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  VersionId: v.intersect([
    PolicyVersionIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Identifies the policy version to retrieve.</p> <p>This parameter allows (through its <a href=\"http://wikipedia.org/wiki/regex\">regex pattern</a>) a string of characters that consists of the lowercase letter 'v' followed by one or two digits, and optionally followed by a period '.' and a string of letters and digits.</p>",
      ),
    ),
  ]),
})

export type GetPolicyVersionRequest = v.InferOutput<typeof GetPolicyVersionRequestSchema>

export const GetRolePolicyRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the role associated with the policy.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type GetRolePolicyRequest = v.InferOutput<typeof GetRolePolicyRequestSchema>

export const GetRoleRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM role to get information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type GetRoleRequest = v.InferOutput<typeof GetRoleRequestSchema>

export const GetSAMLProviderRequestSchema = v.object({
  SAMLProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the SAML provider resource object in IAM to get information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type GetSAMLProviderRequest = v.InferOutput<typeof GetSAMLProviderRequestSchema>

export const EncodingTypeSchema = v.picklist(['SSH', 'PEM'])

export type EncodingType = v.InferOutput<typeof EncodingTypeSchema>

export const GetSSHPublicKeyRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  SSHPublicKeyId: v.intersect([
    PublicKeyIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
  Encoding: v.intersect([
    EncodingTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the public key encoding format to use in the response. To retrieve the public key in ssh-rsa format, use <code>SSH</code>. To retrieve the public key in PEM format, use <code>PEM</code>.',
      ),
    ),
  ]),
})

export type GetSSHPublicKeyRequest = v.InferOutput<typeof GetSSHPublicKeyRequestSchema>

export const GetServerCertificateRequestSchema = v.object({
  ServerCertificateName: v.intersect([
    ServerCertificateNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the server certificate you want to retrieve information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type GetServerCertificateRequest = v.InferOutput<typeof GetServerCertificateRequestSchema>

export const GetServiceLastAccessedDetailsRequestSchema = v.object({
  JobId: v.intersect([
    JobIDTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the request generated by the <a>GenerateServiceLastAccessedDetails</a> operation. The <code>JobId</code> returned by <code>GenerateServiceLastAccessedDetail</code> must be used by the same role within a session, or by the same user when used to call <code>GetServiceLastAccessedDetail</code>.',
      ),
    ),
  ]),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
})

export type GetServiceLastAccessedDetailsRequest = v.InferOutput<
  typeof GetServiceLastAccessedDetailsRequestSchema
>

export const GetServiceLastAccessedDetailsWithEntitiesRequestSchema = v.object({
  JobId: v.intersect([
    JobIDTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the request generated by the <code>GenerateServiceLastAccessedDetails</code> operation.',
      ),
    ),
  ]),
  ServiceNamespace: v.intersect([
    ServiceNamespaceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The service namespace for an Amazon Web Services service. Provide the service namespace to learn when the IAM entity last attempted to access the specified service.</p> <p>To learn the service namespace for a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>IAM User Guide</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
})

export type GetServiceLastAccessedDetailsWithEntitiesRequest = v.InferOutput<
  typeof GetServiceLastAccessedDetailsWithEntitiesRequestSchema
>

export const GetServiceLinkedRoleDeletionStatusRequestSchema = v.object({
  DeletionTaskId: v.intersect([
    DeletionTaskIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The deletion task identifier. This identifier is returned by the <a>DeleteServiceLinkedRole</a> operation in the format <code>task/aws-service-role/&lt;service-principal-name&gt;/&lt;role-name&gt;/&lt;task-uuid&gt;</code>.',
      ),
    ),
  ]),
})

export type GetServiceLinkedRoleDeletionStatusRequest = v.InferOutput<
  typeof GetServiceLinkedRoleDeletionStatusRequestSchema
>

export const GetUserPolicyRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user who the policy is associated with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type GetUserPolicyRequest = v.InferOutput<typeof GetUserPolicyRequestSchema>

export const GetUserRequestSchema = v.partial(
  v.object({
    UserName: v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the user to get information about.</p> <p>This parameter is optional. If it is not included, it defaults to the user making the request. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  }),
)

export type GetUserRequest = v.InferOutput<typeof GetUserRequestSchema>

export const ListAccessKeysRequestSchema = v.partial(
  v.object({
    UserName: v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the user.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListAccessKeysRequest = v.InferOutput<typeof ListAccessKeysRequestSchema>

export const ListAccountAliasesRequestSchema = v.partial(
  v.object({
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListAccountAliasesRequest = v.InferOutput<typeof ListAccountAliasesRequestSchema>

export const ListAttachedGroupPoliciesRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) of the group to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PathPrefix: v.optional(
    v.intersect([
      PolicyPathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListAttachedGroupPoliciesRequest = v.InferOutput<
  typeof ListAttachedGroupPoliciesRequestSchema
>

export const ListAttachedRolePoliciesRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) of the role to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PathPrefix: v.optional(
    v.intersect([
      PolicyPathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListAttachedRolePoliciesRequest = v.InferOutput<
  typeof ListAttachedRolePoliciesRequestSchema
>

export const ListAttachedUserPoliciesRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name (friendly name, not ARN) of the user to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PathPrefix: v.optional(
    v.intersect([
      PolicyPathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListAttachedUserPoliciesRequest = v.InferOutput<
  typeof ListAttachedUserPoliciesRequestSchema
>

export const PolicyUsageTypeSchema = v.pipe(
  v.picklist(['PermissionsPolicy', 'PermissionsBoundary']),
  v.description(
    '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
  ),
)

export type PolicyUsageType = v.InferOutput<typeof PolicyUsageTypeSchema>

export const ListEntitiesForPolicyRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy for which you want the versions.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  EntityFilter: v.optional(
    v.intersect([
      EntityTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The entity type to use for filtering the results.</p> <p>For example, when <code>EntityFilter</code> is <code>Role</code>, only the roles that are attached to the specified policy are returned. This parameter is optional. If it is not included, all attached entities (users, groups, and roles) are returned. The argument for this parameter must be one of the valid values listed below.</p>',
        ),
      ),
    ]),
  ),
  PathPrefix: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all entities.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  PolicyUsageFilter: v.optional(
    v.intersect([
      PolicyUsageTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The policy usage method to use for filtering the results.</p> <p>To list only permissions policies, set <code>PolicyUsageFilter</code> to <code>PermissionsPolicy</code>. To list only the policies used to set permissions boundaries, set the value to <code>PermissionsBoundary</code>.</p> <p>This parameter is optional. If it is not included, all policies are returned. </p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListEntitiesForPolicyRequest = v.InferOutput<typeof ListEntitiesForPolicyRequestSchema>

export const ListGroupPoliciesRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the group to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListGroupPoliciesRequest = v.InferOutput<typeof ListGroupPoliciesRequestSchema>

export const ListGroupsForUserRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user to list groups for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListGroupsForUserRequest = v.InferOutput<typeof ListGroupsForUserRequestSchema>

export const PathPrefixTypeSchema = v.pipe(
  v.string(),
  v.regex(/\u002F[\u0021-\u007F]*/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type PathPrefixType = v.InferOutput<typeof PathPrefixTypeSchema>

export const ListGroupsRequestSchema = v.partial(
  v.object({
    PathPrefix: v.intersect([
      PathPrefixTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path prefix for filtering the results. For example, the prefix <code>/division_abc/subdivision_xyz/</code> gets all groups whose path starts with <code>/division_abc/subdivision_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all groups. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListGroupsRequest = v.InferOutput<typeof ListGroupsRequestSchema>

export const ListInstanceProfileTagsRequestSchema = v.object({
  InstanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM instance profile whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListInstanceProfileTagsRequest = v.InferOutput<
  typeof ListInstanceProfileTagsRequestSchema
>

export const ListInstanceProfilesForRoleRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the role to list instance profiles for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListInstanceProfilesForRoleRequest = v.InferOutput<
  typeof ListInstanceProfilesForRoleRequestSchema
>

export const ListInstanceProfilesRequestSchema = v.partial(
  v.object({
    PathPrefix: v.intersect([
      PathPrefixTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path prefix for filtering the results. For example, the prefix <code>/application_abc/component_xyz/</code> gets all instance profiles whose path starts with <code>/application_abc/component_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all instance profiles. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListInstanceProfilesRequest = v.InferOutput<typeof ListInstanceProfilesRequestSchema>

export const ListMFADeviceTagsRequestSchema = v.object({
  SerialNumber: v.intersect([
    SerialNumberTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier for the IAM virtual MFA device whose tags you want to see. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListMFADeviceTagsRequest = v.InferOutput<typeof ListMFADeviceTagsRequestSchema>

export const ListMFADevicesRequestSchema = v.partial(
  v.object({
    UserName: v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the user whose MFA devices you want to list.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListMFADevicesRequest = v.InferOutput<typeof ListMFADevicesRequestSchema>

export const ListOpenIDConnectProviderTagsRequestSchema = v.object({
  OpenIDConnectProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the OpenID Connect (OIDC) identity provider whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListOpenIDConnectProviderTagsRequest = v.InferOutput<
  typeof ListOpenIDConnectProviderTagsRequestSchema
>

export const ListOpenIDConnectProvidersRequestSchema = v.partial(v.object({}))

export type ListOpenIDConnectProvidersRequest = v.InferOutput<
  typeof ListOpenIDConnectProvidersRequestSchema
>

export const ServiceNamespaceListTypeSchema = v.pipe(
  v.array(ServiceNamespaceTypeSchema),
  v.minLength(1),
  v.maxLength(200),
)

export type ServiceNamespaceListType = v.InferOutput<typeof ServiceNamespaceListTypeSchema>

export const ListPoliciesGrantingServiceAccessRequestSchema = v.object({
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  Arn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the IAM identity (user, group, or role) whose policies you want to list.',
      ),
    ),
  ]),
  ServiceNamespaces: v.intersect([
    ServiceNamespaceListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The service namespace for the Amazon Web Services services whose policies you want to list.</p> <p>To learn the service namespace for a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>IAM User Guide</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type ListPoliciesGrantingServiceAccessRequest = v.InferOutput<
  typeof ListPoliciesGrantingServiceAccessRequestSchema
>

export const PolicyScopeTypeSchema = v.picklist(['All', 'AWS', 'Local'])

export type PolicyScopeType = v.InferOutput<typeof PolicyScopeTypeSchema>

export const ListPoliciesRequestSchema = v.partial(
  v.object({
    Scope: v.intersect([
      PolicyScopeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The scope to use for filtering the results.</p> <p>To list only Amazon Web Services managed policies, set <code>Scope</code> to <code>AWS</code>. To list only the customer managed policies in your Amazon Web Services account, set <code>Scope</code> to <code>Local</code>.</p> <p>This parameter is optional. If it is not included, or if it is set to <code>All</code>, all policies are returned.</p>',
        ),
      ),
    ]),
    OnlyAttached: v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A flag to filter the results to only the attached policies.</p> <p>When <code>OnlyAttached</code> is <code>true</code>, the returned list contains only the policies that are attached to an IAM user, group, or role. When <code>OnlyAttached</code> is <code>false</code>, or when the parameter is not included, all policies are returned.</p>',
        ),
      ),
    ]),
    PathPrefix: v.intersect([
      PolicyPathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.',
        ),
      ),
    ]),
    PolicyUsageFilter: v.intersect([
      PolicyUsageTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The policy usage method to use for filtering the results.</p> <p>To list only permissions policies, set <code>PolicyUsageFilter</code> to <code>PermissionsPolicy</code>. To list only the policies used to set permissions boundaries, set the value to <code>PermissionsBoundary</code>.</p> <p>This parameter is optional. If it is not included, all policies are returned. </p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListPoliciesRequest = v.InferOutput<typeof ListPoliciesRequestSchema>

export const ListPolicyTagsRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the IAM customer managed policy whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListPolicyTagsRequest = v.InferOutput<typeof ListPolicyTagsRequestSchema>

export const ListPolicyVersionsRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy for which you want the versions.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListPolicyVersionsRequest = v.InferOutput<typeof ListPolicyVersionsRequestSchema>

export const ListRolePoliciesRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the role to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListRolePoliciesRequest = v.InferOutput<typeof ListRolePoliciesRequestSchema>

export const ListRoleTagsRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM role for which you want to see the list of tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListRoleTagsRequest = v.InferOutput<typeof ListRoleTagsRequestSchema>

export const ListRolesRequestSchema = v.partial(
  v.object({
    PathPrefix: v.intersect([
      PathPrefixTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path prefix for filtering the results. For example, the prefix <code>/application_abc/component_xyz/</code> gets all roles whose path starts with <code>/application_abc/component_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all roles. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListRolesRequest = v.InferOutput<typeof ListRolesRequestSchema>

export const ListSAMLProviderTagsRequestSchema = v.object({
  SAMLProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the Security Assertion Markup Language (SAML) identity provider whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListSAMLProviderTagsRequest = v.InferOutput<typeof ListSAMLProviderTagsRequestSchema>

export const ListSAMLProvidersRequestSchema = v.partial(v.object({}))

export type ListSAMLProvidersRequest = v.InferOutput<typeof ListSAMLProvidersRequestSchema>

export const ListSSHPublicKeysRequestSchema = v.partial(
  v.object({
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IAM user to list SSH public keys for. If none is specified, the <code>UserName</code> field is determined implicitly based on the Amazon Web Services access key used to sign the request.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListSSHPublicKeysRequest = v.InferOutput<typeof ListSSHPublicKeysRequestSchema>

export const ListServerCertificateTagsRequestSchema = v.object({
  ServerCertificateName: v.intersect([
    ServerCertificateNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM server certificate whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListServerCertificateTagsRequest = v.InferOutput<
  typeof ListServerCertificateTagsRequestSchema
>

export const ListServerCertificatesRequestSchema = v.partial(
  v.object({
    PathPrefix: v.intersect([
      PathPrefixTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path prefix for filtering the results. For example: <code>/company/servercerts</code> would get all server certificates for which the path starts with <code>/company/servercerts</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all server certificates. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListServerCertificatesRequest = v.InferOutput<
  typeof ListServerCertificatesRequestSchema
>

export const ListServiceSpecificCredentialsRequestSchema = v.partial(
  v.object({
    UserName: v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the user whose service-specific credentials you want information about. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the returned results to only those for the specified Amazon Web Services service. If not specified, then Amazon Web Services returns service-specific credentials for all services.',
        ),
      ),
    ]),
  }),
)

export type ListServiceSpecificCredentialsRequest = v.InferOutput<
  typeof ListServiceSpecificCredentialsRequestSchema
>

export const ListSigningCertificatesRequestSchema = v.partial(
  v.object({
    UserName: v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IAM user whose signing certificates you want to examine.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListSigningCertificatesRequest = v.InferOutput<
  typeof ListSigningCertificatesRequestSchema
>

export const ListUserPoliciesRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListUserPoliciesRequest = v.InferOutput<typeof ListUserPoliciesRequestSchema>

export const ListUserTagsRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
})

export type ListUserTagsRequest = v.InferOutput<typeof ListUserTagsRequestSchema>

export const ListUsersRequestSchema = v.partial(
  v.object({
    PathPrefix: v.intersect([
      PathPrefixTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The path prefix for filtering the results. For example: <code>/division_abc/subdivision_xyz/</code>, which would get all user names whose path starts with <code>/division_abc/subdivision_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all user names. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListUsersRequest = v.InferOutput<typeof ListUsersRequestSchema>

export const AssignmentStatusTypeSchema = v.picklist(['Assigned', 'Unassigned', 'Any'])

export type AssignmentStatusType = v.InferOutput<typeof AssignmentStatusTypeSchema>

export const ListVirtualMFADevicesRequestSchema = v.partial(
  v.object({
    AssignmentStatus: v.intersect([
      AssignmentStatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The status (<code>Unassigned</code> or <code>Assigned</code>) of the devices to list. If you do not specify an <code>AssignmentStatus</code>, the operation defaults to <code>Any</code>, which lists both assigned and unassigned virtual MFA devices.,',
        ),
      ),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  }),
)

export type ListVirtualMFADevicesRequest = v.InferOutput<typeof ListVirtualMFADevicesRequestSchema>

export const PutGroupPolicyRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the group to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-.</p>',
      ),
    ),
  ]),
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyDocument: v.intersect([
    PolicyDocumentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
})

export type PutGroupPolicyRequest = v.InferOutput<typeof PutGroupPolicyRequestSchema>

export const PutRolePermissionsBoundaryRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name (friendly name, not ARN) of the IAM role for which you want to set the permissions boundary.',
      ),
    ),
  ]),
  PermissionsBoundary: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the managed policy that is used to set the permissions boundary for the role.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
      ),
    ),
  ]),
})

export type PutRolePermissionsBoundaryRequest = v.InferOutput<
  typeof PutRolePermissionsBoundaryRequestSchema
>

export const PutRolePolicyRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the role to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyDocument: v.intersect([
    PolicyDocumentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
})

export type PutRolePolicyRequest = v.InferOutput<typeof PutRolePolicyRequestSchema>

export const PutUserPermissionsBoundaryRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name (friendly name, not ARN) of the IAM user for which you want to set the permissions boundary.',
      ),
    ),
  ]),
  PermissionsBoundary: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the managed policy that is used to set the permissions boundary for the user.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
      ),
    ),
  ]),
})

export type PutUserPermissionsBoundaryRequest = v.InferOutput<
  typeof PutUserPermissionsBoundaryRequestSchema
>

export const PutUserPolicyRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyName: v.intersect([
    PolicyNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyDocument: v.intersect([
    PolicyDocumentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
})

export type PutUserPolicyRequest = v.InferOutput<typeof PutUserPolicyRequestSchema>

export const RemoveClientIDFromOpenIDConnectProviderRequestSchema = v.object({
  OpenIDConnectProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource to remove the client ID from. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  ClientID: v.intersect([
    ClientIDTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The client ID (also known as audience) to remove from the IAM OIDC provider resource. For more information about client IDs, see <a>CreateOpenIDConnectProvider</a>.',
      ),
    ),
  ]),
})

export type RemoveClientIDFromOpenIDConnectProviderRequest = v.InferOutput<
  typeof RemoveClientIDFromOpenIDConnectProviderRequestSchema
>

export const RemoveRoleFromInstanceProfileRequestSchema = v.object({
  InstanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the instance profile to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the role to remove.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type RemoveRoleFromInstanceProfileRequest = v.InferOutput<
  typeof RemoveRoleFromInstanceProfileRequestSchema
>

export const RemoveUserFromGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the group to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user to remove.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
})

export type RemoveUserFromGroupRequest = v.InferOutput<typeof RemoveUserFromGroupRequestSchema>

export const ResetServiceSpecificCredentialRequestSchema = v.object({
  UserName: v.optional(
    v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IAM user associated with the service-specific credential. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  ),
  ServiceSpecificCredentialId: v.intersect([
    ServiceSpecificCredentialIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier of the service-specific credential.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
})

export type ResetServiceSpecificCredentialRequest = v.InferOutput<
  typeof ResetServiceSpecificCredentialRequestSchema
>

export const ResourceHandlingOptionTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceHandlingOptionType = v.InferOutput<typeof ResourceHandlingOptionTypeSchema>

export const ResourceNameListTypeSchema = v.array(ResourceNameTypeSchema)

export type ResourceNameListType = v.InferOutput<typeof ResourceNameListTypeSchema>

export const ResyncMFADeviceRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user whose MFA device you want to resynchronize.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  SerialNumber: v.intersect([
    SerialNumberTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Serial number that uniquely identifies the MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  AuthenticationCode1: v.intersect([
    AuthenticationCodeTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An authentication code emitted by the device.</p> <p>The format for this parameter is a sequence of six digits.</p>',
      ),
    ),
  ]),
  AuthenticationCode2: v.intersect([
    AuthenticationCodeTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A subsequent authentication code emitted by the device.</p> <p>The format for this parameter is a sequence of six digits.</p>',
      ),
    ),
  ]),
})

export type ResyncMFADeviceRequest = v.InferOutput<typeof ResyncMFADeviceRequestSchema>

export const SetDefaultPolicyVersionRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM policy whose default version you want to set.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  VersionId: v.intersect([
    PolicyVersionIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The version of the policy to set as the default (operative) version.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      ),
    ),
  ]),
})

export type SetDefaultPolicyVersionRequest = v.InferOutput<
  typeof SetDefaultPolicyVersionRequestSchema
>

export const GlobalEndpointTokenVersionSchema = v.picklist(['v1Token', 'v2Token'])

export type GlobalEndpointTokenVersion = v.InferOutput<typeof GlobalEndpointTokenVersionSchema>

export const SetSecurityTokenServicePreferencesRequestSchema = v.object({
  GlobalEndpointTokenVersion: v.intersect([
    GlobalEndpointTokenVersionSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The version of the global endpoint token. Version 1 tokens are valid only in Amazon Web Services Regions that are available by default. These tokens do not work in manually enabled Regions, such as Asia Pacific (Hong Kong). Version 2 tokens are valid in all Regions. However, version 2 tokens are longer and might affect systems where you temporarily store tokens.</p> <p>For information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and deactivating STS in an Amazon Web Services Region</a> in the <i>IAM User Guide</i>.</p>',
      ),
    ),
  ]),
})

export type SetSecurityTokenServicePreferencesRequest = v.InferOutput<
  typeof SetSecurityTokenServicePreferencesRequestSchema
>

export const SimulateCustomPolicyRequestSchema = v.object({
  PolicyInputList: v.intersect([
    SimulationPolicyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of policy documents to include in the simulation. Each document is specified as a string containing the complete, valid JSON text of an IAM policy. Do not include any resource-based policies in this parameter. Any resource-based policy must be submitted with the <code>ResourcePolicy</code> parameter. The policies cannot be "scope-down" policies, such as you could include in a call to <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetFederationToken.html">GetFederationToken</a> or one of the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_AssumeRole.html">AssumeRole</a> API operations. In other words, do not use policies designed to restrict what a user can do while using the temporary credentials.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
  PermissionsBoundaryPolicyInputList: v.optional(
    v.intersect([
      SimulationPolicyListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that an IAM entity can have. You can input only one permissions boundary when you pass a policy to this operation. For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>. The policy input is specified as a string that contains the complete, valid JSON text of a permissions boundary policy.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  ActionNames: v.intersect([
    ActionNameListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of names of API operations to evaluate in the simulation. Each operation is evaluated against each resource. Each operation must include the service identifier, such as <code>iam:CreateUser</code>. This operation does not support using wildcards (*) in an action name.',
      ),
    ),
  ]),
  ResourceArns: v.optional(
    v.intersect([
      ResourceNameListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value defaults to <code>*</code> (all resources). Each API in the <code>ActionNames</code> parameter is evaluated for each resource in this list. The simulation determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that don\'t exist in your account.</p> <p>The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the simulation, then you must include the policy as a string in the <code>ResourcePolicy</code> parameter.</p> <p>If you include a <code>ResourcePolicy</code>, then it must be applicable to all of the resources included in the simulation or you receive an invalid input error.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        ),
      ),
    ]),
  ),
  ResourcePolicy: v.optional(
    v.intersect([
      PolicyDocumentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this policy attached. You can include only one resource-based policy in a simulation.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        ),
      ),
    ]),
  ),
  ResourceOwner: v.optional(
    v.intersect([
      ResourceNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An ARN representing the Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its owner in the resource ARN. Examples of resource ARNs include an S3 bucket or object. If <code>ResourceOwner</code> is specified, it is also used as the account owner of any <code>ResourcePolicy</code> included in the simulation. If the <code>ResourceOwner</code> parameter is not specified, then the owner of the resources and the resource policy defaults to the account of the identity provided in <code>CallerArn</code>. This parameter is required only if you specify a resource-based policy and account that owns the resource is different from the account that owns the simulated calling user <code>CallerArn</code>.</p> <p>The ARN for an account uses the following syntax: <code>arn:aws:iam::<i>AWS-account-ID</i>:root</code>. For example, to represent the account with the 112233445566 ID, use the following ARN: <code>arn:aws:iam::112233445566-ID:root</code>. </p>',
        ),
      ),
    ]),
  ),
  CallerArn: v.optional(
    v.intersect([
      ResourceNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The ARN of the IAM user that you want to use as the simulated caller of the API operations. <code>CallerArn</code> is required if you include a <code>ResourcePolicy</code> so that the policy's <code>Principal</code> element has a value to use in evaluating the policy.</p> <p>You can specify only the ARN of an IAM user. You cannot specify the ARN of an assumed role, federated user, or a service principal.</p>",
        ),
      ),
    ]),
  ),
  ContextEntries: v.optional(
    v.intersect([
      ContextEntryListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated IAM permissions policies, the corresponding value is supplied.',
        ),
      ),
    ]),
  ),
  ResourceHandlingOption: v.optional(
    v.intersect([
      ResourceHandlingOptionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the simulation.</p> <p>Each of the EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an EBS volume, then you must specify that volume as a resource. If the EC2 scenario includes VPC, then you must supply the network interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p> <b>EC2-VPC-InstanceStore</b> </p> <p>instance, image, security group, network interface</p> </li> <li> <p> <b>EC2-VPC-InstanceStore-Subnet</b> </p> <p>instance, image, security group, network interface, subnet</p> </li> <li> <p> <b>EC2-VPC-EBS</b> </p> <p>instance, image, security group, network interface, volume</p> </li> <li> <p> <b>EC2-VPC-EBS-Subnet</b> </p> <p>instance, image, security group, network interface, subnet, volume</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
})

export type SimulateCustomPolicyRequest = v.InferOutput<typeof SimulateCustomPolicyRequestSchema>

export const SimulatePrincipalPolicyRequestSchema = v.object({
  PolicySourceArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of a user, group, or role whose policies you want to include in the simulation. If you specify a user, group, or role, the simulation includes all policies that are associated with that entity. If you specify a user, the simulation also includes all policies that are attached to any groups the user belongs to.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  PolicyInputList: v.optional(
    v.intersect([
      SimulationPolicyListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional list of additional policy documents to include in the simulation. Each document is specified as a string containing the complete, valid JSON text of an IAM policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  PermissionsBoundaryPolicyInputList: v.optional(
    v.intersect([
      SimulationPolicyListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that the entity can have. You can input only one permissions boundary when you pass a policy to this operation. An IAM entity can only have one permissions boundary in effect at a time. For example, if a permissions boundary is attached to an entity and you pass in a different permissions boundary policy using this parameter, then the new permissions boundary policy is used for the simulation. For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>. The policy input is specified as a string containing the complete, valid JSON text of a permissions boundary policy.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  ActionNames: v.intersect([
    ActionNameListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of names of API operations to evaluate in the simulation. Each operation is evaluated for each resource. Each operation must include the service identifier, such as <code>iam:CreateUser</code>.',
      ),
    ),
  ]),
  ResourceArns: v.optional(
    v.intersect([
      ResourceNameListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value defaults to <code>*</code> (all resources). Each API in the <code>ActionNames</code> parameter is evaluated for each resource in this list. The simulation determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that don\'t exist in your account.</p> <p>The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the simulation, then you must include the policy as a string in the <code>ResourcePolicy</code> parameter.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        ),
      ),
    ]),
  ),
  ResourcePolicy: v.optional(
    v.intersect([
      PolicyDocumentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this policy attached. You can include only one resource-based policy in a simulation.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        ),
      ),
    ]),
  ),
  ResourceOwner: v.optional(
    v.intersect([
      ResourceNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its owner in the resource ARN. Examples of resource ARNs include an S3 bucket or object. If <code>ResourceOwner</code> is specified, it is also used as the account owner of any <code>ResourcePolicy</code> included in the simulation. If the <code>ResourceOwner</code> parameter is not specified, then the owner of the resources and the resource policy defaults to the account of the identity provided in <code>CallerArn</code>. This parameter is required only if you specify a resource-based policy and account that owns the resource is different from the account that owns the simulated calling user <code>CallerArn</code>.',
        ),
      ),
    ]),
  ),
  CallerArn: v.optional(
    v.intersect([
      ResourceNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the IAM user that you want to specify as the simulated caller of the API operations. If you do not specify a <code>CallerArn</code>, it defaults to the ARN of the user that you specify in <code>PolicySourceArn</code>, if you specified a user. If you include both a <code>PolicySourceArn</code> (for example, <code>arn:aws:iam::123456789012:user/David</code>) and a <code>CallerArn</code> (for example, <code>arn:aws:iam::123456789012:user/Bob</code>), the result is that you simulate calling the API operations as Bob, as if Bob had David\'s policies.</p> <p>You can specify only the ARN of an IAM user. You cannot specify the ARN of an assumed role, federated user, or a service principal.</p> <p> <code>CallerArn</code> is required if you include a <code>ResourcePolicy</code> and the <code>PolicySourceArn</code> is not the ARN for an IAM user. This is required so that the resource-based policy\'s <code>Principal</code> element has a value to use in evaluating the policy.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        ),
      ),
    ]),
  ),
  ContextEntries: v.optional(
    v.intersect([
      ContextEntryListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated IAM permissions policies, the corresponding value is supplied.',
        ),
      ),
    ]),
  ),
  ResourceHandlingOption: v.optional(
    v.intersect([
      ResourceHandlingOptionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the simulation.</p> <p>Each of the EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an EBS volume, then you must specify that volume as a resource. If the EC2 scenario includes VPC, then you must supply the network interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p> <b>EC2-VPC-InstanceStore</b> </p> <p>instance, image, security group, network interface</p> </li> <li> <p> <b>EC2-VPC-InstanceStore-Subnet</b> </p> <p>instance, image, security group, network interface, subnet</p> </li> <li> <p> <b>EC2-VPC-EBS</b> </p> <p>instance, image, security group, network interface, volume</p> </li> <li> <p> <b>EC2-VPC-EBS-Subnet</b> </p> <p>instance, image, security group, network interface, subnet, volume</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  MaxItems: v.optional(
    v.intersect([
      MaxItemsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        ),
      ),
    ]),
  ),
})

export type SimulatePrincipalPolicyRequest = v.InferOutput<
  typeof SimulatePrincipalPolicyRequestSchema
>

export const TagInstanceProfileRequestSchema = v.object({
  InstanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM instance profile to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that you want to attach to the IAM instance profile. Each tag consists of a key name and an associated value.',
      ),
    ),
  ]),
})

export type TagInstanceProfileRequest = v.InferOutput<typeof TagInstanceProfileRequestSchema>

export const TagMFADeviceRequestSchema = v.object({
  SerialNumber: v.intersect([
    SerialNumberTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier for the IAM virtual MFA device to which you want to add tags. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that you want to attach to the IAM virtual MFA device. Each tag consists of a key name and an associated value.',
      ),
    ),
  ]),
})

export type TagMFADeviceRequest = v.InferOutput<typeof TagMFADeviceRequestSchema>

export const TagOpenIDConnectProviderRequestSchema = v.object({
  OpenIDConnectProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the OIDC identity provider in IAM to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that you want to attach to the OIDC identity provider in IAM. Each tag consists of a key name and an associated value.',
      ),
    ),
  ]),
})

export type TagOpenIDConnectProviderRequest = v.InferOutput<
  typeof TagOpenIDConnectProviderRequestSchema
>

export const TagPolicyRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the IAM customer managed policy to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that you want to attach to the IAM customer managed policy. Each tag consists of a key name and an associated value.',
      ),
    ),
  ]),
})

export type TagPolicyRequest = v.InferOutput<typeof TagPolicyRequestSchema>

export const TagRoleRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM role to which you want to add tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that you want to attach to the IAM role. Each tag consists of a key name and an associated value.',
      ),
    ),
  ]),
})

export type TagRoleRequest = v.InferOutput<typeof TagRoleRequestSchema>

export const TagSAMLProviderRequestSchema = v.object({
  SAMLProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the SAML identity provider in IAM to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that you want to attach to the SAML identity provider in IAM. Each tag consists of a key name and an associated value.',
      ),
    ),
  ]),
})

export type TagSAMLProviderRequest = v.InferOutput<typeof TagSAMLProviderRequestSchema>

export const TagServerCertificateRequestSchema = v.object({
  ServerCertificateName: v.intersect([
    ServerCertificateNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM server certificate to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that you want to attach to the IAM server certificate. Each tag consists of a key name and an associated value.',
      ),
    ),
  ]),
})

export type TagServerCertificateRequest = v.InferOutput<typeof TagServerCertificateRequestSchema>

export const TagUserRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of tags that you want to attach to the IAM user. Each tag consists of a key name and an associated value.',
      ),
    ),
  ]),
})

export type TagUserRequest = v.InferOutput<typeof TagUserRequestSchema>

export const TagKeyListTypeSchema = v.pipe(v.array(TagKeyTypeSchema), v.maxLength(50))

export type TagKeyListType = v.InferOutput<typeof TagKeyListTypeSchema>

export const UntagInstanceProfileRequestSchema = v.object({
  InstanceProfileName: v.intersect([
    InstanceProfileNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM instance profile from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.',
      ),
    ),
  ]),
})

export type UntagInstanceProfileRequest = v.InferOutput<typeof UntagInstanceProfileRequestSchema>

export const UntagMFADeviceRequestSchema = v.object({
  SerialNumber: v.intersect([
    SerialNumberTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier for the IAM virtual MFA device from which you want to remove tags. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.',
      ),
    ),
  ]),
})

export type UntagMFADeviceRequest = v.InferOutput<typeof UntagMFADeviceRequestSchema>

export const UntagOpenIDConnectProviderRequestSchema = v.object({
  OpenIDConnectProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the OIDC provider in IAM from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified OIDC provider.',
      ),
    ),
  ]),
})

export type UntagOpenIDConnectProviderRequest = v.InferOutput<
  typeof UntagOpenIDConnectProviderRequestSchema
>

export const UntagPolicyRequestSchema = v.object({
  PolicyArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the IAM customer managed policy from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified policy.',
      ),
    ),
  ]),
})

export type UntagPolicyRequest = v.InferOutput<typeof UntagPolicyRequestSchema>

export const UntagRoleRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM role from which you want to remove tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified role.',
      ),
    ),
  ]),
})

export type UntagRoleRequest = v.InferOutput<typeof UntagRoleRequestSchema>

export const UntagSAMLProviderRequestSchema = v.object({
  SAMLProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the SAML identity provider in IAM from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified SAML identity provider.',
      ),
    ),
  ]),
})

export type UntagSAMLProviderRequest = v.InferOutput<typeof UntagSAMLProviderRequestSchema>

export const UntagServerCertificateRequestSchema = v.object({
  ServerCertificateName: v.intersect([
    ServerCertificateNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM server certificate from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified IAM server certificate.',
      ),
    ),
  ]),
})

export type UntagServerCertificateRequest = v.InferOutput<
  typeof UntagServerCertificateRequestSchema
>

export const UntagUserRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified user.',
      ),
    ),
  ]),
})

export type UntagUserRequest = v.InferOutput<typeof UntagUserRequestSchema>

export const UpdateAccessKeyRequestSchema = v.object({
  UserName: v.optional(
    v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the user whose key you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  ),
  AccessKeyId: v.intersect([
    AccessKeyIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The access key ID of the secret access key you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
  Status: v.intersect([
    StatusTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The status you want to assign to the secret access key. <code>Active</code> means that the key can be used for programmatic calls to Amazon Web Services, while <code>Inactive</code> means that the key cannot be used.',
      ),
    ),
  ]),
})

export type UpdateAccessKeyRequest = v.InferOutput<typeof UpdateAccessKeyRequestSchema>

export const UpdateAccountPasswordPolicyRequestSchema = v.partial(
  v.object({
    MinimumPasswordLength: v.intersect([
      MinimumPasswordLengthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The minimum number of characters allowed in an IAM user password.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>6</code>.</p>',
        ),
      ),
    ]),
    RequireSymbols: v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies whether IAM user passwords must contain at least one of the following non-alphanumeric characters:</p> <p>! @ # $ % ^ &amp; * ( ) _ + - = [ ] { } | '</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one symbol character.</p>",
        ),
      ),
    ]),
    RequireNumbers: v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether IAM user passwords must contain at least one numeric character (0 to 9).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one numeric character.</p>',
        ),
      ),
    ]),
    RequireUppercaseCharacters: v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether IAM user passwords must contain at least one uppercase character from the ISO basic Latin alphabet (A to Z).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one uppercase character.</p>',
        ),
      ),
    ]),
    RequireLowercaseCharacters: v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether IAM user passwords must contain at least one lowercase character from the ISO basic Latin alphabet (a to z).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one lowercase character.</p>',
        ),
      ),
    ]),
    AllowUsersToChangePassword: v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Allows all IAM users in your account to use the Amazon Web Services Management Console to change their own passwords. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_enable-user-change.html">Permitting IAM users to change their own passwords</a> in the <i>IAM User Guide</i>.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that IAM users in the account do not automatically have permissions to change their own password.</p>',
        ),
      ),
    ]),
    MaxPasswordAge: v.intersect([
      MaxPasswordAgeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of days that an IAM user password is valid.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>0</code>. The result is that IAM user passwords never expire.</p>',
        ),
      ),
    ]),
    PasswordReusePrevention: v.intersect([
      PasswordReusePreventionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the number of previous passwords that IAM users are prevented from reusing.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>0</code>. The result is that IAM users are not prevented from reusing previous passwords.</p>',
        ),
      ),
    ]),
    HardExpiry: v.intersect([
      BooleanObjectTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Prevents IAM users who are accessing the account via the Amazon Web Services Management Console from setting a new console password after their password has expired. The IAM user cannot access the console until an administrator resets the password.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that IAM users can change their passwords after they expire and continue to sign in as the user.</p> <note> <p> In the Amazon Web Services Management Console, the custom password policy option <b>Allow users to change their own password</b> gives IAM users permissions to <code>iam:ChangePassword</code> for only their user and to the <code>iam:GetAccountPasswordPolicy</code> action. This option does not attach a permissions policy to each user, rather the permissions are applied at the account-level for all users by IAM. IAM users with <code>iam:ChangePassword</code> permission and active access keys can reset their own expired console password using the CLI or API.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type UpdateAccountPasswordPolicyRequest = v.InferOutput<
  typeof UpdateAccountPasswordPolicyRequestSchema
>

export const UpdateAssumeRolePolicyRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the role to update with the new policy.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  PolicyDocument: v.intersect([
    PolicyDocumentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The policy that grants an entity permission to assume the role.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
})

export type UpdateAssumeRolePolicyRequest = v.InferOutput<
  typeof UpdateAssumeRolePolicyRequestSchema
>

export const UpdateGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Name of the IAM group to update. If you\'re changing the name of the group, this is the original name.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  NewPath: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>New path for the IAM group. Only include this if changing the group\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  NewGroupName: v.optional(
    v.intersect([
      GroupNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>New name for the IAM group. Only include this if changing the group\'s name.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateGroupRequest = v.InferOutput<typeof UpdateGroupRequestSchema>

export const UpdateLoginProfileRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the user whose password you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  Password: v.optional(
    v.intersect([
      PasswordTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new password for the specified IAM user.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <p>However, the format can be further restricted by the account administrator by setting a password policy on the Amazon Web Services account. For more information, see <a>UpdateAccountPasswordPolicy</a>.</p>',
        ),
      ),
    ]),
  ),
  PasswordResetRequired: v.optional(
    v.intersect([
      BooleanObjectTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Allows this new password to be used only once by requiring the specified IAM user to set a new password on next sign-in.',
        ),
      ),
    ]),
  ),
})

export type UpdateLoginProfileRequest = v.InferOutput<typeof UpdateLoginProfileRequestSchema>

export const UpdateOpenIDConnectProviderThumbprintRequestSchema = v.object({
  OpenIDConnectProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource object for which you want to update the thumbprint. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
  ThumbprintList: v.intersect([
    ThumbprintListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of certificate thumbprints that are associated with the specified IAM OpenID Connect provider. For more information, see <a>CreateOpenIDConnectProvider</a>. ',
      ),
    ),
  ]),
})

export type UpdateOpenIDConnectProviderThumbprintRequest = v.InferOutput<
  typeof UpdateOpenIDConnectProviderThumbprintRequestSchema
>

export const UpdateRoleDescriptionRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(v.any(), v.description('The name of the role that you want to modify.')),
  ]),
  Description: v.intersect([
    RoleDescriptionTypeSchema,
    v.pipe(
      v.any(),
      v.description('The new description that you want to apply to the specified role.'),
    ),
  ]),
})

export type UpdateRoleDescriptionRequest = v.InferOutput<typeof UpdateRoleDescriptionRequestSchema>

export const UpdateRoleRequestSchema = v.object({
  RoleName: v.intersect([
    RoleNameTypeSchema,
    v.pipe(v.any(), v.description('The name of the role that you want to modify.')),
  ]),
  Description: v.optional(
    v.intersect([
      RoleDescriptionTypeSchema,
      v.pipe(
        v.any(),
        v.description('The new description that you want to apply to the specified role.'),
      ),
    ]),
  ),
  MaxSessionDuration: v.optional(
    v.intersect([
      RoleMaxSessionDurationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum session duration (in seconds) that you want to set for the specified role. If you do not specify a value for this setting, the default value of one hour is applied. This setting can have a value from 1 hour to 12 hours.</p> <p>Anyone who assumes the role from the CLI or API can use the <code>DurationSeconds</code> API parameter or the <code>duration-seconds</code> CLI parameter to request a longer session. The <code>MaxSessionDuration</code> setting determines the maximum duration that can be requested using the <code>DurationSeconds</code> parameter. If users don\'t specify a value for the <code>DurationSeconds</code> parameter, their security credentials are valid for one hour by default. This applies when you use the <code>AssumeRole*</code> API operations or the <code>assume-role*</code> CLI operations but does not apply when you use those operations to create a console URL. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM roles</a> in the <i>IAM User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateRoleRequest = v.InferOutput<typeof UpdateRoleRequestSchema>

export const UpdateSAMLProviderRequestSchema = v.object({
  SAMLMetadataDocument: v.intersect([
    SAMLMetadataDocumentTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "An XML document generated by an identity provider (IdP) that supports SAML 2.0. The document includes the issuer's name, expiration information, and keys that can be used to validate the SAML authentication response (assertions) that are received from the IdP. You must generate the metadata document using the identity management software that is used as your organization's IdP.",
      ),
    ),
  ]),
  SAMLProviderArn: v.intersect([
    ArnTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the SAML provider to update.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      ),
    ),
  ]),
})

export type UpdateSAMLProviderRequest = v.InferOutput<typeof UpdateSAMLProviderRequestSchema>

export const UpdateSSHPublicKeyRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  SSHPublicKeyId: v.intersect([
    PublicKeyIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
  Status: v.intersect([
    StatusTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status to assign to the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
      ),
    ),
  ]),
})

export type UpdateSSHPublicKeyRequest = v.InferOutput<typeof UpdateSSHPublicKeyRequestSchema>

export const UpdateServerCertificateRequestSchema = v.object({
  ServerCertificateName: v.intersect([
    ServerCertificateNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the server certificate that you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  NewPath: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new path for the server certificate. Include this only if you are updating the server certificate\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  NewServerCertificateName: v.optional(
    v.intersect([
      ServerCertificateNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new name for the server certificate. Include this only if you are updating the server certificate\'s name. The name of the certificate cannot contain any spaces.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateServerCertificateRequest = v.InferOutput<
  typeof UpdateServerCertificateRequestSchema
>

export const UpdateServiceSpecificCredentialRequestSchema = v.object({
  UserName: v.optional(
    v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IAM user associated with the service-specific credential. If you do not specify this value, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  ),
  ServiceSpecificCredentialId: v.intersect([
    ServiceSpecificCredentialIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier of the service-specific credential.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
  Status: v.intersect([
    StatusTypeSchema,
    v.pipe(v.any(), v.description('The status to be assigned to the service-specific credential.')),
  ]),
})

export type UpdateServiceSpecificCredentialRequest = v.InferOutput<
  typeof UpdateServiceSpecificCredentialRequestSchema
>

export const UpdateSigningCertificateRequestSchema = v.object({
  UserName: v.optional(
    v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the IAM user the signing certificate belongs to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  ),
  CertificateId: v.intersect([
    CertificateIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the signing certificate you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      ),
    ),
  ]),
  Status: v.intersect([
    StatusTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The status you want to assign to the certificate. <code>Active</code> means that the certificate can be used for programmatic calls to Amazon Web Services <code>Inactive</code> means that the certificate cannot be used.',
      ),
    ),
  ]),
})

export type UpdateSigningCertificateRequest = v.InferOutput<
  typeof UpdateSigningCertificateRequestSchema
>

export const UpdateUserRequestSchema = v.object({
  UserName: v.intersect([
    ExistingUserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Name of the user to update. If you\'re changing the name of the user, this is the original user name.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  NewPath: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>New path for the IAM user. Include this parameter only if you\'re changing the user\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        ),
      ),
    ]),
  ),
  NewUserName: v.optional(
    v.intersect([
      UserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>New name for the user. Include this parameter only if you\'re changing the user\'s name.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

export const UploadSSHPublicKeyRequestSchema = v.object({
  UserName: v.intersect([
    UserNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM user to associate the SSH public key with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  SSHPublicKeyBody: v.intersect([
    PublicKeyMaterialTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The SSH public key. The public key must be encoded in ssh-rsa format or PEM format. The minimum bit-length of the public key is 2048 bits. For example, you can generate a 2048-bit key, and the resulting PEM file is 1679 bytes long.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
})

export type UploadSSHPublicKeyRequest = v.InferOutput<typeof UploadSSHPublicKeyRequestSchema>

export const PrivateKeyTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(16384),
)

export type PrivateKeyType = v.InferOutput<typeof PrivateKeyTypeSchema>

export const UploadServerCertificateRequestSchema = v.object({
  Path: v.optional(
    v.intersect([
      PathTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The path for the server certificate. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/). This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p> If you are uploading a server certificate specifically for use with Amazon CloudFront distributions, you must specify a path using the <code>path</code> parameter. The path must begin with <code>/cloudfront</code> and must include a trailing slash (for example, <code>/cloudfront/test/</code>).</p> </note>',
        ),
      ),
    ]),
  ),
  ServerCertificateName: v.intersect([
    ServerCertificateNameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name for the server certificate. Do not include the path in this value. The name of the certificate cannot contain any spaces.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      ),
    ),
  ]),
  CertificateBody: v.intersect([
    CertificateBodyTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The contents of the public key certificate in PEM-encoded format.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
  PrivateKey: v.intersect([
    PrivateKeyTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The contents of the private key in PEM-encoded format.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
  CertificateChain: v.optional(
    v.intersect([
      CertificateChainTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The contents of the certificate chain. This is typically a concatenation of the PEM-encoded public key certificates of the chain.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of tags that you want to attach to the new IAM server certificate resource. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type UploadServerCertificateRequest = v.InferOutput<
  typeof UploadServerCertificateRequestSchema
>

export const UploadSigningCertificateRequestSchema = v.object({
  UserName: v.optional(
    v.intersect([
      ExistingUserNameTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the user the signing certificate is for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        ),
      ),
    ]),
  ),
  CertificateBody: v.intersect([
    CertificateBodyTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The contents of the signing certificate.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      ),
    ),
  ]),
})

export type UploadSigningCertificateRequest = v.InferOutput<
  typeof UploadSigningCertificateRequestSchema
>

export const SummaryKeyTypeSchema = v.picklist([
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
])

export type SummaryKeyType = v.InferOutput<typeof SummaryKeyTypeSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddClientIDToOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    OpenIDConnectProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    ClientID: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('AddClientIDToOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAddClientIDToOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    Action: v.literal('AddClientIDToOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAddRoleToInstanceProfileHandler = defineHandler({
  query: v.object({
    InstanceProfileName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('AddRoleToInstanceProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAddRoleToInstanceProfileHandler = defineHandler({
  query: v.object({
    Action: v.literal('AddRoleToInstanceProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAddUserToGroupHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Action: v.literal('AddUserToGroup'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAddUserToGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('AddUserToGroup'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAttachGroupPolicyHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('AttachGroupPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAttachGroupPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('AttachGroupPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAttachRolePolicyHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('AttachRolePolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAttachRolePolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('AttachRolePolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAttachUserPolicyHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('AttachUserPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAttachUserPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('AttachUserPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionChangePasswordHandler = defineHandler({
  query: v.object({
    OldPassword: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    NewPassword: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('ChangePassword'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionChangePasswordHandler = defineHandler({
  query: v.object({ Action: v.literal('ChangePassword'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateAccessKeyHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    Action: v.literal('CreateAccessKey'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateAccessKeyHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateAccessKey'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateAccountAliasHandler = defineHandler({
  query: v.object({
    AccountAlias: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/),
      v.minCodePoints(3),
      v.maxCodePoints(63),
    ),
    Action: v.literal('CreateAccountAlias'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateAccountAliasHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateAccountAlias'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateGroupHandler = defineHandler({
  query: v.object({
    Path: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Action: v.literal('CreateGroup'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateGroup'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateInstanceProfileHandler = defineHandler({
  query: v.object({
    InstanceProfileName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Path: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    Action: v.literal('CreateInstanceProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateInstanceProfileHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateInstanceProfile'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateLoginProfileHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Password: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    PasswordResetRequired: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('CreateLoginProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateLoginProfileHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateLoginProfile'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    Url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Contains a URL that specifies the endpoint for an OpenID Connect provider.'),
    ),
    ClientIDList: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ClientIDTypeSchema),
      ),
    ),
    ThumbprintList: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ThumbprintTypeSchema),
      ),
      v.description('Contains a list of thumbprints of identity provider server certificates.'),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    Action: v.literal('CreateOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreatePolicyHandler = defineHandler({
  query: v.object({
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Path: v.optional(
      v.pipe(
        v.string(),
        v.regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    PolicyDocument: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(131072),
    ),
    Description: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    Action: v.literal('CreatePolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreatePolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('CreatePolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreatePolicyVersionHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    PolicyDocument: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(131072),
    ),
    SetAsDefault: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('CreatePolicyVersion'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreatePolicyVersionHandler = defineHandler({
  query: v.object({ Action: v.literal('CreatePolicyVersion'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateRoleHandler = defineHandler({
  query: v.object({
    Path: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    AssumeRolePolicyDocument: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(131072),
    ),
    Description: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
        v.maxCodePoints(1000),
      ),
    ),
    MaxSessionDuration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 3600, maximum: 43200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(3600),
        v.maxValue(43200),
      ),
    ),
    PermissionsBoundary: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    Action: v.literal('CreateRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateRoleHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateRole'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateSAMLProviderHandler = defineHandler({
  query: v.object({
    SAMLMetadataDocument: v.pipe(v.string(), v.minCodePoints(1000), v.maxCodePoints(10000000)),
    Name: v.pipe(v.string(), v.regex(/[\w._-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    Action: v.literal('CreateSAMLProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateSAMLProviderHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateSAMLProvider'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateServiceLinkedRoleHandler = defineHandler({
  query: v.object({
    AWSServiceName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Description: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
        v.maxCodePoints(1000),
      ),
    ),
    CustomSuffix: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    Action: v.literal('CreateServiceLinkedRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateServiceLinkedRoleHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateServiceLinkedRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateServiceSpecificCredentialHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ServiceName: v.string(),
    Action: v.literal('CreateServiceSpecificCredential'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateServiceSpecificCredentialHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateServiceSpecificCredential'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateUserHandler = defineHandler({
  query: v.object({
    Path: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PermissionsBoundary: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    Action: v.literal('CreateUser'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateUserHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateUser'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateVirtualMFADeviceHandler = defineHandler({
  query: v.object({
    Path: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    VirtualMFADeviceName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1)),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    Action: v.literal('CreateVirtualMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateVirtualMFADeviceHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateVirtualMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeactivateMFADeviceHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    SerialNumber: v.pipe(
      v.string(),
      v.regex(/[\w+=\/:,.@-]+/),
      v.minCodePoints(9),
      v.maxCodePoints(256),
    ),
    Action: v.literal('DeactivateMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeactivateMFADeviceHandler = defineHandler({
  query: v.object({ Action: v.literal('DeactivateMFADevice'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteAccessKeyHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    AccessKeyId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(16), v.maxCodePoints(128)),
    Action: v.literal('DeleteAccessKey'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteAccessKeyHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteAccessKey'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteAccountAliasHandler = defineHandler({
  query: v.object({
    AccountAlias: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/),
      v.minCodePoints(3),
      v.maxCodePoints(63),
    ),
    Action: v.literal('DeleteAccountAlias'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteAccountAliasHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteAccountAlias'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteAccountPasswordPolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteAccountPasswordPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteAccountPasswordPolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteAccountPasswordPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteGroupHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Action: v.literal('DeleteGroup'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteGroup'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteGroupPolicyHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('DeleteGroupPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteGroupPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteGroupPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteInstanceProfileHandler = defineHandler({
  query: v.object({
    InstanceProfileName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('DeleteInstanceProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteInstanceProfileHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteInstanceProfile'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteLoginProfileHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('DeleteLoginProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteLoginProfileHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteLoginProfile'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    OpenIDConnectProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('DeleteOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeletePolicyHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('DeletePolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeletePolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('DeletePolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeletePolicyVersionHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    VersionId: v.pipe(v.string(), v.regex(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/)),
    Action: v.literal('DeletePolicyVersion'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeletePolicyVersionHandler = defineHandler({
  query: v.object({ Action: v.literal('DeletePolicyVersion'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteRoleHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('DeleteRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteRoleHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteRole'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteRolePermissionsBoundaryHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('DeleteRolePermissionsBoundary'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteRolePermissionsBoundaryHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteRolePermissionsBoundary'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteRolePolicyHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('DeleteRolePolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteRolePolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteRolePolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteSAMLProviderHandler = defineHandler({
  query: v.object({
    SAMLProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('DeleteSAMLProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteSAMLProviderHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteSAMLProvider'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteSSHPublicKeyHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    SSHPublicKeyId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(20), v.maxCodePoints(128)),
    Action: v.literal('DeleteSSHPublicKey'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteSSHPublicKeyHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteSSHPublicKey'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteServerCertificateHandler = defineHandler({
  query: v.object({
    ServerCertificateName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('DeleteServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteServerCertificateHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteServiceLinkedRoleHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('DeleteServiceLinkedRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteServiceLinkedRoleHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteServiceLinkedRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteServiceSpecificCredentialHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    ServiceSpecificCredentialId: v.pipe(
      v.string(),
      v.regex(/[\w]+/),
      v.minCodePoints(20),
      v.maxCodePoints(128),
    ),
    Action: v.literal('DeleteServiceSpecificCredential'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteServiceSpecificCredentialHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteServiceSpecificCredential'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteSigningCertificateHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    CertificateId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(24), v.maxCodePoints(128)),
    Action: v.literal('DeleteSigningCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteSigningCertificateHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteSigningCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteUserHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Action: v.literal('DeleteUser'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteUserHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteUser'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteUserPermissionsBoundaryHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('DeleteUserPermissionsBoundary'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteUserPermissionsBoundaryHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteUserPermissionsBoundary'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteUserPolicyHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('DeleteUserPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteUserPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteUserPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteVirtualMFADeviceHandler = defineHandler({
  query: v.object({
    SerialNumber: v.pipe(
      v.string(),
      v.regex(/[\w+=\/:,.@-]+/),
      v.minCodePoints(9),
      v.maxCodePoints(256),
    ),
    Action: v.literal('DeleteVirtualMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteVirtualMFADeviceHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteVirtualMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetachGroupPolicyHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('DetachGroupPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetachGroupPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('DetachGroupPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetachRolePolicyHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('DetachRolePolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetachRolePolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('DetachRolePolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetachUserPolicyHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('DetachUserPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetachUserPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('DetachUserPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionEnableMFADeviceHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    SerialNumber: v.pipe(
      v.string(),
      v.regex(/[\w+=\/:,.@-]+/),
      v.minCodePoints(9),
      v.maxCodePoints(256),
    ),
    AuthenticationCode1: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
    AuthenticationCode2: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
    Action: v.literal('EnableMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionEnableMFADeviceHandler = defineHandler({
  query: v.object({ Action: v.literal('EnableMFADevice'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGenerateCredentialReportHandler = defineHandler({
  query: v.object({
    Action: v.literal('GenerateCredentialReport'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGenerateCredentialReportHandler = defineHandler({
  query: v.object({
    Action: v.literal('GenerateCredentialReport'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGenerateOrganizationsAccessReportHandler = defineHandler({
  query: v.object({
    EntityPath: v.pipe(
      v.string(),
      v.regex(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/),
      v.minCodePoints(19),
      v.maxCodePoints(427),
    ),
    OrganizationsPolicyId: v.optional(v.pipe(v.string(), v.regex(/^p-[0-9a-zA-Z_]{8,128}$/))),
    Action: v.literal('GenerateOrganizationsAccessReport'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGenerateOrganizationsAccessReportHandler = defineHandler({
  query: v.object({
    Action: v.literal('GenerateOrganizationsAccessReport'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGenerateServiceLastAccessedDetailsHandler = defineHandler({
  query: v.object({
    Arn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Granularity: v.optional(v.picklist(['SERVICE_LEVEL', 'ACTION_LEVEL'])),
    Action: v.literal('GenerateServiceLastAccessedDetails'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGenerateServiceLastAccessedDetailsHandler = defineHandler({
  query: v.object({
    Action: v.literal('GenerateServiceLastAccessedDetails'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetAccessKeyLastUsedHandler = defineHandler({
  query: v.object({
    AccessKeyId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(16), v.maxCodePoints(128)),
    Action: v.literal('GetAccessKeyLastUsed'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetAccessKeyLastUsedHandler = defineHandler({
  query: v.object({ Action: v.literal('GetAccessKeyLastUsed'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetAccountAuthorizationDetailsHandler = defineHandler({
  query: v.object({
    Filter: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EntityTypeSchema),
      ),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    Action: v.literal('GetAccountAuthorizationDetails'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetAccountAuthorizationDetailsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('GetAccountAuthorizationDetails'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetAccountPasswordPolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetAccountPasswordPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetAccountPasswordPolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetAccountPasswordPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetAccountSummaryHandler = defineHandler({
  query: v.object({ Action: v.literal('GetAccountSummary'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetAccountSummaryHandler = defineHandler({
  query: v.object({ Action: v.literal('GetAccountSummary'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetContextKeysForCustomPolicyHandler = defineHandler({
  query: v.object({
    PolicyInputList: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(PolicyDocumentTypeSchema),
    ),
    Action: v.literal('GetContextKeysForCustomPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetContextKeysForCustomPolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetContextKeysForCustomPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetContextKeysForPrincipalPolicyHandler = defineHandler({
  query: v.object({
    PolicySourceArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    PolicyInputList: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(PolicyDocumentTypeSchema),
      ),
    ),
    Action: v.literal('GetContextKeysForPrincipalPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetContextKeysForPrincipalPolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetContextKeysForPrincipalPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetCredentialReportHandler = defineHandler({
  query: v.object({ Action: v.literal('GetCredentialReport'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetCredentialReportHandler = defineHandler({
  query: v.object({ Action: v.literal('GetCredentialReport'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetGroupHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('GetGroup'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetGroupHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('GetGroup'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetGroupPolicyHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('GetGroupPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetGroupPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('GetGroupPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetInstanceProfileHandler = defineHandler({
  query: v.object({
    InstanceProfileName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('GetInstanceProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetInstanceProfileHandler = defineHandler({
  query: v.object({ Action: v.literal('GetInstanceProfile'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetLoginProfileHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('GetLoginProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetLoginProfileHandler = defineHandler({
  query: v.object({ Action: v.literal('GetLoginProfile'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetMFADeviceHandler = defineHandler({
  query: v.object({
    SerialNumber: v.pipe(
      v.string(),
      v.regex(/[\w+=\/:,.@-]+/),
      v.minCodePoints(9),
      v.maxCodePoints(256),
    ),
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    Action: v.literal('GetMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetMFADeviceHandler = defineHandler({
  query: v.object({ Action: v.literal('GetMFADevice'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    OpenIDConnectProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('GetOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetOrganizationsAccessReportHandler = defineHandler({
  query: v.object({
    JobId: v.pipe(v.string(), v.codePoints(36)),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    SortKey: v.optional(
      v.picklist([
        'SERVICE_NAMESPACE_ASCENDING',
        'SERVICE_NAMESPACE_DESCENDING',
        'LAST_AUTHENTICATED_TIME_ASCENDING',
        'LAST_AUTHENTICATED_TIME_DESCENDING',
      ]),
    ),
    Action: v.literal('GetOrganizationsAccessReport'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetOrganizationsAccessReportHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetOrganizationsAccessReport'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetPolicyHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('GetPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('GetPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetPolicyVersionHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    VersionId: v.pipe(v.string(), v.regex(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/)),
    Action: v.literal('GetPolicyVersion'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetPolicyVersionHandler = defineHandler({
  query: v.object({ Action: v.literal('GetPolicyVersion'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetRoleHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('GetRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetRoleHandler = defineHandler({
  query: v.object({ Action: v.literal('GetRole'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetRolePolicyHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('GetRolePolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetRolePolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('GetRolePolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetSAMLProviderHandler = defineHandler({
  query: v.object({
    SAMLProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('GetSAMLProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetSAMLProviderHandler = defineHandler({
  query: v.object({ Action: v.literal('GetSAMLProvider'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetSSHPublicKeyHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    SSHPublicKeyId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(20), v.maxCodePoints(128)),
    Encoding: v.picklist(['SSH', 'PEM']),
    Action: v.literal('GetSSHPublicKey'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetSSHPublicKeyHandler = defineHandler({
  query: v.object({ Action: v.literal('GetSSHPublicKey'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetServerCertificateHandler = defineHandler({
  query: v.object({
    ServerCertificateName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('GetServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetServerCertificateHandler = defineHandler({
  query: v.object({ Action: v.literal('GetServerCertificate'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetServiceLastAccessedDetailsHandler = defineHandler({
  query: v.object({
    JobId: v.pipe(v.string(), v.codePoints(36)),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    Action: v.literal('GetServiceLastAccessedDetails'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetServiceLastAccessedDetailsHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetServiceLastAccessedDetails'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetServiceLastAccessedDetailsWithEntitiesHandler = defineHandler({
  query: v.object({
    JobId: v.pipe(v.string(), v.codePoints(36)),
    ServiceNamespace: v.pipe(
      v.string(),
      v.regex(/[\w-]*/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    Action: v.literal('GetServiceLastAccessedDetailsWithEntities'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetServiceLastAccessedDetailsWithEntitiesHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetServiceLastAccessedDetailsWithEntities'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetServiceLinkedRoleDeletionStatusHandler = defineHandler({
  query: v.object({
    DeletionTaskId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
    Action: v.literal('GetServiceLinkedRoleDeletionStatus'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetServiceLinkedRoleDeletionStatusHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetServiceLinkedRoleDeletionStatus'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetUserHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    Action: v.literal('GetUser'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetUserHandler = defineHandler({
  query: v.object({ Action: v.literal('GetUser'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetUserPolicyHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Action: v.literal('GetUserPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetUserPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('GetUserPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListAccessKeysHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListAccessKeys'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListAccessKeysHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListAccessKeys'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListAccountAliasesHandler = defineHandler({
  query: v.object({
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListAccountAliases'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListAccountAliasesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListAccountAliases'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListAttachedGroupPoliciesHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListAttachedGroupPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListAttachedGroupPoliciesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListAttachedGroupPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListAttachedRolePoliciesHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListAttachedRolePolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListAttachedRolePoliciesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListAttachedRolePolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListAttachedUserPoliciesHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListAttachedUserPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListAttachedUserPoliciesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListAttachedUserPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListEntitiesForPolicyHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    EntityFilter: v.optional(
      v.picklist(['User', 'Role', 'Group', 'LocalManagedPolicy', 'AWSManagedPolicy']),
    ),
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    PolicyUsageFilter: v.optional(
      v.pipe(
        v.picklist(['PermissionsPolicy', 'PermissionsBoundary']),
        v.description(
          '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
        ),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListEntitiesForPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListEntitiesForPolicyHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListEntitiesForPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListGroupPoliciesHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListGroupPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListGroupPoliciesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListGroupPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListGroupsHandler = defineHandler({
  query: v.object({
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/\u002F[\u0021-\u007F]*/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListGroups'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListGroupsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListGroups'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListGroupsForUserHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListGroupsForUser'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListGroupsForUserHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListGroupsForUser'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListInstanceProfileTagsHandler = defineHandler({
  query: v.object({
    InstanceProfileName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListInstanceProfileTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListInstanceProfileTagsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListInstanceProfileTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListInstanceProfilesHandler = defineHandler({
  query: v.object({
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/\u002F[\u0021-\u007F]*/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListInstanceProfiles'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListInstanceProfilesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListInstanceProfiles'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListInstanceProfilesForRoleHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListInstanceProfilesForRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListInstanceProfilesForRoleHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListInstanceProfilesForRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListMFADeviceTagsHandler = defineHandler({
  query: v.object({
    SerialNumber: v.pipe(
      v.string(),
      v.regex(/[\w+=\/:,.@-]+/),
      v.minCodePoints(9),
      v.maxCodePoints(256),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListMFADeviceTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListMFADeviceTagsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListMFADeviceTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListMFADevicesHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListMFADevices'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListMFADevicesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListMFADevices'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListOpenIDConnectProviderTagsHandler = defineHandler({
  query: v.object({
    OpenIDConnectProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListOpenIDConnectProviderTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListOpenIDConnectProviderTagsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListOpenIDConnectProviderTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListOpenIDConnectProvidersHandler = defineHandler({
  query: v.object({
    Action: v.literal('ListOpenIDConnectProviders'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListOpenIDConnectProvidersHandler = defineHandler({
  query: v.object({
    Action: v.literal('ListOpenIDConnectProviders'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListPoliciesHandler = defineHandler({
  query: v.object({
    Scope: v.optional(v.picklist(['All', 'AWS', 'Local'])),
    OnlyAttached: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    PolicyUsageFilter: v.optional(
      v.pipe(
        v.picklist(['PermissionsPolicy', 'PermissionsBoundary']),
        v.description(
          '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
        ),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListPoliciesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListPoliciesGrantingServiceAccessHandler = defineHandler({
  query: v.object({
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    Arn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    ServiceNamespaces: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(ServiceNamespaceTypeSchema),
      v.minLength(1),
      v.maxLength(200),
    ),
    Action: v.literal('ListPoliciesGrantingServiceAccess'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListPoliciesGrantingServiceAccessHandler = defineHandler({
  query: v.object({
    Action: v.literal('ListPoliciesGrantingServiceAccess'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListPolicyTagsHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListPolicyTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListPolicyTagsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListPolicyTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListPolicyVersionsHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListPolicyVersions'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListPolicyVersionsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListPolicyVersions'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListRolePoliciesHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListRolePolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListRolePoliciesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListRolePolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListRoleTagsHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListRoleTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListRoleTagsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListRoleTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListRolesHandler = defineHandler({
  query: v.object({
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/\u002F[\u0021-\u007F]*/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListRoles'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListRolesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListRoles'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListSAMLProviderTagsHandler = defineHandler({
  query: v.object({
    SAMLProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListSAMLProviderTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListSAMLProviderTagsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListSAMLProviderTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListSAMLProvidersHandler = defineHandler({
  query: v.object({ Action: v.literal('ListSAMLProviders'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListSAMLProvidersHandler = defineHandler({
  query: v.object({ Action: v.literal('ListSAMLProviders'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListSSHPublicKeysHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListSSHPublicKeys'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListSSHPublicKeysHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListSSHPublicKeys'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListServerCertificateTagsHandler = defineHandler({
  query: v.object({
    ServerCertificateName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListServerCertificateTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListServerCertificateTagsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListServerCertificateTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListServerCertificatesHandler = defineHandler({
  query: v.object({
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/\u002F[\u0021-\u007F]*/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListServerCertificates'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListServerCertificatesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListServerCertificates'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListServiceSpecificCredentialsHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    ServiceName: v.optional(v.string()),
    Action: v.literal('ListServiceSpecificCredentials'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListServiceSpecificCredentialsHandler = defineHandler({
  query: v.object({
    Action: v.literal('ListServiceSpecificCredentials'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListSigningCertificatesHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListSigningCertificates'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListSigningCertificatesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListSigningCertificates'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListUserPoliciesHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListUserPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListUserPoliciesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListUserPolicies'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListUserTagsHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListUserTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListUserTagsHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListUserTags'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListUsersHandler = defineHandler({
  query: v.object({
    PathPrefix: v.optional(
      v.pipe(
        v.string(),
        v.regex(/\u002F[\u0021-\u007F]*/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListUsers'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListUsersHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListUsers'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListVirtualMFADevicesHandler = defineHandler({
  query: v.object({
    AssignmentStatus: v.optional(v.picklist(['Assigned', 'Unassigned', 'Any'])),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Action: v.literal('ListVirtualMFADevices'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListVirtualMFADevicesHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('ListVirtualMFADevices'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutGroupPolicyHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    PolicyDocument: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(131072),
    ),
    Action: v.literal('PutGroupPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutGroupPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('PutGroupPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutRolePermissionsBoundaryHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PermissionsBoundary: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('PutRolePermissionsBoundary'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutRolePermissionsBoundaryHandler = defineHandler({
  query: v.object({
    Action: v.literal('PutRolePermissionsBoundary'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutRolePolicyHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    PolicyDocument: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(131072),
    ),
    Action: v.literal('PutRolePolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutRolePolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('PutRolePolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutUserPermissionsBoundaryHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PermissionsBoundary: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('PutUserPermissionsBoundary'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutUserPermissionsBoundaryHandler = defineHandler({
  query: v.object({
    Action: v.literal('PutUserPermissionsBoundary'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutUserPolicyHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    PolicyName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    PolicyDocument: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(131072),
    ),
    Action: v.literal('PutUserPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutUserPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('PutUserPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemoveClientIDFromOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    OpenIDConnectProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    ClientID: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('RemoveClientIDFromOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemoveClientIDFromOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    Action: v.literal('RemoveClientIDFromOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemoveRoleFromInstanceProfileHandler = defineHandler({
  query: v.object({
    InstanceProfileName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Action: v.literal('RemoveRoleFromInstanceProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemoveRoleFromInstanceProfileHandler = defineHandler({
  query: v.object({
    Action: v.literal('RemoveRoleFromInstanceProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemoveUserFromGroupHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Action: v.literal('RemoveUserFromGroup'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemoveUserFromGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('RemoveUserFromGroup'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionResetServiceSpecificCredentialHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    ServiceSpecificCredentialId: v.pipe(
      v.string(),
      v.regex(/[\w]+/),
      v.minCodePoints(20),
      v.maxCodePoints(128),
    ),
    Action: v.literal('ResetServiceSpecificCredential'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionResetServiceSpecificCredentialHandler = defineHandler({
  query: v.object({
    Action: v.literal('ResetServiceSpecificCredential'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionResyncMFADeviceHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    SerialNumber: v.pipe(
      v.string(),
      v.regex(/[\w+=\/:,.@-]+/),
      v.minCodePoints(9),
      v.maxCodePoints(256),
    ),
    AuthenticationCode1: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
    AuthenticationCode2: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
    Action: v.literal('ResyncMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionResyncMFADeviceHandler = defineHandler({
  query: v.object({ Action: v.literal('ResyncMFADevice'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetDefaultPolicyVersionHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    VersionId: v.pipe(v.string(), v.regex(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/)),
    Action: v.literal('SetDefaultPolicyVersion'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetDefaultPolicyVersionHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetDefaultPolicyVersion'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetSecurityTokenServicePreferencesHandler = defineHandler({
  query: v.object({
    GlobalEndpointTokenVersion: v.picklist(['v1Token', 'v2Token']),
    Action: v.literal('SetSecurityTokenServicePreferences'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetSecurityTokenServicePreferencesHandler = defineHandler({
  query: v.object({
    Action: v.literal('SetSecurityTokenServicePreferences'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSimulateCustomPolicyHandler = defineHandler({
  query: v.object({
    PolicyInputList: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(PolicyDocumentTypeSchema),
    ),
    PermissionsBoundaryPolicyInputList: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(PolicyDocumentTypeSchema),
      ),
    ),
    ActionNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(ActionNameTypeSchema),
    ),
    ResourceArns: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceNameTypeSchema),
      ),
    ),
    ResourcePolicy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
        v.minCodePoints(1),
        v.maxCodePoints(131072),
      ),
    ),
    ResourceOwner: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
    CallerArn: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
    ContextEntries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ContextKeyName: v.intersect([
                  ContextKeyNameTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
                    ),
                  ),
                ]),
                ContextKeyValues: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ContextKeyValueTypeSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
                    ),
                  ),
                ]),
                ContextKeyType: v.intersect([
                  ContextKeyTypeEnumSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
            ),
          ),
        ),
      ),
    ),
    ResourceHandlingOption: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    Action: v.literal('SimulateCustomPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSimulateCustomPolicyHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('SimulateCustomPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSimulatePrincipalPolicyHandler = defineHandler({
  query: v.object({
    PolicySourceArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    PolicyInputList: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(PolicyDocumentTypeSchema),
      ),
    ),
    PermissionsBoundaryPolicyInputList: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(PolicyDocumentTypeSchema),
      ),
    ),
    ActionNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(ActionNameTypeSchema),
    ),
    ResourceArns: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceNameTypeSchema),
      ),
    ),
    ResourcePolicy: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
        v.minCodePoints(1),
        v.maxCodePoints(131072),
      ),
    ),
    ResourceOwner: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
    CallerArn: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
    ContextEntries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ContextKeyName: v.intersect([
                  ContextKeyNameTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
                    ),
                  ),
                ]),
                ContextKeyValues: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ContextKeyValueTypeSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
                    ),
                  ),
                ]),
                ContextKeyType: v.intersect([
                  ContextKeyTypeEnumSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
            ),
          ),
        ),
      ),
    ),
    ResourceHandlingOption: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
    MaxItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    Marker: v.optional(
      v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
    ),
    Action: v.literal('SimulatePrincipalPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSimulatePrincipalPolicyHandler = defineHandler({
  query: v.object({
    MaxItems: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('SimulatePrincipalPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTagInstanceProfileHandler = defineHandler({
  query: v.object({
    InstanceProfileName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
      v.maxLength(50),
    ),
    Action: v.literal('TagInstanceProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTagInstanceProfileHandler = defineHandler({
  query: v.object({ Action: v.literal('TagInstanceProfile'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTagMFADeviceHandler = defineHandler({
  query: v.object({
    SerialNumber: v.pipe(
      v.string(),
      v.regex(/[\w+=\/:,.@-]+/),
      v.minCodePoints(9),
      v.maxCodePoints(256),
    ),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
      v.maxLength(50),
    ),
    Action: v.literal('TagMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTagMFADeviceHandler = defineHandler({
  query: v.object({ Action: v.literal('TagMFADevice'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTagOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    OpenIDConnectProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
      v.maxLength(50),
    ),
    Action: v.literal('TagOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTagOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    Action: v.literal('TagOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTagPolicyHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
      v.maxLength(50),
    ),
    Action: v.literal('TagPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTagPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('TagPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTagRoleHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
      v.maxLength(50),
    ),
    Action: v.literal('TagRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTagRoleHandler = defineHandler({
  query: v.object({ Action: v.literal('TagRole'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTagSAMLProviderHandler = defineHandler({
  query: v.object({
    SAMLProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
      v.maxLength(50),
    ),
    Action: v.literal('TagSAMLProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTagSAMLProviderHandler = defineHandler({
  query: v.object({ Action: v.literal('TagSAMLProvider'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTagServerCertificateHandler = defineHandler({
  query: v.object({
    ServerCertificateName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
      v.maxLength(50),
    ),
    Action: v.literal('TagServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTagServerCertificateHandler = defineHandler({
  query: v.object({ Action: v.literal('TagServerCertificate'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTagUserHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
      v.maxLength(50),
    ),
    Action: v.literal('TagUser'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTagUserHandler = defineHandler({
  query: v.object({ Action: v.literal('TagUser'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUntagInstanceProfileHandler = defineHandler({
  query: v.object({
    InstanceProfileName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeyTypeSchema),
      v.maxLength(50),
    ),
    Action: v.literal('UntagInstanceProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUntagInstanceProfileHandler = defineHandler({
  query: v.object({ Action: v.literal('UntagInstanceProfile'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUntagMFADeviceHandler = defineHandler({
  query: v.object({
    SerialNumber: v.pipe(
      v.string(),
      v.regex(/[\w+=\/:,.@-]+/),
      v.minCodePoints(9),
      v.maxCodePoints(256),
    ),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeyTypeSchema),
      v.maxLength(50),
    ),
    Action: v.literal('UntagMFADevice'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUntagMFADeviceHandler = defineHandler({
  query: v.object({ Action: v.literal('UntagMFADevice'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUntagOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    OpenIDConnectProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeyTypeSchema),
      v.maxLength(50),
    ),
    Action: v.literal('UntagOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUntagOpenIDConnectProviderHandler = defineHandler({
  query: v.object({
    Action: v.literal('UntagOpenIDConnectProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUntagPolicyHandler = defineHandler({
  query: v.object({
    PolicyArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeyTypeSchema),
      v.maxLength(50),
    ),
    Action: v.literal('UntagPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUntagPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('UntagPolicy'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUntagRoleHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeyTypeSchema),
      v.maxLength(50),
    ),
    Action: v.literal('UntagRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUntagRoleHandler = defineHandler({
  query: v.object({ Action: v.literal('UntagRole'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUntagSAMLProviderHandler = defineHandler({
  query: v.object({
    SAMLProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeyTypeSchema),
      v.maxLength(50),
    ),
    Action: v.literal('UntagSAMLProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUntagSAMLProviderHandler = defineHandler({
  query: v.object({ Action: v.literal('UntagSAMLProvider'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUntagServerCertificateHandler = defineHandler({
  query: v.object({
    ServerCertificateName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeyTypeSchema),
      v.maxLength(50),
    ),
    Action: v.literal('UntagServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUntagServerCertificateHandler = defineHandler({
  query: v.object({
    Action: v.literal('UntagServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUntagUserHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeyTypeSchema),
      v.maxLength(50),
    ),
    Action: v.literal('UntagUser'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUntagUserHandler = defineHandler({
  query: v.object({ Action: v.literal('UntagUser'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateAccessKeyHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    AccessKeyId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(16), v.maxCodePoints(128)),
    Status: v.picklist(['Active', 'Inactive']),
    Action: v.literal('UpdateAccessKey'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateAccessKeyHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateAccessKey'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateAccountPasswordPolicyHandler = defineHandler({
  query: v.object({
    MinimumPasswordLength: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 6, maximum: 128 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(6),
        v.maxValue(128),
      ),
    ),
    RequireSymbols: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    RequireNumbers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    RequireUppercaseCharacters: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    RequireLowercaseCharacters: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    AllowUsersToChangePassword: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    MaxPasswordAge: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1095 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1095),
      ),
    ),
    PasswordReusePrevention: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 24 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(24),
      ),
    ),
    HardExpiry: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('UpdateAccountPasswordPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateAccountPasswordPolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateAccountPasswordPolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateAssumeRolePolicyHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    PolicyDocument: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(131072),
    ),
    Action: v.literal('UpdateAssumeRolePolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateAssumeRolePolicyHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateAssumeRolePolicy'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateGroupHandler = defineHandler({
  query: v.object({
    GroupName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    NewPath: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    NewGroupName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    Action: v.literal('UpdateGroup'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateGroup'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateLoginProfileHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Password: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    ),
    PasswordResetRequired: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('UpdateLoginProfile'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateLoginProfileHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateLoginProfile'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateOpenIDConnectProviderThumbprintHandler = defineHandler({
  query: v.object({
    OpenIDConnectProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    ThumbprintList: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ThumbprintTypeSchema),
      ),
      v.description('Contains a list of thumbprints of identity provider server certificates.'),
    ),
    Action: v.literal('UpdateOpenIDConnectProviderThumbprint'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateOpenIDConnectProviderThumbprintHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateOpenIDConnectProviderThumbprint'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateRoleHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Description: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
        v.maxCodePoints(1000),
      ),
    ),
    MaxSessionDuration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 3600, maximum: 43200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(3600),
        v.maxValue(43200),
      ),
    ),
    Action: v.literal('UpdateRole'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateRoleHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateRole'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateRoleDescriptionHandler = defineHandler({
  query: v.object({
    RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    Description: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
      v.maxCodePoints(1000),
    ),
    Action: v.literal('UpdateRoleDescription'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateRoleDescriptionHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateRoleDescription'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateSAMLProviderHandler = defineHandler({
  query: v.object({
    SAMLMetadataDocument: v.pipe(v.string(), v.minCodePoints(1000), v.maxCodePoints(10000000)),
    SAMLProviderArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      ),
    ),
    Action: v.literal('UpdateSAMLProvider'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateSAMLProviderHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateSAMLProvider'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateSSHPublicKeyHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    SSHPublicKeyId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(20), v.maxCodePoints(128)),
    Status: v.picklist(['Active', 'Inactive']),
    Action: v.literal('UpdateSSHPublicKey'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateSSHPublicKeyHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateSSHPublicKey'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateServerCertificateHandler = defineHandler({
  query: v.object({
    ServerCertificateName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    NewPath: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    NewServerCertificateName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    Action: v.literal('UpdateServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateServerCertificateHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateServiceSpecificCredentialHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    ServiceSpecificCredentialId: v.pipe(
      v.string(),
      v.regex(/[\w]+/),
      v.minCodePoints(20),
      v.maxCodePoints(128),
    ),
    Status: v.picklist(['Active', 'Inactive']),
    Action: v.literal('UpdateServiceSpecificCredential'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateServiceSpecificCredentialHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateServiceSpecificCredential'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateSigningCertificateHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    CertificateId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(24), v.maxCodePoints(128)),
    Status: v.picklist(['Active', 'Inactive']),
    Action: v.literal('UpdateSigningCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateSigningCertificateHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateSigningCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateUserHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    NewPath: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    NewUserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    ),
    Action: v.literal('UpdateUser'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateUserHandler = defineHandler({
  query: v.object({ Action: v.literal('UpdateUser'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUploadSSHPublicKeyHandler = defineHandler({
  query: v.object({
    UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    SSHPublicKeyBody: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(16384),
    ),
    Action: v.literal('UploadSSHPublicKey'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUploadSSHPublicKeyHandler = defineHandler({
  query: v.object({ Action: v.literal('UploadSSHPublicKey'), Version: v.literal('2010-05-08') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUploadServerCertificateHandler = defineHandler({
  query: v.object({
    Path: v.optional(
      v.pipe(
        v.string(),
        v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    ),
    ServerCertificateName: v.pipe(
      v.string(),
      v.regex(/[\w+=,.@-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    CertificateBody: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(16384),
    ),
    PrivateKey: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(16384),
    ),
    CertificateChain: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
        v.minCodePoints(1),
        v.maxCodePoints(2097152),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.maxLength(50),
      ),
    ),
    Action: v.literal('UploadServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUploadServerCertificateHandler = defineHandler({
  query: v.object({
    Action: v.literal('UploadServerCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUploadSigningCertificateHandler = defineHandler({
  query: v.object({
    UserName: v.optional(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
    ),
    CertificateBody: v.pipe(
      v.string(),
      v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
      v.minCodePoints(1),
      v.maxCodePoints(16384),
    ),
    Action: v.literal('UploadSigningCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUploadSigningCertificateHandler = defineHandler({
  query: v.object({
    Action: v.literal('UploadSigningCertificate'),
    Version: v.literal('2010-05-08'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
