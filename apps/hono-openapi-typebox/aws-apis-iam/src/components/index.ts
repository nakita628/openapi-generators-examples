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

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const NoSuchEntityExceptionSchema = Type.Any({ ref: 'NoSuchEntityException' })

export type NoSuchEntityException = Static<typeof NoSuchEntityExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ServiceFailureExceptionSchema = Type.Any({ ref: 'ServiceFailureException' })

export type ServiceFailureException = Static<typeof ServiceFailureExceptionSchema>

export const EntityAlreadyExistsExceptionSchema = Type.Any({ ref: 'EntityAlreadyExistsException' })

export type EntityAlreadyExistsException = Static<typeof EntityAlreadyExistsExceptionSchema>

export const UnmodifiableEntityExceptionSchema = Type.Any({ ref: 'UnmodifiableEntityException' })

export type UnmodifiableEntityException = Static<typeof UnmodifiableEntityExceptionSchema>

export const PolicyNotAttachableExceptionSchema = Type.Any({ ref: 'PolicyNotAttachableException' })

export type PolicyNotAttachableException = Static<typeof PolicyNotAttachableExceptionSchema>

export const InvalidUserTypeExceptionSchema = Type.Any({ ref: 'InvalidUserTypeException' })

export type InvalidUserTypeException = Static<typeof InvalidUserTypeExceptionSchema>

export const EntityTemporarilyUnmodifiableExceptionSchema = Type.Any({
  ref: 'EntityTemporarilyUnmodifiableException',
})

export type EntityTemporarilyUnmodifiableException = Static<
  typeof EntityTemporarilyUnmodifiableExceptionSchema
>

export const PasswordPolicyViolationExceptionSchema = Type.Any({
  ref: 'PasswordPolicyViolationException',
})

export type PasswordPolicyViolationException = Static<typeof PasswordPolicyViolationExceptionSchema>

export const UserNameTypeSchema = Type.String({
  ref: 'userNameType',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 64,
})

export type UserNameType = Static<typeof UserNameTypeSchema>

export const AccessKeyIdTypeSchema = Type.String({
  ref: 'accessKeyIdType',
  pattern: '[\\w]+',
  minLength: 16,
  maxLength: 128,
})

export type AccessKeyIdType = Static<typeof AccessKeyIdTypeSchema>

export const StatusTypeSchema = Type.Union([Type.Literal('Active'), Type.Literal('Inactive')], {
  ref: 'statusType',
})

export type StatusType = Static<typeof StatusTypeSchema>

export const AccessKeySecretTypeSchema = Type.String({ ref: 'accessKeySecretType' })

export type AccessKeySecretType = Static<typeof AccessKeySecretTypeSchema>

export const DateTypeSchema = Type.String({ ref: 'dateType', format: 'date-time' })

export type DateType = Static<typeof DateTypeSchema>

export const AccessKeySchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({ description: 'The name of the IAM user that the access key is associated with.' }),
    ]),
    AccessKeyId: Type.Intersect([
      AccessKeyIdTypeSchema,
      Type.Any({ description: 'The ID for this access key.' }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({
        description:
          'The status of the access key. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not. ',
      }),
    ]),
    SecretAccessKey: Type.Intersect([
      AccessKeySecretTypeSchema,
      Type.Any({ description: 'The secret key used to sign requests.' }),
    ]),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the access key was created.' }),
      ]),
    ),
  },
  {
    ref: 'AccessKey',
    description:
      '<p>Contains information about an Amazon Web Services access key.</p> <p> This data type is used as a response element in the <a>CreateAccessKey</a> and <a>ListAccessKeys</a> operations. </p> <note> <p>The <code>SecretAccessKey</code> value is returned only in response to <a>CreateAccessKey</a>. You can get a secret access key only when you first create an access key; you cannot recover the secret access key later. If you lose a secret access key, you must create a new access key.</p> </note>',
  },
)

export type AccessKey = Static<typeof AccessKeySchema>

export const CreateAccessKeyResponseSchema = Type.Object(
  {
    AccessKey: Type.Intersect([
      AccessKeySchema,
      Type.Any({ description: 'A structure with details about the access key.' }),
    ]),
  },
  {
    ref: 'CreateAccessKeyResponse',
    description: 'Contains the response to a successful <a>CreateAccessKey</a> request. ',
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
  },
)

export type CreateAccessKeyResponse = Static<typeof CreateAccessKeyResponseSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const PathTypeSchema = Type.String({
  ref: 'pathType',
  pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
  minLength: 1,
  maxLength: 512,
})

export type PathType = Static<typeof PathTypeSchema>

export const GroupNameTypeSchema = Type.String({
  ref: 'groupNameType',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type GroupNameType = Static<typeof GroupNameTypeSchema>

export const IdTypeSchema = Type.String({
  ref: 'idType',
  pattern: '[\\w]+',
  minLength: 16,
  maxLength: 128,
})

export type IdType = Static<typeof IdTypeSchema>

export const ArnTypeSchema = Type.String({
  ref: 'arnType',
  minLength: 20,
  maxLength: 2048,
  description:
    '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
})

export type ArnType = Static<typeof ArnTypeSchema>

export const GroupSchema = Type.Object(
  {
    Path: Type.Intersect([
      PathTypeSchema,
      Type.Any({
        description:
          'The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({ description: 'The friendly name that identifies the group.' }),
    ]),
    GroupId: Type.Intersect([
      IdTypeSchema,
      Type.Any({
        description:
          ' The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    Arn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) specifying the group. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    CreateDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the group was created.',
      }),
    ]),
  },
  {
    ref: 'Group',
    description:
      '<p>Contains information about an IAM group entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateGroup</a> </p> </li> <li> <p> <a>GetGroup</a> </p> </li> <li> <p> <a>ListGroups</a> </p> </li> </ul>',
  },
)

export type Group = Static<typeof GroupSchema>

export const CreateGroupResponseSchema = Type.Object(
  {
    Group: Type.Intersect([
      GroupSchema,
      Type.Any({ description: 'A structure containing details about the new group.' }),
    ]),
  },
  {
    ref: 'CreateGroupResponse',
    description: 'Contains the response to a successful <a>CreateGroup</a> request. ',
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
  },
)

export type CreateGroupResponse = Static<typeof CreateGroupResponseSchema>

export const InstanceProfileNameTypeSchema = Type.String({
  ref: 'instanceProfileNameType',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type InstanceProfileNameType = Static<typeof InstanceProfileNameTypeSchema>

export const RoleNameTypeSchema = Type.String({
  ref: 'roleNameType',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 64,
})

export type RoleNameType = Static<typeof RoleNameTypeSchema>

export const PolicyDocumentTypeSchema = Type.String({
  ref: 'policyDocumentType',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 131072,
})

export type PolicyDocumentType = Static<typeof PolicyDocumentTypeSchema>

export const RoleDescriptionTypeSchema = Type.String({
  ref: 'roleDescriptionType',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*',
  maxLength: 1000,
})

export type RoleDescriptionType = Static<typeof RoleDescriptionTypeSchema>

export const RoleMaxSessionDurationTypeSchema = Type.Integer({
  ref: 'roleMaxSessionDurationType',
  minimum: 3600,
  maximum: 43200,
})

export type RoleMaxSessionDurationType = Static<typeof RoleMaxSessionDurationTypeSchema>

export const PermissionsBoundaryAttachmentTypeSchema = Type.Literal('PermissionsBoundaryPolicy', {
  ref: 'PermissionsBoundaryAttachmentType',
})

export type PermissionsBoundaryAttachmentType = Static<
  typeof PermissionsBoundaryAttachmentTypeSchema
>

export const AttachedPermissionsBoundarySchema = Type.Object(
  {
    PermissionsBoundaryType: Type.Optional(
      Type.Intersect([
        PermissionsBoundaryAttachmentTypeSchema,
        Type.Any({
          description:
            ' The permissions boundary usage type that indicates what type of IAM resource is used as the permissions boundary for an entity. This data type can only have a value of <code>Policy</code>.',
        }),
      ]),
    ),
    PermissionsBoundaryArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            ' The ARN of the policy used to set the permissions boundary for the user or role.',
        }),
      ]),
    ),
  },
  {
    ref: 'AttachedPermissionsBoundary',
    description:
      '<p>Contains information about an attached permissions boundary.</p> <p>An attached permissions boundary is a managed policy that has been attached to a user or role to set the permissions boundary.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
  },
)

export type AttachedPermissionsBoundary = Static<typeof AttachedPermissionsBoundarySchema>

export const TagKeyTypeSchema = Type.String({
  ref: 'tagKeyType',
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+',
  minLength: 1,
  maxLength: 128,
})

export type TagKeyType = Static<typeof TagKeyTypeSchema>

export const TagValueTypeSchema = Type.String({
  ref: 'tagValueType',
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 0,
  maxLength: 256,
})

export type TagValueType = Static<typeof TagValueTypeSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeyTypeSchema,
      Type.Any({
        description:
          'The key name that can be used to look up or retrieve the associated value. For example, <code>Department</code> or <code>Cost Center</code> are common choices.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueTypeSchema,
      Type.Any({
        description:
          '<p>The value associated with this tag. For example, tags with a key name of <code>Department</code> could have values such as <code>Human Resources</code>, <code>Accounting</code>, and <code>Support</code>. Tags with a key name of <code>Cost Center</code> might have values that consist of the number associated with the different cost centers in your company. Typically, many resources have tags with the same key name but with different values.</p> <note> <p>Amazon Web Services always interprets the tag <code>Value</code> as a single string. If you need to store an array, you can store comma-separated values in the string. However, you must interpret the value in your code.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A structure that represents user-provided metadata that can be associated with an IAM resource. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListTypeSchema = Type.Array(TagSchema, { ref: 'tagListType', maxItems: 50 })

export type TagListType = Static<typeof TagListTypeSchema>

export const StringTypeSchema = Type.String({ ref: 'stringType' })

export type StringType = Static<typeof StringTypeSchema>

export const RoleLastUsedSchema = Type.Object(
  {
    LastUsedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a> that the role was last used.</p> <p>This field is null if the role has not been used within the IAM tracking period. For more information about the tracking period, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM User Guide</i>. </p>',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The name of the Amazon Web Services Region in which the role was last used.',
        }),
      ]),
    ),
  },
  {
    ref: 'RoleLastUsed',
    description:
      '<p>Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM user Guide</i>.</p> <p>This data type is returned as a response element in the <a>GetRole</a> and <a>GetAccountAuthorizationDetails</a> operations.</p>',
  },
)

export type RoleLastUsed = Static<typeof RoleLastUsedSchema>

export const RoleSchema = Type.Object(
  {
    Path: Type.Intersect([
      PathTypeSchema,
      Type.Any({
        description:
          ' The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({ description: 'The friendly name that identifies the role.' }),
    ]),
    RoleId: Type.Intersect([
      IdTypeSchema,
      Type.Any({
        description:
          ' The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    Arn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) specifying the role. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i> guide. ',
      }),
    ]),
    CreateDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the role was created.',
      }),
    ]),
    AssumeRolePolicyDocument: Type.Optional(
      Type.Intersect([
        PolicyDocumentTypeSchema,
        Type.Any({
          description: 'The policy that grants an entity permission to assume the role.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RoleDescriptionTypeSchema,
        Type.Any({ description: 'A description of the role that you provide.' }),
      ]),
    ),
    MaxSessionDuration: Type.Optional(
      Type.Intersect([
        RoleMaxSessionDurationTypeSchema,
        Type.Any({
          description:
            'The maximum session duration (in seconds) for the specified role. Anyone who uses the CLI, or API to assume the role can specify the duration using the optional <code>DurationSeconds</code> API parameter or <code>duration-seconds</code> CLI parameter.',
        }),
      ]),
    ),
    PermissionsBoundary: Type.Optional(
      Type.Intersect([
        AttachedPermissionsBoundarySchema,
        Type.Any({
          description:
            '<p>The ARN of the policy used to set the permissions boundary for the role.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
    RoleLastUsed: Type.Optional(
      Type.Intersect([
        RoleLastUsedSchema,
        Type.Any({
          description:
            'Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM user Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Role',
    description:
      'Contains information about an IAM role. This structure is returned as a response element in several API operations that interact with roles.',
  },
)

export type Role = Static<typeof RoleSchema>

export const RoleListTypeSchema = Type.Array(RoleSchema, {
  ref: 'roleListType',
  description:
    '<p>Contains a list of IAM roles.</p> <p>This data type is used as a response element in the <a>ListRoles</a> operation.</p>',
})

export type RoleListType = Static<typeof RoleListTypeSchema>

export const InstanceProfileSchema = Type.Object(
  {
    Path: Type.Intersect([
      PathTypeSchema,
      Type.Any({
        description:
          ' The path to the instance profile. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    InstanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({ description: 'The name identifying the instance profile.' }),
    ]),
    InstanceProfileId: Type.Intersect([
      IdTypeSchema,
      Type.Any({
        description:
          ' The stable and unique string identifying the instance profile. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    Arn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) specifying the instance profile. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    CreateDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({ description: 'The date when the instance profile was created.' }),
    ]),
    Roles: Type.Intersect([
      RoleListTypeSchema,
      Type.Any({ description: 'The role associated with the instance profile.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceProfile',
    description:
      '<p>Contains information about an instance profile.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateInstanceProfile</a> </p> </li> <li> <p> <a>GetInstanceProfile</a> </p> </li> <li> <p> <a>ListInstanceProfiles</a> </p> </li> <li> <p> <a>ListInstanceProfilesForRole</a> </p> </li> </ul>',
  },
)

export type InstanceProfile = Static<typeof InstanceProfileSchema>

export const CreateInstanceProfileResponseSchema = Type.Object(
  {
    InstanceProfile: Type.Intersect([
      InstanceProfileSchema,
      Type.Any({ description: 'A structure containing details about the new instance profile.' }),
    ]),
  },
  {
    ref: 'CreateInstanceProfileResponse',
    description: 'Contains the response to a successful <a>CreateInstanceProfile</a> request. ',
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
  },
)

export type CreateInstanceProfileResponse = Static<typeof CreateInstanceProfileResponseSchema>

export const BooleanTypeSchema = Type.Boolean({ ref: 'booleanType' })

export type BooleanType = Static<typeof BooleanTypeSchema>

export const LoginProfileSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          'The name of the user, which can be used for signing in to the Amazon Web Services Management Console.',
      }),
    ]),
    CreateDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({ description: 'The date when the password for the user was created.' }),
    ]),
    PasswordResetRequired: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether the user is required to set a new password on next sign-in.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoginProfile',
    description:
      '<p>Contains the user name and password create date for a user.</p> <p> This data type is used as a response element in the <a>CreateLoginProfile</a> and <a>GetLoginProfile</a> operations. </p>',
  },
)

export type LoginProfile = Static<typeof LoginProfileSchema>

export const CreateLoginProfileResponseSchema = Type.Object(
  {
    LoginProfile: Type.Intersect([
      LoginProfileSchema,
      Type.Any({ description: 'A structure containing the user name and password create date.' }),
    ]),
  },
  {
    ref: 'CreateLoginProfileResponse',
    description: 'Contains the response to a successful <a>CreateLoginProfile</a> request. ',
    examples: [
      {
        LoginProfile: {
          CreateDate: '2015-03-10T20:55:40.274Z',
          PasswordResetRequired: true,
          UserName: 'Bob',
        },
      },
    ],
  },
)

export type CreateLoginProfileResponse = Static<typeof CreateLoginProfileResponseSchema>

export const CreateOpenIDConnectProviderResponseSchema = Type.Object(
  {
    OpenIDConnectProviderArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the new IAM OpenID Connect provider that is created. For more information, see <a>OpenIDConnectProviderListEntry</a>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the new IAM OIDC provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateOpenIDConnectProviderResponse',
    description:
      'Contains the response to a successful <a>CreateOpenIDConnectProvider</a> request. ',
    examples: [
      { OpenIDConnectProviderArn: 'arn:aws:iam::123456789012:oidc-provider/server.example.com' },
    ],
  },
)

export type CreateOpenIDConnectProviderResponse = Static<
  typeof CreateOpenIDConnectProviderResponseSchema
>

export const ClientIDTypeSchema = Type.String({ ref: 'clientIDType', minLength: 1, maxLength: 255 })

export type ClientIDType = Static<typeof ClientIDTypeSchema>

export const ThumbprintTypeSchema = Type.String({
  ref: 'thumbprintType',
  minLength: 40,
  maxLength: 40,
  description:
    "<p>Contains a thumbprint for an identity provider's server certificate.</p> <p>The identity provider's server certificate thumbprint is the hex-encoded SHA-1 hash value of the self-signed X.509 certificate. This thumbprint is used by the domain where the OpenID Connect provider makes its keys available. The thumbprint is always a 40-character string.</p>",
})

export type ThumbprintType = Static<typeof ThumbprintTypeSchema>

export const PolicyNameTypeSchema = Type.String({
  ref: 'policyNameType',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type PolicyNameType = Static<typeof PolicyNameTypeSchema>

export const PolicyPathTypeSchema = Type.String({
  ref: 'policyPathType',
  pattern: '((/[A-Za-z0-9\\.,\\+@=_-]+)*)/',
  minLength: 1,
  maxLength: 512,
})

export type PolicyPathType = Static<typeof PolicyPathTypeSchema>

export const PolicyVersionIdTypeSchema = Type.String({
  ref: 'policyVersionIdType',
  pattern: 'v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?',
})

export type PolicyVersionIdType = Static<typeof PolicyVersionIdTypeSchema>

export const AttachmentCountTypeSchema = Type.Integer({ ref: 'attachmentCountType' })

export type AttachmentCountType = Static<typeof AttachmentCountTypeSchema>

export const PolicyDescriptionTypeSchema = Type.String({
  ref: 'policyDescriptionType',
  maxLength: 1000,
})

export type PolicyDescriptionType = Static<typeof PolicyDescriptionTypeSchema>

export const PolicySchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([
        PolicyNameTypeSchema,
        Type.Any({ description: 'The friendly name (not ARN) identifying the policy.' }),
      ]),
    ),
    PolicyId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            '<p>The stable and unique string identifying the policy.</p> <p>For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(ArnTypeSchema),
    Path: Type.Optional(
      Type.Intersect([
        PolicyPathTypeSchema,
        Type.Any({
          description:
            '<p>The path to the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    DefaultVersionId: Type.Optional(
      Type.Intersect([
        PolicyVersionIdTypeSchema,
        Type.Any({
          description:
            'The identifier for the version of the policy that is set as the default version.',
        }),
      ]),
    ),
    AttachmentCount: Type.Optional(
      Type.Intersect([
        AttachmentCountTypeSchema,
        Type.Any({
          description:
            'The number of entities (users, groups, and roles) that the policy is attached to.',
        }),
      ]),
    ),
    PermissionsBoundaryUsageCount: Type.Optional(
      Type.Intersect([
        AttachmentCountTypeSchema,
        Type.Any({
          description:
            '<p>The number of entities (users and roles) for which the policy is used to set the permissions boundary. </p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    IsAttachable: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether the policy can be attached to an IAM user, group, or role.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PolicyDescriptionTypeSchema,
        Type.Any({
          description:
            '<p>A friendly description of the policy.</p> <p>This element is included in the response to the <a>GetPolicy</a> operation. It is not included in the response to the <a>ListPolicies</a> operation. </p>',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was created.',
        }),
      ]),
    ),
    UpdateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was last updated.</p> <p>When a policy has only one version, this field contains the date and time when the policy was created. When a policy has more than one version, this field contains the date and time when the most recent policy version was created.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the instance profile. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Policy',
    description:
      '<p>Contains information about a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicy</a>, <a>GetPolicy</a>, and <a>ListPolicies</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export type Policy = Static<typeof PolicySchema>

export const CreatePolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'A structure containing details about the new policy.' }),
      ]),
    ),
  },
  {
    ref: 'CreatePolicyResponse',
    description: 'Contains the response to a successful <a>CreatePolicy</a> request. ',
  },
)

export type CreatePolicyResponse = Static<typeof CreatePolicyResponseSchema>

export const MalformedPolicyDocumentExceptionSchema = Type.Any({
  ref: 'MalformedPolicyDocumentException',
})

export type MalformedPolicyDocumentException = Static<typeof MalformedPolicyDocumentExceptionSchema>

export const PolicyVersionSchema = Type.Object(
  {
    Document: Type.Optional(
      Type.Intersect([
        PolicyDocumentTypeSchema,
        Type.Any({
          description:
            '<p>The policy document.</p> <p>The policy document is returned in the response to the <a>GetPolicyVersion</a> and <a>GetAccountAuthorizationDetails</a> operations. It is not returned in the response to the <a>CreatePolicyVersion</a> or <a>ListPolicyVersions</a> operations. </p> <p>The policy document returned in this structure is URL-encoded compliant with <a href="https://tools.ietf.org/html/rfc3986">RFC 3986</a>. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the <code>decode</code> method of the <code>java.net.URLDecoder</code> utility class in the Java SDK. Other languages and SDKs provide similar functionality.</p>',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        PolicyVersionIdTypeSchema,
        Type.Any({
          description:
            '<p>The identifier for the policy version.</p> <p>Policy version identifiers always begin with <code>v</code> (always lowercase). When a policy is created, the first policy version is <code>v1</code>. </p>',
        }),
      ]),
    ),
    IsDefaultVersion: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "Specifies whether the policy version is set as the policy's default version.",
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy version was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyVersion',
    description:
      '<p>Contains information about a version of a managed policy.</p> <p>This data type is used as a response element in the <a>CreatePolicyVersion</a>, <a>GetPolicyVersion</a>, <a>ListPolicyVersions</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export type PolicyVersion = Static<typeof PolicyVersionSchema>

export const CreatePolicyVersionResponseSchema = Type.Object(
  {
    PolicyVersion: Type.Optional(
      Type.Intersect([
        PolicyVersionSchema,
        Type.Any({ description: 'A structure containing details about the new policy version.' }),
      ]),
    ),
  },
  {
    ref: 'CreatePolicyVersionResponse',
    description: 'Contains the response to a successful <a>CreatePolicyVersion</a> request. ',
  },
)

export type CreatePolicyVersionResponse = Static<typeof CreatePolicyVersionResponseSchema>

export const CreateRoleResponseSchema = Type.Object(
  {
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({ description: 'A structure containing details about the new role.' }),
    ]),
  },
  {
    ref: 'CreateRoleResponse',
    description: 'Contains the response to a successful <a>CreateRole</a> request. ',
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
  },
)

export type CreateRoleResponse = Static<typeof CreateRoleResponseSchema>

export const CreateSAMLProviderResponseSchema = Type.Object(
  {
    SAMLProviderArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the new SAML provider resource in IAM.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the new IAM SAML provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateSAMLProviderResponse',
    description: 'Contains the response to a successful <a>CreateSAMLProvider</a> request. ',
  },
)

export type CreateSAMLProviderResponse = Static<typeof CreateSAMLProviderResponseSchema>

export const CreateServiceLinkedRoleResponseSchema = Type.Object(
  {
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description: 'A <a>Role</a> object that contains details about the newly created role.',
        }),
      ]),
    ),
  },
  { ref: 'CreateServiceLinkedRoleResponse' },
)

export type CreateServiceLinkedRoleResponse = Static<typeof CreateServiceLinkedRoleResponseSchema>

export const ServiceNameSchema = Type.String({ ref: 'serviceName' })

export type ServiceName = Static<typeof ServiceNameSchema>

export const ServiceUserNameSchema = Type.String({
  ref: 'serviceUserName',
  pattern: '[\\w+=,.@-]+',
  minLength: 17,
  maxLength: 200,
})

export type ServiceUserName = Static<typeof ServiceUserNameSchema>

export const ServicePasswordSchema = Type.String({ ref: 'servicePassword' })

export type ServicePassword = Static<typeof ServicePasswordSchema>

export const ServiceSpecificCredentialIdSchema = Type.String({
  ref: 'serviceSpecificCredentialId',
  pattern: '[\\w]+',
  minLength: 20,
  maxLength: 128,
})

export type ServiceSpecificCredentialId = Static<typeof ServiceSpecificCredentialIdSchema>

export const ServiceSpecificCredentialSchema = Type.Object(
  {
    CreateDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the service-specific credential were created.',
      }),
    ]),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description: 'The name of the service associated with the service-specific credential.',
      }),
    ]),
    ServiceUserName: Type.Intersect([
      ServiceUserNameSchema,
      Type.Any({
        description:
          "The generated user name for the service-specific credential. This value is generated by combining the IAM user's name combined with the ID number of the Amazon Web Services account, as in <code>jane-at-123456789012</code>, for example. This value cannot be configured by the user.",
      }),
    ]),
    ServicePassword: Type.Intersect([
      ServicePasswordSchema,
      Type.Any({ description: 'The generated password for the service-specific credential.' }),
    ]),
    ServiceSpecificCredentialId: Type.Intersect([
      ServiceSpecificCredentialIdSchema,
      Type.Any({ description: 'The unique identifier for the service-specific credential.' }),
    ]),
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description: 'The name of the IAM user associated with the service-specific credential.',
      }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({
        description:
          'The status of the service-specific credential. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
      }),
    ]),
  },
  {
    ref: 'ServiceSpecificCredential',
    description: 'Contains the details of a service-specific credential.',
  },
)

export type ServiceSpecificCredential = Static<typeof ServiceSpecificCredentialSchema>

export const CreateServiceSpecificCredentialResponseSchema = Type.Object(
  {
    ServiceSpecificCredential: Type.Optional(
      Type.Intersect([
        ServiceSpecificCredentialSchema,
        Type.Any({
          description:
            '<p>A structure that contains information about the newly created service-specific credential.</p> <important> <p>This is the only time that the password for this credential set is available. It cannot be recovered later. Instead, you must reset the password with <a>ResetServiceSpecificCredential</a>.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'CreateServiceSpecificCredentialResponse' },
)

export type CreateServiceSpecificCredentialResponse = Static<
  typeof CreateServiceSpecificCredentialResponseSchema
>

export const ServiceNotSupportedExceptionSchema = Type.Any({ ref: 'ServiceNotSupportedException' })

export type ServiceNotSupportedException = Static<typeof ServiceNotSupportedExceptionSchema>

export const UserSchema = Type.Object(
  {
    Path: Type.Intersect([
      PathTypeSchema,
      Type.Any({
        description:
          '<p>The path to the user. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>The ARN of the policy used to set the permissions boundary for the user.</p>',
      }),
    ]),
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({ description: 'The friendly name identifying the user.' }),
    ]),
    UserId: Type.Intersect([
      IdTypeSchema,
      Type.Any({
        description:
          'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
      }),
    ]),
    Arn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the user. For more information about ARNs and how to use ARNs in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    CreateDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user was created.',
      }),
    ]),
    PasswordLastUsed: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user\'s password was last used to sign in to an Amazon Web Services website. For a list of Amazon Web Services websites that capture a user\'s last sign-in time, see the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Credential reports</a> topic in the <i>IAM User Guide</i>. If a password is used more than once in a five-minute span, only the first use is returned in this field. If the field is null (no value), then it indicates that they never signed in with a password. This can be because:</p> <ul> <li> <p>The user never had a password.</p> </li> <li> <p>A password exists but has not been used since IAM started tracking this information on October 20, 2014.</p> </li> </ul> <p>A null value does not mean that the user <i>never</i> had a password. Also, if the user does not currently have a password but had one in the past, then this field contains the date and time the most recent password was used.</p> <p>This value is returned only in the <a>GetUser</a> and <a>ListUsers</a> operations. </p>',
        }),
      ]),
    ),
    PermissionsBoundary: Type.Optional(
      Type.Intersect([
        AttachedPermissionsBoundarySchema,
        Type.Any({
          description:
            'For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are associated with the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'User',
    description:
      '<p>Contains information about an IAM user entity.</p> <p>This data type is used as a response element in the following operations:</p> <ul> <li> <p> <a>CreateUser</a> </p> </li> <li> <p> <a>GetUser</a> </p> </li> <li> <p> <a>ListUsers</a> </p> </li> </ul>',
  },
)

export type User = Static<typeof UserSchema>

export const CreateUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([
        UserSchema,
        Type.Any({ description: 'A structure with details about the new IAM user.' }),
      ]),
    ),
  },
  {
    ref: 'CreateUserResponse',
    description: 'Contains the response to a successful <a>CreateUser</a> request. ',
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
  },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const SerialNumberTypeSchema = Type.String({
  ref: 'serialNumberType',
  pattern: '[\\w+=/:,.@-]+',
  minLength: 9,
  maxLength: 256,
})

export type SerialNumberType = Static<typeof SerialNumberTypeSchema>

export const BootstrapDatumSchema = Type.String({ ref: 'BootstrapDatum' })

export type BootstrapDatum = Static<typeof BootstrapDatumSchema>

export const VirtualMFADeviceSchema = Type.Object(
  {
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({ description: 'The serial number associated with <code>VirtualMFADevice</code>.' }),
    ]),
    Base32StringSeed: Type.Optional(
      Type.Intersect([
        BootstrapDatumSchema,
        Type.Any({
          description:
            ' The base32 seed defined as specified in <a href="https://tools.ietf.org/html/rfc3548.txt">RFC3548</a>. The <code>Base32StringSeed</code> is base32-encoded. ',
        }),
      ]),
    ),
    QRCodePNG: Type.Optional(
      Type.Intersect([
        BootstrapDatumSchema,
        Type.Any({
          description:
            ' A QR code PNG image that encodes <code>otpauth://totp/$virtualMFADeviceName@$AccountName?secret=$Base32String</code> where <code>$virtualMFADeviceName</code> is one of the create call arguments. <code>AccountName</code> is the user name if set (otherwise, the account ID otherwise), and <code>Base32String</code> is the seed in base32 format. The <code>Base32String</code> value is base64-encoded. ',
        }),
      ]),
    ),
    User: Type.Optional(
      Type.Intersect([
        UserSchema,
        Type.Any({ description: 'The IAM user associated with this virtual MFA device.' }),
      ]),
    ),
    EnableDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date and time on which the virtual MFA device was enabled.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the virtual MFA device. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'VirtualMFADevice', description: 'Contains information about a virtual MFA device.' },
)

export type VirtualMFADevice = Static<typeof VirtualMFADeviceSchema>

export const CreateVirtualMFADeviceResponseSchema = Type.Object(
  {
    VirtualMFADevice: Type.Intersect([
      VirtualMFADeviceSchema,
      Type.Any({ description: 'A structure containing details about the new virtual MFA device.' }),
    ]),
  },
  {
    ref: 'CreateVirtualMFADeviceResponse',
    description: 'Contains the response to a successful <a>CreateVirtualMFADevice</a> request. ',
  },
)

export type CreateVirtualMFADeviceResponse = Static<typeof CreateVirtualMFADeviceResponseSchema>

export const DeleteConflictExceptionSchema = Type.Any({ ref: 'DeleteConflictException' })

export type DeleteConflictException = Static<typeof DeleteConflictExceptionSchema>

export const DeletionTaskIdTypeSchema = Type.String({
  ref: 'DeletionTaskIdType',
  minLength: 1,
  maxLength: 1000,
})

export type DeletionTaskIdType = Static<typeof DeletionTaskIdTypeSchema>

export const DeleteServiceLinkedRoleResponseSchema = Type.Object(
  {
    DeletionTaskId: Type.Intersect([
      DeletionTaskIdTypeSchema,
      Type.Any({
        description:
          'The deletion task identifier that you can use to check the status of the deletion. This identifier is returned in the format <code>task/aws-service-role/&lt;service-principal-name&gt;/&lt;role-name&gt;/&lt;task-uuid&gt;</code>.',
      }),
    ]),
  },
  { ref: 'DeleteServiceLinkedRoleResponse' },
)

export type DeleteServiceLinkedRoleResponse = Static<typeof DeleteServiceLinkedRoleResponseSchema>

export const InvalidAuthenticationCodeExceptionSchema = Type.Any({
  ref: 'InvalidAuthenticationCodeException',
})

export type InvalidAuthenticationCodeException = Static<
  typeof InvalidAuthenticationCodeExceptionSchema
>

export const ReportStateTypeSchema = Type.Union(
  [Type.Literal('STARTED'), Type.Literal('INPROGRESS'), Type.Literal('COMPLETE')],
  { ref: 'ReportStateType' },
)

export type ReportStateType = Static<typeof ReportStateTypeSchema>

export const ReportStateDescriptionTypeSchema = Type.String({ ref: 'ReportStateDescriptionType' })

export type ReportStateDescriptionType = Static<typeof ReportStateDescriptionTypeSchema>

export const GenerateCredentialReportResponseSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        ReportStateTypeSchema,
        Type.Any({ description: 'Information about the state of the credential report.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ReportStateDescriptionTypeSchema,
        Type.Any({ description: 'Information about the credential report.' }),
      ]),
    ),
  },
  {
    ref: 'GenerateCredentialReportResponse',
    description: 'Contains the response to a successful <a>GenerateCredentialReport</a> request. ',
  },
)

export type GenerateCredentialReportResponse = Static<typeof GenerateCredentialReportResponseSchema>

export const JobIDTypeSchema = Type.String({ ref: 'jobIDType', minLength: 36, maxLength: 36 })

export type JobIDType = Static<typeof JobIDTypeSchema>

export const GenerateOrganizationsAccessReportResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIDTypeSchema,
        Type.Any({
          description:
            'The job identifier that you can use in the <a>GetOrganizationsAccessReport</a> operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'GenerateOrganizationsAccessReportResponse',
    examples: [{ JobId: 'examplea-1234-b567-cde8-90fg123abcd4' }],
  },
)

export type GenerateOrganizationsAccessReportResponse = Static<
  typeof GenerateOrganizationsAccessReportResponseSchema
>

export const ReportGenerationLimitExceededExceptionSchema = Type.Any({
  ref: 'ReportGenerationLimitExceededException',
})

export type ReportGenerationLimitExceededException = Static<
  typeof ReportGenerationLimitExceededExceptionSchema
>

export const GenerateServiceLastAccessedDetailsResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIDTypeSchema,
        Type.Any({
          description:
            'The <code>JobId</code> that you can use in the <a>GetServiceLastAccessedDetails</a> or <a>GetServiceLastAccessedDetailsWithEntities</a> operations. The <code>JobId</code> returned by <code>GenerateServiceLastAccessedDetail</code> must be used by the same role within a session, or by the same user when used to call <code>GetServiceLastAccessedDetail</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GenerateServiceLastAccessedDetailsResponse',
    examples: [{ JobId: 'examplef-1305-c245-eba4-71fe298bcda7' }],
  },
)

export type GenerateServiceLastAccessedDetailsResponse = Static<
  typeof GenerateServiceLastAccessedDetailsResponseSchema
>

export const ExistingUserNameTypeSchema = Type.String({
  ref: 'existingUserNameType',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type ExistingUserNameType = Static<typeof ExistingUserNameTypeSchema>

export const AccessKeyLastUsedSchema = Type.Object(
  {
    LastUsedDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the access key was most recently used. This field is null in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM began tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul>',
      }),
    ]),
    ServiceName: Type.Intersect([
      StringTypeSchema,
      Type.Any({
        description:
          '<p>The name of the Amazon Web Services service with which this access key was most recently used. The value of this field is "N/A" in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM started tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul>',
      }),
    ]),
    Region: Type.Intersect([
      StringTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Web Services Region where this access key was most recently used. The value for this field is "N/A" in the following situations:</p> <ul> <li> <p>The user does not have an access key.</p> </li> <li> <p>An access key exists but has not been used since IAM began tracking this information.</p> </li> <li> <p>There is no sign-in data associated with the user.</p> </li> </ul> <p>For more information about Amazon Web Services Regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html">Regions and endpoints</a> in the Amazon Web Services General Reference.</p>',
      }),
    ]),
  },
  {
    ref: 'AccessKeyLastUsed',
    description:
      '<p>Contains information about the last time an Amazon Web Services access key was used since IAM began tracking this information on April 22, 2015.</p> <p>This data type is used as a response element in the <a>GetAccessKeyLastUsed</a> operation.</p>',
  },
)

export type AccessKeyLastUsed = Static<typeof AccessKeyLastUsedSchema>

export const GetAccessKeyLastUsedResponseSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description: '<p>The name of the IAM user that owns this access key.</p> <p/>',
        }),
      ]),
    ),
    AccessKeyLastUsed: Type.Optional(
      Type.Intersect([
        AccessKeyLastUsedSchema,
        Type.Any({
          description: 'Contains information about the last time the access key was used.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetAccessKeyLastUsedResponse',
    description:
      'Contains the response to a successful <a>GetAccessKeyLastUsed</a> request. It is also returned as a member of the <a>AccessKeyMetaData</a> structure returned by the <a>ListAccessKeys</a> action.',
  },
)

export type GetAccessKeyLastUsedResponse = Static<typeof GetAccessKeyLastUsedResponseSchema>

export const PolicyDetailSchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([PolicyNameTypeSchema, Type.Any({ description: 'The name of the policy.' })]),
    ),
    PolicyDocument: Type.Optional(
      Type.Intersect([PolicyDocumentTypeSchema, Type.Any({ description: 'The policy document.' })]),
    ),
  },
  {
    ref: 'PolicyDetail',
    description:
      '<p>Contains information about an IAM policy, including the policy document.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>',
  },
)

export type PolicyDetail = Static<typeof PolicyDetailSchema>

export const PolicyDetailListTypeSchema = Type.Array(PolicyDetailSchema, {
  ref: 'policyDetailListType',
})

export type PolicyDetailListType = Static<typeof PolicyDetailListTypeSchema>

export const GroupNameListTypeSchema = Type.Array(GroupNameTypeSchema, { ref: 'groupNameListType' })

export type GroupNameListType = Static<typeof GroupNameListTypeSchema>

export const AttachedPolicySchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([
        PolicyNameTypeSchema,
        Type.Any({ description: 'The friendly name of the attached policy.' }),
      ]),
    ),
    PolicyArn: Type.Optional(ArnTypeSchema),
  },
  {
    ref: 'AttachedPolicy',
    description:
      '<p>Contains information about an attached policy.</p> <p>An attached policy is a managed policy that has been attached to a user, group, or role. This data type is used as a response element in the <a>ListAttachedGroupPolicies</a>, <a>ListAttachedRolePolicies</a>, <a>ListAttachedUserPolicies</a>, and <a>GetAccountAuthorizationDetails</a> operations. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export type AttachedPolicy = Static<typeof AttachedPolicySchema>

export const AttachedPoliciesListTypeSchema = Type.Array(AttachedPolicySchema, {
  ref: 'attachedPoliciesListType',
})

export type AttachedPoliciesListType = Static<typeof AttachedPoliciesListTypeSchema>

export const UserDetailSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            'The path to the user. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({ description: 'The friendly name identifying the user.' }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
    Arn: Type.Optional(ArnTypeSchema),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the user was created.',
        }),
      ]),
    ),
    UserPolicyList: Type.Optional(
      Type.Intersect([
        PolicyDetailListTypeSchema,
        Type.Any({ description: 'A list of the inline policies embedded in the user.' }),
      ]),
    ),
    GroupList: Type.Optional(
      Type.Intersect([
        GroupNameListTypeSchema,
        Type.Any({ description: 'A list of IAM groups that the user is in.' }),
      ]),
    ),
    AttachedManagedPolicies: Type.Optional(
      Type.Intersect([
        AttachedPoliciesListTypeSchema,
        Type.Any({ description: 'A list of the managed policies attached to the user.' }),
      ]),
    ),
    PermissionsBoundary: Type.Optional(
      Type.Intersect([
        AttachedPermissionsBoundarySchema,
        Type.Any({
          description:
            '<p>The ARN of the policy used to set the permissions boundary for the user.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are associated with the user. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UserDetail',
    description:
      "<p>Contains information about an IAM user, including all the user's policies and all the IAM groups the user is in.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  },
)

export type UserDetail = Static<typeof UserDetailSchema>

export const UserDetailListTypeSchema = Type.Array(UserDetailSchema, { ref: 'userDetailListType' })

export type UserDetailListType = Static<typeof UserDetailListTypeSchema>

export const GroupDetailSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            'The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameTypeSchema,
        Type.Any({ description: 'The friendly name that identifies the group.' }),
      ]),
    ),
    GroupId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            'The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
    Arn: Type.Optional(ArnTypeSchema),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the group was created.',
        }),
      ]),
    ),
    GroupPolicyList: Type.Optional(
      Type.Intersect([
        PolicyDetailListTypeSchema,
        Type.Any({ description: 'A list of the inline policies embedded in the group.' }),
      ]),
    ),
    AttachedManagedPolicies: Type.Optional(
      Type.Intersect([
        AttachedPoliciesListTypeSchema,
        Type.Any({ description: 'A list of the managed policies attached to the group.' }),
      ]),
    ),
  },
  {
    ref: 'GroupDetail',
    description:
      "<p>Contains information about an IAM group, including all of the group's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  },
)

export type GroupDetail = Static<typeof GroupDetailSchema>

export const GroupDetailListTypeSchema = Type.Array(GroupDetailSchema, {
  ref: 'groupDetailListType',
})

export type GroupDetailListType = Static<typeof GroupDetailListTypeSchema>

export const InstanceProfileListTypeSchema = Type.Array(InstanceProfileSchema, {
  ref: 'instanceProfileListType',
  description: 'Contains a list of instance profiles.',
})

export type InstanceProfileListType = Static<typeof InstanceProfileListTypeSchema>

export const RoleDetailSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            'The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
    RoleName: Type.Optional(
      Type.Intersect([
        RoleNameTypeSchema,
        Type.Any({ description: 'The friendly name that identifies the role.' }),
      ]),
    ),
    RoleId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            'The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
    Arn: Type.Optional(ArnTypeSchema),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the role was created.',
        }),
      ]),
    ),
    AssumeRolePolicyDocument: Type.Optional(
      Type.Intersect([
        PolicyDocumentTypeSchema,
        Type.Any({ description: 'The trust policy that grants permission to assume the role.' }),
      ]),
    ),
    InstanceProfileList: Type.Optional(
      Type.Intersect([
        InstanceProfileListTypeSchema,
        Type.Any({ description: 'A list of instance profiles that contain this role.' }),
      ]),
    ),
    RolePolicyList: Type.Optional(
      Type.Intersect([
        PolicyDetailListTypeSchema,
        Type.Any({
          description:
            "A list of inline policies embedded in the role. These policies are the role's access (permissions) policies.",
        }),
      ]),
    ),
    AttachedManagedPolicies: Type.Optional(
      Type.Intersect([
        AttachedPoliciesListTypeSchema,
        Type.Any({
          description:
            "A list of managed policies attached to the role. These policies are the role's access (permissions) policies.",
        }),
      ]),
    ),
    PermissionsBoundary: Type.Optional(
      Type.Intersect([
        AttachedPermissionsBoundarySchema,
        Type.Any({
          description:
            '<p>The ARN of the policy used to set the permissions boundary for the role.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the role. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
    RoleLastUsed: Type.Optional(
      Type.Intersect([
        RoleLastUsedSchema,
        Type.Any({
          description:
            'Contains information about the last time that an IAM role was used. This includes the date and time and the Region in which the role was last used. Activity is only reported for the trailing 400 days. This period can be shorter if your Region began supporting these features within the last year. The role might have been used more than 400 days ago. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#access-advisor_tracking-period">Regions where data is tracked</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RoleDetail',
    description:
      "<p>Contains information about an IAM role, including all of the role's policies.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p>",
  },
)

export type RoleDetail = Static<typeof RoleDetailSchema>

export const RoleDetailListTypeSchema = Type.Array(RoleDetailSchema, { ref: 'roleDetailListType' })

export type RoleDetailListType = Static<typeof RoleDetailListTypeSchema>

export const PolicyDocumentVersionListTypeSchema = Type.Array(PolicyVersionSchema, {
  ref: 'policyDocumentVersionListType',
})

export type PolicyDocumentVersionListType = Static<typeof PolicyDocumentVersionListTypeSchema>

export const ManagedPolicyDetailSchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([
        PolicyNameTypeSchema,
        Type.Any({ description: 'The friendly name (not ARN) identifying the policy.' }),
      ]),
    ),
    PolicyId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            '<p>The stable and unique string identifying the policy.</p> <p>For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(ArnTypeSchema),
    Path: Type.Optional(
      Type.Intersect([
        PolicyPathTypeSchema,
        Type.Any({
          description:
            '<p>The path to the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    DefaultVersionId: Type.Optional(
      Type.Intersect([
        PolicyVersionIdTypeSchema,
        Type.Any({
          description:
            '<p>The identifier for the version of the policy that is set as the default (operative) version.</p> <p>For more information about policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>. </p>',
        }),
      ]),
    ),
    AttachmentCount: Type.Optional(
      Type.Intersect([
        AttachmentCountTypeSchema,
        Type.Any({
          description:
            'The number of principal entities (users, groups, and roles) that the policy is attached to.',
        }),
      ]),
    ),
    PermissionsBoundaryUsageCount: Type.Optional(
      Type.Intersect([
        AttachmentCountTypeSchema,
        Type.Any({
          description:
            '<p>The number of entities (users and roles) for which the policy is used as the permissions boundary. </p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    IsAttachable: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether the policy can be attached to an IAM user, group, or role.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PolicyDescriptionTypeSchema,
        Type.Any({ description: 'A friendly description of the policy.' }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was created.',
        }),
      ]),
    ),
    UpdateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the policy was last updated.</p> <p>When a policy has only one version, this field contains the date and time when the policy was created. When a policy has more than one version, this field contains the date and time when the most recent policy version was created.</p>',
        }),
      ]),
    ),
    PolicyVersionList: Type.Optional(
      Type.Intersect([
        PolicyDocumentVersionListTypeSchema,
        Type.Any({
          description: 'A list containing information about the versions of the policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedPolicyDetail',
    description:
      '<p>Contains information about a managed policy, including the policy\'s ARN, versions, and the number of principal entities (users, groups, and roles) that the policy is attached to.</p> <p>This data type is used as a response element in the <a>GetAccountAuthorizationDetails</a> operation.</p> <p>For more information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export type ManagedPolicyDetail = Static<typeof ManagedPolicyDetailSchema>

export const ManagedPolicyDetailListTypeSchema = Type.Array(ManagedPolicyDetailSchema, {
  ref: 'ManagedPolicyDetailListType',
})

export type ManagedPolicyDetailListType = Static<typeof ManagedPolicyDetailListTypeSchema>

export const ResponseMarkerTypeSchema = Type.String({ ref: 'responseMarkerType' })

export type ResponseMarkerType = Static<typeof ResponseMarkerTypeSchema>

export const GetAccountAuthorizationDetailsResponseSchema = Type.Object(
  {
    UserDetailList: Type.Optional(
      Type.Intersect([
        UserDetailListTypeSchema,
        Type.Any({ description: 'A list containing information about IAM users.' }),
      ]),
    ),
    GroupDetailList: Type.Optional(
      Type.Intersect([
        GroupDetailListTypeSchema,
        Type.Any({ description: 'A list containing information about IAM groups.' }),
      ]),
    ),
    RoleDetailList: Type.Optional(
      Type.Intersect([
        RoleDetailListTypeSchema,
        Type.Any({ description: 'A list containing information about IAM roles.' }),
      ]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        ManagedPolicyDetailListTypeSchema,
        Type.Any({ description: 'A list containing information about managed policies.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetAccountAuthorizationDetailsResponse',
    description:
      'Contains the response to a successful <a>GetAccountAuthorizationDetails</a> request. ',
  },
)

export type GetAccountAuthorizationDetailsResponse = Static<
  typeof GetAccountAuthorizationDetailsResponseSchema
>

export const EntityTypeSchema = Type.Union(
  [
    Type.Literal('User'),
    Type.Literal('Role'),
    Type.Literal('Group'),
    Type.Literal('LocalManagedPolicy'),
    Type.Literal('AWSManagedPolicy'),
  ],
  { ref: 'EntityType' },
)

export type EntityType = Static<typeof EntityTypeSchema>

export const MinimumPasswordLengthTypeSchema = Type.Integer({
  ref: 'minimumPasswordLengthType',
  minimum: 6,
  maximum: 128,
})

export type MinimumPasswordLengthType = Static<typeof MinimumPasswordLengthTypeSchema>

export const MaxPasswordAgeTypeSchema = Type.Integer({
  ref: 'maxPasswordAgeType',
  minimum: 1,
  maximum: 1095,
})

export type MaxPasswordAgeType = Static<typeof MaxPasswordAgeTypeSchema>

export const PasswordReusePreventionTypeSchema = Type.Integer({
  ref: 'passwordReusePreventionType',
  minimum: 1,
  maximum: 24,
})

export type PasswordReusePreventionType = Static<typeof PasswordReusePreventionTypeSchema>

export const BooleanObjectTypeSchema = Type.Boolean({ ref: 'booleanObjectType' })

export type BooleanObjectType = Static<typeof BooleanObjectTypeSchema>

export const PasswordPolicySchema = Type.Object(
  {
    MinimumPasswordLength: Type.Optional(
      Type.Intersect([
        MinimumPasswordLengthTypeSchema,
        Type.Any({ description: 'Minimum length to require for IAM user passwords.' }),
      ]),
    ),
    RequireSymbols: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "<p>Specifies whether IAM user passwords must contain at least one of the following symbols:</p> <p>! @ # $ % ^ &amp; * ( ) _ + - = [ ] { } | '</p>",
        }),
      ]),
    ),
    RequireNumbers: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether IAM user passwords must contain at least one numeric character (0 to 9).',
        }),
      ]),
    ),
    RequireUppercaseCharacters: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether IAM user passwords must contain at least one uppercase character (A to Z).',
        }),
      ]),
    ),
    RequireLowercaseCharacters: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether IAM user passwords must contain at least one lowercase character (a to z).',
        }),
      ]),
    ),
    AllowUsersToChangePassword: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether IAM users are allowed to change their own password. Gives IAM users permissions to <code>iam:ChangePassword</code> for only their user and to the <code>iam:GetAccountPasswordPolicy</code> action. This option does not attach a permissions policy to each user, rather the permissions are applied at the account-level for all users by IAM.',
        }),
      ]),
    ),
    ExpirePasswords: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Indicates whether passwords in the account expire. Returns true if <code>MaxPasswordAge</code> contains a value greater than 0. Returns false if MaxPasswordAge is 0 or not present.',
        }),
      ]),
    ),
    MaxPasswordAge: Type.Optional(
      Type.Intersect([
        MaxPasswordAgeTypeSchema,
        Type.Any({ description: 'The number of days that an IAM user password is valid.' }),
      ]),
    ),
    PasswordReusePrevention: Type.Optional(
      Type.Intersect([
        PasswordReusePreventionTypeSchema,
        Type.Any({
          description:
            'Specifies the number of previous passwords that IAM users are prevented from reusing.',
        }),
      ]),
    ),
    HardExpiry: Type.Optional(
      Type.Intersect([
        BooleanObjectTypeSchema,
        Type.Any({
          description:
            'Specifies whether IAM users are prevented from setting a new password via the Amazon Web Services Management Console after their password has expired. The IAM user cannot access the console until an administrator resets the password. IAM users with <code>iam:ChangePassword</code> permission and active access keys can reset their own expired console password using the CLI or API.',
        }),
      ]),
    ),
  },
  {
    ref: 'PasswordPolicy',
    description:
      '<p>Contains information about the account password policy.</p> <p> This data type is used as a response element in the <a>GetAccountPasswordPolicy</a> operation. </p>',
  },
)

export type PasswordPolicy = Static<typeof PasswordPolicySchema>

export const GetAccountPasswordPolicyResponseSchema = Type.Object(
  {
    PasswordPolicy: Type.Intersect([
      PasswordPolicySchema,
      Type.Any({
        description: "A structure that contains details about the account's password policy.",
      }),
    ]),
  },
  {
    ref: 'GetAccountPasswordPolicyResponse',
    description: 'Contains the response to a successful <a>GetAccountPasswordPolicy</a> request. ',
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
  },
)

export type GetAccountPasswordPolicyResponse = Static<typeof GetAccountPasswordPolicyResponseSchema>

export const SummaryValueTypeSchema = Type.Integer({ ref: 'summaryValueType' })

export type SummaryValueType = Static<typeof SummaryValueTypeSchema>

export const SummaryMapTypeSchema = Type.Record(Type.String(), SummaryValueTypeSchema, {
  ref: 'summaryMapType',
})

export type SummaryMapType = Static<typeof SummaryMapTypeSchema>

export const GetAccountSummaryResponseSchema = Type.Object(
  {
    SummaryMap: Type.Optional(
      Type.Intersect([
        SummaryMapTypeSchema,
        Type.Any({
          description:
            'A set of key–value pairs containing information about IAM entity usage and IAM quotas.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetAccountSummaryResponse',
    description: 'Contains the response to a successful <a>GetAccountSummary</a> request. ',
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
  },
)

export type GetAccountSummaryResponse = Static<typeof GetAccountSummaryResponseSchema>

export const ContextKeyNameTypeSchema = Type.String({
  ref: 'ContextKeyNameType',
  minLength: 5,
  maxLength: 256,
})

export type ContextKeyNameType = Static<typeof ContextKeyNameTypeSchema>

export const ContextKeyNamesResultListTypeSchema = Type.Array(ContextKeyNameTypeSchema, {
  ref: 'ContextKeyNamesResultListType',
})

export type ContextKeyNamesResultListType = Static<typeof ContextKeyNamesResultListTypeSchema>

export const GetContextKeysForPolicyResponseSchema = Type.Object(
  {
    ContextKeyNames: Type.Optional(
      Type.Intersect([
        ContextKeyNamesResultListTypeSchema,
        Type.Any({
          description: 'The list of context keys that are referenced in the input policies.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetContextKeysForPolicyResponse',
    description:
      'Contains the response to a successful <a>GetContextKeysForPrincipalPolicy</a> or <a>GetContextKeysForCustomPolicy</a> request. ',
  },
)

export type GetContextKeysForPolicyResponse = Static<typeof GetContextKeysForPolicyResponseSchema>

export const ReportContentTypeSchema = Type.String({ ref: 'ReportContentType' })

export type ReportContentType = Static<typeof ReportContentTypeSchema>

export const ReportFormatTypeSchema = Type.Literal('text/csv', { ref: 'ReportFormatType' })

export type ReportFormatType = Static<typeof ReportFormatTypeSchema>

export const GetCredentialReportResponseSchema = Type.Object(
  {
    Content: Type.Optional(
      Type.Intersect([
        ReportContentTypeSchema,
        Type.Any({ description: 'Contains the credential report. The report is Base64-encoded.' }),
      ]),
    ),
    ReportFormat: Type.Optional(
      Type.Intersect([
        ReportFormatTypeSchema,
        Type.Any({ description: 'The format (MIME type) of the credential report.' }),
      ]),
    ),
    GeneratedTime: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            ' The date and time when the credential report was created, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetCredentialReportResponse',
    description: 'Contains the response to a successful <a>GetCredentialReport</a> request. ',
  },
)

export type GetCredentialReportResponse = Static<typeof GetCredentialReportResponseSchema>

export const CredentialReportNotPresentExceptionSchema = Type.Any({
  ref: 'CredentialReportNotPresentException',
})

export type CredentialReportNotPresentException = Static<
  typeof CredentialReportNotPresentExceptionSchema
>

export const CredentialReportExpiredExceptionSchema = Type.Any({
  ref: 'CredentialReportExpiredException',
})

export type CredentialReportExpiredException = Static<typeof CredentialReportExpiredExceptionSchema>

export const CredentialReportNotReadyExceptionSchema = Type.Any({
  ref: 'CredentialReportNotReadyException',
})

export type CredentialReportNotReadyException = Static<
  typeof CredentialReportNotReadyExceptionSchema
>

export const UserListTypeSchema = Type.Array(UserSchema, {
  ref: 'userListType',
  description:
    '<p>Contains a list of users.</p> <p>This data type is used as a response element in the <a>GetGroup</a> and <a>ListUsers</a> operations. </p>',
})

export type UserListType = Static<typeof UserListTypeSchema>

export const GetGroupResponseSchema = Type.Object(
  {
    Group: Type.Intersect([
      GroupSchema,
      Type.Any({ description: 'A structure that contains details about the group.' }),
    ]),
    Users: Type.Intersect([
      UserListTypeSchema,
      Type.Any({ description: 'A list of users in the group.' }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetGroupResponse',
    description: 'Contains the response to a successful <a>GetGroup</a> request. ',
  },
)

export type GetGroupResponse = Static<typeof GetGroupResponseSchema>

export const GetGroupPolicyResponseSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({ description: 'The group the policy is associated with.' }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({ description: 'The name of the policy.' }),
    ]),
    PolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
      }),
    ]),
  },
  {
    ref: 'GetGroupPolicyResponse',
    description: 'Contains the response to a successful <a>GetGroupPolicy</a> request. ',
  },
)

export type GetGroupPolicyResponse = Static<typeof GetGroupPolicyResponseSchema>

export const GetInstanceProfileResponseSchema = Type.Object(
  {
    InstanceProfile: Type.Intersect([
      InstanceProfileSchema,
      Type.Any({ description: 'A structure containing details about the instance profile.' }),
    ]),
  },
  {
    ref: 'GetInstanceProfileResponse',
    description: 'Contains the response to a successful <a>GetInstanceProfile</a> request. ',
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
  },
)

export type GetInstanceProfileResponse = Static<typeof GetInstanceProfileResponseSchema>

export const GetLoginProfileResponseSchema = Type.Object(
  {
    LoginProfile: Type.Intersect([
      LoginProfileSchema,
      Type.Any({
        description:
          'A structure containing the user name and the profile creation date for the user.',
      }),
    ]),
  },
  {
    ref: 'GetLoginProfileResponse',
    description: 'Contains the response to a successful <a>GetLoginProfile</a> request. ',
    examples: [{ LoginProfile: { CreateDate: '2012-09-21T23:03:39Z', UserName: 'Anika' } }],
  },
)

export type GetLoginProfileResponse = Static<typeof GetLoginProfileResponseSchema>

export const CertificationValueTypeSchema = Type.String({
  ref: 'CertificationValueType',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 32,
})

export type CertificationValueType = Static<typeof CertificationValueTypeSchema>

export const CertificationMapTypeSchema = Type.Record(Type.String(), CertificationValueTypeSchema, {
  ref: 'CertificationMapType',
})

export type CertificationMapType = Static<typeof CertificationMapTypeSchema>

export const GetMFADeviceResponseSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({ description: 'The friendly name identifying the user.' }),
      ]),
    ),
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          'Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO security key <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html">ARNs</a>.',
      }),
    ]),
    EnableDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: "The date that a specified user's MFA device was first enabled." }),
      ]),
    ),
    Certifications: Type.Optional(
      Type.Intersect([
        CertificationMapTypeSchema,
        Type.Any({
          description:
            'The certifications of a specified user\'s MFA device. We currently provide FIPS-140-2, FIPS-140-3, and FIDO certification levels obtained from <a href="https://fidoalliance.org/metadata/"> FIDO Alliance Metadata Service (MDS)</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetMFADeviceResponse' },
)

export type GetMFADeviceResponse = Static<typeof GetMFADeviceResponseSchema>

export const OpenIDConnectProviderUrlTypeSchema = Type.String({
  ref: 'OpenIDConnectProviderUrlType',
  minLength: 1,
  maxLength: 255,
  description: 'Contains a URL that specifies the endpoint for an OpenID Connect provider.',
})

export type OpenIDConnectProviderUrlType = Static<typeof OpenIDConnectProviderUrlTypeSchema>

export const ClientIDListTypeSchema = Type.Array(ClientIDTypeSchema, { ref: 'clientIDListType' })

export type ClientIDListType = Static<typeof ClientIDListTypeSchema>

export const ThumbprintListTypeSchema = Type.Array(ThumbprintTypeSchema, {
  ref: 'thumbprintListType',
  description: 'Contains a list of thumbprints of identity provider server certificates.',
})

export type ThumbprintListType = Static<typeof ThumbprintListTypeSchema>

export const GetOpenIDConnectProviderResponseSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        OpenIDConnectProviderUrlTypeSchema,
        Type.Any({
          description:
            'The URL that the IAM OIDC provider resource object is associated with. For more information, see <a>CreateOpenIDConnectProvider</a>.',
        }),
      ]),
    ),
    ClientIDList: Type.Optional(
      Type.Intersect([
        ClientIDListTypeSchema,
        Type.Any({
          description:
            'A list of client IDs (also known as audiences) that are associated with the specified IAM OIDC provider resource object. For more information, see <a>CreateOpenIDConnectProvider</a>.',
        }),
      ]),
    ),
    ThumbprintList: Type.Optional(
      Type.Intersect([
        ThumbprintListTypeSchema,
        Type.Any({
          description:
            'A list of certificate thumbprints that are associated with the specified IAM OIDC provider resource object. For more information, see <a>CreateOpenIDConnectProvider</a>. ',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time when the IAM OIDC provider resource object was created in the Amazon Web Services account.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the specified IAM OIDC provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetOpenIDConnectProviderResponse',
    description: 'Contains the response to a successful <a>GetOpenIDConnectProvider</a> request. ',
  },
)

export type GetOpenIDConnectProviderResponse = Static<typeof GetOpenIDConnectProviderResponseSchema>

export const JobStatusTypeSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED'), Type.Literal('FAILED')],
  { ref: 'jobStatusType' },
)

export type JobStatusType = Static<typeof JobStatusTypeSchema>

export const IntegerTypeSchema = Type.Integer({ ref: 'integerType' })

export type IntegerType = Static<typeof IntegerTypeSchema>

export const ServiceNameTypeSchema = Type.String({ ref: 'serviceNameType' })

export type ServiceNameType = Static<typeof ServiceNameTypeSchema>

export const ServiceNamespaceTypeSchema = Type.String({
  ref: 'serviceNamespaceType',
  pattern: '[\\w-]*',
  minLength: 1,
  maxLength: 64,
})

export type ServiceNamespaceType = Static<typeof ServiceNamespaceTypeSchema>

export const OrganizationsEntityPathTypeSchema = Type.String({
  ref: 'organizationsEntityPathType',
  pattern: '^o-[0-9a-z]{10,32}\\/r-[0-9a-z]{4,32}[0-9a-z-\\/]*',
  minLength: 19,
  maxLength: 427,
})

export type OrganizationsEntityPathType = Static<typeof OrganizationsEntityPathTypeSchema>

export const AccessDetailSchema = Type.Object(
  {
    ServiceName: Type.Intersect([
      ServiceNameTypeSchema,
      Type.Any({ description: 'The name of the service in which access was attempted.' }),
    ]),
    ServiceNamespace: Type.Intersect([
      ServiceNamespaceTypeSchema,
      Type.Any({
        description:
          '<p>The namespace of the service in which access was attempted.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    Region: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            '<p>The Region where the last service access attempt occurred.</p> <p>This field is null if no principals in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
    EntityPath: Type.Optional(
      Type.Intersect([
        OrganizationsEntityPathTypeSchema,
        Type.Any({
          description:
            '<p>The path of the Organizations entity (root, organizational unit, or account) from which an authenticated principal last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no principals (IAM users, IAM roles, or root user) in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
    LastAuthenticatedTime: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated principal most recently attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no principals in the reported Organizations entity attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
    TotalAuthenticatedEntities: Type.Optional(
      Type.Intersect([
        IntegerTypeSchema,
        Type.Any({
          description:
            'The number of accounts with authenticated principals (root user, IAM users, and IAM roles) that attempted to access the service in the tracking period.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccessDetail',
    description:
      '<p>An object that contains details about when a principal in the reported Organizations entity last attempted to access an Amazon Web Services service. A principal can be an IAM user, an IAM role, or the Amazon Web Services account root user within the reported Organizations entity.</p> <p>This data type is a response element in the <a>GetOrganizationsAccessReport</a> operation.</p>',
  },
)

export type AccessDetail = Static<typeof AccessDetailSchema>

export const AccessDetailsSchema = Type.Array(AccessDetailSchema, { ref: 'AccessDetails' })

export type AccessDetails = Static<typeof AccessDetailsSchema>

export const MarkerTypeSchema = Type.String({
  ref: 'markerType',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 320,
})

export type MarkerType = Static<typeof MarkerTypeSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    Message: Type.Intersect([
      StringTypeSchema,
      Type.Any({ description: 'Detailed information about the reason that the operation failed.' }),
    ]),
    Code: Type.Intersect([
      StringTypeSchema,
      Type.Any({ description: 'The error code associated with the operation failure.' }),
    ]),
  },
  {
    ref: 'ErrorDetails',
    description:
      '<p>Contains information about the reason that the operation failed.</p> <p>This data type is used as a response element in the <a>GetOrganizationsAccessReport</a>, <a>GetServiceLastAccessedDetails</a>, and <a>GetServiceLastAccessedDetailsWithEntities</a> operations.</p>',
  },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const GetOrganizationsAccessReportResponseSchema = Type.Object(
  {
    JobStatus: Type.Intersect([
      JobStatusTypeSchema,
      Type.Any({ description: 'The status of the job.' }),
    ]),
    JobCreationDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
      }),
    ]),
    JobCompletionDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
        }),
      ]),
    ),
    NumberOfServicesAccessible: Type.Optional(
      Type.Intersect([
        IntegerTypeSchema,
        Type.Any({
          description:
            'The number of services that the applicable SCPs allow account principals to access.',
        }),
      ]),
    ),
    NumberOfServicesNotAccessed: Type.Optional(
      Type.Intersect([
        IntegerTypeSchema,
        Type.Any({
          description:
            'The number of services that account principals are allowed but did not attempt to access.',
        }),
      ]),
    ),
    AccessDetails: Type.Optional(
      Type.Intersect([
        AccessDetailsSchema,
        Type.Any({
          description:
            'An object that contains details about the most recent attempt to access the service.',
        }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
    ErrorDetails: Type.Optional(ErrorDetailsSchema),
  },
  {
    ref: 'GetOrganizationsAccessReportResponse',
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
  },
)

export type GetOrganizationsAccessReportResponse = Static<
  typeof GetOrganizationsAccessReportResponseSchema
>

export const GetPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'A structure containing details about the policy.' }),
      ]),
    ),
  },
  {
    ref: 'GetPolicyResponse',
    description: 'Contains the response to a successful <a>GetPolicy</a> request. ',
  },
)

export type GetPolicyResponse = Static<typeof GetPolicyResponseSchema>

export const GetPolicyVersionResponseSchema = Type.Object(
  {
    PolicyVersion: Type.Optional(
      Type.Intersect([
        PolicyVersionSchema,
        Type.Any({ description: 'A structure containing details about the policy version.' }),
      ]),
    ),
  },
  {
    ref: 'GetPolicyVersionResponse',
    description: 'Contains the response to a successful <a>GetPolicyVersion</a> request. ',
  },
)

export type GetPolicyVersionResponse = Static<typeof GetPolicyVersionResponseSchema>

export const GetRoleResponseSchema = Type.Object(
  {
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({ description: 'A structure containing details about the IAM role.' }),
    ]),
  },
  {
    ref: 'GetRoleResponse',
    description: 'Contains the response to a successful <a>GetRole</a> request. ',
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
  },
)

export type GetRoleResponse = Static<typeof GetRoleResponseSchema>

export const GetRolePolicyResponseSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({ description: 'The role the policy is associated with.' }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({ description: 'The name of the policy.' }),
    ]),
    PolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
      }),
    ]),
  },
  {
    ref: 'GetRolePolicyResponse',
    description: 'Contains the response to a successful <a>GetRolePolicy</a> request. ',
  },
)

export type GetRolePolicyResponse = Static<typeof GetRolePolicyResponseSchema>

export const SAMLMetadataDocumentTypeSchema = Type.String({
  ref: 'SAMLMetadataDocumentType',
  minLength: 1000,
  maxLength: 10000000,
})

export type SAMLMetadataDocumentType = Static<typeof SAMLMetadataDocumentTypeSchema>

export const GetSAMLProviderResponseSchema = Type.Object(
  {
    SAMLMetadataDocument: Type.Optional(
      Type.Intersect([
        SAMLMetadataDocumentTypeSchema,
        Type.Any({
          description:
            'The XML metadata document that includes information about an identity provider.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date and time when the SAML provider was created.' }),
      ]),
    ),
    ValidUntil: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The expiration date and time for the SAML provider.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the specified IAM SAML provider. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetSAMLProviderResponse',
    description: 'Contains the response to a successful <a>GetSAMLProvider</a> request. ',
  },
)

export type GetSAMLProviderResponse = Static<typeof GetSAMLProviderResponseSchema>

export const PublicKeyIdTypeSchema = Type.String({
  ref: 'publicKeyIdType',
  pattern: '[\\w]+',
  minLength: 20,
  maxLength: 128,
})

export type PublicKeyIdType = Static<typeof PublicKeyIdTypeSchema>

export const PublicKeyFingerprintTypeSchema = Type.String({
  ref: 'publicKeyFingerprintType',
  pattern: '[:\\w]+',
  minLength: 48,
  maxLength: 48,
})

export type PublicKeyFingerprintType = Static<typeof PublicKeyFingerprintTypeSchema>

export const PublicKeyMaterialTypeSchema = Type.String({
  ref: 'publicKeyMaterialType',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 16384,
})

export type PublicKeyMaterialType = Static<typeof PublicKeyMaterialTypeSchema>

export const SSHPublicKeySchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({ description: 'The name of the IAM user associated with the SSH public key.' }),
    ]),
    SSHPublicKeyId: Type.Intersect([
      PublicKeyIdTypeSchema,
      Type.Any({ description: 'The unique identifier for the SSH public key.' }),
    ]),
    Fingerprint: Type.Intersect([
      PublicKeyFingerprintTypeSchema,
      Type.Any({ description: 'The MD5 message digest of the SSH public key.' }),
    ]),
    SSHPublicKeyBody: Type.Intersect([
      PublicKeyMaterialTypeSchema,
      Type.Any({ description: 'The SSH public key.' }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({
        description:
          'The status of the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
      }),
    ]),
    UploadDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the SSH public key was uploaded.',
        }),
      ]),
    ),
  },
  {
    ref: 'SSHPublicKey',
    description:
      '<p>Contains information about an SSH public key.</p> <p>This data type is used as a response element in the <a>GetSSHPublicKey</a> and <a>UploadSSHPublicKey</a> operations. </p>',
  },
)

export type SSHPublicKey = Static<typeof SSHPublicKeySchema>

export const GetSSHPublicKeyResponseSchema = Type.Object(
  {
    SSHPublicKey: Type.Optional(
      Type.Intersect([
        SSHPublicKeySchema,
        Type.Any({ description: 'A structure containing details about the SSH public key.' }),
      ]),
    ),
  },
  {
    ref: 'GetSSHPublicKeyResponse',
    description: 'Contains the response to a successful <a>GetSSHPublicKey</a> request.',
  },
)

export type GetSSHPublicKeyResponse = Static<typeof GetSSHPublicKeyResponseSchema>

export const UnrecognizedPublicKeyEncodingExceptionSchema = Type.Any({
  ref: 'UnrecognizedPublicKeyEncodingException',
})

export type UnrecognizedPublicKeyEncodingException = Static<
  typeof UnrecognizedPublicKeyEncodingExceptionSchema
>

export const ServerCertificateNameTypeSchema = Type.String({
  ref: 'serverCertificateNameType',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type ServerCertificateNameType = Static<typeof ServerCertificateNameTypeSchema>

export const ServerCertificateMetadataSchema = Type.Object(
  {
    Path: Type.Intersect([
      PathTypeSchema,
      Type.Any({
        description:
          ' The path to the server certificate. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    ServerCertificateName: Type.Intersect([
      ServerCertificateNameTypeSchema,
      Type.Any({ description: 'The name that identifies the server certificate.' }),
    ]),
    ServerCertificateId: Type.Intersect([
      IdTypeSchema,
      Type.Any({
        description:
          ' The stable and unique string identifying the server certificate. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    Arn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) specifying the server certificate. For more information about ARNs and how to use them in policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
      }),
    ]),
    UploadDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the server certificate was uploaded.' }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date on which the certificate is set to expire.' }),
      ]),
    ),
  },
  {
    ref: 'ServerCertificateMetadata',
    description:
      '<p>Contains information about a server certificate without its certificate body, certificate chain, and private key.</p> <p> This data type is used as a response element in the <a>UploadServerCertificate</a> and <a>ListServerCertificates</a> operations. </p>',
  },
)

export type ServerCertificateMetadata = Static<typeof ServerCertificateMetadataSchema>

export const CertificateBodyTypeSchema = Type.String({
  ref: 'certificateBodyType',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 16384,
})

export type CertificateBodyType = Static<typeof CertificateBodyTypeSchema>

export const CertificateChainTypeSchema = Type.String({
  ref: 'certificateChainType',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 2097152,
})

export type CertificateChainType = Static<typeof CertificateChainTypeSchema>

export const ServerCertificateSchema = Type.Object(
  {
    ServerCertificateMetadata: Type.Intersect([
      ServerCertificateMetadataSchema,
      Type.Any({
        description:
          'The meta information of the server certificate, such as its name, path, ID, and ARN.',
      }),
    ]),
    CertificateBody: Type.Intersect([
      CertificateBodyTypeSchema,
      Type.Any({ description: 'The contents of the public key certificate.' }),
    ]),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainTypeSchema,
        Type.Any({ description: 'The contents of the public key certificate chain.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the server certificate. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerCertificate',
    description:
      '<p>Contains information about a server certificate.</p> <p> This data type is used as a response element in the <a>GetServerCertificate</a> operation. </p>',
  },
)

export type ServerCertificate = Static<typeof ServerCertificateSchema>

export const GetServerCertificateResponseSchema = Type.Object(
  {
    ServerCertificate: Type.Intersect([
      ServerCertificateSchema,
      Type.Any({ description: 'A structure containing details about the server certificate.' }),
    ]),
  },
  {
    ref: 'GetServerCertificateResponse',
    description: 'Contains the response to a successful <a>GetServerCertificate</a> request. ',
  },
)

export type GetServerCertificateResponse = Static<typeof GetServerCertificateResponseSchema>

export const AccessAdvisorUsageGranularityTypeSchema = Type.Union(
  [Type.Literal('SERVICE_LEVEL'), Type.Literal('ACTION_LEVEL')],
  { ref: 'AccessAdvisorUsageGranularityType' },
)

export type AccessAdvisorUsageGranularityType = Static<
  typeof AccessAdvisorUsageGranularityTypeSchema
>

export const TrackedActionLastAccessedSchema = Type.Object(
  {
    ActionName: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'The name of the tracked action to which access was attempted. Tracked actions are actions that report activity to IAM.',
        }),
      ]),
    ),
    LastAccessedEntity: Type.Optional(ArnTypeSchema),
    LastAccessedTime: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated entity most recently attempted to access the tracked service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
    LastAccessedRegion: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            '<p>The Region from which the authenticated entity (user or role) last attempted to access the tracked action. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'TrackedActionLastAccessed',
    description:
      '<p>Contains details about the most recent attempt to access an action within the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
  },
)

export type TrackedActionLastAccessed = Static<typeof TrackedActionLastAccessedSchema>

export const TrackedActionsLastAccessedSchema = Type.Array(TrackedActionLastAccessedSchema, {
  ref: 'TrackedActionsLastAccessed',
})

export type TrackedActionsLastAccessed = Static<typeof TrackedActionsLastAccessedSchema>

export const ServiceLastAccessedSchema = Type.Object(
  {
    ServiceName: Type.Intersect([
      ServiceNameTypeSchema,
      Type.Any({ description: 'The name of the service in which access was attempted.' }),
    ]),
    LastAuthenticated: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when an authenticated entity most recently attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
    ServiceNamespace: Type.Intersect([
      ServiceNamespaceTypeSchema,
      Type.Any({
        description:
          '<p>The namespace of the service in which access was attempted.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    LastAuthenticatedEntity: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            '<p>The ARN of the authenticated entity (user or role) that last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
    LastAuthenticatedRegion: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            '<p>The Region from which the authenticated entity (user or role) last attempted to access the service. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
    TotalAuthenticatedEntities: Type.Optional(
      Type.Intersect([
        IntegerTypeSchema,
        Type.Any({
          description:
            '<p>The total number of authenticated principals (root user, IAM users, or IAM roles) that have attempted to access the service.</p> <p>This field is null if no principals attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
    TrackedActionsLastAccessed: Type.Optional(
      Type.Intersect([
        TrackedActionsLastAccessedSchema,
        Type.Any({
          description:
            '<p>An object that contains details about the most recent attempt to access a tracked action within the service.</p> <p>This field is null if there no tracked actions or if the principal did not use the tracked actions within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>. This field is also null if the report was generated at the service level and not the action level. For more information, see the <code>Granularity</code> field in <a>GenerateServiceLastAccessedDetails</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceLastAccessed',
    description:
      '<p>Contains details about the most recent attempt to access the service.</p> <p>This data type is used as a response element in the <a>GetServiceLastAccessedDetails</a> operation.</p>',
  },
)

export type ServiceLastAccessed = Static<typeof ServiceLastAccessedSchema>

export const ServicesLastAccessedSchema = Type.Array(ServiceLastAccessedSchema, {
  ref: 'ServicesLastAccessed',
})

export type ServicesLastAccessed = Static<typeof ServicesLastAccessedSchema>

export const GetServiceLastAccessedDetailsResponseSchema = Type.Object(
  {
    JobStatus: Type.Intersect([
      JobStatusTypeSchema,
      Type.Any({ description: 'The status of the job.' }),
    ]),
    JobType: Type.Optional(
      Type.Intersect([
        AccessAdvisorUsageGranularityTypeSchema,
        Type.Any({
          description:
            'The type of job. Service jobs return information about when each service was last accessed. Action jobs also include information about when tracked actions within the service were last accessed.',
        }),
      ]),
    ),
    JobCreationDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
      }),
    ]),
    ServicesLastAccessed: Type.Intersect([
      ServicesLastAccessedSchema,
      Type.Any({
        description:
          ' A <code>ServiceLastAccessed</code> object that contains details about the most recent attempt to access the service.',
      }),
    ]),
    JobCompletionDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ErrorDetailsSchema,
        Type.Any({
          description: 'An object that contains details about the reason the operation failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetServiceLastAccessedDetailsResponse',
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
  },
)

export type GetServiceLastAccessedDetailsResponse = Static<
  typeof GetServiceLastAccessedDetailsResponseSchema
>

export const PolicyOwnerEntityTypeSchema = Type.Union(
  [Type.Literal('USER'), Type.Literal('ROLE'), Type.Literal('GROUP')],
  { ref: 'policyOwnerEntityType' },
)

export type PolicyOwnerEntityType = Static<typeof PolicyOwnerEntityTypeSchema>

export const EntityInfoSchema = Type.Object(
  {
    Arn: ArnTypeSchema,
    Name: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({ description: 'The name of the entity (user or role).' }),
    ]),
    Type: Type.Intersect([
      PolicyOwnerEntityTypeSchema,
      Type.Any({ description: 'The type of entity (user or role).' }),
    ]),
    Id: Type.Intersect([
      IdTypeSchema,
      Type.Any({ description: 'The identifier of the entity (user or role).' }),
    ]),
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            'The path to the entity (user or role). For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityInfo',
    description:
      '<p>Contains details about the specified entity (user or role).</p> <p>This data type is an element of the <a>EntityDetails</a> object.</p>',
  },
)

export type EntityInfo = Static<typeof EntityInfoSchema>

export const EntityDetailsSchema = Type.Object(
  {
    EntityInfo: Type.Intersect([
      EntityInfoSchema,
      Type.Any({
        description:
          'The <code>EntityInfo</code> object that contains details about the entity (user or role).',
      }),
    ]),
    LastAuthenticated: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the authenticated entity last attempted to access Amazon Web Services. Amazon Web Services does not report unauthenticated requests.</p> <p>This field is null if no IAM entities attempted to access the service within the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html#service-last-accessed-reporting-period">tracking period</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityDetails',
    description:
      '<p>An object that contains details about when the IAM entities (users or roles) were last used in an attempt to access the specified Amazon Web Services service.</p> <p>This data type is a response element in the <a>GetServiceLastAccessedDetailsWithEntities</a> operation.</p>',
  },
)

export type EntityDetails = Static<typeof EntityDetailsSchema>

export const EntityDetailsListTypeSchema = Type.Array(EntityDetailsSchema, {
  ref: 'entityDetailsListType',
})

export type EntityDetailsListType = Static<typeof EntityDetailsListTypeSchema>

export const GetServiceLastAccessedDetailsWithEntitiesResponseSchema = Type.Object(
  {
    JobStatus: Type.Intersect([
      JobStatusTypeSchema,
      Type.Any({ description: 'The status of the job.' }),
    ]),
    JobCreationDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the report job was created.',
      }),
    ]),
    JobCompletionDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          '<p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the generated report job was completed or failed.</p> <p>This field is null if the job is still in progress, as indicated by a job status value of <code>IN_PROGRESS</code>.</p>',
      }),
    ]),
    EntityDetailsList: Type.Intersect([
      EntityDetailsListTypeSchema,
      Type.Any({
        description:
          'An <code>EntityDetailsList</code> object that contains details about when an IAM entity (user or role) used group or policy permissions in an attempt to access the specified Amazon Web Services service.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ErrorDetailsSchema,
        Type.Any({
          description: 'An object that contains details about the reason the operation failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetServiceLastAccessedDetailsWithEntitiesResponse',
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
  },
)

export type GetServiceLastAccessedDetailsWithEntitiesResponse = Static<
  typeof GetServiceLastAccessedDetailsWithEntitiesResponseSchema
>

export const DeletionTaskStatusTypeSchema = Type.Union(
  [
    Type.Literal('SUCCEEDED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('NOT_STARTED'),
  ],
  { ref: 'DeletionTaskStatusType' },
)

export type DeletionTaskStatusType = Static<typeof DeletionTaskStatusTypeSchema>

export const ReasonTypeSchema = Type.String({ ref: 'ReasonType', maxLength: 1000 })

export type ReasonType = Static<typeof ReasonTypeSchema>

export const RegionNameTypeSchema = Type.String({
  ref: 'RegionNameType',
  minLength: 1,
  maxLength: 100,
})

export type RegionNameType = Static<typeof RegionNameTypeSchema>

export const ArnListTypeSchema = Type.Array(ArnTypeSchema, { ref: 'ArnListType' })

export type ArnListType = Static<typeof ArnListTypeSchema>

export const RoleUsageTypeSchema = Type.Object(
  {
    Region: Type.Optional(
      Type.Intersect([
        RegionNameTypeSchema,
        Type.Any({
          description: 'The name of the Region where the service-linked role is being used.',
        }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        ArnListTypeSchema,
        Type.Any({
          description: 'The name of the resource that is using the service-linked role.',
        }),
      ]),
    ),
  },
  {
    ref: 'RoleUsageType',
    description:
      '<p>An object that contains details about how a service-linked role is used, if that information is returned by the service.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
  },
)

export type RoleUsageType = Static<typeof RoleUsageTypeSchema>

export const RoleUsageListTypeSchema = Type.Array(RoleUsageTypeSchema, { ref: 'RoleUsageListType' })

export type RoleUsageListType = Static<typeof RoleUsageListTypeSchema>

export const DeletionTaskFailureReasonTypeSchema = Type.Object(
  {
    Reason: Type.Optional(
      Type.Intersect([
        ReasonTypeSchema,
        Type.Any({
          description:
            'A short description of the reason that the service-linked role deletion failed.',
        }),
      ]),
    ),
    RoleUsageList: Type.Optional(
      Type.Intersect([
        RoleUsageListTypeSchema,
        Type.Any({
          description:
            "A list of objects that contains details about the service-linked role deletion failure, if that information is returned by the service. If the service-linked role has active sessions or if any resources that were used by the role have not been deleted from the linked service, the role can't be deleted. This parameter includes a list of the resources that are associated with the role and the Region in which the resources are being used.",
        }),
      ]),
    ),
  },
  {
    ref: 'DeletionTaskFailureReasonType',
    description:
      '<p>The reason that the service-linked role deletion failed.</p> <p>This data type is used as a response element in the <a>GetServiceLinkedRoleDeletionStatus</a> operation.</p>',
  },
)

export type DeletionTaskFailureReasonType = Static<typeof DeletionTaskFailureReasonTypeSchema>

export const GetServiceLinkedRoleDeletionStatusResponseSchema = Type.Object(
  {
    Status: Type.Intersect([
      DeletionTaskStatusTypeSchema,
      Type.Any({ description: 'The status of the deletion.' }),
    ]),
    Reason: Type.Optional(
      Type.Intersect([
        DeletionTaskFailureReasonTypeSchema,
        Type.Any({
          description: 'An object that contains details about the reason the deletion failed.',
        }),
      ]),
    ),
  },
  { ref: 'GetServiceLinkedRoleDeletionStatusResponse' },
)

export type GetServiceLinkedRoleDeletionStatusResponse = Static<
  typeof GetServiceLinkedRoleDeletionStatusResponseSchema
>

export const GetUserResponseSchema = Type.Object(
  {
    User: Type.Intersect([
      UserSchema,
      Type.Any({
        description:
          '<p>A structure containing details about the IAM user.</p> <important> <p>Due to a service issue, password last used data does not include password use from May 3, 2018 22:50 PDT to May 23, 2018 14:08 PDT. This affects <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_finding-unused.html">last sign-in</a> dates shown in the IAM console and password last used dates in the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html">IAM credential report</a>, and returned by this operation. If users signed in during the affected time, the password last used date that is returned is the date the user last signed in before May 3, 2018. For users that signed in after May 23, 2018 14:08 PDT, the returned password last used date is accurate.</p> <p>You can use password last used information to identify unused credentials for deletion. For example, you might delete users who did not sign in to Amazon Web Services in the last 90 days. In cases like this, we recommend that you adjust your evaluation window to include dates after May 23, 2018. Alternatively, if your users use access keys to access Amazon Web Services programmatically you can refer to access key last used information because it is accurate for all dates. </p> </important>',
      }),
    ]),
  },
  {
    ref: 'GetUserResponse',
    description: 'Contains the response to a successful <a>GetUser</a> request. ',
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
  },
)

export type GetUserResponse = Static<typeof GetUserResponseSchema>

export const GetUserPolicyResponseSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({ description: 'The user the policy is associated with.' }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({ description: 'The name of the policy.' }),
    ]),
    PolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The policy document.</p> <p>IAM stores policies in JSON format. However, resources that were created using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p>',
      }),
    ]),
  },
  {
    ref: 'GetUserPolicyResponse',
    description: 'Contains the response to a successful <a>GetUserPolicy</a> request. ',
  },
)

export type GetUserPolicyResponse = Static<typeof GetUserPolicyResponseSchema>

export const AccessKeyMetadataSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({ description: 'The name of the IAM user that the key is associated with.' }),
      ]),
    ),
    AccessKeyId: Type.Optional(
      Type.Intersect([
        AccessKeyIdTypeSchema,
        Type.Any({ description: 'The ID for this access key.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({
          description:
            'The status of the access key. <code>Active</code> means that the key is valid for API calls; <code>Inactive</code> means it is not.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the access key was created.' }),
      ]),
    ),
  },
  {
    ref: 'AccessKeyMetadata',
    description:
      '<p>Contains information about an Amazon Web Services access key, without its secret key.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
  },
)

export type AccessKeyMetadata = Static<typeof AccessKeyMetadataSchema>

export const AccessKeyMetadataListTypeSchema = Type.Array(AccessKeyMetadataSchema, {
  ref: 'accessKeyMetadataListType',
  description:
    '<p>Contains a list of access key metadata.</p> <p>This data type is used as a response element in the <a>ListAccessKeys</a> operation.</p>',
})

export type AccessKeyMetadataListType = Static<typeof AccessKeyMetadataListTypeSchema>

export const ListAccessKeysResponseSchema = Type.Object(
  {
    AccessKeyMetadata: Type.Intersect([
      AccessKeyMetadataListTypeSchema,
      Type.Any({ description: 'A list of objects containing metadata about the access keys.' }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAccessKeysResponse',
    description: 'Contains the response to a successful <a>ListAccessKeys</a> request. ',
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
  },
)

export type ListAccessKeysResponse = Static<typeof ListAccessKeysResponseSchema>

export const AccountAliasTypeSchema = Type.String({
  ref: 'accountAliasType',
  pattern: '^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$',
  minLength: 3,
  maxLength: 63,
})

export type AccountAliasType = Static<typeof AccountAliasTypeSchema>

export const AccountAliasListTypeSchema = Type.Array(AccountAliasTypeSchema, {
  ref: 'accountAliasListType',
})

export type AccountAliasListType = Static<typeof AccountAliasListTypeSchema>

export const ListAccountAliasesResponseSchema = Type.Object(
  {
    AccountAliases: Type.Intersect([
      AccountAliasListTypeSchema,
      Type.Any({
        description:
          'A list of aliases associated with the account. Amazon Web Services supports only one alias per account.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAccountAliasesResponse',
    description: 'Contains the response to a successful <a>ListAccountAliases</a> request. ',
    examples: [{ AccountAliases: ['exmaple-corporation'] }],
  },
)

export type ListAccountAliasesResponse = Static<typeof ListAccountAliasesResponseSchema>

export const ListAttachedGroupPoliciesResponseSchema = Type.Object(
  {
    AttachedPolicies: Type.Optional(
      Type.Intersect([
        AttachedPoliciesListTypeSchema,
        Type.Any({ description: 'A list of the attached policies.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAttachedGroupPoliciesResponse',
    description: 'Contains the response to a successful <a>ListAttachedGroupPolicies</a> request. ',
  },
)

export type ListAttachedGroupPoliciesResponse = Static<
  typeof ListAttachedGroupPoliciesResponseSchema
>

export const ListAttachedRolePoliciesResponseSchema = Type.Object(
  {
    AttachedPolicies: Type.Optional(
      Type.Intersect([
        AttachedPoliciesListTypeSchema,
        Type.Any({ description: 'A list of the attached policies.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAttachedRolePoliciesResponse',
    description: 'Contains the response to a successful <a>ListAttachedRolePolicies</a> request. ',
  },
)

export type ListAttachedRolePoliciesResponse = Static<typeof ListAttachedRolePoliciesResponseSchema>

export const ListAttachedUserPoliciesResponseSchema = Type.Object(
  {
    AttachedPolicies: Type.Optional(
      Type.Intersect([
        AttachedPoliciesListTypeSchema,
        Type.Any({ description: 'A list of the attached policies.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAttachedUserPoliciesResponse',
    description: 'Contains the response to a successful <a>ListAttachedUserPolicies</a> request. ',
  },
)

export type ListAttachedUserPoliciesResponse = Static<typeof ListAttachedUserPoliciesResponseSchema>

export const PolicyGroupSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameTypeSchema,
        Type.Any({ description: 'The name (friendly name, not ARN) identifying the group.' }),
      ]),
    ),
    GroupId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            'The stable and unique string identifying the group. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyGroup',
    description:
      '<p>Contains information about a group that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export type PolicyGroup = Static<typeof PolicyGroupSchema>

export const PolicyGroupListTypeSchema = Type.Array(PolicyGroupSchema, {
  ref: 'PolicyGroupListType',
})

export type PolicyGroupListType = Static<typeof PolicyGroupListTypeSchema>

export const PolicyUserSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({ description: 'The name (friendly name, not ARN) identifying the user.' }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            'The stable and unique string identifying the user. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyUser',
    description:
      '<p>Contains information about a user that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export type PolicyUser = Static<typeof PolicyUserSchema>

export const PolicyUserListTypeSchema = Type.Array(PolicyUserSchema, { ref: 'PolicyUserListType' })

export type PolicyUserListType = Static<typeof PolicyUserListTypeSchema>

export const PolicyRoleSchema = Type.Object(
  {
    RoleName: Type.Optional(
      Type.Intersect([
        RoleNameTypeSchema,
        Type.Any({ description: 'The name (friendly name, not ARN) identifying the role.' }),
      ]),
    ),
    RoleId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            'The stable and unique string identifying the role. For more information about IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyRole',
    description:
      '<p>Contains information about a role that a managed policy is attached to.</p> <p>This data type is used as a response element in the <a>ListEntitiesForPolicy</a> operation. </p> <p>For more information about managed policies, refer to <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>. </p>',
  },
)

export type PolicyRole = Static<typeof PolicyRoleSchema>

export const PolicyRoleListTypeSchema = Type.Array(PolicyRoleSchema, { ref: 'PolicyRoleListType' })

export type PolicyRoleListType = Static<typeof PolicyRoleListTypeSchema>

export const ListEntitiesForPolicyResponseSchema = Type.Object(
  {
    PolicyGroups: Type.Optional(
      Type.Intersect([
        PolicyGroupListTypeSchema,
        Type.Any({ description: 'A list of IAM groups that the policy is attached to.' }),
      ]),
    ),
    PolicyUsers: Type.Optional(
      Type.Intersect([
        PolicyUserListTypeSchema,
        Type.Any({ description: 'A list of IAM users that the policy is attached to.' }),
      ]),
    ),
    PolicyRoles: Type.Optional(
      Type.Intersect([
        PolicyRoleListTypeSchema,
        Type.Any({ description: 'A list of IAM roles that the policy is attached to.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListEntitiesForPolicyResponse',
    description: 'Contains the response to a successful <a>ListEntitiesForPolicy</a> request. ',
  },
)

export type ListEntitiesForPolicyResponse = Static<typeof ListEntitiesForPolicyResponseSchema>

export const PolicyNameListTypeSchema = Type.Array(PolicyNameTypeSchema, {
  ref: 'policyNameListType',
  description:
    '<p>Contains a list of policy names.</p> <p>This data type is used as a response element in the <a>ListPolicies</a> operation.</p>',
})

export type PolicyNameListType = Static<typeof PolicyNameListTypeSchema>

export const ListGroupPoliciesResponseSchema = Type.Object(
  {
    PolicyNames: Type.Intersect([
      PolicyNameListTypeSchema,
      Type.Any({
        description:
          '<p>A list of policy names.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListGroupPoliciesResponse',
    description: 'Contains the response to a successful <a>ListGroupPolicies</a> request. ',
    examples: [{ PolicyNames: ['AdminRoot', 'KeyPolicy'] }],
  },
)

export type ListGroupPoliciesResponse = Static<typeof ListGroupPoliciesResponseSchema>

export const GroupListTypeSchema = Type.Array(GroupSchema, {
  ref: 'groupListType',
  description:
    '<p>Contains a list of IAM groups.</p> <p>This data type is used as a response element in the <a>ListGroups</a> operation.</p>',
})

export type GroupListType = Static<typeof GroupListTypeSchema>

export const ListGroupsResponseSchema = Type.Object(
  {
    Groups: Type.Intersect([GroupListTypeSchema, Type.Any({ description: 'A list of groups.' })]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListGroupsResponse',
    description: 'Contains the response to a successful <a>ListGroups</a> request. ',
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
  },
)

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const ListGroupsForUserResponseSchema = Type.Object(
  {
    Groups: Type.Intersect([GroupListTypeSchema, Type.Any({ description: 'A list of groups.' })]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListGroupsForUserResponse',
    description: 'Contains the response to a successful <a>ListGroupsForUser</a> request. ',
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
  },
)

export type ListGroupsForUserResponse = Static<typeof ListGroupsForUserResponseSchema>

export const ListInstanceProfileTagsResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that are currently attached to the IAM instance profile. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceProfileTagsResponse' },
)

export type ListInstanceProfileTagsResponse = Static<typeof ListInstanceProfileTagsResponseSchema>

export const ListInstanceProfilesResponseSchema = Type.Object(
  {
    InstanceProfiles: Type.Intersect([
      InstanceProfileListTypeSchema,
      Type.Any({ description: 'A list of instance profiles.' }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListInstanceProfilesResponse',
    description: 'Contains the response to a successful <a>ListInstanceProfiles</a> request. ',
  },
)

export type ListInstanceProfilesResponse = Static<typeof ListInstanceProfilesResponseSchema>

export const ListInstanceProfilesForRoleResponseSchema = Type.Object(
  {
    InstanceProfiles: Type.Intersect([
      InstanceProfileListTypeSchema,
      Type.Any({ description: 'A list of instance profiles.' }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListInstanceProfilesForRoleResponse',
    description:
      'Contains the response to a successful <a>ListInstanceProfilesForRole</a> request. ',
  },
)

export type ListInstanceProfilesForRoleResponse = Static<
  typeof ListInstanceProfilesForRoleResponseSchema
>

export const ListMFADeviceTagsResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that are currently attached to the virtual MFA device. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  { ref: 'ListMFADeviceTagsResponse' },
)

export type ListMFADeviceTagsResponse = Static<typeof ListMFADeviceTagsResponseSchema>

export const MFADeviceSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({ description: 'The user with whom the MFA device is associated.' }),
    ]),
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          'The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.',
      }),
    ]),
    EnableDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({ description: 'The date when the MFA device was enabled for the user.' }),
    ]),
  },
  {
    ref: 'MFADevice',
    description:
      '<p>Contains information about an MFA device.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> operation.</p>',
  },
)

export type MFADevice = Static<typeof MFADeviceSchema>

export const MfaDeviceListTypeSchema = Type.Array(MFADeviceSchema, {
  ref: 'mfaDeviceListType',
  description:
    '<p>Contains a list of MFA devices.</p> <p>This data type is used as a response element in the <a>ListMFADevices</a> and <a>ListVirtualMFADevices</a> operations. </p>',
})

export type MfaDeviceListType = Static<typeof MfaDeviceListTypeSchema>

export const ListMFADevicesResponseSchema = Type.Object(
  {
    MFADevices: Type.Intersect([
      MfaDeviceListTypeSchema,
      Type.Any({ description: 'A list of MFA devices.' }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListMFADevicesResponse',
    description: 'Contains the response to a successful <a>ListMFADevices</a> request. ',
  },
)

export type ListMFADevicesResponse = Static<typeof ListMFADevicesResponseSchema>

export const ListOpenIDConnectProviderTagsResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that are currently attached to the OpenID Connect (OIDC) identity provider. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  { ref: 'ListOpenIDConnectProviderTagsResponse' },
)

export type ListOpenIDConnectProviderTagsResponse = Static<
  typeof ListOpenIDConnectProviderTagsResponseSchema
>

export const OpenIDConnectProviderListEntrySchema = Type.Object(
  { Arn: Type.Optional(ArnTypeSchema) },
  {
    ref: 'OpenIDConnectProviderListEntry',
    description: 'Contains the Amazon Resource Name (ARN) for an IAM OpenID Connect provider.',
  },
)

export type OpenIDConnectProviderListEntry = Static<typeof OpenIDConnectProviderListEntrySchema>

export const OpenIDConnectProviderListTypeSchema = Type.Array(
  OpenIDConnectProviderListEntrySchema,
  {
    ref: 'OpenIDConnectProviderListType',
    description: 'Contains a list of IAM OpenID Connect providers.',
  },
)

export type OpenIDConnectProviderListType = Static<typeof OpenIDConnectProviderListTypeSchema>

export const ListOpenIDConnectProvidersResponseSchema = Type.Object(
  {
    OpenIDConnectProviderList: Type.Optional(
      Type.Intersect([
        OpenIDConnectProviderListTypeSchema,
        Type.Any({
          description:
            'The list of IAM OIDC provider resource objects defined in the Amazon Web Services account.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListOpenIDConnectProvidersResponse',
    description:
      'Contains the response to a successful <a>ListOpenIDConnectProviders</a> request. ',
  },
)

export type ListOpenIDConnectProvidersResponse = Static<
  typeof ListOpenIDConnectProvidersResponseSchema
>

export const PolicyListTypeSchema = Type.Array(PolicySchema, { ref: 'policyListType' })

export type PolicyListType = Static<typeof PolicyListTypeSchema>

export const ListPoliciesResponseSchema = Type.Object(
  {
    Policies: Type.Optional(
      Type.Intersect([PolicyListTypeSchema, Type.Any({ description: 'A list of policies.' })]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPoliciesResponse',
    description: 'Contains the response to a successful <a>ListPolicies</a> request. ',
  },
)

export type ListPoliciesResponse = Static<typeof ListPoliciesResponseSchema>

export const PolicyTypeSchema = Type.Union([Type.Literal('INLINE'), Type.Literal('MANAGED')], {
  ref: 'policyType',
})

export type PolicyType = Static<typeof PolicyTypeSchema>

export const EntityNameTypeSchema = Type.String({
  ref: 'entityNameType',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type EntityNameType = Static<typeof EntityNameTypeSchema>

export const PolicyGrantingServiceAccessSchema = Type.Object(
  {
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({ description: 'The policy name.' }),
    ]),
    PolicyType: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          'The policy type. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.',
      }),
    ]),
    PolicyArn: Type.Optional(ArnTypeSchema),
    EntityType: Type.Optional(
      Type.Intersect([
        PolicyOwnerEntityTypeSchema,
        Type.Any({
          description:
            '<p>The type of entity (user or role) that used the policy to access the service to which the inline policy is attached.</p> <p>This field is null for managed policies. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    EntityName: Type.Optional(
      Type.Intersect([
        EntityNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the entity (user or role) to which the inline policy is attached.</p> <p>This field is null for managed policies. For more information about these policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyGrantingServiceAccess',
    description:
      '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is an element of the <a>ListPoliciesGrantingServiceAccessEntry</a> object.</p>',
  },
)

export type PolicyGrantingServiceAccess = Static<typeof PolicyGrantingServiceAccessSchema>

export const PolicyGrantingServiceAccessListTypeSchema = Type.Array(
  PolicyGrantingServiceAccessSchema,
  { ref: 'policyGrantingServiceAccessListType' },
)

export type PolicyGrantingServiceAccessListType = Static<
  typeof PolicyGrantingServiceAccessListTypeSchema
>

export const ListPoliciesGrantingServiceAccessEntrySchema = Type.Object(
  {
    ServiceNamespace: Type.Optional(
      Type.Intersect([
        ServiceNamespaceTypeSchema,
        Type.Any({
          description:
            '<p>The namespace of the service that was accessed.</p> <p>To learn the service namespace of a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Service Authorization Reference</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
      ]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        PolicyGrantingServiceAccessListTypeSchema,
        Type.Any({
          description:
            'The <code>PoliciesGrantingServiceAccess</code> object that contains details about the policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPoliciesGrantingServiceAccessEntry',
    description:
      '<p>Contains details about the permissions policies that are attached to the specified identity (user, group, or role).</p> <p>This data type is used as a response element in the <a>ListPoliciesGrantingServiceAccess</a> operation.</p>',
  },
)

export type ListPoliciesGrantingServiceAccessEntry = Static<
  typeof ListPoliciesGrantingServiceAccessEntrySchema
>

export const ListPolicyGrantingServiceAccessResponseListTypeSchema = Type.Array(
  ListPoliciesGrantingServiceAccessEntrySchema,
  { ref: 'listPolicyGrantingServiceAccessResponseListType' },
)

export type ListPolicyGrantingServiceAccessResponseListType = Static<
  typeof ListPolicyGrantingServiceAccessResponseListTypeSchema
>

export const ListPoliciesGrantingServiceAccessResponseSchema = Type.Object(
  {
    PoliciesGrantingServiceAccess: Type.Intersect([
      ListPolicyGrantingServiceAccessResponseListTypeSchema,
      Type.Any({
        description:
          'A <code>ListPoliciesGrantingServiceAccess</code> object that contains details about the permissions policies attached to the specified identity (user, group, or role).',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPoliciesGrantingServiceAccessResponse',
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
  },
)

export type ListPoliciesGrantingServiceAccessResponse = Static<
  typeof ListPoliciesGrantingServiceAccessResponseSchema
>

export const ListPolicyTagsResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that are currently attached to the IAM customer managed policy. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  { ref: 'ListPolicyTagsResponse' },
)

export type ListPolicyTagsResponse = Static<typeof ListPolicyTagsResponseSchema>

export const ListPolicyVersionsResponseSchema = Type.Object(
  {
    Versions: Type.Optional(
      Type.Intersect([
        PolicyDocumentVersionListTypeSchema,
        Type.Any({
          description:
            '<p>A list of policy versions.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPolicyVersionsResponse',
    description: 'Contains the response to a successful <a>ListPolicyVersions</a> request. ',
  },
)

export type ListPolicyVersionsResponse = Static<typeof ListPolicyVersionsResponseSchema>

export const ListRolePoliciesResponseSchema = Type.Object(
  {
    PolicyNames: Type.Intersect([
      PolicyNameListTypeSchema,
      Type.Any({ description: 'A list of policy names.' }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRolePoliciesResponse',
    description: 'Contains the response to a successful <a>ListRolePolicies</a> request. ',
  },
)

export type ListRolePoliciesResponse = Static<typeof ListRolePoliciesResponseSchema>

export const ListRoleTagsResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that are currently attached to the role. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRoleTagsResponse',
    examples: [
      {
        IsTruncated: false,
        Tags: [
          { Key: 'Dept', Value: '12345' },
          { Key: 'Team', Value: 'Accounting' },
        ],
      },
    ],
  },
)

export type ListRoleTagsResponse = Static<typeof ListRoleTagsResponseSchema>

export const ListRolesResponseSchema = Type.Object(
  {
    Roles: Type.Intersect([RoleListTypeSchema, Type.Any({ description: 'A list of roles.' })]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRolesResponse',
    description: 'Contains the response to a successful <a>ListRoles</a> request. ',
  },
)

export type ListRolesResponse = Static<typeof ListRolesResponseSchema>

export const ListSAMLProviderTagsResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that are currently attached to the Security Assertion Markup Language (SAML) identity provider. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  { ref: 'ListSAMLProviderTagsResponse' },
)

export type ListSAMLProviderTagsResponse = Static<typeof ListSAMLProviderTagsResponseSchema>

export const SAMLProviderListEntrySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the SAML provider.' }),
      ]),
    ),
    ValidUntil: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The expiration date and time for the SAML provider.' }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date and time when the SAML provider was created.' }),
      ]),
    ),
  },
  {
    ref: 'SAMLProviderListEntry',
    description: 'Contains the list of SAML providers for this account.',
  },
)

export type SAMLProviderListEntry = Static<typeof SAMLProviderListEntrySchema>

export const SAMLProviderListTypeSchema = Type.Array(SAMLProviderListEntrySchema, {
  ref: 'SAMLProviderListType',
})

export type SAMLProviderListType = Static<typeof SAMLProviderListTypeSchema>

export const ListSAMLProvidersResponseSchema = Type.Object(
  {
    SAMLProviderList: Type.Optional(
      Type.Intersect([
        SAMLProviderListTypeSchema,
        Type.Any({
          description:
            'The list of SAML provider resource objects defined in IAM for this Amazon Web Services account.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListSAMLProvidersResponse',
    description: 'Contains the response to a successful <a>ListSAMLProviders</a> request. ',
  },
)

export type ListSAMLProvidersResponse = Static<typeof ListSAMLProvidersResponseSchema>

export const SSHPublicKeyMetadataSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({ description: 'The name of the IAM user associated with the SSH public key.' }),
    ]),
    SSHPublicKeyId: Type.Intersect([
      PublicKeyIdTypeSchema,
      Type.Any({ description: 'The unique identifier for the SSH public key.' }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({
        description:
          'The status of the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
      }),
    ]),
    UploadDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the SSH public key was uploaded.',
      }),
    ]),
  },
  {
    ref: 'SSHPublicKeyMetadata',
    description:
      "<p>Contains information about an SSH public key, without the key's body or fingerprint.</p> <p>This data type is used as a response element in the <a>ListSSHPublicKeys</a> operation.</p>",
  },
)

export type SSHPublicKeyMetadata = Static<typeof SSHPublicKeyMetadataSchema>

export const SSHPublicKeyListTypeSchema = Type.Array(SSHPublicKeyMetadataSchema, {
  ref: 'SSHPublicKeyListType',
})

export type SSHPublicKeyListType = Static<typeof SSHPublicKeyListTypeSchema>

export const ListSSHPublicKeysResponseSchema = Type.Object(
  {
    SSHPublicKeys: Type.Optional(
      Type.Intersect([
        SSHPublicKeyListTypeSchema,
        Type.Any({ description: 'A list of the SSH public keys assigned to IAM user.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListSSHPublicKeysResponse',
    description: 'Contains the response to a successful <a>ListSSHPublicKeys</a> request.',
  },
)

export type ListSSHPublicKeysResponse = Static<typeof ListSSHPublicKeysResponseSchema>

export const ListServerCertificateTagsResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that are currently attached to the IAM server certificate. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  { ref: 'ListServerCertificateTagsResponse' },
)

export type ListServerCertificateTagsResponse = Static<
  typeof ListServerCertificateTagsResponseSchema
>

export const ServerCertificateMetadataListTypeSchema = Type.Array(ServerCertificateMetadataSchema, {
  ref: 'serverCertificateMetadataListType',
})

export type ServerCertificateMetadataListType = Static<
  typeof ServerCertificateMetadataListTypeSchema
>

export const ListServerCertificatesResponseSchema = Type.Object(
  {
    ServerCertificateMetadataList: Type.Intersect([
      ServerCertificateMetadataListTypeSchema,
      Type.Any({ description: 'A list of server certificates.' }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListServerCertificatesResponse',
    description: 'Contains the response to a successful <a>ListServerCertificates</a> request. ',
  },
)

export type ListServerCertificatesResponse = Static<typeof ListServerCertificatesResponseSchema>

export const ServiceSpecificCredentialMetadataSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description: 'The name of the IAM user associated with the service-specific credential.',
      }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({
        description:
          'The status of the service-specific credential. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
      }),
    ]),
    ServiceUserName: Type.Intersect([
      ServiceUserNameSchema,
      Type.Any({ description: 'The generated user name for the service-specific credential.' }),
    ]),
    CreateDate: Type.Intersect([
      DateTypeSchema,
      Type.Any({
        description:
          'The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time format</a>, when the service-specific credential were created.',
      }),
    ]),
    ServiceSpecificCredentialId: Type.Intersect([
      ServiceSpecificCredentialIdSchema,
      Type.Any({ description: 'The unique identifier for the service-specific credential.' }),
    ]),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description: 'The name of the service associated with the service-specific credential.',
      }),
    ]),
  },
  {
    ref: 'ServiceSpecificCredentialMetadata',
    description: 'Contains additional details about a service-specific credential.',
  },
)

export type ServiceSpecificCredentialMetadata = Static<
  typeof ServiceSpecificCredentialMetadataSchema
>

export const ServiceSpecificCredentialsListTypeSchema = Type.Array(
  ServiceSpecificCredentialMetadataSchema,
  { ref: 'ServiceSpecificCredentialsListType' },
)

export type ServiceSpecificCredentialsListType = Static<
  typeof ServiceSpecificCredentialsListTypeSchema
>

export const ListServiceSpecificCredentialsResponseSchema = Type.Object(
  {
    ServiceSpecificCredentials: Type.Optional(
      Type.Intersect([
        ServiceSpecificCredentialsListTypeSchema,
        Type.Any({
          description:
            'A list of structures that each contain details about a service-specific credential.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceSpecificCredentialsResponse' },
)

export type ListServiceSpecificCredentialsResponse = Static<
  typeof ListServiceSpecificCredentialsResponseSchema
>

export const CertificateIdTypeSchema = Type.String({
  ref: 'certificateIdType',
  pattern: '[\\w]+',
  minLength: 24,
  maxLength: 128,
})

export type CertificateIdType = Static<typeof CertificateIdTypeSchema>

export const SigningCertificateSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({ description: 'The name of the user the signing certificate is associated with.' }),
    ]),
    CertificateId: Type.Intersect([
      CertificateIdTypeSchema,
      Type.Any({ description: 'The ID for the signing certificate.' }),
    ]),
    CertificateBody: Type.Intersect([
      CertificateBodyTypeSchema,
      Type.Any({ description: 'The contents of the signing certificate.' }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({
        description:
          'The status of the signing certificate. <code>Active</code> means that the key is valid for API calls, while <code>Inactive</code> means it is not.',
      }),
    ]),
    UploadDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the signing certificate was uploaded.' }),
      ]),
    ),
  },
  {
    ref: 'SigningCertificate',
    description:
      '<p>Contains information about an X.509 signing certificate.</p> <p>This data type is used as a response element in the <a>UploadSigningCertificate</a> and <a>ListSigningCertificates</a> operations. </p>',
  },
)

export type SigningCertificate = Static<typeof SigningCertificateSchema>

export const CertificateListTypeSchema = Type.Array(SigningCertificateSchema, {
  ref: 'certificateListType',
  description:
    '<p>Contains a list of signing certificates.</p> <p>This data type is used as a response element in the <a>ListSigningCertificates</a> operation.</p>',
})

export type CertificateListType = Static<typeof CertificateListTypeSchema>

export const ListSigningCertificatesResponseSchema = Type.Object(
  {
    Certificates: Type.Intersect([
      CertificateListTypeSchema,
      Type.Any({ description: "A list of the user's signing certificate information." }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListSigningCertificatesResponse',
    description: 'Contains the response to a successful <a>ListSigningCertificates</a> request. ',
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
  },
)

export type ListSigningCertificatesResponse = Static<typeof ListSigningCertificatesResponseSchema>

export const ListUserPoliciesResponseSchema = Type.Object(
  {
    PolicyNames: Type.Intersect([
      PolicyNameListTypeSchema,
      Type.Any({ description: 'A list of policy names.' }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUserPoliciesResponse',
    description: 'Contains the response to a successful <a>ListUserPolicies</a> request. ',
  },
)

export type ListUserPoliciesResponse = Static<typeof ListUserPoliciesResponseSchema>

export const ListUserTagsResponseSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that are currently attached to the user. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUserTagsResponse',
    examples: [
      {
        IsTruncated: false,
        Tags: [
          { Key: 'Dept', Value: '12345' },
          { Key: 'Team', Value: 'Accounting' },
        ],
      },
    ],
  },
)

export type ListUserTagsResponse = Static<typeof ListUserTagsResponseSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    Users: Type.Intersect([UserListTypeSchema, Type.Any({ description: 'A list of users.' })]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUsersResponse',
    description: 'Contains the response to a successful <a>ListUsers</a> request. ',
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
  },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const VirtualMFADeviceListTypeSchema = Type.Array(VirtualMFADeviceSchema, {
  ref: 'virtualMFADeviceListType',
})

export type VirtualMFADeviceListType = Static<typeof VirtualMFADeviceListTypeSchema>

export const ListVirtualMFADevicesResponseSchema = Type.Object(
  {
    VirtualMFADevices: Type.Intersect([
      VirtualMFADeviceListTypeSchema,
      Type.Any({
        description:
          ' The list of virtual MFA devices in the current account that match the <code>AssignmentStatus</code> value that was passed in the request.',
      }),
    ]),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListVirtualMFADevicesResponse',
    description: 'Contains the response to a successful <a>ListVirtualMFADevices</a> request. ',
    examples: [
      {
        VirtualMFADevices: [
          { SerialNumber: 'arn:aws:iam::123456789012:mfa/ExampleMFADevice' },
          { SerialNumber: 'arn:aws:iam::123456789012:mfa/Juan' },
        ],
      },
    ],
  },
)

export type ListVirtualMFADevicesResponse = Static<typeof ListVirtualMFADevicesResponseSchema>

export const ResetServiceSpecificCredentialResponseSchema = Type.Object(
  {
    ServiceSpecificCredential: Type.Optional(
      Type.Intersect([
        ServiceSpecificCredentialSchema,
        Type.Any({
          description:
            '<p>A structure with details about the updated service-specific credential, including the new password.</p> <important> <p>This is the <b>only</b> time that you can access the password. You cannot recover the password later, but you can reset it again.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'ResetServiceSpecificCredentialResponse' },
)

export type ResetServiceSpecificCredentialResponse = Static<
  typeof ResetServiceSpecificCredentialResponseSchema
>

export const ActionNameTypeSchema = Type.String({
  ref: 'ActionNameType',
  minLength: 3,
  maxLength: 128,
})

export type ActionNameType = Static<typeof ActionNameTypeSchema>

export const ResourceNameTypeSchema = Type.String({
  ref: 'ResourceNameType',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceNameType = Static<typeof ResourceNameTypeSchema>

export const PolicyEvaluationDecisionTypeSchema = Type.Union(
  [Type.Literal('allowed'), Type.Literal('explicitDeny'), Type.Literal('implicitDeny')],
  { ref: 'PolicyEvaluationDecisionType' },
)

export type PolicyEvaluationDecisionType = Static<typeof PolicyEvaluationDecisionTypeSchema>

export const PolicyIdentifierTypeSchema = Type.String({ ref: 'PolicyIdentifierType' })

export type PolicyIdentifierType = Static<typeof PolicyIdentifierTypeSchema>

export const PolicySourceTypeSchema = Type.Union(
  [
    Type.Literal('user'),
    Type.Literal('group'),
    Type.Literal('role'),
    Type.Literal('aws-managed'),
    Type.Literal('user-managed'),
    Type.Literal('resource'),
    Type.Literal('none'),
  ],
  { ref: 'PolicySourceType' },
)

export type PolicySourceType = Static<typeof PolicySourceTypeSchema>

export const LineNumberSchema = Type.Integer({ ref: 'LineNumber' })

export type LineNumber = Static<typeof LineNumberSchema>

export const ColumnNumberSchema = Type.Integer({ ref: 'ColumnNumber' })

export type ColumnNumber = Static<typeof ColumnNumberSchema>

export const PositionSchema = Type.Object(
  {
    Line: Type.Optional(
      Type.Intersect([
        LineNumberSchema,
        Type.Any({ description: 'The line containing the specified position in the document.' }),
      ]),
    ),
    Column: Type.Optional(
      Type.Intersect([
        ColumnNumberSchema,
        Type.Any({
          description: 'The column in the line containing the specified position in the document.',
        }),
      ]),
    ),
  },
  {
    ref: 'Position',
    description:
      '<p>Contains the row and column of a location of a <code>Statement</code> element in a policy document.</p> <p>This data type is used as a member of the <code> <a>Statement</a> </code> type.</p>',
  },
)

export type Position = Static<typeof PositionSchema>

export const StatementSchema = Type.Object(
  {
    SourcePolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdentifierTypeSchema,
        Type.Any({ description: 'The identifier of the policy that was provided as an input.' }),
      ]),
    ),
    SourcePolicyType: Type.Optional(
      Type.Intersect([
        PolicySourceTypeSchema,
        Type.Any({ description: 'The type of the policy.' }),
      ]),
    ),
    StartPosition: Type.Optional(
      Type.Intersect([
        PositionSchema,
        Type.Any({
          description:
            'The row and column of the beginning of the <code>Statement</code> in an IAM policy.',
        }),
      ]),
    ),
    EndPosition: Type.Optional(
      Type.Intersect([
        PositionSchema,
        Type.Any({
          description:
            'The row and column of the end of a <code>Statement</code> in an IAM policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'Statement',
    description:
      '<p>Contains a reference to a <code>Statement</code> element in a policy document that determines the result of the simulation.</p> <p>This data type is used by the <code>MatchedStatements</code> member of the <code> <a>EvaluationResult</a> </code> type.</p>',
  },
)

export type Statement = Static<typeof StatementSchema>

export const StatementListTypeSchema = Type.Array(StatementSchema, { ref: 'StatementListType' })

export type StatementListType = Static<typeof StatementListTypeSchema>

export const OrganizationsDecisionDetailSchema = Type.Object(
  {
    AllowedByOrganizations: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "Specifies whether the simulated operation is allowed by the Organizations service control policies that impact the simulated user's account.",
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationsDecisionDetail',
    description:
      'Contains information about the effect that Organizations has on a policy simulation.',
  },
)

export type OrganizationsDecisionDetail = Static<typeof OrganizationsDecisionDetailSchema>

export const PermissionsBoundaryDecisionDetailSchema = Type.Object(
  {
    AllowedByPermissionsBoundary: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether an action is allowed by a permissions boundary that is applied to an IAM entity (user or role). A value of <code>true</code> means that the permissions boundary does not deny the action. This means that the policy includes an <code>Allow</code> statement that matches the request. In this case, if an identity-based policy also allows the action, the request is allowed. A value of <code>false</code> means that either the requested action is not allowed (implicitly denied) or that the action is explicitly denied by the permissions boundary. In both of these cases, the action is not allowed, regardless of the identity-based policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'PermissionsBoundaryDecisionDetail',
    description:
      'Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM entity.',
  },
)

export type PermissionsBoundaryDecisionDetail = Static<
  typeof PermissionsBoundaryDecisionDetailSchema
>

export const EvalDecisionDetailsTypeSchema = Type.Record(
  Type.String(),
  PolicyEvaluationDecisionTypeSchema,
  { ref: 'EvalDecisionDetailsType' },
)

export type EvalDecisionDetailsType = Static<typeof EvalDecisionDetailsTypeSchema>

export const ResourceSpecificResultSchema = Type.Object(
  {
    EvalResourceName: Type.Intersect([
      ResourceNameTypeSchema,
      Type.Any({
        description: 'The name of the simulated resource, in Amazon Resource Name (ARN) format.',
      }),
    ]),
    EvalResourceDecision: Type.Intersect([
      PolicyEvaluationDecisionTypeSchema,
      Type.Any({
        description:
          'The result of the simulation of the simulated API operation on the resource specified in <code>EvalResourceName</code>.',
      }),
    ]),
    MatchedStatements: Type.Optional(
      Type.Intersect([
        StatementListTypeSchema,
        Type.Any({
          description:
            'A list of the statements in the input policies that determine the result for this part of the simulation. Remember that even if multiple statements allow the operation on the resource, if <i>any</i> statement denies that operation, then the explicit deny overrides any allow. In addition, the deny statement is the only entry included in the result.',
        }),
      ]),
    ),
    MissingContextValues: Type.Optional(
      Type.Intersect([
        ContextKeyNamesResultListTypeSchema,
        Type.Any({
          description:
            'A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This list is used when a list of ARNs is included in the <code>ResourceArns</code> parameter instead of "*". If you do not specify individual resources, by setting <code>ResourceArns</code> to "*" or by not including the <code>ResourceArns</code> parameter, then any missing context values are instead included under the <code>EvaluationResults</code> section. To discover the context keys used by a set of policies, you can call <a>GetContextKeysForCustomPolicy</a> or <a>GetContextKeysForPrincipalPolicy</a>.',
        }),
      ]),
    ),
    EvalDecisionDetails: Type.Optional(
      Type.Intersect([
        EvalDecisionDetailsTypeSchema,
        Type.Any({
          description:
            'Additional details about the results of the evaluation decision on a single resource. This parameter is returned only for cross-account simulations. This parameter explains how each policy type contributes to the resource-specific evaluation decision.',
        }),
      ]),
    ),
    PermissionsBoundaryDecisionDetail: Type.Optional(
      Type.Intersect([
        PermissionsBoundaryDecisionDetailSchema,
        Type.Any({
          description:
            'Contains information about the effect that a permissions boundary has on a policy simulation when that boundary is applied to an IAM entity.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceSpecificResult',
    description:
      '<p>Contains the result of the simulation of a single API operation call on a single resource.</p> <p>This data type is used by a member of the <a>EvaluationResult</a> data type.</p>',
  },
)

export type ResourceSpecificResult = Static<typeof ResourceSpecificResultSchema>

export const ResourceSpecificResultListTypeSchema = Type.Array(ResourceSpecificResultSchema, {
  ref: 'ResourceSpecificResultListType',
})

export type ResourceSpecificResultListType = Static<typeof ResourceSpecificResultListTypeSchema>

export const EvaluationResultSchema = Type.Object(
  {
    EvalActionName: Type.Intersect([
      ActionNameTypeSchema,
      Type.Any({ description: 'The name of the API operation tested on the indicated resource.' }),
    ]),
    EvalResourceName: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({
          description: 'The ARN of the resource that the indicated API operation was tested on.',
        }),
      ]),
    ),
    EvalDecision: Type.Intersect([
      PolicyEvaluationDecisionTypeSchema,
      Type.Any({ description: 'The result of the simulation.' }),
    ]),
    MatchedStatements: Type.Optional(
      Type.Intersect([
        StatementListTypeSchema,
        Type.Any({
          description:
            'A list of the statements in the input policies that determine the result for this scenario. Remember that even if multiple statements allow the operation on the resource, if only one statement denies that operation, then the explicit deny overrides any allow. In addition, the deny statement is the only entry included in the result.',
        }),
      ]),
    ),
    MissingContextValues: Type.Optional(
      Type.Intersect([
        ContextKeyNamesResultListTypeSchema,
        Type.Any({
          description:
            'A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This list is used when the resource in a simulation is "*", either explicitly, or when the <code>ResourceArns</code> parameter blank. If you include a list of resources, then any missing context values are instead included under the <code>ResourceSpecificResults</code> section. To discover the context keys used by a set of policies, you can call <a>GetContextKeysForCustomPolicy</a> or <a>GetContextKeysForPrincipalPolicy</a>.',
        }),
      ]),
    ),
    OrganizationsDecisionDetail: Type.Optional(
      Type.Intersect([
        OrganizationsDecisionDetailSchema,
        Type.Any({
          description:
            "A structure that details how Organizations and its service control policies affect the results of the simulation. Only applies if the simulated user's account is part of an organization.",
        }),
      ]),
    ),
    PermissionsBoundaryDecisionDetail: Type.Optional(
      Type.Intersect([
        PermissionsBoundaryDecisionDetailSchema,
        Type.Any({
          description:
            'Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM entity.',
        }),
      ]),
    ),
    EvalDecisionDetails: Type.Optional(
      Type.Intersect([
        EvalDecisionDetailsTypeSchema,
        Type.Any({
          description:
            '<p>Additional details about the results of the cross-account evaluation decision. This parameter is populated for only cross-account simulations. It contains a brief summary of how each policy type contributes to the final evaluation decision.</p> <p>If the simulation evaluates policies within the same account and includes a resource ARN, then the parameter is present but the response is empty. If the simulation evaluates policies within the same account and specifies all resources (<code>*</code>), then the parameter is not returned.</p> <p>When you make a cross-account request, Amazon Web Services evaluates the request in the trusting account and the trusted account. The request is allowed only if both evaluations return <code>true</code>. For more information about how policies are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#policy-eval-basics">Evaluating policies within a single account</a>.</p> <p>If an Organizations SCP included in the evaluation denies access, the simulation ends. In this case, policy evaluation does not proceed any further and this parameter is not returned.</p>',
        }),
      ]),
    ),
    ResourceSpecificResults: Type.Optional(
      Type.Intersect([
        ResourceSpecificResultListTypeSchema,
        Type.Any({
          description:
            'The individual results of the simulation of the API operation specified in EvalActionName on each resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'EvaluationResult',
    description:
      '<p>Contains the results of a simulation.</p> <p>This data type is used by the return parameter of <code> <a>SimulateCustomPolicy</a> </code> and <code> <a>SimulatePrincipalPolicy</a> </code>.</p>',
  },
)

export type EvaluationResult = Static<typeof EvaluationResultSchema>

export const EvaluationResultsListTypeSchema = Type.Array(EvaluationResultSchema, {
  ref: 'EvaluationResultsListType',
})

export type EvaluationResultsListType = Static<typeof EvaluationResultsListTypeSchema>

export const SimulatePolicyResponseSchema = Type.Object(
  {
    EvaluationResults: Type.Optional(
      Type.Intersect([
        EvaluationResultsListTypeSchema,
        Type.Any({ description: 'The results of the simulation.' }),
      ]),
    ),
    IsTruncated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination request using the <code>Marker</code> request parameter to retrieve more items. Note that IAM might return fewer than the <code>MaxItems</code> number of results even when there are more results available. We recommend that you check <code>IsTruncated</code> after every call to ensure that you receive all your results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        ResponseMarkerTypeSchema,
        Type.Any({
          description:
            'When <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value to use for the <code>Marker</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  {
    ref: 'SimulatePolicyResponse',
    description:
      'Contains the response to a successful <a>SimulatePrincipalPolicy</a> or <a>SimulateCustomPolicy</a> request.',
  },
)

export type SimulatePolicyResponse = Static<typeof SimulatePolicyResponseSchema>

export const ContextKeyValueTypeSchema = Type.String({ ref: 'ContextKeyValueType' })

export type ContextKeyValueType = Static<typeof ContextKeyValueTypeSchema>

export const ContextKeyValueListTypeSchema = Type.Array(ContextKeyValueTypeSchema, {
  ref: 'ContextKeyValueListType',
})

export type ContextKeyValueListType = Static<typeof ContextKeyValueListTypeSchema>

export const ContextKeyTypeEnumSchema = Type.Union(
  [
    Type.Literal('string'),
    Type.Literal('stringList'),
    Type.Literal('numeric'),
    Type.Literal('numericList'),
    Type.Literal('boolean'),
    Type.Literal('booleanList'),
    Type.Literal('ip'),
    Type.Literal('ipList'),
    Type.Literal('binary'),
    Type.Literal('binaryList'),
    Type.Literal('date'),
    Type.Literal('dateList'),
  ],
  { ref: 'ContextKeyTypeEnum' },
)

export type ContextKeyTypeEnum = Static<typeof ContextKeyTypeEnumSchema>

export const ContextEntrySchema = Type.Object(
  {
    ContextKeyName: Type.Optional(
      Type.Intersect([
        ContextKeyNameTypeSchema,
        Type.Any({
          description:
            'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
        }),
      ]),
    ),
    ContextKeyValues: Type.Optional(
      Type.Intersect([
        ContextKeyValueListTypeSchema,
        Type.Any({
          description:
            'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
        }),
      ]),
    ),
    ContextKeyType: Type.Optional(
      Type.Intersect([
        ContextKeyTypeEnumSchema,
        Type.Any({
          description:
            'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContextEntry',
    description:
      '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
  },
)

export type ContextEntry = Static<typeof ContextEntrySchema>

export const PolicyEvaluationExceptionSchema = Type.Any({ ref: 'PolicyEvaluationException' })

export type PolicyEvaluationException = Static<typeof PolicyEvaluationExceptionSchema>

export const UpdateRoleResponseSchema = Type.Object({}, { ref: 'UpdateRoleResponse' })

export type UpdateRoleResponse = Static<typeof UpdateRoleResponseSchema>

export const UpdateRoleDescriptionResponseSchema = Type.Object(
  {
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({ description: 'A structure that contains details about the modified role.' }),
      ]),
    ),
  },
  { ref: 'UpdateRoleDescriptionResponse' },
)

export type UpdateRoleDescriptionResponse = Static<typeof UpdateRoleDescriptionResponseSchema>

export const UpdateSAMLProviderResponseSchema = Type.Object(
  {
    SAMLProviderArn: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the SAML provider that was updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateSAMLProviderResponse',
    description: 'Contains the response to a successful <a>UpdateSAMLProvider</a> request. ',
  },
)

export type UpdateSAMLProviderResponse = Static<typeof UpdateSAMLProviderResponseSchema>

export const UploadSSHPublicKeyResponseSchema = Type.Object(
  {
    SSHPublicKey: Type.Optional(
      Type.Intersect([
        SSHPublicKeySchema,
        Type.Any({ description: 'Contains information about the SSH public key.' }),
      ]),
    ),
  },
  {
    ref: 'UploadSSHPublicKeyResponse',
    description: 'Contains the response to a successful <a>UploadSSHPublicKey</a> request.',
  },
)

export type UploadSSHPublicKeyResponse = Static<typeof UploadSSHPublicKeyResponseSchema>

export const InvalidPublicKeyExceptionSchema = Type.Any({ ref: 'InvalidPublicKeyException' })

export type InvalidPublicKeyException = Static<typeof InvalidPublicKeyExceptionSchema>

export const DuplicateSSHPublicKeyExceptionSchema = Type.Any({
  ref: 'DuplicateSSHPublicKeyException',
})

export type DuplicateSSHPublicKeyException = Static<typeof DuplicateSSHPublicKeyExceptionSchema>

export const UploadServerCertificateResponseSchema = Type.Object(
  {
    ServerCertificateMetadata: Type.Optional(
      Type.Intersect([
        ServerCertificateMetadataSchema,
        Type.Any({
          description:
            'The meta information of the uploaded server certificate without its certificate body, certificate chain, and private key.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'A list of tags that are attached to the new IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UploadServerCertificateResponse',
    description: 'Contains the response to a successful <a>UploadServerCertificate</a> request. ',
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
  },
)

export type UploadServerCertificateResponse = Static<typeof UploadServerCertificateResponseSchema>

export const MalformedCertificateExceptionSchema = Type.Any({
  ref: 'MalformedCertificateException',
})

export type MalformedCertificateException = Static<typeof MalformedCertificateExceptionSchema>

export const KeyPairMismatchExceptionSchema = Type.Any({ ref: 'KeyPairMismatchException' })

export type KeyPairMismatchException = Static<typeof KeyPairMismatchExceptionSchema>

export const UploadSigningCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Intersect([
      SigningCertificateSchema,
      Type.Any({ description: 'Information about the certificate.' }),
    ]),
  },
  {
    ref: 'UploadSigningCertificateResponse',
    description: 'Contains the response to a successful <a>UploadSigningCertificate</a> request. ',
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
  },
)

export type UploadSigningCertificateResponse = Static<typeof UploadSigningCertificateResponseSchema>

export const InvalidCertificateExceptionSchema = Type.Any({ ref: 'InvalidCertificateException' })

export type InvalidCertificateException = Static<typeof InvalidCertificateExceptionSchema>

export const DuplicateCertificateExceptionSchema = Type.Any({
  ref: 'DuplicateCertificateException',
})

export type DuplicateCertificateException = Static<typeof DuplicateCertificateExceptionSchema>

export const ActionNameListTypeSchema = Type.Array(ActionNameTypeSchema, {
  ref: 'ActionNameListType',
})

export type ActionNameListType = Static<typeof ActionNameListTypeSchema>

export const AddClientIDToOpenIDConnectProviderRequestSchema = Type.Object(
  {
    OpenIDConnectProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM OpenID Connect (OIDC) provider resource to add the client ID to. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.',
      }),
    ]),
    ClientID: Type.Intersect([
      ClientIDTypeSchema,
      Type.Any({
        description:
          'The client ID (also known as audience) to add to the IAM OpenID Connect provider resource.',
      }),
    ]),
  },
  { ref: 'AddClientIDToOpenIDConnectProviderRequest' },
)

export type AddClientIDToOpenIDConnectProviderRequest = Static<
  typeof AddClientIDToOpenIDConnectProviderRequestSchema
>

export const AddRoleToInstanceProfileRequestSchema = Type.Object(
  {
    InstanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the instance profile to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the role to add.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'AddRoleToInstanceProfileRequest' },
)

export type AddRoleToInstanceProfileRequest = Static<typeof AddRoleToInstanceProfileRequestSchema>

export const AddUserToGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the group to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user to add.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'AddUserToGroupRequest' },
)

export type AddUserToGroupRequest = Static<typeof AddUserToGroupRequestSchema>

export const AttachGroupPolicyRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) of the group to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'AttachGroupPolicyRequest' },
)

export type AttachGroupPolicyRequest = Static<typeof AttachGroupPolicyRequestSchema>

export const AttachRolePolicyRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) of the role to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'AttachRolePolicyRequest' },
)

export type AttachRolePolicyRequest = Static<typeof AttachRolePolicyRequestSchema>

export const AttachUserPolicyRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) of the IAM user to attach the policy to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to attach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'AttachUserPolicyRequest' },
)

export type AttachUserPolicyRequest = Static<typeof AttachUserPolicyRequestSchema>

export const CertificationKeyTypeSchema = Type.String({
  ref: 'CertificationKeyType',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 128,
})

export type CertificationKeyType = Static<typeof CertificationKeyTypeSchema>

export const PasswordTypeSchema = Type.String({
  ref: 'passwordType',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 128,
})

export type PasswordType = Static<typeof PasswordTypeSchema>

export const ChangePasswordRequestSchema = Type.Object(
  {
    OldPassword: Type.Intersect([
      PasswordTypeSchema,
      Type.Any({ description: "The IAM user's current password." }),
    ]),
    NewPassword: Type.Intersect([
      PasswordTypeSchema,
      Type.Any({
        description:
          '<p>The new password. The new password must conform to the Amazon Web Services account\'s password policy, if one exists.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of characters. That string can include almost any printable ASCII character from the space (<code>\\u0020</code>) through the end of the ASCII character range (<code>\\u00FF</code>). You can also include the tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>) characters. Any of these characters are valid in a password. However, many tools, such as the Amazon Web Services Management Console, might restrict the ability to type certain characters because they have special meaning within that tool.</p>',
      }),
    ]),
  },
  { ref: 'ChangePasswordRequest' },
)

export type ChangePasswordRequest = Static<typeof ChangePasswordRequestSchema>

export const ContextEntryListTypeSchema = Type.Array(ContextEntrySchema, {
  ref: 'ContextEntryListType',
})

export type ContextEntryListType = Static<typeof ContextEntryListTypeSchema>

export const CreateAccessKeyRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the IAM user that the new key will belong to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccessKeyRequest' },
)

export type CreateAccessKeyRequest = Static<typeof CreateAccessKeyRequestSchema>

export const CreateAccountAliasRequestSchema = Type.Object(
  {
    AccountAlias: Type.Intersect([
      AccountAliasTypeSchema,
      Type.Any({
        description:
          '<p>The account alias to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with a dash, nor can you have two dashes in a row.</p>',
      }),
    ]),
  },
  { ref: 'CreateAccountAliasRequest' },
)

export type CreateAccountAliasRequest = Static<typeof CreateAccountAliasRequestSchema>

export const CreateGroupRequestSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p> The path to the group. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the group to create. Do not include the path in this value.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
      }),
    ]),
  },
  { ref: 'CreateGroupRequest' },
)

export type CreateGroupRequest = Static<typeof CreateGroupRequestSchema>

export const CreateInstanceProfileRequestSchema = Type.Object(
  {
    InstanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the instance profile to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p> The path to the instance profile. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the newly created IAM instance profile. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateInstanceProfileRequest' },
)

export type CreateInstanceProfileRequest = Static<typeof CreateInstanceProfileRequestSchema>

export const CreateLoginProfileRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user to create a password for. The user must already exist.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Password: Type.Intersect([
      PasswordTypeSchema,
      Type.Any({
        description:
          '<p>The new password for the user.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of characters. That string can include almost any printable ASCII character from the space (<code>\\u0020</code>) through the end of the ASCII character range (<code>\\u00FF</code>). You can also include the tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>) characters. Any of these characters are valid in a password. However, many tools, such as the Amazon Web Services Management Console, might restrict the ability to type certain characters because they have special meaning within that tool.</p>',
      }),
    ]),
    PasswordResetRequired: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            'Specifies whether the user is required to set a new password on next sign-in.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLoginProfileRequest' },
)

export type CreateLoginProfileRequest = Static<typeof CreateLoginProfileRequestSchema>

export const CreateOpenIDConnectProviderRequestSchema = Type.Object(
  {
    Url: Type.Intersect([
      OpenIDConnectProviderUrlTypeSchema,
      Type.Any({
        description:
          "<p>The URL of the identity provider. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OpenID Connect ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. The URL should not contain a port number. </p> <p>You cannot register the same provider multiple times in a single Amazon Web Services account. If you try to submit a URL that has already been used for an OpenID Connect provider in the Amazon Web Services account, you will get an error.</p>",
      }),
    ]),
    ClientIDList: Type.Optional(
      Type.Intersect([
        ClientIDListTypeSchema,
        Type.Any({
          description:
            "<p>Provides a list of client IDs, also known as audiences. When a mobile or web app registers with an OpenID Connect provider, they establish a value that identifies the application. This is the value that's sent as the <code>client_id</code> parameter on OAuth requests.</p> <p>You can register multiple client IDs with the same provider. For example, you might have multiple applications that use the same OIDC provider. You cannot register more than 100 client IDs with a single IAM OIDC provider.</p> <p>There is no defined format for a client ID. The <code>CreateOpenIDConnectProviderRequest</code> operation accepts client IDs up to 255 characters long.</p>",
        }),
      ]),
    ),
    ThumbprintList: Type.Intersect([
      ThumbprintListTypeSchema,
      Type.Any({
        description:
          '<p>A list of server certificate thumbprints for the OpenID Connect (OIDC) identity provider\'s server certificates. Typically this list includes only one entry. However, IAM lets you have up to five thumbprints for an OIDC provider. This lets you maintain multiple thumbprints if the identity provider is rotating certificates.</p> <p>The server certificate thumbprint is the hex-encoded SHA-1 hash value of the X.509 certificate used by the domain where the OpenID Connect provider makes its keys available. It is always a 40-character string.</p> <p>You must provide at least one thumbprint when creating an IAM OIDC provider. For example, assume that the OIDC provider is <code>server.example.com</code> and the provider stores its keys at https://keys.server.example.com/openid-connect. In that case, the thumbprint string would be the hex-encoded SHA-1 hash value of the certificate used by <code>https://keys.server.example.com.</code> </p> <p>For more information about obtaining the OIDC provider thumbprint, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/identity-providers-oidc-obtain-thumbprint.html">Obtaining the thumbprint for an OpenID Connect provider</a> in the <i>IAM user Guide</i>.</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the new IAM OpenID Connect (OIDC) provider. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateOpenIDConnectProviderRequest' },
)

export type CreateOpenIDConnectProviderRequest = Static<
  typeof CreateOpenIDConnectProviderRequestSchema
>

export const CreatePolicyRequestSchema = Type.Object(
  {
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The friendly name of the policy.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
      }),
    ]),
    Path: Type.Optional(
      Type.Intersect([
        PolicyPathTypeSchema,
        Type.Any({
          description:
            '<p>The path for the policy.</p> <p>For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p>You cannot use an asterisk (*) in the path name.</p> </note>',
        }),
      ]),
    ),
    PolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The JSON policy document that you want to use as the content for the new policy.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>To learn more about JSON policy grammar, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html">Grammar of the IAM JSON policy language</a> in the <i>IAM User Guide</i>. </p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        PolicyDescriptionTypeSchema,
        Type.Any({
          description:
            '<p>A friendly description of the policy.</p> <p>Typically used to store information about the permissions defined in the policy. For example, "Grants access to production DynamoDB tables."</p> <p>The policy description is immutable. After a value is assigned, it cannot be changed.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the new IAM customer managed policy. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreatePolicyRequest' },
)

export type CreatePolicyRequest = Static<typeof CreatePolicyRequestSchema>

export const CreatePolicyVersionRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy to which you want to add a new version.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    PolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The JSON policy document that you want to use as the content for this new version of the policy.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
    SetAsDefault: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p>Specifies whether to set this version as the policy\'s default version.</p> <p>When this parameter is <code>true</code>, the new policy version becomes the operative version. That is, it becomes the version that is in effect for the IAM users, groups, and roles that the policy is attached to.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreatePolicyVersionRequest' },
)

export type CreatePolicyVersionRequest = Static<typeof CreatePolicyVersionRequestSchema>

export const CreateRoleRequestSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p> The path to the role. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the role to create.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    AssumeRolePolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The trust relationship policy document that grants an entity permission to assume the role.</p> <p>In IAM, you must provide a JSON policy that has been converted to a string. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <p> Upon success, the response includes the same trust policy in JSON format.</p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        RoleDescriptionTypeSchema,
        Type.Any({ description: 'A description of the role.' }),
      ]),
    ),
    MaxSessionDuration: Type.Optional(
      Type.Intersect([
        RoleMaxSessionDurationTypeSchema,
        Type.Any({
          description:
            '<p>The maximum session duration (in seconds) that you want to set for the specified role. If you do not specify a value for this setting, the default value of one hour is applied. This setting can have a value from 1 hour to 12 hours.</p> <p>Anyone who assumes the role from the CLI or API can use the <code>DurationSeconds</code> API parameter or the <code>duration-seconds</code> CLI parameter to request a longer session. The <code>MaxSessionDuration</code> setting determines the maximum duration that can be requested using the <code>DurationSeconds</code> parameter. If users don\'t specify a value for the <code>DurationSeconds</code> parameter, their security credentials are valid for one hour by default. This applies when you use the <code>AssumeRole*</code> API operations or the <code>assume-role*</code> CLI operations but does not apply when you use those operations to create a console URL. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM roles</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    PermissionsBoundary: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            '<p>The ARN of the managed policy that is used to set the permissions boundary for the role.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the new role. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateRoleRequest' },
)

export type CreateRoleRequest = Static<typeof CreateRoleRequestSchema>

export const SAMLProviderNameTypeSchema = Type.String({
  ref: 'SAMLProviderNameType',
  pattern: '[\\w._-]+',
  minLength: 1,
  maxLength: 128,
})

export type SAMLProviderNameType = Static<typeof SAMLProviderNameTypeSchema>

export const CreateSAMLProviderRequestSchema = Type.Object(
  {
    SAMLMetadataDocument: Type.Intersect([
      SAMLMetadataDocumentTypeSchema,
      Type.Any({
        description:
          '<p>An XML document generated by an identity provider (IdP) that supports SAML 2.0. The document includes the issuer\'s name, expiration information, and keys that can be used to validate the SAML authentication response (assertions) that are received from the IdP. You must generate the metadata document using the identity management software that is used as your organization\'s IdP.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html">About SAML 2.0-based federation</a> in the <i>IAM User Guide</i> </p>',
      }),
    ]),
    Name: Type.Intersect([
      SAMLProviderNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the provider to create.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the new IAM SAML provider. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateSAMLProviderRequest' },
)

export type CreateSAMLProviderRequest = Static<typeof CreateSAMLProviderRequestSchema>

export const CustomSuffixTypeSchema = Type.String({
  ref: 'customSuffixType',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 64,
})

export type CustomSuffixType = Static<typeof CustomSuffixTypeSchema>

export const CreateServiceLinkedRoleRequestSchema = Type.Object(
  {
    AWSServiceName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The service principal for the Amazon Web Services service to which this role is attached. You use a string similar to a URL but without the http:// in front. For example: <code>elasticbeanstalk.amazonaws.com</code>. </p> <p>Service principals are unique and case-sensitive. To find the exact service principal for your service-linked role, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-services-that-work-with-iam.html">Amazon Web Services services that work with IAM</a> in the <i>IAM User Guide</i>. Look for the services that have <b>Yes </b>in the <b>Service-Linked Role</b> column. Choose the <b>Yes</b> link to view the service-linked role documentation for that service.</p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        RoleDescriptionTypeSchema,
        Type.Any({ description: 'The description of the role.' }),
      ]),
    ),
    CustomSuffix: Type.Optional(
      Type.Intersect([
        CustomSuffixTypeSchema,
        Type.Any({
          description:
            '<p/> <p>A string that you provide, which is combined with the service-provided prefix to form the complete role name. If you make multiple requests for the same service, then you must supply a different <code>CustomSuffix</code> for each request. Otherwise the request fails with a duplicate role name error. For example, you could add <code>-1</code> or <code>-debug</code> to the suffix.</p> <p>Some services do not support the <code>CustomSuffix</code> parameter. If you provide an optional suffix and the operation fails, try the operation again without the suffix.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateServiceLinkedRoleRequest' },
)

export type CreateServiceLinkedRoleRequest = Static<typeof CreateServiceLinkedRoleRequestSchema>

export const CreateServiceSpecificCredentialRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user that is to be associated with the credentials. The new service-specific credentials have the same permissions as the associated user except that they can be used only to access the specified service.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description:
          'The name of the Amazon Web Services service that is to be associated with the credentials. The service you specify here is the only service that can be accessed using these credentials.',
      }),
    ]),
  },
  { ref: 'CreateServiceSpecificCredentialRequest' },
)

export type CreateServiceSpecificCredentialRequest = Static<
  typeof CreateServiceSpecificCredentialRequestSchema
>

export const CreateUserRequestSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p> The path for the user name. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user to create.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
      }),
    ]),
    PermissionsBoundary: Type.Optional(
      Type.Intersect([
        ArnTypeSchema,
        Type.Any({
          description:
            '<p>The ARN of the managed policy that is used to set the permissions boundary for the user.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the new user. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserRequest' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const VirtualMFADeviceNameSchema = Type.String({
  ref: 'virtualMFADeviceName',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
})

export type VirtualMFADeviceName = Static<typeof VirtualMFADeviceNameSchema>

export const CreateVirtualMFADeviceRequestSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p> The path for the virtual MFA device. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/).</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    VirtualMFADeviceName: Type.Intersect([
      VirtualMFADeviceNameSchema,
      Type.Any({
        description:
          '<p>The name of the virtual MFA device, which must be unique. Use with path to uniquely identify a virtual MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the new IAM virtual MFA device. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateVirtualMFADeviceRequest' },
)

export type CreateVirtualMFADeviceRequest = Static<typeof CreateVirtualMFADeviceRequestSchema>

export const DeactivateMFADeviceRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user whose MFA device you want to deactivate.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
      }),
    ]),
  },
  { ref: 'DeactivateMFADeviceRequest' },
)

export type DeactivateMFADeviceRequest = Static<typeof DeactivateMFADeviceRequestSchema>

export const DeleteAccessKeyRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the user whose access key pair you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    AccessKeyId: Type.Intersect([
      AccessKeyIdTypeSchema,
      Type.Any({
        description:
          '<p>The access key ID for the access key ID and secret access key you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
  },
  { ref: 'DeleteAccessKeyRequest' },
)

export type DeleteAccessKeyRequest = Static<typeof DeleteAccessKeyRequestSchema>

export const DeleteAccountAliasRequestSchema = Type.Object(
  {
    AccountAlias: Type.Intersect([
      AccountAliasTypeSchema,
      Type.Any({
        description:
          '<p>The name of the account alias to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with a dash, nor can you have two dashes in a row.</p>',
      }),
    ]),
  },
  { ref: 'DeleteAccountAliasRequest' },
)

export type DeleteAccountAliasRequest = Static<typeof DeleteAccountAliasRequestSchema>

export const DeleteGroupPolicyRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) identifying the group that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The name identifying the policy document to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'DeleteGroupPolicyRequest' },
)

export type DeleteGroupPolicyRequest = Static<typeof DeleteGroupPolicyRequestSchema>

export const DeleteGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM group to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'DeleteGroupRequest' },
)

export type DeleteGroupRequest = Static<typeof DeleteGroupRequestSchema>

export const DeleteInstanceProfileRequestSchema = Type.Object(
  {
    InstanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the instance profile to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'DeleteInstanceProfileRequest' },
)

export type DeleteInstanceProfileRequest = Static<typeof DeleteInstanceProfileRequestSchema>

export const DeleteLoginProfileRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user whose password you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'DeleteLoginProfileRequest' },
)

export type DeleteLoginProfileRequest = Static<typeof DeleteLoginProfileRequestSchema>

export const DeleteOpenIDConnectProviderRequestSchema = Type.Object(
  {
    OpenIDConnectProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM OpenID Connect provider resource object to delete. You can get a list of OpenID Connect provider resource ARNs by using the <a>ListOpenIDConnectProviders</a> operation.',
      }),
    ]),
  },
  { ref: 'DeleteOpenIDConnectProviderRequest' },
)

export type DeleteOpenIDConnectProviderRequest = Static<
  typeof DeleteOpenIDConnectProviderRequestSchema
>

export const DeletePolicyRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to delete.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'DeletePolicyRequest' },
)

export type DeletePolicyRequest = Static<typeof DeletePolicyRequestSchema>

export const DeletePolicyVersionRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy from which you want to delete a version.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    VersionId: Type.Intersect([
      PolicyVersionIdTypeSchema,
      Type.Any({
        description:
          '<p>The policy version to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consists of the lowercase letter \'v\' followed by one or two digits, and optionally followed by a period \'.\' and a string of letters and digits.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      }),
    ]),
  },
  { ref: 'DeletePolicyVersionRequest' },
)

export type DeletePolicyVersionRequest = Static<typeof DeletePolicyVersionRequestSchema>

export const DeleteRolePermissionsBoundaryRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          'The name (friendly name, not ARN) of the IAM role from which you want to remove the permissions boundary.',
      }),
    ]),
  },
  { ref: 'DeleteRolePermissionsBoundaryRequest' },
)

export type DeleteRolePermissionsBoundaryRequest = Static<
  typeof DeleteRolePermissionsBoundaryRequestSchema
>

export const DeleteRolePolicyRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) identifying the role that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the inline policy to delete from the specified IAM role.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'DeleteRolePolicyRequest' },
)

export type DeleteRolePolicyRequest = Static<typeof DeleteRolePolicyRequestSchema>

export const DeleteRoleRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the role to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'DeleteRoleRequest' },
)

export type DeleteRoleRequest = Static<typeof DeleteRoleRequestSchema>

export const DeleteSAMLProviderRequestSchema = Type.Object(
  {
    SAMLProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the SAML provider to delete.' }),
    ]),
  },
  { ref: 'DeleteSAMLProviderRequest' },
)

export type DeleteSAMLProviderRequest = Static<typeof DeleteSAMLProviderRequestSchema>

export const DeleteSSHPublicKeyRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    SSHPublicKeyId: Type.Intersect([
      PublicKeyIdTypeSchema,
      Type.Any({
        description:
          '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
  },
  { ref: 'DeleteSSHPublicKeyRequest' },
)

export type DeleteSSHPublicKeyRequest = Static<typeof DeleteSSHPublicKeyRequestSchema>

export const DeleteServerCertificateRequestSchema = Type.Object(
  {
    ServerCertificateName: Type.Intersect([
      ServerCertificateNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the server certificate you want to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'DeleteServerCertificateRequest' },
)

export type DeleteServerCertificateRequest = Static<typeof DeleteServerCertificateRequestSchema>

export const DeleteServiceLinkedRoleRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({ description: 'The name of the service-linked role to be deleted.' }),
    ]),
  },
  { ref: 'DeleteServiceLinkedRoleRequest' },
)

export type DeleteServiceLinkedRoleRequest = Static<typeof DeleteServiceLinkedRoleRequestSchema>

export const DeleteServiceSpecificCredentialRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the IAM user associated with the service-specific credential. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    ServiceSpecificCredentialId: Type.Intersect([
      ServiceSpecificCredentialIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier of the service-specific credential. You can get this value by calling <a>ListServiceSpecificCredentials</a>.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
  },
  { ref: 'DeleteServiceSpecificCredentialRequest' },
)

export type DeleteServiceSpecificCredentialRequest = Static<
  typeof DeleteServiceSpecificCredentialRequestSchema
>

export const DeleteSigningCertificateRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the user the signing certificate belongs to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    CertificateId: Type.Intersect([
      CertificateIdTypeSchema,
      Type.Any({
        description:
          '<p>The ID of the signing certificate to delete.</p> <p>The format of this parameter, as described by its <a href="http://wikipedia.org/wiki/regex">regex</a> pattern, is a string of characters that can be upper- or lower-cased letters or digits.</p>',
      }),
    ]),
  },
  { ref: 'DeleteSigningCertificateRequest' },
)

export type DeleteSigningCertificateRequest = Static<typeof DeleteSigningCertificateRequestSchema>

export const DeleteUserPermissionsBoundaryRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          'The name (friendly name, not ARN) of the IAM user from which you want to remove the permissions boundary.',
      }),
    ]),
  },
  { ref: 'DeleteUserPermissionsBoundaryRequest' },
)

export type DeleteUserPermissionsBoundaryRequest = Static<
  typeof DeleteUserPermissionsBoundaryRequestSchema
>

export const DeleteUserPolicyRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) identifying the user that the policy is embedded in.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The name identifying the policy document to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'DeleteUserPolicyRequest' },
)

export type DeleteUserPolicyRequest = Static<typeof DeleteUserPolicyRequestSchema>

export const DeleteUserRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user to delete.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'DeleteUserRequest' },
)

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const DeleteVirtualMFADeviceRequestSchema = Type.Object(
  {
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
      }),
    ]),
  },
  { ref: 'DeleteVirtualMFADeviceRequest' },
)

export type DeleteVirtualMFADeviceRequest = Static<typeof DeleteVirtualMFADeviceRequestSchema>

export const DetachGroupPolicyRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) of the IAM group to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'DetachGroupPolicyRequest' },
)

export type DetachGroupPolicyRequest = Static<typeof DetachGroupPolicyRequestSchema>

export const DetachRolePolicyRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) of the IAM role to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'DetachRolePolicyRequest' },
)

export type DetachRolePolicyRequest = Static<typeof DetachRolePolicyRequestSchema>

export const DetachUserPolicyRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) of the IAM user to detach the policy from.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy you want to detach.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'DetachUserPolicyRequest' },
)

export type DetachUserPolicyRequest = Static<typeof DetachUserPolicyRequestSchema>

export const AuthenticationCodeTypeSchema = Type.String({
  ref: 'authenticationCodeType',
  pattern: '[\\d]+',
  minLength: 6,
  maxLength: 6,
})

export type AuthenticationCodeType = Static<typeof AuthenticationCodeTypeSchema>

export const EnableMFADeviceRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user for whom you want to enable the MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          '<p>The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial number is the device ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: =,.@:/-</p>',
      }),
    ]),
    AuthenticationCode1: Type.Intersect([
      AuthenticationCodeTypeSchema,
      Type.Any({
        description:
          '<p>An authentication code emitted by the device. </p> <p>The format for this parameter is a string of six digits.</p> <important> <p>Submit your request immediately after generating the authentication codes. If you generate the codes and then wait too long to submit the request, the MFA device successfully associates with the user but the MFA device becomes out of sync. This happens because time-based one-time passwords (TOTP) expire after a short period of time. If this happens, you can <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_sync.html">resync the device</a>.</p> </important>',
      }),
    ]),
    AuthenticationCode2: Type.Intersect([
      AuthenticationCodeTypeSchema,
      Type.Any({
        description:
          '<p>A subsequent authentication code emitted by the device.</p> <p>The format for this parameter is a string of six digits.</p> <important> <p>Submit your request immediately after generating the authentication codes. If you generate the codes and then wait too long to submit the request, the MFA device successfully associates with the user but the MFA device becomes out of sync. This happens because time-based one-time passwords (TOTP) expire after a short period of time. If this happens, you can <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_sync.html">resync the device</a>.</p> </important>',
      }),
    ]),
  },
  { ref: 'EnableMFADeviceRequest' },
)

export type EnableMFADeviceRequest = Static<typeof EnableMFADeviceRequestSchema>

export const EvalDecisionSourceTypeSchema = Type.String({
  ref: 'EvalDecisionSourceType',
  minLength: 3,
  maxLength: 256,
})

export type EvalDecisionSourceType = Static<typeof EvalDecisionSourceTypeSchema>

export const OrganizationsPolicyIdTypeSchema = Type.String({
  ref: 'organizationsPolicyIdType',
  pattern: '^p-[0-9a-zA-Z_]{8,128}$',
})

export type OrganizationsPolicyIdType = Static<typeof OrganizationsPolicyIdTypeSchema>

export const GenerateOrganizationsAccessReportRequestSchema = Type.Object(
  {
    EntityPath: Type.Intersect([
      OrganizationsEntityPathTypeSchema,
      Type.Any({
        description:
          'The path of the Organizations entity (root, OU, or account). You can build an entity path using the known structure of your organization. For example, assume that your account ID is <code>123456789012</code> and its parent OU ID is <code>ou-rge0-awsabcde</code>. The organization root ID is <code>r-f6g7h8i9j0example</code> and your organization ID is <code>o-a1b2c3d4e5</code>. Your entity path is <code>o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-rge0-awsabcde/123456789012</code>.',
      }),
    ]),
    OrganizationsPolicyId: Type.Optional(
      Type.Intersect([
        OrganizationsPolicyIdTypeSchema,
        Type.Any({
          description:
            '<p>The identifier of the Organizations service control policy (SCP). This parameter is optional.</p> <p>This ID is used to generate information about when an account principal that is limited by the SCP attempted to access an Amazon Web Services service.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GenerateOrganizationsAccessReportRequest' },
)

export type GenerateOrganizationsAccessReportRequest = Static<
  typeof GenerateOrganizationsAccessReportRequestSchema
>

export const GenerateServiceLastAccessedDetailsRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The ARN of the IAM resource (user, group, role, or managed policy) used to generate information about when the resource was last used in an attempt to access an Amazon Web Services service.',
      }),
    ]),
    Granularity: Type.Optional(
      Type.Intersect([
        AccessAdvisorUsageGranularityTypeSchema,
        Type.Any({
          description:
            "The level of detail that you want to generate. You can specify whether you want to generate information about the last attempt to access services or actions. If you specify service-level granularity, this operation generates only service data. If you specify action-level granularity, it generates service and action data. If you don't include this optional parameter, the operation generates service data.",
        }),
      ]),
    ),
  },
  { ref: 'GenerateServiceLastAccessedDetailsRequest' },
)

export type GenerateServiceLastAccessedDetailsRequest = Static<
  typeof GenerateServiceLastAccessedDetailsRequestSchema
>

export const GetAccessKeyLastUsedRequestSchema = Type.Object(
  {
    AccessKeyId: Type.Intersect([
      AccessKeyIdTypeSchema,
      Type.Any({
        description:
          '<p>The identifier of an access key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
  },
  { ref: 'GetAccessKeyLastUsedRequest' },
)

export type GetAccessKeyLastUsedRequest = Static<typeof GetAccessKeyLastUsedRequestSchema>

export const EntityListTypeSchema = Type.Array(EntityTypeSchema, { ref: 'entityListType' })

export type EntityListType = Static<typeof EntityListTypeSchema>

export const MaxItemsTypeSchema = Type.Integer({ ref: 'maxItemsType', minimum: 1, maximum: 1000 })

export type MaxItemsType = Static<typeof MaxItemsTypeSchema>

export const GetAccountAuthorizationDetailsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        EntityListTypeSchema,
        Type.Any({
          description:
            '<p>A list of entity types used to filter the results. Only the entities that match the types you specify are included in the output. Use the value <code>LocalManagedPolicy</code> to include customer managed policies.</p> <p>The format for this parameter is a comma-separated (if more than one) list of strings. Each string value in the list must be one of the valid values listed below.</p>',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
  },
  { ref: 'GetAccountAuthorizationDetailsRequest' },
)

export type GetAccountAuthorizationDetailsRequest = Static<
  typeof GetAccountAuthorizationDetailsRequestSchema
>

export const SimulationPolicyListTypeSchema = Type.Array(PolicyDocumentTypeSchema, {
  ref: 'SimulationPolicyListType',
})

export type SimulationPolicyListType = Static<typeof SimulationPolicyListTypeSchema>

export const GetContextKeysForCustomPolicyRequestSchema = Type.Object(
  {
    PolicyInputList: Type.Intersect([
      SimulationPolicyListTypeSchema,
      Type.Any({
        description:
          '<p>A list of policies for which you want the list of context keys referenced in those policies. Each document is specified as a string containing the complete, valid JSON text of an IAM policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetContextKeysForCustomPolicyRequest' },
)

export type GetContextKeysForCustomPolicyRequest = Static<
  typeof GetContextKeysForCustomPolicyRequestSchema
>

export const GetContextKeysForPrincipalPolicyRequestSchema = Type.Object(
  {
    PolicySourceArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of a user, group, or role whose policies contain the context keys that you want listed. If you specify a user, the list includes context keys that are found in all policies that are attached to the user. The list also includes all groups that the user is a member of. If you pick a group or a role, then it includes only those context keys that are found in policies attached to that entity. Note that all parameters are shown in unencoded form here for clarity, but must be URL encoded to be included as a part of a real HTML request.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    PolicyInputList: Type.Optional(
      Type.Intersect([
        SimulationPolicyListTypeSchema,
        Type.Any({
          description:
            '<p>An optional list of additional policies for which you want the list of context keys that are referenced.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetContextKeysForPrincipalPolicyRequest' },
)

export type GetContextKeysForPrincipalPolicyRequest = Static<
  typeof GetContextKeysForPrincipalPolicyRequestSchema
>

export const GetGroupPolicyRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the group the policy is associated with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'GetGroupPolicyRequest' },
)

export type GetGroupPolicyRequest = Static<typeof GetGroupPolicyRequestSchema>

export const GetGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the group.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetGroupRequest' },
)

export type GetGroupRequest = Static<typeof GetGroupRequestSchema>

export const GetInstanceProfileRequestSchema = Type.Object(
  {
    InstanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the instance profile to get information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'GetInstanceProfileRequest' },
)

export type GetInstanceProfileRequest = Static<typeof GetInstanceProfileRequestSchema>

export const GetLoginProfileRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user whose login profile you want to retrieve.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'GetLoginProfileRequest' },
)

export type GetLoginProfileRequest = Static<typeof GetLoginProfileRequestSchema>

export const GetMFADeviceRequestSchema = Type.Object(
  {
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          'Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO security key <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html">ARNs</a>.',
      }),
    ]),
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({ description: 'The friendly name identifying the user.' }),
      ]),
    ),
  },
  { ref: 'GetMFADeviceRequest' },
)

export type GetMFADeviceRequest = Static<typeof GetMFADeviceRequestSchema>

export const GetOpenIDConnectProviderRequestSchema = Type.Object(
  {
    OpenIDConnectProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the OIDC provider resource object in IAM to get information for. You can get a list of OIDC provider resource ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'GetOpenIDConnectProviderRequest' },
)

export type GetOpenIDConnectProviderRequest = Static<typeof GetOpenIDConnectProviderRequestSchema>

export const SortKeyTypeSchema = Type.Union(
  [
    Type.Literal('SERVICE_NAMESPACE_ASCENDING'),
    Type.Literal('SERVICE_NAMESPACE_DESCENDING'),
    Type.Literal('LAST_AUTHENTICATED_TIME_ASCENDING'),
    Type.Literal('LAST_AUTHENTICATED_TIME_DESCENDING'),
  ],
  { ref: 'sortKeyType' },
)

export type SortKeyType = Static<typeof SortKeyTypeSchema>

export const GetOrganizationsAccessReportRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIDTypeSchema,
      Type.Any({
        description:
          'The identifier of the request generated by the <a>GenerateOrganizationsAccessReport</a> operation.',
      }),
    ]),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    SortKey: Type.Optional(
      Type.Intersect([
        SortKeyTypeSchema,
        Type.Any({
          description:
            'The key that is used to sort the results. If you choose the namespace key, the results are returned in alphabetical order. If you choose the time key, the results are sorted numerically by the date and time.',
        }),
      ]),
    ),
  },
  { ref: 'GetOrganizationsAccessReportRequest' },
)

export type GetOrganizationsAccessReportRequest = Static<
  typeof GetOrganizationsAccessReportRequestSchema
>

export const GetPolicyRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the managed policy that you want information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'GetPolicyRequest' },
)

export type GetPolicyRequest = Static<typeof GetPolicyRequestSchema>

export const GetPolicyVersionRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the managed policy that you want information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    VersionId: Type.Intersect([
      PolicyVersionIdTypeSchema,
      Type.Any({
        description:
          "<p>Identifies the policy version to retrieve.</p> <p>This parameter allows (through its <a href=\"http://wikipedia.org/wiki/regex\">regex pattern</a>) a string of characters that consists of the lowercase letter 'v' followed by one or two digits, and optionally followed by a period '.' and a string of letters and digits.</p>",
      }),
    ]),
  },
  { ref: 'GetPolicyVersionRequest' },
)

export type GetPolicyVersionRequest = Static<typeof GetPolicyVersionRequestSchema>

export const GetRolePolicyRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the role associated with the policy.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'GetRolePolicyRequest' },
)

export type GetRolePolicyRequest = Static<typeof GetRolePolicyRequestSchema>

export const GetRoleRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM role to get information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'GetRoleRequest' },
)

export type GetRoleRequest = Static<typeof GetRoleRequestSchema>

export const GetSAMLProviderRequestSchema = Type.Object(
  {
    SAMLProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the SAML provider resource object in IAM to get information about.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'GetSAMLProviderRequest' },
)

export type GetSAMLProviderRequest = Static<typeof GetSAMLProviderRequestSchema>

export const EncodingTypeSchema = Type.Union([Type.Literal('SSH'), Type.Literal('PEM')], {
  ref: 'encodingType',
})

export type EncodingType = Static<typeof EncodingTypeSchema>

export const GetSSHPublicKeyRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    SSHPublicKeyId: Type.Intersect([
      PublicKeyIdTypeSchema,
      Type.Any({
        description:
          '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
    Encoding: Type.Intersect([
      EncodingTypeSchema,
      Type.Any({
        description:
          'Specifies the public key encoding format to use in the response. To retrieve the public key in ssh-rsa format, use <code>SSH</code>. To retrieve the public key in PEM format, use <code>PEM</code>.',
      }),
    ]),
  },
  { ref: 'GetSSHPublicKeyRequest' },
)

export type GetSSHPublicKeyRequest = Static<typeof GetSSHPublicKeyRequestSchema>

export const GetServerCertificateRequestSchema = Type.Object(
  {
    ServerCertificateName: Type.Intersect([
      ServerCertificateNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the server certificate you want to retrieve information about.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'GetServerCertificateRequest' },
)

export type GetServerCertificateRequest = Static<typeof GetServerCertificateRequestSchema>

export const GetServiceLastAccessedDetailsRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIDTypeSchema,
      Type.Any({
        description:
          'The ID of the request generated by the <a>GenerateServiceLastAccessedDetails</a> operation. The <code>JobId</code> returned by <code>GenerateServiceLastAccessedDetail</code> must be used by the same role within a session, or by the same user when used to call <code>GetServiceLastAccessedDetail</code>.',
      }),
    ]),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
  },
  { ref: 'GetServiceLastAccessedDetailsRequest' },
)

export type GetServiceLastAccessedDetailsRequest = Static<
  typeof GetServiceLastAccessedDetailsRequestSchema
>

export const GetServiceLastAccessedDetailsWithEntitiesRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIDTypeSchema,
      Type.Any({
        description:
          'The ID of the request generated by the <code>GenerateServiceLastAccessedDetails</code> operation.',
      }),
    ]),
    ServiceNamespace: Type.Intersect([
      ServiceNamespaceTypeSchema,
      Type.Any({
        description:
          '<p>The service namespace for an Amazon Web Services service. Provide the service namespace to learn when the IAM entity last attempted to access the specified service.</p> <p>To learn the service namespace for a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>IAM User Guide</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
  },
  { ref: 'GetServiceLastAccessedDetailsWithEntitiesRequest' },
)

export type GetServiceLastAccessedDetailsWithEntitiesRequest = Static<
  typeof GetServiceLastAccessedDetailsWithEntitiesRequestSchema
>

export const GetServiceLinkedRoleDeletionStatusRequestSchema = Type.Object(
  {
    DeletionTaskId: Type.Intersect([
      DeletionTaskIdTypeSchema,
      Type.Any({
        description:
          'The deletion task identifier. This identifier is returned by the <a>DeleteServiceLinkedRole</a> operation in the format <code>task/aws-service-role/&lt;service-principal-name&gt;/&lt;role-name&gt;/&lt;task-uuid&gt;</code>.',
      }),
    ]),
  },
  { ref: 'GetServiceLinkedRoleDeletionStatusRequest' },
)

export type GetServiceLinkedRoleDeletionStatusRequest = Static<
  typeof GetServiceLinkedRoleDeletionStatusRequestSchema
>

export const GetUserPolicyRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user who the policy is associated with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the policy document to get.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'GetUserPolicyRequest' },
)

export type GetUserPolicyRequest = Static<typeof GetUserPolicyRequestSchema>

export const GetUserRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the user to get information about.</p> <p>This parameter is optional. If it is not included, it defaults to the user making the request. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetUserRequest' },
)

export type GetUserRequest = Static<typeof GetUserRequestSchema>

export const ListAccessKeysRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the user.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListAccessKeysRequest' },
)

export type ListAccessKeysRequest = Static<typeof ListAccessKeysRequestSchema>

export const ListAccountAliasesRequestSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListAccountAliasesRequest' },
)

export type ListAccountAliasesRequest = Static<typeof ListAccountAliasesRequestSchema>

export const ListAttachedGroupPoliciesRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) of the group to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PathPrefix: Type.Optional(
      Type.Intersect([
        PolicyPathTypeSchema,
        Type.Any({
          description:
            '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListAttachedGroupPoliciesRequest' },
)

export type ListAttachedGroupPoliciesRequest = Static<typeof ListAttachedGroupPoliciesRequestSchema>

export const ListAttachedRolePoliciesRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) of the role to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PathPrefix: Type.Optional(
      Type.Intersect([
        PolicyPathTypeSchema,
        Type.Any({
          description:
            '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListAttachedRolePoliciesRequest' },
)

export type ListAttachedRolePoliciesRequest = Static<typeof ListAttachedRolePoliciesRequestSchema>

export const ListAttachedUserPoliciesRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name (friendly name, not ARN) of the user to list attached policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PathPrefix: Type.Optional(
      Type.Intersect([
        PolicyPathTypeSchema,
        Type.Any({
          description:
            '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListAttachedUserPoliciesRequest' },
)

export type ListAttachedUserPoliciesRequest = Static<typeof ListAttachedUserPoliciesRequestSchema>

export const PolicyUsageTypeSchema = Type.Union(
  [Type.Literal('PermissionsPolicy'), Type.Literal('PermissionsBoundary')],
  {
    ref: 'PolicyUsageType',
    description:
      '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
  },
)

export type PolicyUsageType = Static<typeof PolicyUsageTypeSchema>

export const ListEntitiesForPolicyRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy for which you want the versions.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    EntityFilter: Type.Optional(
      Type.Intersect([
        EntityTypeSchema,
        Type.Any({
          description:
            '<p>The entity type to use for filtering the results.</p> <p>For example, when <code>EntityFilter</code> is <code>Role</code>, only the roles that are attached to the specified policy are returned. This parameter is optional. If it is not included, all attached entities (users, groups, and roles) are returned. The argument for this parameter must be one of the valid values listed below.</p>',
        }),
      ]),
    ),
    PathPrefix: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p>The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all entities.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    PolicyUsageFilter: Type.Optional(
      Type.Intersect([
        PolicyUsageTypeSchema,
        Type.Any({
          description:
            '<p>The policy usage method to use for filtering the results.</p> <p>To list only permissions policies, set <code>PolicyUsageFilter</code> to <code>PermissionsPolicy</code>. To list only the policies used to set permissions boundaries, set the value to <code>PermissionsBoundary</code>.</p> <p>This parameter is optional. If it is not included, all policies are returned. </p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListEntitiesForPolicyRequest' },
)

export type ListEntitiesForPolicyRequest = Static<typeof ListEntitiesForPolicyRequestSchema>

export const ListGroupPoliciesRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the group to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupPoliciesRequest' },
)

export type ListGroupPoliciesRequest = Static<typeof ListGroupPoliciesRequestSchema>

export const ListGroupsForUserRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user to list groups for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsForUserRequest' },
)

export type ListGroupsForUserRequest = Static<typeof ListGroupsForUserRequestSchema>

export const PathPrefixTypeSchema = Type.String({
  ref: 'pathPrefixType',
  pattern: '\\u002F[\\u0021-\\u007F]*',
  minLength: 1,
  maxLength: 512,
})

export type PathPrefixType = Static<typeof PathPrefixTypeSchema>

export const ListGroupsRequestSchema = Type.Object(
  {
    PathPrefix: Type.Optional(
      Type.Intersect([
        PathPrefixTypeSchema,
        Type.Any({
          description:
            '<p> The path prefix for filtering the results. For example, the prefix <code>/division_abc/subdivision_xyz/</code> gets all groups whose path starts with <code>/division_abc/subdivision_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all groups. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsRequest' },
)

export type ListGroupsRequest = Static<typeof ListGroupsRequestSchema>

export const ListInstanceProfileTagsRequestSchema = Type.Object(
  {
    InstanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM instance profile whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceProfileTagsRequest' },
)

export type ListInstanceProfileTagsRequest = Static<typeof ListInstanceProfileTagsRequestSchema>

export const ListInstanceProfilesForRoleRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the role to list instance profiles for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceProfilesForRoleRequest' },
)

export type ListInstanceProfilesForRoleRequest = Static<
  typeof ListInstanceProfilesForRoleRequestSchema
>

export const ListInstanceProfilesRequestSchema = Type.Object(
  {
    PathPrefix: Type.Optional(
      Type.Intersect([
        PathPrefixTypeSchema,
        Type.Any({
          description:
            '<p> The path prefix for filtering the results. For example, the prefix <code>/application_abc/component_xyz/</code> gets all instance profiles whose path starts with <code>/application_abc/component_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all instance profiles. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceProfilesRequest' },
)

export type ListInstanceProfilesRequest = Static<typeof ListInstanceProfilesRequestSchema>

export const ListMFADeviceTagsRequestSchema = Type.Object(
  {
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          '<p>The unique identifier for the IAM virtual MFA device whose tags you want to see. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListMFADeviceTagsRequest' },
)

export type ListMFADeviceTagsRequest = Static<typeof ListMFADeviceTagsRequestSchema>

export const ListMFADevicesRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the user whose MFA devices you want to list.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListMFADevicesRequest' },
)

export type ListMFADevicesRequest = Static<typeof ListMFADevicesRequestSchema>

export const ListOpenIDConnectProviderTagsRequestSchema = Type.Object(
  {
    OpenIDConnectProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the OpenID Connect (OIDC) identity provider whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListOpenIDConnectProviderTagsRequest' },
)

export type ListOpenIDConnectProviderTagsRequest = Static<
  typeof ListOpenIDConnectProviderTagsRequestSchema
>

export const ListOpenIDConnectProvidersRequestSchema = Type.Object(
  {},
  { ref: 'ListOpenIDConnectProvidersRequest' },
)

export type ListOpenIDConnectProvidersRequest = Static<
  typeof ListOpenIDConnectProvidersRequestSchema
>

export const ServiceNamespaceListTypeSchema = Type.Array(ServiceNamespaceTypeSchema, {
  ref: 'serviceNamespaceListType',
  minItems: 1,
  maxItems: 200,
})

export type ServiceNamespaceListType = Static<typeof ServiceNamespaceListTypeSchema>

export const ListPoliciesGrantingServiceAccessRequestSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    Arn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          'The ARN of the IAM identity (user, group, or role) whose policies you want to list.',
      }),
    ]),
    ServiceNamespaces: Type.Intersect([
      ServiceNamespaceListTypeSchema,
      Type.Any({
        description:
          '<p>The service namespace for the Amazon Web Services services whose policies you want to list.</p> <p>To learn the service namespace for a service, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>IAM User Guide</i>. Choose the name of the service to view details for that service. In the first paragraph, find the service prefix. For example, <code>(service prefix: a4b)</code>. For more information about service namespaces, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services service namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'ListPoliciesGrantingServiceAccessRequest' },
)

export type ListPoliciesGrantingServiceAccessRequest = Static<
  typeof ListPoliciesGrantingServiceAccessRequestSchema
>

export const PolicyScopeTypeSchema = Type.Union(
  [Type.Literal('All'), Type.Literal('AWS'), Type.Literal('Local')],
  { ref: 'policyScopeType' },
)

export type PolicyScopeType = Static<typeof PolicyScopeTypeSchema>

export const ListPoliciesRequestSchema = Type.Object(
  {
    Scope: Type.Optional(
      Type.Intersect([
        PolicyScopeTypeSchema,
        Type.Any({
          description:
            '<p>The scope to use for filtering the results.</p> <p>To list only Amazon Web Services managed policies, set <code>Scope</code> to <code>AWS</code>. To list only the customer managed policies in your Amazon Web Services account, set <code>Scope</code> to <code>Local</code>.</p> <p>This parameter is optional. If it is not included, or if it is set to <code>All</code>, all policies are returned.</p>',
        }),
      ]),
    ),
    OnlyAttached: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p>A flag to filter the results to only the attached policies.</p> <p>When <code>OnlyAttached</code> is <code>true</code>, the returned list contains only the policies that are attached to an IAM user, group, or role. When <code>OnlyAttached</code> is <code>false</code>, or when the parameter is not included, all policies are returned.</p>',
        }),
      ]),
    ),
    PathPrefix: Type.Optional(
      Type.Intersect([
        PolicyPathTypeSchema,
        Type.Any({
          description:
            'The path prefix for filtering the results. This parameter is optional. If it is not included, it defaults to a slash (/), listing all policies. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.',
        }),
      ]),
    ),
    PolicyUsageFilter: Type.Optional(
      Type.Intersect([
        PolicyUsageTypeSchema,
        Type.Any({
          description:
            '<p>The policy usage method to use for filtering the results.</p> <p>To list only permissions policies, set <code>PolicyUsageFilter</code> to <code>PermissionsPolicy</code>. To list only the policies used to set permissions boundaries, set the value to <code>PermissionsBoundary</code>.</p> <p>This parameter is optional. If it is not included, all policies are returned. </p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListPoliciesRequest' },
)

export type ListPoliciesRequest = Static<typeof ListPoliciesRequestSchema>

export const ListPolicyTagsRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the IAM customer managed policy whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListPolicyTagsRequest' },
)

export type ListPolicyTagsRequest = Static<typeof ListPolicyTagsRequestSchema>

export const ListPolicyVersionsRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy for which you want the versions.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListPolicyVersionsRequest' },
)

export type ListPolicyVersionsRequest = Static<typeof ListPolicyVersionsRequestSchema>

export const ListRolePoliciesRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the role to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListRolePoliciesRequest' },
)

export type ListRolePoliciesRequest = Static<typeof ListRolePoliciesRequestSchema>

export const ListRoleTagsRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM role for which you want to see the list of tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListRoleTagsRequest' },
)

export type ListRoleTagsRequest = Static<typeof ListRoleTagsRequestSchema>

export const ListRolesRequestSchema = Type.Object(
  {
    PathPrefix: Type.Optional(
      Type.Intersect([
        PathPrefixTypeSchema,
        Type.Any({
          description:
            '<p> The path prefix for filtering the results. For example, the prefix <code>/application_abc/component_xyz/</code> gets all roles whose path starts with <code>/application_abc/component_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all roles. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListRolesRequest' },
)

export type ListRolesRequest = Static<typeof ListRolesRequestSchema>

export const ListSAMLProviderTagsRequestSchema = Type.Object(
  {
    SAMLProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the Security Assertion Markup Language (SAML) identity provider whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListSAMLProviderTagsRequest' },
)

export type ListSAMLProviderTagsRequest = Static<typeof ListSAMLProviderTagsRequestSchema>

export const ListSAMLProvidersRequestSchema = Type.Object({}, { ref: 'ListSAMLProvidersRequest' })

export type ListSAMLProvidersRequest = Static<typeof ListSAMLProvidersRequestSchema>

export const ListSSHPublicKeysRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the IAM user to list SSH public keys for. If none is specified, the <code>UserName</code> field is determined implicitly based on the Amazon Web Services access key used to sign the request.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListSSHPublicKeysRequest' },
)

export type ListSSHPublicKeysRequest = Static<typeof ListSSHPublicKeysRequestSchema>

export const ListServerCertificateTagsRequestSchema = Type.Object(
  {
    ServerCertificateName: Type.Intersect([
      ServerCertificateNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM server certificate whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListServerCertificateTagsRequest' },
)

export type ListServerCertificateTagsRequest = Static<typeof ListServerCertificateTagsRequestSchema>

export const ListServerCertificatesRequestSchema = Type.Object(
  {
    PathPrefix: Type.Optional(
      Type.Intersect([
        PathPrefixTypeSchema,
        Type.Any({
          description:
            '<p> The path prefix for filtering the results. For example: <code>/company/servercerts</code> would get all server certificates for which the path starts with <code>/company/servercerts</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all server certificates. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListServerCertificatesRequest' },
)

export type ListServerCertificatesRequest = Static<typeof ListServerCertificatesRequestSchema>

export const ListServiceSpecificCredentialsRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the user whose service-specific credentials you want information about. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({
          description:
            'Filters the returned results to only those for the specified Amazon Web Services service. If not specified, then Amazon Web Services returns service-specific credentials for all services.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceSpecificCredentialsRequest' },
)

export type ListServiceSpecificCredentialsRequest = Static<
  typeof ListServiceSpecificCredentialsRequestSchema
>

export const ListSigningCertificatesRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the IAM user whose signing certificates you want to examine.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListSigningCertificatesRequest' },
)

export type ListSigningCertificatesRequest = Static<typeof ListSigningCertificatesRequestSchema>

export const ListUserPoliciesRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user to list policies for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListUserPoliciesRequest' },
)

export type ListUserPoliciesRequest = Static<typeof ListUserPoliciesRequestSchema>

export const ListUserTagsRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user whose tags you want to see.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListUserTagsRequest' },
)

export type ListUserTagsRequest = Static<typeof ListUserTagsRequestSchema>

export const ListUsersRequestSchema = Type.Object(
  {
    PathPrefix: Type.Optional(
      Type.Intersect([
        PathPrefixTypeSchema,
        Type.Any({
          description:
            '<p> The path prefix for filtering the results. For example: <code>/division_abc/subdivision_xyz/</code>, which would get all user names whose path starts with <code>/division_abc/subdivision_xyz/</code>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing all user names. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListUsersRequest' },
)

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const AssignmentStatusTypeSchema = Type.Union(
  [Type.Literal('Assigned'), Type.Literal('Unassigned'), Type.Literal('Any')],
  { ref: 'assignmentStatusType' },
)

export type AssignmentStatusType = Static<typeof AssignmentStatusTypeSchema>

export const ListVirtualMFADevicesRequestSchema = Type.Object(
  {
    AssignmentStatus: Type.Optional(
      Type.Intersect([
        AssignmentStatusTypeSchema,
        Type.Any({
          description:
            ' The status (<code>Unassigned</code> or <code>Assigned</code>) of the devices to list. If you do not specify an <code>AssignmentStatus</code>, the operation defaults to <code>Any</code>, which lists both assigned and unassigned virtual MFA devices.,',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListVirtualMFADevicesRequest' },
)

export type ListVirtualMFADevicesRequest = Static<typeof ListVirtualMFADevicesRequestSchema>

export const PutGroupPolicyRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the group to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-.</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'PutGroupPolicyRequest' },
)

export type PutGroupPolicyRequest = Static<typeof PutGroupPolicyRequestSchema>

export const PutRolePermissionsBoundaryRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          'The name (friendly name, not ARN) of the IAM role for which you want to set the permissions boundary.',
      }),
    ]),
    PermissionsBoundary: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the managed policy that is used to set the permissions boundary for the role.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
      }),
    ]),
  },
  { ref: 'PutRolePermissionsBoundaryRequest' },
)

export type PutRolePermissionsBoundaryRequest = Static<
  typeof PutRolePermissionsBoundaryRequestSchema
>

export const PutRolePolicyRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the role to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'PutRolePolicyRequest' },
)

export type PutRolePolicyRequest = Static<typeof PutRolePolicyRequestSchema>

export const PutUserPermissionsBoundaryRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          'The name (friendly name, not ARN) of the IAM user for which you want to set the permissions boundary.',
      }),
    ]),
    PermissionsBoundary: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the managed policy that is used to set the permissions boundary for the user.</p> <p>A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types </a> in the <i>IAM User Guide</i>.</p>',
      }),
    ]),
  },
  { ref: 'PutUserPermissionsBoundaryRequest' },
)

export type PutUserPermissionsBoundaryRequest = Static<
  typeof PutUserPermissionsBoundaryRequestSchema
>

export const PutUserPolicyRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user to associate the policy with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the policy document.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The policy document.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'PutUserPolicyRequest' },
)

export type PutUserPolicyRequest = Static<typeof PutUserPolicyRequestSchema>

export const RemoveClientIDFromOpenIDConnectProviderRequestSchema = Type.Object(
  {
    OpenIDConnectProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource to remove the client ID from. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    ClientID: Type.Intersect([
      ClientIDTypeSchema,
      Type.Any({
        description:
          'The client ID (also known as audience) to remove from the IAM OIDC provider resource. For more information about client IDs, see <a>CreateOpenIDConnectProvider</a>.',
      }),
    ]),
  },
  { ref: 'RemoveClientIDFromOpenIDConnectProviderRequest' },
)

export type RemoveClientIDFromOpenIDConnectProviderRequest = Static<
  typeof RemoveClientIDFromOpenIDConnectProviderRequestSchema
>

export const RemoveRoleFromInstanceProfileRequestSchema = Type.Object(
  {
    InstanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the instance profile to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the role to remove.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'RemoveRoleFromInstanceProfileRequest' },
)

export type RemoveRoleFromInstanceProfileRequest = Static<
  typeof RemoveRoleFromInstanceProfileRequestSchema
>

export const RemoveUserFromGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the group to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user to remove.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
  },
  { ref: 'RemoveUserFromGroupRequest' },
)

export type RemoveUserFromGroupRequest = Static<typeof RemoveUserFromGroupRequestSchema>

export const ResetServiceSpecificCredentialRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the IAM user associated with the service-specific credential. If this value is not specified, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    ServiceSpecificCredentialId: Type.Intersect([
      ServiceSpecificCredentialIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier of the service-specific credential.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
  },
  { ref: 'ResetServiceSpecificCredentialRequest' },
)

export type ResetServiceSpecificCredentialRequest = Static<
  typeof ResetServiceSpecificCredentialRequestSchema
>

export const ResourceHandlingOptionTypeSchema = Type.String({
  ref: 'ResourceHandlingOptionType',
  minLength: 1,
  maxLength: 64,
})

export type ResourceHandlingOptionType = Static<typeof ResourceHandlingOptionTypeSchema>

export const ResourceNameListTypeSchema = Type.Array(ResourceNameTypeSchema, {
  ref: 'ResourceNameListType',
})

export type ResourceNameListType = Static<typeof ResourceNameListTypeSchema>

export const ResyncMFADeviceRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user whose MFA device you want to resynchronize.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          '<p>Serial number that uniquely identifies the MFA device.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    AuthenticationCode1: Type.Intersect([
      AuthenticationCodeTypeSchema,
      Type.Any({
        description:
          '<p>An authentication code emitted by the device.</p> <p>The format for this parameter is a sequence of six digits.</p>',
      }),
    ]),
    AuthenticationCode2: Type.Intersect([
      AuthenticationCodeTypeSchema,
      Type.Any({
        description:
          '<p>A subsequent authentication code emitted by the device.</p> <p>The format for this parameter is a sequence of six digits.</p>',
      }),
    ]),
  },
  { ref: 'ResyncMFADeviceRequest' },
)

export type ResyncMFADeviceRequest = Static<typeof ResyncMFADeviceRequestSchema>

export const SetDefaultPolicyVersionRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM policy whose default version you want to set.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    VersionId: Type.Intersect([
      PolicyVersionIdTypeSchema,
      Type.Any({
        description:
          '<p>The version of the policy to set as the default (operative) version.</p> <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed policies</a> in the <i>IAM User Guide</i>.</p>',
      }),
    ]),
  },
  { ref: 'SetDefaultPolicyVersionRequest' },
)

export type SetDefaultPolicyVersionRequest = Static<typeof SetDefaultPolicyVersionRequestSchema>

export const GlobalEndpointTokenVersionSchema = Type.Union(
  [Type.Literal('v1Token'), Type.Literal('v2Token')],
  { ref: 'globalEndpointTokenVersion' },
)

export type GlobalEndpointTokenVersion = Static<typeof GlobalEndpointTokenVersionSchema>

export const SetSecurityTokenServicePreferencesRequestSchema = Type.Object(
  {
    GlobalEndpointTokenVersion: Type.Intersect([
      GlobalEndpointTokenVersionSchema,
      Type.Any({
        description:
          '<p>The version of the global endpoint token. Version 1 tokens are valid only in Amazon Web Services Regions that are available by default. These tokens do not work in manually enabled Regions, such as Asia Pacific (Hong Kong). Version 2 tokens are valid in all Regions. However, version 2 tokens are longer and might affect systems where you temporarily store tokens.</p> <p>For information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and deactivating STS in an Amazon Web Services Region</a> in the <i>IAM User Guide</i>.</p>',
      }),
    ]),
  },
  { ref: 'SetSecurityTokenServicePreferencesRequest' },
)

export type SetSecurityTokenServicePreferencesRequest = Static<
  typeof SetSecurityTokenServicePreferencesRequestSchema
>

export const SimulateCustomPolicyRequestSchema = Type.Object(
  {
    PolicyInputList: Type.Intersect([
      SimulationPolicyListTypeSchema,
      Type.Any({
        description:
          '<p>A list of policy documents to include in the simulation. Each document is specified as a string containing the complete, valid JSON text of an IAM policy. Do not include any resource-based policies in this parameter. Any resource-based policy must be submitted with the <code>ResourcePolicy</code> parameter. The policies cannot be "scope-down" policies, such as you could include in a call to <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetFederationToken.html">GetFederationToken</a> or one of the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_AssumeRole.html">AssumeRole</a> API operations. In other words, do not use policies designed to restrict what a user can do while using the temporary credentials.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
    PermissionsBoundaryPolicyInputList: Type.Optional(
      Type.Intersect([
        SimulationPolicyListTypeSchema,
        Type.Any({
          description:
            '<p>The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that an IAM entity can have. You can input only one permissions boundary when you pass a policy to this operation. For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>. The policy input is specified as a string that contains the complete, valid JSON text of a permissions boundary policy.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
      ]),
    ),
    ActionNames: Type.Intersect([
      ActionNameListTypeSchema,
      Type.Any({
        description:
          'A list of names of API operations to evaluate in the simulation. Each operation is evaluated against each resource. Each operation must include the service identifier, such as <code>iam:CreateUser</code>. This operation does not support using wildcards (*) in an action name.',
      }),
    ]),
    ResourceArns: Type.Optional(
      Type.Intersect([
        ResourceNameListTypeSchema,
        Type.Any({
          description:
            '<p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value defaults to <code>*</code> (all resources). Each API in the <code>ActionNames</code> parameter is evaluated for each resource in this list. The simulation determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that don\'t exist in your account.</p> <p>The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the simulation, then you must include the policy as a string in the <code>ResourcePolicy</code> parameter.</p> <p>If you include a <code>ResourcePolicy</code>, then it must be applicable to all of the resources included in the simulation or you receive an invalid input error.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        }),
      ]),
    ),
    ResourcePolicy: Type.Optional(
      Type.Intersect([
        PolicyDocumentTypeSchema,
        Type.Any({
          description:
            '<p>A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this policy attached. You can include only one resource-based policy in a simulation.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        }),
      ]),
    ),
    ResourceOwner: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({
          description:
            '<p>An ARN representing the Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its owner in the resource ARN. Examples of resource ARNs include an S3 bucket or object. If <code>ResourceOwner</code> is specified, it is also used as the account owner of any <code>ResourcePolicy</code> included in the simulation. If the <code>ResourceOwner</code> parameter is not specified, then the owner of the resources and the resource policy defaults to the account of the identity provided in <code>CallerArn</code>. This parameter is required only if you specify a resource-based policy and account that owns the resource is different from the account that owns the simulated calling user <code>CallerArn</code>.</p> <p>The ARN for an account uses the following syntax: <code>arn:aws:iam::<i>AWS-account-ID</i>:root</code>. For example, to represent the account with the 112233445566 ID, use the following ARN: <code>arn:aws:iam::112233445566-ID:root</code>. </p>',
        }),
      ]),
    ),
    CallerArn: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({
          description:
            "<p>The ARN of the IAM user that you want to use as the simulated caller of the API operations. <code>CallerArn</code> is required if you include a <code>ResourcePolicy</code> so that the policy's <code>Principal</code> element has a value to use in evaluating the policy.</p> <p>You can specify only the ARN of an IAM user. You cannot specify the ARN of an assumed role, federated user, or a service principal.</p>",
        }),
      ]),
    ),
    ContextEntries: Type.Optional(
      Type.Intersect([
        ContextEntryListTypeSchema,
        Type.Any({
          description:
            'A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated IAM permissions policies, the corresponding value is supplied.',
        }),
      ]),
    ),
    ResourceHandlingOption: Type.Optional(
      Type.Intersect([
        ResourceHandlingOptionTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the simulation.</p> <p>Each of the EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an EBS volume, then you must specify that volume as a resource. If the EC2 scenario includes VPC, then you must supply the network interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p> <b>EC2-VPC-InstanceStore</b> </p> <p>instance, image, security group, network interface</p> </li> <li> <p> <b>EC2-VPC-InstanceStore-Subnet</b> </p> <p>instance, image, security group, network interface, subnet</p> </li> <li> <p> <b>EC2-VPC-EBS</b> </p> <p>instance, image, security group, network interface, volume</p> </li> <li> <p> <b>EC2-VPC-EBS-Subnet</b> </p> <p>instance, image, security group, network interface, subnet, volume</p> </li> </ul>',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
  },
  { ref: 'SimulateCustomPolicyRequest' },
)

export type SimulateCustomPolicyRequest = Static<typeof SimulateCustomPolicyRequestSchema>

export const SimulatePrincipalPolicyRequestSchema = Type.Object(
  {
    PolicySourceArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of a user, group, or role whose policies you want to include in the simulation. If you specify a user, group, or role, the simulation includes all policies that are associated with that entity. If you specify a user, the simulation also includes all policies that are attached to any groups the user belongs to.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    PolicyInputList: Type.Optional(
      Type.Intersect([
        SimulationPolicyListTypeSchema,
        Type.Any({
          description:
            '<p>An optional list of additional policy documents to include in the simulation. Each document is specified as a string containing the complete, valid JSON text of an IAM policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
      ]),
    ),
    PermissionsBoundaryPolicyInputList: Type.Optional(
      Type.Intersect([
        SimulationPolicyListTypeSchema,
        Type.Any({
          description:
            '<p>The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that the entity can have. You can input only one permissions boundary when you pass a policy to this operation. An IAM entity can only have one permissions boundary in effect at a time. For example, if a permissions boundary is attached to an entity and you pass in a different permissions boundary policy using this parameter, then the new permissions boundary policy is used for the simulation. For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>. The policy input is specified as a string containing the complete, valid JSON text of a permissions boundary policy.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
      ]),
    ),
    ActionNames: Type.Intersect([
      ActionNameListTypeSchema,
      Type.Any({
        description:
          'A list of names of API operations to evaluate in the simulation. Each operation is evaluated for each resource. Each operation must include the service identifier, such as <code>iam:CreateUser</code>.',
      }),
    ]),
    ResourceArns: Type.Optional(
      Type.Intersect([
        ResourceNameListTypeSchema,
        Type.Any({
          description:
            '<p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value defaults to <code>*</code> (all resources). Each API in the <code>ActionNames</code> parameter is evaluated for each resource in this list. The simulation determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that don\'t exist in your account.</p> <p>The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the simulation, then you must include the policy as a string in the <code>ResourcePolicy</code> parameter.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        }),
      ]),
    ),
    ResourcePolicy: Type.Optional(
      Type.Intersect([
        PolicyDocumentTypeSchema,
        Type.Any({
          description:
            '<p>A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this policy attached. You can include only one resource-based policy in a simulation.</p> <p>The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <note> <p>Simulation of resource-based policies isn\'t supported for IAM roles.</p> </note>',
        }),
      ]),
    ),
    ResourceOwner: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({
          description:
            'An Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its owner in the resource ARN. Examples of resource ARNs include an S3 bucket or object. If <code>ResourceOwner</code> is specified, it is also used as the account owner of any <code>ResourcePolicy</code> included in the simulation. If the <code>ResourceOwner</code> parameter is not specified, then the owner of the resources and the resource policy defaults to the account of the identity provided in <code>CallerArn</code>. This parameter is required only if you specify a resource-based policy and account that owns the resource is different from the account that owns the simulated calling user <code>CallerArn</code>.',
        }),
      ]),
    ),
    CallerArn: Type.Optional(
      Type.Intersect([
        ResourceNameTypeSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM user that you want to specify as the simulated caller of the API operations. If you do not specify a <code>CallerArn</code>, it defaults to the ARN of the user that you specify in <code>PolicySourceArn</code>, if you specified a user. If you include both a <code>PolicySourceArn</code> (for example, <code>arn:aws:iam::123456789012:user/David</code>) and a <code>CallerArn</code> (for example, <code>arn:aws:iam::123456789012:user/Bob</code>), the result is that you simulate calling the API operations as Bob, as if Bob had David\'s policies.</p> <p>You can specify only the ARN of an IAM user. You cannot specify the ARN of an assumed role, federated user, or a service principal.</p> <p> <code>CallerArn</code> is required if you include a <code>ResourcePolicy</code> and the <code>PolicySourceArn</code> is not the ARN for an IAM user. This is required so that the resource-based policy\'s <code>Principal</code> element has a value to use in evaluating the policy.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
      ]),
    ),
    ContextEntries: Type.Optional(
      Type.Intersect([
        ContextEntryListTypeSchema,
        Type.Any({
          description:
            'A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated IAM permissions policies, the corresponding value is supplied.',
        }),
      ]),
    ),
    ResourceHandlingOption: Type.Optional(
      Type.Intersect([
        ResourceHandlingOptionTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the simulation.</p> <p>Each of the EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an EBS volume, then you must specify that volume as a resource. If the EC2 scenario includes VPC, then you must supply the network interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p> <b>EC2-VPC-InstanceStore</b> </p> <p>instance, image, security group, network interface</p> </li> <li> <p> <b>EC2-VPC-InstanceStore-Subnet</b> </p> <p>instance, image, security group, network interface, subnet</p> </li> <li> <p> <b>EC2-VPC-EBS</b> </p> <p>instance, image, security group, network interface, volume</p> </li> <li> <p> <b>EC2-VPC-EBS-Subnet</b> </p> <p>instance, image, security group, network interface, subnet, volume</p> </li> </ul>',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsTypeSchema,
        Type.Any({
          description:
            '<p>Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist beyond the maximum you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p> <p>If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there are more results available. In that case, the <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent call that tells the service where to continue from.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerTypeSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it to the value of the <code>Marker</code> element in the response that you received to indicate where the next call should start.',
        }),
      ]),
    ),
  },
  { ref: 'SimulatePrincipalPolicyRequest' },
)

export type SimulatePrincipalPolicyRequest = Static<typeof SimulatePrincipalPolicyRequestSchema>

export const TagInstanceProfileRequestSchema = Type.Object(
  {
    InstanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM instance profile to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that you want to attach to the IAM instance profile. Each tag consists of a key name and an associated value.',
      }),
    ]),
  },
  { ref: 'TagInstanceProfileRequest' },
)

export type TagInstanceProfileRequest = Static<typeof TagInstanceProfileRequestSchema>

export const TagMFADeviceRequestSchema = Type.Object(
  {
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          '<p>The unique identifier for the IAM virtual MFA device to which you want to add tags. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that you want to attach to the IAM virtual MFA device. Each tag consists of a key name and an associated value.',
      }),
    ]),
  },
  { ref: 'TagMFADeviceRequest' },
)

export type TagMFADeviceRequest = Static<typeof TagMFADeviceRequestSchema>

export const TagOpenIDConnectProviderRequestSchema = Type.Object(
  {
    OpenIDConnectProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the OIDC identity provider in IAM to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that you want to attach to the OIDC identity provider in IAM. Each tag consists of a key name and an associated value.',
      }),
    ]),
  },
  { ref: 'TagOpenIDConnectProviderRequest' },
)

export type TagOpenIDConnectProviderRequest = Static<typeof TagOpenIDConnectProviderRequestSchema>

export const TagPolicyRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the IAM customer managed policy to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that you want to attach to the IAM customer managed policy. Each tag consists of a key name and an associated value.',
      }),
    ]),
  },
  { ref: 'TagPolicyRequest' },
)

export type TagPolicyRequest = Static<typeof TagPolicyRequestSchema>

export const TagRoleRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM role to which you want to add tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that you want to attach to the IAM role. Each tag consists of a key name and an associated value.',
      }),
    ]),
  },
  { ref: 'TagRoleRequest' },
)

export type TagRoleRequest = Static<typeof TagRoleRequestSchema>

export const TagSAMLProviderRequestSchema = Type.Object(
  {
    SAMLProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the SAML identity provider in IAM to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that you want to attach to the SAML identity provider in IAM. Each tag consists of a key name and an associated value.',
      }),
    ]),
  },
  { ref: 'TagSAMLProviderRequest' },
)

export type TagSAMLProviderRequest = Static<typeof TagSAMLProviderRequestSchema>

export const TagServerCertificateRequestSchema = Type.Object(
  {
    ServerCertificateName: Type.Intersect([
      ServerCertificateNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM server certificate to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that you want to attach to the IAM server certificate. Each tag consists of a key name and an associated value.',
      }),
    ]),
  },
  { ref: 'TagServerCertificateRequest' },
)

export type TagServerCertificateRequest = Static<typeof TagServerCertificateRequestSchema>

export const TagUserRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user to which you want to add tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          'The list of tags that you want to attach to the IAM user. Each tag consists of a key name and an associated value.',
      }),
    ]),
  },
  { ref: 'TagUserRequest' },
)

export type TagUserRequest = Static<typeof TagUserRequestSchema>

export const TagKeyListTypeSchema = Type.Array(TagKeyTypeSchema, {
  ref: 'tagKeyListType',
  maxItems: 50,
})

export type TagKeyListType = Static<typeof TagKeyListTypeSchema>

export const UntagInstanceProfileRequestSchema = Type.Object(
  {
    InstanceProfileName: Type.Intersect([
      InstanceProfileNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM instance profile from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListTypeSchema,
      Type.Any({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.',
      }),
    ]),
  },
  { ref: 'UntagInstanceProfileRequest' },
)

export type UntagInstanceProfileRequest = Static<typeof UntagInstanceProfileRequestSchema>

export const UntagMFADeviceRequestSchema = Type.Object(
  {
    SerialNumber: Type.Intersect([
      SerialNumberTypeSchema,
      Type.Any({
        description:
          '<p>The unique identifier for the IAM virtual MFA device from which you want to remove tags. For virtual MFA devices, the serial number is the same as the ARN.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListTypeSchema,
      Type.Any({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.',
      }),
    ]),
  },
  { ref: 'UntagMFADeviceRequest' },
)

export type UntagMFADeviceRequest = Static<typeof UntagMFADeviceRequestSchema>

export const UntagOpenIDConnectProviderRequestSchema = Type.Object(
  {
    OpenIDConnectProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the OIDC provider in IAM from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListTypeSchema,
      Type.Any({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified OIDC provider.',
      }),
    ]),
  },
  { ref: 'UntagOpenIDConnectProviderRequest' },
)

export type UntagOpenIDConnectProviderRequest = Static<
  typeof UntagOpenIDConnectProviderRequestSchema
>

export const UntagPolicyRequestSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the IAM customer managed policy from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListTypeSchema,
      Type.Any({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified policy.',
      }),
    ]),
  },
  { ref: 'UntagPolicyRequest' },
)

export type UntagPolicyRequest = Static<typeof UntagPolicyRequestSchema>

export const UntagRoleRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM role from which you want to remove tags.</p> <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListTypeSchema,
      Type.Any({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified role.',
      }),
    ]),
  },
  { ref: 'UntagRoleRequest' },
)

export type UntagRoleRequest = Static<typeof UntagRoleRequestSchema>

export const UntagSAMLProviderRequestSchema = Type.Object(
  {
    SAMLProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The ARN of the SAML identity provider in IAM from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListTypeSchema,
      Type.Any({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified SAML identity provider.',
      }),
    ]),
  },
  { ref: 'UntagSAMLProviderRequest' },
)

export type UntagSAMLProviderRequest = Static<typeof UntagSAMLProviderRequestSchema>

export const UntagServerCertificateRequestSchema = Type.Object(
  {
    ServerCertificateName: Type.Intersect([
      ServerCertificateNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM server certificate from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListTypeSchema,
      Type.Any({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified IAM server certificate.',
      }),
    ]),
  },
  { ref: 'UntagServerCertificateRequest' },
)

export type UntagServerCertificateRequest = Static<typeof UntagServerCertificateRequestSchema>

export const UntagUserRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user from which you want to remove tags.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListTypeSchema,
      Type.Any({
        description:
          'A list of key names as a simple array of strings. The tags with matching keys are removed from the specified user.',
      }),
    ]),
  },
  { ref: 'UntagUserRequest' },
)

export type UntagUserRequest = Static<typeof UntagUserRequestSchema>

export const UpdateAccessKeyRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the user whose key you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    AccessKeyId: Type.Intersect([
      AccessKeyIdTypeSchema,
      Type.Any({
        description:
          '<p>The access key ID of the secret access key you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({
        description:
          ' The status you want to assign to the secret access key. <code>Active</code> means that the key can be used for programmatic calls to Amazon Web Services, while <code>Inactive</code> means that the key cannot be used.',
      }),
    ]),
  },
  { ref: 'UpdateAccessKeyRequest' },
)

export type UpdateAccessKeyRequest = Static<typeof UpdateAccessKeyRequestSchema>

export const UpdateAccountPasswordPolicyRequestSchema = Type.Object(
  {
    MinimumPasswordLength: Type.Optional(
      Type.Intersect([
        MinimumPasswordLengthTypeSchema,
        Type.Any({
          description:
            '<p>The minimum number of characters allowed in an IAM user password.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>6</code>.</p>',
        }),
      ]),
    ),
    RequireSymbols: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "<p>Specifies whether IAM user passwords must contain at least one of the following non-alphanumeric characters:</p> <p>! @ # $ % ^ &amp; * ( ) _ + - = [ ] { } | '</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one symbol character.</p>",
        }),
      ]),
    ),
    RequireNumbers: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p>Specifies whether IAM user passwords must contain at least one numeric character (0 to 9).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one numeric character.</p>',
        }),
      ]),
    ),
    RequireUppercaseCharacters: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p>Specifies whether IAM user passwords must contain at least one uppercase character from the ISO basic Latin alphabet (A to Z).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one uppercase character.</p>',
        }),
      ]),
    ),
    RequireLowercaseCharacters: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p>Specifies whether IAM user passwords must contain at least one lowercase character from the ISO basic Latin alphabet (a to z).</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that passwords do not require at least one lowercase character.</p>',
        }),
      ]),
    ),
    AllowUsersToChangePassword: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p> Allows all IAM users in your account to use the Amazon Web Services Management Console to change their own passwords. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_enable-user-change.html">Permitting IAM users to change their own passwords</a> in the <i>IAM User Guide</i>.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that IAM users in the account do not automatically have permissions to change their own password.</p>',
        }),
      ]),
    ),
    MaxPasswordAge: Type.Optional(
      Type.Intersect([
        MaxPasswordAgeTypeSchema,
        Type.Any({
          description:
            '<p>The number of days that an IAM user password is valid.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>0</code>. The result is that IAM user passwords never expire.</p>',
        }),
      ]),
    ),
    PasswordReusePrevention: Type.Optional(
      Type.Intersect([
        PasswordReusePreventionTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the number of previous passwords that IAM users are prevented from reusing.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>0</code>. The result is that IAM users are not prevented from reusing previous passwords.</p>',
        }),
      ]),
    ),
    HardExpiry: Type.Optional(
      Type.Intersect([
        BooleanObjectTypeSchema,
        Type.Any({
          description:
            '<p> Prevents IAM users who are accessing the account via the Amazon Web Services Management Console from setting a new console password after their password has expired. The IAM user cannot access the console until an administrator resets the password.</p> <p>If you do not specify a value for this parameter, then the operation uses the default value of <code>false</code>. The result is that IAM users can change their passwords after they expire and continue to sign in as the user.</p> <note> <p> In the Amazon Web Services Management Console, the custom password policy option <b>Allow users to change their own password</b> gives IAM users permissions to <code>iam:ChangePassword</code> for only their user and to the <code>iam:GetAccountPasswordPolicy</code> action. This option does not attach a permissions policy to each user, rather the permissions are applied at the account-level for all users by IAM. IAM users with <code>iam:ChangePassword</code> permission and active access keys can reset their own expired console password using the CLI or API.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAccountPasswordPolicyRequest' },
)

export type UpdateAccountPasswordPolicyRequest = Static<
  typeof UpdateAccountPasswordPolicyRequestSchema
>

export const UpdateAssumeRolePolicyRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the role to update with the new policy.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    PolicyDocument: Type.Intersect([
      PolicyDocumentTypeSchema,
      Type.Any({
        description:
          '<p>The policy that grants an entity permission to assume the role.</p> <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'UpdateAssumeRolePolicyRequest' },
)

export type UpdateAssumeRolePolicyRequest = Static<typeof UpdateAssumeRolePolicyRequestSchema>

export const UpdateGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameTypeSchema,
      Type.Any({
        description:
          '<p>Name of the IAM group to update. If you\'re changing the name of the group, this is the original name.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    NewPath: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p>New path for the IAM group. Only include this if changing the group\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    NewGroupName: Type.Optional(
      Type.Intersect([
        GroupNameTypeSchema,
        Type.Any({
          description:
            '<p>New name for the IAM group. Only include this if changing the group\'s name.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGroupRequest' },
)

export type UpdateGroupRequest = Static<typeof UpdateGroupRequestSchema>

export const UpdateLoginProfileRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the user whose password you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    Password: Type.Optional(
      Type.Intersect([
        PasswordTypeSchema,
        Type.Any({
          description:
            '<p>The new password for the specified IAM user.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul> <p>However, the format can be further restricted by the account administrator by setting a password policy on the Amazon Web Services account. For more information, see <a>UpdateAccountPasswordPolicy</a>.</p>',
        }),
      ]),
    ),
    PasswordResetRequired: Type.Optional(
      Type.Intersect([
        BooleanObjectTypeSchema,
        Type.Any({
          description:
            'Allows this new password to be used only once by requiring the specified IAM user to set a new password on next sign-in.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLoginProfileRequest' },
)

export type UpdateLoginProfileRequest = Static<typeof UpdateLoginProfileRequestSchema>

export const UpdateOpenIDConnectProviderThumbprintRequestSchema = Type.Object(
  {
    OpenIDConnectProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource object for which you want to update the thumbprint. You can get a list of OIDC provider ARNs by using the <a>ListOpenIDConnectProviders</a> operation.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    ThumbprintList: Type.Intersect([
      ThumbprintListTypeSchema,
      Type.Any({
        description:
          'A list of certificate thumbprints that are associated with the specified IAM OpenID Connect provider. For more information, see <a>CreateOpenIDConnectProvider</a>. ',
      }),
    ]),
  },
  { ref: 'UpdateOpenIDConnectProviderThumbprintRequest' },
)

export type UpdateOpenIDConnectProviderThumbprintRequest = Static<
  typeof UpdateOpenIDConnectProviderThumbprintRequestSchema
>

export const UpdateRoleDescriptionRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({ description: 'The name of the role that you want to modify.' }),
    ]),
    Description: Type.Intersect([
      RoleDescriptionTypeSchema,
      Type.Any({
        description: 'The new description that you want to apply to the specified role.',
      }),
    ]),
  },
  { ref: 'UpdateRoleDescriptionRequest' },
)

export type UpdateRoleDescriptionRequest = Static<typeof UpdateRoleDescriptionRequestSchema>

export const UpdateRoleRequestSchema = Type.Object(
  {
    RoleName: Type.Intersect([
      RoleNameTypeSchema,
      Type.Any({ description: 'The name of the role that you want to modify.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        RoleDescriptionTypeSchema,
        Type.Any({
          description: 'The new description that you want to apply to the specified role.',
        }),
      ]),
    ),
    MaxSessionDuration: Type.Optional(
      Type.Intersect([
        RoleMaxSessionDurationTypeSchema,
        Type.Any({
          description:
            '<p>The maximum session duration (in seconds) that you want to set for the specified role. If you do not specify a value for this setting, the default value of one hour is applied. This setting can have a value from 1 hour to 12 hours.</p> <p>Anyone who assumes the role from the CLI or API can use the <code>DurationSeconds</code> API parameter or the <code>duration-seconds</code> CLI parameter to request a longer session. The <code>MaxSessionDuration</code> setting determines the maximum duration that can be requested using the <code>DurationSeconds</code> parameter. If users don\'t specify a value for the <code>DurationSeconds</code> parameter, their security credentials are valid for one hour by default. This applies when you use the <code>AssumeRole*</code> API operations or the <code>assume-role*</code> CLI operations but does not apply when you use those operations to create a console URL. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM roles</a> in the <i>IAM User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRoleRequest' },
)

export type UpdateRoleRequest = Static<typeof UpdateRoleRequestSchema>

export const UpdateSAMLProviderRequestSchema = Type.Object(
  {
    SAMLMetadataDocument: Type.Intersect([
      SAMLMetadataDocumentTypeSchema,
      Type.Any({
        description:
          "An XML document generated by an identity provider (IdP) that supports SAML 2.0. The document includes the issuer's name, expiration information, and keys that can be used to validate the SAML authentication response (assertions) that are received from the IdP. You must generate the metadata document using the identity management software that is used as your organization's IdP.",
      }),
    ]),
    SAMLProviderArn: Type.Intersect([
      ArnTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the SAML provider to update.</p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
  },
  { ref: 'UpdateSAMLProviderRequest' },
)

export type UpdateSAMLProviderRequest = Static<typeof UpdateSAMLProviderRequestSchema>

export const UpdateSSHPublicKeyRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user associated with the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    SSHPublicKeyId: Type.Intersect([
      PublicKeyIdTypeSchema,
      Type.Any({
        description:
          '<p>The unique identifier for the SSH public key.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({
        description:
          'The status to assign to the SSH public key. <code>Active</code> means that the key can be used for authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be used.',
      }),
    ]),
  },
  { ref: 'UpdateSSHPublicKeyRequest' },
)

export type UpdateSSHPublicKeyRequest = Static<typeof UpdateSSHPublicKeyRequestSchema>

export const UpdateServerCertificateRequestSchema = Type.Object(
  {
    ServerCertificateName: Type.Intersect([
      ServerCertificateNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the server certificate that you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    NewPath: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p>The new path for the server certificate. Include this only if you are updating the server certificate\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    NewServerCertificateName: Type.Optional(
      Type.Intersect([
        ServerCertificateNameTypeSchema,
        Type.Any({
          description:
            '<p>The new name for the server certificate. Include this only if you are updating the server certificate\'s name. The name of the certificate cannot contain any spaces.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateServerCertificateRequest' },
)

export type UpdateServerCertificateRequest = Static<typeof UpdateServerCertificateRequestSchema>

export const UpdateServiceSpecificCredentialRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the IAM user associated with the service-specific credential. If you do not specify this value, then the operation assumes the user whose credentials are used to call the operation.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    ServiceSpecificCredentialId: Type.Intersect([
      ServiceSpecificCredentialIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier of the service-specific credential.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({ description: 'The status to be assigned to the service-specific credential.' }),
    ]),
  },
  { ref: 'UpdateServiceSpecificCredentialRequest' },
)

export type UpdateServiceSpecificCredentialRequest = Static<
  typeof UpdateServiceSpecificCredentialRequestSchema
>

export const UpdateSigningCertificateRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the IAM user the signing certificate belongs to.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    CertificateId: Type.Intersect([
      CertificateIdTypeSchema,
      Type.Any({
        description:
          '<p>The ID of the signing certificate you want to update.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can consist of any upper or lowercased letter or digit.</p>',
      }),
    ]),
    Status: Type.Intersect([
      StatusTypeSchema,
      Type.Any({
        description:
          ' The status you want to assign to the certificate. <code>Active</code> means that the certificate can be used for programmatic calls to Amazon Web Services <code>Inactive</code> means that the certificate cannot be used.',
      }),
    ]),
  },
  { ref: 'UpdateSigningCertificateRequest' },
)

export type UpdateSigningCertificateRequest = Static<typeof UpdateSigningCertificateRequestSchema>

export const UpdateUserRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      ExistingUserNameTypeSchema,
      Type.Any({
        description:
          '<p>Name of the user to update. If you\'re changing the name of the user, this is the original user name.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    NewPath: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p>New path for the IAM user. Include this parameter only if you\'re changing the user\'s path.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p>',
        }),
      ]),
    ),
    NewUserName: Type.Optional(
      Type.Intersect([
        UserNameTypeSchema,
        Type.Any({
          description:
            '<p>New name for the user. Include this parameter only if you\'re changing the user\'s name.</p> <p>IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot create resources named both "MyResource" and "myresource".</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateUserRequest' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

export const UploadSSHPublicKeyRequestSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the IAM user to associate the SSH public key with.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    SSHPublicKeyBody: Type.Intersect([
      PublicKeyMaterialTypeSchema,
      Type.Any({
        description:
          '<p>The SSH public key. The public key must be encoded in ssh-rsa format or PEM format. The minimum bit-length of the public key is 2048 bits. For example, you can generate a 2048-bit key, and the resulting PEM file is 1679 bytes long.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'UploadSSHPublicKeyRequest' },
)

export type UploadSSHPublicKeyRequest = Static<typeof UploadSSHPublicKeyRequestSchema>

export const PrivateKeyTypeSchema = Type.String({
  ref: 'privateKeyType',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 16384,
})

export type PrivateKeyType = Static<typeof PrivateKeyTypeSchema>

export const UploadServerCertificateRequestSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathTypeSchema,
        Type.Any({
          description:
            '<p>The path for the server certificate. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM identifiers</a> in the <i>IAM User Guide</i>.</p> <p>This parameter is optional. If it is not included, it defaults to a slash (/). This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of either a forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (<code>\\u0021</code>) through the DEL character (<code>\\u007F</code>), including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p> If you are uploading a server certificate specifically for use with Amazon CloudFront distributions, you must specify a path using the <code>path</code> parameter. The path must begin with <code>/cloudfront</code> and must include a trailing slash (for example, <code>/cloudfront/test/</code>).</p> </note>',
        }),
      ]),
    ),
    ServerCertificateName: Type.Intersect([
      ServerCertificateNameTypeSchema,
      Type.Any({
        description:
          '<p>The name for the server certificate. Do not include the path in this value. The name of the certificate cannot contain any spaces.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
      }),
    ]),
    CertificateBody: Type.Intersect([
      CertificateBodyTypeSchema,
      Type.Any({
        description:
          '<p>The contents of the public key certificate in PEM-encoded format.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
    PrivateKey: Type.Intersect([
      PrivateKeyTypeSchema,
      Type.Any({
        description:
          '<p>The contents of the private key in PEM-encoded format.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainTypeSchema,
        Type.Any({
          description:
            '<p>The contents of the certificate chain. This is typically a concatenation of the PEM-encoded public key certificates of the chain.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the new IAM server certificate resource. Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'UploadServerCertificateRequest' },
)

export type UploadServerCertificateRequest = Static<typeof UploadServerCertificateRequestSchema>

export const UploadSigningCertificateRequestSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        ExistingUserNameTypeSchema,
        Type.Any({
          description:
            '<p>The name of the user the signing certificate is for.</p> <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-</p>',
        }),
      ]),
    ),
    CertificateBody: Type.Intersect([
      CertificateBodyTypeSchema,
      Type.Any({
        description:
          '<p>The contents of the signing certificate.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> used to validate this parameter is a string of characters consisting of the following:</p> <ul> <li> <p>Any printable ASCII character ranging from the space character (<code>\\u0020</code>) through the end of the ASCII character range</p> </li> <li> <p>The printable characters in the Basic Latin and Latin-1 Supplement character set (through <code>\\u00FF</code>)</p> </li> <li> <p>The special characters tab (<code>\\u0009</code>), line feed (<code>\\u000A</code>), and carriage return (<code>\\u000D</code>)</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'UploadSigningCertificateRequest' },
)

export type UploadSigningCertificateRequest = Static<typeof UploadSigningCertificateRequestSchema>

export const SummaryKeyTypeSchema = Type.Union(
  [
    Type.Literal('Users'),
    Type.Literal('UsersQuota'),
    Type.Literal('Groups'),
    Type.Literal('GroupsQuota'),
    Type.Literal('ServerCertificates'),
    Type.Literal('ServerCertificatesQuota'),
    Type.Literal('UserPolicySizeQuota'),
    Type.Literal('GroupPolicySizeQuota'),
    Type.Literal('GroupsPerUserQuota'),
    Type.Literal('SigningCertificatesPerUserQuota'),
    Type.Literal('AccessKeysPerUserQuota'),
    Type.Literal('MFADevices'),
    Type.Literal('MFADevicesInUse'),
    Type.Literal('AccountMFAEnabled'),
    Type.Literal('AccountAccessKeysPresent'),
    Type.Literal('AccountSigningCertificatesPresent'),
    Type.Literal('AttachedPoliciesPerGroupQuota'),
    Type.Literal('AttachedPoliciesPerRoleQuota'),
    Type.Literal('AttachedPoliciesPerUserQuota'),
    Type.Literal('Policies'),
    Type.Literal('PoliciesQuota'),
    Type.Literal('PolicySizeQuota'),
    Type.Literal('PolicyVersionsInUse'),
    Type.Literal('PolicyVersionsInUseQuota'),
    Type.Literal('VersionsPerPolicyQuota'),
    Type.Literal('GlobalEndpointTokenVersion'),
  ],
  { ref: 'summaryKeyType' },
)

export type SummaryKeyType = Static<typeof SummaryKeyTypeSchema>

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
