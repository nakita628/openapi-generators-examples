import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SecretARNTypeSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type SecretARNType = v.InferOutput<typeof SecretARNTypeSchema>

export const SecretNameTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type SecretNameType = v.InferOutput<typeof SecretNameTypeSchema>

export const SecretVersionIdTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(32),
  v.maxCodePoints(64),
)

export type SecretVersionIdType = v.InferOutput<typeof SecretVersionIdTypeSchema>

export const CancelRotateSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret.')),
      ]),
      VersionId: v.intersect([
        SecretVersionIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the version of the secret created during the rotation. This version might not be complete, and should be evaluated for possible deletion. We recommend that you remove the <code>VersionStage</code> value <code>AWSPENDING</code> from this version so that Secrets Manager can delete it. Failing to clean up a cancelled rotation can block you from starting future rotations.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'Name',
      },
    ],
  }),
)

export type CancelRotateSecretResponse = v.InferOutput<typeof CancelRotateSecretResponseSchema>

export const SecretIdTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type SecretIdType = v.InferOutput<typeof SecretIdTypeSchema>

export const CancelRotateSecretRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
})

export type CancelRotateSecretRequest = v.InferOutput<typeof CancelRotateSecretRequestSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const InternalServiceErrorSchema = v.any()

export type InternalServiceError = v.InferOutput<typeof InternalServiceErrorSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const RegionTypeSchema = v.pipe(
  v.string(),
  v.regex(/^([a-z]+-)+\d+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type RegionType = v.InferOutput<typeof RegionTypeSchema>

export const KmsKeyIdTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type KmsKeyIdType = v.InferOutput<typeof KmsKeyIdTypeSchema>

export const StatusTypeSchema = v.picklist(['InSync', 'Failed', 'InProgress'])

export type StatusType = v.InferOutput<typeof StatusTypeSchema>

export const StatusMessageTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type StatusMessageType = v.InferOutput<typeof StatusMessageTypeSchema>

export const LastAccessedDateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastAccessedDateType = v.InferOutput<typeof LastAccessedDateTypeSchema>

export const ReplicationStatusTypeSchema = v.pipe(
  v.partial(
    v.object({
      Region: v.intersect([
        RegionTypeSchema,
        v.pipe(v.any(), v.description('The Region where replication occurs.')),
      ]),
      KmsKeyId: v.intersect([
        KmsKeyIdTypeSchema,
        v.pipe(
          v.any(),
          v.description('Can be an <code>ARN</code>, <code>Key ID</code>, or <code>Alias</code>. '),
        ),
      ]),
      Status: v.intersect([
        StatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status can be <code>InProgress</code>, <code>Failed</code>, or <code>InSync</code>.',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Status message such as "<i>Secret with this name already exists in this region</i>".',
          ),
        ),
      ]),
      LastAccessedDate: v.intersect([
        LastAccessedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the secret was last accessed in the Region. This field is omitted if the secret has never been retrieved in the Region.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A replication object consisting of a <code>RegionReplicationStatus</code> object and includes a Region, KMSKeyId, status, and status message.',
  ),
)

export type ReplicationStatusType = v.InferOutput<typeof ReplicationStatusTypeSchema>

export const ReplicationStatusListTypeSchema = v.array(ReplicationStatusTypeSchema)

export type ReplicationStatusListType = v.InferOutput<typeof ReplicationStatusListTypeSchema>

export const CreateSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ARN of the new secret. The ARN includes the name of the secret followed by six random characters. This ensures that if you create a new secret with the same name as a deleted secret, then users with access to the old secret don't get access to the new secret because the ARNs are different.",
          ),
        ),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the new secret.')),
      ]),
      VersionId: v.intersect([
        SecretVersionIdTypeSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier associated with the version of the new secret.'),
        ),
      ]),
      ReplicationStatus: v.intersect([
        ReplicationStatusListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the replicas of this secret and their status:</p> <ul> <li> <p> <code>Failed</code>, which indicates that the replica was not created.</p> </li> <li> <p> <code>InProgress</code>, which indicates that Secrets Manager is in the process of creating the replica.</p> </li> <li> <p> <code>InSync</code>, which indicates that the replica was created.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987SECRET1',
      },
    ],
  }),
)

export type CreateSecretResponse = v.InferOutput<typeof CreateSecretResponseSchema>

export const NameTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type NameType = v.InferOutput<typeof NameTypeSchema>

export const ClientRequestTokenTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(32),
  v.maxCodePoints(64),
)

export type ClientRequestTokenType = v.InferOutput<typeof ClientRequestTokenTypeSchema>

export const DescriptionTypeSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type DescriptionType = v.InferOutput<typeof DescriptionTypeSchema>

export const SecretBinaryTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))

export type SecretBinaryType = v.InferOutput<typeof SecretBinaryTypeSchema>

export const SecretStringTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))

export type SecretStringType = v.InferOutput<typeof SecretStringTypeSchema>

export const TagKeyTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeyType = v.InferOutput<typeof TagKeyTypeSchema>

export const TagValueTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueType = v.InferOutput<typeof TagValueTypeSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TagKeyTypeSchema,
        v.pipe(v.any(), v.description('The key identifier, or name, of the tag.')),
      ]),
      Value: v.intersect([
        TagValueTypeSchema,
        v.pipe(v.any(), v.description('The string value associated with the key of the tag.')),
      ]),
    }),
  ),
  v.description('A structure that contains information about a tag.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListTypeSchema = v.array(TagSchema)

export type TagListType = v.InferOutput<typeof TagListTypeSchema>

export const ReplicaRegionTypeSchema = v.pipe(
  v.partial(
    v.object({
      Region: v.intersect([
        RegionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Region code. For a list of Region codes, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints">Name and code of Regions</a>.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        KmsKeyIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ARN, key ID, or alias of the KMS key to encrypt the secret. If you don't include this field, Secrets Manager uses <code>aws/secretsmanager</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A custom type that specifies a <code>Region</code> and the <code>KmsKeyId</code> for a replica secret.',
  ),
)

export type ReplicaRegionType = v.InferOutput<typeof ReplicaRegionTypeSchema>

export const AddReplicaRegionListTypeSchema = v.pipe(
  v.array(ReplicaRegionTypeSchema),
  v.minLength(1),
)

export type AddReplicaRegionListType = v.InferOutput<typeof AddReplicaRegionListTypeSchema>

export const BooleanTypeSchema = v.boolean()

export type BooleanType = v.InferOutput<typeof BooleanTypeSchema>

export const CreateSecretRequestSchema = v.object({
  Name: v.intersect([
    NameTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the new secret.</p> <p>The secret name can contain ASCII letters, numbers, and the following characters: /_+=.@-</p> <p>Do not end your secret name with a hyphen followed by six characters. If you do so, you risk confusion and unexpected results when searching for a secret by partial ARN. Secrets Manager automatically adds a hyphen and six random characters after the secret name at the end of the ARN.</p>',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>If you include <code>SecretString</code> or <code>SecretBinary</code>, then Secrets Manager creates an initial version for the secret, and this parameter specifies the unique identifier for the new version. </p> <note> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDKs to call this operation, then you can leave this parameter empty. The CLI or SDK generates a random UUID for you and includes it as the value for this parameter in the request. If you don't use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for the new version and include the value in the request.</p> </note> <p>This value helps ensure idempotency. Secrets Manager uses this value to prevent the accidental creation of duplicate versions if there are failures and retries during a rotation. We recommend that you generate a <a href=\"https://wikipedia.org/wiki/Universally_unique_identifier\">UUID-type</a> value to ensure uniqueness of your versions within the specified secret. </p> <ul> <li> <p>If the <code>ClientRequestToken</code> value isn't already associated with a version of the secret then a new version of the secret is created. </p> </li> <li> <p>If a version with this value already exists and the version <code>SecretString</code> and <code>SecretBinary</code> values are the same as those in the request, then the request is ignored.</p> </li> <li> <p>If a version with this value already exists and that version's <code>SecretString</code> and <code>SecretBinary</code> values are different from those in the request, then the request fails because you cannot modify an existing version. Instead, use <a>PutSecretValue</a> to create a new version.</p> </li> </ul> <p>This value becomes the <code>VersionId</code> of the new version.</p>",
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      DescriptionTypeSchema,
      v.pipe(v.any(), v.description('The description of the secret.')),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The ARN, key ID, or alias of the KMS key that Secrets Manager uses to encrypt the secret value in the secret. An alias is always prefixed by <code>alias/</code>, for example <code>alias/aws/secretsmanager</code>. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/alias-about.html\">About aliases</a>.</p> <p>To use a KMS key in a different account, use the key ARN or the alias ARN.</p> <p>If you don't specify this value, then Secrets Manager uses the key <code>aws/secretsmanager</code>. If that key doesn't yet exist, then Secrets Manager creates it for you automatically the first time it encrypts the secret value.</p> <p>If the secret is in a different Amazon Web Services account from the credentials calling the API, then you can't use <code>aws/secretsmanager</code> to encrypt the secret, and you must create and use a customer managed KMS key. </p>",
        ),
      ),
    ]),
  ),
  SecretBinary: v.optional(
    v.intersect([
      SecretBinaryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The binary data to encrypt and store in the new version of the secret. We recommend that you store your binary data in a file and then pass the contents of the file as a parameter.</p> <p>Either <code>SecretString</code> or <code>SecretBinary</code> must have a value, but not both.</p> <p>This parameter is not available in the Secrets Manager console.</p>',
        ),
      ),
    ]),
  ),
  SecretString: v.optional(
    v.intersect([
      SecretStringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The text data to encrypt and store in this new version of the secret. We recommend you use a JSON structure of key/value pairs for your secret value.</p> <p>Either <code>SecretString</code> or <code>SecretBinary</code> must have a value, but not both.</p> <p>If you create a secret by using the Secrets Manager console then Secrets Manager puts the protected secret text in only the <code>SecretString</code> parameter. The Secrets Manager console stores the information as a JSON structure of key/value pairs that a Lambda rotation function can parse.</p>',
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
          '<p>A list of tags to attach to the secret. Each tag is a key and value pair of strings in a JSON text string, for example:</p> <p> <code>[{"Key":"CostCenter","Value":"12345"},{"Key":"environment","Value":"production"}]</code> </p> <p>Secrets Manager tag key names are case sensitive. A tag with the key "ABC" is a different tag from one with key "abc".</p> <p>If you check tags in permissions policies as part of your security strategy, then adding or removing a tag can change permissions. If the completion of this operation would result in you losing your permissions for this secret, then Secrets Manager blocks the operation and returns an <code>Access Denied</code> error. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#tag-secrets-abac">Control access to secrets using tags</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#auth-and-access_tags2">Limit access to identities with tags that match secrets\' tags</a>.</p> <p>For information about how to format a JSON parameter for the various command line tool environments, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-using-param.html#cli-using-param-json">Using JSON for Parameters</a>. If your command-line tool or SDK requires quotation marks around the parameter, you should use single quotes to avoid confusion with the double quotes required in the JSON text.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per secret: 50</p> </li> <li> <p>Maximum key length: 127 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 255 Unicode characters in UTF-8</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use the <code>aws:</code> prefix in your tag names or values because Amazon Web Services reserves it for Amazon Web Services use. You can\'t edit or delete tag names or values with this prefix. Tags with this prefix do not count against your tags per secret limit.</p> </li> <li> <p>If you use your tagging schema across multiple services and resources, other services might have restrictions on allowed characters. Generally allowed characters: letters, spaces, and numbers representable in UTF-8, plus the following special characters: + - = . _ : / @.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  AddReplicaRegions: v.optional(
    v.intersect([
      AddReplicaRegionListTypeSchema,
      v.pipe(v.any(), v.description('A list of Regions and KMS keys to replicate secrets.')),
    ]),
  ),
  ForceOverwriteReplicaSecret: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to overwrite a secret with the same name in the destination Region. By default, secrets aren't overwritten.",
        ),
      ),
    ]),
  ),
})

export type CreateSecretRequest = v.InferOutput<typeof CreateSecretRequestSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const EncryptionFailureSchema = v.any()

export type EncryptionFailure = v.InferOutput<typeof EncryptionFailureSchema>

export const ResourceExistsExceptionSchema = v.any()

export type ResourceExistsException = v.InferOutput<typeof ResourceExistsExceptionSchema>

export const MalformedPolicyDocumentExceptionSchema = v.any()

export type MalformedPolicyDocumentException = v.InferOutput<
  typeof MalformedPolicyDocumentExceptionSchema
>

export const PreconditionNotMetExceptionSchema = v.any()

export type PreconditionNotMetException = v.InferOutput<typeof PreconditionNotMetExceptionSchema>

export const DecryptionFailureSchema = v.any()

export type DecryptionFailure = v.InferOutput<typeof DecryptionFailureSchema>

export const DeleteResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the secret that the resource-based policy was deleted for.'),
        ),
      ]),
      Name: v.intersect([
        NameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The name of the secret that the resource-based policy was deleted for.'),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  }),
)

export type DeleteResourcePolicyResponse = v.InferOutput<typeof DeleteResourcePolicyResponseSchema>

export const DeleteResourcePolicyRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret to delete the attached resource-based policy for.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
})

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const DeletionDateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DeletionDateType = v.InferOutput<typeof DeletionDateTypeSchema>

export const DeleteSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret.')),
      ]),
      DeletionDate: v.intersect([
        DeletionDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time after which this secret Secrets Manager can permanently delete this secret, and it can no longer be restored. This value is the date and time of the delete request plus the number of days in <code>RecoveryWindowInDays</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        DeletionDate: '1524085349.095',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  }),
)

export type DeleteSecretResponse = v.InferOutput<typeof DeleteSecretResponseSchema>

export const RecoveryWindowInDaysTypeSchema = v.pipe(v.number(), v.integer())

export type RecoveryWindowInDaysType = v.InferOutput<typeof RecoveryWindowInDaysTypeSchema>

export const DeleteSecretRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret to delete.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
  RecoveryWindowInDays: v.optional(
    v.intersect([
      RecoveryWindowInDaysTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of days from 7 to 30 that Secrets Manager waits before permanently deleting the secret. You can't use both this parameter and <code>ForceDeleteWithoutRecovery</code> in the same call. If you don't use either, then by default Secrets Manager uses a 30 day recovery window.",
        ),
      ),
    ]),
  ),
  ForceDeleteWithoutRecovery: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies whether to delete the secret without any recovery window. You can't use both this parameter and <code>RecoveryWindowInDays</code> in the same call. If you don't use either, then by default Secrets Manager uses a 30 day recovery window.</p> <p>Secrets Manager performs the actual deletion with an asynchronous background process, so there might be a short delay before the secret is permanently deleted. If you delete a secret and then immediately create a secret with the same name, use appropriate back off and retry logic.</p> <p>If you forcibly delete an already deleted or nonexistent secret, the operation does not return <code>ResourceNotFoundException</code>.</p> <important> <p>Use this parameter with caution. This parameter causes the operation to skip the normal recovery window before the permanent deletion that Secrets Manager would normally impose with the <code>RecoveryWindowInDays</code> parameter. If you delete a secret with the <code>ForceDeleteWithoutRecovery</code> parameter, then you have no opportunity to recover the secret. You lose the secret permanently.</p> </important>",
        ),
      ),
    ]),
  ),
})

export type DeleteSecretRequest = v.InferOutput<typeof DeleteSecretRequestSchema>

export const RotationEnabledTypeSchema = v.boolean()

export type RotationEnabledType = v.InferOutput<typeof RotationEnabledTypeSchema>

export const RotationLambdaARNTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type RotationLambdaARNType = v.InferOutput<typeof RotationLambdaARNTypeSchema>

export const AutomaticallyRotateAfterDaysTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type AutomaticallyRotateAfterDaysType = v.InferOutput<
  typeof AutomaticallyRotateAfterDaysTypeSchema
>

export const DurationTypeSchema = v.pipe(
  v.string(),
  v.regex(/[0-9h]+/),
  v.minCodePoints(2),
  v.maxCodePoints(3),
)

export type DurationType = v.InferOutput<typeof DurationTypeSchema>

export const ScheduleExpressionTypeSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z\(\)#\?\*\-\/, ]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ScheduleExpressionType = v.InferOutput<typeof ScheduleExpressionTypeSchema>

export const RotationRulesTypeSchema = v.pipe(
  v.partial(
    v.object({
      AutomaticallyAfterDays: v.intersect([
        AutomaticallyRotateAfterDaysTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days between rotations of the secret. You can use this value to check that your secret meets your compliance guidelines for how often secrets must be rotated. If you use this field to set the rotation schedule, Secrets Manager calculates the next rotation date based on the previous rotation. Manually updating the secret value by calling <code>PutSecretValue</code> or <code>UpdateSecret</code> is considered a valid rotation.</p> <p>In <code>DescribeSecret</code> and <code>ListSecrets</code>, this value is calculated from the rotation schedule after every successful rotation. In <code>RotateSecret</code>, you can set the rotation schedule in <code>RotationRules</code> with <code>AutomaticallyAfterDays</code> or <code>ScheduleExpression</code>, but not both. To set a rotation schedule in hours, use <code>ScheduleExpression</code>.</p>',
          ),
        ),
      ]),
      Duration: v.intersect([
        DurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of the rotation window in hours, for example <code>3h</code> for a three hour window. Secrets Manager rotates your secret at any time during this window. The window must not extend into the next rotation window or the next UTC day. The window starts according to the <code>ScheduleExpression</code>. If you don\'t specify a <code>Duration</code>, for a <code>ScheduleExpression</code> in hours, the window automatically closes after one hour. For a <code>ScheduleExpression</code> in days, the window automatically closes at the end of the UTC day. For more information, including examples, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html">Schedule expressions in Secrets Manager rotation</a> in the <i>Secrets Manager Users Guide</i>.',
          ),
        ),
      ]),
      ScheduleExpression: v.intersect([
        ScheduleExpressionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A <code>cron()</code> or <code>rate()</code> expression that defines the schedule for rotating your secret. Secrets Manager rotation schedules use UTC time zone. Secrets Manager rotates your secret any time during a rotation window.</p> <p>Secrets Manager <code>rate()</code> expressions represent the interval in hours or days that you want to rotate your secret, for example <code>rate(12 hours)</code> or <code>rate(10 days)</code>. You can rotate a secret as often as every four hours. If you use a <code>rate()</code> expression, the rotation window starts at midnight. For a rate in hours, the default rotation window closes after one hour. For a rate in days, the default rotation window closes at the end of the day. You can set the <code>Duration</code> to change the rotation window. The rotation window must not extend into the next UTC day or into the next rotation window.</p> <p>You can use a <code>cron()</code> expression to create a rotation schedule that is more detailed than a rotation interval. For more information, including examples, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html">Schedule expressions in Secrets Manager rotation</a> in the <i>Secrets Manager Users Guide</i>. For a cron expression that represents a schedule in hours, the default rotation window closes after one hour. For a cron expression that represents a schedule in days, the default rotation window closes at the end of the day. You can set the <code>Duration</code> to change the rotation window. The rotation window must not extend into the next UTC day or into the next rotation window.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A structure that defines the rotation configuration for the secret.'),
)

export type RotationRulesType = v.InferOutput<typeof RotationRulesTypeSchema>

export const LastRotatedDateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastRotatedDateType = v.InferOutput<typeof LastRotatedDateTypeSchema>

export const LastChangedDateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastChangedDateType = v.InferOutput<typeof LastChangedDateTypeSchema>

export const DeletedDateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DeletedDateType = v.InferOutput<typeof DeletedDateTypeSchema>

export const NextRotationDateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type NextRotationDateType = v.InferOutput<typeof NextRotationDateTypeSchema>

export const SecretVersionStageTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SecretVersionStageType = v.InferOutput<typeof SecretVersionStageTypeSchema>

export const SecretVersionStagesTypeSchema = v.pipe(
  v.array(SecretVersionStageTypeSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type SecretVersionStagesType = v.InferOutput<typeof SecretVersionStagesTypeSchema>

export const SecretVersionsToStagesMapTypeSchema = v.record(
  v.string(),
  SecretVersionStagesTypeSchema,
)

export type SecretVersionsToStagesMapType = v.InferOutput<
  typeof SecretVersionsToStagesMapTypeSchema
>

export const OwningServiceTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type OwningServiceType = v.InferOutput<typeof OwningServiceTypeSchema>

export const TimestampTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampType = v.InferOutput<typeof TimestampTypeSchema>

export const DescribeSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret.')),
      ]),
      Description: v.intersect([
        DescriptionTypeSchema,
        v.pipe(v.any(), v.description('The description of the secret.')),
      ]),
      KmsKeyId: v.intersect([
        KmsKeyIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key ID or alias ARN of the KMS key that Secrets Manager uses to encrypt the secret value. If the secret is encrypted with the Amazon Web Services managed key <code>aws/secretsmanager</code>, this field is omitted. Secrets created using the console use an KMS key ID.',
          ),
        ),
      ]),
      RotationEnabled: v.intersect([
        RotationEnabledTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether automatic rotation is turned on for this secret.</p> <p>To turn on rotation, use <a>RotateSecret</a>. To turn off rotation, use <a>CancelRotateSecret</a>.</p>',
          ),
        ),
      ]),
      RotationLambdaARN: v.intersect([
        RotationLambdaARNTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Lambda function that Secrets Manager invokes to rotate the secret. ',
          ),
        ),
      ]),
      RotationRules: v.intersect([
        RotationRulesTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rotation schedule and Lambda function for this secret. If the secret previously had rotation turned on, but it is now turned off, this field shows the previous rotation schedule and rotation function. If the secret never had rotation turned on, this field is omitted.',
          ),
        ),
      ]),
      LastRotatedDate: v.intersect([
        LastRotatedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The last date and time that Secrets Manager rotated the secret. If the secret isn't configured for rotation, Secrets Manager returns null.",
          ),
        ),
      ]),
      LastChangedDate: v.intersect([
        LastChangedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The last date and time that this secret was modified in any way.'),
        ),
      ]),
      LastAccessedDate: v.intersect([
        LastAccessedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the secret was last accessed in the Region. This field is omitted if the secret has never been retrieved in the Region.',
          ),
        ),
      ]),
      DeletedDate: v.intersect([
        DeletedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date the secret is scheduled for deletion. If it is not scheduled for deletion, this field is omitted. When you delete a secret, Secrets Manager requires a recovery window of at least 7 days before deleting the secret. Some time after the deleted date, Secrets Manager deletes the secret, including all of its versions.</p> <p>If a secret is scheduled for deletion, then its details, including the encrypted secret value, is not accessible. To cancel a scheduled deletion and restore access to the secret, use <a>RestoreSecret</a>.</p>',
          ),
        ),
      ]),
      NextRotationDate: v.intersect([
        NextRotationDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The next rotation is scheduled to occur on or before this date. If the secret isn't configured for rotation, Secrets Manager returns null.",
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of tags attached to the secret. To add tags to a secret, use <a>TagResource</a>. To remove tags, use <a>UntagResource</a>.',
          ),
        ),
      ]),
      VersionIdsToStages: v.intersect([
        SecretVersionsToStagesMapTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the versions of the secret that have staging labels attached. Versions that don\'t have staging labels are considered deprecated and Secrets Manager can delete them.</p> <p>Secrets Manager uses staging labels to indicate the status of a secret version during rotation. The three staging labels for rotation are: </p> <ul> <li> <p> <code>AWSCURRENT</code>, which indicates the current version of the secret.</p> </li> <li> <p> <code>AWSPENDING</code>, which indicates the version of the secret that contains new secret information that will become the next current version when rotation finishes.</p> <p>During rotation, Secrets Manager creates an <code>AWSPENDING</code> version ID before creating the new secret version. To check if a secret version exists, call <a>GetSecretValue</a>.</p> </li> <li> <p> <code>AWSPREVIOUS</code>, which indicates the previous current version of the secret. You can use this as the <i>last known good</i> version.</p> </li> </ul> <p>For more information about rotation and staging labels, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_how.html">How rotation works</a>.</p>',
          ),
        ),
      ]),
      OwningService: v.intersect([
        OwningServiceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the service that created this secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/service-linked-secrets.html">Secrets managed by other Amazon Web Services services</a>.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The date the secret was created.')),
      ]),
      PrimaryRegion: v.intersect([
        RegionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Region the secret is in. If a secret is replicated to other Regions, the replicas are listed in <code>ReplicationStatus</code>. ',
          ),
        ),
      ]),
      ReplicationStatus: v.intersect([
        ReplicationStatusListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the replicas of this secret and their status: </p> <ul> <li> <p> <code>Failed</code>, which indicates that the replica was not created.</p> </li> <li> <p> <code>InProgress</code>, which indicates that Secrets Manager is in the process of creating the replica.</p> </li> <li> <p> <code>InSync</code>, which indicates that the replica was created.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeSecretResponse = v.InferOutput<typeof DescribeSecretResponseSchema>

export const DescribeSecretRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret. </p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
})

export type DescribeSecretRequest = v.InferOutput<typeof DescribeSecretRequestSchema>

export const RandomPasswordTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(4096),
)

export type RandomPasswordType = v.InferOutput<typeof RandomPasswordTypeSchema>

export const GetRandomPasswordResponseSchema = v.pipe(
  v.partial(
    v.object({
      RandomPassword: v.intersect([
        RandomPasswordTypeSchema,
        v.pipe(v.any(), v.description('A string with the password.')),
      ]),
    }),
  ),
  v.metadata({ examples: [{ RandomPassword: 'EXAMPLE-PASSWORD' }] }),
)

export type GetRandomPasswordResponse = v.InferOutput<typeof GetRandomPasswordResponseSchema>

export const PasswordLengthTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(4096),
)

export type PasswordLengthType = v.InferOutput<typeof PasswordLengthTypeSchema>

export const ExcludeCharactersTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(4096),
)

export type ExcludeCharactersType = v.InferOutput<typeof ExcludeCharactersTypeSchema>

export const ExcludeNumbersTypeSchema = v.boolean()

export type ExcludeNumbersType = v.InferOutput<typeof ExcludeNumbersTypeSchema>

export const ExcludePunctuationTypeSchema = v.boolean()

export type ExcludePunctuationType = v.InferOutput<typeof ExcludePunctuationTypeSchema>

export const ExcludeUppercaseTypeSchema = v.boolean()

export type ExcludeUppercaseType = v.InferOutput<typeof ExcludeUppercaseTypeSchema>

export const ExcludeLowercaseTypeSchema = v.boolean()

export type ExcludeLowercaseType = v.InferOutput<typeof ExcludeLowercaseTypeSchema>

export const IncludeSpaceTypeSchema = v.boolean()

export type IncludeSpaceType = v.InferOutput<typeof IncludeSpaceTypeSchema>

export const RequireEachIncludedTypeTypeSchema = v.boolean()

export type RequireEachIncludedTypeType = v.InferOutput<typeof RequireEachIncludedTypeTypeSchema>

export const GetRandomPasswordRequestSchema = v.partial(
  v.object({
    PasswordLength: v.intersect([
      PasswordLengthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The length of the password. If you don't include this parameter, the default length is 32 characters.",
        ),
      ),
    ]),
    ExcludeCharacters: v.intersect([
      ExcludeCharactersTypeSchema,
      v.pipe(
        v.any(),
        v.description("A string of the characters that you don't want in the password."),
      ),
    ]),
    ExcludeNumbers: v.intersect([
      ExcludeNumbersTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to exclude numbers from the password. If you don't include this switch, the password can contain numbers.",
        ),
      ),
    ]),
    ExcludePunctuation: v.intersect([
      ExcludePunctuationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to exclude the following punctuation characters from the password: <code>! \" # $ % &amp; ' ( ) * + , - . / : ; &lt; = &gt; ? @ [ \\ ] ^ _ ` { | } ~</code>. If you don't include this switch, the password can contain punctuation.",
        ),
      ),
    ]),
    ExcludeUppercase: v.intersect([
      ExcludeUppercaseTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to exclude uppercase letters from the password. If you don't include this switch, the password can contain uppercase letters.",
        ),
      ),
    ]),
    ExcludeLowercase: v.intersect([
      ExcludeLowercaseTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to exclude lowercase letters from the password. If you don't include this switch, the password can contain lowercase letters.",
        ),
      ),
    ]),
    IncludeSpace: v.intersect([
      IncludeSpaceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether to include the space character. If you include this switch, the password can contain space characters.',
        ),
      ),
    ]),
    RequireEachIncludedType: v.intersect([
      RequireEachIncludedTypeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to include at least one upper and lowercase letter, one number, and one punctuation. If you don't include this switch, the password contains at least one of every character type.",
        ),
      ),
    ]),
  }),
)

export type GetRandomPasswordRequest = v.InferOutput<typeof GetRandomPasswordRequestSchema>

export const NonEmptyResourcePolicyTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(20480),
)

export type NonEmptyResourcePolicyType = v.InferOutput<typeof NonEmptyResourcePolicyTypeSchema>

export const GetResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the secret that the resource-based policy was retrieved for.'),
        ),
      ]),
      Name: v.intersect([
        NameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The name of the secret that the resource-based policy was retrieved for.'),
        ),
      ]),
      ResourcePolicy: v.intersect([
        NonEmptyResourcePolicyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON-formatted string that contains the permissions policy attached to the secret. For more information about permissions policies, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control for Secrets Manager</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        ResourcePolicy:
          '{\n"Version":"2012-10-17",\n"Statement":[{\n"Effect":"Allow",\n"Principal":{\n"AWS":"arn:aws:iam::123456789012:root"\n},\n"Action":"secretsmanager:GetSecretValue",\n"Resource":"*"\n}]\n}',
      },
    ],
  }),
)

export type GetResourcePolicyResponse = v.InferOutput<typeof GetResourcePolicyResponseSchema>

export const GetResourcePolicyRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret to retrieve the attached resource-based policy for.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
})

export type GetResourcePolicyRequest = v.InferOutput<typeof GetResourcePolicyRequestSchema>

export const CreatedDateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedDateType = v.InferOutput<typeof CreatedDateTypeSchema>

export const GetSecretValueResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The friendly name of the secret.')),
      ]),
      VersionId: v.intersect([
        SecretVersionIdTypeSchema,
        v.pipe(v.any(), v.description('The unique identifier of this version of the secret.')),
      ]),
      SecretBinary: v.intersect([
        SecretBinaryTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The decrypted secret value, if the secret value was originally provided as binary data in the form of a byte array. The response parameter represents the binary data as a <a href="https://tools.ietf.org/html/rfc4648#section-4">base64-encoded</a> string.</p> <p>If the secret was created by using the Secrets Manager console, or if the secret value was originally provided as a string, then this field is omitted. The secret value appears in <code>SecretString</code> instead.</p>',
          ),
        ),
      ]),
      SecretString: v.intersect([
        SecretStringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The decrypted secret value, if the secret value was originally provided as a string or through the Secrets Manager console.</p> <p>If this secret was created by using the console, then Secrets Manager stores the information as a JSON structure of key/value pairs. </p>',
          ),
        ),
      ]),
      VersionStages: v.intersect([
        SecretVersionStagesTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of all of the staging labels currently attached to this version of the secret.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        CreatedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The date and time that this version of the secret was created. If you don't specify which version in <code>VersionId</code> or <code>VersionStage</code>, then Secrets Manager uses the <code>AWSCURRENT</code> version.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetSecretValueResponse = v.InferOutput<typeof GetSecretValueResponseSchema>

export const GetSecretValueRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret to retrieve.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
  VersionId: v.optional(
    v.intersect([
      SecretVersionIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier of the version of the secret to retrieve. If you include both this parameter and <code>VersionStage</code>, the two parameters must refer to the same secret version. If you don\'t specify either a <code>VersionStage</code> or <code>VersionId</code>, then Secrets Manager returns the <code>AWSCURRENT</code> version.</p> <p>This value is typically a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID-type</a> value with 32 hexadecimal digits.</p>',
        ),
      ),
    ]),
  ),
  VersionStage: v.optional(
    v.intersect([
      SecretVersionStageTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The staging label of the version of the secret to retrieve. </p> <p>Secrets Manager uses staging labels to keep track of different versions during the rotation process. If you include both this parameter and <code>VersionId</code>, the two parameters must refer to the same secret version. If you don't specify either a <code>VersionStage</code> or <code>VersionId</code>, Secrets Manager returns the <code>AWSCURRENT</code> version.</p>",
        ),
      ),
    ]),
  ),
})

export type GetSecretValueRequest = v.InferOutput<typeof GetSecretValueRequestSchema>

export const KmsKeyIdListTypeSchema = v.array(KmsKeyIdTypeSchema)

export type KmsKeyIdListType = v.InferOutput<typeof KmsKeyIdListTypeSchema>

export const SecretVersionsListEntrySchema = v.pipe(
  v.partial(
    v.object({
      VersionId: v.intersect([
        SecretVersionIdTypeSchema,
        v.pipe(
          v.any(),
          v.description('The unique version identifier of this version of the secret.'),
        ),
      ]),
      VersionStages: v.intersect([
        SecretVersionStagesTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of staging labels that are currently associated with this version of the secret.',
          ),
        ),
      ]),
      LastAccessedDate: v.intersect([
        LastAccessedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that this version of the secret was last accessed. Note that the resolution of this field is at the date level and does not include the time.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        CreatedDateTypeSchema,
        v.pipe(v.any(), v.description('The date and time this version of the secret was created.')),
      ]),
      KmsKeyIds: v.intersect([
        KmsKeyIdListTypeSchema,
        v.pipe(v.any(), v.description('The KMS keys used to encrypt the secret version.')),
      ]),
    }),
  ),
  v.description('A structure that contains information about one version of a secret.'),
)

export type SecretVersionsListEntry = v.InferOutput<typeof SecretVersionsListEntrySchema>

export const SecretVersionsListTypeSchema = v.array(SecretVersionsListEntrySchema)

export type SecretVersionsListType = v.InferOutput<typeof SecretVersionsListTypeSchema>

export const NextTokenTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type NextTokenType = v.InferOutput<typeof NextTokenTypeSchema>

export const ListSecretVersionIdsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Versions: v.intersect([
        SecretVersionsListTypeSchema,
        v.pipe(v.any(), v.description('A list of the versions of the secret.')),
      ]),
      NextToken: v.intersect([
        NextTokenTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Secrets Manager includes this value if there's more output available than what is included in the current response. This can occur even when the response includes no values at all, such as when you ask for a filtered view of a long list. To get the next results, call <code>ListSecretVersionIds</code> again with this value. ",
          ),
        ),
      ]),
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListSecretVersionIdsResponse = v.InferOutput<typeof ListSecretVersionIdsResponseSchema>

export const MaxResultsTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResultsType = v.InferOutput<typeof MaxResultsTypeSchema>

export const ListSecretVersionIdsRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret whose versions you want to list.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of results to include in the response.</p> <p>If there are more results available, in the response, Secrets Manager includes <code>NextToken</code>. To get the next results, call <code>ListSecretVersionIds</code> again with the value from <code>NextToken</code>. </p>',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where the output should continue from, if a previous call did not show all results. To get the next results, call <code>ListSecretVersionIds</code> again with this value.',
        ),
      ),
    ]),
  ),
  IncludeDeprecated: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to include versions of secrets that don't have any staging labels attached to them. Versions without staging labels are considered deprecated and are subject to deletion by Secrets Manager. By default, versions without staging labels aren't included.",
        ),
      ),
    ]),
  ),
})

export type ListSecretVersionIdsRequest = v.InferOutput<typeof ListSecretVersionIdsRequestSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const SecretListEntrySchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the secret.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The friendly name of the secret. You can use forward slashes in the name to represent a path hierarchy. For example, <code>/prod/databases/dbserver1</code> could represent the secret for a server named <code>dbserver1</code> in the folder <code>databases</code> in the folder <code>prod</code>. ',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionTypeSchema,
        v.pipe(v.any(), v.description('The user-provided description of the secret.')),
      ]),
      KmsKeyId: v.intersect([
        KmsKeyIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the KMS key that Secrets Manager uses to encrypt the secret value. If the secret is encrypted with the Amazon Web Services managed key <code>aws/secretsmanager</code>, this field is omitted.',
          ),
        ),
      ]),
      RotationEnabled: v.intersect([
        RotationEnabledTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether automatic, scheduled rotation is enabled for this secret.',
          ),
        ),
      ]),
      RotationLambdaARN: v.intersect([
        RotationLambdaARNTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of an Amazon Web Services Lambda function invoked by Secrets Manager to rotate and expire the secret either automatically per the schedule or manually by a call to <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_RotateSecret.html"> <code>RotateSecret</code> </a>.',
          ),
        ),
      ]),
      RotationRules: v.intersect([
        RotationRulesTypeSchema,
        v.pipe(
          v.any(),
          v.description('A structure that defines the rotation configuration for the secret.'),
        ),
      ]),
      LastRotatedDate: v.intersect([
        LastRotatedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The most recent date and time that the Secrets Manager rotation process was successfully completed. This value is null if the secret hasn't ever rotated.",
          ),
        ),
      ]),
      LastChangedDate: v.intersect([
        LastChangedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The last date and time that this secret was modified in any way.'),
        ),
      ]),
      LastAccessedDate: v.intersect([
        LastAccessedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the secret was last accessed in the Region. This field is omitted if the secret has never been retrieved in the Region.',
          ),
        ),
      ]),
      DeletedDate: v.intersect([
        DeletedDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time the deletion of the secret occurred. Not present on active secrets. The secret can be recovered until the number of days in the recovery window has passed, as specified in the <code>RecoveryWindowInDays</code> parameter of the <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DeleteSecret.html"> <code>DeleteSecret</code> </a> operation.',
          ),
        ),
      ]),
      NextRotationDate: v.intersect([
        NextRotationDateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The next rotation is scheduled to occur on or before this date. If the secret isn't configured for rotation, Secrets Manager returns null.",
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of user-defined tags associated with the secret. To add tags to a secret, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_TagResource.html"> <code>TagResource</code> </a>. To remove tags, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_UntagResource.html"> <code>UntagResource</code> </a>.',
          ),
        ),
      ]),
      SecretVersionsToStages: v.intersect([
        SecretVersionsToStagesMapTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of all of the currently assigned <code>SecretVersionStage</code> staging labels and the <code>SecretVersionId</code> attached to each one. Staging labels are used to keep track of the different versions during the rotation process.</p> <note> <p>A version that does not have any <code>SecretVersionStage</code> is considered deprecated and subject to deletion. Such versions are not included in this list.</p> </note>',
          ),
        ),
      ]),
      OwningService: v.intersect([
        OwningServiceTypeSchema,
        v.pipe(v.any(), v.description('Returns the name of the service that created the secret.')),
      ]),
      CreatedDate: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The date and time when a secret was created.')),
      ]),
      PrimaryRegion: v.intersect([
        RegionTypeSchema,
        v.pipe(v.any(), v.description('The Region where Secrets Manager originated the secret.')),
      ]),
    }),
  ),
  v.description(
    'A structure that contains the details about a secret. It does not include the encrypted <code>SecretString</code> and <code>SecretBinary</code> values. To get those values, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html">GetSecretValue</a> .',
  ),
)

export type SecretListEntry = v.InferOutput<typeof SecretListEntrySchema>

export const SecretListTypeSchema = v.array(SecretListEntrySchema)

export type SecretListType = v.InferOutput<typeof SecretListTypeSchema>

export const ListSecretsResponseSchema = v.pipe(
  v.partial(
    v.object({
      SecretList: v.intersect([
        SecretListTypeSchema,
        v.pipe(v.any(), v.description('A list of the secrets in the account.')),
      ]),
      NextToken: v.intersect([
        NextTokenTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Secrets Manager includes this value if there's more output available than what is included in the current response. This can occur even when the response includes no values at all, such as when you ask for a filtered view of a long list. To get the next results, call <code>ListSecrets</code> again with this value.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListSecretsResponse = v.InferOutput<typeof ListSecretsResponseSchema>

export const FilterNameStringTypeSchema = v.picklist([
  'description',
  'name',
  'tag-key',
  'tag-value',
  'primary-region',
  'owning-service',
  'all',
])

export type FilterNameStringType = v.InferOutput<typeof FilterNameStringTypeSchema>

export const FilterValueStringTypeSchema = v.pipe(
  v.string(),
  v.regex(/^\!?[a-zA-Z0-9 :_@\/\+\=\.\-\!]*$/),
  v.maxCodePoints(512),
)

export type FilterValueStringType = v.InferOutput<typeof FilterValueStringTypeSchema>

export const FilterValuesStringListSchema = v.pipe(
  v.array(FilterValueStringTypeSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type FilterValuesStringList = v.InferOutput<typeof FilterValuesStringListSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        FilterNameStringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The following are keys you can use:</p> <ul> <li> <p> <b>description</b>: Prefix match, not case-sensitive.</p> </li> <li> <p> <b>name</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>tag-key</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>tag-value</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>primary-region</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>owning-service</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>all</b>: Breaks the filter value string into words and then searches all attributes for matches. Not case-sensitive.</p> </li> </ul>',
          ),
        ),
      ]),
      Values: v.intersect([
        FilterValuesStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The keyword to filter for.</p> <p>You can prefix your search value with an exclamation mark (<code>!</code>) in order to perform negation filters. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Allows you to add filters when you use the search function in Secrets Manager. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_search-secret.html">Find secrets in Secrets Manager</a>.',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersListTypeSchema = v.pipe(v.array(FilterSchema), v.maxLength(10))

export type FiltersListType = v.InferOutput<typeof FiltersListTypeSchema>

export const SortOrderTypeSchema = v.picklist(['asc', 'desc'])

export type SortOrderType = v.InferOutput<typeof SortOrderTypeSchema>

export const ListSecretsRequestSchema = v.partial(
  v.object({
    IncludePlannedDeletion: v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to include secrets scheduled for deletion. By default, secrets scheduled for deletion aren't included.",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of results to include in the response.</p> <p>If there are more results available, in the response, Secrets Manager includes <code>NextToken</code>. To get the next results, call <code>ListSecrets</code> again with the value from <code>NextToken</code>.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where the output should continue from, if a previous call did not show all results. To get the next results, call <code>ListSecrets</code> again with this value.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersListTypeSchema,
      v.pipe(v.any(), v.description('The filters to apply to the list of secrets.')),
    ]),
    SortOrder: v.intersect([
      SortOrderTypeSchema,
      v.pipe(v.any(), v.description('Secrets are listed by <code>CreatedDate</code>. ')),
    ]),
  }),
)

export type ListSecretsRequest = v.InferOutput<typeof ListSecretsRequestSchema>

export const PutResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret.')),
      ]),
      Name: v.intersect([
        NameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret to attach the resource-based policy.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
  ResourcePolicy: v.intersect([
    NonEmptyResourcePolicyTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A JSON-formatted string for an Amazon Web Services resource-based policy. For example policies, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html">Permissions policy examples</a>.',
      ),
    ),
  ]),
  BlockPublicPolicy: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to block resource-based policies that allow broad access to the secret, for example those that use a wildcard for the principal. By default, public policies aren't blocked.",
        ),
      ),
    ]),
  ),
})

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const PublicPolicyExceptionSchema = v.any()

export type PublicPolicyException = v.InferOutput<typeof PublicPolicyExceptionSchema>

export const PutSecretValueResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret.')),
      ]),
      VersionId: v.intersect([
        SecretVersionIdTypeSchema,
        v.pipe(v.any(), v.description('The unique identifier of the version of the secret.')),
      ]),
      VersionStages: v.intersect([
        SecretVersionStagesTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of staging labels that are currently attached to this version of the secret. Secrets Manager uses staging labels to track a version as it progresses through the secret rotation process.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        VersionId: 'EXAMPLE2-90ab-cdef-fedc-ba987EXAMPLE',
        VersionStages: ['AWSCURRENT'],
      },
    ],
  }),
)

export type PutSecretValueResponse = v.InferOutput<typeof PutSecretValueResponseSchema>

export const PutSecretValueRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret to add a new version to.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p> <p>If the secret doesn\'t already exist, use <code>CreateSecret</code> instead.</p>',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A unique identifier for the new version of the secret. </p> <note> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDKs to call this operation, then you can leave this parameter empty because they generate a random UUID for you. If you don't use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for new versions and include that value in the request. </p> </note> <p>This value helps ensure idempotency. Secrets Manager uses this value to prevent the accidental creation of duplicate versions if there are failures and retries during the Lambda rotation function processing. We recommend that you generate a <a href=\"https://wikipedia.org/wiki/Universally_unique_identifier\">UUID-type</a> value to ensure uniqueness within the specified secret. </p> <ul> <li> <p>If the <code>ClientRequestToken</code> value isn't already associated with a version of the secret then a new version of the secret is created. </p> </li> <li> <p>If a version with this value already exists and that version's <code>SecretString</code> or <code>SecretBinary</code> values are the same as those in the request then the request is ignored. The operation is idempotent. </p> </li> <li> <p>If a version with this value already exists and the version of the <code>SecretString</code> and <code>SecretBinary</code> values are different from those in the request, then the request fails because you can't modify a secret version. You can only create new versions to store new secret values.</p> </li> </ul> <p>This value becomes the <code>VersionId</code> of the new version.</p>",
        ),
      ),
    ]),
  ),
  SecretBinary: v.optional(
    v.intersect([
      SecretBinaryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The binary data to encrypt and store in the new version of the secret. To use this parameter in the command-line tools, we recommend that you store your binary data in a file and then pass the contents of the file as a parameter. </p> <p>You must include <code>SecretBinary</code> or <code>SecretString</code>, but not both.</p> <p>You can't access this value from the Secrets Manager console.</p>",
        ),
      ),
    ]),
  ),
  SecretString: v.optional(
    v.intersect([
      SecretStringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The text to encrypt and store in the new version of the secret. </p> <p>You must include <code>SecretBinary</code> or <code>SecretString</code>, but not both.</p> <p>We recommend you create the secret string as JSON key/value pairs, as shown in the example.</p>',
        ),
      ),
    ]),
  ),
  VersionStages: v.optional(
    v.intersect([
      SecretVersionStagesTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of staging labels to attach to this version of the secret. Secrets Manager uses staging labels to track versions of a secret through the rotation process.</p> <p>If you specify a staging label that's already associated with a different version of the same secret, then Secrets Manager removes the label from the other version and attaches it to this version. If you specify <code>AWSCURRENT</code>, and it is already attached to another version, then Secrets Manager also moves the staging label <code>AWSPREVIOUS</code> to the version that <code>AWSCURRENT</code> was removed from.</p> <p>If you don't include <code>VersionStages</code>, then Secrets Manager automatically moves the staging label <code>AWSCURRENT</code> to this version.</p>",
        ),
      ),
    ]),
  ),
})

export type PutSecretValueRequest = v.InferOutput<typeof PutSecretValueRequestSchema>

export const RemoveRegionsFromReplicationResponseSchema = v.partial(
  v.object({
    ARN: v.intersect([
      SecretARNTypeSchema,
      v.pipe(v.any(), v.description('The ARN of the primary secret.')),
    ]),
    ReplicationStatus: v.intersect([
      ReplicationStatusListTypeSchema,
      v.pipe(
        v.any(),
        v.description('The status of replicas for this secret after you remove Regions.'),
      ),
    ]),
  }),
)

export type RemoveRegionsFromReplicationResponse = v.InferOutput<
  typeof RemoveRegionsFromReplicationResponseSchema
>

export const RemoveReplicaRegionListTypeSchema = v.pipe(v.array(RegionTypeSchema), v.minLength(1))

export type RemoveReplicaRegionListType = v.InferOutput<typeof RemoveReplicaRegionListTypeSchema>

export const RemoveRegionsFromReplicationRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(v.any(), v.description('The ARN or name of the secret.')),
  ]),
  RemoveReplicaRegions: v.intersect([
    RemoveReplicaRegionListTypeSchema,
    v.pipe(v.any(), v.description('The Regions of the replicas to remove.')),
  ]),
})

export type RemoveRegionsFromReplicationRequest = v.InferOutput<
  typeof RemoveRegionsFromReplicationRequestSchema
>

export const ReplicateSecretToRegionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the primary secret.')),
      ]),
      ReplicationStatus: v.intersect([
        ReplicationStatusListTypeSchema,
        v.pipe(v.any(), v.description('The status of replication.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestSecret-1a2b3c',
        ReplicationStatus: [
          { KmsKeyId: 'alias/aws/secretsmanager', Region: 'eu-west-3', Status: 'InProgress' },
        ],
      },
    ],
  }),
)

export type ReplicateSecretToRegionsResponse = v.InferOutput<
  typeof ReplicateSecretToRegionsResponseSchema
>

export const ReplicateSecretToRegionsRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(v.any(), v.description('The ARN or name of the secret to replicate.')),
  ]),
  AddReplicaRegions: v.intersect([
    AddReplicaRegionListTypeSchema,
    v.pipe(v.any(), v.description('A list of Regions in which to replicate the secret.')),
  ]),
  ForceOverwriteReplicaSecret: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to overwrite a secret with the same name in the destination Region. By default, secrets aren't overwritten.",
        ),
      ),
    ]),
  ),
})

export type ReplicateSecretToRegionsRequest = v.InferOutput<
  typeof ReplicateSecretToRegionsRequestSchema
>

export const RestoreSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret that was restored.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret that was restored.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  }),
)

export type RestoreSecretResponse = v.InferOutput<typeof RestoreSecretResponseSchema>

export const RestoreSecretRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret to restore.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
})

export type RestoreSecretRequest = v.InferOutput<typeof RestoreSecretRequestSchema>

export const RotateSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret.')),
      ]),
      VersionId: v.intersect([
        SecretVersionIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the new version of the secret.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        VersionId: 'EXAMPLE2-90ab-cdef-fedc-ba987SECRET2',
      },
    ],
  }),
)

export type RotateSecretResponse = v.InferOutput<typeof RotateSecretResponseSchema>

export const RotateSecretRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret to rotate.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique identifier for the new version of the secret that helps ensure idempotency. Secrets Manager uses this value to prevent the accidental creation of duplicate versions if there are failures and retries during rotation. This value becomes the <code>VersionId</code> of the new version.</p> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDK to call this operation, then you can leave this parameter empty. The CLI or SDK generates a random UUID for you and includes that in the request for this parameter. If you don\'t use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for new versions and include that value in the request.</p> <p>You only need to specify this value if you implement your own retry logic and you want to ensure that Secrets Manager doesn\'t attempt to create a secret version twice. We recommend that you generate a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID-type</a> value to ensure uniqueness within the specified secret. </p>',
        ),
      ),
    ]),
  ),
  RotationLambdaARN: v.optional(
    v.intersect([
      RotationLambdaARNTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For secrets that use a Lambda rotation function to rotate, the ARN of the Lambda rotation function. </p> <p>For secrets that use <i>managed rotation</i>, omit this field. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html">Managed rotation</a> in the <i>Secrets Manager User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  RotationRules: v.optional(
    v.intersect([
      RotationRulesTypeSchema,
      v.pipe(
        v.any(),
        v.description('A structure that defines the rotation configuration for this secret.'),
      ),
    ]),
  ),
  RotateImmediately: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether to rotate the secret immediately or wait until the next scheduled rotation window. The rotation schedule is defined in <a>RotateSecretRequest$RotationRules</a>.</p> <p>For secrets that use a Lambda rotation function to rotate, if you don\'t immediately rotate the secret, Secrets Manager tests the rotation configuration by running the <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_how.html"> <code>testSecret</code> step</a> of the Lambda rotation function. The test creates an <code>AWSPENDING</code> version of the secret and then removes it.</p> <p>By default, Secrets Manager rotates the secret immediately.</p>',
        ),
      ),
    ]),
  ),
})

export type RotateSecretRequest = v.InferOutput<typeof RotateSecretRequestSchema>

export const StopReplicationToReplicaResponseSchema = v.partial(
  v.object({
    ARN: v.intersect([
      SecretARNTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the promoted secret. The ARN is the same as the original primary secret except the Region is changed.',
        ),
      ),
    ]),
  }),
)

export type StopReplicationToReplicaResponse = v.InferOutput<
  typeof StopReplicationToReplicaResponseSchema
>

export const StopReplicationToReplicaRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(v.any(), v.description('The ARN of the primary secret. ')),
  ]),
})

export type StopReplicationToReplicaRequest = v.InferOutput<
  typeof StopReplicationToReplicaRequestSchema
>

export const TagResourceRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier for the secret to attach tags to. You can specify either the Amazon Resource Name (ARN) or the friendly name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The tags to attach to the secret as a JSON text string argument. Each element in the list consists of a <code>Key</code> and a <code>Value</code>.</p> <p>For storing multiple values, we recommend that you use a JSON text string argument and specify key/value pairs. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html">Specifying parameter values for the Amazon Web Services CLI</a> in the Amazon Web Services CLI User Guide.</p>',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TagKeyListTypeSchema = v.array(TagKeyTypeSchema)

export type TagKeyListType = v.InferOutput<typeof TagKeyListTypeSchema>

export const UntagResourceRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of tag key names to remove from the secret. You don\'t specify the value. Both the key and its associated value are removed.</p> <p>This parameter requires a JSON text string argument.</p> <p>For storing multiple values, we recommend that you use a JSON text string argument and specify key/value pairs. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html">Specifying parameter values for the Amazon Web Services CLI</a> in the Amazon Web Services CLI User Guide.</p>',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateSecretResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret that was updated.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret that was updated.')),
      ]),
      VersionId: v.intersect([
        SecretVersionIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If Secrets Manager created a new version of the secret during this operation, then <code>VersionId</code> contains the unique identifier of the new version.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'aws:arn:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
        VersionId: 'EXAMPLE1-90ab-cdef-fedc-ba987EXAMPLE',
      },
    ],
  }),
)

export type UpdateSecretResponse = v.InferOutput<typeof UpdateSecretResponseSchema>

export const UpdateSecretRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>If you include <code>SecretString</code> or <code>SecretBinary</code>, then Secrets Manager creates a new version for the secret, and this parameter specifies the unique identifier for the new version.</p> <note> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDKs to call this operation, then you can leave this parameter empty. The CLI or SDK generates a random UUID for you and includes it as the value for this parameter in the request. If you don't use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for the new version and include the value in the request.</p> </note> <p>This value becomes the <code>VersionId</code> of the new version.</p>",
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      DescriptionTypeSchema,
      v.pipe(v.any(), v.description('The description of the secret.')),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN, key ID, or alias of the KMS key that Secrets Manager uses to encrypt new secret versions as well as any existing versions with the staging labels <code>AWSCURRENT</code>, <code>AWSPENDING</code>, or <code>AWSPREVIOUS</code>. If you don\'t have <code>kms:Encrypt</code> permission to the new key, Secrets Manager does not re-ecrypt existing secret versions with the new key. For more information about versions and staging labels, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/getting-started.html#term_version">Concepts: Version</a>.</p> <p>A key alias is always prefixed by <code>alias/</code>, for example <code>alias/aws/secretsmanager</code>. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/alias-about.html">About aliases</a>.</p> <p>If you set this to an empty string, Secrets Manager uses the Amazon Web Services managed key <code>aws/secretsmanager</code>. If this key doesn\'t already exist in your account, then Secrets Manager creates it for you automatically. All users and roles in the Amazon Web Services account automatically have access to use <code>aws/secretsmanager</code>. Creating <code>aws/secretsmanager</code> can result in a one-time significant delay in returning the result. </p> <important> <p>You can only use the Amazon Web Services managed key <code>aws/secretsmanager</code> if you call this operation using credentials from the same Amazon Web Services account that owns the secret. If the secret is in a different account, then you must use a customer managed key and provide the ARN of that KMS key in this field. The user making the call must have permissions to both the secret and the KMS key in their respective accounts.</p> </important>',
        ),
      ),
    ]),
  ),
  SecretBinary: v.optional(
    v.intersect([
      SecretBinaryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The binary data to encrypt and store in the new version of the secret. We recommend that you store your binary data in a file and then pass the contents of the file as a parameter. </p> <p>Either <code>SecretBinary</code> or <code>SecretString</code> must have a value, but not both.</p> <p>You can't access this parameter in the Secrets Manager console.</p>",
        ),
      ),
    ]),
  ),
  SecretString: v.optional(
    v.intersect([
      SecretStringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The text data to encrypt and store in the new version of the secret. We recommend you use a JSON structure of key/value pairs for your secret value. </p> <p>Either <code>SecretBinary</code> or <code>SecretString</code> must have a value, but not both. </p>',
        ),
      ),
    ]),
  ),
})

export type UpdateSecretRequest = v.InferOutput<typeof UpdateSecretRequestSchema>

export const UpdateSecretVersionStageResponseSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        SecretARNTypeSchema,
        v.pipe(v.any(), v.description('The ARN of the secret that was updated.')),
      ]),
      Name: v.intersect([
        SecretNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the secret that was updated.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        ARN: 'arn:aws:secretsmanager:us-west-2:123456789012:secret:MyTestDatabaseSecret-a1b2c3',
        Name: 'MyTestDatabaseSecret',
      },
    ],
  }),
)

export type UpdateSecretVersionStageResponse = v.InferOutput<
  typeof UpdateSecretVersionStageResponseSchema
>

export const UpdateSecretVersionStageRequestSchema = v.object({
  SecretId: v.intersect([
    SecretIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN or the name of the secret with the version and staging labelsto modify.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
      ),
    ),
  ]),
  VersionStage: v.intersect([
    SecretVersionStageTypeSchema,
    v.pipe(v.any(), v.description('The staging label to add to this version.')),
  ]),
  RemoveFromVersionId: v.optional(
    v.intersect([
      SecretVersionIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the version that the staging label is to be removed from. If the staging label you are trying to attach to one version is already attached to a different version, then you must include this parameter and specify the version that the label is to be removed from. If the label is attached and you either do not specify this parameter, or the version ID does not match, then the operation fails.',
        ),
      ),
    ]),
  ),
  MoveToVersionId: v.optional(
    v.intersect([
      SecretVersionIdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the version to add the staging label to. To remove a label from a version, then do not specify this parameter.</p> <p>If the staging label is already attached to a different version of the secret, then you must also specify the <code>RemoveFromVersionId</code> parameter. </p>',
        ),
      ),
    ]),
  ),
})

export type UpdateSecretVersionStageRequest = v.InferOutput<
  typeof UpdateSecretVersionStageRequestSchema
>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ValidationErrorsEntrySchema = v.pipe(
  v.partial(
    v.object({
      CheckName: v.intersect([
        NameTypeSchema,
        v.pipe(v.any(), v.description('Checks the name of the policy.')),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Displays error messages if validation encounters problems during validation of the resource policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Displays errors that occurred during validation of the resource policy.'),
)

export type ValidationErrorsEntry = v.InferOutput<typeof ValidationErrorsEntrySchema>

export const ValidationErrorsTypeSchema = v.array(ValidationErrorsEntrySchema)

export type ValidationErrorsType = v.InferOutput<typeof ValidationErrorsTypeSchema>

export const ValidateResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      PolicyValidationPassed: v.intersect([
        BooleanTypeSchema,
        v.pipe(v.any(), v.description('True if your policy passes validation, otherwise false.')),
      ]),
      ValidationErrors: v.intersect([
        ValidationErrorsTypeSchema,
        v.pipe(v.any(), v.description("Validation errors if your policy didn't pass validation.")),
      ]),
    }),
  ),
  v.metadata({ examples: [{ PolicyValidationPassed: true, ValidationErrors: [] }] }),
)

export type ValidateResourcePolicyResponse = v.InferOutput<
  typeof ValidateResourcePolicyResponseSchema
>

export const ValidateResourcePolicyRequestSchema = v.object({
  SecretId: v.optional(
    v.intersect([
      SecretIdTypeSchema,
      v.pipe(v.any(), v.description('This field is reserved for internal use.')),
    ]),
  ),
  ResourcePolicy: v.intersect([
    NonEmptyResourcePolicyTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A JSON-formatted string that contains an Amazon Web Services resource-based policy. The policy in the string identifies who can access or manage this secret and its versions. For example policies, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html">Permissions policy examples</a>.',
      ),
    ),
  ]),
})

export type ValidateResourcePolicyRequest = v.InferOutput<
  typeof ValidateResourcePolicyRequestSchema
>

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

export const postXAmzTargetSecretsmanagerCancelRotateSecretHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.CancelRotateSecret'),
  }),
  json: CancelRotateSecretRequestSchema,
  response: CancelRotateSecretResponseSchema,
})

export const postXAmzTargetSecretsmanagerCreateSecretHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.CreateSecret'),
  }),
  json: CreateSecretRequestSchema,
  response: CreateSecretResponseSchema,
})

export const postXAmzTargetSecretsmanagerDeleteResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyRequestSchema,
  response: DeleteResourcePolicyResponseSchema,
})

export const postXAmzTargetSecretsmanagerDeleteSecretHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.DeleteSecret'),
  }),
  json: DeleteSecretRequestSchema,
  response: DeleteSecretResponseSchema,
})

export const postXAmzTargetSecretsmanagerDescribeSecretHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.DescribeSecret'),
  }),
  json: DescribeSecretRequestSchema,
  response: DescribeSecretResponseSchema,
})

export const postXAmzTargetSecretsmanagerGetRandomPasswordHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.GetRandomPassword'),
  }),
  json: GetRandomPasswordRequestSchema,
  response: GetRandomPasswordResponseSchema,
})

export const postXAmzTargetSecretsmanagerGetResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.GetResourcePolicy'),
  }),
  json: GetResourcePolicyRequestSchema,
  response: GetResourcePolicyResponseSchema,
})

export const postXAmzTargetSecretsmanagerGetSecretValueHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.GetSecretValue'),
  }),
  json: GetSecretValueRequestSchema,
  response: GetSecretValueResponseSchema,
})

export const postXAmzTargetSecretsmanagerListSecretVersionIdsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.ListSecretVersionIds'),
  }),
  json: ListSecretVersionIdsRequestSchema,
  response: ListSecretVersionIdsResponseSchema,
})

export const postXAmzTargetSecretsmanagerListSecretsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.ListSecrets'),
  }),
  json: ListSecretsRequestSchema,
  response: ListSecretsResponseSchema,
})

export const postXAmzTargetSecretsmanagerPutResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.PutResourcePolicy'),
  }),
  json: PutResourcePolicyRequestSchema,
  response: PutResourcePolicyResponseSchema,
})

export const postXAmzTargetSecretsmanagerPutSecretValueHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.PutSecretValue'),
  }),
  json: PutSecretValueRequestSchema,
  response: PutSecretValueResponseSchema,
})

export const postXAmzTargetSecretsmanagerRemoveRegionsFromReplicationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.RemoveRegionsFromReplication'),
  }),
  json: RemoveRegionsFromReplicationRequestSchema,
  response: RemoveRegionsFromReplicationResponseSchema,
})

export const postXAmzTargetSecretsmanagerReplicateSecretToRegionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.ReplicateSecretToRegions'),
  }),
  json: ReplicateSecretToRegionsRequestSchema,
  response: ReplicateSecretToRegionsResponseSchema,
})

export const postXAmzTargetSecretsmanagerRestoreSecretHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.RestoreSecret'),
  }),
  json: RestoreSecretRequestSchema,
  response: RestoreSecretResponseSchema,
})

export const postXAmzTargetSecretsmanagerRotateSecretHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.RotateSecret'),
  }),
  json: RotateSecretRequestSchema,
  response: RotateSecretResponseSchema,
})

export const postXAmzTargetSecretsmanagerStopReplicationToReplicaHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.StopReplicationToReplica'),
  }),
  json: StopReplicationToReplicaRequestSchema,
  response: StopReplicationToReplicaResponseSchema,
})

export const postXAmzTargetSecretsmanagerTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.TagResource'),
  }),
  json: TagResourceRequestSchema,
})

export const postXAmzTargetSecretsmanagerUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
})

export const postXAmzTargetSecretsmanagerUpdateSecretHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.UpdateSecret'),
  }),
  json: UpdateSecretRequestSchema,
  response: UpdateSecretResponseSchema,
})

export const postXAmzTargetSecretsmanagerUpdateSecretVersionStageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.UpdateSecretVersionStage'),
  }),
  json: UpdateSecretVersionStageRequestSchema,
  response: UpdateSecretVersionStageResponseSchema,
})

export const postXAmzTargetSecretsmanagerValidateResourcePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('secretsmanager.ValidateResourcePolicy'),
  }),
  json: ValidateResourcePolicyRequestSchema,
  response: ValidateResourcePolicyResponseSchema,
})
