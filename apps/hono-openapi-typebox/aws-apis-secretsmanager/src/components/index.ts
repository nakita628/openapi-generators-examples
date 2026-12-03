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

export const SecretARNTypeSchema = Type.String({
  ref: 'SecretARNType',
  minLength: 20,
  maxLength: 2048,
})

export type SecretARNType = Static<typeof SecretARNTypeSchema>

export const SecretNameTypeSchema = Type.String({
  ref: 'SecretNameType',
  minLength: 1,
  maxLength: 256,
})

export type SecretNameType = Static<typeof SecretNameTypeSchema>

export const SecretVersionIdTypeSchema = Type.String({
  ref: 'SecretVersionIdType',
  minLength: 32,
  maxLength: 64,
})

export type SecretVersionIdType = Static<typeof SecretVersionIdTypeSchema>

export const CancelRotateSecretResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([SecretARNTypeSchema, Type.Any({ description: 'The ARN of the secret.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([SecretNameTypeSchema, Type.Any({ description: 'The name of the secret.' })]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({
          description:
            'The unique identifier of the version of the secret created during the rotation. This version might not be complete, and should be evaluated for possible deletion. We recommend that you remove the <code>VersionStage</code> value <code>AWSPENDING</code> from this version so that Secrets Manager can delete it. Failing to clean up a cancelled rotation can block you from starting future rotations.',
        }),
      ]),
    ),
  },
  {
    ref: 'CancelRotateSecretResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'Name',
      },
    ],
  },
)

export type CancelRotateSecretResponse = Static<typeof CancelRotateSecretResponseSchema>

export const SecretIdTypeSchema = Type.String({
  ref: 'SecretIdType',
  minLength: 1,
  maxLength: 2048,
})

export type SecretIdType = Static<typeof SecretIdTypeSchema>

export const CancelRotateSecretRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
  },
  { ref: 'CancelRotateSecretRequest' },
)

export type CancelRotateSecretRequest = Static<typeof CancelRotateSecretRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const InternalServiceErrorSchema = Type.Any({ ref: 'InternalServiceError' })

export type InternalServiceError = Static<typeof InternalServiceErrorSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const RegionTypeSchema = Type.String({
  ref: 'RegionType',
  pattern: '^([a-z]+-)+\\d+$',
  minLength: 1,
  maxLength: 128,
})

export type RegionType = Static<typeof RegionTypeSchema>

export const KmsKeyIdTypeSchema = Type.String({
  ref: 'KmsKeyIdType',
  minLength: 0,
  maxLength: 2048,
})

export type KmsKeyIdType = Static<typeof KmsKeyIdTypeSchema>

export const StatusTypeSchema = Type.Union(
  [Type.Literal('InSync'), Type.Literal('Failed'), Type.Literal('InProgress')],
  { ref: 'StatusType' },
)

export type StatusType = Static<typeof StatusTypeSchema>

export const StatusMessageTypeSchema = Type.String({
  ref: 'StatusMessageType',
  minLength: 1,
  maxLength: 4096,
})

export type StatusMessageType = Static<typeof StatusMessageTypeSchema>

export const LastAccessedDateTypeSchema = Type.String({
  ref: 'LastAccessedDateType',
  format: 'date-time',
})

export type LastAccessedDateType = Static<typeof LastAccessedDateTypeSchema>

export const ReplicationStatusTypeSchema = Type.Object(
  {
    Region: Type.Optional(
      Type.Intersect([
        RegionTypeSchema,
        Type.Any({ description: 'The Region where replication occurs.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdTypeSchema,
        Type.Any({
          description: 'Can be an <code>ARN</code>, <code>Key ID</code>, or <code>Alias</code>. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({
          description:
            'The status can be <code>InProgress</code>, <code>Failed</code>, or <code>InSync</code>.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageTypeSchema,
        Type.Any({
          description:
            'Status message such as "<i>Secret with this name already exists in this region</i>".',
        }),
      ]),
    ),
    LastAccessedDate: Type.Optional(
      Type.Intersect([
        LastAccessedDateTypeSchema,
        Type.Any({
          description:
            'The date that the secret was last accessed in the Region. This field is omitted if the secret has never been retrieved in the Region.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationStatusType',
    description:
      'A replication object consisting of a <code>RegionReplicationStatus</code> object and includes a Region, KMSKeyId, status, and status message.',
  },
)

export type ReplicationStatusType = Static<typeof ReplicationStatusTypeSchema>

export const ReplicationStatusListTypeSchema = Type.Array(ReplicationStatusTypeSchema, {
  ref: 'ReplicationStatusListType',
})

export type ReplicationStatusListType = Static<typeof ReplicationStatusListTypeSchema>

export const CreateSecretResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({
          description:
            "The ARN of the new secret. The ARN includes the name of the secret followed by six random characters. This ensures that if you create a new secret with the same name as a deleted secret, then users with access to the old secret don't get access to the new secret because the ARNs are different.",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SecretNameTypeSchema,
        Type.Any({ description: 'The name of the new secret.' }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({
          description: 'The unique identifier associated with the version of the new secret.',
        }),
      ]),
    ),
    ReplicationStatus: Type.Optional(
      Type.Intersect([
        ReplicationStatusListTypeSchema,
        Type.Any({
          description:
            '<p>A list of the replicas of this secret and their status:</p> <ul> <li> <p> <code>Failed</code>, which indicates that the replica was not created.</p> </li> <li> <p> <code>InProgress</code>, which indicates that Secrets Manager is in the process of creating the replica.</p> </li> <li> <p> <code>InSync</code>, which indicates that the replica was created.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateSecretResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987SECRET1',
      },
    ],
  },
)

export type CreateSecretResponse = Static<typeof CreateSecretResponseSchema>

export const NameTypeSchema = Type.String({ ref: 'NameType', minLength: 1, maxLength: 512 })

export type NameType = Static<typeof NameTypeSchema>

export const ClientRequestTokenTypeSchema = Type.String({
  ref: 'ClientRequestTokenType',
  minLength: 32,
  maxLength: 64,
})

export type ClientRequestTokenType = Static<typeof ClientRequestTokenTypeSchema>

export const DescriptionTypeSchema = Type.String({ ref: 'DescriptionType', maxLength: 2048 })

export type DescriptionType = Static<typeof DescriptionTypeSchema>

export const SecretBinaryTypeSchema = Type.String({
  ref: 'SecretBinaryType',
  minLength: 1,
  maxLength: 65536,
})

export type SecretBinaryType = Static<typeof SecretBinaryTypeSchema>

export const SecretStringTypeSchema = Type.String({
  ref: 'SecretStringType',
  minLength: 1,
  maxLength: 65536,
})

export type SecretStringType = Static<typeof SecretStringTypeSchema>

export const TagKeyTypeSchema = Type.String({ ref: 'TagKeyType', minLength: 1, maxLength: 128 })

export type TagKeyType = Static<typeof TagKeyTypeSchema>

export const TagValueTypeSchema = Type.String({ ref: 'TagValueType', minLength: 0, maxLength: 256 })

export type TagValueType = Static<typeof TagValueTypeSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeyTypeSchema,
        Type.Any({ description: 'The key identifier, or name, of the tag.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueTypeSchema,
        Type.Any({ description: 'The string value associated with the key of the tag.' }),
      ]),
    ),
  },
  { ref: 'Tag', description: 'A structure that contains information about a tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListTypeSchema = Type.Array(TagSchema, { ref: 'TagListType' })

export type TagListType = Static<typeof TagListTypeSchema>

export const ReplicaRegionTypeSchema = Type.Object(
  {
    Region: Type.Optional(
      Type.Intersect([
        RegionTypeSchema,
        Type.Any({
          description:
            'A Region code. For a list of Region codes, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints">Name and code of Regions</a>.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdTypeSchema,
        Type.Any({
          description:
            "The ARN, key ID, or alias of the KMS key to encrypt the secret. If you don't include this field, Secrets Manager uses <code>aws/secretsmanager</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicaRegionType',
    description:
      'A custom type that specifies a <code>Region</code> and the <code>KmsKeyId</code> for a replica secret.',
  },
)

export type ReplicaRegionType = Static<typeof ReplicaRegionTypeSchema>

export const AddReplicaRegionListTypeSchema = Type.Array(ReplicaRegionTypeSchema, {
  ref: 'AddReplicaRegionListType',
  minItems: 1,
})

export type AddReplicaRegionListType = Static<typeof AddReplicaRegionListTypeSchema>

export const BooleanTypeSchema = Type.Boolean({ ref: 'BooleanType' })

export type BooleanType = Static<typeof BooleanTypeSchema>

export const CreateSecretRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameTypeSchema,
      Type.Any({
        description:
          '<p>The name of the new secret.</p> <p>The secret name can contain ASCII letters, numbers, and the following characters: /_+=.@-</p> <p>Do not end your secret name with a hyphen followed by six characters. If you do so, you risk confusion and unexpected results when searching for a secret by partial ARN. Secrets Manager automatically adds a hyphen and six random characters after the secret name at the end of the ARN.</p>',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenTypeSchema,
        Type.Any({
          description:
            "<p>If you include <code>SecretString</code> or <code>SecretBinary</code>, then Secrets Manager creates an initial version for the secret, and this parameter specifies the unique identifier for the new version. </p> <note> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDKs to call this operation, then you can leave this parameter empty. The CLI or SDK generates a random UUID for you and includes it as the value for this parameter in the request. If you don't use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for the new version and include the value in the request.</p> </note> <p>This value helps ensure idempotency. Secrets Manager uses this value to prevent the accidental creation of duplicate versions if there are failures and retries during a rotation. We recommend that you generate a <a href=\"https://wikipedia.org/wiki/Universally_unique_identifier\">UUID-type</a> value to ensure uniqueness of your versions within the specified secret. </p> <ul> <li> <p>If the <code>ClientRequestToken</code> value isn't already associated with a version of the secret then a new version of the secret is created. </p> </li> <li> <p>If a version with this value already exists and the version <code>SecretString</code> and <code>SecretBinary</code> values are the same as those in the request, then the request is ignored.</p> </li> <li> <p>If a version with this value already exists and that version's <code>SecretString</code> and <code>SecretBinary</code> values are different from those in the request, then the request fails because you cannot modify an existing version. Instead, use <a>PutSecretValue</a> to create a new version.</p> </li> </ul> <p>This value becomes the <code>VersionId</code> of the new version.</p>",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionTypeSchema,
        Type.Any({ description: 'The description of the secret.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdTypeSchema,
        Type.Any({
          description:
            "<p>The ARN, key ID, or alias of the KMS key that Secrets Manager uses to encrypt the secret value in the secret. An alias is always prefixed by <code>alias/</code>, for example <code>alias/aws/secretsmanager</code>. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/alias-about.html\">About aliases</a>.</p> <p>To use a KMS key in a different account, use the key ARN or the alias ARN.</p> <p>If you don't specify this value, then Secrets Manager uses the key <code>aws/secretsmanager</code>. If that key doesn't yet exist, then Secrets Manager creates it for you automatically the first time it encrypts the secret value.</p> <p>If the secret is in a different Amazon Web Services account from the credentials calling the API, then you can't use <code>aws/secretsmanager</code> to encrypt the secret, and you must create and use a customer managed KMS key. </p>",
        }),
      ]),
    ),
    SecretBinary: Type.Optional(
      Type.Intersect([
        SecretBinaryTypeSchema,
        Type.Any({
          description:
            '<p>The binary data to encrypt and store in the new version of the secret. We recommend that you store your binary data in a file and then pass the contents of the file as a parameter.</p> <p>Either <code>SecretString</code> or <code>SecretBinary</code> must have a value, but not both.</p> <p>This parameter is not available in the Secrets Manager console.</p>',
        }),
      ]),
    ),
    SecretString: Type.Optional(
      Type.Intersect([
        SecretStringTypeSchema,
        Type.Any({
          description:
            '<p>The text data to encrypt and store in this new version of the secret. We recommend you use a JSON structure of key/value pairs for your secret value.</p> <p>Either <code>SecretString</code> or <code>SecretBinary</code> must have a value, but not both.</p> <p>If you create a secret by using the Secrets Manager console then Secrets Manager puts the protected secret text in only the <code>SecretString</code> parameter. The Secrets Manager console stores the information as a JSON structure of key/value pairs that a Lambda rotation function can parse.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            '<p>A list of tags to attach to the secret. Each tag is a key and value pair of strings in a JSON text string, for example:</p> <p> <code>[{"Key":"CostCenter","Value":"12345"},{"Key":"environment","Value":"production"}]</code> </p> <p>Secrets Manager tag key names are case sensitive. A tag with the key "ABC" is a different tag from one with key "abc".</p> <p>If you check tags in permissions policies as part of your security strategy, then adding or removing a tag can change permissions. If the completion of this operation would result in you losing your permissions for this secret, then Secrets Manager blocks the operation and returns an <code>Access Denied</code> error. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#tag-secrets-abac">Control access to secrets using tags</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#auth-and-access_tags2">Limit access to identities with tags that match secrets\' tags</a>.</p> <p>For information about how to format a JSON parameter for the various command line tool environments, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-using-param.html#cli-using-param-json">Using JSON for Parameters</a>. If your command-line tool or SDK requires quotation marks around the parameter, you should use single quotes to avoid confusion with the double quotes required in the JSON text.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per secret: 50</p> </li> <li> <p>Maximum key length: 127 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 255 Unicode characters in UTF-8</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use the <code>aws:</code> prefix in your tag names or values because Amazon Web Services reserves it for Amazon Web Services use. You can\'t edit or delete tag names or values with this prefix. Tags with this prefix do not count against your tags per secret limit.</p> </li> <li> <p>If you use your tagging schema across multiple services and resources, other services might have restrictions on allowed characters. Generally allowed characters: letters, spaces, and numbers representable in UTF-8, plus the following special characters: + - = . _ : / @.</p> </li> </ul>',
        }),
      ]),
    ),
    AddReplicaRegions: Type.Optional(
      Type.Intersect([
        AddReplicaRegionListTypeSchema,
        Type.Any({ description: 'A list of Regions and KMS keys to replicate secrets.' }),
      ]),
    ),
    ForceOverwriteReplicaSecret: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "Specifies whether to overwrite a secret with the same name in the destination Region. By default, secrets aren't overwritten.",
        }),
      ]),
    ),
  },
  { ref: 'CreateSecretRequest' },
)

export type CreateSecretRequest = Static<typeof CreateSecretRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const EncryptionFailureSchema = Type.Any({ ref: 'EncryptionFailure' })

export type EncryptionFailure = Static<typeof EncryptionFailureSchema>

export const ResourceExistsExceptionSchema = Type.Any({ ref: 'ResourceExistsException' })

export type ResourceExistsException = Static<typeof ResourceExistsExceptionSchema>

export const MalformedPolicyDocumentExceptionSchema = Type.Any({
  ref: 'MalformedPolicyDocumentException',
})

export type MalformedPolicyDocumentException = Static<typeof MalformedPolicyDocumentExceptionSchema>

export const PreconditionNotMetExceptionSchema = Type.Any({ ref: 'PreconditionNotMetException' })

export type PreconditionNotMetException = Static<typeof PreconditionNotMetExceptionSchema>

export const DecryptionFailureSchema = Type.Any({ ref: 'DecryptionFailure' })

export type DecryptionFailure = Static<typeof DecryptionFailureSchema>

export const DeleteResourcePolicyResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({
          description: 'The ARN of the secret that the resource-based policy was deleted for.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameTypeSchema,
        Type.Any({
          description: 'The name of the secret that the resource-based policy was deleted for.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteResourcePolicyResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  },
)

export type DeleteResourcePolicyResponse = Static<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret to delete the attached resource-based policy for.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
  },
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const DeletionDateTypeSchema = Type.String({ ref: 'DeletionDateType', format: 'date-time' })

export type DeletionDateType = Static<typeof DeletionDateTypeSchema>

export const DeleteSecretResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([SecretARNTypeSchema, Type.Any({ description: 'The ARN of the secret.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([SecretNameTypeSchema, Type.Any({ description: 'The name of the secret.' })]),
    ),
    DeletionDate: Type.Optional(
      Type.Intersect([
        DeletionDateTypeSchema,
        Type.Any({
          description:
            'The date and time after which this secret Secrets Manager can permanently delete this secret, and it can no longer be restored. This value is the date and time of the delete request plus the number of days in <code>RecoveryWindowInDays</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteSecretResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        DeletionDate: '1524085349.095',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  },
)

export type DeleteSecretResponse = Static<typeof DeleteSecretResponseSchema>

export const RecoveryWindowInDaysTypeSchema = Type.Integer({ ref: 'RecoveryWindowInDaysType' })

export type RecoveryWindowInDaysType = Static<typeof RecoveryWindowInDaysTypeSchema>

export const DeleteSecretRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret to delete.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
    RecoveryWindowInDays: Type.Optional(
      Type.Intersect([
        RecoveryWindowInDaysTypeSchema,
        Type.Any({
          description:
            "The number of days from 7 to 30 that Secrets Manager waits before permanently deleting the secret. You can't use both this parameter and <code>ForceDeleteWithoutRecovery</code> in the same call. If you don't use either, then by default Secrets Manager uses a 30 day recovery window.",
        }),
      ]),
    ),
    ForceDeleteWithoutRecovery: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "<p>Specifies whether to delete the secret without any recovery window. You can't use both this parameter and <code>RecoveryWindowInDays</code> in the same call. If you don't use either, then by default Secrets Manager uses a 30 day recovery window.</p> <p>Secrets Manager performs the actual deletion with an asynchronous background process, so there might be a short delay before the secret is permanently deleted. If you delete a secret and then immediately create a secret with the same name, use appropriate back off and retry logic.</p> <p>If you forcibly delete an already deleted or nonexistent secret, the operation does not return <code>ResourceNotFoundException</code>.</p> <important> <p>Use this parameter with caution. This parameter causes the operation to skip the normal recovery window before the permanent deletion that Secrets Manager would normally impose with the <code>RecoveryWindowInDays</code> parameter. If you delete a secret with the <code>ForceDeleteWithoutRecovery</code> parameter, then you have no opportunity to recover the secret. You lose the secret permanently.</p> </important>",
        }),
      ]),
    ),
  },
  { ref: 'DeleteSecretRequest' },
)

export type DeleteSecretRequest = Static<typeof DeleteSecretRequestSchema>

export const RotationEnabledTypeSchema = Type.Boolean({ ref: 'RotationEnabledType' })

export type RotationEnabledType = Static<typeof RotationEnabledTypeSchema>

export const RotationLambdaARNTypeSchema = Type.String({
  ref: 'RotationLambdaARNType',
  minLength: 0,
  maxLength: 2048,
})

export type RotationLambdaARNType = Static<typeof RotationLambdaARNTypeSchema>

export const AutomaticallyRotateAfterDaysTypeSchema = Type.Integer({
  ref: 'AutomaticallyRotateAfterDaysType',
  minimum: 1,
  maximum: 1000,
})

export type AutomaticallyRotateAfterDaysType = Static<typeof AutomaticallyRotateAfterDaysTypeSchema>

export const DurationTypeSchema = Type.String({
  ref: 'DurationType',
  pattern: '[0-9h]+',
  minLength: 2,
  maxLength: 3,
})

export type DurationType = Static<typeof DurationTypeSchema>

export const ScheduleExpressionTypeSchema = Type.String({
  ref: 'ScheduleExpressionType',
  pattern: '[0-9A-Za-z\\(\\)#\\?\\*\\-\\/, ]+',
  minLength: 1,
  maxLength: 256,
})

export type ScheduleExpressionType = Static<typeof ScheduleExpressionTypeSchema>

export const RotationRulesTypeSchema = Type.Object(
  {
    AutomaticallyAfterDays: Type.Optional(
      Type.Intersect([
        AutomaticallyRotateAfterDaysTypeSchema,
        Type.Any({
          description:
            '<p>The number of days between rotations of the secret. You can use this value to check that your secret meets your compliance guidelines for how often secrets must be rotated. If you use this field to set the rotation schedule, Secrets Manager calculates the next rotation date based on the previous rotation. Manually updating the secret value by calling <code>PutSecretValue</code> or <code>UpdateSecret</code> is considered a valid rotation.</p> <p>In <code>DescribeSecret</code> and <code>ListSecrets</code>, this value is calculated from the rotation schedule after every successful rotation. In <code>RotateSecret</code>, you can set the rotation schedule in <code>RotationRules</code> with <code>AutomaticallyAfterDays</code> or <code>ScheduleExpression</code>, but not both. To set a rotation schedule in hours, use <code>ScheduleExpression</code>.</p>',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        DurationTypeSchema,
        Type.Any({
          description:
            'The length of the rotation window in hours, for example <code>3h</code> for a three hour window. Secrets Manager rotates your secret at any time during this window. The window must not extend into the next rotation window or the next UTC day. The window starts according to the <code>ScheduleExpression</code>. If you don\'t specify a <code>Duration</code>, for a <code>ScheduleExpression</code> in hours, the window automatically closes after one hour. For a <code>ScheduleExpression</code> in days, the window automatically closes at the end of the UTC day. For more information, including examples, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html">Schedule expressions in Secrets Manager rotation</a> in the <i>Secrets Manager Users Guide</i>.',
        }),
      ]),
    ),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionTypeSchema,
        Type.Any({
          description:
            '<p>A <code>cron()</code> or <code>rate()</code> expression that defines the schedule for rotating your secret. Secrets Manager rotation schedules use UTC time zone. Secrets Manager rotates your secret any time during a rotation window.</p> <p>Secrets Manager <code>rate()</code> expressions represent the interval in hours or days that you want to rotate your secret, for example <code>rate(12 hours)</code> or <code>rate(10 days)</code>. You can rotate a secret as often as every four hours. If you use a <code>rate()</code> expression, the rotation window starts at midnight. For a rate in hours, the default rotation window closes after one hour. For a rate in days, the default rotation window closes at the end of the day. You can set the <code>Duration</code> to change the rotation window. The rotation window must not extend into the next UTC day or into the next rotation window.</p> <p>You can use a <code>cron()</code> expression to create a rotation schedule that is more detailed than a rotation interval. For more information, including examples, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html">Schedule expressions in Secrets Manager rotation</a> in the <i>Secrets Manager Users Guide</i>. For a cron expression that represents a schedule in hours, the default rotation window closes after one hour. For a cron expression that represents a schedule in days, the default rotation window closes at the end of the day. You can set the <code>Duration</code> to change the rotation window. The rotation window must not extend into the next UTC day or into the next rotation window.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RotationRulesType',
    description: 'A structure that defines the rotation configuration for the secret.',
  },
)

export type RotationRulesType = Static<typeof RotationRulesTypeSchema>

export const LastRotatedDateTypeSchema = Type.String({
  ref: 'LastRotatedDateType',
  format: 'date-time',
})

export type LastRotatedDateType = Static<typeof LastRotatedDateTypeSchema>

export const LastChangedDateTypeSchema = Type.String({
  ref: 'LastChangedDateType',
  format: 'date-time',
})

export type LastChangedDateType = Static<typeof LastChangedDateTypeSchema>

export const DeletedDateTypeSchema = Type.String({ ref: 'DeletedDateType', format: 'date-time' })

export type DeletedDateType = Static<typeof DeletedDateTypeSchema>

export const NextRotationDateTypeSchema = Type.String({
  ref: 'NextRotationDateType',
  format: 'date-time',
})

export type NextRotationDateType = Static<typeof NextRotationDateTypeSchema>

export const SecretVersionStageTypeSchema = Type.String({
  ref: 'SecretVersionStageType',
  minLength: 1,
  maxLength: 256,
})

export type SecretVersionStageType = Static<typeof SecretVersionStageTypeSchema>

export const SecretVersionStagesTypeSchema = Type.Array(SecretVersionStageTypeSchema, {
  ref: 'SecretVersionStagesType',
  minItems: 1,
  maxItems: 20,
})

export type SecretVersionStagesType = Static<typeof SecretVersionStagesTypeSchema>

export const SecretVersionsToStagesMapTypeSchema = Type.Record(
  Type.String(),
  SecretVersionStagesTypeSchema,
  { ref: 'SecretVersionsToStagesMapType' },
)

export type SecretVersionsToStagesMapType = Static<typeof SecretVersionsToStagesMapTypeSchema>

export const OwningServiceTypeSchema = Type.String({
  ref: 'OwningServiceType',
  minLength: 1,
  maxLength: 128,
})

export type OwningServiceType = Static<typeof OwningServiceTypeSchema>

export const TimestampTypeSchema = Type.String({ ref: 'TimestampType', format: 'date-time' })

export type TimestampType = Static<typeof TimestampTypeSchema>

export const DescribeSecretResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([SecretARNTypeSchema, Type.Any({ description: 'The ARN of the secret.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([SecretNameTypeSchema, Type.Any({ description: 'The name of the secret.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionTypeSchema,
        Type.Any({ description: 'The description of the secret.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdTypeSchema,
        Type.Any({
          description:
            'The key ID or alias ARN of the KMS key that Secrets Manager uses to encrypt the secret value. If the secret is encrypted with the Amazon Web Services managed key <code>aws/secretsmanager</code>, this field is omitted. Secrets created using the console use an KMS key ID.',
        }),
      ]),
    ),
    RotationEnabled: Type.Optional(
      Type.Intersect([
        RotationEnabledTypeSchema,
        Type.Any({
          description:
            '<p>Specifies whether automatic rotation is turned on for this secret.</p> <p>To turn on rotation, use <a>RotateSecret</a>. To turn off rotation, use <a>CancelRotateSecret</a>.</p>',
        }),
      ]),
    ),
    RotationLambdaARN: Type.Optional(
      Type.Intersect([
        RotationLambdaARNTypeSchema,
        Type.Any({
          description:
            'The ARN of the Lambda function that Secrets Manager invokes to rotate the secret. ',
        }),
      ]),
    ),
    RotationRules: Type.Optional(
      Type.Intersect([
        RotationRulesTypeSchema,
        Type.Any({
          description:
            'The rotation schedule and Lambda function for this secret. If the secret previously had rotation turned on, but it is now turned off, this field shows the previous rotation schedule and rotation function. If the secret never had rotation turned on, this field is omitted.',
        }),
      ]),
    ),
    LastRotatedDate: Type.Optional(
      Type.Intersect([
        LastRotatedDateTypeSchema,
        Type.Any({
          description:
            "The last date and time that Secrets Manager rotated the secret. If the secret isn't configured for rotation, Secrets Manager returns null.",
        }),
      ]),
    ),
    LastChangedDate: Type.Optional(
      Type.Intersect([
        LastChangedDateTypeSchema,
        Type.Any({
          description: 'The last date and time that this secret was modified in any way.',
        }),
      ]),
    ),
    LastAccessedDate: Type.Optional(
      Type.Intersect([
        LastAccessedDateTypeSchema,
        Type.Any({
          description:
            'The date that the secret was last accessed in the Region. This field is omitted if the secret has never been retrieved in the Region.',
        }),
      ]),
    ),
    DeletedDate: Type.Optional(
      Type.Intersect([
        DeletedDateTypeSchema,
        Type.Any({
          description:
            '<p>The date the secret is scheduled for deletion. If it is not scheduled for deletion, this field is omitted. When you delete a secret, Secrets Manager requires a recovery window of at least 7 days before deleting the secret. Some time after the deleted date, Secrets Manager deletes the secret, including all of its versions.</p> <p>If a secret is scheduled for deletion, then its details, including the encrypted secret value, is not accessible. To cancel a scheduled deletion and restore access to the secret, use <a>RestoreSecret</a>.</p>',
        }),
      ]),
    ),
    NextRotationDate: Type.Optional(
      Type.Intersect([
        NextRotationDateTypeSchema,
        Type.Any({
          description:
            "The next rotation is scheduled to occur on or before this date. If the secret isn't configured for rotation, Secrets Manager returns null.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'The list of tags attached to the secret. To add tags to a secret, use <a>TagResource</a>. To remove tags, use <a>UntagResource</a>.',
        }),
      ]),
    ),
    VersionIdsToStages: Type.Optional(
      Type.Intersect([
        SecretVersionsToStagesMapTypeSchema,
        Type.Any({
          description:
            '<p>A list of the versions of the secret that have staging labels attached. Versions that don\'t have staging labels are considered deprecated and Secrets Manager can delete them.</p> <p>Secrets Manager uses staging labels to indicate the status of a secret version during rotation. The three staging labels for rotation are: </p> <ul> <li> <p> <code>AWSCURRENT</code>, which indicates the current version of the secret.</p> </li> <li> <p> <code>AWSPENDING</code>, which indicates the version of the secret that contains new secret information that will become the next current version when rotation finishes.</p> <p>During rotation, Secrets Manager creates an <code>AWSPENDING</code> version ID before creating the new secret version. To check if a secret version exists, call <a>GetSecretValue</a>.</p> </li> <li> <p> <code>AWSPREVIOUS</code>, which indicates the previous current version of the secret. You can use this as the <i>last known good</i> version.</p> </li> </ul> <p>For more information about rotation and staging labels, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_how.html">How rotation works</a>.</p>',
        }),
      ]),
    ),
    OwningService: Type.Optional(
      Type.Intersect([
        OwningServiceTypeSchema,
        Type.Any({
          description:
            'The ID of the service that created this secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/service-linked-secrets.html">Secrets managed by other Amazon Web Services services</a>.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The date the secret was created.' }),
      ]),
    ),
    PrimaryRegion: Type.Optional(
      Type.Intersect([
        RegionTypeSchema,
        Type.Any({
          description:
            'The Region the secret is in. If a secret is replicated to other Regions, the replicas are listed in <code>ReplicationStatus</code>. ',
        }),
      ]),
    ),
    ReplicationStatus: Type.Optional(
      Type.Intersect([
        ReplicationStatusListTypeSchema,
        Type.Any({
          description:
            '<p>A list of the replicas of this secret and their status: </p> <ul> <li> <p> <code>Failed</code>, which indicates that the replica was not created.</p> </li> <li> <p> <code>InProgress</code>, which indicates that Secrets Manager is in the process of creating the replica.</p> </li> <li> <p> <code>InSync</code>, which indicates that the replica was created.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSecretResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Description: 'My test database secret',
        KmsKeyId: 'arn:aws:kms:us-west-2:123456789012:key/EXAMPLE1-90ab-cdef-fedc-ba987KMSKEY1',
        LastAccessedDate: '1523923200',
        LastChangedDate: 1523477145.729,
        LastRotatedDate: 1525747253.72,
        Name: 'MyTestDatabaseSecret',
        NextRotationDate: '1665165599',
        RotationEnabled: true,
        RotationLambdaARN: 'arn:aws:lambda:us-west-2:123456789012:function:MyTestRotationLambda',
        RotationRules: {
          AutomaticallyAfterDays: 14,
          Duration: '2h',
          ScheduleExpression: 'cron(0 16 1,15 * ? *)',
        },
        Tags: [
          { Key: 'SecondTag', Value: 'AnotherValue' },
          { Key: 'FirstTag', Value: 'SomeValue' },
        ],
        VersionIdsToStages: {
          'EXAMPLE1-90ab-cdef-fedc-ba987EXAMPLE': ['AWSPREVIOUS'],
          'EXAMPLE2-90ab-cdef-fedc-ba987EXAMPLE': ['AWSCURRENT'],
        },
      },
    ],
  },
)

export type DescribeSecretResponse = Static<typeof DescribeSecretResponseSchema>

export const DescribeSecretRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret. </p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
  },
  { ref: 'DescribeSecretRequest' },
)

export type DescribeSecretRequest = Static<typeof DescribeSecretRequestSchema>

export const RandomPasswordTypeSchema = Type.String({
  ref: 'RandomPasswordType',
  minLength: 0,
  maxLength: 4096,
})

export type RandomPasswordType = Static<typeof RandomPasswordTypeSchema>

export const GetRandomPasswordResponseSchema = Type.Object(
  {
    RandomPassword: Type.Optional(
      Type.Intersect([
        RandomPasswordTypeSchema,
        Type.Any({ description: 'A string with the password.' }),
      ]),
    ),
  },
  { ref: 'GetRandomPasswordResponse', examples: [{ RandomPassword: 'EXAMPLE-PASSWORD' }] },
)

export type GetRandomPasswordResponse = Static<typeof GetRandomPasswordResponseSchema>

export const PasswordLengthTypeSchema = Type.Integer({
  ref: 'PasswordLengthType',
  minimum: 1,
  maximum: 4096,
})

export type PasswordLengthType = Static<typeof PasswordLengthTypeSchema>

export const ExcludeCharactersTypeSchema = Type.String({
  ref: 'ExcludeCharactersType',
  minLength: 0,
  maxLength: 4096,
})

export type ExcludeCharactersType = Static<typeof ExcludeCharactersTypeSchema>

export const ExcludeNumbersTypeSchema = Type.Boolean({ ref: 'ExcludeNumbersType' })

export type ExcludeNumbersType = Static<typeof ExcludeNumbersTypeSchema>

export const ExcludePunctuationTypeSchema = Type.Boolean({ ref: 'ExcludePunctuationType' })

export type ExcludePunctuationType = Static<typeof ExcludePunctuationTypeSchema>

export const ExcludeUppercaseTypeSchema = Type.Boolean({ ref: 'ExcludeUppercaseType' })

export type ExcludeUppercaseType = Static<typeof ExcludeUppercaseTypeSchema>

export const ExcludeLowercaseTypeSchema = Type.Boolean({ ref: 'ExcludeLowercaseType' })

export type ExcludeLowercaseType = Static<typeof ExcludeLowercaseTypeSchema>

export const IncludeSpaceTypeSchema = Type.Boolean({ ref: 'IncludeSpaceType' })

export type IncludeSpaceType = Static<typeof IncludeSpaceTypeSchema>

export const RequireEachIncludedTypeTypeSchema = Type.Boolean({
  ref: 'RequireEachIncludedTypeType',
})

export type RequireEachIncludedTypeType = Static<typeof RequireEachIncludedTypeTypeSchema>

export const GetRandomPasswordRequestSchema = Type.Object(
  {
    PasswordLength: Type.Optional(
      Type.Intersect([
        PasswordLengthTypeSchema,
        Type.Any({
          description:
            "The length of the password. If you don't include this parameter, the default length is 32 characters.",
        }),
      ]),
    ),
    ExcludeCharacters: Type.Optional(
      Type.Intersect([
        ExcludeCharactersTypeSchema,
        Type.Any({
          description: "A string of the characters that you don't want in the password.",
        }),
      ]),
    ),
    ExcludeNumbers: Type.Optional(
      Type.Intersect([
        ExcludeNumbersTypeSchema,
        Type.Any({
          description:
            "Specifies whether to exclude numbers from the password. If you don't include this switch, the password can contain numbers.",
        }),
      ]),
    ),
    ExcludePunctuation: Type.Optional(
      Type.Intersect([
        ExcludePunctuationTypeSchema,
        Type.Any({
          description:
            "Specifies whether to exclude the following punctuation characters from the password: <code>! \" # $ % &amp; ' ( ) * + , - . / : ; &lt; = &gt; ? @ [ \\ ] ^ _ ` { | } ~</code>. If you don't include this switch, the password can contain punctuation.",
        }),
      ]),
    ),
    ExcludeUppercase: Type.Optional(
      Type.Intersect([
        ExcludeUppercaseTypeSchema,
        Type.Any({
          description:
            "Specifies whether to exclude uppercase letters from the password. If you don't include this switch, the password can contain uppercase letters.",
        }),
      ]),
    ),
    ExcludeLowercase: Type.Optional(
      Type.Intersect([
        ExcludeLowercaseTypeSchema,
        Type.Any({
          description:
            "Specifies whether to exclude lowercase letters from the password. If you don't include this switch, the password can contain lowercase letters.",
        }),
      ]),
    ),
    IncludeSpace: Type.Optional(
      Type.Intersect([
        IncludeSpaceTypeSchema,
        Type.Any({
          description:
            'Specifies whether to include the space character. If you include this switch, the password can contain space characters.',
        }),
      ]),
    ),
    RequireEachIncludedType: Type.Optional(
      Type.Intersect([
        RequireEachIncludedTypeTypeSchema,
        Type.Any({
          description:
            "Specifies whether to include at least one upper and lowercase letter, one number, and one punctuation. If you don't include this switch, the password contains at least one of every character type.",
        }),
      ]),
    ),
  },
  { ref: 'GetRandomPasswordRequest' },
)

export type GetRandomPasswordRequest = Static<typeof GetRandomPasswordRequestSchema>

export const NonEmptyResourcePolicyTypeSchema = Type.String({
  ref: 'NonEmptyResourcePolicyType',
  minLength: 1,
  maxLength: 20480,
})

export type NonEmptyResourcePolicyType = Static<typeof NonEmptyResourcePolicyTypeSchema>

export const GetResourcePolicyResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({
          description: 'The ARN of the secret that the resource-based policy was retrieved for.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameTypeSchema,
        Type.Any({
          description: 'The name of the secret that the resource-based policy was retrieved for.',
        }),
      ]),
    ),
    ResourcePolicy: Type.Optional(
      Type.Intersect([
        NonEmptyResourcePolicyTypeSchema,
        Type.Any({
          description:
            'A JSON-formatted string that contains the permissions policy attached to the secret. For more information about permissions policies, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control for Secrets Manager</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetResourcePolicyResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        ResourcePolicy:
          '{\n"Version":"2012-10-17",\n"Statement":[{\n"Effect":"Allow",\n"Principal":{\n"AWS":"arn:aws:iam::123456789012:root"\n},\n"Action":"secretsmanager:GetSecretValue",\n"Resource":"*"\n}]\n}',
      },
    ],
  },
)

export type GetResourcePolicyResponse = Static<typeof GetResourcePolicyResponseSchema>

export const GetResourcePolicyRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret to retrieve the attached resource-based policy for.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
  },
  { ref: 'GetResourcePolicyRequest' },
)

export type GetResourcePolicyRequest = Static<typeof GetResourcePolicyRequestSchema>

export const CreatedDateTypeSchema = Type.String({ ref: 'CreatedDateType', format: 'date-time' })

export type CreatedDateType = Static<typeof CreatedDateTypeSchema>

export const GetSecretValueResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([SecretARNTypeSchema, Type.Any({ description: 'The ARN of the secret.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SecretNameTypeSchema,
        Type.Any({ description: 'The friendly name of the secret.' }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({ description: 'The unique identifier of this version of the secret.' }),
      ]),
    ),
    SecretBinary: Type.Optional(
      Type.Intersect([
        SecretBinaryTypeSchema,
        Type.Any({
          description:
            '<p>The decrypted secret value, if the secret value was originally provided as binary data in the form of a byte array. The response parameter represents the binary data as a <a href="https://tools.ietf.org/html/rfc4648#section-4">base64-encoded</a> string.</p> <p>If the secret was created by using the Secrets Manager console, or if the secret value was originally provided as a string, then this field is omitted. The secret value appears in <code>SecretString</code> instead.</p>',
        }),
      ]),
    ),
    SecretString: Type.Optional(
      Type.Intersect([
        SecretStringTypeSchema,
        Type.Any({
          description:
            '<p>The decrypted secret value, if the secret value was originally provided as a string or through the Secrets Manager console.</p> <p>If this secret was created by using the console, then Secrets Manager stores the information as a JSON structure of key/value pairs. </p>',
        }),
      ]),
    ),
    VersionStages: Type.Optional(
      Type.Intersect([
        SecretVersionStagesTypeSchema,
        Type.Any({
          description:
            'A list of all of the staging labels currently attached to this version of the secret.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        CreatedDateTypeSchema,
        Type.Any({
          description:
            "The date and time that this version of the secret was created. If you don't specify which version in <code>VersionId</code> or <code>VersionStage</code>, then Secrets Manager uses the <code>AWSCURRENT</code> version.",
        }),
      ]),
    ),
  },
  {
    ref: 'GetSecretValueResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        CreatedDate: 1523477145.713,
        Name: 'MyTestDatabaseSecret',
        SecretString: '{\n  "username":"david",\n  "password":"EXAMPLE-PASSWORD"\n}\n',
        VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987SECRET1',
        VersionStages: ['AWSPREVIOUS'],
      },
    ],
  },
)

export type GetSecretValueResponse = Static<typeof GetSecretValueResponseSchema>

export const GetSecretValueRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret to retrieve.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
    VersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the version of the secret to retrieve. If you include both this parameter and <code>VersionStage</code>, the two parameters must refer to the same secret version. If you don\'t specify either a <code>VersionStage</code> or <code>VersionId</code>, then Secrets Manager returns the <code>AWSCURRENT</code> version.</p> <p>This value is typically a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID-type</a> value with 32 hexadecimal digits.</p>',
        }),
      ]),
    ),
    VersionStage: Type.Optional(
      Type.Intersect([
        SecretVersionStageTypeSchema,
        Type.Any({
          description:
            "<p>The staging label of the version of the secret to retrieve. </p> <p>Secrets Manager uses staging labels to keep track of different versions during the rotation process. If you include both this parameter and <code>VersionId</code>, the two parameters must refer to the same secret version. If you don't specify either a <code>VersionStage</code> or <code>VersionId</code>, Secrets Manager returns the <code>AWSCURRENT</code> version.</p>",
        }),
      ]),
    ),
  },
  { ref: 'GetSecretValueRequest' },
)

export type GetSecretValueRequest = Static<typeof GetSecretValueRequestSchema>

export const KmsKeyIdListTypeSchema = Type.Array(KmsKeyIdTypeSchema, { ref: 'KmsKeyIdListType' })

export type KmsKeyIdListType = Static<typeof KmsKeyIdListTypeSchema>

export const SecretVersionsListEntrySchema = Type.Object(
  {
    VersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({ description: 'The unique version identifier of this version of the secret.' }),
      ]),
    ),
    VersionStages: Type.Optional(
      Type.Intersect([
        SecretVersionStagesTypeSchema,
        Type.Any({
          description:
            'An array of staging labels that are currently associated with this version of the secret.',
        }),
      ]),
    ),
    LastAccessedDate: Type.Optional(
      Type.Intersect([
        LastAccessedDateTypeSchema,
        Type.Any({
          description:
            'The date that this version of the secret was last accessed. Note that the resolution of this field is at the date level and does not include the time.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        CreatedDateTypeSchema,
        Type.Any({ description: 'The date and time this version of the secret was created.' }),
      ]),
    ),
    KmsKeyIds: Type.Optional(
      Type.Intersect([
        KmsKeyIdListTypeSchema,
        Type.Any({ description: 'The KMS keys used to encrypt the secret version.' }),
      ]),
    ),
  },
  {
    ref: 'SecretVersionsListEntry',
    description: 'A structure that contains information about one version of a secret.',
  },
)

export type SecretVersionsListEntry = Static<typeof SecretVersionsListEntrySchema>

export const SecretVersionsListTypeSchema = Type.Array(SecretVersionsListEntrySchema, {
  ref: 'SecretVersionsListType',
})

export type SecretVersionsListType = Static<typeof SecretVersionsListTypeSchema>

export const NextTokenTypeSchema = Type.String({
  ref: 'NextTokenType',
  minLength: 1,
  maxLength: 4096,
})

export type NextTokenType = Static<typeof NextTokenTypeSchema>

export const ListSecretVersionIdsResponseSchema = Type.Object(
  {
    Versions: Type.Optional(
      Type.Intersect([
        SecretVersionsListTypeSchema,
        Type.Any({ description: 'A list of the versions of the secret.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenTypeSchema,
        Type.Any({
          description:
            "Secrets Manager includes this value if there's more output available than what is included in the current response. This can occur even when the response includes no values at all, such as when you ask for a filtered view of a long list. To get the next results, call <code>ListSecretVersionIds</code> again with this value. ",
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([SecretARNTypeSchema, Type.Any({ description: 'The ARN of the secret.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([SecretNameTypeSchema, Type.Any({ description: 'The name of the secret.' })]),
    ),
  },
  {
    ref: 'ListSecretVersionIdsResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        Versions: [
          {
            CreatedDate: 1523477145.713,
            VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987EXAMPLE',
            VersionStages: ['AWSPREVIOUS'],
          },
          {
            CreatedDate: 1523486221.391,
            VersionId: 'EXAMPLE2-90ab-cdef-fedc-ba987EXAMPLE',
            VersionStages: ['AWSCURRENT'],
          },
          { CreatedDate: 1511974462.36, VersionId: 'EXAMPLE3-90ab-cdef-fedc-ba987EXAMPLE;' },
        ],
      },
    ],
  },
)

export type ListSecretVersionIdsResponse = Static<typeof ListSecretVersionIdsResponseSchema>

export const MaxResultsTypeSchema = Type.Integer({
  ref: 'MaxResultsType',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsType = Static<typeof MaxResultsTypeSchema>

export const ListSecretVersionIdsRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret whose versions you want to list.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({
          description:
            '<p>The number of results to include in the response.</p> <p>If there are more results available, in the response, Secrets Manager includes <code>NextToken</code>. To get the next results, call <code>ListSecretVersionIds</code> again with the value from <code>NextToken</code>. </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenTypeSchema,
        Type.Any({
          description:
            'A token that indicates where the output should continue from, if a previous call did not show all results. To get the next results, call <code>ListSecretVersionIds</code> again with this value.',
        }),
      ]),
    ),
    IncludeDeprecated: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "Specifies whether to include versions of secrets that don't have any staging labels attached to them. Versions without staging labels are considered deprecated and are subject to deletion by Secrets Manager. By default, versions without staging labels aren't included.",
        }),
      ]),
    ),
  },
  { ref: 'ListSecretVersionIdsRequest' },
)

export type ListSecretVersionIdsRequest = Static<typeof ListSecretVersionIdsRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const SecretListEntrySchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the secret.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SecretNameTypeSchema,
        Type.Any({
          description:
            'The friendly name of the secret. You can use forward slashes in the name to represent a path hierarchy. For example, <code>/prod/databases/dbserver1</code> could represent the secret for a server named <code>dbserver1</code> in the folder <code>databases</code> in the folder <code>prod</code>. ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionTypeSchema,
        Type.Any({ description: 'The user-provided description of the secret.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdTypeSchema,
        Type.Any({
          description:
            'The ARN of the KMS key that Secrets Manager uses to encrypt the secret value. If the secret is encrypted with the Amazon Web Services managed key <code>aws/secretsmanager</code>, this field is omitted.',
        }),
      ]),
    ),
    RotationEnabled: Type.Optional(
      Type.Intersect([
        RotationEnabledTypeSchema,
        Type.Any({
          description:
            'Indicates whether automatic, scheduled rotation is enabled for this secret.',
        }),
      ]),
    ),
    RotationLambdaARN: Type.Optional(
      Type.Intersect([
        RotationLambdaARNTypeSchema,
        Type.Any({
          description:
            'The ARN of an Amazon Web Services Lambda function invoked by Secrets Manager to rotate and expire the secret either automatically per the schedule or manually by a call to <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_RotateSecret.html"> <code>RotateSecret</code> </a>.',
        }),
      ]),
    ),
    RotationRules: Type.Optional(
      Type.Intersect([
        RotationRulesTypeSchema,
        Type.Any({
          description: 'A structure that defines the rotation configuration for the secret.',
        }),
      ]),
    ),
    LastRotatedDate: Type.Optional(
      Type.Intersect([
        LastRotatedDateTypeSchema,
        Type.Any({
          description:
            "The most recent date and time that the Secrets Manager rotation process was successfully completed. This value is null if the secret hasn't ever rotated.",
        }),
      ]),
    ),
    LastChangedDate: Type.Optional(
      Type.Intersect([
        LastChangedDateTypeSchema,
        Type.Any({
          description: 'The last date and time that this secret was modified in any way.',
        }),
      ]),
    ),
    LastAccessedDate: Type.Optional(
      Type.Intersect([
        LastAccessedDateTypeSchema,
        Type.Any({
          description:
            'The date that the secret was last accessed in the Region. This field is omitted if the secret has never been retrieved in the Region.',
        }),
      ]),
    ),
    DeletedDate: Type.Optional(
      Type.Intersect([
        DeletedDateTypeSchema,
        Type.Any({
          description:
            'The date and time the deletion of the secret occurred. Not present on active secrets. The secret can be recovered until the number of days in the recovery window has passed, as specified in the <code>RecoveryWindowInDays</code> parameter of the <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DeleteSecret.html"> <code>DeleteSecret</code> </a> operation.',
        }),
      ]),
    ),
    NextRotationDate: Type.Optional(
      Type.Intersect([
        NextRotationDateTypeSchema,
        Type.Any({
          description:
            "The next rotation is scheduled to occur on or before this date. If the secret isn't configured for rotation, Secrets Manager returns null.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListTypeSchema,
        Type.Any({
          description:
            'The list of user-defined tags associated with the secret. To add tags to a secret, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_TagResource.html"> <code>TagResource</code> </a>. To remove tags, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_UntagResource.html"> <code>UntagResource</code> </a>.',
        }),
      ]),
    ),
    SecretVersionsToStages: Type.Optional(
      Type.Intersect([
        SecretVersionsToStagesMapTypeSchema,
        Type.Any({
          description:
            '<p>A list of all of the currently assigned <code>SecretVersionStage</code> staging labels and the <code>SecretVersionId</code> attached to each one. Staging labels are used to keep track of the different versions during the rotation process.</p> <note> <p>A version that does not have any <code>SecretVersionStage</code> is considered deprecated and subject to deletion. Such versions are not included in this list.</p> </note>',
        }),
      ]),
    ),
    OwningService: Type.Optional(
      Type.Intersect([
        OwningServiceTypeSchema,
        Type.Any({ description: 'Returns the name of the service that created the secret.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The date and time when a secret was created.' }),
      ]),
    ),
    PrimaryRegion: Type.Optional(
      Type.Intersect([
        RegionTypeSchema,
        Type.Any({ description: 'The Region where Secrets Manager originated the secret.' }),
      ]),
    ),
  },
  {
    ref: 'SecretListEntry',
    description:
      'A structure that contains the details about a secret. It does not include the encrypted <code>SecretString</code> and <code>SecretBinary</code> values. To get those values, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html">GetSecretValue</a> .',
  },
)

export type SecretListEntry = Static<typeof SecretListEntrySchema>

export const SecretListTypeSchema = Type.Array(SecretListEntrySchema, { ref: 'SecretListType' })

export type SecretListType = Static<typeof SecretListTypeSchema>

export const ListSecretsResponseSchema = Type.Object(
  {
    SecretList: Type.Optional(
      Type.Intersect([
        SecretListTypeSchema,
        Type.Any({ description: 'A list of the secrets in the account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenTypeSchema,
        Type.Any({
          description:
            "Secrets Manager includes this value if there's more output available than what is included in the current response. This can occur even when the response includes no values at all, such as when you ask for a filtered view of a long list. To get the next results, call <code>ListSecrets</code> again with this value.",
        }),
      ]),
    ),
  },
  {
    ref: 'ListSecretsResponse',
    examples: [
      {
        SecretList: [
          {
            ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
            Description: 'My test database secret',
            LastChangedDate: 1523477145.729,
            Name: 'MyTestDatabaseSecret',
            SecretVersionsToStages: { 'EXAMPLE1-90ab-cdef-fedc-ba987EXAMPLE': ['AWSCURRENT'] },
          },
          {
            ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret1-d4e5f6',
            Description: 'Another secret created for a different database',
            LastChangedDate: 1523482025.685,
            Name: 'MyTestDatabaseSecret1',
            SecretVersionsToStages: { 'EXAMPLE2-90ab-cdef-fedc-ba987EXAMPLE': ['AWSCURRENT'] },
          },
        ],
      },
    ],
  },
)

export type ListSecretsResponse = Static<typeof ListSecretsResponseSchema>

export const FilterNameStringTypeSchema = Type.Union(
  [
    Type.Literal('description'),
    Type.Literal('name'),
    Type.Literal('tag-key'),
    Type.Literal('tag-value'),
    Type.Literal('primary-region'),
    Type.Literal('owning-service'),
    Type.Literal('all'),
  ],
  { ref: 'FilterNameStringType' },
)

export type FilterNameStringType = Static<typeof FilterNameStringTypeSchema>

export const FilterValueStringTypeSchema = Type.String({
  ref: 'FilterValueStringType',
  pattern: '^\\!?[a-zA-Z0-9 :_@\\/\\+\\=\\.\\-\\!]*$',
  maxLength: 512,
})

export type FilterValueStringType = Static<typeof FilterValueStringTypeSchema>

export const FilterValuesStringListSchema = Type.Array(FilterValueStringTypeSchema, {
  ref: 'FilterValuesStringList',
  minItems: 1,
  maxItems: 10,
})

export type FilterValuesStringList = Static<typeof FilterValuesStringListSchema>

export const FilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        FilterNameStringTypeSchema,
        Type.Any({
          description:
            '<p>The following are keys you can use:</p> <ul> <li> <p> <b>description</b>: Prefix match, not case-sensitive.</p> </li> <li> <p> <b>name</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>tag-key</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>tag-value</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>primary-region</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>owning-service</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>all</b>: Breaks the filter value string into words and then searches all attributes for matches. Not case-sensitive.</p> </li> </ul>',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        FilterValuesStringListSchema,
        Type.Any({
          description:
            '<p>The keyword to filter for.</p> <p>You can prefix your search value with an exclamation mark (<code>!</code>) in order to perform negation filters. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      'Allows you to add filters when you use the search function in Secrets Manager. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_search-secret.html">Find secrets in Secrets Manager</a>.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersListTypeSchema = Type.Array(FilterSchema, {
  ref: 'FiltersListType',
  maxItems: 10,
})

export type FiltersListType = Static<typeof FiltersListTypeSchema>

export const SortOrderTypeSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'SortOrderType',
})

export type SortOrderType = Static<typeof SortOrderTypeSchema>

export const ListSecretsRequestSchema = Type.Object(
  {
    IncludePlannedDeletion: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "Specifies whether to include secrets scheduled for deletion. By default, secrets scheduled for deletion aren't included.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({
          description:
            '<p>The number of results to include in the response.</p> <p>If there are more results available, in the response, Secrets Manager includes <code>NextToken</code>. To get the next results, call <code>ListSecrets</code> again with the value from <code>NextToken</code>.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenTypeSchema,
        Type.Any({
          description:
            'A token that indicates where the output should continue from, if a previous call did not show all results. To get the next results, call <code>ListSecrets</code> again with this value.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersListTypeSchema,
        Type.Any({ description: 'The filters to apply to the list of secrets.' }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderTypeSchema,
        Type.Any({ description: 'Secrets are listed by <code>CreatedDate</code>. ' }),
      ]),
    ),
  },
  { ref: 'ListSecretsRequest' },
)

export type ListSecretsRequest = Static<typeof ListSecretsRequestSchema>

export const PutResourcePolicyResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([SecretARNTypeSchema, Type.Any({ description: 'The ARN of the secret.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameTypeSchema, Type.Any({ description: 'The name of the secret.' })]),
    ),
  },
  {
    ref: 'PutResourcePolicyResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  },
)

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret to attach the resource-based policy.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
    ResourcePolicy: Type.Intersect([
      NonEmptyResourcePolicyTypeSchema,
      Type.Any({
        description:
          'A JSON-formatted string for an Amazon Web Services resource-based policy. For example policies, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html">Permissions policy examples</a>.',
      }),
    ]),
    BlockPublicPolicy: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "Specifies whether to block resource-based policies that allow broad access to the secret, for example those that use a wildcard for the principal. By default, public policies aren't blocked.",
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const PublicPolicyExceptionSchema = Type.Any({ ref: 'PublicPolicyException' })

export type PublicPolicyException = Static<typeof PublicPolicyExceptionSchema>

export const PutSecretValueResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([SecretARNTypeSchema, Type.Any({ description: 'The ARN of the secret.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([SecretNameTypeSchema, Type.Any({ description: 'The name of the secret.' })]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({ description: 'The unique identifier of the version of the secret.' }),
      ]),
    ),
    VersionStages: Type.Optional(
      Type.Intersect([
        SecretVersionStagesTypeSchema,
        Type.Any({
          description:
            'The list of staging labels that are currently attached to this version of the secret. Secrets Manager uses staging labels to track a version as it progresses through the secret rotation process.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutSecretValueResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        VersionId: 'EXAMPLE2-90ab-cdef-fedc-ba987EXAMPLE',
        VersionStages: ['AWSCURRENT'],
      },
    ],
  },
)

export type PutSecretValueResponse = Static<typeof PutSecretValueResponseSchema>

export const PutSecretValueRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret to add a new version to.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p> <p>If the secret doesn\'t already exist, use <code>CreateSecret</code> instead.</p>',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenTypeSchema,
        Type.Any({
          description:
            "<p>A unique identifier for the new version of the secret. </p> <note> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDKs to call this operation, then you can leave this parameter empty because they generate a random UUID for you. If you don't use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for new versions and include that value in the request. </p> </note> <p>This value helps ensure idempotency. Secrets Manager uses this value to prevent the accidental creation of duplicate versions if there are failures and retries during the Lambda rotation function processing. We recommend that you generate a <a href=\"https://wikipedia.org/wiki/Universally_unique_identifier\">UUID-type</a> value to ensure uniqueness within the specified secret. </p> <ul> <li> <p>If the <code>ClientRequestToken</code> value isn't already associated with a version of the secret then a new version of the secret is created. </p> </li> <li> <p>If a version with this value already exists and that version's <code>SecretString</code> or <code>SecretBinary</code> values are the same as those in the request then the request is ignored. The operation is idempotent. </p> </li> <li> <p>If a version with this value already exists and the version of the <code>SecretString</code> and <code>SecretBinary</code> values are different from those in the request, then the request fails because you can't modify a secret version. You can only create new versions to store new secret values.</p> </li> </ul> <p>This value becomes the <code>VersionId</code> of the new version.</p>",
        }),
      ]),
    ),
    SecretBinary: Type.Optional(
      Type.Intersect([
        SecretBinaryTypeSchema,
        Type.Any({
          description:
            "<p>The binary data to encrypt and store in the new version of the secret. To use this parameter in the command-line tools, we recommend that you store your binary data in a file and then pass the contents of the file as a parameter. </p> <p>You must include <code>SecretBinary</code> or <code>SecretString</code>, but not both.</p> <p>You can't access this value from the Secrets Manager console.</p>",
        }),
      ]),
    ),
    SecretString: Type.Optional(
      Type.Intersect([
        SecretStringTypeSchema,
        Type.Any({
          description:
            '<p>The text to encrypt and store in the new version of the secret. </p> <p>You must include <code>SecretBinary</code> or <code>SecretString</code>, but not both.</p> <p>We recommend you create the secret string as JSON key/value pairs, as shown in the example.</p>',
        }),
      ]),
    ),
    VersionStages: Type.Optional(
      Type.Intersect([
        SecretVersionStagesTypeSchema,
        Type.Any({
          description:
            "<p>A list of staging labels to attach to this version of the secret. Secrets Manager uses staging labels to track versions of a secret through the rotation process.</p> <p>If you specify a staging label that's already associated with a different version of the same secret, then Secrets Manager removes the label from the other version and attaches it to this version. If you specify <code>AWSCURRENT</code>, and it is already attached to another version, then Secrets Manager also moves the staging label <code>AWSPREVIOUS</code> to the version that <code>AWSCURRENT</code> was removed from.</p> <p>If you don't include <code>VersionStages</code>, then Secrets Manager automatically moves the staging label <code>AWSCURRENT</code> to this version.</p>",
        }),
      ]),
    ),
  },
  { ref: 'PutSecretValueRequest' },
)

export type PutSecretValueRequest = Static<typeof PutSecretValueRequestSchema>

export const RemoveRegionsFromReplicationResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({ description: 'The ARN of the primary secret.' }),
      ]),
    ),
    ReplicationStatus: Type.Optional(
      Type.Intersect([
        ReplicationStatusListTypeSchema,
        Type.Any({
          description: 'The status of replicas for this secret after you remove Regions.',
        }),
      ]),
    ),
  },
  { ref: 'RemoveRegionsFromReplicationResponse' },
)

export type RemoveRegionsFromReplicationResponse = Static<
  typeof RemoveRegionsFromReplicationResponseSchema
>

export const RemoveReplicaRegionListTypeSchema = Type.Array(RegionTypeSchema, {
  ref: 'RemoveReplicaRegionListType',
  minItems: 1,
})

export type RemoveReplicaRegionListType = Static<typeof RemoveReplicaRegionListTypeSchema>

export const RemoveRegionsFromReplicationRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({ description: 'The ARN or name of the secret.' }),
    ]),
    RemoveReplicaRegions: Type.Intersect([
      RemoveReplicaRegionListTypeSchema,
      Type.Any({ description: 'The Regions of the replicas to remove.' }),
    ]),
  },
  { ref: 'RemoveRegionsFromReplicationRequest' },
)

export type RemoveRegionsFromReplicationRequest = Static<
  typeof RemoveRegionsFromReplicationRequestSchema
>

export const ReplicateSecretToRegionsResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({ description: 'The ARN of the primary secret.' }),
      ]),
    ),
    ReplicationStatus: Type.Optional(
      Type.Intersect([
        ReplicationStatusListTypeSchema,
        Type.Any({ description: 'The status of replication.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicateSecretToRegionsResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestSecret-1a2b3c',
        ReplicationStatus: [
          { KmsKeyId: 'alias/aws/secretsmanager', Region: 'eu-west-3', Status: 'InProgress' },
        ],
      },
    ],
  },
)

export type ReplicateSecretToRegionsResponse = Static<typeof ReplicateSecretToRegionsResponseSchema>

export const ReplicateSecretToRegionsRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({ description: 'The ARN or name of the secret to replicate.' }),
    ]),
    AddReplicaRegions: Type.Intersect([
      AddReplicaRegionListTypeSchema,
      Type.Any({ description: 'A list of Regions in which to replicate the secret.' }),
    ]),
    ForceOverwriteReplicaSecret: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            "Specifies whether to overwrite a secret with the same name in the destination Region. By default, secrets aren't overwritten.",
        }),
      ]),
    ),
  },
  { ref: 'ReplicateSecretToRegionsRequest' },
)

export type ReplicateSecretToRegionsRequest = Static<typeof ReplicateSecretToRegionsRequestSchema>

export const RestoreSecretResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({ description: 'The ARN of the secret that was restored.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SecretNameTypeSchema,
        Type.Any({ description: 'The name of the secret that was restored.' }),
      ]),
    ),
  },
  {
    ref: 'RestoreSecretResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  },
)

export type RestoreSecretResponse = Static<typeof RestoreSecretResponseSchema>

export const RestoreSecretRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret to restore.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
  },
  { ref: 'RestoreSecretRequest' },
)

export type RestoreSecretRequest = Static<typeof RestoreSecretRequestSchema>

export const RotateSecretResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([SecretARNTypeSchema, Type.Any({ description: 'The ARN of the secret.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([SecretNameTypeSchema, Type.Any({ description: 'The name of the secret.' })]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({ description: 'The ID of the new version of the secret.' }),
      ]),
    ),
  },
  {
    ref: 'RotateSecretResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        VersionId: 'EXAMPLE2-90ab-cdef-fedc-ba987SECRET2',
      },
    ],
  },
)

export type RotateSecretResponse = Static<typeof RotateSecretResponseSchema>

export const RotateSecretRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret to rotate.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenTypeSchema,
        Type.Any({
          description:
            '<p>A unique identifier for the new version of the secret that helps ensure idempotency. Secrets Manager uses this value to prevent the accidental creation of duplicate versions if there are failures and retries during rotation. This value becomes the <code>VersionId</code> of the new version.</p> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDK to call this operation, then you can leave this parameter empty. The CLI or SDK generates a random UUID for you and includes that in the request for this parameter. If you don\'t use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for new versions and include that value in the request.</p> <p>You only need to specify this value if you implement your own retry logic and you want to ensure that Secrets Manager doesn\'t attempt to create a secret version twice. We recommend that you generate a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID-type</a> value to ensure uniqueness within the specified secret. </p>',
        }),
      ]),
    ),
    RotationLambdaARN: Type.Optional(
      Type.Intersect([
        RotationLambdaARNTypeSchema,
        Type.Any({
          description:
            '<p>For secrets that use a Lambda rotation function to rotate, the ARN of the Lambda rotation function. </p> <p>For secrets that use <i>managed rotation</i>, omit this field. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html">Managed rotation</a> in the <i>Secrets Manager User Guide</i>.</p>',
        }),
      ]),
    ),
    RotationRules: Type.Optional(
      Type.Intersect([
        RotationRulesTypeSchema,
        Type.Any({
          description: 'A structure that defines the rotation configuration for this secret.',
        }),
      ]),
    ),
    RotateImmediately: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({
          description:
            '<p>Specifies whether to rotate the secret immediately or wait until the next scheduled rotation window. The rotation schedule is defined in <a>RotateSecretRequest$RotationRules</a>.</p> <p>For secrets that use a Lambda rotation function to rotate, if you don\'t immediately rotate the secret, Secrets Manager tests the rotation configuration by running the <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_how.html"> <code>testSecret</code> step</a> of the Lambda rotation function. The test creates an <code>AWSPENDING</code> version of the secret and then removes it.</p> <p>By default, Secrets Manager rotates the secret immediately.</p>',
        }),
      ]),
    ),
  },
  { ref: 'RotateSecretRequest' },
)

export type RotateSecretRequest = Static<typeof RotateSecretRequestSchema>

export const StopReplicationToReplicaResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({
          description:
            'The ARN of the promoted secret. The ARN is the same as the original primary secret except the Region is changed.',
        }),
      ]),
    ),
  },
  { ref: 'StopReplicationToReplicaResponse' },
)

export type StopReplicationToReplicaResponse = Static<typeof StopReplicationToReplicaResponseSchema>

export const StopReplicationToReplicaRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({ description: 'The ARN of the primary secret. ' }),
    ]),
  },
  { ref: 'StopReplicationToReplicaRequest' },
)

export type StopReplicationToReplicaRequest = Static<typeof StopReplicationToReplicaRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The identifier for the secret to attach tags to. You can specify either the Amazon Resource Name (ARN) or the friendly name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListTypeSchema,
      Type.Any({
        description:
          '<p>The tags to attach to the secret as a JSON text string argument. Each element in the list consists of a <code>Key</code> and a <code>Value</code>.</p> <p>For storing multiple values, we recommend that you use a JSON text string argument and specify key/value pairs. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html">Specifying parameter values for the Amazon Web Services CLI</a> in the Amazon Web Services CLI User Guide.</p>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TagKeyListTypeSchema = Type.Array(TagKeyTypeSchema, { ref: 'TagKeyListType' })

export type TagKeyListType = Static<typeof TagKeyListTypeSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListTypeSchema,
      Type.Any({
        description:
          '<p>A list of tag key names to remove from the secret. You don\'t specify the value. Both the key and its associated value are removed.</p> <p>This parameter requires a JSON text string argument.</p> <p>For storing multiple values, we recommend that you use a JSON text string argument and specify key/value pairs. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html">Specifying parameter values for the Amazon Web Services CLI</a> in the Amazon Web Services CLI User Guide.</p>',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateSecretResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({ description: 'The ARN of the secret that was updated.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SecretNameTypeSchema,
        Type.Any({ description: 'The name of the secret that was updated.' }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({
          description:
            'If Secrets Manager created a new version of the secret during this operation, then <code>VersionId</code> contains the unique identifier of the new version.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateSecretResponse',
    examples: [
      {
        ARN: 'aws:arn:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987EXAMPLE',
      },
    ],
  },
)

export type UpdateSecretResponse = Static<typeof UpdateSecretResponseSchema>

export const UpdateSecretRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenTypeSchema,
        Type.Any({
          description:
            "<p>If you include <code>SecretString</code> or <code>SecretBinary</code>, then Secrets Manager creates a new version for the secret, and this parameter specifies the unique identifier for the new version.</p> <note> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDKs to call this operation, then you can leave this parameter empty. The CLI or SDK generates a random UUID for you and includes it as the value for this parameter in the request. If you don't use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for the new version and include the value in the request.</p> </note> <p>This value becomes the <code>VersionId</code> of the new version.</p>",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionTypeSchema,
        Type.Any({ description: 'The description of the secret.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdTypeSchema,
        Type.Any({
          description:
            '<p>The ARN, key ID, or alias of the KMS key that Secrets Manager uses to encrypt new secret versions as well as any existing versions with the staging labels <code>AWSCURRENT</code>, <code>AWSPENDING</code>, or <code>AWSPREVIOUS</code>. If you don\'t have <code>kms:Encrypt</code> permission to the new key, Secrets Manager does not re-ecrypt existing secret versions with the new key. For more information about versions and staging labels, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/getting-started.html#term_version">Concepts: Version</a>.</p> <p>A key alias is always prefixed by <code>alias/</code>, for example <code>alias/aws/secretsmanager</code>. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/alias-about.html">About aliases</a>.</p> <p>If you set this to an empty string, Secrets Manager uses the Amazon Web Services managed key <code>aws/secretsmanager</code>. If this key doesn\'t already exist in your account, then Secrets Manager creates it for you automatically. All users and roles in the Amazon Web Services account automatically have access to use <code>aws/secretsmanager</code>. Creating <code>aws/secretsmanager</code> can result in a one-time significant delay in returning the result. </p> <important> <p>You can only use the Amazon Web Services managed key <code>aws/secretsmanager</code> if you call this operation using credentials from the same Amazon Web Services account that owns the secret. If the secret is in a different account, then you must use a customer managed key and provide the ARN of that KMS key in this field. The user making the call must have permissions to both the secret and the KMS key in their respective accounts.</p> </important>',
        }),
      ]),
    ),
    SecretBinary: Type.Optional(
      Type.Intersect([
        SecretBinaryTypeSchema,
        Type.Any({
          description:
            "<p>The binary data to encrypt and store in the new version of the secret. We recommend that you store your binary data in a file and then pass the contents of the file as a parameter. </p> <p>Either <code>SecretBinary</code> or <code>SecretString</code> must have a value, but not both.</p> <p>You can't access this parameter in the Secrets Manager console.</p>",
        }),
      ]),
    ),
    SecretString: Type.Optional(
      Type.Intersect([
        SecretStringTypeSchema,
        Type.Any({
          description:
            '<p>The text data to encrypt and store in the new version of the secret. We recommend you use a JSON structure of key/value pairs for your secret value. </p> <p>Either <code>SecretBinary</code> or <code>SecretString</code> must have a value, but not both. </p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSecretRequest' },
)

export type UpdateSecretRequest = Static<typeof UpdateSecretRequestSchema>

export const UpdateSecretVersionStageResponseSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        SecretARNTypeSchema,
        Type.Any({ description: 'The ARN of the secret that was updated.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SecretNameTypeSchema,
        Type.Any({ description: 'The name of the secret that was updated.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateSecretVersionStageResponse',
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  },
)

export type UpdateSecretVersionStageResponse = Static<typeof UpdateSecretVersionStageResponseSchema>

export const UpdateSecretVersionStageRequestSchema = Type.Object(
  {
    SecretId: Type.Intersect([
      SecretIdTypeSchema,
      Type.Any({
        description:
          '<p>The ARN or the name of the secret with the version and staging labelsto modify.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      }),
    ]),
    VersionStage: Type.Intersect([
      SecretVersionStageTypeSchema,
      Type.Any({ description: 'The staging label to add to this version.' }),
    ]),
    RemoveFromVersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({
          description:
            'The ID of the version that the staging label is to be removed from. If the staging label you are trying to attach to one version is already attached to a different version, then you must include this parameter and specify the version that the label is to be removed from. If the label is attached and you either do not specify this parameter, or the version ID does not match, then the operation fails.',
        }),
      ]),
    ),
    MoveToVersionId: Type.Optional(
      Type.Intersect([
        SecretVersionIdTypeSchema,
        Type.Any({
          description:
            '<p>The ID of the version to add the staging label to. To remove a label from a version, then do not specify this parameter.</p> <p>If the staging label is already attached to a different version of the secret, then you must also specify the <code>RemoveFromVersionId</code> parameter. </p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSecretVersionStageRequest' },
)

export type UpdateSecretVersionStageRequest = Static<typeof UpdateSecretVersionStageRequestSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ValidationErrorsEntrySchema = Type.Object(
  {
    CheckName: Type.Optional(
      Type.Intersect([NameTypeSchema, Type.Any({ description: 'Checks the name of the policy.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'Displays error messages if validation encounters problems during validation of the resource policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'ValidationErrorsEntry',
    description: 'Displays errors that occurred during validation of the resource policy.',
  },
)

export type ValidationErrorsEntry = Static<typeof ValidationErrorsEntrySchema>

export const ValidationErrorsTypeSchema = Type.Array(ValidationErrorsEntrySchema, {
  ref: 'ValidationErrorsType',
})

export type ValidationErrorsType = Static<typeof ValidationErrorsTypeSchema>

export const ValidateResourcePolicyResponseSchema = Type.Object(
  {
    PolicyValidationPassed: Type.Optional(
      Type.Intersect([
        BooleanTypeSchema,
        Type.Any({ description: 'True if your policy passes validation, otherwise false.' }),
      ]),
    ),
    ValidationErrors: Type.Optional(
      Type.Intersect([
        ValidationErrorsTypeSchema,
        Type.Any({ description: "Validation errors if your policy didn't pass validation." }),
      ]),
    ),
  },
  {
    ref: 'ValidateResourcePolicyResponse',
    examples: [{ PolicyValidationPassed: true, ValidationErrors: [] }],
  },
)

export type ValidateResourcePolicyResponse = Static<typeof ValidateResourcePolicyResponseSchema>

export const ValidateResourcePolicyRequestSchema = Type.Object(
  {
    SecretId: Type.Optional(
      Type.Intersect([
        SecretIdTypeSchema,
        Type.Any({ description: 'This field is reserved for internal use.' }),
      ]),
    ),
    ResourcePolicy: Type.Intersect([
      NonEmptyResourcePolicyTypeSchema,
      Type.Any({
        description:
          'A JSON-formatted string that contains an Amazon Web Services resource-based policy. The policy in the string identifies who can access or manage this secret and its versions. For example policies, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html">Permissions policy examples</a>.',
      }),
    ]),
  },
  { ref: 'ValidateResourcePolicyRequest' },
)

export type ValidateResourcePolicyRequest = Static<typeof ValidateResourcePolicyRequestSchema>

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
