import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SecretARNTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SecretARNType = typeof SecretARNTypeSchema.infer

export const SecretNameTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SecretNameType = typeof SecretNameTypeSchema.infer

export const SecretVersionIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type SecretVersionIdType = typeof SecretVersionIdTypeSchema.infer

export const CancelRotateSecretResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the secret.')),
  'Name?': type(SecretNameTypeSchema).and(type('unknown').describe('The name of the secret.')),
  'VersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe(
      'The unique identifier of the version of the secret created during the rotation. This version might not be complete, and should be evaluated for possible deletion. We recommend that you remove the <code>VersionStage</code> value <code>AWSPENDING</code> from this version so that Secrets Manager can delete it. Failing to clean up a cancelled rotation can block you from starting future rotations.',
    ),
  ),
})

export type CancelRotateSecretResponse = typeof CancelRotateSecretResponseSchema.infer

export const SecretIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SecretIdType = typeof SecretIdTypeSchema.infer

export const CancelRotateSecretRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
})

export type CancelRotateSecretRequest = typeof CancelRotateSecretRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const InternalServiceErrorSchema = type('unknown')

export type InternalServiceError = typeof InternalServiceErrorSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const RegionTypeSchema = type('string')
  .and(/^([a-z]+-)+\d+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RegionType = typeof RegionTypeSchema.infer

export const KmsKeyIdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyIdType = typeof KmsKeyIdTypeSchema.infer

export const StatusTypeSchema = type("'InSync' | 'Failed' | 'InProgress'")

export type StatusType = typeof StatusTypeSchema.infer

export const StatusMessageTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type StatusMessageType = typeof StatusMessageTypeSchema.infer

export const LastAccessedDateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastAccessedDateType = typeof LastAccessedDateTypeSchema.infer

export const ReplicationStatusTypeSchema = type({
  'Region?': type(RegionTypeSchema).and(
    type('unknown').describe('The Region where replication occurs.'),
  ),
  'KmsKeyId?': type(KmsKeyIdTypeSchema).and(
    type('unknown').describe(
      'Can be an <code>ARN</code>, <code>Key ID</code>, or <code>Alias</code>. ',
    ),
  ),
  'Status?': type(StatusTypeSchema).and(
    type('unknown').describe(
      'The status can be <code>InProgress</code>, <code>Failed</code>, or <code>InSync</code>.',
    ),
  ),
  'StatusMessage?': type(StatusMessageTypeSchema).and(
    type('unknown').describe(
      'Status message such as "<i>Secret with this name already exists in this region</i>".',
    ),
  ),
  'LastAccessedDate?': type(LastAccessedDateTypeSchema).and(
    type('unknown').describe(
      'The date that the secret was last accessed in the Region. This field is omitted if the secret has never been retrieved in the Region.',
    ),
  ),
}).describe(
  'A replication object consisting of a <code>RegionReplicationStatus</code> object and includes a Region, KMSKeyId, status, and status message.',
)

export type ReplicationStatusType = typeof ReplicationStatusTypeSchema.infer

export const ReplicationStatusListTypeSchema = type(ReplicationStatusTypeSchema).array()

export type ReplicationStatusListType = typeof ReplicationStatusListTypeSchema.infer

export const CreateSecretResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(
    type('unknown').describe(
      "The ARN of the new secret. The ARN includes the name of the secret followed by six random characters. This ensures that if you create a new secret with the same name as a deleted secret, then users with access to the old secret don't get access to the new secret because the ARNs are different.",
    ),
  ),
  'Name?': type(SecretNameTypeSchema).and(type('unknown').describe('The name of the new secret.')),
  'VersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe(
      'The unique identifier associated with the version of the new secret.',
    ),
  ),
  'ReplicationStatus?': type(ReplicationStatusListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of the replicas of this secret and their status:</p> <ul> <li> <p> <code>Failed</code>, which indicates that the replica was not created.</p> </li> <li> <p> <code>InProgress</code>, which indicates that Secrets Manager is in the process of creating the replica.</p> </li> <li> <p> <code>InSync</code>, which indicates that the replica was created.</p> </li> </ul>',
    ),
  ),
})

export type CreateSecretResponse = typeof CreateSecretResponseSchema.infer

export const NameTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type NameType = typeof NameTypeSchema.infer

export const ClientRequestTokenTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestTokenType = typeof ClientRequestTokenTypeSchema.infer

export const DescriptionTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type DescriptionType = typeof DescriptionTypeSchema.infer

export const SecretBinaryTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type SecretBinaryType = typeof SecretBinaryTypeSchema.infer

export const SecretStringTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type SecretStringType = typeof SecretStringTypeSchema.infer

export const TagKeyTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeyType = typeof TagKeyTypeSchema.infer

export const TagValueTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueType = typeof TagValueTypeSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeyTypeSchema).and(
    type('unknown').describe('The key identifier, or name, of the tag.'),
  ),
  'Value?': type(TagValueTypeSchema).and(
    type('unknown').describe('The string value associated with the key of the tag.'),
  ),
}).describe('A structure that contains information about a tag.')

export type Tag = typeof TagSchema.infer

export const TagListTypeSchema = type(TagSchema).array()

export type TagListType = typeof TagListTypeSchema.infer

export const ReplicaRegionTypeSchema = type({
  'Region?': type(RegionTypeSchema).and(
    type('unknown').describe(
      'A Region code. For a list of Region codes, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints">Name and code of Regions</a>.',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdTypeSchema).and(
    type('unknown').describe(
      "The ARN, key ID, or alias of the KMS key to encrypt the secret. If you don't include this field, Secrets Manager uses <code>aws/secretsmanager</code>.",
    ),
  ),
}).describe(
  'A custom type that specifies a <code>Region</code> and the <code>KmsKeyId</code> for a replica secret.',
)

export type ReplicaRegionType = typeof ReplicaRegionTypeSchema.infer

export const AddReplicaRegionListTypeSchema = type(type(ReplicaRegionTypeSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AddReplicaRegionListType = typeof AddReplicaRegionListTypeSchema.infer

export const BooleanTypeSchema = type('boolean')

export type BooleanType = typeof BooleanTypeSchema.infer

export const CreateSecretRequestSchema = type({
  Name: type(NameTypeSchema).and(
    type('unknown').describe(
      '<p>The name of the new secret.</p> <p>The secret name can contain ASCII letters, numbers, and the following characters: /_+=.@-</p> <p>Do not end your secret name with a hyphen followed by six characters. If you do so, you risk confusion and unexpected results when searching for a secret by partial ARN. Secrets Manager automatically adds a hyphen and six random characters after the secret name at the end of the ARN.</p>',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenTypeSchema).and(
    type('unknown').describe(
      "<p>If you include <code>SecretString</code> or <code>SecretBinary</code>, then Secrets Manager creates an initial version for the secret, and this parameter specifies the unique identifier for the new version. </p> <note> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDKs to call this operation, then you can leave this parameter empty. The CLI or SDK generates a random UUID for you and includes it as the value for this parameter in the request. If you don't use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for the new version and include the value in the request.</p> </note> <p>This value helps ensure idempotency. Secrets Manager uses this value to prevent the accidental creation of duplicate versions if there are failures and retries during a rotation. We recommend that you generate a <a href=\"https://wikipedia.org/wiki/Universally_unique_identifier\">UUID-type</a> value to ensure uniqueness of your versions within the specified secret. </p> <ul> <li> <p>If the <code>ClientRequestToken</code> value isn't already associated with a version of the secret then a new version of the secret is created. </p> </li> <li> <p>If a version with this value already exists and the version <code>SecretString</code> and <code>SecretBinary</code> values are the same as those in the request, then the request is ignored.</p> </li> <li> <p>If a version with this value already exists and that version's <code>SecretString</code> and <code>SecretBinary</code> values are different from those in the request, then the request fails because you cannot modify an existing version. Instead, use <a>PutSecretValue</a> to create a new version.</p> </li> </ul> <p>This value becomes the <code>VersionId</code> of the new version.</p>",
    ),
  ),
  'Description?': type(DescriptionTypeSchema).and(
    type('unknown').describe('The description of the secret.'),
  ),
  'KmsKeyId?': type(KmsKeyIdTypeSchema).and(
    type('unknown').describe(
      "<p>The ARN, key ID, or alias of the KMS key that Secrets Manager uses to encrypt the secret value in the secret. An alias is always prefixed by <code>alias/</code>, for example <code>alias/aws/secretsmanager</code>. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/alias-about.html\">About aliases</a>.</p> <p>To use a KMS key in a different account, use the key ARN or the alias ARN.</p> <p>If you don't specify this value, then Secrets Manager uses the key <code>aws/secretsmanager</code>. If that key doesn't yet exist, then Secrets Manager creates it for you automatically the first time it encrypts the secret value.</p> <p>If the secret is in a different Amazon Web Services account from the credentials calling the API, then you can't use <code>aws/secretsmanager</code> to encrypt the secret, and you must create and use a customer managed KMS key. </p>",
    ),
  ),
  'SecretBinary?': type(SecretBinaryTypeSchema).and(
    type('unknown').describe(
      '<p>The binary data to encrypt and store in the new version of the secret. We recommend that you store your binary data in a file and then pass the contents of the file as a parameter.</p> <p>Either <code>SecretString</code> or <code>SecretBinary</code> must have a value, but not both.</p> <p>This parameter is not available in the Secrets Manager console.</p>',
    ),
  ),
  'SecretString?': type(SecretStringTypeSchema).and(
    type('unknown').describe(
      '<p>The text data to encrypt and store in this new version of the secret. We recommend you use a JSON structure of key/value pairs for your secret value.</p> <p>Either <code>SecretString</code> or <code>SecretBinary</code> must have a value, but not both.</p> <p>If you create a secret by using the Secrets Manager console then Secrets Manager puts the protected secret text in only the <code>SecretString</code> parameter. The Secrets Manager console stores the information as a JSON structure of key/value pairs that a Lambda rotation function can parse.</p>',
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tags to attach to the secret. Each tag is a key and value pair of strings in a JSON text string, for example:</p> <p> <code>[{"Key":"CostCenter","Value":"12345"},{"Key":"environment","Value":"production"}]</code> </p> <p>Secrets Manager tag key names are case sensitive. A tag with the key "ABC" is a different tag from one with key "abc".</p> <p>If you check tags in permissions policies as part of your security strategy, then adding or removing a tag can change permissions. If the completion of this operation would result in you losing your permissions for this secret, then Secrets Manager blocks the operation and returns an <code>Access Denied</code> error. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#tag-secrets-abac">Control access to secrets using tags</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#auth-and-access_tags2">Limit access to identities with tags that match secrets\' tags</a>.</p> <p>For information about how to format a JSON parameter for the various command line tool environments, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-using-param.html#cli-using-param-json">Using JSON for Parameters</a>. If your command-line tool or SDK requires quotation marks around the parameter, you should use single quotes to avoid confusion with the double quotes required in the JSON text.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per secret: 50</p> </li> <li> <p>Maximum key length: 127 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 255 Unicode characters in UTF-8</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use the <code>aws:</code> prefix in your tag names or values because Amazon Web Services reserves it for Amazon Web Services use. You can\'t edit or delete tag names or values with this prefix. Tags with this prefix do not count against your tags per secret limit.</p> </li> <li> <p>If you use your tagging schema across multiple services and resources, other services might have restrictions on allowed characters. Generally allowed characters: letters, spaces, and numbers representable in UTF-8, plus the following special characters: + - = . _ : / @.</p> </li> </ul>',
    ),
  ),
  'AddReplicaRegions?': type(AddReplicaRegionListTypeSchema).and(
    type('unknown').describe('A list of Regions and KMS keys to replicate secrets.'),
  ),
  'ForceOverwriteReplicaSecret?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to overwrite a secret with the same name in the destination Region. By default, secrets aren't overwritten.",
    ),
  ),
})

export type CreateSecretRequest = typeof CreateSecretRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const EncryptionFailureSchema = type('unknown')

export type EncryptionFailure = typeof EncryptionFailureSchema.infer

export const ResourceExistsExceptionSchema = type('unknown')

export type ResourceExistsException = typeof ResourceExistsExceptionSchema.infer

export const MalformedPolicyDocumentExceptionSchema = type('unknown')

export type MalformedPolicyDocumentException = typeof MalformedPolicyDocumentExceptionSchema.infer

export const PreconditionNotMetExceptionSchema = type('unknown')

export type PreconditionNotMetException = typeof PreconditionNotMetExceptionSchema.infer

export const DecryptionFailureSchema = type('unknown')

export type DecryptionFailure = typeof DecryptionFailureSchema.infer

export const DeleteResourcePolicyResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(
    type('unknown').describe(
      'The ARN of the secret that the resource-based policy was deleted for.',
    ),
  ),
  'Name?': type(NameTypeSchema).and(
    type('unknown').describe(
      'The name of the secret that the resource-based policy was deleted for.',
    ),
  ),
})

export type DeleteResourcePolicyResponse = typeof DeleteResourcePolicyResponseSchema.infer

export const DeleteResourcePolicyRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret to delete the attached resource-based policy for.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DeletionDateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DeletionDateType = typeof DeletionDateTypeSchema.infer

export const DeleteSecretResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the secret.')),
  'Name?': type(SecretNameTypeSchema).and(type('unknown').describe('The name of the secret.')),
  'DeletionDate?': type(DeletionDateTypeSchema).and(
    type('unknown').describe(
      'The date and time after which this secret Secrets Manager can permanently delete this secret, and it can no longer be restored. This value is the date and time of the delete request plus the number of days in <code>RecoveryWindowInDays</code>.',
    ),
  ),
})

export type DeleteSecretResponse = typeof DeleteSecretResponseSchema.infer

export const RecoveryWindowInDaysTypeSchema = type('number.integer')

export type RecoveryWindowInDaysType = typeof RecoveryWindowInDaysTypeSchema.infer

export const DeleteSecretRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret to delete.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
  'RecoveryWindowInDays?': type(RecoveryWindowInDaysTypeSchema).and(
    type('unknown').describe(
      "The number of days from 7 to 30 that Secrets Manager waits before permanently deleting the secret. You can't use both this parameter and <code>ForceDeleteWithoutRecovery</code> in the same call. If you don't use either, then by default Secrets Manager uses a 30 day recovery window.",
    ),
  ),
  'ForceDeleteWithoutRecovery?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies whether to delete the secret without any recovery window. You can't use both this parameter and <code>RecoveryWindowInDays</code> in the same call. If you don't use either, then by default Secrets Manager uses a 30 day recovery window.</p> <p>Secrets Manager performs the actual deletion with an asynchronous background process, so there might be a short delay before the secret is permanently deleted. If you delete a secret and then immediately create a secret with the same name, use appropriate back off and retry logic.</p> <p>If you forcibly delete an already deleted or nonexistent secret, the operation does not return <code>ResourceNotFoundException</code>.</p> <important> <p>Use this parameter with caution. This parameter causes the operation to skip the normal recovery window before the permanent deletion that Secrets Manager would normally impose with the <code>RecoveryWindowInDays</code> parameter. If you delete a secret with the <code>ForceDeleteWithoutRecovery</code> parameter, then you have no opportunity to recover the secret. You lose the secret permanently.</p> </important>",
    ),
  ),
})

export type DeleteSecretRequest = typeof DeleteSecretRequestSchema.infer

export const RotationEnabledTypeSchema = type('boolean')

export type RotationEnabledType = typeof RotationEnabledTypeSchema.infer

export const RotationLambdaARNTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RotationLambdaARNType = typeof RotationLambdaARNTypeSchema.infer

export const AutomaticallyRotateAfterDaysTypeSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type AutomaticallyRotateAfterDaysType = typeof AutomaticallyRotateAfterDaysTypeSchema.infer

export const DurationTypeSchema = type('string')
  .and(/[0-9h]+/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))

export type DurationType = typeof DurationTypeSchema.infer

export const ScheduleExpressionTypeSchema = type('string')
  .and(/[0-9A-Za-z\(\)#\?\*\-\/, ]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ScheduleExpressionType = typeof ScheduleExpressionTypeSchema.infer

export const RotationRulesTypeSchema = type({
  'AutomaticallyAfterDays?': type(AutomaticallyRotateAfterDaysTypeSchema).and(
    type('unknown').describe(
      '<p>The number of days between rotations of the secret. You can use this value to check that your secret meets your compliance guidelines for how often secrets must be rotated. If you use this field to set the rotation schedule, Secrets Manager calculates the next rotation date based on the previous rotation. Manually updating the secret value by calling <code>PutSecretValue</code> or <code>UpdateSecret</code> is considered a valid rotation.</p> <p>In <code>DescribeSecret</code> and <code>ListSecrets</code>, this value is calculated from the rotation schedule after every successful rotation. In <code>RotateSecret</code>, you can set the rotation schedule in <code>RotationRules</code> with <code>AutomaticallyAfterDays</code> or <code>ScheduleExpression</code>, but not both. To set a rotation schedule in hours, use <code>ScheduleExpression</code>.</p>',
    ),
  ),
  'Duration?': type(DurationTypeSchema).and(
    type('unknown').describe(
      'The length of the rotation window in hours, for example <code>3h</code> for a three hour window. Secrets Manager rotates your secret at any time during this window. The window must not extend into the next rotation window or the next UTC day. The window starts according to the <code>ScheduleExpression</code>. If you don\'t specify a <code>Duration</code>, for a <code>ScheduleExpression</code> in hours, the window automatically closes after one hour. For a <code>ScheduleExpression</code> in days, the window automatically closes at the end of the UTC day. For more information, including examples, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html">Schedule expressions in Secrets Manager rotation</a> in the <i>Secrets Manager Users Guide</i>.',
    ),
  ),
  'ScheduleExpression?': type(ScheduleExpressionTypeSchema).and(
    type('unknown').describe(
      '<p>A <code>cron()</code> or <code>rate()</code> expression that defines the schedule for rotating your secret. Secrets Manager rotation schedules use UTC time zone. Secrets Manager rotates your secret any time during a rotation window.</p> <p>Secrets Manager <code>rate()</code> expressions represent the interval in hours or days that you want to rotate your secret, for example <code>rate(12 hours)</code> or <code>rate(10 days)</code>. You can rotate a secret as often as every four hours. If you use a <code>rate()</code> expression, the rotation window starts at midnight. For a rate in hours, the default rotation window closes after one hour. For a rate in days, the default rotation window closes at the end of the day. You can set the <code>Duration</code> to change the rotation window. The rotation window must not extend into the next UTC day or into the next rotation window.</p> <p>You can use a <code>cron()</code> expression to create a rotation schedule that is more detailed than a rotation interval. For more information, including examples, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html">Schedule expressions in Secrets Manager rotation</a> in the <i>Secrets Manager Users Guide</i>. For a cron expression that represents a schedule in hours, the default rotation window closes after one hour. For a cron expression that represents a schedule in days, the default rotation window closes at the end of the day. You can set the <code>Duration</code> to change the rotation window. The rotation window must not extend into the next UTC day or into the next rotation window.</p>',
    ),
  ),
}).describe('A structure that defines the rotation configuration for the secret.')

export type RotationRulesType = typeof RotationRulesTypeSchema.infer

export const LastRotatedDateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastRotatedDateType = typeof LastRotatedDateTypeSchema.infer

export const LastChangedDateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastChangedDateType = typeof LastChangedDateTypeSchema.infer

export const DeletedDateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DeletedDateType = typeof DeletedDateTypeSchema.infer

export const NextRotationDateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type NextRotationDateType = typeof NextRotationDateTypeSchema.infer

export const SecretVersionStageTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SecretVersionStageType = typeof SecretVersionStageTypeSchema.infer

export const SecretVersionStagesTypeSchema = type(type(SecretVersionStageTypeSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type SecretVersionStagesType = typeof SecretVersionStagesTypeSchema.infer

export const SecretVersionsToStagesMapTypeSchema = type({
  '[string]': SecretVersionStagesTypeSchema,
})

export type SecretVersionsToStagesMapType = typeof SecretVersionsToStagesMapTypeSchema.infer

export const OwningServiceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OwningServiceType = typeof OwningServiceTypeSchema.infer

export const TimestampTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampType = typeof TimestampTypeSchema.infer

export const DescribeSecretResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the secret.')),
  'Name?': type(SecretNameTypeSchema).and(type('unknown').describe('The name of the secret.')),
  'Description?': type(DescriptionTypeSchema).and(
    type('unknown').describe('The description of the secret.'),
  ),
  'KmsKeyId?': type(KmsKeyIdTypeSchema).and(
    type('unknown').describe(
      'The key ID or alias ARN of the KMS key that Secrets Manager uses to encrypt the secret value. If the secret is encrypted with the Amazon Web Services managed key <code>aws/secretsmanager</code>, this field is omitted. Secrets created using the console use an KMS key ID.',
    ),
  ),
  'RotationEnabled?': type(RotationEnabledTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether automatic rotation is turned on for this secret.</p> <p>To turn on rotation, use <a>RotateSecret</a>. To turn off rotation, use <a>CancelRotateSecret</a>.</p>',
    ),
  ),
  'RotationLambdaARN?': type(RotationLambdaARNTypeSchema).and(
    type('unknown').describe(
      'The ARN of the Lambda function that Secrets Manager invokes to rotate the secret. ',
    ),
  ),
  'RotationRules?': type(RotationRulesTypeSchema).and(
    type('unknown').describe(
      'The rotation schedule and Lambda function for this secret. If the secret previously had rotation turned on, but it is now turned off, this field shows the previous rotation schedule and rotation function. If the secret never had rotation turned on, this field is omitted.',
    ),
  ),
  'LastRotatedDate?': type(LastRotatedDateTypeSchema).and(
    type('unknown').describe(
      "The last date and time that Secrets Manager rotated the secret. If the secret isn't configured for rotation, Secrets Manager returns null.",
    ),
  ),
  'LastChangedDate?': type(LastChangedDateTypeSchema).and(
    type('unknown').describe('The last date and time that this secret was modified in any way.'),
  ),
  'LastAccessedDate?': type(LastAccessedDateTypeSchema).and(
    type('unknown').describe(
      'The date that the secret was last accessed in the Region. This field is omitted if the secret has never been retrieved in the Region.',
    ),
  ),
  'DeletedDate?': type(DeletedDateTypeSchema).and(
    type('unknown').describe(
      '<p>The date the secret is scheduled for deletion. If it is not scheduled for deletion, this field is omitted. When you delete a secret, Secrets Manager requires a recovery window of at least 7 days before deleting the secret. Some time after the deleted date, Secrets Manager deletes the secret, including all of its versions.</p> <p>If a secret is scheduled for deletion, then its details, including the encrypted secret value, is not accessible. To cancel a scheduled deletion and restore access to the secret, use <a>RestoreSecret</a>.</p>',
    ),
  ),
  'NextRotationDate?': type(NextRotationDateTypeSchema).and(
    type('unknown').describe(
      "The next rotation is scheduled to occur on or before this date. If the secret isn't configured for rotation, Secrets Manager returns null.",
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of tags attached to the secret. To add tags to a secret, use <a>TagResource</a>. To remove tags, use <a>UntagResource</a>.',
    ),
  ),
  'VersionIdsToStages?': type(SecretVersionsToStagesMapTypeSchema).and(
    type('unknown').describe(
      '<p>A list of the versions of the secret that have staging labels attached. Versions that don\'t have staging labels are considered deprecated and Secrets Manager can delete them.</p> <p>Secrets Manager uses staging labels to indicate the status of a secret version during rotation. The three staging labels for rotation are: </p> <ul> <li> <p> <code>AWSCURRENT</code>, which indicates the current version of the secret.</p> </li> <li> <p> <code>AWSPENDING</code>, which indicates the version of the secret that contains new secret information that will become the next current version when rotation finishes.</p> <p>During rotation, Secrets Manager creates an <code>AWSPENDING</code> version ID before creating the new secret version. To check if a secret version exists, call <a>GetSecretValue</a>.</p> </li> <li> <p> <code>AWSPREVIOUS</code>, which indicates the previous current version of the secret. You can use this as the <i>last known good</i> version.</p> </li> </ul> <p>For more information about rotation and staging labels, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_how.html">How rotation works</a>.</p>',
    ),
  ),
  'OwningService?': type(OwningServiceTypeSchema).and(
    type('unknown').describe(
      'The ID of the service that created this secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/service-linked-secrets.html">Secrets managed by other Amazon Web Services services</a>.',
    ),
  ),
  'CreatedDate?': type(TimestampTypeSchema).and(
    type('unknown').describe('The date the secret was created.'),
  ),
  'PrimaryRegion?': type(RegionTypeSchema).and(
    type('unknown').describe(
      'The Region the secret is in. If a secret is replicated to other Regions, the replicas are listed in <code>ReplicationStatus</code>. ',
    ),
  ),
  'ReplicationStatus?': type(ReplicationStatusListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of the replicas of this secret and their status: </p> <ul> <li> <p> <code>Failed</code>, which indicates that the replica was not created.</p> </li> <li> <p> <code>InProgress</code>, which indicates that Secrets Manager is in the process of creating the replica.</p> </li> <li> <p> <code>InSync</code>, which indicates that the replica was created.</p> </li> </ul>',
    ),
  ),
})

export type DescribeSecretResponse = typeof DescribeSecretResponseSchema.infer

export const DescribeSecretRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret. </p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
})

export type DescribeSecretRequest = typeof DescribeSecretRequestSchema.infer

export const RandomPasswordTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type RandomPasswordType = typeof RandomPasswordTypeSchema.infer

export const GetRandomPasswordResponseSchema = type({
  'RandomPassword?': type(RandomPasswordTypeSchema).and(
    type('unknown').describe('A string with the password.'),
  ),
})

export type GetRandomPasswordResponse = typeof GetRandomPasswordResponseSchema.infer

export const PasswordLengthTypeSchema = type('number.integer >= 1 & number.integer <= 4096')

export type PasswordLengthType = typeof PasswordLengthTypeSchema.infer

export const ExcludeCharactersTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type ExcludeCharactersType = typeof ExcludeCharactersTypeSchema.infer

export const ExcludeNumbersTypeSchema = type('boolean')

export type ExcludeNumbersType = typeof ExcludeNumbersTypeSchema.infer

export const ExcludePunctuationTypeSchema = type('boolean')

export type ExcludePunctuationType = typeof ExcludePunctuationTypeSchema.infer

export const ExcludeUppercaseTypeSchema = type('boolean')

export type ExcludeUppercaseType = typeof ExcludeUppercaseTypeSchema.infer

export const ExcludeLowercaseTypeSchema = type('boolean')

export type ExcludeLowercaseType = typeof ExcludeLowercaseTypeSchema.infer

export const IncludeSpaceTypeSchema = type('boolean')

export type IncludeSpaceType = typeof IncludeSpaceTypeSchema.infer

export const RequireEachIncludedTypeTypeSchema = type('boolean')

export type RequireEachIncludedTypeType = typeof RequireEachIncludedTypeTypeSchema.infer

export const GetRandomPasswordRequestSchema = type({
  'PasswordLength?': type(PasswordLengthTypeSchema).and(
    type('unknown').describe(
      "The length of the password. If you don't include this parameter, the default length is 32 characters.",
    ),
  ),
  'ExcludeCharacters?': type(ExcludeCharactersTypeSchema).and(
    type('unknown').describe("A string of the characters that you don't want in the password."),
  ),
  'ExcludeNumbers?': type(ExcludeNumbersTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to exclude numbers from the password. If you don't include this switch, the password can contain numbers.",
    ),
  ),
  'ExcludePunctuation?': type(ExcludePunctuationTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to exclude the following punctuation characters from the password: <code>! \" # $ % &amp; ' ( ) * + , - . / : ; &lt; = &gt; ? @ [ \\ ] ^ _ ` { | } ~</code>. If you don't include this switch, the password can contain punctuation.",
    ),
  ),
  'ExcludeUppercase?': type(ExcludeUppercaseTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to exclude uppercase letters from the password. If you don't include this switch, the password can contain uppercase letters.",
    ),
  ),
  'ExcludeLowercase?': type(ExcludeLowercaseTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to exclude lowercase letters from the password. If you don't include this switch, the password can contain lowercase letters.",
    ),
  ),
  'IncludeSpace?': type(IncludeSpaceTypeSchema).and(
    type('unknown').describe(
      'Specifies whether to include the space character. If you include this switch, the password can contain space characters.',
    ),
  ),
  'RequireEachIncludedType?': type(RequireEachIncludedTypeTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to include at least one upper and lowercase letter, one number, and one punctuation. If you don't include this switch, the password contains at least one of every character type.",
    ),
  ),
})

export type GetRandomPasswordRequest = typeof GetRandomPasswordRequestSchema.infer

export const NonEmptyResourcePolicyTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20480 || ctx.mustBe('at most 20480 characters'))

export type NonEmptyResourcePolicyType = typeof NonEmptyResourcePolicyTypeSchema.infer

export const GetResourcePolicyResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(
    type('unknown').describe(
      'The ARN of the secret that the resource-based policy was retrieved for.',
    ),
  ),
  'Name?': type(NameTypeSchema).and(
    type('unknown').describe(
      'The name of the secret that the resource-based policy was retrieved for.',
    ),
  ),
  'ResourcePolicy?': type(NonEmptyResourcePolicyTypeSchema).and(
    type('unknown').describe(
      'A JSON-formatted string that contains the permissions policy attached to the secret. For more information about permissions policies, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control for Secrets Manager</a>.',
    ),
  ),
})

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponseSchema.infer

export const GetResourcePolicyRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret to retrieve the attached resource-based policy for.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
})

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequestSchema.infer

export const CreatedDateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedDateType = typeof CreatedDateTypeSchema.infer

export const GetSecretValueResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the secret.')),
  'Name?': type(SecretNameTypeSchema).and(
    type('unknown').describe('The friendly name of the secret.'),
  ),
  'VersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe('The unique identifier of this version of the secret.'),
  ),
  'SecretBinary?': type(SecretBinaryTypeSchema).and(
    type('unknown').describe(
      '<p>The decrypted secret value, if the secret value was originally provided as binary data in the form of a byte array. The response parameter represents the binary data as a <a href="https://tools.ietf.org/html/rfc4648#section-4">base64-encoded</a> string.</p> <p>If the secret was created by using the Secrets Manager console, or if the secret value was originally provided as a string, then this field is omitted. The secret value appears in <code>SecretString</code> instead.</p>',
    ),
  ),
  'SecretString?': type(SecretStringTypeSchema).and(
    type('unknown').describe(
      '<p>The decrypted secret value, if the secret value was originally provided as a string or through the Secrets Manager console.</p> <p>If this secret was created by using the console, then Secrets Manager stores the information as a JSON structure of key/value pairs. </p>',
    ),
  ),
  'VersionStages?': type(SecretVersionStagesTypeSchema).and(
    type('unknown').describe(
      'A list of all of the staging labels currently attached to this version of the secret.',
    ),
  ),
  'CreatedDate?': type(CreatedDateTypeSchema).and(
    type('unknown').describe(
      "The date and time that this version of the secret was created. If you don't specify which version in <code>VersionId</code> or <code>VersionStage</code>, then Secrets Manager uses the <code>AWSCURRENT</code> version.",
    ),
  ),
})

export type GetSecretValueResponse = typeof GetSecretValueResponseSchema.infer

export const GetSecretValueRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret to retrieve.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
  'VersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the version of the secret to retrieve. If you include both this parameter and <code>VersionStage</code>, the two parameters must refer to the same secret version. If you don\'t specify either a <code>VersionStage</code> or <code>VersionId</code>, then Secrets Manager returns the <code>AWSCURRENT</code> version.</p> <p>This value is typically a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID-type</a> value with 32 hexadecimal digits.</p>',
    ),
  ),
  'VersionStage?': type(SecretVersionStageTypeSchema).and(
    type('unknown').describe(
      "<p>The staging label of the version of the secret to retrieve. </p> <p>Secrets Manager uses staging labels to keep track of different versions during the rotation process. If you include both this parameter and <code>VersionId</code>, the two parameters must refer to the same secret version. If you don't specify either a <code>VersionStage</code> or <code>VersionId</code>, Secrets Manager returns the <code>AWSCURRENT</code> version.</p>",
    ),
  ),
})

export type GetSecretValueRequest = typeof GetSecretValueRequestSchema.infer

export const KmsKeyIdListTypeSchema = type(KmsKeyIdTypeSchema).array()

export type KmsKeyIdListType = typeof KmsKeyIdListTypeSchema.infer

export const SecretVersionsListEntrySchema = type({
  'VersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe('The unique version identifier of this version of the secret.'),
  ),
  'VersionStages?': type(SecretVersionStagesTypeSchema).and(
    type('unknown').describe(
      'An array of staging labels that are currently associated with this version of the secret.',
    ),
  ),
  'LastAccessedDate?': type(LastAccessedDateTypeSchema).and(
    type('unknown').describe(
      'The date that this version of the secret was last accessed. Note that the resolution of this field is at the date level and does not include the time.',
    ),
  ),
  'CreatedDate?': type(CreatedDateTypeSchema).and(
    type('unknown').describe('The date and time this version of the secret was created.'),
  ),
  'KmsKeyIds?': type(KmsKeyIdListTypeSchema).and(
    type('unknown').describe('The KMS keys used to encrypt the secret version.'),
  ),
}).describe('A structure that contains information about one version of a secret.')

export type SecretVersionsListEntry = typeof SecretVersionsListEntrySchema.infer

export const SecretVersionsListTypeSchema = type(SecretVersionsListEntrySchema).array()

export type SecretVersionsListType = typeof SecretVersionsListTypeSchema.infer

export const NextTokenTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type NextTokenType = typeof NextTokenTypeSchema.infer

export const ListSecretVersionIdsResponseSchema = type({
  'Versions?': type(SecretVersionsListTypeSchema).and(
    type('unknown').describe('A list of the versions of the secret.'),
  ),
  'NextToken?': type(NextTokenTypeSchema).and(
    type('unknown').describe(
      "Secrets Manager includes this value if there's more output available than what is included in the current response. This can occur even when the response includes no values at all, such as when you ask for a filtered view of a long list. To get the next results, call <code>ListSecretVersionIds</code> again with this value. ",
    ),
  ),
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the secret.')),
  'Name?': type(SecretNameTypeSchema).and(type('unknown').describe('The name of the secret.')),
})

export type ListSecretVersionIdsResponse = typeof ListSecretVersionIdsResponseSchema.infer

export const MaxResultsTypeSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsType = typeof MaxResultsTypeSchema.infer

export const ListSecretVersionIdsRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret whose versions you want to list.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe(
      '<p>The number of results to include in the response.</p> <p>If there are more results available, in the response, Secrets Manager includes <code>NextToken</code>. To get the next results, call <code>ListSecretVersionIds</code> again with the value from <code>NextToken</code>. </p>',
    ),
  ),
  'NextToken?': type(NextTokenTypeSchema).and(
    type('unknown').describe(
      'A token that indicates where the output should continue from, if a previous call did not show all results. To get the next results, call <code>ListSecretVersionIds</code> again with this value.',
    ),
  ),
  'IncludeDeprecated?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to include versions of secrets that don't have any staging labels attached to them. Versions without staging labels are considered deprecated and are subject to deletion by Secrets Manager. By default, versions without staging labels aren't included.",
    ),
  ),
})

export type ListSecretVersionIdsRequest = typeof ListSecretVersionIdsRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const SecretListEntrySchema = type({
  'ARN?': type(SecretARNTypeSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the secret.'),
  ),
  'Name?': type(SecretNameTypeSchema).and(
    type('unknown').describe(
      'The friendly name of the secret. You can use forward slashes in the name to represent a path hierarchy. For example, <code>/prod/databases/dbserver1</code> could represent the secret for a server named <code>dbserver1</code> in the folder <code>databases</code> in the folder <code>prod</code>. ',
    ),
  ),
  'Description?': type(DescriptionTypeSchema).and(
    type('unknown').describe('The user-provided description of the secret.'),
  ),
  'KmsKeyId?': type(KmsKeyIdTypeSchema).and(
    type('unknown').describe(
      'The ARN of the KMS key that Secrets Manager uses to encrypt the secret value. If the secret is encrypted with the Amazon Web Services managed key <code>aws/secretsmanager</code>, this field is omitted.',
    ),
  ),
  'RotationEnabled?': type(RotationEnabledTypeSchema).and(
    type('unknown').describe(
      'Indicates whether automatic, scheduled rotation is enabled for this secret.',
    ),
  ),
  'RotationLambdaARN?': type(RotationLambdaARNTypeSchema).and(
    type('unknown').describe(
      'The ARN of an Amazon Web Services Lambda function invoked by Secrets Manager to rotate and expire the secret either automatically per the schedule or manually by a call to <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_RotateSecret.html"> <code>RotateSecret</code> </a>.',
    ),
  ),
  'RotationRules?': type(RotationRulesTypeSchema).and(
    type('unknown').describe('A structure that defines the rotation configuration for the secret.'),
  ),
  'LastRotatedDate?': type(LastRotatedDateTypeSchema).and(
    type('unknown').describe(
      "The most recent date and time that the Secrets Manager rotation process was successfully completed. This value is null if the secret hasn't ever rotated.",
    ),
  ),
  'LastChangedDate?': type(LastChangedDateTypeSchema).and(
    type('unknown').describe('The last date and time that this secret was modified in any way.'),
  ),
  'LastAccessedDate?': type(LastAccessedDateTypeSchema).and(
    type('unknown').describe(
      'The date that the secret was last accessed in the Region. This field is omitted if the secret has never been retrieved in the Region.',
    ),
  ),
  'DeletedDate?': type(DeletedDateTypeSchema).and(
    type('unknown').describe(
      'The date and time the deletion of the secret occurred. Not present on active secrets. The secret can be recovered until the number of days in the recovery window has passed, as specified in the <code>RecoveryWindowInDays</code> parameter of the <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DeleteSecret.html"> <code>DeleteSecret</code> </a> operation.',
    ),
  ),
  'NextRotationDate?': type(NextRotationDateTypeSchema).and(
    type('unknown').describe(
      "The next rotation is scheduled to occur on or before this date. If the secret isn't configured for rotation, Secrets Manager returns null.",
    ),
  ),
  'Tags?': type(TagListTypeSchema).and(
    type('unknown').describe(
      'The list of user-defined tags associated with the secret. To add tags to a secret, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_TagResource.html"> <code>TagResource</code> </a>. To remove tags, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_UntagResource.html"> <code>UntagResource</code> </a>.',
    ),
  ),
  'SecretVersionsToStages?': type(SecretVersionsToStagesMapTypeSchema).and(
    type('unknown').describe(
      '<p>A list of all of the currently assigned <code>SecretVersionStage</code> staging labels and the <code>SecretVersionId</code> attached to each one. Staging labels are used to keep track of the different versions during the rotation process.</p> <note> <p>A version that does not have any <code>SecretVersionStage</code> is considered deprecated and subject to deletion. Such versions are not included in this list.</p> </note>',
    ),
  ),
  'OwningService?': type(OwningServiceTypeSchema).and(
    type('unknown').describe('Returns the name of the service that created the secret.'),
  ),
  'CreatedDate?': type(TimestampTypeSchema).and(
    type('unknown').describe('The date and time when a secret was created.'),
  ),
  'PrimaryRegion?': type(RegionTypeSchema).and(
    type('unknown').describe('The Region where Secrets Manager originated the secret.'),
  ),
}).describe(
  'A structure that contains the details about a secret. It does not include the encrypted <code>SecretString</code> and <code>SecretBinary</code> values. To get those values, use <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html">GetSecretValue</a> .',
)

export type SecretListEntry = typeof SecretListEntrySchema.infer

export const SecretListTypeSchema = type(SecretListEntrySchema).array()

export type SecretListType = typeof SecretListTypeSchema.infer

export const ListSecretsResponseSchema = type({
  'SecretList?': type(SecretListTypeSchema).and(
    type('unknown').describe('A list of the secrets in the account.'),
  ),
  'NextToken?': type(NextTokenTypeSchema).and(
    type('unknown').describe(
      "Secrets Manager includes this value if there's more output available than what is included in the current response. This can occur even when the response includes no values at all, such as when you ask for a filtered view of a long list. To get the next results, call <code>ListSecrets</code> again with this value.",
    ),
  ),
})

export type ListSecretsResponse = typeof ListSecretsResponseSchema.infer

export const FilterNameStringTypeSchema = type(
  "'description' | 'name' | 'tag-key' | 'tag-value' | 'primary-region' | 'owning-service' | 'all'",
)

export type FilterNameStringType = typeof FilterNameStringTypeSchema.infer

export const FilterValueStringTypeSchema = type('string')
  .and(/^\!?[a-zA-Z0-9 :_@\/\+\=\.\-\!]*$/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type FilterValueStringType = typeof FilterValueStringTypeSchema.infer

export const FilterValuesStringListSchema = type(type(FilterValueStringTypeSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type FilterValuesStringList = typeof FilterValuesStringListSchema.infer

export const FilterSchema = type({
  'Key?': type(FilterNameStringTypeSchema).and(
    type('unknown').describe(
      '<p>The following are keys you can use:</p> <ul> <li> <p> <b>description</b>: Prefix match, not case-sensitive.</p> </li> <li> <p> <b>name</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>tag-key</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>tag-value</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>primary-region</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>owning-service</b>: Prefix match, case-sensitive.</p> </li> <li> <p> <b>all</b>: Breaks the filter value string into words and then searches all attributes for matches. Not case-sensitive.</p> </li> </ul>',
    ),
  ),
  'Values?': type(FilterValuesStringListSchema).and(
    type('unknown').describe(
      '<p>The keyword to filter for.</p> <p>You can prefix your search value with an exclamation mark (<code>!</code>) in order to perform negation filters. </p>',
    ),
  ),
}).describe(
  'Allows you to add filters when you use the search function in Secrets Manager. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_search-secret.html">Find secrets in Secrets Manager</a>.',
)

export type Filter = typeof FilterSchema.infer

export const FiltersListTypeSchema = type(type(FilterSchema).array()).and(type('unknown[] <= 10'))

export type FiltersListType = typeof FiltersListTypeSchema.infer

export const SortOrderTypeSchema = type("'asc' | 'desc'")

export type SortOrderType = typeof SortOrderTypeSchema.infer

export const ListSecretsRequestSchema = type({
  'IncludePlannedDeletion?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to include secrets scheduled for deletion. By default, secrets scheduled for deletion aren't included.",
    ),
  ),
  'MaxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe(
      '<p>The number of results to include in the response.</p> <p>If there are more results available, in the response, Secrets Manager includes <code>NextToken</code>. To get the next results, call <code>ListSecrets</code> again with the value from <code>NextToken</code>.</p>',
    ),
  ),
  'NextToken?': type(NextTokenTypeSchema).and(
    type('unknown').describe(
      'A token that indicates where the output should continue from, if a previous call did not show all results. To get the next results, call <code>ListSecrets</code> again with this value.',
    ),
  ),
  'Filters?': type(FiltersListTypeSchema).and(
    type('unknown').describe('The filters to apply to the list of secrets.'),
  ),
  'SortOrder?': type(SortOrderTypeSchema).and(
    type('unknown').describe('Secrets are listed by <code>CreatedDate</code>. '),
  ),
})

export type ListSecretsRequest = typeof ListSecretsRequestSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the secret.')),
  'Name?': type(NameTypeSchema).and(type('unknown').describe('The name of the secret.')),
})

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const PutResourcePolicyRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret to attach the resource-based policy.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
  ResourcePolicy: type(NonEmptyResourcePolicyTypeSchema).and(
    type('unknown').describe(
      'A JSON-formatted string for an Amazon Web Services resource-based policy. For example policies, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html">Permissions policy examples</a>.',
    ),
  ),
  'BlockPublicPolicy?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to block resource-based policies that allow broad access to the secret, for example those that use a wildcard for the principal. By default, public policies aren't blocked.",
    ),
  ),
})

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const PublicPolicyExceptionSchema = type('unknown')

export type PublicPolicyException = typeof PublicPolicyExceptionSchema.infer

export const PutSecretValueResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the secret.')),
  'Name?': type(SecretNameTypeSchema).and(type('unknown').describe('The name of the secret.')),
  'VersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe('The unique identifier of the version of the secret.'),
  ),
  'VersionStages?': type(SecretVersionStagesTypeSchema).and(
    type('unknown').describe(
      'The list of staging labels that are currently attached to this version of the secret. Secrets Manager uses staging labels to track a version as it progresses through the secret rotation process.',
    ),
  ),
})

export type PutSecretValueResponse = typeof PutSecretValueResponseSchema.infer

export const PutSecretValueRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret to add a new version to.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p> <p>If the secret doesn\'t already exist, use <code>CreateSecret</code> instead.</p>',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenTypeSchema).and(
    type('unknown').describe(
      "<p>A unique identifier for the new version of the secret. </p> <note> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDKs to call this operation, then you can leave this parameter empty because they generate a random UUID for you. If you don't use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for new versions and include that value in the request. </p> </note> <p>This value helps ensure idempotency. Secrets Manager uses this value to prevent the accidental creation of duplicate versions if there are failures and retries during the Lambda rotation function processing. We recommend that you generate a <a href=\"https://wikipedia.org/wiki/Universally_unique_identifier\">UUID-type</a> value to ensure uniqueness within the specified secret. </p> <ul> <li> <p>If the <code>ClientRequestToken</code> value isn't already associated with a version of the secret then a new version of the secret is created. </p> </li> <li> <p>If a version with this value already exists and that version's <code>SecretString</code> or <code>SecretBinary</code> values are the same as those in the request then the request is ignored. The operation is idempotent. </p> </li> <li> <p>If a version with this value already exists and the version of the <code>SecretString</code> and <code>SecretBinary</code> values are different from those in the request, then the request fails because you can't modify a secret version. You can only create new versions to store new secret values.</p> </li> </ul> <p>This value becomes the <code>VersionId</code> of the new version.</p>",
    ),
  ),
  'SecretBinary?': type(SecretBinaryTypeSchema).and(
    type('unknown').describe(
      "<p>The binary data to encrypt and store in the new version of the secret. To use this parameter in the command-line tools, we recommend that you store your binary data in a file and then pass the contents of the file as a parameter. </p> <p>You must include <code>SecretBinary</code> or <code>SecretString</code>, but not both.</p> <p>You can't access this value from the Secrets Manager console.</p>",
    ),
  ),
  'SecretString?': type(SecretStringTypeSchema).and(
    type('unknown').describe(
      '<p>The text to encrypt and store in the new version of the secret. </p> <p>You must include <code>SecretBinary</code> or <code>SecretString</code>, but not both.</p> <p>We recommend you create the secret string as JSON key/value pairs, as shown in the example.</p>',
    ),
  ),
  'VersionStages?': type(SecretVersionStagesTypeSchema).and(
    type('unknown').describe(
      "<p>A list of staging labels to attach to this version of the secret. Secrets Manager uses staging labels to track versions of a secret through the rotation process.</p> <p>If you specify a staging label that's already associated with a different version of the same secret, then Secrets Manager removes the label from the other version and attaches it to this version. If you specify <code>AWSCURRENT</code>, and it is already attached to another version, then Secrets Manager also moves the staging label <code>AWSPREVIOUS</code> to the version that <code>AWSCURRENT</code> was removed from.</p> <p>If you don't include <code>VersionStages</code>, then Secrets Manager automatically moves the staging label <code>AWSCURRENT</code> to this version.</p>",
    ),
  ),
})

export type PutSecretValueRequest = typeof PutSecretValueRequestSchema.infer

export const RemoveRegionsFromReplicationResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the primary secret.')),
  'ReplicationStatus?': type(ReplicationStatusListTypeSchema).and(
    type('unknown').describe('The status of replicas for this secret after you remove Regions.'),
  ),
})

export type RemoveRegionsFromReplicationResponse =
  typeof RemoveRegionsFromReplicationResponseSchema.infer

export const RemoveReplicaRegionListTypeSchema = type(type(RegionTypeSchema).array()).and(
  type('unknown[] >= 1'),
)

export type RemoveReplicaRegionListType = typeof RemoveReplicaRegionListTypeSchema.infer

export const RemoveRegionsFromReplicationRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe('The ARN or name of the secret.'),
  ),
  RemoveReplicaRegions: type(RemoveReplicaRegionListTypeSchema).and(
    type('unknown').describe('The Regions of the replicas to remove.'),
  ),
})

export type RemoveRegionsFromReplicationRequest =
  typeof RemoveRegionsFromReplicationRequestSchema.infer

export const ReplicateSecretToRegionsResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the primary secret.')),
  'ReplicationStatus?': type(ReplicationStatusListTypeSchema).and(
    type('unknown').describe('The status of replication.'),
  ),
})

export type ReplicateSecretToRegionsResponse = typeof ReplicateSecretToRegionsResponseSchema.infer

export const ReplicateSecretToRegionsRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe('The ARN or name of the secret to replicate.'),
  ),
  AddReplicaRegions: type(AddReplicaRegionListTypeSchema).and(
    type('unknown').describe('A list of Regions in which to replicate the secret.'),
  ),
  'ForceOverwriteReplicaSecret?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      "Specifies whether to overwrite a secret with the same name in the destination Region. By default, secrets aren't overwritten.",
    ),
  ),
})

export type ReplicateSecretToRegionsRequest = typeof ReplicateSecretToRegionsRequestSchema.infer

export const RestoreSecretResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(
    type('unknown').describe('The ARN of the secret that was restored.'),
  ),
  'Name?': type(SecretNameTypeSchema).and(
    type('unknown').describe('The name of the secret that was restored.'),
  ),
})

export type RestoreSecretResponse = typeof RestoreSecretResponseSchema.infer

export const RestoreSecretRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret to restore.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
})

export type RestoreSecretRequest = typeof RestoreSecretRequestSchema.infer

export const RotateSecretResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(type('unknown').describe('The ARN of the secret.')),
  'Name?': type(SecretNameTypeSchema).and(type('unknown').describe('The name of the secret.')),
  'VersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe('The ID of the new version of the secret.'),
  ),
})

export type RotateSecretResponse = typeof RotateSecretResponseSchema.infer

export const RotateSecretRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret to rotate.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenTypeSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for the new version of the secret that helps ensure idempotency. Secrets Manager uses this value to prevent the accidental creation of duplicate versions if there are failures and retries during rotation. This value becomes the <code>VersionId</code> of the new version.</p> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDK to call this operation, then you can leave this parameter empty. The CLI or SDK generates a random UUID for you and includes that in the request for this parameter. If you don\'t use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for new versions and include that value in the request.</p> <p>You only need to specify this value if you implement your own retry logic and you want to ensure that Secrets Manager doesn\'t attempt to create a secret version twice. We recommend that you generate a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID-type</a> value to ensure uniqueness within the specified secret. </p>',
    ),
  ),
  'RotationLambdaARN?': type(RotationLambdaARNTypeSchema).and(
    type('unknown').describe(
      '<p>For secrets that use a Lambda rotation function to rotate, the ARN of the Lambda rotation function. </p> <p>For secrets that use <i>managed rotation</i>, omit this field. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html">Managed rotation</a> in the <i>Secrets Manager User Guide</i>.</p>',
    ),
  ),
  'RotationRules?': type(RotationRulesTypeSchema).and(
    type('unknown').describe(
      'A structure that defines the rotation configuration for this secret.',
    ),
  ),
  'RotateImmediately?': type(BooleanTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to rotate the secret immediately or wait until the next scheduled rotation window. The rotation schedule is defined in <a>RotateSecretRequest$RotationRules</a>.</p> <p>For secrets that use a Lambda rotation function to rotate, if you don\'t immediately rotate the secret, Secrets Manager tests the rotation configuration by running the <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_how.html"> <code>testSecret</code> step</a> of the Lambda rotation function. The test creates an <code>AWSPENDING</code> version of the secret and then removes it.</p> <p>By default, Secrets Manager rotates the secret immediately.</p>',
    ),
  ),
})

export type RotateSecretRequest = typeof RotateSecretRequestSchema.infer

export const StopReplicationToReplicaResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(
    type('unknown').describe(
      'The ARN of the promoted secret. The ARN is the same as the original primary secret except the Region is changed.',
    ),
  ),
})

export type StopReplicationToReplicaResponse = typeof StopReplicationToReplicaResponseSchema.infer

export const StopReplicationToReplicaRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe('The ARN of the primary secret. '),
  ),
})

export type StopReplicationToReplicaRequest = typeof StopReplicationToReplicaRequestSchema.infer

export const TagResourceRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The identifier for the secret to attach tags to. You can specify either the Amazon Resource Name (ARN) or the friendly name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
  Tags: type(TagListTypeSchema).and(
    type('unknown').describe(
      '<p>The tags to attach to the secret as a JSON text string argument. Each element in the list consists of a <code>Key</code> and a <code>Value</code>.</p> <p>For storing multiple values, we recommend that you use a JSON text string argument and specify key/value pairs. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html">Specifying parameter values for the Amazon Web Services CLI</a> in the Amazon Web Services CLI User Guide.</p>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TagKeyListTypeSchema = type(TagKeyTypeSchema).array()

export type TagKeyListType = typeof TagKeyListTypeSchema.infer

export const UntagResourceRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
  TagKeys: type(TagKeyListTypeSchema).and(
    type('unknown').describe(
      '<p>A list of tag key names to remove from the secret. You don\'t specify the value. Both the key and its associated value are removed.</p> <p>This parameter requires a JSON text string argument.</p> <p>For storing multiple values, we recommend that you use a JSON text string argument and specify key/value pairs. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html">Specifying parameter values for the Amazon Web Services CLI</a> in the Amazon Web Services CLI User Guide.</p>',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateSecretResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(
    type('unknown').describe('The ARN of the secret that was updated.'),
  ),
  'Name?': type(SecretNameTypeSchema).and(
    type('unknown').describe('The name of the secret that was updated.'),
  ),
  'VersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe(
      'If Secrets Manager created a new version of the secret during this operation, then <code>VersionId</code> contains the unique identifier of the new version.',
    ),
  ),
})

export type UpdateSecretResponse = typeof UpdateSecretResponseSchema.infer

export const UpdateSecretRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or name of the secret.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenTypeSchema).and(
    type('unknown').describe(
      "<p>If you include <code>SecretString</code> or <code>SecretBinary</code>, then Secrets Manager creates a new version for the secret, and this parameter specifies the unique identifier for the new version.</p> <note> <p>If you use the Amazon Web Services CLI or one of the Amazon Web Services SDKs to call this operation, then you can leave this parameter empty. The CLI or SDK generates a random UUID for you and includes it as the value for this parameter in the request. If you don't use the SDK and instead generate a raw HTTP request to the Secrets Manager service endpoint, then you must generate a <code>ClientRequestToken</code> yourself for the new version and include the value in the request.</p> </note> <p>This value becomes the <code>VersionId</code> of the new version.</p>",
    ),
  ),
  'Description?': type(DescriptionTypeSchema).and(
    type('unknown').describe('The description of the secret.'),
  ),
  'KmsKeyId?': type(KmsKeyIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN, key ID, or alias of the KMS key that Secrets Manager uses to encrypt new secret versions as well as any existing versions with the staging labels <code>AWSCURRENT</code>, <code>AWSPENDING</code>, or <code>AWSPREVIOUS</code>. If you don\'t have <code>kms:Encrypt</code> permission to the new key, Secrets Manager does not re-ecrypt existing secret versions with the new key. For more information about versions and staging labels, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/getting-started.html#term_version">Concepts: Version</a>.</p> <p>A key alias is always prefixed by <code>alias/</code>, for example <code>alias/aws/secretsmanager</code>. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/alias-about.html">About aliases</a>.</p> <p>If you set this to an empty string, Secrets Manager uses the Amazon Web Services managed key <code>aws/secretsmanager</code>. If this key doesn\'t already exist in your account, then Secrets Manager creates it for you automatically. All users and roles in the Amazon Web Services account automatically have access to use <code>aws/secretsmanager</code>. Creating <code>aws/secretsmanager</code> can result in a one-time significant delay in returning the result. </p> <important> <p>You can only use the Amazon Web Services managed key <code>aws/secretsmanager</code> if you call this operation using credentials from the same Amazon Web Services account that owns the secret. If the secret is in a different account, then you must use a customer managed key and provide the ARN of that KMS key in this field. The user making the call must have permissions to both the secret and the KMS key in their respective accounts.</p> </important>',
    ),
  ),
  'SecretBinary?': type(SecretBinaryTypeSchema).and(
    type('unknown').describe(
      "<p>The binary data to encrypt and store in the new version of the secret. We recommend that you store your binary data in a file and then pass the contents of the file as a parameter. </p> <p>Either <code>SecretBinary</code> or <code>SecretString</code> must have a value, but not both.</p> <p>You can't access this parameter in the Secrets Manager console.</p>",
    ),
  ),
  'SecretString?': type(SecretStringTypeSchema).and(
    type('unknown').describe(
      '<p>The text data to encrypt and store in the new version of the secret. We recommend you use a JSON structure of key/value pairs for your secret value. </p> <p>Either <code>SecretBinary</code> or <code>SecretString</code> must have a value, but not both. </p>',
    ),
  ),
})

export type UpdateSecretRequest = typeof UpdateSecretRequestSchema.infer

export const UpdateSecretVersionStageResponseSchema = type({
  'ARN?': type(SecretARNTypeSchema).and(
    type('unknown').describe('The ARN of the secret that was updated.'),
  ),
  'Name?': type(SecretNameTypeSchema).and(
    type('unknown').describe('The name of the secret that was updated.'),
  ),
})

export type UpdateSecretVersionStageResponse = typeof UpdateSecretVersionStageResponseSchema.infer

export const UpdateSecretVersionStageRequestSchema = type({
  SecretId: type(SecretIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ARN or the name of the secret with the version and staging labelsto modify.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
    ),
  ),
  VersionStage: type(SecretVersionStageTypeSchema).and(
    type('unknown').describe('The staging label to add to this version.'),
  ),
  'RemoveFromVersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe(
      'The ID of the version that the staging label is to be removed from. If the staging label you are trying to attach to one version is already attached to a different version, then you must include this parameter and specify the version that the label is to be removed from. If the label is attached and you either do not specify this parameter, or the version ID does not match, then the operation fails.',
    ),
  ),
  'MoveToVersionId?': type(SecretVersionIdTypeSchema).and(
    type('unknown').describe(
      '<p>The ID of the version to add the staging label to. To remove a label from a version, then do not specify this parameter.</p> <p>If the staging label is already attached to a different version of the secret, then you must also specify the <code>RemoveFromVersionId</code> parameter. </p>',
    ),
  ),
})

export type UpdateSecretVersionStageRequest = typeof UpdateSecretVersionStageRequestSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ValidationErrorsEntrySchema = type({
  'CheckName?': type(NameTypeSchema).and(
    type('unknown').describe('Checks the name of the policy.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'Displays error messages if validation encounters problems during validation of the resource policy.',
    ),
  ),
}).describe('Displays errors that occurred during validation of the resource policy.')

export type ValidationErrorsEntry = typeof ValidationErrorsEntrySchema.infer

export const ValidationErrorsTypeSchema = type(ValidationErrorsEntrySchema).array()

export type ValidationErrorsType = typeof ValidationErrorsTypeSchema.infer

export const ValidateResourcePolicyResponseSchema = type({
  'PolicyValidationPassed?': type(BooleanTypeSchema).and(
    type('unknown').describe('True if your policy passes validation, otherwise false.'),
  ),
  'ValidationErrors?': type(ValidationErrorsTypeSchema).and(
    type('unknown').describe("Validation errors if your policy didn't pass validation."),
  ),
})

export type ValidateResourcePolicyResponse = typeof ValidateResourcePolicyResponseSchema.infer

export const ValidateResourcePolicyRequestSchema = type({
  'SecretId?': type(SecretIdTypeSchema).and(
    type('unknown').describe('This field is reserved for internal use.'),
  ),
  ResourcePolicy: type(NonEmptyResourcePolicyTypeSchema).and(
    type('unknown').describe(
      'A JSON-formatted string that contains an Amazon Web Services resource-based policy. The policy in the string identifies who can access or manage this secret and its versions. For example policies, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html">Permissions policy examples</a>.',
    ),
  ),
})

export type ValidateResourcePolicyRequest = typeof ValidateResourcePolicyRequestSchema.infer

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

export const postXAmzTargetSecretsmanagerCancelRotateSecretHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.CancelRotateSecret'",
    })['~standard'],
  },
  json: { '~standard': CancelRotateSecretRequestSchema['~standard'] },
  response: { '~standard': CancelRotateSecretResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerCreateSecretHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.CreateSecret'",
    })['~standard'],
  },
  json: { '~standard': CreateSecretRequestSchema['~standard'] },
  response: { '~standard': CreateSecretResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerDeleteResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.DeleteResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': DeleteResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerDeleteSecretHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.DeleteSecret'",
    })['~standard'],
  },
  json: { '~standard': DeleteSecretRequestSchema['~standard'] },
  response: { '~standard': DeleteSecretResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerDescribeSecretHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.DescribeSecret'",
    })['~standard'],
  },
  json: { '~standard': DescribeSecretRequestSchema['~standard'] },
  response: { '~standard': DescribeSecretResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerGetRandomPasswordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.GetRandomPassword'",
    })['~standard'],
  },
  json: { '~standard': GetRandomPasswordRequestSchema['~standard'] },
  response: { '~standard': GetRandomPasswordResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerGetResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.GetResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': GetResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': GetResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerGetSecretValueHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.GetSecretValue'",
    })['~standard'],
  },
  json: { '~standard': GetSecretValueRequestSchema['~standard'] },
  response: { '~standard': GetSecretValueResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerListSecretVersionIdsHandler = defineHandler({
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
      'x-amz-target': "'secretsmanager.ListSecretVersionIds'",
    })['~standard'],
  },
  json: { '~standard': ListSecretVersionIdsRequestSchema['~standard'] },
  response: { '~standard': ListSecretVersionIdsResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerListSecretsHandler = defineHandler({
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
      'x-amz-target': "'secretsmanager.ListSecrets'",
    })['~standard'],
  },
  json: { '~standard': ListSecretsRequestSchema['~standard'] },
  response: { '~standard': ListSecretsResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerPutResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.PutResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': PutResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': PutResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerPutSecretValueHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.PutSecretValue'",
    })['~standard'],
  },
  json: { '~standard': PutSecretValueRequestSchema['~standard'] },
  response: { '~standard': PutSecretValueResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerRemoveRegionsFromReplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.RemoveRegionsFromReplication'",
    })['~standard'],
  },
  json: { '~standard': RemoveRegionsFromReplicationRequestSchema['~standard'] },
  response: { '~standard': RemoveRegionsFromReplicationResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerReplicateSecretToRegionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.ReplicateSecretToRegions'",
    })['~standard'],
  },
  json: { '~standard': ReplicateSecretToRegionsRequestSchema['~standard'] },
  response: { '~standard': ReplicateSecretToRegionsResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerRestoreSecretHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.RestoreSecret'",
    })['~standard'],
  },
  json: { '~standard': RestoreSecretRequestSchema['~standard'] },
  response: { '~standard': RestoreSecretResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerRotateSecretHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.RotateSecret'",
    })['~standard'],
  },
  json: { '~standard': RotateSecretRequestSchema['~standard'] },
  response: { '~standard': RotateSecretResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerStopReplicationToReplicaHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.StopReplicationToReplica'",
    })['~standard'],
  },
  json: { '~standard': StopReplicationToReplicaRequestSchema['~standard'] },
  response: { '~standard': StopReplicationToReplicaResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerUpdateSecretHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.UpdateSecret'",
    })['~standard'],
  },
  json: { '~standard': UpdateSecretRequestSchema['~standard'] },
  response: { '~standard': UpdateSecretResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerUpdateSecretVersionStageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.UpdateSecretVersionStage'",
    })['~standard'],
  },
  json: { '~standard': UpdateSecretVersionStageRequestSchema['~standard'] },
  response: { '~standard': UpdateSecretVersionStageResponseSchema['~standard'] },
})

export const postXAmzTargetSecretsmanagerValidateResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'secretsmanager.ValidateResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': ValidateResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': ValidateResourcePolicyResponseSchema['~standard'] },
})
