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

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceConflictExceptionSchema = Type.Any({ ref: 'ResourceConflictException' })

export type ResourceConflictException = Static<typeof ResourceConflictExceptionSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const BotNameSchema = Type.String({ ref: 'BotName', maxLength: 50 })

export type BotName = Static<typeof BotNameSchema>

export const LexRegionSchema = Type.String({ ref: 'LexRegion', maxLength: 60 })

export type LexRegion = Static<typeof LexRegionSchema>

export const AliasArnSchema = Type.String({ ref: 'AliasArn', minLength: 1, maxLength: 100 })

export type AliasArn = Static<typeof AliasArnSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const AssociateDefaultVocabularyResponseSchema = Type.Object(
  {},
  { ref: 'AssociateDefaultVocabularyResponse' },
)

export type AssociateDefaultVocabularyResponse = Static<
  typeof AssociateDefaultVocabularyResponseSchema
>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const AssociationIdSchema = Type.String({
  ref: 'AssociationId',
  minLength: 1,
  maxLength: 100,
})

export type AssociationId = Static<typeof AssociationIdSchema>

export const AssociateInstanceStorageConfigResponseSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({
          description:
            'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateInstanceStorageConfigResponse' },
)

export type AssociateInstanceStorageConfigResponse = Static<
  typeof AssociateInstanceStorageConfigResponseSchema
>

export const StorageTypeSchema = Type.Union(
  [
    Type.Literal('S3'),
    Type.Literal('KINESIS_VIDEO_STREAM'),
    Type.Literal('KINESIS_STREAM'),
    Type.Literal('KINESIS_FIREHOSE'),
  ],
  { ref: 'StorageType' },
)

export type StorageType = Static<typeof StorageTypeSchema>

export const BucketNameSchema = Type.String({ ref: 'BucketName', minLength: 1, maxLength: 128 })

export type BucketName = Static<typeof BucketNameSchema>

export const PrefixSchema = Type.String({ ref: 'Prefix', minLength: 1, maxLength: 128 })

export type Prefix = Static<typeof PrefixSchema>

export const EncryptionTypeSchema = Type.Literal('KMS', { ref: 'EncryptionType' })

export type EncryptionType = Static<typeof EncryptionTypeSchema>

export const KeyIdSchema = Type.String({ ref: 'KeyId', minLength: 1, maxLength: 128 })

export type KeyId = Static<typeof KeyIdSchema>

export const EncryptionConfigSchema = Type.Object(
  {
    EncryptionType: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({ description: 'The type of encryption.' }),
    ]),
    KeyId: Type.Intersect([
      KeyIdSchema,
      Type.Any({
        description:
          '<p>The full ARN of the encryption key. </p> <note> <p>Be sure to provide the full ARN of the encryption key, not just the ID.</p> <p>Amazon Connect supports only KMS keys with the default key spec of <a href="https://docs.aws.amazon.com/kms/latest/developerguide/asymmetric-key-specs.html#key-spec-symmetric-default"> <code>SYMMETRIC_DEFAULT</code> </a>. </p> </note>',
      }),
    ]),
  },
  { ref: 'EncryptionConfig', description: 'The encryption configuration.' },
)

export type EncryptionConfig = Static<typeof EncryptionConfigSchema>

export const S3ConfigSchema = Type.Object(
  {
    BucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The S3 bucket name.' }),
    ]),
    BucketPrefix: Type.Intersect([
      PrefixSchema,
      Type.Any({ description: 'The S3 bucket prefix.' }),
    ]),
    EncryptionConfig: Type.Optional(
      Type.Intersect([
        EncryptionConfigSchema,
        Type.Any({ description: 'The Amazon S3 encryption configuration.' }),
      ]),
    ),
  },
  {
    ref: 'S3Config',
    description: 'Information about the Amazon Simple Storage Service (Amazon S3) storage type.',
  },
)

export type S3Config = Static<typeof S3ConfigSchema>

export const HoursSchema = Type.Integer({ ref: 'Hours', minimum: 0, maximum: 87600 })

export type Hours = Static<typeof HoursSchema>

export const KinesisVideoStreamConfigSchema = Type.Object(
  {
    Prefix: Type.Intersect([
      PrefixSchema,
      Type.Any({ description: 'The prefix of the video stream.' }),
    ]),
    RetentionPeriodHours: Type.Intersect([
      HoursSchema,
      Type.Any({
        description:
          '<p>The number of hours data is retained in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p>',
      }),
    ]),
    EncryptionConfig: Type.Intersect([
      EncryptionConfigSchema,
      Type.Any({ description: 'The encryption configuration.' }),
    ]),
  },
  {
    ref: 'KinesisVideoStreamConfig',
    description: 'Configuration information of a Kinesis video stream.',
  },
)

export type KinesisVideoStreamConfig = Static<typeof KinesisVideoStreamConfigSchema>

export const ARNSchema = Type.String({ ref: 'ARN' })

export type ARN = Static<typeof ARNSchema>

export const KinesisStreamConfigSchema = Type.Object(
  {
    StreamArn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the data stream.' }),
    ]),
  },
  {
    ref: 'KinesisStreamConfig',
    description: 'Configuration information of a Kinesis data stream.',
  },
)

export type KinesisStreamConfig = Static<typeof KinesisStreamConfigSchema>

export const KinesisFirehoseConfigSchema = Type.Object(
  {
    FirehoseArn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the delivery stream.' }),
    ]),
  },
  {
    ref: 'KinesisFirehoseConfig',
    description: 'Configuration information of a Kinesis Data Firehose delivery stream.',
  },
)

export type KinesisFirehoseConfig = Static<typeof KinesisFirehoseConfigSchema>

export const QuickConnectIdSchema = Type.String({ ref: 'QuickConnectId' })

export type QuickConnectId = Static<typeof QuickConnectIdSchema>

export const QueueIdSchema = Type.String({ ref: 'QueueId' })

export type QueueId = Static<typeof QueueIdSchema>

export const ChannelSchema = Type.Union(
  [Type.Literal('VOICE'), Type.Literal('CHAT'), Type.Literal('TASK')],
  { ref: 'Channel' },
)

export type Channel = Static<typeof ChannelSchema>

export const RoutingProfileQueueReferenceSchema = Type.Object(
  {
    QueueId: Type.Intersect([
      QueueIdSchema,
      Type.Any({ description: 'The identifier for the queue.' }),
    ]),
    Channel: Type.Intersect([
      ChannelSchema,
      Type.Any({
        description:
          'The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.',
      }),
    ]),
  },
  {
    ref: 'RoutingProfileQueueReference',
    description: 'Contains the channel and queue identifier for a routing profile.',
  },
)

export type RoutingProfileQueueReference = Static<typeof RoutingProfileQueueReferenceSchema>

export const PrioritySchema = Type.Integer({ ref: 'Priority', minimum: 1, maximum: 99 })

export type Priority = Static<typeof PrioritySchema>

export const DelaySchema = Type.Integer({ ref: 'Delay', minimum: 0, maximum: 9999 })

export type Delay = Static<typeof DelaySchema>

export const RoutingProfileQueueConfigSchema = Type.Object(
  {
    QueueReference: Type.Intersect([
      RoutingProfileQueueReferenceSchema,
      Type.Any({ description: 'Contains information about a queue resource.' }),
    ]),
    Priority: Type.Intersect([
      PrioritySchema,
      Type.Any({
        description:
          'The order in which contacts are to be handled for the queue. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a>.',
      }),
    ]),
    Delay: Type.Intersect([
      DelaySchema,
      Type.Any({
        description:
          'The delay, in seconds, a contact should be in the queue before they are routed to an available agent. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a> in the <i>Amazon Connect Administrator Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'RoutingProfileQueueConfig',
    description:
      'Contains information about the queue and channel for which priority and delay can be set.',
  },
)

export type RoutingProfileQueueConfig = Static<typeof RoutingProfileQueueConfigSchema>

export const AssociateSecurityKeyResponseSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({
          description:
            'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateSecurityKeyResponse' },
)

export type AssociateSecurityKeyResponse = Static<typeof AssociateSecurityKeyResponseSchema>

export const PhoneNumberIdSchema = Type.String({ ref: 'PhoneNumberId' })

export type PhoneNumberId = Static<typeof PhoneNumberIdSchema>

export const ClaimPhoneNumberResponseSchema = Type.Object(
  {
    PhoneNumberId: Type.Optional(
      Type.Intersect([
        PhoneNumberIdSchema,
        Type.Any({ description: 'A unique identifier for the phone number.' }),
      ]),
    ),
    PhoneNumberArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      ]),
    ),
  },
  { ref: 'ClaimPhoneNumberResponse' },
)

export type ClaimPhoneNumberResponse = Static<typeof ClaimPhoneNumberResponseSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const IdempotencyExceptionSchema = Type.Any({ ref: 'IdempotencyException' })

export type IdempotencyException = Static<typeof IdempotencyExceptionSchema>

export const AgentStatusIdSchema = Type.String({ ref: 'AgentStatusId' })

export type AgentStatusId = Static<typeof AgentStatusIdSchema>

export const CreateAgentStatusResponseSchema = Type.Object(
  {
    AgentStatusARN: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the agent status.' }),
      ]),
    ),
    AgentStatusId: Type.Optional(
      Type.Intersect([
        AgentStatusIdSchema,
        Type.Any({ description: 'The identifier of the agent status.' }),
      ]),
    ),
  },
  { ref: 'CreateAgentStatusResponse' },
)

export type CreateAgentStatusResponse = Static<typeof CreateAgentStatusResponseSchema>

export const DuplicateResourceExceptionSchema = Type.Any({ ref: 'DuplicateResourceException' })

export type DuplicateResourceException = Static<typeof DuplicateResourceExceptionSchema>

export const ContactFlowIdSchema = Type.String({ ref: 'ContactFlowId', maxLength: 500 })

export type ContactFlowId = Static<typeof ContactFlowIdSchema>

export const CreateContactFlowResponseSchema = Type.Object(
  {
    ContactFlowId: Type.Optional(
      Type.Intersect([
        ContactFlowIdSchema,
        Type.Any({ description: 'The identifier of the flow.' }),
      ]),
    ),
    ContactFlowArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
      ]),
    ),
  },
  { ref: 'CreateContactFlowResponse' },
)

export type CreateContactFlowResponse = Static<typeof CreateContactFlowResponseSchema>

export const InvalidContactFlowExceptionSchema = Type.Any({ ref: 'InvalidContactFlowException' })

export type InvalidContactFlowException = Static<typeof InvalidContactFlowExceptionSchema>

export const ContactFlowModuleIdSchema = Type.String({
  ref: 'ContactFlowModuleId',
  minLength: 1,
  maxLength: 256,
})

export type ContactFlowModuleId = Static<typeof ContactFlowModuleIdSchema>

export const CreateContactFlowModuleResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ContactFlowModuleIdSchema,
        Type.Any({ description: 'The identifier of the flow module.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the flow module.' }),
      ]),
    ),
  },
  { ref: 'CreateContactFlowModuleResponse' },
)

export type CreateContactFlowModuleResponse = Static<typeof CreateContactFlowModuleResponseSchema>

export const InvalidContactFlowModuleExceptionSchema = Type.Any({
  ref: 'InvalidContactFlowModuleException',
})

export type InvalidContactFlowModuleException = Static<
  typeof InvalidContactFlowModuleExceptionSchema
>

export const HoursOfOperationIdSchema = Type.String({ ref: 'HoursOfOperationId' })

export type HoursOfOperationId = Static<typeof HoursOfOperationIdSchema>

export const CreateHoursOfOperationResponseSchema = Type.Object(
  {
    HoursOfOperationId: Type.Optional(
      Type.Intersect([
        HoursOfOperationIdSchema,
        Type.Any({ description: 'The identifier for the hours of operation.' }),
      ]),
    ),
    HoursOfOperationArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the hours of operation.' }),
      ]),
    ),
  },
  { ref: 'CreateHoursOfOperationResponse' },
)

export type CreateHoursOfOperationResponse = Static<typeof CreateHoursOfOperationResponseSchema>

export const HoursOfOperationDaysSchema = Type.Union(
  [
    Type.Literal('SUNDAY'),
    Type.Literal('MONDAY'),
    Type.Literal('TUESDAY'),
    Type.Literal('WEDNESDAY'),
    Type.Literal('THURSDAY'),
    Type.Literal('FRIDAY'),
    Type.Literal('SATURDAY'),
  ],
  { ref: 'HoursOfOperationDays' },
)

export type HoursOfOperationDays = Static<typeof HoursOfOperationDaysSchema>

export const Hours24FormatSchema = Type.Integer({ ref: 'Hours24Format', minimum: 0, maximum: 23 })

export type Hours24Format = Static<typeof Hours24FormatSchema>

export const MinutesLimit60Schema = Type.Integer({ ref: 'MinutesLimit60', minimum: 0, maximum: 59 })

export type MinutesLimit60 = Static<typeof MinutesLimit60Schema>

export const HoursOfOperationTimeSliceSchema = Type.Object(
  {
    Hours: Type.Intersect([Hours24FormatSchema, Type.Any({ description: 'The hours.' })]),
    Minutes: Type.Intersect([MinutesLimit60Schema, Type.Any({ description: 'The minutes.' })]),
  },
  {
    ref: 'HoursOfOperationTimeSlice',
    description: 'The start time or end time for an hours of operation.',
  },
)

export type HoursOfOperationTimeSlice = Static<typeof HoursOfOperationTimeSliceSchema>

export const HoursOfOperationConfigSchema = Type.Object(
  {
    Day: Type.Intersect([
      HoursOfOperationDaysSchema,
      Type.Any({ description: 'The day that the hours of operation applies to.' }),
    ]),
    StartTime: Type.Intersect([
      HoursOfOperationTimeSliceSchema,
      Type.Any({ description: 'The start time that your contact center opens.' }),
    ]),
    EndTime: Type.Intersect([
      HoursOfOperationTimeSliceSchema,
      Type.Any({ description: 'The end time that your contact center closes.' }),
    ]),
  },
  {
    ref: 'HoursOfOperationConfig',
    description: 'Contains information about the hours of operation.',
  },
)

export type HoursOfOperationConfig = Static<typeof HoursOfOperationConfigSchema>

export const InstanceIdSchema = Type.String({ ref: 'InstanceId', minLength: 1, maxLength: 100 })

export type InstanceId = Static<typeof InstanceIdSchema>

export const CreateInstanceResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'The identifier for the instance.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
      ]),
    ),
  },
  { ref: 'CreateInstanceResponse' },
)

export type CreateInstanceResponse = Static<typeof CreateInstanceResponseSchema>

export const IntegrationAssociationIdSchema = Type.String({
  ref: 'IntegrationAssociationId',
  minLength: 1,
  maxLength: 200,
})

export type IntegrationAssociationId = Static<typeof IntegrationAssociationIdSchema>

export const CreateIntegrationAssociationResponseSchema = Type.Object(
  {
    IntegrationAssociationId: Type.Optional(
      Type.Intersect([
        IntegrationAssociationIdSchema,
        Type.Any({ description: 'The identifier for the integration association.' }),
      ]),
    ),
    IntegrationAssociationArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the association.' }),
      ]),
    ),
  },
  { ref: 'CreateIntegrationAssociationResponse' },
)

export type CreateIntegrationAssociationResponse = Static<
  typeof CreateIntegrationAssociationResponseSchema
>

export const ParticipantTokenSchema = Type.String({
  ref: 'ParticipantToken',
  minLength: 1,
  maxLength: 1000,
})

export type ParticipantToken = Static<typeof ParticipantTokenSchema>

export const ISO8601DatetimeSchema = Type.String({ ref: 'ISO8601Datetime' })

export type ISO8601Datetime = Static<typeof ISO8601DatetimeSchema>

export const ParticipantTokenCredentialsSchema = Type.Object(
  {
    ParticipantToken: Type.Optional(
      Type.Intersect([
        ParticipantTokenSchema,
        Type.Any({
          description:
            'The token used by the chat participant to call <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a>. The participant token is valid for the lifetime of a chat participant. ',
        }),
      ]),
    ),
    Expiry: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeSchema,
        Type.Any({
          description:
            "The expiration of the token. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
        }),
      ]),
    ),
  },
  { ref: 'ParticipantTokenCredentials', description: 'The credentials used by the participant.' },
)

export type ParticipantTokenCredentials = Static<typeof ParticipantTokenCredentialsSchema>

export const ParticipantIdSchema = Type.String({
  ref: 'ParticipantId',
  minLength: 1,
  maxLength: 256,
})

export type ParticipantId = Static<typeof ParticipantIdSchema>

export const CreateParticipantResponseSchema = Type.Object(
  {
    ParticipantCredentials: Type.Optional(
      Type.Intersect([
        ParticipantTokenCredentialsSchema,
        Type.Any({
          description:
            'The token used by the chat participant to call <code>CreateParticipantConnection</code>. The participant token is valid for the lifetime of a chat participant.',
        }),
      ]),
    ),
    ParticipantId: Type.Optional(
      Type.Intersect([
        ParticipantIdSchema,
        Type.Any({
          description:
            'The identifier for a chat participant. The participantId for a chat participant is the same throughout the chat lifecycle.',
        }),
      ]),
    ),
  },
  { ref: 'CreateParticipantResponse' },
)

export type CreateParticipantResponse = Static<typeof CreateParticipantResponseSchema>

export const ParticipantRoleSchema = Type.Union(
  [
    Type.Literal('AGENT'),
    Type.Literal('CUSTOMER'),
    Type.Literal('SYSTEM'),
    Type.Literal('CUSTOM_BOT'),
  ],
  { ref: 'ParticipantRole' },
)

export type ParticipantRole = Static<typeof ParticipantRoleSchema>

export const DisplayNameSchema = Type.String({ ref: 'DisplayName', minLength: 1, maxLength: 256 })

export type DisplayName = Static<typeof DisplayNameSchema>

export const CreateQueueResponseSchema = Type.Object(
  {
    QueueArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the queue.' }),
      ]),
    ),
    QueueId: Type.Optional(
      Type.Intersect([QueueIdSchema, Type.Any({ description: 'The identifier for the queue.' })]),
    ),
  },
  { ref: 'CreateQueueResponse' },
)

export type CreateQueueResponse = Static<typeof CreateQueueResponseSchema>

export const OutboundCallerIdNameSchema = Type.String({
  ref: 'OutboundCallerIdName',
  minLength: 1,
  maxLength: 255,
})

export type OutboundCallerIdName = Static<typeof OutboundCallerIdNameSchema>

export const CreateQuickConnectResponseSchema = Type.Object(
  {
    QuickConnectARN: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the quick connect. ' }),
      ]),
    ),
    QuickConnectId: Type.Optional(
      Type.Intersect([
        QuickConnectIdSchema,
        Type.Any({ description: 'The identifier for the quick connect. ' }),
      ]),
    ),
  },
  { ref: 'CreateQuickConnectResponse' },
)

export type CreateQuickConnectResponse = Static<typeof CreateQuickConnectResponseSchema>

export const QuickConnectTypeSchema = Type.Union(
  [Type.Literal('USER'), Type.Literal('QUEUE'), Type.Literal('PHONE_NUMBER')],
  { ref: 'QuickConnectType' },
)

export type QuickConnectType = Static<typeof QuickConnectTypeSchema>

export const UserIdSchema = Type.String({ ref: 'UserId' })

export type UserId = Static<typeof UserIdSchema>

export const UserQuickConnectConfigSchema = Type.Object(
  {
    UserId: Type.Intersect([
      UserIdSchema,
      Type.Any({ description: 'The identifier of the user.' }),
    ]),
    ContactFlowId: Type.Intersect([
      ContactFlowIdSchema,
      Type.Any({ description: 'The identifier of the flow.' }),
    ]),
  },
  {
    ref: 'UserQuickConnectConfig',
    description:
      'Contains information about the quick connect configuration settings for a user. The contact flow must be of type Transfer to Agent.',
  },
)

export type UserQuickConnectConfig = Static<typeof UserQuickConnectConfigSchema>

export const QueueQuickConnectConfigSchema = Type.Object(
  {
    QueueId: Type.Intersect([
      QueueIdSchema,
      Type.Any({ description: 'The identifier for the queue.' }),
    ]),
    ContactFlowId: Type.Intersect([
      ContactFlowIdSchema,
      Type.Any({ description: 'The identifier of the flow.' }),
    ]),
  },
  {
    ref: 'QueueQuickConnectConfig',
    description:
      'Contains information about a queue for a quick connect. The flow must be of type Transfer to Queue.',
  },
)

export type QueueQuickConnectConfig = Static<typeof QueueQuickConnectConfigSchema>

export const PhoneNumberSchema = Type.String({
  ref: 'PhoneNumber',
  pattern: '\\\\+[1-9]\\\\d{1,14}$',
})

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const PhoneNumberQuickConnectConfigSchema = Type.Object(
  {
    PhoneNumber: Type.Intersect([
      PhoneNumberSchema,
      Type.Any({ description: 'The phone number in E.164 format.' }),
    ]),
  },
  {
    ref: 'PhoneNumberQuickConnectConfig',
    description: 'Contains information about a phone number for a quick connect.',
  },
)

export type PhoneNumberQuickConnectConfig = Static<typeof PhoneNumberQuickConnectConfigSchema>

export const RoutingProfileIdSchema = Type.String({ ref: 'RoutingProfileId' })

export type RoutingProfileId = Static<typeof RoutingProfileIdSchema>

export const CreateRoutingProfileResponseSchema = Type.Object(
  {
    RoutingProfileArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the routing profile.' }),
      ]),
    ),
    RoutingProfileId: Type.Optional(
      Type.Intersect([
        RoutingProfileIdSchema,
        Type.Any({ description: 'The identifier of the routing profile.' }),
      ]),
    ),
  },
  { ref: 'CreateRoutingProfileResponse' },
)

export type CreateRoutingProfileResponse = Static<typeof CreateRoutingProfileResponseSchema>

export const ConcurrencySchema = Type.Integer({ ref: 'Concurrency', minimum: 1, maximum: 10 })

export type Concurrency = Static<typeof ConcurrencySchema>

export const BehaviorTypeSchema = Type.Union(
  [Type.Literal('ROUTE_CURRENT_CHANNEL_ONLY'), Type.Literal('ROUTE_ANY_CHANNEL')],
  { ref: 'BehaviorType' },
)

export type BehaviorType = Static<typeof BehaviorTypeSchema>

export const CrossChannelBehaviorSchema = Type.Object(
  {
    BehaviorType: Type.Intersect([
      BehaviorTypeSchema,
      Type.Any({
        description:
          'Specifies the other channels that can be routed to an agent handling their current channel.',
      }),
    ]),
  },
  {
    ref: 'CrossChannelBehavior',
    description:
      'Defines the cross-channel routing behavior that allows an agent working on a contact in one channel to be offered a contact from a different channel.',
  },
)

export type CrossChannelBehavior = Static<typeof CrossChannelBehaviorSchema>

export const MediaConcurrencySchema = Type.Object(
  {
    Channel: Type.Intersect([
      ChannelSchema,
      Type.Any({
        description: 'The channels that agents can handle in the Contact Control Panel (CCP).',
      }),
    ]),
    Concurrency: Type.Intersect([
      ConcurrencySchema,
      Type.Any({
        description:
          '<p>The number of contacts an agent can have on a channel simultaneously.</p> <p>Valid Range for <code>VOICE</code>: Minimum value of 1. Maximum value of 1.</p> <p>Valid Range for <code>CHAT</code>: Minimum value of 1. Maximum value of 10.</p> <p>Valid Range for <code>TASK</code>: Minimum value of 1. Maximum value of 10.</p>',
      }),
    ]),
    CrossChannelBehavior: Type.Optional(
      Type.Intersect([
        CrossChannelBehaviorSchema,
        Type.Any({
          description:
            'Defines the cross-channel routing behavior for each channel that is enabled for this Routing Profile. For example, this allows you to offer an agent a different contact from another channel when they are currently working with a contact from a Voice channel.',
        }),
      ]),
    ),
  },
  {
    ref: 'MediaConcurrency',
    description:
      'Contains information about which channels are supported, and how many contacts an agent can have on a channel simultaneously.',
  },
)

export type MediaConcurrency = Static<typeof MediaConcurrencySchema>

export const RuleIdSchema = Type.String({ ref: 'RuleId', minLength: 1, maxLength: 256 })

export type RuleId = Static<typeof RuleIdSchema>

export const CreateRuleResponseSchema = Type.Object(
  {
    RuleArn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ]),
    RuleId: Type.Intersect([
      RuleIdSchema,
      Type.Any({ description: 'A unique identifier for the rule.' }),
    ]),
  },
  { ref: 'CreateRuleResponse' },
)

export type CreateRuleResponse = Static<typeof CreateRuleResponseSchema>

export const EventSourceNameSchema = Type.Union(
  [
    Type.Literal('OnPostCallAnalysisAvailable'),
    Type.Literal('OnRealTimeCallAnalysisAvailable'),
    Type.Literal('OnPostChatAnalysisAvailable'),
    Type.Literal('OnZendeskTicketCreate'),
    Type.Literal('OnZendeskTicketStatusUpdate'),
    Type.Literal('OnSalesforceCaseCreate'),
  ],
  { ref: 'EventSourceName' },
)

export type EventSourceName = Static<typeof EventSourceNameSchema>

export const ActionTypeSchema = Type.Union(
  [
    Type.Literal('CREATE_TASK'),
    Type.Literal('ASSIGN_CONTACT_CATEGORY'),
    Type.Literal('GENERATE_EVENTBRIDGE_EVENT'),
    Type.Literal('SEND_NOTIFICATION'),
  ],
  { ref: 'ActionType' },
)

export type ActionType = Static<typeof ActionTypeSchema>

export const TaskNameExpressionSchema = Type.String({
  ref: 'TaskNameExpression',
  minLength: 1,
  maxLength: 512,
})

export type TaskNameExpression = Static<typeof TaskNameExpressionSchema>

export const TaskDescriptionExpressionSchema = Type.String({
  ref: 'TaskDescriptionExpression',
  minLength: 0,
  maxLength: 4096,
})

export type TaskDescriptionExpression = Static<typeof TaskDescriptionExpressionSchema>

export const ReferenceValueSchema = Type.String({
  ref: 'ReferenceValue',
  minLength: 0,
  maxLength: 4096,
})

export type ReferenceValue = Static<typeof ReferenceValueSchema>

export const ReferenceTypeSchema = Type.Union(
  [
    Type.Literal('URL'),
    Type.Literal('ATTACHMENT'),
    Type.Literal('NUMBER'),
    Type.Literal('STRING'),
    Type.Literal('DATE'),
    Type.Literal('EMAIL'),
  ],
  { ref: 'ReferenceType' },
)

export type ReferenceType = Static<typeof ReferenceTypeSchema>

export const ReferenceSchema = Type.Object(
  {
    Value: Type.Intersect([
      ReferenceValueSchema,
      Type.Any({
        description:
          'A valid value for the reference. For example, for a URL reference, a formatted URL that is displayed to an agent in the Contact Control Panel (CCP).',
      }),
    ]),
    Type: Type.Intersect([
      ReferenceTypeSchema,
      Type.Any({
        description:
          'The type of the reference. <code>DATE</code> must be of type Epoch timestamp. ',
      }),
    ]),
  },
  {
    ref: 'Reference',
    description:
      'Well-formed data on a contact, used by agents to complete a contact request. You can have up to 4,096 UTF-8 bytes across all references for a contact.',
  },
)

export type Reference = Static<typeof ReferenceSchema>

export const ContactReferencesSchema = Type.Record(Type.String(), ReferenceSchema, {
  ref: 'ContactReferences',
})

export type ContactReferences = Static<typeof ContactReferencesSchema>

export const TaskActionDefinitionSchema = Type.Object(
  {
    Name: Type.Intersect([
      TaskNameExpressionSchema,
      Type.Any({
        description:
          'The name. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        TaskDescriptionExpressionSchema,
        Type.Any({
          description:
            'The description. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
        }),
      ]),
    ),
    ContactFlowId: Type.Intersect([
      ContactFlowIdSchema,
      Type.Any({ description: 'The identifier of the flow.' }),
    ]),
    References: Type.Optional(
      Type.Intersect([
        ContactReferencesSchema,
        Type.Any({
          description:
            'Information about the reference when the <code>referenceType</code> is <code>URL</code>. Otherwise, null. (Supports variable injection in the <code>Value</code> field.)',
        }),
      ]),
    ),
  },
  { ref: 'TaskActionDefinition', description: 'Information about the task action.' },
)

export type TaskActionDefinition = Static<typeof TaskActionDefinitionSchema>

export const EventBridgeActionNameSchema = Type.String({
  ref: 'EventBridgeActionName',
  minLength: 1,
  maxLength: 100,
})

export type EventBridgeActionName = Static<typeof EventBridgeActionNameSchema>

export const EventBridgeActionDefinitionSchema = Type.Object(
  { Name: Type.Intersect([EventBridgeActionNameSchema, Type.Any({ description: 'The name.' })]) },
  { ref: 'EventBridgeActionDefinition', description: 'The EventBridge action definition.' },
)

export type EventBridgeActionDefinition = Static<typeof EventBridgeActionDefinitionSchema>

export const AssignContactCategoryActionDefinitionSchema = Type.Object(
  {},
  {
    ref: 'AssignContactCategoryActionDefinition',
    description:
      '<p>This action must be set if <code>TriggerEventSource</code> is one of the following values: <code>OnPostCallAnalysisAvailable</code> | <code>OnRealTimeCallAnalysisAvailable</code> | <code>OnPostChatAnalysisAvailable</code>. Contact is categorized using the rule name.</p> <p> <code>RuleName</code> is used as <code>ContactCategory</code>.</p>',
  },
)

export type AssignContactCategoryActionDefinition = Static<
  typeof AssignContactCategoryActionDefinitionSchema
>

export const NotificationDeliveryTypeSchema = Type.Literal('EMAIL', {
  ref: 'NotificationDeliveryType',
})

export type NotificationDeliveryType = Static<typeof NotificationDeliveryTypeSchema>

export const SubjectSchema = Type.String({ ref: 'Subject', minLength: 1, maxLength: 200 })

export type Subject = Static<typeof SubjectSchema>

export const ContentSchema = Type.String({ ref: 'Content', minLength: 1, maxLength: 1024 })

export type Content = Static<typeof ContentSchema>

export const NotificationContentTypeSchema = Type.Literal('PLAIN_TEXT', {
  ref: 'NotificationContentType',
})

export type NotificationContentType = Static<typeof NotificationContentTypeSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const UserTagMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'UserTagMap' })

export type UserTagMap = Static<typeof UserTagMapSchema>

export const UserIdListSchema = Type.Array(UserIdSchema, { ref: 'UserIdList' })

export type UserIdList = Static<typeof UserIdListSchema>

export const NotificationRecipientTypeSchema = Type.Object(
  {
    UserTags: Type.Optional(
      Type.Intersect([
        UserTagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }. Amazon Connect users with the specified tags will be notified.',
        }),
      ]),
    ),
    UserIds: Type.Optional(
      Type.Intersect([UserIdListSchema, Type.Any({ description: 'A list of user IDs.' })]),
    ),
  },
  { ref: 'NotificationRecipientType', description: 'The type of notification recipient.' },
)

export type NotificationRecipientType = Static<typeof NotificationRecipientTypeSchema>

export const SendNotificationActionDefinitionSchema = Type.Object(
  {
    DeliveryMethod: Type.Intersect([
      NotificationDeliveryTypeSchema,
      Type.Any({ description: 'Notification delivery method.' }),
    ]),
    Subject: Type.Optional(
      Type.Intersect([
        SubjectSchema,
        Type.Any({
          description:
            'The subject of the email if the delivery method is <code>EMAIL</code>. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
        }),
      ]),
    ),
    Content: Type.Intersect([
      ContentSchema,
      Type.Any({
        description:
          'Notification content. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
      }),
    ]),
    ContentType: Type.Intersect([
      NotificationContentTypeSchema,
      Type.Any({ description: 'Content type format.' }),
    ]),
    Recipient: Type.Intersect([
      NotificationRecipientTypeSchema,
      Type.Any({ description: 'Notification recipient.' }),
    ]),
  },
  {
    ref: 'SendNotificationActionDefinition',
    description: 'Information about the send notification action.',
  },
)

export type SendNotificationActionDefinition = Static<typeof SendNotificationActionDefinitionSchema>

export const RuleActionSchema = Type.Object(
  {
    ActionType: Type.Intersect([
      ActionTypeSchema,
      Type.Any({ description: 'The type of action that creates a rule.' }),
    ]),
    TaskAction: Type.Optional(
      Type.Intersect([
        TaskActionDefinitionSchema,
        Type.Any({
          description:
            'Information about the task action. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        }),
      ]),
    ),
    EventBridgeAction: Type.Optional(
      Type.Intersect([
        EventBridgeActionDefinitionSchema,
        Type.Any({ description: 'Information about the EventBridge action.' }),
      ]),
    ),
    AssignContactCategoryAction: Type.Optional(
      Type.Intersect([
        AssignContactCategoryActionDefinitionSchema,
        Type.Any({ description: 'Information about the contact category action.' }),
      ]),
    ),
    SendNotificationAction: Type.Optional(
      Type.Intersect([
        SendNotificationActionDefinitionSchema,
        Type.Any({ description: 'Information about the send notification action.' }),
      ]),
    ),
  },
  {
    ref: 'RuleAction',
    description: 'Information about the action to be performed when a rule is triggered.',
  },
)

export type RuleAction = Static<typeof RuleActionSchema>

export const SecurityProfileIdSchema = Type.String({ ref: 'SecurityProfileId' })

export type SecurityProfileId = Static<typeof SecurityProfileIdSchema>

export const CreateSecurityProfileResponseSchema = Type.Object(
  {
    SecurityProfileId: Type.Optional(
      Type.Intersect([
        SecurityProfileIdSchema,
        Type.Any({ description: 'The identifier for the security profle.' }),
      ]),
    ),
    SecurityProfileArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the security profile.' }),
      ]),
    ),
  },
  { ref: 'CreateSecurityProfileResponse' },
)

export type CreateSecurityProfileResponse = Static<typeof CreateSecurityProfileResponseSchema>

export const SecurityProfilePermissionSchema = Type.String({
  ref: 'SecurityProfilePermission',
  minLength: 1,
  maxLength: 128,
})

export type SecurityProfilePermission = Static<typeof SecurityProfilePermissionSchema>

export const SecurityProfilePolicyValueSchema = Type.String({
  ref: 'SecurityProfilePolicyValue',
  maxLength: 256,
})

export type SecurityProfilePolicyValue = Static<typeof SecurityProfilePolicyValueSchema>

export const TagRestrictedResourceNameSchema = Type.String({
  ref: 'TagRestrictedResourceName',
  minLength: 1,
  maxLength: 128,
})

export type TagRestrictedResourceName = Static<typeof TagRestrictedResourceNameSchema>

export const TaskTemplateIdSchema = Type.String({
  ref: 'TaskTemplateId',
  minLength: 1,
  maxLength: 500,
})

export type TaskTemplateId = Static<typeof TaskTemplateIdSchema>

export const TaskTemplateArnSchema = Type.String({
  ref: 'TaskTemplateArn',
  minLength: 1,
  maxLength: 500,
})

export type TaskTemplateArn = Static<typeof TaskTemplateArnSchema>

export const CreateTaskTemplateResponseSchema = Type.Object(
  {
    Id: Type.Intersect([
      TaskTemplateIdSchema,
      Type.Any({ description: 'The identifier of the task template resource.' }),
    ]),
    Arn: Type.Intersect([
      TaskTemplateArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the task template resource.' }),
    ]),
  },
  { ref: 'CreateTaskTemplateResponse' },
)

export type CreateTaskTemplateResponse = Static<typeof CreateTaskTemplateResponseSchema>

export const TaskTemplateFieldNameSchema = Type.String({
  ref: 'TaskTemplateFieldName',
  minLength: 1,
  maxLength: 100,
})

export type TaskTemplateFieldName = Static<typeof TaskTemplateFieldNameSchema>

export const TaskTemplateFieldIdentifierSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldNameSchema,
        Type.Any({ description: 'The name of the task template field.' }),
      ]),
    ),
  },
  { ref: 'TaskTemplateFieldIdentifier', description: 'The identifier of the task template field.' },
)

export type TaskTemplateFieldIdentifier = Static<typeof TaskTemplateFieldIdentifierSchema>

export const RequiredFieldInfoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldIdentifierSchema,
        Type.Any({ description: 'The unique identifier for the field.' }),
      ]),
    ),
  },
  { ref: 'RequiredFieldInfo', description: 'Information about a required field.' },
)

export type RequiredFieldInfo = Static<typeof RequiredFieldInfoSchema>

export const RequiredTaskTemplateFieldsSchema = Type.Array(RequiredFieldInfoSchema, {
  ref: 'RequiredTaskTemplateFields',
})

export type RequiredTaskTemplateFields = Static<typeof RequiredTaskTemplateFieldsSchema>

export const ReadOnlyFieldInfoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldIdentifierSchema,
        Type.Any({ description: 'Identifier of the read-only field.' }),
      ]),
    ),
  },
  { ref: 'ReadOnlyFieldInfo', description: 'Indicates a field that is read-only to an agent.' },
)

export type ReadOnlyFieldInfo = Static<typeof ReadOnlyFieldInfoSchema>

export const ReadOnlyTaskTemplateFieldsSchema = Type.Array(ReadOnlyFieldInfoSchema, {
  ref: 'ReadOnlyTaskTemplateFields',
})

export type ReadOnlyTaskTemplateFields = Static<typeof ReadOnlyTaskTemplateFieldsSchema>

export const InvisibleFieldInfoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldIdentifierSchema,
        Type.Any({ description: 'Identifier of the invisible field.' }),
      ]),
    ),
  },
  { ref: 'InvisibleFieldInfo', description: 'A field that is invisible to an agent.' },
)

export type InvisibleFieldInfo = Static<typeof InvisibleFieldInfoSchema>

export const InvisibleTaskTemplateFieldsSchema = Type.Array(InvisibleFieldInfoSchema, {
  ref: 'InvisibleTaskTemplateFields',
})

export type InvisibleTaskTemplateFields = Static<typeof InvisibleTaskTemplateFieldsSchema>

export const TaskTemplateFieldValueSchema = Type.String({
  ref: 'TaskTemplateFieldValue',
  minLength: 0,
  maxLength: 4096,
})

export type TaskTemplateFieldValue = Static<typeof TaskTemplateFieldValueSchema>

export const TaskTemplateDefaultFieldValueSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldIdentifierSchema,
        Type.Any({ description: 'Identifier of a field. ' }),
      ]),
    ),
    DefaultValue: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldValueSchema,
        Type.Any({ description: 'Default value for the field.' }),
      ]),
    ),
  },
  {
    ref: 'TaskTemplateDefaultFieldValue',
    description: 'Describes a default field and its corresponding value.',
  },
)

export type TaskTemplateDefaultFieldValue = Static<typeof TaskTemplateDefaultFieldValueSchema>

export const TaskTemplateDefaultFieldValueListSchema = Type.Array(
  TaskTemplateDefaultFieldValueSchema,
  { ref: 'TaskTemplateDefaultFieldValueList' },
)

export type TaskTemplateDefaultFieldValueList = Static<
  typeof TaskTemplateDefaultFieldValueListSchema
>

export const TaskTemplateFieldDescriptionSchema = Type.String({
  ref: 'TaskTemplateFieldDescription',
  minLength: 1,
  maxLength: 255,
})

export type TaskTemplateFieldDescription = Static<typeof TaskTemplateFieldDescriptionSchema>

export const TaskTemplateFieldTypeSchema = Type.Union(
  [
    Type.Literal('NAME'),
    Type.Literal('DESCRIPTION'),
    Type.Literal('SCHEDULED_TIME'),
    Type.Literal('QUICK_CONNECT'),
    Type.Literal('URL'),
    Type.Literal('NUMBER'),
    Type.Literal('TEXT'),
    Type.Literal('TEXT_AREA'),
    Type.Literal('DATE_TIME'),
    Type.Literal('BOOLEAN'),
    Type.Literal('SINGLE_SELECT'),
    Type.Literal('EMAIL'),
  ],
  { ref: 'TaskTemplateFieldType' },
)

export type TaskTemplateFieldType = Static<typeof TaskTemplateFieldTypeSchema>

export const TaskTemplateSingleSelectOptionSchema = Type.String({
  ref: 'TaskTemplateSingleSelectOption',
  minLength: 1,
  maxLength: 100,
})

export type TaskTemplateSingleSelectOption = Static<typeof TaskTemplateSingleSelectOptionSchema>

export const SingleSelectOptionsSchema = Type.Array(TaskTemplateSingleSelectOptionSchema, {
  ref: 'SingleSelectOptions',
})

export type SingleSelectOptions = Static<typeof SingleSelectOptionsSchema>

export const TaskTemplateFieldSchema = Type.Object(
  {
    Id: Type.Intersect([
      TaskTemplateFieldIdentifierSchema,
      Type.Any({ description: 'The unique identifier for the field.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldDescriptionSchema,
        Type.Any({ description: 'The description of the field.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldTypeSchema,
        Type.Any({ description: 'Indicates the type of field.' }),
      ]),
    ),
    SingleSelectOptions: Type.Optional(
      Type.Intersect([
        SingleSelectOptionsSchema,
        Type.Any({ description: 'A list of options for a single select field.' }),
      ]),
    ),
  },
  { ref: 'TaskTemplateField', description: 'Describes a single task template field.' },
)

export type TaskTemplateField = Static<typeof TaskTemplateFieldSchema>

export const PropertyValidationExceptionSchema = Type.Any({ ref: 'PropertyValidationException' })

export type PropertyValidationException = Static<typeof PropertyValidationExceptionSchema>

export const TrafficDistributionGroupIdSchema = Type.String({
  ref: 'TrafficDistributionGroupId',
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
})

export type TrafficDistributionGroupId = Static<typeof TrafficDistributionGroupIdSchema>

export const TrafficDistributionGroupArnSchema = Type.String({
  ref: 'TrafficDistributionGroupArn',
  pattern:
    '^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
})

export type TrafficDistributionGroupArn = Static<typeof TrafficDistributionGroupArnSchema>

export const CreateTrafficDistributionGroupResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupIdSchema,
        Type.Any({
          description:
            'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTrafficDistributionGroupResponse' },
)

export type CreateTrafficDistributionGroupResponse = Static<
  typeof CreateTrafficDistributionGroupResponseSchema
>

export const ResourceNotReadyExceptionSchema = Type.Any({ ref: 'ResourceNotReadyException' })

export type ResourceNotReadyException = Static<typeof ResourceNotReadyExceptionSchema>

export const UseCaseIdSchema = Type.String({ ref: 'UseCaseId', minLength: 1, maxLength: 200 })

export type UseCaseId = Static<typeof UseCaseIdSchema>

export const CreateUseCaseResponseSchema = Type.Object(
  {
    UseCaseId: Type.Optional(
      Type.Intersect([
        UseCaseIdSchema,
        Type.Any({ description: 'The identifier of the use case.' }),
      ]),
    ),
    UseCaseArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the use case.' }),
      ]),
    ),
  },
  { ref: 'CreateUseCaseResponse' },
)

export type CreateUseCaseResponse = Static<typeof CreateUseCaseResponseSchema>

export const CreateUserResponseSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The identifier of the user account.' }),
      ]),
    ),
    UserArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user account.' }),
      ]),
    ),
  },
  { ref: 'CreateUserResponse' },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const AgentFirstNameSchema = Type.String({
  ref: 'AgentFirstName',
  minLength: 1,
  maxLength: 100,
})

export type AgentFirstName = Static<typeof AgentFirstNameSchema>

export const AgentLastNameSchema = Type.String({
  ref: 'AgentLastName',
  minLength: 1,
  maxLength: 100,
})

export type AgentLastName = Static<typeof AgentLastNameSchema>

export const EmailSchema = Type.String({ ref: 'Email' })

export type Email = Static<typeof EmailSchema>

export const PhoneTypeSchema = Type.Union(
  [Type.Literal('SOFT_PHONE'), Type.Literal('DESK_PHONE')],
  { ref: 'PhoneType' },
)

export type PhoneType = Static<typeof PhoneTypeSchema>

export const AutoAcceptSchema = Type.Boolean({ ref: 'AutoAccept' })

export type AutoAccept = Static<typeof AutoAcceptSchema>

export const AfterContactWorkTimeLimitSchema = Type.Integer({
  ref: 'AfterContactWorkTimeLimit',
  minimum: 0,
})

export type AfterContactWorkTimeLimit = Static<typeof AfterContactWorkTimeLimitSchema>

export const HierarchyGroupIdSchema = Type.String({ ref: 'HierarchyGroupId' })

export type HierarchyGroupId = Static<typeof HierarchyGroupIdSchema>

export const CreateUserHierarchyGroupResponseSchema = Type.Object(
  {
    HierarchyGroupId: Type.Optional(
      Type.Intersect([
        HierarchyGroupIdSchema,
        Type.Any({ description: 'The identifier of the hierarchy group.' }),
      ]),
    ),
    HierarchyGroupArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the hierarchy group. ' }),
      ]),
    ),
  },
  { ref: 'CreateUserHierarchyGroupResponse' },
)

export type CreateUserHierarchyGroupResponse = Static<typeof CreateUserHierarchyGroupResponseSchema>

export const VocabularyIdSchema = Type.String({ ref: 'VocabularyId', minLength: 1, maxLength: 500 })

export type VocabularyId = Static<typeof VocabularyIdSchema>

export const VocabularyStateSchema = Type.Union(
  [
    Type.Literal('CREATION_IN_PROGRESS'),
    Type.Literal('ACTIVE'),
    Type.Literal('CREATION_FAILED'),
    Type.Literal('DELETE_IN_PROGRESS'),
  ],
  { ref: 'VocabularyState' },
)

export type VocabularyState = Static<typeof VocabularyStateSchema>

export const CreateVocabularyResponseSchema = Type.Object(
  {
    VocabularyArn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the custom vocabulary.' }),
    ]),
    VocabularyId: Type.Intersect([
      VocabularyIdSchema,
      Type.Any({ description: 'The identifier of the custom vocabulary.' }),
    ]),
    State: Type.Intersect([
      VocabularyStateSchema,
      Type.Any({ description: 'The current state of the custom vocabulary.' }),
    ]),
  },
  { ref: 'CreateVocabularyResponse' },
)

export type CreateVocabularyResponse = Static<typeof CreateVocabularyResponseSchema>

export const DeleteContactFlowResponseSchema = Type.Object({}, { ref: 'DeleteContactFlowResponse' })

export type DeleteContactFlowResponse = Static<typeof DeleteContactFlowResponseSchema>

export const DeleteContactFlowModuleResponseSchema = Type.Object(
  {},
  { ref: 'DeleteContactFlowModuleResponse' },
)

export type DeleteContactFlowModuleResponse = Static<typeof DeleteContactFlowModuleResponseSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const DeleteTaskTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeleteTaskTemplateResponse' },
)

export type DeleteTaskTemplateResponse = Static<typeof DeleteTaskTemplateResponseSchema>

export const DeleteTrafficDistributionGroupResponseSchema = Type.Object(
  {},
  { ref: 'DeleteTrafficDistributionGroupResponse' },
)

export type DeleteTrafficDistributionGroupResponse = Static<
  typeof DeleteTrafficDistributionGroupResponseSchema
>

export const DeleteVocabularyResponseSchema = Type.Object(
  {
    VocabularyArn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the custom vocabulary.' }),
    ]),
    VocabularyId: Type.Intersect([
      VocabularyIdSchema,
      Type.Any({ description: 'The identifier of the custom vocabulary.' }),
    ]),
    State: Type.Intersect([
      VocabularyStateSchema,
      Type.Any({ description: 'The current state of the custom vocabulary.' }),
    ]),
  },
  { ref: 'DeleteVocabularyResponse' },
)

export type DeleteVocabularyResponse = Static<typeof DeleteVocabularyResponseSchema>

export const AgentStatusNameSchema = Type.String({
  ref: 'AgentStatusName',
  minLength: 1,
  maxLength: 127,
})

export type AgentStatusName = Static<typeof AgentStatusNameSchema>

export const AgentStatusDescriptionSchema = Type.String({
  ref: 'AgentStatusDescription',
  minLength: 1,
  maxLength: 250,
})

export type AgentStatusDescription = Static<typeof AgentStatusDescriptionSchema>

export const AgentStatusTypeSchema = Type.Union(
  [Type.Literal('ROUTABLE'), Type.Literal('CUSTOM'), Type.Literal('OFFLINE')],
  { ref: 'AgentStatusType' },
)

export type AgentStatusType = Static<typeof AgentStatusTypeSchema>

export const AgentStatusOrderNumberSchema = Type.Integer({
  ref: 'AgentStatusOrderNumber',
  minimum: 1,
  maximum: 50,
})

export type AgentStatusOrderNumber = Static<typeof AgentStatusOrderNumberSchema>

export const AgentStatusStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'AgentStatusState' },
)

export type AgentStatusState = Static<typeof AgentStatusStateSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const AgentStatusSchema = Type.Object(
  {
    AgentStatusARN: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the agent status.' }),
      ]),
    ),
    AgentStatusId: Type.Optional(
      Type.Intersect([
        AgentStatusIdSchema,
        Type.Any({ description: 'The identifier of the agent status.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AgentStatusNameSchema,
        Type.Any({ description: 'The name of the agent status.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        AgentStatusDescriptionSchema,
        Type.Any({ description: 'The description of the agent status.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        AgentStatusTypeSchema,
        Type.Any({ description: 'The type of agent status.' }),
      ]),
    ),
    DisplayOrder: Type.Optional(
      Type.Intersect([
        AgentStatusOrderNumberSchema,
        Type.Any({ description: 'The display order of the agent status.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        AgentStatusStateSchema,
        Type.Any({ description: 'The state of the agent status.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'AgentStatus', description: 'Contains information about an agent status.' },
)

export type AgentStatus = Static<typeof AgentStatusSchema>

export const DescribeAgentStatusResponseSchema = Type.Object(
  {
    AgentStatus: Type.Optional(
      Type.Intersect([AgentStatusSchema, Type.Any({ description: 'The agent status.' })]),
    ),
  },
  { ref: 'DescribeAgentStatusResponse' },
)

export type DescribeAgentStatusResponse = Static<typeof DescribeAgentStatusResponseSchema>

export const ContactIdSchema = Type.String({ ref: 'ContactId', minLength: 1, maxLength: 256 })

export type ContactId = Static<typeof ContactIdSchema>

export const ContactInitiationMethodSchema = Type.Union(
  [
    Type.Literal('INBOUND'),
    Type.Literal('OUTBOUND'),
    Type.Literal('TRANSFER'),
    Type.Literal('QUEUE_TRANSFER'),
    Type.Literal('CALLBACK'),
    Type.Literal('API'),
    Type.Literal('DISCONNECT'),
    Type.Literal('MONITOR'),
  ],
  { ref: 'ContactInitiationMethod' },
)

export type ContactInitiationMethod = Static<typeof ContactInitiationMethodSchema>

export const NameSchema = Type.String({ ref: 'Name', minLength: 0, maxLength: 512 })

export type Name = Static<typeof NameSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 0, maxLength: 4096 })

export type Description = Static<typeof DescriptionSchema>

export const Timestamp2Schema = Type.String({ ref: 'timestamp', format: 'date-time' })

export type Timestamp2 = Static<typeof Timestamp2Schema>

export const QueueInfoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        QueueIdSchema,
        Type.Any({ description: 'The unique identifier for the queue.' }),
      ]),
    ),
    EnqueueTimestamp: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'The timestamp when the contact was added to the queue.' }),
      ]),
    ),
  },
  {
    ref: 'QueueInfo',
    description: 'If this contact was queued, this contains information about the queue. ',
  },
)

export type QueueInfo = Static<typeof QueueInfoSchema>

export const AgentResourceIdSchema = Type.String({
  ref: 'AgentResourceId',
  minLength: 1,
  maxLength: 256,
})

export type AgentResourceId = Static<typeof AgentResourceIdSchema>

export const AgentInfoSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        AgentResourceIdSchema,
        Type.Any({ description: 'The identifier of the agent who accepted the contact.' }),
      ]),
    ),
    ConnectedToAgentTimestamp: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'The timestamp when the contact was connected to the agent.' }),
      ]),
    ),
  },
  { ref: 'AgentInfo', description: 'Information about the agent who accepted the contact.' },
)

export type AgentInfo = Static<typeof AgentInfoSchema>

export const WisdomInfoSchema = Type.Object(
  {
    SessionArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Wisdom session.' }),
      ]),
    ),
  },
  { ref: 'WisdomInfo', description: 'Information about Amazon Connect Wisdom.' },
)

export type WisdomInfo = Static<typeof WisdomInfoSchema>

export const ContactSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the contact.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({ description: 'The identifier for the contact.' }),
      ]),
    ),
    InitialContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description:
            'If this contact is related to other contacts, this is the ID of the initial contact.',
        }),
      ]),
    ),
    PreviousContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description:
            'If this contact is not the first contact, this is the ID of the previous contact.',
        }),
      ]),
    ),
    InitiationMethod: Type.Optional(
      Type.Intersect([
        ContactInitiationMethodSchema,
        Type.Any({ description: 'Indicates how the contact was initiated.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the contact.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the contact.' }),
      ]),
    ),
    Channel: Type.Optional(
      Type.Intersect([
        ChannelSchema,
        Type.Any({ description: 'How the contact reached your contact center.' }),
      ]),
    ),
    QueueInfo: Type.Optional(
      Type.Intersect([
        QueueInfoSchema,
        Type.Any({
          description: 'If this contact was queued, this contains information about the queue. ',
        }),
      ]),
    ),
    AgentInfo: Type.Optional(
      Type.Intersect([
        AgentInfoSchema,
        Type.Any({ description: 'Information about the agent who accepted the contact.' }),
      ]),
    ),
    InitiationTimestamp: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({
          description:
            'The date and time this contact was initiated, in UTC time. For <code>INBOUND</code>, this is when the contact arrived. For <code>OUTBOUND</code>, this is when the agent began dialing. For <code>CALLBACK</code>, this is when the callback contact was created. For <code>TRANSFER</code> and <code>QUEUE_TRANSFER</code>, this is when the transfer was initiated. For <code>API</code>, this is when the request arrived.',
        }),
      ]),
    ),
    DisconnectTimestamp: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({
          description: 'The timestamp when the customer endpoint disconnected from Amazon Connect.',
        }),
      ]),
    ),
    LastUpdateTimestamp: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'The timestamp when contact was last updated.' }),
      ]),
    ),
    ScheduledTimestamp: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({
          description:
            'The timestamp, in Unix epoch time format, at which to start running the inbound flow. ',
        }),
      ]),
    ),
    RelatedContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description:
            'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html#relatedcontactid">related</a> to this contact.',
        }),
      ]),
    ),
    WisdomInfo: Type.Optional(
      Type.Intersect([
        WisdomInfoSchema,
        Type.Any({ description: 'Information about Amazon Connect Wisdom.' }),
      ]),
    ),
  },
  { ref: 'Contact', description: 'Contains information about a contact.' },
)

export type Contact = Static<typeof ContactSchema>

export const DescribeContactResponseSchema = Type.Object(
  {
    Contact: Type.Optional(
      Type.Intersect([ContactSchema, Type.Any({ description: 'Information about the contact.' })]),
    ),
  },
  { ref: 'DescribeContactResponse' },
)

export type DescribeContactResponse = Static<typeof DescribeContactResponseSchema>

export const ContactFlowNameSchema = Type.String({ ref: 'ContactFlowName', minLength: 1 })

export type ContactFlowName = Static<typeof ContactFlowNameSchema>

export const ContactFlowTypeSchema = Type.Union(
  [
    Type.Literal('CONTACT_FLOW'),
    Type.Literal('CUSTOMER_QUEUE'),
    Type.Literal('CUSTOMER_HOLD'),
    Type.Literal('CUSTOMER_WHISPER'),
    Type.Literal('AGENT_HOLD'),
    Type.Literal('AGENT_WHISPER'),
    Type.Literal('OUTBOUND_WHISPER'),
    Type.Literal('AGENT_TRANSFER'),
    Type.Literal('QUEUE_TRANSFER'),
  ],
  { ref: 'ContactFlowType' },
)

export type ContactFlowType = Static<typeof ContactFlowTypeSchema>

export const ContactFlowStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')],
  { ref: 'ContactFlowState' },
)

export type ContactFlowState = Static<typeof ContactFlowStateSchema>

export const ContactFlowDescriptionSchema = Type.String({ ref: 'ContactFlowDescription' })

export type ContactFlowDescription = Static<typeof ContactFlowDescriptionSchema>

export const ContactFlowContentSchema = Type.String({ ref: 'ContactFlowContent' })

export type ContactFlowContent = Static<typeof ContactFlowContentSchema>

export const ContactFlowSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ContactFlowIdSchema,
        Type.Any({ description: 'The identifier of the flow.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([ContactFlowNameSchema, Type.Any({ description: 'The name of the flow.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ContactFlowTypeSchema,
        Type.Any({
          description:
            'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([ContactFlowStateSchema, Type.Any({ description: 'The type of flow.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ContactFlowDescriptionSchema,
        Type.Any({ description: 'The description of the flow.' }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        ContactFlowContentSchema,
        Type.Any({ description: 'The content of the flow.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'ContactFlow', description: 'Contains information about a flow.' },
)

export type ContactFlow = Static<typeof ContactFlowSchema>

export const DescribeContactFlowResponseSchema = Type.Object(
  {
    ContactFlow: Type.Optional(
      Type.Intersect([ContactFlowSchema, Type.Any({ description: 'Information about the flow.' })]),
    ),
  },
  { ref: 'DescribeContactFlowResponse' },
)

export type DescribeContactFlowResponse = Static<typeof DescribeContactFlowResponseSchema>

export const ContactFlowNotPublishedExceptionSchema = Type.Any({
  ref: 'ContactFlowNotPublishedException',
})

export type ContactFlowNotPublishedException = Static<typeof ContactFlowNotPublishedExceptionSchema>

export const ContactFlowModuleNameSchema = Type.String({
  ref: 'ContactFlowModuleName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 127,
})

export type ContactFlowModuleName = Static<typeof ContactFlowModuleNameSchema>

export const ContactFlowModuleContentSchema = Type.String({
  ref: 'ContactFlowModuleContent',
  minLength: 1,
  maxLength: 256000,
})

export type ContactFlowModuleContent = Static<typeof ContactFlowModuleContentSchema>

export const ContactFlowModuleDescriptionSchema = Type.String({
  ref: 'ContactFlowModuleDescription',
  pattern: '.*\\S.*',
  minLength: 0,
  maxLength: 500,
})

export type ContactFlowModuleDescription = Static<typeof ContactFlowModuleDescriptionSchema>

export const ContactFlowModuleStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')],
  { ref: 'ContactFlowModuleState' },
)

export type ContactFlowModuleState = Static<typeof ContactFlowModuleStateSchema>

export const ContactFlowModuleStatusSchema = Type.Union(
  [Type.Literal('PUBLISHED'), Type.Literal('SAVED')],
  { ref: 'ContactFlowModuleStatus' },
)

export type ContactFlowModuleStatus = Static<typeof ContactFlowModuleStatusSchema>

export const ContactFlowModuleSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ARNSchema, Type.Any({ description: 'The Amazon Resource Name (ARN).' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ContactFlowModuleIdSchema,
        Type.Any({ description: 'The identifier of the flow module.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ContactFlowModuleNameSchema,
        Type.Any({ description: 'The name of the flow module.' }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        ContactFlowModuleContentSchema,
        Type.Any({ description: 'The content of the flow module.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ContactFlowModuleDescriptionSchema,
        Type.Any({ description: 'The description of the flow module.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ContactFlowModuleStateSchema,
        Type.Any({ description: 'The type of flow module.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ContactFlowModuleStatusSchema,
        Type.Any({ description: 'The status of the flow module.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'ContactFlowModule', description: 'Contains information about a flow module.' },
)

export type ContactFlowModule = Static<typeof ContactFlowModuleSchema>

export const DescribeContactFlowModuleResponseSchema = Type.Object(
  {
    ContactFlowModule: Type.Optional(
      Type.Intersect([
        ContactFlowModuleSchema,
        Type.Any({ description: 'Information about the flow module.' }),
      ]),
    ),
  },
  { ref: 'DescribeContactFlowModuleResponse' },
)

export type DescribeContactFlowModuleResponse = Static<
  typeof DescribeContactFlowModuleResponseSchema
>

export const CommonNameLength127Schema = Type.String({
  ref: 'CommonNameLength127',
  minLength: 1,
  maxLength: 127,
})

export type CommonNameLength127 = Static<typeof CommonNameLength127Schema>

export const HoursOfOperationDescriptionSchema = Type.String({
  ref: 'HoursOfOperationDescription',
  minLength: 1,
  maxLength: 250,
})

export type HoursOfOperationDescription = Static<typeof HoursOfOperationDescriptionSchema>

export const TimeZoneSchema = Type.String({ ref: 'TimeZone' })

export type TimeZone = Static<typeof TimeZoneSchema>

export const HoursOfOperationConfigListSchema = Type.Array(HoursOfOperationConfigSchema, {
  ref: 'HoursOfOperationConfigList',
  minItems: 0,
  maxItems: 100,
})

export type HoursOfOperationConfigList = Static<typeof HoursOfOperationConfigListSchema>

export const HoursOfOperationSchema = Type.Object(
  {
    HoursOfOperationId: Type.Optional(
      Type.Intersect([
        HoursOfOperationIdSchema,
        Type.Any({ description: 'The identifier for the hours of operation.' }),
      ]),
    ),
    HoursOfOperationArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the hours of operation.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        CommonNameLength127Schema,
        Type.Any({ description: 'The name for the hours of operation.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        HoursOfOperationDescriptionSchema,
        Type.Any({ description: 'The description for the hours of operation.' }),
      ]),
    ),
    TimeZone: Type.Optional(
      Type.Intersect([
        TimeZoneSchema,
        Type.Any({ description: 'The time zone for the hours of operation.' }),
      ]),
    ),
    Config: Type.Optional(
      Type.Intersect([
        HoursOfOperationConfigListSchema,
        Type.Any({ description: 'Configuration information for the hours of operation.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'HoursOfOperation', description: 'Information about of the hours of operation.' },
)

export type HoursOfOperation = Static<typeof HoursOfOperationSchema>

export const DescribeHoursOfOperationResponseSchema = Type.Object(
  {
    HoursOfOperation: Type.Optional(
      Type.Intersect([
        HoursOfOperationSchema,
        Type.Any({ description: 'The hours of operation.' }),
      ]),
    ),
  },
  { ref: 'DescribeHoursOfOperationResponse' },
)

export type DescribeHoursOfOperationResponse = Static<typeof DescribeHoursOfOperationResponseSchema>

export const DirectoryTypeSchema = Type.Union(
  [Type.Literal('SAML'), Type.Literal('CONNECT_MANAGED'), Type.Literal('EXISTING_DIRECTORY')],
  { ref: 'DirectoryType' },
)

export type DirectoryType = Static<typeof DirectoryTypeSchema>

export const DirectoryAliasSchema = Type.String({
  ref: 'DirectoryAlias',
  pattern: '^(?!d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*$',
  minLength: 1,
  maxLength: 45,
})

export type DirectoryAlias = Static<typeof DirectoryAliasSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const InstanceStatusSchema = Type.Union(
  [Type.Literal('CREATION_IN_PROGRESS'), Type.Literal('ACTIVE'), Type.Literal('CREATION_FAILED')],
  { ref: 'InstanceStatus' },
)

export type InstanceStatus = Static<typeof InstanceStatusSchema>

export const InstanceStatusReasonSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message.' })]),
    ),
  },
  {
    ref: 'InstanceStatusReason',
    description: 'Relevant details why the instance was not successfully created.',
  },
)

export type InstanceStatusReason = Static<typeof InstanceStatusReasonSchema>

export const InboundCallsEnabledSchema = Type.Boolean({ ref: 'InboundCallsEnabled' })

export type InboundCallsEnabled = Static<typeof InboundCallsEnabledSchema>

export const OutboundCallsEnabledSchema = Type.Boolean({ ref: 'OutboundCallsEnabled' })

export type OutboundCallsEnabled = Static<typeof OutboundCallsEnabledSchema>

export const InstanceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
      ]),
    ),
    IdentityManagementType: Type.Optional(
      Type.Intersect([
        DirectoryTypeSchema,
        Type.Any({ description: 'The identity management type.' }),
      ]),
    ),
    InstanceAlias: Type.Optional(
      Type.Intersect([DirectoryAliasSchema, Type.Any({ description: 'The alias of instance.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the instance was created.' }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([ARNSchema, Type.Any({ description: 'The service role of the instance.' })]),
    ),
    InstanceStatus: Type.Optional(
      Type.Intersect([
        InstanceStatusSchema,
        Type.Any({ description: 'The state of the instance.' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        InstanceStatusReasonSchema,
        Type.Any({
          description: 'Relevant details why the instance was not successfully created. ',
        }),
      ]),
    ),
    InboundCallsEnabled: Type.Optional(
      Type.Intersect([
        InboundCallsEnabledSchema,
        Type.Any({ description: 'Whether inbound calls are enabled.' }),
      ]),
    ),
    OutboundCallsEnabled: Type.Optional(
      Type.Intersect([
        OutboundCallsEnabledSchema,
        Type.Any({ description: 'Whether outbound calls are enabled.' }),
      ]),
    ),
  },
  { ref: 'Instance', description: 'The Amazon Connect instance.' },
)

export type Instance = Static<typeof InstanceSchema>

export const DescribeInstanceResponseSchema = Type.Object(
  {
    Instance: Type.Optional(
      Type.Intersect([InstanceSchema, Type.Any({ description: 'The name of the instance.' })]),
    ),
  },
  { ref: 'DescribeInstanceResponse' },
)

export type DescribeInstanceResponse = Static<typeof DescribeInstanceResponseSchema>

export const InstanceAttributeTypeSchema = Type.Union(
  [
    Type.Literal('INBOUND_CALLS'),
    Type.Literal('OUTBOUND_CALLS'),
    Type.Literal('CONTACTFLOW_LOGS'),
    Type.Literal('CONTACT_LENS'),
    Type.Literal('AUTO_RESOLVE_BEST_VOICES'),
    Type.Literal('USE_CUSTOM_TTS_VOICES'),
    Type.Literal('EARLY_MEDIA'),
    Type.Literal('MULTI_PARTY_CONFERENCE'),
    Type.Literal('HIGH_VOLUME_OUTBOUND'),
    Type.Literal('ENHANCED_CONTACT_MONITORING'),
  ],
  { ref: 'InstanceAttributeType' },
)

export type InstanceAttributeType = Static<typeof InstanceAttributeTypeSchema>

export const InstanceAttributeValueSchema = Type.String({
  ref: 'InstanceAttributeValue',
  minLength: 1,
  maxLength: 100,
})

export type InstanceAttributeValue = Static<typeof InstanceAttributeValueSchema>

export const AttributeSchema = Type.Object(
  {
    AttributeType: Type.Optional(
      Type.Intersect([
        InstanceAttributeTypeSchema,
        Type.Any({ description: 'The type of attribute.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        InstanceAttributeValueSchema,
        Type.Any({ description: 'The value of the attribute.' }),
      ]),
    ),
  },
  { ref: 'Attribute', description: 'A toggle for an individual feature at the instance level.' },
)

export type Attribute = Static<typeof AttributeSchema>

export const DescribeInstanceAttributeResponseSchema = Type.Object(
  {
    Attribute: Type.Optional(
      Type.Intersect([AttributeSchema, Type.Any({ description: 'The type of attribute.' })]),
    ),
  },
  { ref: 'DescribeInstanceAttributeResponse' },
)

export type DescribeInstanceAttributeResponse = Static<
  typeof DescribeInstanceAttributeResponseSchema
>

export const InstanceStorageConfigSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({
          description:
            'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
        }),
      ]),
    ),
    StorageType: Type.Intersect([
      StorageTypeSchema,
      Type.Any({ description: 'A valid storage type.' }),
    ]),
    S3Config: Type.Optional(
      Type.Intersect([S3ConfigSchema, Type.Any({ description: 'The S3 bucket configuration.' })]),
    ),
    KinesisVideoStreamConfig: Type.Optional(
      Type.Intersect([
        KinesisVideoStreamConfigSchema,
        Type.Any({ description: 'The configuration of the Kinesis video stream.' }),
      ]),
    ),
    KinesisStreamConfig: Type.Optional(
      Type.Intersect([
        KinesisStreamConfigSchema,
        Type.Any({ description: 'The configuration of the Kinesis data stream.' }),
      ]),
    ),
    KinesisFirehoseConfig: Type.Optional(
      Type.Intersect([
        KinesisFirehoseConfigSchema,
        Type.Any({ description: 'The configuration of the Kinesis Firehose delivery stream.' }),
      ]),
    ),
  },
  { ref: 'InstanceStorageConfig', description: 'The storage configuration for the instance.' },
)

export type InstanceStorageConfig = Static<typeof InstanceStorageConfigSchema>

export const DescribeInstanceStorageConfigResponseSchema = Type.Object(
  {
    StorageConfig: Type.Optional(
      Type.Intersect([
        InstanceStorageConfigSchema,
        Type.Any({ description: 'A valid storage type.' }),
      ]),
    ),
  },
  { ref: 'DescribeInstanceStorageConfigResponse' },
)

export type DescribeInstanceStorageConfigResponse = Static<
  typeof DescribeInstanceStorageConfigResponseSchema
>

export const PhoneNumberCountryCodeSchema = Type.Union(
  [
    Type.Literal('AF'),
    Type.Literal('AL'),
    Type.Literal('DZ'),
    Type.Literal('AS'),
    Type.Literal('AD'),
    Type.Literal('AO'),
    Type.Literal('AI'),
    Type.Literal('AQ'),
    Type.Literal('AG'),
    Type.Literal('AR'),
    Type.Literal('AM'),
    Type.Literal('AW'),
    Type.Literal('AU'),
    Type.Literal('AT'),
    Type.Literal('AZ'),
    Type.Literal('BS'),
    Type.Literal('BH'),
    Type.Literal('BD'),
    Type.Literal('BB'),
    Type.Literal('BY'),
    Type.Literal('BE'),
    Type.Literal('BZ'),
    Type.Literal('BJ'),
    Type.Literal('BM'),
    Type.Literal('BT'),
    Type.Literal('BO'),
    Type.Literal('BA'),
    Type.Literal('BW'),
    Type.Literal('BR'),
    Type.Literal('IO'),
    Type.Literal('VG'),
    Type.Literal('BN'),
    Type.Literal('BG'),
    Type.Literal('BF'),
    Type.Literal('BI'),
    Type.Literal('KH'),
    Type.Literal('CM'),
    Type.Literal('CA'),
    Type.Literal('CV'),
    Type.Literal('KY'),
    Type.Literal('CF'),
    Type.Literal('TD'),
    Type.Literal('CL'),
    Type.Literal('CN'),
    Type.Literal('CX'),
    Type.Literal('CC'),
    Type.Literal('CO'),
    Type.Literal('KM'),
    Type.Literal('CK'),
    Type.Literal('CR'),
    Type.Literal('HR'),
    Type.Literal('CU'),
    Type.Literal('CW'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('CD'),
    Type.Literal('DK'),
    Type.Literal('DJ'),
    Type.Literal('DM'),
    Type.Literal('DO'),
    Type.Literal('TL'),
    Type.Literal('EC'),
    Type.Literal('EG'),
    Type.Literal('SV'),
    Type.Literal('GQ'),
    Type.Literal('ER'),
    Type.Literal('EE'),
    Type.Literal('ET'),
    Type.Literal('FK'),
    Type.Literal('FO'),
    Type.Literal('FJ'),
    Type.Literal('FI'),
    Type.Literal('FR'),
    Type.Literal('PF'),
    Type.Literal('GA'),
    Type.Literal('GM'),
    Type.Literal('GE'),
    Type.Literal('DE'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GR'),
    Type.Literal('GL'),
    Type.Literal('GD'),
    Type.Literal('GU'),
    Type.Literal('GT'),
    Type.Literal('GG'),
    Type.Literal('GN'),
    Type.Literal('GW'),
    Type.Literal('GY'),
    Type.Literal('HT'),
    Type.Literal('HN'),
    Type.Literal('HK'),
    Type.Literal('HU'),
    Type.Literal('IS'),
    Type.Literal('IN'),
    Type.Literal('ID'),
    Type.Literal('IR'),
    Type.Literal('IQ'),
    Type.Literal('IE'),
    Type.Literal('IM'),
    Type.Literal('IL'),
    Type.Literal('IT'),
    Type.Literal('CI'),
    Type.Literal('JM'),
    Type.Literal('JP'),
    Type.Literal('JE'),
    Type.Literal('JO'),
    Type.Literal('KZ'),
    Type.Literal('KE'),
    Type.Literal('KI'),
    Type.Literal('KW'),
    Type.Literal('KG'),
    Type.Literal('LA'),
    Type.Literal('LV'),
    Type.Literal('LB'),
    Type.Literal('LS'),
    Type.Literal('LR'),
    Type.Literal('LY'),
    Type.Literal('LI'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('MO'),
    Type.Literal('MK'),
    Type.Literal('MG'),
    Type.Literal('MW'),
    Type.Literal('MY'),
    Type.Literal('MV'),
    Type.Literal('ML'),
    Type.Literal('MT'),
    Type.Literal('MH'),
    Type.Literal('MR'),
    Type.Literal('MU'),
    Type.Literal('YT'),
    Type.Literal('MX'),
    Type.Literal('FM'),
    Type.Literal('MD'),
    Type.Literal('MC'),
    Type.Literal('MN'),
    Type.Literal('ME'),
    Type.Literal('MS'),
    Type.Literal('MA'),
    Type.Literal('MZ'),
    Type.Literal('MM'),
    Type.Literal('NA'),
    Type.Literal('NR'),
    Type.Literal('NP'),
    Type.Literal('NL'),
    Type.Literal('AN'),
    Type.Literal('NC'),
    Type.Literal('NZ'),
    Type.Literal('NI'),
    Type.Literal('NE'),
    Type.Literal('NG'),
    Type.Literal('NU'),
    Type.Literal('KP'),
    Type.Literal('MP'),
    Type.Literal('NO'),
    Type.Literal('OM'),
    Type.Literal('PK'),
    Type.Literal('PW'),
    Type.Literal('PA'),
    Type.Literal('PG'),
    Type.Literal('PY'),
    Type.Literal('PE'),
    Type.Literal('PH'),
    Type.Literal('PN'),
    Type.Literal('PL'),
    Type.Literal('PT'),
    Type.Literal('PR'),
    Type.Literal('QA'),
    Type.Literal('CG'),
    Type.Literal('RE'),
    Type.Literal('RO'),
    Type.Literal('RU'),
    Type.Literal('RW'),
    Type.Literal('BL'),
    Type.Literal('SH'),
    Type.Literal('KN'),
    Type.Literal('LC'),
    Type.Literal('MF'),
    Type.Literal('PM'),
    Type.Literal('VC'),
    Type.Literal('WS'),
    Type.Literal('SM'),
    Type.Literal('ST'),
    Type.Literal('SA'),
    Type.Literal('SN'),
    Type.Literal('RS'),
    Type.Literal('SC'),
    Type.Literal('SL'),
    Type.Literal('SG'),
    Type.Literal('SX'),
    Type.Literal('SK'),
    Type.Literal('SI'),
    Type.Literal('SB'),
    Type.Literal('SO'),
    Type.Literal('ZA'),
    Type.Literal('KR'),
    Type.Literal('ES'),
    Type.Literal('LK'),
    Type.Literal('SD'),
    Type.Literal('SR'),
    Type.Literal('SJ'),
    Type.Literal('SZ'),
    Type.Literal('SE'),
    Type.Literal('CH'),
    Type.Literal('SY'),
    Type.Literal('TW'),
    Type.Literal('TJ'),
    Type.Literal('TZ'),
    Type.Literal('TH'),
    Type.Literal('TG'),
    Type.Literal('TK'),
    Type.Literal('TO'),
    Type.Literal('TT'),
    Type.Literal('TN'),
    Type.Literal('TR'),
    Type.Literal('TM'),
    Type.Literal('TC'),
    Type.Literal('TV'),
    Type.Literal('VI'),
    Type.Literal('UG'),
    Type.Literal('UA'),
    Type.Literal('AE'),
    Type.Literal('GB'),
    Type.Literal('US'),
    Type.Literal('UY'),
    Type.Literal('UZ'),
    Type.Literal('VU'),
    Type.Literal('VA'),
    Type.Literal('VE'),
    Type.Literal('VN'),
    Type.Literal('WF'),
    Type.Literal('EH'),
    Type.Literal('YE'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
  ],
  { ref: 'PhoneNumberCountryCode' },
)

export type PhoneNumberCountryCode = Static<typeof PhoneNumberCountryCodeSchema>

export const PhoneNumberTypeSchema = Type.Union([Type.Literal('TOLL_FREE'), Type.Literal('DID')], {
  ref: 'PhoneNumberType',
})

export type PhoneNumberType = Static<typeof PhoneNumberTypeSchema>

export const PhoneNumberDescriptionSchema = Type.String({
  ref: 'PhoneNumberDescription',
  pattern: '^[\\W\\S_]*',
  minLength: 0,
  maxLength: 500,
})

export type PhoneNumberDescription = Static<typeof PhoneNumberDescriptionSchema>

export const PhoneNumberWorkflowStatusSchema = Type.Union(
  [Type.Literal('CLAIMED'), Type.Literal('IN_PROGRESS'), Type.Literal('FAILED')],
  { ref: 'PhoneNumberWorkflowStatus' },
)

export type PhoneNumberWorkflowStatus = Static<typeof PhoneNumberWorkflowStatusSchema>

export const PhoneNumberWorkflowMessageSchema = Type.String({
  ref: 'PhoneNumberWorkflowMessage',
  pattern: '^[\\W\\S_]*',
  minLength: 0,
  maxLength: 255,
})

export type PhoneNumberWorkflowMessage = Static<typeof PhoneNumberWorkflowMessageSchema>

export const PhoneNumberStatusSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([PhoneNumberWorkflowStatusSchema, Type.Any({ description: 'The status.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        PhoneNumberWorkflowMessageSchema,
        Type.Any({ description: 'The status message.' }),
      ]),
    ),
  },
  {
    ref: 'PhoneNumberStatus',
    description:
      '<p>The status of the phone number.</p> <ul> <li> <p> <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation succeeded.</p> </li> <li> <p> <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at a later time to verify if the previous operation has completed.</p> </li> <li> <p> <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you have one day to retry claiming the phone number before the number is released back to the inventory for other customers to claim.</p> </li> </ul>',
  },
)

export type PhoneNumberStatus = Static<typeof PhoneNumberStatusSchema>

export const ClaimedPhoneNumberSummarySchema = Type.Object(
  {
    PhoneNumberId: Type.Optional(
      Type.Intersect([
        PhoneNumberIdSchema,
        Type.Any({ description: 'A unique identifier for the phone number.' }),
      ]),
    ),
    PhoneNumberArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        PhoneNumberSchema,
        Type.Any({
          description:
            'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
        }),
      ]),
    ),
    PhoneNumberCountryCode: Type.Optional(
      Type.Intersect([
        PhoneNumberCountryCodeSchema,
        Type.Any({ description: 'The ISO country code.' }),
      ]),
    ),
    PhoneNumberType: Type.Optional(
      Type.Intersect([
        PhoneNumberTypeSchema,
        Type.Any({ description: 'The type of phone number.' }),
      ]),
    ),
    PhoneNumberDescription: Type.Optional(
      Type.Intersect([
        PhoneNumberDescriptionSchema,
        Type.Any({ description: 'The description of the phone number.' }),
      ]),
    ),
    TargetArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    PhoneNumberStatus: Type.Optional(
      Type.Intersect([
        PhoneNumberStatusSchema,
        Type.Any({
          description:
            '<p>The status of the phone number.</p> <ul> <li> <p> <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation succeeded.</p> </li> <li> <p> <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at a later time to verify if the previous operation has completed.</p> </li> <li> <p> <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you have one day to retry claiming the phone number before the number is released back to the inventory for other customers to claim.</p> </li> </ul> <note> <p>You will not be billed for the phone number during the 1-day period if number claiming fails. </p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'ClaimedPhoneNumberSummary',
    description:
      'Information about a phone number that has been claimed to your Amazon Connect instance or traffic distribution group.',
  },
)

export type ClaimedPhoneNumberSummary = Static<typeof ClaimedPhoneNumberSummarySchema>

export const DescribePhoneNumberResponseSchema = Type.Object(
  {
    ClaimedPhoneNumberSummary: Type.Optional(
      Type.Intersect([
        ClaimedPhoneNumberSummarySchema,
        Type.Any({
          description:
            "Information about a phone number that's been claimed to your Amazon Connect instance or traffic distribution group.",
        }),
      ]),
    ),
  },
  { ref: 'DescribePhoneNumberResponse' },
)

export type DescribePhoneNumberResponse = Static<typeof DescribePhoneNumberResponseSchema>

export const QueueDescriptionSchema = Type.String({
  ref: 'QueueDescription',
  minLength: 1,
  maxLength: 250,
})

export type QueueDescription = Static<typeof QueueDescriptionSchema>

export const OutboundCallerConfigSchema = Type.Object(
  {
    OutboundCallerIdName: Type.Optional(
      Type.Intersect([
        OutboundCallerIdNameSchema,
        Type.Any({ description: 'The caller ID name.' }),
      ]),
    ),
    OutboundCallerIdNumberId: Type.Optional(
      Type.Intersect([PhoneNumberIdSchema, Type.Any({ description: 'The caller ID number.' })]),
    ),
    OutboundFlowId: Type.Optional(
      Type.Intersect([
        ContactFlowIdSchema,
        Type.Any({ description: 'The outbound whisper flow to be used during an outbound call.' }),
      ]),
    ),
  },
  {
    ref: 'OutboundCallerConfig',
    description: 'The outbound caller ID name, number, and outbound whisper flow.',
  },
)

export type OutboundCallerConfig = Static<typeof OutboundCallerConfigSchema>

export const QueueMaxContactsSchema = Type.Integer({ ref: 'QueueMaxContacts', minimum: 0 })

export type QueueMaxContacts = Static<typeof QueueMaxContactsSchema>

export const QueueStatusSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'QueueStatus',
})

export type QueueStatus = Static<typeof QueueStatusSchema>

export const QueueSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        CommonNameLength127Schema,
        Type.Any({ description: 'The name of the queue.' }),
      ]),
    ),
    QueueArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the queue.' }),
      ]),
    ),
    QueueId: Type.Optional(
      Type.Intersect([QueueIdSchema, Type.Any({ description: 'The identifier for the queue.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        QueueDescriptionSchema,
        Type.Any({ description: 'The description of the queue.' }),
      ]),
    ),
    OutboundCallerConfig: Type.Optional(
      Type.Intersect([
        OutboundCallerConfigSchema,
        Type.Any({
          description: 'The outbound caller ID name, number, and outbound whisper flow.',
        }),
      ]),
    ),
    HoursOfOperationId: Type.Optional(
      Type.Intersect([
        HoursOfOperationIdSchema,
        Type.Any({ description: 'The identifier for the hours of operation.' }),
      ]),
    ),
    MaxContacts: Type.Optional(
      Type.Intersect([
        QueueMaxContactsSchema,
        Type.Any({
          description:
            'The maximum number of contacts that can be in the queue before it is considered full.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([QueueStatusSchema, Type.Any({ description: 'The status of the queue.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'Queue', description: 'Contains information about a queue.' },
)

export type Queue = Static<typeof QueueSchema>

export const DescribeQueueResponseSchema = Type.Object(
  {
    Queue: Type.Optional(
      Type.Intersect([QueueSchema, Type.Any({ description: 'The name of the queue.' })]),
    ),
  },
  { ref: 'DescribeQueueResponse' },
)

export type DescribeQueueResponse = Static<typeof DescribeQueueResponseSchema>

export const QuickConnectNameSchema = Type.String({
  ref: 'QuickConnectName',
  minLength: 1,
  maxLength: 127,
})

export type QuickConnectName = Static<typeof QuickConnectNameSchema>

export const QuickConnectDescriptionSchema = Type.String({
  ref: 'QuickConnectDescription',
  minLength: 1,
  maxLength: 250,
})

export type QuickConnectDescription = Static<typeof QuickConnectDescriptionSchema>

export const QuickConnectConfigSchema = Type.Object(
  {
    QuickConnectType: Type.Intersect([
      QuickConnectTypeSchema,
      Type.Any({
        description:
          'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
      }),
    ]),
    UserConfig: Type.Optional(
      Type.Intersect([
        UserQuickConnectConfigSchema,
        Type.Any({
          description: 'The user configuration. This is required only if QuickConnectType is USER.',
        }),
      ]),
    ),
    QueueConfig: Type.Optional(
      Type.Intersect([
        QueueQuickConnectConfigSchema,
        Type.Any({
          description:
            'The queue configuration. This is required only if QuickConnectType is QUEUE.',
        }),
      ]),
    ),
    PhoneConfig: Type.Optional(
      Type.Intersect([
        PhoneNumberQuickConnectConfigSchema,
        Type.Any({
          description:
            'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
        }),
      ]),
    ),
  },
  {
    ref: 'QuickConnectConfig',
    description: 'Contains configuration settings for a quick connect.',
  },
)

export type QuickConnectConfig = Static<typeof QuickConnectConfigSchema>

export const QuickConnectSchema = Type.Object(
  {
    QuickConnectARN: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the quick connect.' }),
      ]),
    ),
    QuickConnectId: Type.Optional(
      Type.Intersect([
        QuickConnectIdSchema,
        Type.Any({ description: 'The identifier for the quick connect.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        QuickConnectNameSchema,
        Type.Any({ description: 'The name of the quick connect.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        QuickConnectDescriptionSchema,
        Type.Any({ description: 'The description.' }),
      ]),
    ),
    QuickConnectConfig: Type.Optional(
      Type.Intersect([
        QuickConnectConfigSchema,
        Type.Any({ description: 'Contains information about the quick connect.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'QuickConnect', description: 'Contains information about a quick connect.' },
)

export type QuickConnect = Static<typeof QuickConnectSchema>

export const DescribeQuickConnectResponseSchema = Type.Object(
  {
    QuickConnect: Type.Optional(
      Type.Intersect([
        QuickConnectSchema,
        Type.Any({ description: 'Information about the quick connect.' }),
      ]),
    ),
  },
  { ref: 'DescribeQuickConnectResponse' },
)

export type DescribeQuickConnectResponse = Static<typeof DescribeQuickConnectResponseSchema>

export const RoutingProfileNameSchema = Type.String({
  ref: 'RoutingProfileName',
  minLength: 1,
  maxLength: 127,
})

export type RoutingProfileName = Static<typeof RoutingProfileNameSchema>

export const RoutingProfileDescriptionSchema = Type.String({
  ref: 'RoutingProfileDescription',
  minLength: 1,
  maxLength: 250,
})

export type RoutingProfileDescription = Static<typeof RoutingProfileDescriptionSchema>

export const MediaConcurrenciesSchema = Type.Array(MediaConcurrencySchema, {
  ref: 'MediaConcurrencies',
})

export type MediaConcurrencies = Static<typeof MediaConcurrenciesSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const RoutingProfileSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        RoutingProfileNameSchema,
        Type.Any({ description: 'The name of the routing profile.' }),
      ]),
    ),
    RoutingProfileArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the routing profile.' }),
      ]),
    ),
    RoutingProfileId: Type.Optional(
      Type.Intersect([
        RoutingProfileIdSchema,
        Type.Any({ description: 'The identifier of the routing profile.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RoutingProfileDescriptionSchema,
        Type.Any({ description: 'The description of the routing profile.' }),
      ]),
    ),
    MediaConcurrencies: Type.Optional(
      Type.Intersect([
        MediaConcurrenciesSchema,
        Type.Any({
          description:
            'The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.',
        }),
      ]),
    ),
    DefaultOutboundQueueId: Type.Optional(
      Type.Intersect([
        QueueIdSchema,
        Type.Any({
          description: 'The identifier of the default outbound queue for this routing profile.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    NumberOfAssociatedQueues: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of associated queues in routing profile.' }),
      ]),
    ),
    NumberOfAssociatedUsers: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of associated users in routing profile.' }),
      ]),
    ),
  },
  { ref: 'RoutingProfile', description: 'Contains information about a routing profile.' },
)

export type RoutingProfile = Static<typeof RoutingProfileSchema>

export const DescribeRoutingProfileResponseSchema = Type.Object(
  {
    RoutingProfile: Type.Optional(
      Type.Intersect([RoutingProfileSchema, Type.Any({ description: 'The routing profile.' })]),
    ),
  },
  { ref: 'DescribeRoutingProfileResponse' },
)

export type DescribeRoutingProfileResponse = Static<typeof DescribeRoutingProfileResponseSchema>

export const RuleNameSchema = Type.String({
  ref: 'RuleName',
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export type RuleName = Static<typeof RuleNameSchema>

export const RuleTriggerEventSourceSchema = Type.Object(
  {
    EventSourceName: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({ description: 'The name of the event source.' }),
    ]),
    IntegrationAssociationId: Type.Optional(
      Type.Intersect([
        IntegrationAssociationIdSchema,
        Type.Any({ description: 'The identifier for the integration association.' }),
      ]),
    ),
  },
  {
    ref: 'RuleTriggerEventSource',
    description:
      'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
  },
)

export type RuleTriggerEventSource = Static<typeof RuleTriggerEventSourceSchema>

export const RuleFunctionSchema = Type.String({ ref: 'RuleFunction' })

export type RuleFunction = Static<typeof RuleFunctionSchema>

export const RuleActionsSchema = Type.Array(RuleActionSchema, { ref: 'RuleActions' })

export type RuleActions = Static<typeof RuleActionsSchema>

export const RulePublishStatusSchema = Type.Union(
  [Type.Literal('DRAFT'), Type.Literal('PUBLISHED')],
  { ref: 'RulePublishStatus' },
)

export type RulePublishStatus = Static<typeof RulePublishStatusSchema>

export const RuleSchema = Type.Object(
  {
    Name: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    RuleId: Type.Intersect([
      RuleIdSchema,
      Type.Any({ description: 'A unique identifier for the rule.' }),
    ]),
    RuleArn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ]),
    TriggerEventSource: Type.Intersect([
      RuleTriggerEventSourceSchema,
      Type.Any({ description: 'The event source to trigger the rule.' }),
    ]),
    Function: Type.Intersect([
      RuleFunctionSchema,
      Type.Any({ description: 'The conditions of the rule.' }),
    ]),
    Actions: Type.Intersect([
      RuleActionsSchema,
      Type.Any({ description: 'A list of actions to be run when the rule is triggered.' }),
    ]),
    PublishStatus: Type.Intersect([
      RulePublishStatusSchema,
      Type.Any({ description: 'The publish status of the rule.' }),
    ]),
    CreatedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp for when the rule was created.' }),
    ]),
    LastUpdatedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp for the when the rule was last updated.' }),
    ]),
    LastUpdatedBy: Type.Intersect([
      ARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the user who last updated the rule.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'Rule', description: 'Information about a rule.' },
)

export type Rule = Static<typeof RuleSchema>

export const DescribeRuleResponseSchema = Type.Object(
  { Rule: Type.Intersect([RuleSchema, Type.Any({ description: 'Information about the rule.' })]) },
  { ref: 'DescribeRuleResponse' },
)

export type DescribeRuleResponse = Static<typeof DescribeRuleResponseSchema>

export const SecurityProfileNameSchema = Type.String({ ref: 'SecurityProfileName' })

export type SecurityProfileName = Static<typeof SecurityProfileNameSchema>

export const SecurityProfileDescriptionSchema = Type.String({
  ref: 'SecurityProfileDescription',
  maxLength: 250,
})

export type SecurityProfileDescription = Static<typeof SecurityProfileDescriptionSchema>

export const AllowedAccessControlTagsSchema = Type.Record(
  Type.String(),
  SecurityProfilePolicyValueSchema,
  { ref: 'AllowedAccessControlTags', maxProperties: 2 },
)

export type AllowedAccessControlTags = Static<typeof AllowedAccessControlTagsSchema>

export const TagRestrictedResourceListSchema = Type.Array(TagRestrictedResourceNameSchema, {
  ref: 'TagRestrictedResourceList',
  maxItems: 10,
})

export type TagRestrictedResourceList = Static<typeof TagRestrictedResourceListSchema>

export const SecurityProfileSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        SecurityProfileIdSchema,
        Type.Any({ description: 'The identifier for the security profile.' }),
      ]),
    ),
    OrganizationResourceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'The organization resource identifier for the security profile.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the secruity profile.' }),
      ]),
    ),
    SecurityProfileName: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: 'The name for the security profile.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        SecurityProfileDescriptionSchema,
        Type.Any({ description: 'The description of the security profile.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    AllowedAccessControlTags: Type.Optional(
      Type.Intersect([
        AllowedAccessControlTagsSchema,
        Type.Any({
          description:
            'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
        }),
      ]),
    ),
    TagRestrictedResources: Type.Optional(
      Type.Intersect([
        TagRestrictedResourceListSchema,
        Type.Any({
          description:
            'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
        }),
      ]),
    ),
  },
  { ref: 'SecurityProfile', description: 'Contains information about a security profile.' },
)

export type SecurityProfile = Static<typeof SecurityProfileSchema>

export const DescribeSecurityProfileResponseSchema = Type.Object(
  {
    SecurityProfile: Type.Optional(
      Type.Intersect([SecurityProfileSchema, Type.Any({ description: 'The security profile.' })]),
    ),
  },
  { ref: 'DescribeSecurityProfileResponse' },
)

export type DescribeSecurityProfileResponse = Static<typeof DescribeSecurityProfileResponseSchema>

export const Name128Schema = Type.String({
  ref: 'Name128',
  pattern: '(^[\\S].*[\\S]$)|(^[\\S]$)',
  minLength: 1,
  maxLength: 128,
})

export type Name128 = Static<typeof Name128Schema>

export const Description250Schema = Type.String({
  ref: 'Description250',
  pattern: '(^[\\S].*[\\S]$)|(^[\\S]$)',
  minLength: 1,
  maxLength: 250,
})

export type Description250 = Static<typeof Description250Schema>

export const InstanceArnSchema = Type.String({
  ref: 'InstanceArn',
  pattern:
    'arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9-]{1}:[0-9]{1,20}:instance/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export type InstanceArn = Static<typeof InstanceArnSchema>

export const TrafficDistributionGroupStatusSchema = Type.Union(
  [
    Type.Literal('CREATION_IN_PROGRESS'),
    Type.Literal('ACTIVE'),
    Type.Literal('CREATION_FAILED'),
    Type.Literal('PENDING_DELETION'),
    Type.Literal('DELETION_FAILED'),
    Type.Literal('UPDATE_IN_PROGRESS'),
  ],
  { ref: 'TrafficDistributionGroupStatus' },
)

export type TrafficDistributionGroupStatus = Static<typeof TrafficDistributionGroupStatusSchema>

export const TrafficDistributionGroupSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupIdSchema,
        Type.Any({
          description:
            'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        Name128Schema,
        Type.Any({ description: 'The name of the traffic distribution group.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        Description250Schema,
        Type.Any({ description: 'The description of the traffic distribution group.' }),
      ]),
    ),
    InstanceArn: Type.Optional(
      Type.Intersect([
        InstanceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN).' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupStatusSchema,
        Type.Any({
          description:
            '<p>The status of the traffic distribution group.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>ACTIVE</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has succeeded.</p> </li> <li> <p> <code>CREATION_FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>PENDING_DELETION</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>DELETION_FAILED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdateTrafficDistributionGroup.html">UpdateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  {
    ref: 'TrafficDistributionGroup',
    description: 'Information about a traffic distribution group.',
  },
)

export type TrafficDistributionGroup = Static<typeof TrafficDistributionGroupSchema>

export const DescribeTrafficDistributionGroupResponseSchema = Type.Object(
  {
    TrafficDistributionGroup: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupSchema,
        Type.Any({ description: 'Information about the traffic distribution group.' }),
      ]),
    ),
  },
  { ref: 'DescribeTrafficDistributionGroupResponse' },
)

export type DescribeTrafficDistributionGroupResponse = Static<
  typeof DescribeTrafficDistributionGroupResponseSchema
>

export const AgentUsernameSchema = Type.String({
  ref: 'AgentUsername',
  minLength: 1,
  maxLength: 100,
})

export type AgentUsername = Static<typeof AgentUsernameSchema>

export const UserIdentityInfoSchema = Type.Object(
  {
    FirstName: Type.Optional(
      Type.Intersect([
        AgentFirstNameSchema,
        Type.Any({
          description:
            'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
        }),
      ]),
    ),
    LastName: Type.Optional(
      Type.Intersect([
        AgentLastNameSchema,
        Type.Any({
          description:
            'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
        }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
        }),
      ]),
    ),
    SecondaryEmail: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
        }),
      ]),
    ),
    Mobile: Type.Optional(
      Type.Intersect([PhoneNumberSchema, Type.Any({ description: "The user's mobile number." })]),
    ),
  },
  { ref: 'UserIdentityInfo', description: 'Contains information about the identity of a user.' },
)

export type UserIdentityInfo = Static<typeof UserIdentityInfoSchema>

export const UserPhoneConfigSchema = Type.Object(
  {
    PhoneType: Type.Intersect([PhoneTypeSchema, Type.Any({ description: 'The phone type.' })]),
    AutoAccept: Type.Optional(
      Type.Intersect([AutoAcceptSchema, Type.Any({ description: 'The Auto accept setting.' })]),
    ),
    AfterContactWorkTimeLimit: Type.Optional(
      Type.Intersect([
        AfterContactWorkTimeLimitSchema,
        Type.Any({
          description:
            '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
        }),
      ]),
    ),
    DeskPhoneNumber: Type.Optional(
      Type.Intersect([
        PhoneNumberSchema,
        Type.Any({ description: "The phone number for the user's desk phone." }),
      ]),
    ),
  },
  {
    ref: 'UserPhoneConfig',
    description: 'Contains information about the phone configuration settings for a user.',
  },
)

export type UserPhoneConfig = Static<typeof UserPhoneConfigSchema>

export const DirectoryUserIdSchema = Type.String({ ref: 'DirectoryUserId' })

export type DirectoryUserId = Static<typeof DirectoryUserIdSchema>

export const SecurityProfileIdsSchema = Type.Array(SecurityProfileIdSchema, {
  ref: 'SecurityProfileIds',
  minItems: 1,
  maxItems: 10,
})

export type SecurityProfileIds = Static<typeof SecurityProfileIdsSchema>

export const UserSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The identifier of the user account.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user account.' }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        AgentUsernameSchema,
        Type.Any({ description: 'The user name assigned to the user account.' }),
      ]),
    ),
    IdentityInfo: Type.Optional(
      Type.Intersect([
        UserIdentityInfoSchema,
        Type.Any({ description: 'Information about the user identity.' }),
      ]),
    ),
    PhoneConfig: Type.Optional(
      Type.Intersect([
        UserPhoneConfigSchema,
        Type.Any({ description: 'Information about the phone configuration for the user.' }),
      ]),
    ),
    DirectoryUserId: Type.Optional(
      Type.Intersect([
        DirectoryUserIdSchema,
        Type.Any({
          description:
            'The identifier of the user account in the directory used for identity management.',
        }),
      ]),
    ),
    SecurityProfileIds: Type.Optional(
      Type.Intersect([
        SecurityProfileIdsSchema,
        Type.Any({ description: 'The identifiers of the security profiles for the user.' }),
      ]),
    ),
    RoutingProfileId: Type.Optional(
      Type.Intersect([
        RoutingProfileIdSchema,
        Type.Any({ description: 'The identifier of the routing profile for the user.' }),
      ]),
    ),
    HierarchyGroupId: Type.Optional(
      Type.Intersect([
        HierarchyGroupIdSchema,
        Type.Any({ description: 'The identifier of the hierarchy group for the user.' }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags.' })])),
  },
  {
    ref: 'User',
    description: 'Contains information about a user account for an Amazon Connect instance.',
  },
)

export type User = Static<typeof UserSchema>

export const DescribeUserResponseSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([
        UserSchema,
        Type.Any({ description: 'Information about the user account and configuration settings.' }),
      ]),
    ),
  },
  { ref: 'DescribeUserResponse' },
)

export type DescribeUserResponse = Static<typeof DescribeUserResponseSchema>

export const HierarchyGroupNameSchema = Type.String({ ref: 'HierarchyGroupName' })

export type HierarchyGroupName = Static<typeof HierarchyGroupNameSchema>

export const HierarchyLevelIdSchema = Type.String({ ref: 'HierarchyLevelId' })

export type HierarchyLevelId = Static<typeof HierarchyLevelIdSchema>

export const HierarchyGroupSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        HierarchyGroupIdSchema,
        Type.Any({ description: 'The identifier of the hierarchy group.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the hierarchy group.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        HierarchyGroupNameSchema,
        Type.Any({ description: 'The name of the hierarchy group.' }),
      ]),
    ),
  },
  {
    ref: 'HierarchyGroupSummary',
    description: 'Contains summary information about a hierarchy group.',
  },
)

export type HierarchyGroupSummary = Static<typeof HierarchyGroupSummarySchema>

export const HierarchyPathSchema = Type.Object(
  {
    LevelOne: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummarySchema,
        Type.Any({ description: 'Information about level one.' }),
      ]),
    ),
    LevelTwo: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummarySchema,
        Type.Any({ description: 'Information about level two.' }),
      ]),
    ),
    LevelThree: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummarySchema,
        Type.Any({ description: 'Information about level three.' }),
      ]),
    ),
    LevelFour: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummarySchema,
        Type.Any({ description: 'Information about level four.' }),
      ]),
    ),
    LevelFive: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummarySchema,
        Type.Any({ description: 'Information about level five.' }),
      ]),
    ),
  },
  {
    ref: 'HierarchyPath',
    description: 'Contains information about the levels of a hierarchy group.',
  },
)

export type HierarchyPath = Static<typeof HierarchyPathSchema>

export const HierarchyGroupSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        HierarchyGroupIdSchema,
        Type.Any({ description: 'The identifier of the hierarchy group.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the hierarchy group.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        HierarchyGroupNameSchema,
        Type.Any({ description: 'The name of the hierarchy group.' }),
      ]),
    ),
    LevelId: Type.Optional(
      Type.Intersect([
        HierarchyLevelIdSchema,
        Type.Any({ description: 'The identifier of the level in the hierarchy group.' }),
      ]),
    ),
    HierarchyPath: Type.Optional(
      Type.Intersect([
        HierarchyPathSchema,
        Type.Any({ description: 'Information about the levels in the hierarchy group.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'HierarchyGroup', description: 'Contains information about a hierarchy group.' },
)

export type HierarchyGroup = Static<typeof HierarchyGroupSchema>

export const DescribeUserHierarchyGroupResponseSchema = Type.Object(
  {
    HierarchyGroup: Type.Optional(
      Type.Intersect([
        HierarchyGroupSchema,
        Type.Any({ description: 'Information about the hierarchy group.' }),
      ]),
    ),
  },
  { ref: 'DescribeUserHierarchyGroupResponse' },
)

export type DescribeUserHierarchyGroupResponse = Static<
  typeof DescribeUserHierarchyGroupResponseSchema
>

export const HierarchyLevelNameSchema = Type.String({ ref: 'HierarchyLevelName' })

export type HierarchyLevelName = Static<typeof HierarchyLevelNameSchema>

export const HierarchyLevelSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        HierarchyLevelIdSchema,
        Type.Any({ description: 'The identifier of the hierarchy level.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the hierarchy level.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        HierarchyLevelNameSchema,
        Type.Any({ description: 'The name of the hierarchy level.' }),
      ]),
    ),
  },
  { ref: 'HierarchyLevel', description: 'Contains information about a hierarchy level.' },
)

export type HierarchyLevel = Static<typeof HierarchyLevelSchema>

export const HierarchyStructureSchema = Type.Object(
  {
    LevelOne: Type.Optional(
      Type.Intersect([
        HierarchyLevelSchema,
        Type.Any({ description: 'Information about level one.' }),
      ]),
    ),
    LevelTwo: Type.Optional(
      Type.Intersect([
        HierarchyLevelSchema,
        Type.Any({ description: 'Information about level two.' }),
      ]),
    ),
    LevelThree: Type.Optional(
      Type.Intersect([
        HierarchyLevelSchema,
        Type.Any({ description: 'Information about level three.' }),
      ]),
    ),
    LevelFour: Type.Optional(
      Type.Intersect([
        HierarchyLevelSchema,
        Type.Any({ description: 'Information about level four.' }),
      ]),
    ),
    LevelFive: Type.Optional(
      Type.Intersect([
        HierarchyLevelSchema,
        Type.Any({ description: 'Information about level five.' }),
      ]),
    ),
  },
  { ref: 'HierarchyStructure', description: 'Contains information about a hierarchy structure.' },
)

export type HierarchyStructure = Static<typeof HierarchyStructureSchema>

export const DescribeUserHierarchyStructureResponseSchema = Type.Object(
  {
    HierarchyStructure: Type.Optional(
      Type.Intersect([
        HierarchyStructureSchema,
        Type.Any({ description: 'Information about the hierarchy structure.' }),
      ]),
    ),
  },
  { ref: 'DescribeUserHierarchyStructureResponse' },
)

export type DescribeUserHierarchyStructureResponse = Static<
  typeof DescribeUserHierarchyStructureResponseSchema
>

export const VocabularyNameSchema = Type.String({
  ref: 'VocabularyName',
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 140,
})

export type VocabularyName = Static<typeof VocabularyNameSchema>

export const VocabularyLanguageCodeSchema = Type.Union(
  [
    Type.Literal('ar-AE'),
    Type.Literal('de-CH'),
    Type.Literal('de-DE'),
    Type.Literal('en-AB'),
    Type.Literal('en-AU'),
    Type.Literal('en-GB'),
    Type.Literal('en-IE'),
    Type.Literal('en-IN'),
    Type.Literal('en-US'),
    Type.Literal('en-WL'),
    Type.Literal('es-ES'),
    Type.Literal('es-US'),
    Type.Literal('fr-CA'),
    Type.Literal('fr-FR'),
    Type.Literal('hi-IN'),
    Type.Literal('it-IT'),
    Type.Literal('ja-JP'),
    Type.Literal('ko-KR'),
    Type.Literal('pt-BR'),
    Type.Literal('pt-PT'),
    Type.Literal('zh-CN'),
    Type.Literal('en-NZ'),
    Type.Literal('en-ZA'),
  ],
  { ref: 'VocabularyLanguageCode' },
)

export type VocabularyLanguageCode = Static<typeof VocabularyLanguageCodeSchema>

export const VocabularyLastModifiedTimeSchema = Type.String({
  ref: 'VocabularyLastModifiedTime',
  format: 'date-time',
})

export type VocabularyLastModifiedTime = Static<typeof VocabularyLastModifiedTimeSchema>

export const VocabularyFailureReasonSchema = Type.String({ ref: 'VocabularyFailureReason' })

export type VocabularyFailureReason = Static<typeof VocabularyFailureReasonSchema>

export const VocabularyContentSchema = Type.String({
  ref: 'VocabularyContent',
  minLength: 1,
  maxLength: 60000,
})

export type VocabularyContent = Static<typeof VocabularyContentSchema>

export const VocabularySchema = Type.Object(
  {
    Name: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({ description: 'A unique name of the custom vocabulary.' }),
    ]),
    Id: Type.Intersect([
      VocabularyIdSchema,
      Type.Any({ description: 'The identifier of the custom vocabulary.' }),
    ]),
    Arn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the custom vocabulary.' }),
    ]),
    LanguageCode: Type.Intersect([
      VocabularyLanguageCodeSchema,
      Type.Any({
        description:
          'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
      }),
    ]),
    State: Type.Intersect([
      VocabularyStateSchema,
      Type.Any({ description: 'The current state of the custom vocabulary.' }),
    ]),
    LastModifiedTime: Type.Intersect([
      VocabularyLastModifiedTimeSchema,
      Type.Any({ description: 'The timestamp when the custom vocabulary was last modified.' }),
    ]),
    FailureReason: Type.Optional(
      Type.Intersect([
        VocabularyFailureReasonSchema,
        Type.Any({ description: 'The reason why the custom vocabulary was not created.' }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        VocabularyContentSchema,
        Type.Any({
          description:
            'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'Vocabulary', description: 'Contains information about a custom vocabulary.' },
)

export type Vocabulary = Static<typeof VocabularySchema>

export const DescribeVocabularyResponseSchema = Type.Object(
  {
    Vocabulary: Type.Intersect([
      VocabularySchema,
      Type.Any({
        description:
          'A list of specific words that you want Contact Lens for Amazon Connect to recognize in your audio input. They are generally domain-specific words and phrases, words that Contact Lens is not recognizing, or proper nouns.',
      }),
    ]),
  },
  { ref: 'DescribeVocabularyResponse' },
)

export type DescribeVocabularyResponse = Static<typeof DescribeVocabularyResponseSchema>

export const DismissUserContactResponseSchema = Type.Object(
  {},
  { ref: 'DismissUserContactResponse' },
)

export type DismissUserContactResponse = Static<typeof DismissUserContactResponseSchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  minLength: 0,
  maxLength: 32767,
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributesSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'Attributes',
})

export type Attributes = Static<typeof AttributesSchema>

export const GetContactAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({ description: 'Information about the attributes.' }),
      ]),
    ),
  },
  { ref: 'GetContactAttributesResponse' },
)

export type GetContactAttributesResponse = Static<typeof GetContactAttributesResponseSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const QueueReferenceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([QueueIdSchema, Type.Any({ description: 'The identifier of the queue.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the queue.' }),
      ]),
    ),
  },
  {
    ref: 'QueueReference',
    description: 'Contains information about a queue resource for which metrics are returned.',
  },
)

export type QueueReference = Static<typeof QueueReferenceSchema>

export const RoutingProfileReferenceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        RoutingProfileIdSchema,
        Type.Any({ description: 'The identifier of the routing profile.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the routing profile.' }),
      ]),
    ),
  },
  {
    ref: 'RoutingProfileReference',
    description: 'Information about the routing profile assigned to the user.',
  },
)

export type RoutingProfileReference = Static<typeof RoutingProfileReferenceSchema>

export const DimensionsSchema = Type.Object(
  {
    Queue: Type.Optional(
      Type.Intersect([
        QueueReferenceSchema,
        Type.Any({ description: 'Information about the queue for which metrics are returned.' }),
      ]),
    ),
    Channel: Type.Optional(
      Type.Intersect([
        ChannelSchema,
        Type.Any({ description: 'The channel used for grouping and filters.' }),
      ]),
    ),
    RoutingProfile: Type.Optional(RoutingProfileReferenceSchema),
  },
  {
    ref: 'Dimensions',
    description: 'Contains information about the dimensions for a set of metrics.',
  },
)

export type Dimensions = Static<typeof DimensionsSchema>

export const CurrentMetricNameSchema = Type.Union(
  [
    Type.Literal('AGENTS_ONLINE'),
    Type.Literal('AGENTS_AVAILABLE'),
    Type.Literal('AGENTS_ON_CALL'),
    Type.Literal('AGENTS_NON_PRODUCTIVE'),
    Type.Literal('AGENTS_AFTER_CONTACT_WORK'),
    Type.Literal('AGENTS_ERROR'),
    Type.Literal('AGENTS_STAFFED'),
    Type.Literal('CONTACTS_IN_QUEUE'),
    Type.Literal('OLDEST_CONTACT_AGE'),
    Type.Literal('CONTACTS_SCHEDULED'),
    Type.Literal('AGENTS_ON_CONTACT'),
    Type.Literal('SLOTS_ACTIVE'),
    Type.Literal('SLOTS_AVAILABLE'),
  ],
  { ref: 'CurrentMetricName', description: 'The current metric names.' },
)

export type CurrentMetricName = Static<typeof CurrentMetricNameSchema>

export const UnitSchema = Type.Union(
  [Type.Literal('SECONDS'), Type.Literal('COUNT'), Type.Literal('PERCENT')],
  { ref: 'Unit' },
)

export type Unit = Static<typeof UnitSchema>

export const CurrentMetricSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        CurrentMetricNameSchema,
        Type.Any({ description: 'The name of the metric.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([UnitSchema, Type.Any({ description: 'The unit for the metric.' })]),
    ),
  },
  {
    ref: 'CurrentMetric',
    description:
      'Contains information about a real-time metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
  },
)

export type CurrentMetric = Static<typeof CurrentMetricSchema>

export const ValueSchema = Type.Number({ ref: 'Value' })

export type Value = Static<typeof ValueSchema>

export const CurrentMetricDataSchema = Type.Object(
  {
    Metric: Type.Optional(
      Type.Intersect([
        CurrentMetricSchema,
        Type.Any({ description: 'Information about the metric.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([ValueSchema, Type.Any({ description: 'The value of the metric.' })]),
    ),
  },
  { ref: 'CurrentMetricData', description: 'Contains the data for a real-time metric.' },
)

export type CurrentMetricData = Static<typeof CurrentMetricDataSchema>

export const CurrentMetricDataCollectionsSchema = Type.Array(CurrentMetricDataSchema, {
  ref: 'CurrentMetricDataCollections',
})

export type CurrentMetricDataCollections = Static<typeof CurrentMetricDataCollectionsSchema>

export const CurrentMetricResultSchema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({ description: 'The dimensions for the metrics.' }),
      ]),
    ),
    Collections: Type.Optional(
      Type.Intersect([
        CurrentMetricDataCollectionsSchema,
        Type.Any({ description: 'The set of metrics.' }),
      ]),
    ),
  },
  {
    ref: 'CurrentMetricResult',
    description: 'Contains information about a set of real-time metrics.',
  },
)

export type CurrentMetricResult = Static<typeof CurrentMetricResultSchema>

export const CurrentMetricResultsSchema = Type.Array(CurrentMetricResultSchema, {
  ref: 'CurrentMetricResults',
})

export type CurrentMetricResults = Static<typeof CurrentMetricResultsSchema>

export const ApproximateTotalCountSchema = Type.Integer({ ref: 'ApproximateTotalCount' })

export type ApproximateTotalCount = Static<typeof ApproximateTotalCountSchema>

export const GetCurrentMetricDataResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If there are additional results, this is the token for the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
        }),
      ]),
    ),
    MetricResults: Type.Optional(
      Type.Intersect([
        CurrentMetricResultsSchema,
        Type.Any({ description: 'Information about the real-time metrics.' }),
      ]),
    ),
    DataSnapshotTime: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({
          description: 'The time at which the metrics were retrieved and cached for pagination.',
        }),
      ]),
    ),
    ApproximateTotalCount: Type.Optional(
      Type.Intersect([
        ApproximateTotalCountSchema,
        Type.Any({
          description: 'The total count of the result, regardless of the current page size. ',
        }),
      ]),
    ),
  },
  { ref: 'GetCurrentMetricDataResponse' },
)

export type GetCurrentMetricDataResponse = Static<typeof GetCurrentMetricDataResponseSchema>

export const QueuesSchema = Type.Array(QueueIdSchema, { ref: 'Queues', minItems: 1, maxItems: 100 })

export type Queues = Static<typeof QueuesSchema>

export const ChannelsSchema = Type.Array(ChannelSchema, { ref: 'Channels', maxItems: 3 })

export type Channels = Static<typeof ChannelsSchema>

export const RoutingProfilesSchema = Type.Array(RoutingProfileIdSchema, {
  ref: 'RoutingProfiles',
  minItems: 1,
  maxItems: 100,
})

export type RoutingProfiles = Static<typeof RoutingProfilesSchema>

export const GroupingSchema = Type.Union(
  [Type.Literal('QUEUE'), Type.Literal('CHANNEL'), Type.Literal('ROUTING_PROFILE')],
  { ref: 'Grouping' },
)

export type Grouping = Static<typeof GroupingSchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const CurrentMetricSortCriteriaSchema = Type.Object(
  {
    SortByMetric: Type.Optional(CurrentMetricNameSchema),
    SortOrder: Type.Optional(
      Type.Intersect([SortOrderSchema, Type.Any({ description: 'The way to sort.' })]),
    ),
  },
  {
    ref: 'CurrentMetricSortCriteria',
    description:
      'The way to sort the resulting response based on metrics. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.',
  },
)

export type CurrentMetricSortCriteria = Static<typeof CurrentMetricSortCriteriaSchema>

export const UserReferenceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The unique identifier for the user.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the user.' }),
      ]),
    ),
  },
  { ref: 'UserReference', description: 'Information about the user.' },
)

export type UserReference = Static<typeof UserReferenceSchema>

export const HierarchyGroupSummaryReferenceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        HierarchyGroupIdSchema,
        Type.Any({ description: 'The unique identifier for the hierarchy group.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the hierarchy group. ' }),
      ]),
    ),
  },
  { ref: 'HierarchyGroupSummaryReference', description: 'Information about the hierarchy group.' },
)

export type HierarchyGroupSummaryReference = Static<typeof HierarchyGroupSummaryReferenceSchema>

export const HierarchyPathReferenceSchema = Type.Object(
  {
    LevelOne: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummaryReferenceSchema,
        Type.Any({ description: 'Information about level one.' }),
      ]),
    ),
    LevelTwo: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummaryReferenceSchema,
        Type.Any({ description: 'Information about level two.' }),
      ]),
    ),
    LevelThree: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummaryReferenceSchema,
        Type.Any({ description: 'Information about level three.' }),
      ]),
    ),
    LevelFour: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummaryReferenceSchema,
        Type.Any({ description: 'Information about level four.' }),
      ]),
    ),
    LevelFive: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummaryReferenceSchema,
        Type.Any({ description: 'Information about level five.' }),
      ]),
    ),
  },
  {
    ref: 'HierarchyPathReference',
    description: 'Information about the levels in the hierarchy group.',
  },
)

export type HierarchyPathReference = Static<typeof HierarchyPathReferenceSchema>

export const AgentStatusReferenceSchema = Type.Object(
  {
    StatusStartTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: "The start timestamp of the agent's status." }),
      ]),
    ),
    StatusArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: "The Amazon Resource Name (ARN) of the agent's status." }),
      ]),
    ),
    StatusName: Type.Optional(
      Type.Intersect([
        AgentStatusNameSchema,
        Type.Any({ description: 'The name of the agent status.' }),
      ]),
    ),
  },
  { ref: 'AgentStatusReference', description: "Information about the agent's status." },
)

export type AgentStatusReference = Static<typeof AgentStatusReferenceSchema>

export const IntegerCountSchema = Type.Integer({ ref: 'IntegerCount', minimum: 0 })

export type IntegerCount = Static<typeof IntegerCountSchema>

export const ChannelToCountMapSchema = Type.Record(Type.String(), IntegerCountSchema, {
  ref: 'ChannelToCountMap',
})

export type ChannelToCountMap = Static<typeof ChannelToCountMapSchema>

export const ContactStateSchema = Type.Union(
  [
    Type.Literal('INCOMING'),
    Type.Literal('PENDING'),
    Type.Literal('CONNECTING'),
    Type.Literal('CONNECTED'),
    Type.Literal('CONNECTED_ONHOLD'),
    Type.Literal('MISSED'),
    Type.Literal('ERROR'),
    Type.Literal('ENDED'),
    Type.Literal('REJECTED'),
  ],
  { ref: 'ContactState' },
)

export type ContactState = Static<typeof ContactStateSchema>

export const AgentContactReferenceSchema = Type.Object(
  {
    ContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description: 'The identifier of the contact in this instance of Amazon Connect. ',
        }),
      ]),
    ),
    Channel: Type.Optional(
      Type.Intersect([ChannelSchema, Type.Any({ description: 'The channel of the contact.' })]),
    ),
    InitiationMethod: Type.Optional(
      Type.Intersect([
        ContactInitiationMethodSchema,
        Type.Any({ description: 'How the contact was initiated.' }),
      ]),
    ),
    AgentContactState: Type.Optional(
      Type.Intersect([
        ContactStateSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">state of the contact</a>.',
        }),
      ]),
    ),
    StateStartTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The epoch timestamp when the contact state started.' }),
      ]),
    ),
    ConnectedToAgentTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the contact was connected to an agent.' }),
      ]),
    ),
    Queue: Type.Optional(QueueReferenceSchema),
  },
  {
    ref: 'AgentContactReference',
    description:
      'Information about the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_Contact.html">contact</a> associated to the user.',
  },
)

export type AgentContactReference = Static<typeof AgentContactReferenceSchema>

export const AgentContactReferenceListSchema = Type.Array(AgentContactReferenceSchema, {
  ref: 'AgentContactReferenceList',
})

export type AgentContactReferenceList = Static<typeof AgentContactReferenceListSchema>

export const UserDataSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([
        UserReferenceSchema,
        Type.Any({
          description:
            'Information about the user for the data that is returned. It contains the <code>resourceId</code> and ARN of the user. ',
        }),
      ]),
    ),
    RoutingProfile: Type.Optional(
      Type.Intersect([
        RoutingProfileReferenceSchema,
        Type.Any({
          description: 'Information about the routing profile that is assigned to the user.',
        }),
      ]),
    ),
    HierarchyPath: Type.Optional(
      Type.Intersect([
        HierarchyPathReferenceSchema,
        Type.Any({
          description:
            'Contains information about the levels of a hierarchy group assigned to a user.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AgentStatusReferenceSchema,
        Type.Any({
          description:
            'The status of the agent that they manually set in their Contact Control Panel (CCP), or that the supervisor manually changes in the real-time metrics report.',
        }),
      ]),
    ),
    AvailableSlotsByChannel: Type.Optional(
      Type.Intersect([
        ChannelToCountMapSchema,
        Type.Any({
          description:
            'A map of available slots by channel. The key is a channel name. The value is an integer: the available number of slots. ',
        }),
      ]),
    ),
    MaxSlotsByChannel: Type.Optional(
      Type.Intersect([
        ChannelToCountMapSchema,
        Type.Any({
          description:
            'A map of maximum slots by channel. The key is a channel name. The value is an integer: the maximum number of slots. This is calculated from <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_MediaConcurrency.html">MediaConcurrency</a> of the <code>RoutingProfile</code> assigned to the agent. ',
        }),
      ]),
    ),
    ActiveSlotsByChannel: Type.Optional(
      Type.Intersect([
        ChannelToCountMapSchema,
        Type.Any({
          description:
            ' A map of active slots by channel. The key is a channel name. The value is an integer: the number of active slots. ',
        }),
      ]),
    ),
    Contacts: Type.Optional(
      Type.Intersect([
        AgentContactReferenceListSchema,
        Type.Any({ description: 'A list of contact reference information.' }),
      ]),
    ),
    NextStatus: Type.Optional(
      Type.Intersect([
        AgentStatusNameSchema,
        Type.Any({ description: 'The Next status of the agent.' }),
      ]),
    ),
  },
  { ref: 'UserData', description: 'Data for a user.' },
)

export type UserData = Static<typeof UserDataSchema>

export const UserDataListSchema = Type.Array(UserDataSchema, { ref: 'UserDataList' })

export type UserDataList = Static<typeof UserDataListSchema>

export const GetCurrentUserDataResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    UserDataList: Type.Optional(
      Type.Intersect([
        UserDataListSchema,
        Type.Any({ description: 'A list of the user data that is returned.' }),
      ]),
    ),
    ApproximateTotalCount: Type.Optional(
      Type.Intersect([
        ApproximateTotalCountSchema,
        Type.Any({
          description: 'The total count of the result, regardless of the current page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetCurrentUserDataResponse' },
)

export type GetCurrentUserDataResponse = Static<typeof GetCurrentUserDataResponseSchema>

export const ContactStatesSchema = Type.Array(ContactStateSchema, {
  ref: 'ContactStates',
  maxItems: 9,
})

export type ContactStates = Static<typeof ContactStatesSchema>

export const ContactFilterSchema = Type.Object(
  {
    ContactStates: Type.Optional(
      Type.Intersect([
        ContactStatesSchema,
        Type.Any({
          description:
            'A list of up to 9 <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">contact states</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContactFilter',
    description:
      'Filters user data based on the contact information that is associated to the users. It contains a list of <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">contact states</a>.',
  },
)

export type ContactFilter = Static<typeof ContactFilterSchema>

export const AgentsMinOneMaxHundredSchema = Type.Array(UserIdSchema, {
  ref: 'AgentsMinOneMaxHundred',
  minItems: 1,
  maxItems: 100,
})

export type AgentsMinOneMaxHundred = Static<typeof AgentsMinOneMaxHundredSchema>

export const UserDataHierarchyGroupsSchema = Type.Array(HierarchyGroupIdSchema, {
  ref: 'UserDataHierarchyGroups',
  minItems: 1,
  maxItems: 1,
})

export type UserDataHierarchyGroups = Static<typeof UserDataHierarchyGroupsSchema>

export const SecurityTokenSchema = Type.String({ ref: 'SecurityToken' })

export type SecurityToken = Static<typeof SecurityTokenSchema>

export const CredentialsSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.Intersect([
        SecurityTokenSchema,
        Type.Any({
          description: 'An access token generated for a federated user to access Amazon Connect.',
        }),
      ]),
    ),
    AccessTokenExpiration: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({
          description:
            'A token generated with an expiration time for the session a user is logged in to Amazon Connect.',
        }),
      ]),
    ),
    RefreshToken: Type.Optional(
      Type.Intersect([
        SecurityTokenSchema,
        Type.Any({
          description: 'Renews a token generated for a user to access the Amazon Connect instance.',
        }),
      ]),
    ),
    RefreshTokenExpiration: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'Renews the expiration timer for a generated token.' }),
      ]),
    ),
  },
  { ref: 'Credentials', description: 'Contains credentials to use for federation.' },
)

export type Credentials = Static<typeof CredentialsSchema>

export const UrlSchema = Type.String({ ref: 'Url' })

export type Url = Static<typeof UrlSchema>

export const GetFederationTokenResponseSchema = Type.Object(
  {
    Credentials: Type.Optional(
      Type.Intersect([
        CredentialsSchema,
        Type.Any({ description: 'The credentials to use for federation.' }),
      ]),
    ),
    SignInUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: "The URL to sign into the user's instance. " }),
      ]),
    ),
    UserArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user.' }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        AgentResourceIdSchema,
        Type.Any({ description: 'The identifier for the user.' }),
      ]),
    ),
  },
  { ref: 'GetFederationTokenResponse' },
)

export type GetFederationTokenResponse = Static<typeof GetFederationTokenResponseSchema>

export const UserNotFoundExceptionSchema = Type.Any({ ref: 'UserNotFoundException' })

export type UserNotFoundException = Static<typeof UserNotFoundExceptionSchema>

export const HistoricalMetricNameSchema = Type.Union(
  [
    Type.Literal('CONTACTS_QUEUED'),
    Type.Literal('CONTACTS_HANDLED'),
    Type.Literal('CONTACTS_ABANDONED'),
    Type.Literal('CONTACTS_CONSULTED'),
    Type.Literal('CONTACTS_AGENT_HUNG_UP_FIRST'),
    Type.Literal('CONTACTS_HANDLED_INCOMING'),
    Type.Literal('CONTACTS_HANDLED_OUTBOUND'),
    Type.Literal('CONTACTS_HOLD_ABANDONS'),
    Type.Literal('CONTACTS_TRANSFERRED_IN'),
    Type.Literal('CONTACTS_TRANSFERRED_OUT'),
    Type.Literal('CONTACTS_TRANSFERRED_IN_FROM_QUEUE'),
    Type.Literal('CONTACTS_TRANSFERRED_OUT_FROM_QUEUE'),
    Type.Literal('CONTACTS_MISSED'),
    Type.Literal('CALLBACK_CONTACTS_HANDLED'),
    Type.Literal('API_CONTACTS_HANDLED'),
    Type.Literal('OCCUPANCY'),
    Type.Literal('HANDLE_TIME'),
    Type.Literal('AFTER_CONTACT_WORK_TIME'),
    Type.Literal('QUEUED_TIME'),
    Type.Literal('ABANDON_TIME'),
    Type.Literal('QUEUE_ANSWER_TIME'),
    Type.Literal('HOLD_TIME'),
    Type.Literal('INTERACTION_TIME'),
    Type.Literal('INTERACTION_AND_HOLD_TIME'),
    Type.Literal('SERVICE_LEVEL'),
  ],
  { ref: 'HistoricalMetricName', description: 'The historical metric names.' },
)

export type HistoricalMetricName = Static<typeof HistoricalMetricNameSchema>

export const ComparisonSchema = Type.Literal('LT', { ref: 'Comparison' })

export type Comparison = Static<typeof ComparisonSchema>

export const ThresholdValueSchema = Type.Number({ ref: 'ThresholdValue' })

export type ThresholdValue = Static<typeof ThresholdValueSchema>

export const ThresholdSchema = Type.Object(
  {
    Comparison: Type.Optional(
      Type.Intersect([
        ComparisonSchema,
        Type.Any({
          description: 'The type of comparison. Only "less than" (LT) comparisons are supported.',
        }),
      ]),
    ),
    ThresholdValue: Type.Optional(
      Type.Intersect([
        ThresholdValueSchema,
        Type.Any({ description: 'The threshold value to compare.' }),
      ]),
    ),
  },
  {
    ref: 'Threshold',
    description: 'Contains information about the threshold for service level metrics.',
  },
)

export type Threshold = Static<typeof ThresholdSchema>

export const StatisticSchema = Type.Union(
  [Type.Literal('SUM'), Type.Literal('MAX'), Type.Literal('AVG')],
  { ref: 'Statistic' },
)

export type Statistic = Static<typeof StatisticSchema>

export const HistoricalMetricSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        HistoricalMetricNameSchema,
        Type.Any({ description: 'The name of the metric.' }),
      ]),
    ),
    Threshold: Type.Optional(
      Type.Intersect([
        ThresholdSchema,
        Type.Any({ description: 'The threshold for the metric, used with service level metrics.' }),
      ]),
    ),
    Statistic: Type.Optional(
      Type.Intersect([StatisticSchema, Type.Any({ description: 'The statistic for the metric.' })]),
    ),
    Unit: Type.Optional(
      Type.Intersect([UnitSchema, Type.Any({ description: 'The unit for the metric.' })]),
    ),
  },
  {
    ref: 'HistoricalMetric',
    description:
      'Contains information about a historical metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
  },
)

export type HistoricalMetric = Static<typeof HistoricalMetricSchema>

export const HistoricalMetricDataSchema = Type.Object(
  {
    Metric: Type.Optional(
      Type.Intersect([
        HistoricalMetricSchema,
        Type.Any({ description: 'Information about the metric.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([ValueSchema, Type.Any({ description: 'The value of the metric.' })]),
    ),
  },
  { ref: 'HistoricalMetricData', description: 'Contains the data for a historical metric.' },
)

export type HistoricalMetricData = Static<typeof HistoricalMetricDataSchema>

export const HistoricalMetricDataCollectionsSchema = Type.Array(HistoricalMetricDataSchema, {
  ref: 'HistoricalMetricDataCollections',
})

export type HistoricalMetricDataCollections = Static<typeof HistoricalMetricDataCollectionsSchema>

export const HistoricalMetricResultSchema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({ description: 'The dimension for the metrics.' }),
      ]),
    ),
    Collections: Type.Optional(
      Type.Intersect([
        HistoricalMetricDataCollectionsSchema,
        Type.Any({ description: 'The set of metrics.' }),
      ]),
    ),
  },
  {
    ref: 'HistoricalMetricResult',
    description: 'Contains information about the historical metrics retrieved.',
  },
)

export type HistoricalMetricResult = Static<typeof HistoricalMetricResultSchema>

export const HistoricalMetricResultsSchema = Type.Array(HistoricalMetricResultSchema, {
  ref: 'HistoricalMetricResults',
})

export type HistoricalMetricResults = Static<typeof HistoricalMetricResultsSchema>

export const GetMetricDataResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If there are additional results, this is the token for the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
        }),
      ]),
    ),
    MetricResults: Type.Optional(
      Type.Intersect([
        HistoricalMetricResultsSchema,
        Type.Any({
          description:
            '<p>Information about the historical metrics.</p> <p>If no grouping is specified, a summary of metric data is returned.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetMetricDataResponse' },
)

export type GetMetricDataResponse = Static<typeof GetMetricDataResponseSchema>

export const NextToken2500Schema = Type.String({
  ref: 'NextToken2500',
  minLength: 1,
  maxLength: 2500,
})

export type NextToken2500 = Static<typeof NextToken2500Schema>

export const DimensionsV2ValueSchema = Type.String({ ref: 'DimensionsV2Value' })

export type DimensionsV2Value = Static<typeof DimensionsV2ValueSchema>

export const DimensionsV2MapSchema = Type.Record(Type.String(), DimensionsV2ValueSchema, {
  ref: 'DimensionsV2Map',
})

export type DimensionsV2Map = Static<typeof DimensionsV2MapSchema>

export const MetricNameV2Schema = Type.String({ ref: 'MetricNameV2' })

export type MetricNameV2 = Static<typeof MetricNameV2Schema>

export const ResourceArnOrIdSchema = Type.String({
  ref: 'ResourceArnOrId',
  minLength: 1,
  maxLength: 250,
})

export type ResourceArnOrId = Static<typeof ResourceArnOrIdSchema>

export const ThresholdV2Schema = Type.Object(
  {
    Comparison: Type.Optional(
      Type.Intersect([
        ResourceArnOrIdSchema,
        Type.Any({
          description: 'The type of comparison. Only "less than" (LT) comparisons are supported.',
        }),
      ]),
    ),
    ThresholdValue: Type.Optional(
      Type.Intersect([
        ThresholdValueSchema,
        Type.Any({ description: 'The threshold value to compare.' }),
      ]),
    ),
  },
  {
    ref: 'ThresholdV2',
    description: 'Contains information about the threshold for service level metrics.',
  },
)

export type ThresholdV2 = Static<typeof ThresholdV2Schema>

export const ThresholdCollectionsSchema = Type.Array(ThresholdV2Schema, {
  ref: 'ThresholdCollections',
  maxItems: 1,
})

export type ThresholdCollections = Static<typeof ThresholdCollectionsSchema>

export const MetricFilterValueListSchema = Type.Array(StringSchema, {
  ref: 'MetricFilterValueList',
  minItems: 1,
  maxItems: 10,
})

export type MetricFilterValueList = Static<typeof MetricFilterValueListSchema>

export const MetricFilterV2Schema = Type.Object(
  {
    MetricFilterKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The key to use for filtering data. </p> <p>Valid metric filter keys: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code>. These are the same values as the <code>InitiationMethod</code> and <code>DisconnectReason</code> in the contact record. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/ctr-data-model.html#ctr-ContactTraceRecord">ContactTraceRecord</a> in the <i>Amazon Connect Administrator\'s Guide</i>. </p>',
        }),
      ]),
    ),
    MetricFilterValues: Type.Optional(
      Type.Intersect([
        MetricFilterValueListSchema,
        Type.Any({
          description:
            '<p>The values to use for filtering data. </p> <p>Valid metric filter values for <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>TRANSFER</code> | <code>QUEUE_TRANSFER</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid metric filter values for <code>DISCONNECT_REASON</code>: <code>CUSTOMER_DISCONNECT</code> | <code>AGENT_DISCONNECT</code> | <code>THIRD_PARTY_DISCONNECT</code> | <code>TELECOM_PROBLEM</code> | <code>BARGED</code> | <code>CONTACT_FLOW_DISCONNECT</code> | <code>OTHER</code> | <code>EXPIRED</code> | <code>API</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricFilterV2',
    description:
      'Contains information about the filter used when retrieving metrics. <code>MetricFiltersV2</code> can be used on the following metrics: <code>AVG_AGENT_CONNECTING_TIME</code>, <code>CONTACTS_CREATED</code>, <code>CONTACTS_HANDLED</code>, <code>SUM_CONTACTS_DISCONNECTED</code>.',
  },
)

export type MetricFilterV2 = Static<typeof MetricFilterV2Schema>

export const MetricFiltersV2ListSchema = Type.Array(MetricFilterV2Schema, {
  ref: 'MetricFiltersV2List',
  maxItems: 2,
})

export type MetricFiltersV2List = Static<typeof MetricFiltersV2ListSchema>

export const MetricV2Schema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([MetricNameV2Schema, Type.Any({ description: 'The name of the metric.' })]),
    ),
    Threshold: Type.Optional(
      Type.Intersect([
        ThresholdCollectionsSchema,
        Type.Any({
          description: 'Contains information about the threshold for service level metrics.',
        }),
      ]),
    ),
    MetricFilters: Type.Optional(
      Type.Intersect([
        MetricFiltersV2ListSchema,
        Type.Any({ description: 'Contains the filters to be used when returning data.' }),
      ]),
    ),
  },
  { ref: 'MetricV2', description: 'Contains information about the metric.' },
)

export type MetricV2 = Static<typeof MetricV2Schema>

export const MetricDataV2Schema = Type.Object(
  {
    Metric: Type.Optional(
      Type.Intersect([
        MetricV2Schema,
        Type.Any({
          description: 'The metric name, thresholds, and metric filters of the returned metric.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        ValueSchema,
        Type.Any({
          description: 'The corresponding value of the metric returned in the response.',
        }),
      ]),
    ),
  },
  { ref: 'MetricDataV2', description: 'Contains the name, thresholds, and metric filters.' },
)

export type MetricDataV2 = Static<typeof MetricDataV2Schema>

export const MetricDataCollectionsV2Schema = Type.Array(MetricDataV2Schema, {
  ref: 'MetricDataCollectionsV2',
})

export type MetricDataCollectionsV2 = Static<typeof MetricDataCollectionsV2Schema>

export const MetricResultV2Schema = Type.Object(
  {
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionsV2MapSchema,
        Type.Any({ description: 'The dimension for the metrics.' }),
      ]),
    ),
    Collections: Type.Optional(
      Type.Intersect([
        MetricDataCollectionsV2Schema,
        Type.Any({ description: 'The set of metrics.' }),
      ]),
    ),
  },
  { ref: 'MetricResultV2', description: 'Contains information about the metric results.' },
)

export type MetricResultV2 = Static<typeof MetricResultV2Schema>

export const MetricResultsV2Schema = Type.Array(MetricResultV2Schema, { ref: 'MetricResultsV2' })

export type MetricResultsV2 = Static<typeof MetricResultsV2Schema>

export const GetMetricDataV2ResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    MetricResults: Type.Optional(
      Type.Intersect([
        MetricResultsV2Schema,
        Type.Any({
          description:
            'Information about the metrics requested in the API request If no grouping is specified, a summary of metric data is returned. ',
        }),
      ]),
    ),
  },
  { ref: 'GetMetricDataV2Response' },
)

export type GetMetricDataV2Response = Static<typeof GetMetricDataV2ResponseSchema>

export const FilterValueListSchema = Type.Array(ResourceArnOrIdSchema, {
  ref: 'FilterValueList',
  minItems: 1,
  maxItems: 100,
})

export type FilterValueList = Static<typeof FilterValueListSchema>

export const FilterV2Schema = Type.Object(
  {
    FilterKey: Type.Optional(
      Type.Intersect([
        ResourceArnOrIdSchema,
        Type.Any({
          description:
            'The key to use for filtering data. For example, <code>QUEUE</code>, <code>ROUTING_PROFILE, AGENT</code>, <code>CHANNEL</code>, <code>AGENT_HIERARCHY_LEVEL_ONE</code>, <code>AGENT_HIERARCHY_LEVEL_TWO</code>, <code>AGENT_HIERARCHY_LEVEL_THREE</code>, <code>AGENT_HIERARCHY_LEVEL_FOUR</code>, <code>AGENT_HIERARCHY_LEVEL_FIVE</code>. There must be at least 1 key and a maximum 5 keys. ',
        }),
      ]),
    ),
    FilterValues: Type.Optional(
      Type.Intersect([
        FilterValueListSchema,
        Type.Any({
          description:
            'The identifiers to use for filtering data. For example, if you have a filter key of <code>QUEUE</code>, you would add queue IDs or ARNs in <code>FilterValues</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterV2',
    description:
      'Contains the filter to apply when retrieving metrics with the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_GetMetricDataV2.html">GetMetricDataV2</a> API.',
  },
)

export type FilterV2 = Static<typeof FilterV2Schema>

export const GroupingV2Schema = Type.String({ ref: 'GroupingV2' })

export type GroupingV2 = Static<typeof GroupingV2Schema>

export const TaskTemplateNameSchema = Type.String({
  ref: 'TaskTemplateName',
  minLength: 1,
  maxLength: 100,
})

export type TaskTemplateName = Static<typeof TaskTemplateNameSchema>

export const TaskTemplateDescriptionSchema = Type.String({
  ref: 'TaskTemplateDescription',
  minLength: 1,
  maxLength: 255,
})

export type TaskTemplateDescription = Static<typeof TaskTemplateDescriptionSchema>

export const TaskTemplateConstraintsSchema = Type.Object(
  {
    RequiredFields: Type.Optional(
      Type.Intersect([
        RequiredTaskTemplateFieldsSchema,
        Type.Any({ description: 'Lists the fields that are required to be filled by agents.' }),
      ]),
    ),
    ReadOnlyFields: Type.Optional(
      Type.Intersect([
        ReadOnlyTaskTemplateFieldsSchema,
        Type.Any({
          description: 'Lists the fields that are read-only to agents, and cannot be edited.',
        }),
      ]),
    ),
    InvisibleFields: Type.Optional(
      Type.Intersect([
        InvisibleTaskTemplateFieldsSchema,
        Type.Any({ description: 'Lists the fields that are invisible to agents.' }),
      ]),
    ),
  },
  {
    ref: 'TaskTemplateConstraints',
    description: 'Describes constraints that apply to the template fields.',
  },
)

export type TaskTemplateConstraints = Static<typeof TaskTemplateConstraintsSchema>

export const TaskTemplateDefaultsSchema = Type.Object(
  {
    DefaultFieldValues: Type.Optional(
      Type.Intersect([
        TaskTemplateDefaultFieldValueListSchema,
        Type.Any({ description: 'Default value for the field.' }),
      ]),
    ),
  },
  {
    ref: 'TaskTemplateDefaults',
    description: 'Describes default values for fields on a template.',
  },
)

export type TaskTemplateDefaults = Static<typeof TaskTemplateDefaultsSchema>

export const TaskTemplateFieldsSchema = Type.Array(TaskTemplateFieldSchema, {
  ref: 'TaskTemplateFields',
})

export type TaskTemplateFields = Static<typeof TaskTemplateFieldsSchema>

export const TaskTemplateStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'TaskTemplateStatus' },
)

export type TaskTemplateStatus = Static<typeof TaskTemplateStatusSchema>

export const GetTaskTemplateResponseSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
      ]),
    ),
    Id: Type.Intersect([
      TaskTemplateIdSchema,
      Type.Any({ description: 'A unique identifier for the task template.' }),
    ]),
    Arn: Type.Intersect([
      TaskTemplateArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN).' }),
    ]),
    Name: Type.Intersect([
      TaskTemplateNameSchema,
      Type.Any({ description: 'The name of the task template.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        TaskTemplateDescriptionSchema,
        Type.Any({ description: 'The description of the task template.' }),
      ]),
    ),
    ContactFlowId: Type.Optional(
      Type.Intersect([
        ContactFlowIdSchema,
        Type.Any({
          description:
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
        }),
      ]),
    ),
    Constraints: Type.Optional(
      Type.Intersect([
        TaskTemplateConstraintsSchema,
        Type.Any({ description: 'Constraints that are applicable to the fields listed.' }),
      ]),
    ),
    Defaults: Type.Optional(
      Type.Intersect([
        TaskTemplateDefaultsSchema,
        Type.Any({
          description:
            'The default values for fields when a task is created by referencing this template.',
        }),
      ]),
    ),
    Fields: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldsSchema,
        Type.Any({ description: 'Fields that are part of the template.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskTemplateStatusSchema,
        Type.Any({
          description:
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'The timestamp when the task template was last modified.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'The timestamp when the task template was created.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'GetTaskTemplateResponse' },
)

export type GetTaskTemplateResponse = Static<typeof GetTaskTemplateResponseSchema>

export const AwsRegionSchema = Type.String({
  ref: 'AwsRegion',
  pattern: '[a-z]{2}(-[a-z]+){1,2}(-[0-9])?',
  minLength: 8,
  maxLength: 31,
})

export type AwsRegion = Static<typeof AwsRegionSchema>

export const PercentageSchema = Type.Integer({ ref: 'Percentage', minimum: 0, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const DistributionSchema = Type.Object(
  {
    Region: Type.Intersect([
      AwsRegionSchema,
      Type.Any({ description: 'The Amazon Web Services Region where the traffic is distributed.' }),
    ]),
    Percentage: Type.Intersect([
      PercentageSchema,
      Type.Any({
        description: 'The percentage of the traffic that is distributed, in increments of 10.',
      }),
    ]),
  },
  { ref: 'Distribution', description: 'Information about a traffic distribution.' },
)

export type Distribution = Static<typeof DistributionSchema>

export const DistributionListSchema = Type.Array(DistributionSchema, { ref: 'DistributionList' })

export type DistributionList = Static<typeof DistributionListSchema>

export const TelephonyConfigSchema = Type.Object(
  {
    Distributions: Type.Intersect([
      DistributionListSchema,
      Type.Any({ description: 'Information about traffic distributions.' }),
    ]),
  },
  {
    ref: 'TelephonyConfig',
    description: 'The distribution of traffic between the instance and its replicas.',
  },
)

export type TelephonyConfig = Static<typeof TelephonyConfigSchema>

export const GetTrafficDistributionResponseSchema = Type.Object(
  {
    TelephonyConfig: Type.Optional(
      Type.Intersect([
        TelephonyConfigSchema,
        Type.Any({
          description: 'The distribution of traffic between the instance and its replicas.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupIdSchema,
        Type.Any({
          description:
            'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
        }),
      ]),
    ),
  },
  { ref: 'GetTrafficDistributionResponse' },
)

export type GetTrafficDistributionResponse = Static<typeof GetTrafficDistributionResponseSchema>

export const AgentStatusSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        AgentStatusIdSchema,
        Type.Any({ description: 'The identifier for an agent status.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the agent status.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AgentStatusNameSchema,
        Type.Any({ description: 'The name of the agent status.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        AgentStatusTypeSchema,
        Type.Any({ description: 'The type of the agent status.' }),
      ]),
    ),
  },
  { ref: 'AgentStatusSummary', description: 'Summary information for an agent status.' },
)

export type AgentStatusSummary = Static<typeof AgentStatusSummarySchema>

export const AgentStatusSummaryListSchema = Type.Array(AgentStatusSummarySchema, {
  ref: 'AgentStatusSummaryList',
})

export type AgentStatusSummaryList = Static<typeof AgentStatusSummaryListSchema>

export const ListAgentStatusResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    AgentStatusSummaryList: Type.Optional(
      Type.Intersect([
        AgentStatusSummaryListSchema,
        Type.Any({ description: 'A summary of agent statuses.' }),
      ]),
    ),
  },
  { ref: 'ListAgentStatusResponse' },
)

export type ListAgentStatusResponse = Static<typeof ListAgentStatusResponseSchema>

export const OriginSchema = Type.String({ ref: 'Origin', maxLength: 267 })

export type Origin = Static<typeof OriginSchema>

export const OriginsListSchema = Type.Array(OriginSchema, { ref: 'OriginsList' })

export type OriginsList = Static<typeof OriginsListSchema>

export const ListApprovedOriginsResponseSchema = Type.Object(
  {
    Origins: Type.Optional(
      Type.Intersect([OriginsListSchema, Type.Any({ description: 'The approved origins.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListApprovedOriginsResponse' },
)

export type ListApprovedOriginsResponse = Static<typeof ListApprovedOriginsResponseSchema>

export const LexBotSchema = Type.Object(
  {
    Name: Type.Intersect([
      BotNameSchema,
      Type.Any({ description: 'The name of the Amazon Lex bot.' }),
    ]),
    LexRegion: Type.Intersect([
      LexRegionSchema,
      Type.Any({
        description: 'The Amazon Web Services Region where the Amazon Lex bot was created.',
      }),
    ]),
  },
  { ref: 'LexBot', description: 'Configuration information of an Amazon Lex bot.' },
)

export type LexBot = Static<typeof LexBotSchema>

export const LexV2BotSchema = Type.Object(
  {
    AliasArn: Type.Optional(
      Type.Intersect([
        AliasArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.' }),
      ]),
    ),
  },
  { ref: 'LexV2Bot', description: 'Configuration information of an Amazon Lex V2 bot.' },
)

export type LexV2Bot = Static<typeof LexV2BotSchema>

export const LexBotConfigSchema = Type.Object(
  {
    LexBot: Type.Optional(LexBotSchema),
    LexV2Bot: Type.Optional(
      Type.Intersect([
        LexV2BotSchema,
        Type.Any({ description: 'Configuration information of an Amazon Lex V2 bot.' }),
      ]),
    ),
  },
  {
    ref: 'LexBotConfig',
    description: 'Configuration information of an Amazon Lex or Amazon Lex V2 bot.',
  },
)

export type LexBotConfig = Static<typeof LexBotConfigSchema>

export const LexBotConfigListSchema = Type.Array(LexBotConfigSchema, { ref: 'LexBotConfigList' })

export type LexBotConfigList = Static<typeof LexBotConfigListSchema>

export const ListBotsResponseSchema = Type.Object(
  {
    LexBots: Type.Optional(
      Type.Intersect([
        LexBotConfigListSchema,
        Type.Any({
          description:
            'The names and Amazon Web Services Regions of the Amazon Lex or Amazon Lex V2 bots associated with the specified instance.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBotsResponse' },
)

export type ListBotsResponse = Static<typeof ListBotsResponseSchema>

export const ContactFlowModuleSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ContactFlowModuleIdSchema,
        Type.Any({ description: 'The identifier of the flow module.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the flow module.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ContactFlowModuleNameSchema,
        Type.Any({ description: 'The name of the flow module.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ContactFlowModuleStateSchema,
        Type.Any({ description: 'The type of flow module.' }),
      ]),
    ),
  },
  { ref: 'ContactFlowModuleSummary', description: 'Contains summary information about a flow.' },
)

export type ContactFlowModuleSummary = Static<typeof ContactFlowModuleSummarySchema>

export const ContactFlowModulesSummaryListSchema = Type.Array(ContactFlowModuleSummarySchema, {
  ref: 'ContactFlowModulesSummaryList',
})

export type ContactFlowModulesSummaryList = Static<typeof ContactFlowModulesSummaryListSchema>

export const ListContactFlowModulesResponseSchema = Type.Object(
  {
    ContactFlowModulesSummaryList: Type.Optional(
      Type.Intersect([
        ContactFlowModulesSummaryListSchema,
        Type.Any({ description: 'Information about the flow module.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListContactFlowModulesResponse' },
)

export type ListContactFlowModulesResponse = Static<typeof ListContactFlowModulesResponseSchema>

export const ContactFlowSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ContactFlowIdSchema,
        Type.Any({ description: 'The identifier of the flow.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([ContactFlowNameSchema, Type.Any({ description: 'The name of the flow.' })]),
    ),
    ContactFlowType: Type.Optional(
      Type.Intersect([ContactFlowTypeSchema, Type.Any({ description: 'The type of flow.' })]),
    ),
    ContactFlowState: Type.Optional(
      Type.Intersect([ContactFlowStateSchema, Type.Any({ description: 'The type of flow.' })]),
    ),
  },
  {
    ref: 'ContactFlowSummary',
    description:
      '<p>Contains summary information about a flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
  },
)

export type ContactFlowSummary = Static<typeof ContactFlowSummarySchema>

export const ContactFlowSummaryListSchema = Type.Array(ContactFlowSummarySchema, {
  ref: 'ContactFlowSummaryList',
})

export type ContactFlowSummaryList = Static<typeof ContactFlowSummaryListSchema>

export const ListContactFlowsResponseSchema = Type.Object(
  {
    ContactFlowSummaryList: Type.Optional(
      Type.Intersect([
        ContactFlowSummaryListSchema,
        Type.Any({ description: 'Information about the flows.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListContactFlowsResponse' },
)

export type ListContactFlowsResponse = Static<typeof ListContactFlowsResponseSchema>

export const ReferenceKeySchema = Type.String({
  ref: 'ReferenceKey',
  minLength: 1,
  maxLength: 4096,
})

export type ReferenceKey = Static<typeof ReferenceKeySchema>

export const UrlReferenceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ReferenceKeySchema,
        Type.Any({ description: 'Identifier of the URL reference.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([ReferenceValueSchema, Type.Any({ description: 'A valid URL.' })]),
    ),
  },
  { ref: 'UrlReference', description: 'The URL reference.' },
)

export type UrlReference = Static<typeof UrlReferenceSchema>

export const ReferenceStatusSchema = Type.Union(
  [Type.Literal('APPROVED'), Type.Literal('REJECTED')],
  { ref: 'ReferenceStatus' },
)

export type ReferenceStatus = Static<typeof ReferenceStatusSchema>

export const AttachmentReferenceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ReferenceKeySchema,
        Type.Any({ description: 'Identifier of the attachment reference.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        ReferenceValueSchema,
        Type.Any({ description: 'The location path of the attachment reference.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ReferenceStatusSchema,
        Type.Any({ description: 'Status of the attachment reference type.' }),
      ]),
    ),
  },
  {
    ref: 'AttachmentReference',
    description:
      'Information about a reference when the <code>referenceType</code> is <code>ATTACHMENT</code>. Otherwise, null.',
  },
)

export type AttachmentReference = Static<typeof AttachmentReferenceSchema>

export const StringReferenceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ReferenceKeySchema,
        Type.Any({ description: 'Identifier of the string reference.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([ReferenceValueSchema, Type.Any({ description: 'A valid string.' })]),
    ),
  },
  {
    ref: 'StringReference',
    description:
      'Information about a reference when the <code>referenceType</code> is <code>STRING</code>. Otherwise, null.',
  },
)

export type StringReference = Static<typeof StringReferenceSchema>

export const NumberReferenceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ReferenceKeySchema,
        Type.Any({ description: 'Identifier of the number reference.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([ReferenceValueSchema, Type.Any({ description: 'A valid number.' })]),
    ),
  },
  {
    ref: 'NumberReference',
    description:
      'Information about a reference when the <code>referenceType</code> is <code>NUMBER</code>. Otherwise, null.',
  },
)

export type NumberReference = Static<typeof NumberReferenceSchema>

export const DateReferenceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ReferenceKeySchema,
        Type.Any({ description: 'Identifier of the date reference.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([ReferenceValueSchema, Type.Any({ description: 'A valid date.' })]),
    ),
  },
  {
    ref: 'DateReference',
    description:
      'Information about a reference when the <code>referenceType</code> is <code>DATE</code>. Otherwise, null.',
  },
)

export type DateReference = Static<typeof DateReferenceSchema>

export const EmailReferenceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ReferenceKeySchema,
        Type.Any({ description: 'Identifier of the email reference.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([ReferenceValueSchema, Type.Any({ description: 'A valid email address.' })]),
    ),
  },
  {
    ref: 'EmailReference',
    description:
      'Information about a reference when the <code>referenceType</code> is <code>EMAIL</code>. Otherwise, null.',
  },
)

export type EmailReference = Static<typeof EmailReferenceSchema>

export const ReferenceSummarySchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        UrlReferenceSchema,
        Type.Any({
          description:
            'Information about the reference when the <code>referenceType</code> is <code>URL</code>. Otherwise, null.',
        }),
      ]),
    ),
    Attachment: Type.Optional(
      Type.Intersect([
        AttachmentReferenceSchema,
        Type.Any({
          description:
            'Information about the reference when the <code>referenceType</code> is <code>ATTACHMENT</code>. Otherwise, null.',
        }),
      ]),
    ),
    String: Type.Optional(
      Type.Intersect([
        StringReferenceSchema,
        Type.Any({
          description:
            'Information about a reference when the <code>referenceType</code> is <code>STRING</code>. Otherwise, null.',
        }),
      ]),
    ),
    Number: Type.Optional(
      Type.Intersect([
        NumberReferenceSchema,
        Type.Any({
          description:
            'Information about a reference when the <code>referenceType</code> is <code>NUMBER</code>. Otherwise, null.',
        }),
      ]),
    ),
    Date: Type.Optional(
      Type.Intersect([
        DateReferenceSchema,
        Type.Any({
          description:
            'Information about a reference when the <code>referenceType</code> is <code>DATE</code>. Otherwise, null.',
        }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([
        EmailReferenceSchema,
        Type.Any({
          description:
            'Information about a reference when the <code>referenceType</code> is <code>EMAIL</code>. Otherwise, null.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReferenceSummary',
    description:
      'Contains summary information about a reference. <code>ReferenceSummary</code> contains only one non null field between the URL and attachment based on the reference type.',
  },
)

export type ReferenceSummary = Static<typeof ReferenceSummarySchema>

export const ReferenceSummaryListSchema = Type.Array(ReferenceSummarySchema, {
  ref: 'ReferenceSummaryList',
})

export type ReferenceSummaryList = Static<typeof ReferenceSummaryListSchema>

export const ListContactReferencesResponseSchema = Type.Object(
  {
    ReferenceSummaryList: Type.Optional(
      Type.Intersect([
        ReferenceSummaryListSchema,
        Type.Any({ description: 'Information about the flows.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If there are additional results, this is the token for the next set of results.</p> <important> <p>This is always returned as null in the response.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'ListContactReferencesResponse' },
)

export type ListContactReferencesResponse = Static<typeof ListContactReferencesResponseSchema>

export const DefaultVocabularySchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    LanguageCode: Type.Intersect([
      VocabularyLanguageCodeSchema,
      Type.Any({
        description:
          'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
      }),
    ]),
    VocabularyId: Type.Intersect([
      VocabularyIdSchema,
      Type.Any({ description: 'The identifier of the custom vocabulary.' }),
    ]),
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({ description: 'A unique name of the custom vocabulary.' }),
    ]),
  },
  { ref: 'DefaultVocabulary', description: 'Contains information about a default vocabulary.' },
)

export type DefaultVocabulary = Static<typeof DefaultVocabularySchema>

export const DefaultVocabularyListSchema = Type.Array(DefaultVocabularySchema, {
  ref: 'DefaultVocabularyList',
})

export type DefaultVocabularyList = Static<typeof DefaultVocabularyListSchema>

export const VocabularyNextTokenSchema = Type.String({
  ref: 'VocabularyNextToken',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 131070,
})

export type VocabularyNextToken = Static<typeof VocabularyNextTokenSchema>

export const ListDefaultVocabulariesResponseSchema = Type.Object(
  {
    DefaultVocabularyList: Type.Intersect([
      DefaultVocabularyListSchema,
      Type.Any({ description: 'A list of default vocabularies.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        VocabularyNextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDefaultVocabulariesResponse' },
)

export type ListDefaultVocabulariesResponse = Static<typeof ListDefaultVocabulariesResponseSchema>

export const HoursOfOperationNameSchema = Type.String({ ref: 'HoursOfOperationName' })

export type HoursOfOperationName = Static<typeof HoursOfOperationNameSchema>

export const HoursOfOperationSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        HoursOfOperationIdSchema,
        Type.Any({ description: 'The identifier of the hours of operation.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the hours of operation.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        HoursOfOperationNameSchema,
        Type.Any({ description: 'The name of the hours of operation.' }),
      ]),
    ),
  },
  {
    ref: 'HoursOfOperationSummary',
    description: 'Contains summary information about hours of operation for a contact center.',
  },
)

export type HoursOfOperationSummary = Static<typeof HoursOfOperationSummarySchema>

export const HoursOfOperationSummaryListSchema = Type.Array(HoursOfOperationSummarySchema, {
  ref: 'HoursOfOperationSummaryList',
})

export type HoursOfOperationSummaryList = Static<typeof HoursOfOperationSummaryListSchema>

export const ListHoursOfOperationsResponseSchema = Type.Object(
  {
    HoursOfOperationSummaryList: Type.Optional(
      Type.Intersect([
        HoursOfOperationSummaryListSchema,
        Type.Any({ description: 'Information about the hours of operation.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListHoursOfOperationsResponse' },
)

export type ListHoursOfOperationsResponse = Static<typeof ListHoursOfOperationsResponseSchema>

export const AttributesListSchema = Type.Array(AttributeSchema, { ref: 'AttributesList' })

export type AttributesList = Static<typeof AttributesListSchema>

export const ListInstanceAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([AttributesListSchema, Type.Any({ description: 'The attribute types.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceAttributesResponse' },
)

export type ListInstanceAttributesResponse = Static<typeof ListInstanceAttributesResponseSchema>

export const InstanceStorageConfigsSchema = Type.Array(InstanceStorageConfigSchema, {
  ref: 'InstanceStorageConfigs',
})

export type InstanceStorageConfigs = Static<typeof InstanceStorageConfigsSchema>

export const ListInstanceStorageConfigsResponseSchema = Type.Object(
  {
    StorageConfigs: Type.Optional(
      Type.Intersect([
        InstanceStorageConfigsSchema,
        Type.Any({ description: 'A valid storage type.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceStorageConfigsResponse' },
)

export type ListInstanceStorageConfigsResponse = Static<
  typeof ListInstanceStorageConfigsResponseSchema
>

export const InstanceSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'The identifier of the instance.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
      ]),
    ),
    IdentityManagementType: Type.Optional(
      Type.Intersect([
        DirectoryTypeSchema,
        Type.Any({ description: 'The identity management type of the instance.' }),
      ]),
    ),
    InstanceAlias: Type.Optional(
      Type.Intersect([
        DirectoryAliasSchema,
        Type.Any({ description: 'The alias of the instance.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the instance was created.' }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([ARNSchema, Type.Any({ description: 'The service role of the instance.' })]),
    ),
    InstanceStatus: Type.Optional(
      Type.Intersect([
        InstanceStatusSchema,
        Type.Any({ description: 'The state of the instance.' }),
      ]),
    ),
    InboundCallsEnabled: Type.Optional(
      Type.Intersect([
        InboundCallsEnabledSchema,
        Type.Any({ description: 'Whether inbound calls are enabled.' }),
      ]),
    ),
    OutboundCallsEnabled: Type.Optional(
      Type.Intersect([
        OutboundCallsEnabledSchema,
        Type.Any({ description: 'Whether outbound calls are enabled.' }),
      ]),
    ),
  },
  { ref: 'InstanceSummary', description: 'Information about the instance.' },
)

export type InstanceSummary = Static<typeof InstanceSummarySchema>

export const InstanceSummaryListSchema = Type.Array(InstanceSummarySchema, {
  ref: 'InstanceSummaryList',
})

export type InstanceSummaryList = Static<typeof InstanceSummaryListSchema>

export const ListInstancesResponseSchema = Type.Object(
  {
    InstanceSummaryList: Type.Optional(
      Type.Intersect([
        InstanceSummaryListSchema,
        Type.Any({ description: 'Information about the instances.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstancesResponse' },
)

export type ListInstancesResponse = Static<typeof ListInstancesResponseSchema>

export const IntegrationTypeSchema = Type.Union(
  [
    Type.Literal('EVENT'),
    Type.Literal('VOICE_ID'),
    Type.Literal('PINPOINT_APP'),
    Type.Literal('WISDOM_ASSISTANT'),
    Type.Literal('WISDOM_KNOWLEDGE_BASE'),
    Type.Literal('CASES_DOMAIN'),
  ],
  { ref: 'IntegrationType' },
)

export type IntegrationType = Static<typeof IntegrationTypeSchema>

export const URISchema = Type.String({ ref: 'URI', minLength: 1, maxLength: 2000 })

export type URI = Static<typeof URISchema>

export const SourceApplicationNameSchema = Type.String({
  ref: 'SourceApplicationName',
  pattern: '^[a-zA-Z0-9_ -]+$',
  minLength: 1,
  maxLength: 100,
})

export type SourceApplicationName = Static<typeof SourceApplicationNameSchema>

export const SourceTypeSchema = Type.Union([Type.Literal('SALESFORCE'), Type.Literal('ZENDESK')], {
  ref: 'SourceType',
})

export type SourceType = Static<typeof SourceTypeSchema>

export const IntegrationAssociationSummarySchema = Type.Object(
  {
    IntegrationAssociationId: Type.Optional(
      Type.Intersect([
        IntegrationAssociationIdSchema,
        Type.Any({ description: 'The identifier for the AppIntegration association.' }),
      ]),
    ),
    IntegrationAssociationArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) for the AppIntegration association.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
      ]),
    ),
    IntegrationType: Type.Optional(
      Type.Intersect([IntegrationTypeSchema, Type.Any({ description: 'The integration type.' })]),
    ),
    IntegrationArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the AppIntegration.' }),
      ]),
    ),
    SourceApplicationUrl: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({ description: 'The URL for the external application.' }),
      ]),
    ),
    SourceApplicationName: Type.Optional(
      Type.Intersect([
        SourceApplicationNameSchema,
        Type.Any({ description: 'The user-provided, friendly name for the external application.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([SourceTypeSchema, Type.Any({ description: 'The name of the source.' })]),
    ),
  },
  {
    ref: 'IntegrationAssociationSummary',
    description: 'Contains summary information about the associated AppIntegrations.',
  },
)

export type IntegrationAssociationSummary = Static<typeof IntegrationAssociationSummarySchema>

export const IntegrationAssociationSummaryListSchema = Type.Array(
  IntegrationAssociationSummarySchema,
  { ref: 'IntegrationAssociationSummaryList' },
)

export type IntegrationAssociationSummaryList = Static<
  typeof IntegrationAssociationSummaryListSchema
>

export const ListIntegrationAssociationsResponseSchema = Type.Object(
  {
    IntegrationAssociationSummaryList: Type.Optional(
      Type.Intersect([
        IntegrationAssociationSummaryListSchema,
        Type.Any({ description: 'The associations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListIntegrationAssociationsResponse' },
)

export type ListIntegrationAssociationsResponse = Static<
  typeof ListIntegrationAssociationsResponseSchema
>

export const FunctionArnSchema = Type.String({ ref: 'FunctionArn', minLength: 1, maxLength: 140 })

export type FunctionArn = Static<typeof FunctionArnSchema>

export const FunctionArnsListSchema = Type.Array(FunctionArnSchema, { ref: 'FunctionArnsList' })

export type FunctionArnsList = Static<typeof FunctionArnsListSchema>

export const ListLambdaFunctionsResponseSchema = Type.Object(
  {
    LambdaFunctions: Type.Optional(
      Type.Intersect([
        FunctionArnsListSchema,
        Type.Any({
          description: 'The Lambdafunction ARNs associated with the specified instance.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListLambdaFunctionsResponse' },
)

export type ListLambdaFunctionsResponse = Static<typeof ListLambdaFunctionsResponseSchema>

export const LexBotsListSchema = Type.Array(LexBotSchema, { ref: 'LexBotsList' })

export type LexBotsList = Static<typeof LexBotsListSchema>

export const ListLexBotsResponseSchema = Type.Object(
  {
    LexBots: Type.Optional(
      Type.Intersect([
        LexBotsListSchema,
        Type.Any({
          description:
            'The names and Amazon Web Services Regions of the Amazon Lex bots associated with the specified instance.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListLexBotsResponse' },
)

export type ListLexBotsResponse = Static<typeof ListLexBotsResponseSchema>

export const PhoneNumberSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        PhoneNumberIdSchema,
        Type.Any({ description: 'The identifier of the phone number.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([PhoneNumberSchema, Type.Any({ description: 'The phone number.' })]),
    ),
    PhoneNumberType: Type.Optional(
      Type.Intersect([
        PhoneNumberTypeSchema,
        Type.Any({ description: 'The type of phone number.' }),
      ]),
    ),
    PhoneNumberCountryCode: Type.Optional(
      Type.Intersect([
        PhoneNumberCountryCodeSchema,
        Type.Any({ description: 'The ISO country code.' }),
      ]),
    ),
  },
  {
    ref: 'PhoneNumberSummary',
    description: 'Contains summary information about a phone number for a contact center.',
  },
)

export type PhoneNumberSummary = Static<typeof PhoneNumberSummarySchema>

export const PhoneNumberSummaryListSchema = Type.Array(PhoneNumberSummarySchema, {
  ref: 'PhoneNumberSummaryList',
})

export type PhoneNumberSummaryList = Static<typeof PhoneNumberSummaryListSchema>

export const ListPhoneNumbersResponseSchema = Type.Object(
  {
    PhoneNumberSummaryList: Type.Optional(
      Type.Intersect([
        PhoneNumberSummaryListSchema,
        Type.Any({ description: 'Information about the phone numbers.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPhoneNumbersResponse' },
)

export type ListPhoneNumbersResponse = Static<typeof ListPhoneNumbersResponseSchema>

export const LargeNextTokenSchema = Type.String({
  ref: 'LargeNextToken',
  minLength: 1,
  maxLength: 100000,
})

export type LargeNextToken = Static<typeof LargeNextTokenSchema>

export const ListPhoneNumbersSummarySchema = Type.Object(
  {
    PhoneNumberId: Type.Optional(
      Type.Intersect([
        PhoneNumberIdSchema,
        Type.Any({ description: 'A unique identifier for the phone number.' }),
      ]),
    ),
    PhoneNumberArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        PhoneNumberSchema,
        Type.Any({
          description:
            'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
        }),
      ]),
    ),
    PhoneNumberCountryCode: Type.Optional(
      Type.Intersect([
        PhoneNumberCountryCodeSchema,
        Type.Any({ description: 'The ISO country code.' }),
      ]),
    ),
    PhoneNumberType: Type.Optional(
      Type.Intersect([
        PhoneNumberTypeSchema,
        Type.Any({ description: 'The type of phone number.' }),
      ]),
    ),
    TargetArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPhoneNumbersSummary',
    description:
      'Information about phone numbers that have been claimed to your Amazon Connect instance or traffic distribution group.',
  },
)

export type ListPhoneNumbersSummary = Static<typeof ListPhoneNumbersSummarySchema>

export const ListPhoneNumbersSummaryListSchema = Type.Array(ListPhoneNumbersSummarySchema, {
  ref: 'ListPhoneNumbersSummaryList',
})

export type ListPhoneNumbersSummaryList = Static<typeof ListPhoneNumbersSummaryListSchema>

export const ListPhoneNumbersV2ResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        LargeNextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    ListPhoneNumbersSummaryList: Type.Optional(
      Type.Intersect([
        ListPhoneNumbersSummaryListSchema,
        Type.Any({
          description:
            'Information about phone numbers that have been claimed to your Amazon Connect instances or traffic distribution groups.',
        }),
      ]),
    ),
  },
  { ref: 'ListPhoneNumbersV2Response' },
)

export type ListPhoneNumbersV2Response = Static<typeof ListPhoneNumbersV2ResponseSchema>

export const PromptIdSchema = Type.String({ ref: 'PromptId', minLength: 1, maxLength: 256 })

export type PromptId = Static<typeof PromptIdSchema>

export const PromptNameSchema = Type.String({ ref: 'PromptName', minLength: 1, maxLength: 256 })

export type PromptName = Static<typeof PromptNameSchema>

export const PromptSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([PromptIdSchema, Type.Any({ description: 'The identifier of the prompt.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the prompt.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([PromptNameSchema, Type.Any({ description: 'The name of the prompt.' })]),
    ),
  },
  { ref: 'PromptSummary', description: 'Contains information about the prompt.' },
)

export type PromptSummary = Static<typeof PromptSummarySchema>

export const PromptSummaryListSchema = Type.Array(PromptSummarySchema, { ref: 'PromptSummaryList' })

export type PromptSummaryList = Static<typeof PromptSummaryListSchema>

export const ListPromptsResponseSchema = Type.Object(
  {
    PromptSummaryList: Type.Optional(
      Type.Intersect([
        PromptSummaryListSchema,
        Type.Any({ description: 'Information about the prompts.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPromptsResponse' },
)

export type ListPromptsResponse = Static<typeof ListPromptsResponseSchema>

export const QuickConnectSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        QuickConnectIdSchema,
        Type.Any({ description: 'The identifier for the quick connect.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the quick connect.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        QuickConnectNameSchema,
        Type.Any({ description: 'The name of the quick connect.' }),
      ]),
    ),
    QuickConnectType: Type.Optional(
      Type.Intersect([
        QuickConnectTypeSchema,
        Type.Any({
          description:
            'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE).',
        }),
      ]),
    ),
  },
  {
    ref: 'QuickConnectSummary',
    description: 'Contains summary information about a quick connect.',
  },
)

export type QuickConnectSummary = Static<typeof QuickConnectSummarySchema>

export const QuickConnectSummaryListSchema = Type.Array(QuickConnectSummarySchema, {
  ref: 'QuickConnectSummaryList',
})

export type QuickConnectSummaryList = Static<typeof QuickConnectSummaryListSchema>

export const ListQueueQuickConnectsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    QuickConnectSummaryList: Type.Optional(
      Type.Intersect([
        QuickConnectSummaryListSchema,
        Type.Any({ description: 'Information about the quick connects.' }),
      ]),
    ),
  },
  { ref: 'ListQueueQuickConnectsResponse' },
)

export type ListQueueQuickConnectsResponse = Static<typeof ListQueueQuickConnectsResponseSchema>

export const QueueNameSchema = Type.String({ ref: 'QueueName', minLength: 1, maxLength: 256 })

export type QueueName = Static<typeof QueueNameSchema>

export const QueueTypeSchema = Type.Union([Type.Literal('STANDARD'), Type.Literal('AGENT')], {
  ref: 'QueueType',
})

export type QueueType = Static<typeof QueueTypeSchema>

export const QueueSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([QueueIdSchema, Type.Any({ description: 'The identifier of the queue.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the queue.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([QueueNameSchema, Type.Any({ description: 'The name of the queue.' })]),
    ),
    QueueType: Type.Optional(
      Type.Intersect([QueueTypeSchema, Type.Any({ description: 'The type of queue.' })]),
    ),
  },
  { ref: 'QueueSummary', description: 'Contains summary information about a queue.' },
)

export type QueueSummary = Static<typeof QueueSummarySchema>

export const QueueSummaryListSchema = Type.Array(QueueSummarySchema, { ref: 'QueueSummaryList' })

export type QueueSummaryList = Static<typeof QueueSummaryListSchema>

export const ListQueuesResponseSchema = Type.Object(
  {
    QueueSummaryList: Type.Optional(
      Type.Intersect([
        QueueSummaryListSchema,
        Type.Any({ description: 'Information about the queues.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListQueuesResponse' },
)

export type ListQueuesResponse = Static<typeof ListQueuesResponseSchema>

export const ListQuickConnectsResponseSchema = Type.Object(
  {
    QuickConnectSummaryList: Type.Optional(
      Type.Intersect([
        QuickConnectSummaryListSchema,
        Type.Any({ description: 'Information about the quick connects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListQuickConnectsResponse' },
)

export type ListQuickConnectsResponse = Static<typeof ListQuickConnectsResponseSchema>

export const RoutingProfileQueueConfigSummarySchema = Type.Object(
  {
    QueueId: Type.Intersect([
      QueueIdSchema,
      Type.Any({ description: 'The identifier for the queue.' }),
    ]),
    QueueArn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the queue.' }),
    ]),
    QueueName: Type.Intersect([
      QueueNameSchema,
      Type.Any({ description: 'The name of the queue.' }),
    ]),
    Priority: Type.Intersect([
      PrioritySchema,
      Type.Any({
        description:
          'The order in which contacts are to be handled for the queue. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a>.',
      }),
    ]),
    Delay: Type.Intersect([
      DelaySchema,
      Type.Any({
        description:
          'The delay, in seconds, that a contact should be in the queue before they are routed to an available agent. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a> in the <i>Amazon Connect Administrator Guide</i>.',
      }),
    ]),
    Channel: Type.Intersect([
      ChannelSchema,
      Type.Any({ description: 'The channels this queue supports.' }),
    ]),
  },
  {
    ref: 'RoutingProfileQueueConfigSummary',
    description: 'Contains summary information about a routing profile queue.',
  },
)

export type RoutingProfileQueueConfigSummary = Static<typeof RoutingProfileQueueConfigSummarySchema>

export const RoutingProfileQueueConfigSummaryListSchema = Type.Array(
  RoutingProfileQueueConfigSummarySchema,
  { ref: 'RoutingProfileQueueConfigSummaryList' },
)

export type RoutingProfileQueueConfigSummaryList = Static<
  typeof RoutingProfileQueueConfigSummaryListSchema
>

export const ListRoutingProfileQueuesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    RoutingProfileQueueConfigSummaryList: Type.Optional(
      Type.Intersect([
        RoutingProfileQueueConfigSummaryListSchema,
        Type.Any({ description: 'Information about the routing profiles.' }),
      ]),
    ),
  },
  { ref: 'ListRoutingProfileQueuesResponse' },
)

export type ListRoutingProfileQueuesResponse = Static<typeof ListRoutingProfileQueuesResponseSchema>

export const RoutingProfileSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        RoutingProfileIdSchema,
        Type.Any({ description: 'The identifier of the routing profile.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the routing profile.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        RoutingProfileNameSchema,
        Type.Any({ description: 'The name of the routing profile.' }),
      ]),
    ),
  },
  {
    ref: 'RoutingProfileSummary',
    description: 'Contains summary information about a routing profile.',
  },
)

export type RoutingProfileSummary = Static<typeof RoutingProfileSummarySchema>

export const RoutingProfileSummaryListSchema = Type.Array(RoutingProfileSummarySchema, {
  ref: 'RoutingProfileSummaryList',
})

export type RoutingProfileSummaryList = Static<typeof RoutingProfileSummaryListSchema>

export const ListRoutingProfilesResponseSchema = Type.Object(
  {
    RoutingProfileSummaryList: Type.Optional(
      Type.Intersect([
        RoutingProfileSummaryListSchema,
        Type.Any({ description: 'Information about the routing profiles.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRoutingProfilesResponse' },
)

export type ListRoutingProfilesResponse = Static<typeof ListRoutingProfilesResponseSchema>

export const ActionSummarySchema = Type.Object(
  { ActionType: Type.Intersect([ActionTypeSchema, Type.Any({ description: 'The action type.' })]) },
  { ref: 'ActionSummary', description: 'Information about an action.' },
)

export type ActionSummary = Static<typeof ActionSummarySchema>

export const ActionSummariesSchema = Type.Array(ActionSummarySchema, { ref: 'ActionSummaries' })

export type ActionSummaries = Static<typeof ActionSummariesSchema>

export const RuleSummarySchema = Type.Object(
  {
    Name: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    RuleId: Type.Intersect([
      RuleIdSchema,
      Type.Any({ description: 'A unique identifier for the rule.' }),
    ]),
    RuleArn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ]),
    EventSourceName: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({ description: 'The name of the event source.' }),
    ]),
    PublishStatus: Type.Intersect([
      RulePublishStatusSchema,
      Type.Any({ description: 'The publish status of the rule.' }),
    ]),
    ActionSummaries: Type.Intersect([
      ActionSummariesSchema,
      Type.Any({ description: 'A list of ActionTypes associated with a rule. ' }),
    ]),
    CreatedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp for when the rule was created. ' }),
    ]),
    LastUpdatedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The timestamp for when the rule was last updated.' }),
    ]),
  },
  {
    ref: 'RuleSummary',
    description: 'A list of <code>ActionTypes</code> associated with a rule. ',
  },
)

export type RuleSummary = Static<typeof RuleSummarySchema>

export const RuleSummaryListSchema = Type.Array(RuleSummarySchema, { ref: 'RuleSummaryList' })

export type RuleSummaryList = Static<typeof RuleSummaryListSchema>

export const ListRulesResponseSchema = Type.Object(
  {
    RuleSummaryList: Type.Intersect([
      RuleSummaryListSchema,
      Type.Any({ description: 'Summary information about a rule.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRulesResponse' },
)

export type ListRulesResponse = Static<typeof ListRulesResponseSchema>

export const PEMSchema = Type.String({ ref: 'PEM', minLength: 1, maxLength: 1024 })

export type PEM = Static<typeof PEMSchema>

export const SecurityKeySchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({
          description:
            'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([PEMSchema, Type.Any({ description: 'The key of the security key.' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'When the security key was created.' }),
      ]),
    ),
  },
  { ref: 'SecurityKey', description: 'Configuration information of the security key.' },
)

export type SecurityKey = Static<typeof SecurityKeySchema>

export const SecurityKeysListSchema = Type.Array(SecurityKeySchema, { ref: 'SecurityKeysList' })

export type SecurityKeysList = Static<typeof SecurityKeysListSchema>

export const ListSecurityKeysResponseSchema = Type.Object(
  {
    SecurityKeys: Type.Optional(
      Type.Intersect([SecurityKeysListSchema, Type.Any({ description: 'The security keys.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSecurityKeysResponse' },
)

export type ListSecurityKeysResponse = Static<typeof ListSecurityKeysResponseSchema>

export const PermissionsListSchema = Type.Array(SecurityProfilePermissionSchema, {
  ref: 'PermissionsList',
  maxItems: 500,
})

export type PermissionsList = Static<typeof PermissionsListSchema>

export const ListSecurityProfilePermissionsResponseSchema = Type.Object(
  {
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionsListSchema,
        Type.Any({
          description:
            'The permissions granted to the security profile. For a complete list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSecurityProfilePermissionsResponse' },
)

export type ListSecurityProfilePermissionsResponse = Static<
  typeof ListSecurityProfilePermissionsResponseSchema
>

export const SecurityProfileSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        SecurityProfileIdSchema,
        Type.Any({ description: 'The identifier of the security profile.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the security profile.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: 'The name of the security profile.' }),
      ]),
    ),
  },
  { ref: 'SecurityProfileSummary', description: 'Contains information about a security profile.' },
)

export type SecurityProfileSummary = Static<typeof SecurityProfileSummarySchema>

export const SecurityProfileSummaryListSchema = Type.Array(SecurityProfileSummarySchema, {
  ref: 'SecurityProfileSummaryList',
})

export type SecurityProfileSummaryList = Static<typeof SecurityProfileSummaryListSchema>

export const ListSecurityProfilesResponseSchema = Type.Object(
  {
    SecurityProfileSummaryList: Type.Optional(
      Type.Intersect([
        SecurityProfileSummaryListSchema,
        Type.Any({ description: 'Information about the security profiles.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSecurityProfilesResponse' },
)

export type ListSecurityProfilesResponse = Static<typeof ListSecurityProfilesResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'Information about the tags.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TaskTemplateMetadataSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TaskTemplateIdSchema,
        Type.Any({ description: 'A unique identifier for the task template.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TaskTemplateArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task template.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        TaskTemplateNameSchema,
        Type.Any({ description: 'The name of the task template.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        TaskTemplateDescriptionSchema,
        Type.Any({ description: 'The description of the task template.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskTemplateStatusSchema,
        Type.Any({
          description:
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'The timestamp when the task template was last modified.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'The timestamp when the task template was created.' }),
      ]),
    ),
  },
  {
    ref: 'TaskTemplateMetadata',
    description: 'Contains summary information about the task template.',
  },
)

export type TaskTemplateMetadata = Static<typeof TaskTemplateMetadataSchema>

export const TaskTemplateListSchema = Type.Array(TaskTemplateMetadataSchema, {
  ref: 'TaskTemplateList',
})

export type TaskTemplateList = Static<typeof TaskTemplateListSchema>

export const ListTaskTemplatesResponseSchema = Type.Object(
  {
    TaskTemplates: Type.Optional(
      Type.Intersect([
        TaskTemplateListSchema,
        Type.Any({
          description: 'Provides details about a list of task templates belonging to an instance.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If there are additional results, this is the token for the next set of results.</p> <important> <p>This is always returned as a null in the response.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'ListTaskTemplatesResponse' },
)

export type ListTaskTemplatesResponse = Static<typeof ListTaskTemplatesResponseSchema>

export const TrafficDistributionGroupSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupIdSchema,
        Type.Any({
          description:
            'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        Name128Schema,
        Type.Any({ description: 'The name of the traffic distribution group.' }),
      ]),
    ),
    InstanceArn: Type.Optional(
      Type.Intersect([
        InstanceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupStatusSchema,
        Type.Any({
          description:
            '<p>The status of the traffic distribution group. </p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>ACTIVE</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has succeeded.</p> </li> <li> <p> <code>CREATION_FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>PENDING_DELETION</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>DELETION_FAILED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdateTrafficDistributionGroup.html">UpdateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'TrafficDistributionGroupSummary',
    description: 'Information about traffic distribution groups.',
  },
)

export type TrafficDistributionGroupSummary = Static<typeof TrafficDistributionGroupSummarySchema>

export const TrafficDistributionGroupSummaryListSchema = Type.Array(
  TrafficDistributionGroupSummarySchema,
  { ref: 'TrafficDistributionGroupSummaryList', minItems: 0, maxItems: 10 },
)

export type TrafficDistributionGroupSummaryList = Static<
  typeof TrafficDistributionGroupSummaryListSchema
>

export const ListTrafficDistributionGroupsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    TrafficDistributionGroupSummaryList: Type.Optional(
      Type.Intersect([
        TrafficDistributionGroupSummaryListSchema,
        Type.Any({ description: 'A list of traffic distribution groups.' }),
      ]),
    ),
  },
  { ref: 'ListTrafficDistributionGroupsResponse' },
)

export type ListTrafficDistributionGroupsResponse = Static<
  typeof ListTrafficDistributionGroupsResponseSchema
>

export const UseCaseTypeSchema = Type.Union(
  [Type.Literal('RULES_EVALUATION'), Type.Literal('CONNECT_CAMPAIGNS')],
  { ref: 'UseCaseType' },
)

export type UseCaseType = Static<typeof UseCaseTypeSchema>

export const UseCaseSchema = Type.Object(
  {
    UseCaseId: Type.Optional(
      Type.Intersect([
        UseCaseIdSchema,
        Type.Any({ description: 'The identifier for the use case.' }),
      ]),
    ),
    UseCaseArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the use case.' }),
      ]),
    ),
    UseCaseType: Type.Optional(
      Type.Intersect([
        UseCaseTypeSchema,
        Type.Any({
          description:
            'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
        }),
      ]),
    ),
  },
  { ref: 'UseCase', description: 'Contains the use case.' },
)

export type UseCase = Static<typeof UseCaseSchema>

export const UseCaseSummaryListSchema = Type.Array(UseCaseSchema, { ref: 'UseCaseSummaryList' })

export type UseCaseSummaryList = Static<typeof UseCaseSummaryListSchema>

export const ListUseCasesResponseSchema = Type.Object(
  {
    UseCaseSummaryList: Type.Optional(
      Type.Intersect([UseCaseSummaryListSchema, Type.Any({ description: 'The use cases.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListUseCasesResponse' },
)

export type ListUseCasesResponse = Static<typeof ListUseCasesResponseSchema>

export const HierarchyGroupSummaryListSchema = Type.Array(HierarchyGroupSummarySchema, {
  ref: 'HierarchyGroupSummaryList',
})

export type HierarchyGroupSummaryList = Static<typeof HierarchyGroupSummaryListSchema>

export const ListUserHierarchyGroupsResponseSchema = Type.Object(
  {
    UserHierarchyGroupSummaryList: Type.Optional(
      Type.Intersect([
        HierarchyGroupSummaryListSchema,
        Type.Any({ description: 'Information about the hierarchy groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListUserHierarchyGroupsResponse' },
)

export type ListUserHierarchyGroupsResponse = Static<typeof ListUserHierarchyGroupsResponseSchema>

export const UserSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The identifier of the user account.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user account.' }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        AgentUsernameSchema,
        Type.Any({ description: 'The Amazon Connect user name of the user account.' }),
      ]),
    ),
  },
  { ref: 'UserSummary', description: 'Contains summary information about a user.' },
)

export type UserSummary = Static<typeof UserSummarySchema>

export const UserSummaryListSchema = Type.Array(UserSummarySchema, { ref: 'UserSummaryList' })

export type UserSummaryList = Static<typeof UserSummaryListSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    UserSummaryList: Type.Optional(
      Type.Intersect([
        UserSummaryListSchema,
        Type.Any({ description: 'Information about the users.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListUsersResponse' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const MonitorContactResponseSchema = Type.Object(
  {
    ContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({ description: 'The identifier of the contact.' }),
      ]),
    ),
    ContactArn: Type.Optional(
      Type.Intersect([ARNSchema, Type.Any({ description: 'The ARN of the contact.' })]),
    ),
  },
  { ref: 'MonitorContactResponse' },
)

export type MonitorContactResponse = Static<typeof MonitorContactResponseSchema>

export const MonitorCapabilitySchema = Type.Union(
  [Type.Literal('SILENT_MONITOR'), Type.Literal('BARGE')],
  { ref: 'MonitorCapability' },
)

export type MonitorCapability = Static<typeof MonitorCapabilitySchema>

export const PutUserStatusResponseSchema = Type.Object({}, { ref: 'PutUserStatusResponse' })

export type PutUserStatusResponse = Static<typeof PutUserStatusResponseSchema>

export const ReplicateInstanceResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The identifier of the replicated instance. You can find the <code>instanceId</code> in the ARN of the instance. The replicated instance has the same identifier as the instance it was replicated from.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replicated instance.' }),
      ]),
    ),
  },
  { ref: 'ReplicateInstanceResponse' },
)

export type ReplicateInstanceResponse = Static<typeof ReplicateInstanceResponseSchema>

export const ResumeContactRecordingResponseSchema = Type.Object(
  {},
  { ref: 'ResumeContactRecordingResponse' },
)

export type ResumeContactRecordingResponse = Static<typeof ResumeContactRecordingResponseSchema>

export const AvailableNumberSummarySchema = Type.Object(
  {
    PhoneNumber: Type.Optional(
      Type.Intersect([
        PhoneNumberSchema,
        Type.Any({
          description:
            'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
        }),
      ]),
    ),
    PhoneNumberCountryCode: Type.Optional(
      Type.Intersect([
        PhoneNumberCountryCodeSchema,
        Type.Any({ description: 'The ISO country code.' }),
      ]),
    ),
    PhoneNumberType: Type.Optional(
      Type.Intersect([
        PhoneNumberTypeSchema,
        Type.Any({ description: 'The type of phone number.' }),
      ]),
    ),
  },
  { ref: 'AvailableNumberSummary', description: 'Information about available phone numbers.' },
)

export type AvailableNumberSummary = Static<typeof AvailableNumberSummarySchema>

export const AvailableNumbersListSchema = Type.Array(AvailableNumberSummarySchema, {
  ref: 'AvailableNumbersList',
})

export type AvailableNumbersList = Static<typeof AvailableNumbersListSchema>

export const SearchAvailablePhoneNumbersResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        LargeNextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    AvailableNumbersList: Type.Optional(
      Type.Intersect([
        AvailableNumbersListSchema,
        Type.Any({
          description:
            'A list of available phone numbers that you can claim to your Amazon Connect instance or traffic distribution group.',
        }),
      ]),
    ),
  },
  { ref: 'SearchAvailablePhoneNumbersResponse' },
)

export type SearchAvailablePhoneNumbersResponse = Static<
  typeof SearchAvailablePhoneNumbersResponseSchema
>

export const QueueSearchSummaryListSchema = Type.Array(QueueSchema, {
  ref: 'QueueSearchSummaryList',
})

export type QueueSearchSummaryList = Static<typeof QueueSearchSummaryListSchema>

export const SearchQueuesResponseSchema = Type.Object(
  {
    Queues: Type.Optional(
      Type.Intersect([
        QueueSearchSummaryListSchema,
        Type.Any({ description: 'Information about the queues.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    ApproximateTotalCount: Type.Optional(
      Type.Intersect([
        ApproximateTotalCountSchema,
        Type.Any({ description: 'The total number of queues which matched your search query.' }),
      ]),
    ),
  },
  { ref: 'SearchQueuesResponse' },
)

export type SearchQueuesResponse = Static<typeof SearchQueuesResponseSchema>

export const TagConditionSchema = Type.Object(
  {
    TagKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The tag key in the tag condition.' }),
      ]),
    ),
    TagValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The tag value in the tag condition.' }),
      ]),
    ),
  },
  {
    ref: 'TagCondition',
    description:
      'A leaf node condition which can be used to specify a tag condition, for example, <code>HAVE BPO = 123</code>. ',
  },
)

export type TagCondition = Static<typeof TagConditionSchema>

export const TagAndConditionListSchema = Type.Array(TagConditionSchema, {
  ref: 'TagAndConditionList',
})

export type TagAndConditionList = Static<typeof TagAndConditionListSchema>

export const TagOrConditionListSchema = Type.Array(TagAndConditionListSchema, {
  ref: 'TagOrConditionList',
})

export type TagOrConditionList = Static<typeof TagOrConditionListSchema>

export const ControlPlaneTagFilterSchema = Type.Object(
  {
    OrConditions: Type.Optional(
      Type.Intersect([
        TagOrConditionListSchema,
        Type.Any({
          description:
            'A list of conditions which would be applied together with an <code>OR</code> condition. ',
        }),
      ]),
    ),
    AndConditions: Type.Optional(
      Type.Intersect([
        TagAndConditionListSchema,
        Type.Any({
          description:
            'A list of conditions which would be applied together with an <code>AND</code> condition.',
        }),
      ]),
    ),
    TagCondition: Type.Optional(
      Type.Intersect([
        TagConditionSchema,
        Type.Any({
          description: 'A leaf node condition which can be used to specify a tag condition. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ControlPlaneTagFilter',
    description:
      '<p>An object that can be used to specify Tag conditions inside the <code>SearchFilter</code>. This accepts an <code>OR</code> of <code>AND</code> (List of List) input where: </p> <ul> <li> <p>Top level list specifies conditions that need to be applied with <code>OR</code> operator</p> </li> <li> <p>Inner list specifies conditions that need to be applied with <code>AND</code> operator.</p> </li> </ul>',
  },
)

export type ControlPlaneTagFilter = Static<typeof ControlPlaneTagFilterSchema>

export const StringComparisonTypeSchema = Type.Union(
  [Type.Literal('STARTS_WITH'), Type.Literal('CONTAINS'), Type.Literal('EXACT')],
  { ref: 'StringComparisonType' },
)

export type StringComparisonType = Static<typeof StringComparisonTypeSchema>

export const StringConditionSchema = Type.Object(
  {
    FieldName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the field in the string condition.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value of the string.' })]),
    ),
    ComparisonType: Type.Optional(
      Type.Intersect([
        StringComparisonTypeSchema,
        Type.Any({
          description: 'The type of comparison to be made when evaluating the string condition.',
        }),
      ]),
    ),
  },
  {
    ref: 'StringCondition',
    description:
      '<p>A leaf node condition which can be used to specify a string condition. </p> <note> <p>The currently supported value for <code>FieldName</code>: <code>name</code> </p> </note>',
  },
)

export type StringCondition = Static<typeof StringConditionSchema>

export const SearchableQueueTypeSchema = Type.Literal('STANDARD', { ref: 'SearchableQueueType' })

export type SearchableQueueType = Static<typeof SearchableQueueTypeSchema>

export const QueueSearchConditionListSchema = Type.Cyclic(
  {
    QueueSearchCriteriaSchema: Type.Object(
      {
        OrConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('QueueSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an OR condition.',
            }),
          ]),
        ),
        AndConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('QueueSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an AND condition.',
            }),
          ]),
        ),
        StringCondition: Type.Optional(StringConditionSchema),
        QueueTypeCondition: Type.Optional(
          Type.Intersect([
            SearchableQueueTypeSchema,
            Type.Any({ description: 'The type of queue.' }),
          ]),
        ),
      },
      {
        description:
          '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      },
    ),
    QueueSearchConditionListSchema: Type.Array(Type.Ref('QueueSearchCriteriaSchema')),
  },
  'QueueSearchConditionListSchema',
  { ref: 'QueueSearchConditionList' },
)

export type QueueSearchConditionList = Static<typeof QueueSearchConditionListSchema>

export const QueueSearchCriteriaSchema = Type.Cyclic(
  {
    QueueSearchConditionListSchema: Type.Array(Type.Ref('QueueSearchCriteriaSchema')),
    QueueSearchCriteriaSchema: Type.Object(
      {
        OrConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('QueueSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an OR condition.',
            }),
          ]),
        ),
        AndConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('QueueSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an AND condition.',
            }),
          ]),
        ),
        StringCondition: Type.Optional(StringConditionSchema),
        QueueTypeCondition: Type.Optional(
          Type.Intersect([
            SearchableQueueTypeSchema,
            Type.Any({ description: 'The type of queue.' }),
          ]),
        ),
      },
      {
        description:
          '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      },
    ),
  },
  'QueueSearchCriteriaSchema',
  { ref: 'QueueSearchCriteria' },
)

export type QueueSearchCriteria = Static<typeof QueueSearchCriteriaSchema>

export const RoutingProfileListSchema = Type.Array(RoutingProfileSchema, {
  ref: 'RoutingProfileList',
})

export type RoutingProfileList = Static<typeof RoutingProfileListSchema>

export const SearchRoutingProfilesResponseSchema = Type.Object(
  {
    RoutingProfiles: Type.Optional(
      Type.Intersect([
        RoutingProfileListSchema,
        Type.Any({ description: 'Information about the routing profiles.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    ApproximateTotalCount: Type.Optional(
      Type.Intersect([
        ApproximateTotalCountSchema,
        Type.Any({
          description: 'The total number of routing profiles which matched your search query.',
        }),
      ]),
    ),
  },
  { ref: 'SearchRoutingProfilesResponse' },
)

export type SearchRoutingProfilesResponse = Static<typeof SearchRoutingProfilesResponseSchema>

export const RoutingProfileSearchConditionListSchema = Type.Cyclic(
  {
    RoutingProfileSearchCriteriaSchema: Type.Object(
      {
        OrConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('RoutingProfileSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an OR condition.',
            }),
          ]),
        ),
        AndConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('RoutingProfileSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an AND condition.',
            }),
          ]),
        ),
        StringCondition: Type.Optional(StringConditionSchema),
      },
      {
        description:
          '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      },
    ),
    RoutingProfileSearchConditionListSchema: Type.Array(
      Type.Ref('RoutingProfileSearchCriteriaSchema'),
    ),
  },
  'RoutingProfileSearchConditionListSchema',
  { ref: 'RoutingProfileSearchConditionList' },
)

export type RoutingProfileSearchConditionList = Static<
  typeof RoutingProfileSearchConditionListSchema
>

export const RoutingProfileSearchCriteriaSchema = Type.Cyclic(
  {
    RoutingProfileSearchConditionListSchema: Type.Array(
      Type.Ref('RoutingProfileSearchCriteriaSchema'),
    ),
    RoutingProfileSearchCriteriaSchema: Type.Object(
      {
        OrConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('RoutingProfileSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an OR condition.',
            }),
          ]),
        ),
        AndConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('RoutingProfileSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an AND condition.',
            }),
          ]),
        ),
        StringCondition: Type.Optional(StringConditionSchema),
      },
      {
        description:
          '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      },
    ),
  },
  'RoutingProfileSearchCriteriaSchema',
  { ref: 'RoutingProfileSearchCriteria' },
)

export type RoutingProfileSearchCriteria = Static<typeof RoutingProfileSearchCriteriaSchema>

export const SecurityProfileSearchSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        SecurityProfileIdSchema,
        Type.Any({ description: 'The identifier of the security profile.' }),
      ]),
    ),
    OrganizationResourceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'The organization resource identifier.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the security profile.' }),
      ]),
    ),
    SecurityProfileName: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: 'The name of the security profile.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        SecurityProfileDescriptionSchema,
        Type.Any({ description: 'The description of the security profile.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  {
    ref: 'SecurityProfileSearchSummary',
    description: 'Information about the returned security profiles.',
  },
)

export type SecurityProfileSearchSummary = Static<typeof SecurityProfileSearchSummarySchema>

export const SecurityProfilesSearchSummaryListSchema = Type.Array(
  SecurityProfileSearchSummarySchema,
  { ref: 'SecurityProfilesSearchSummaryList' },
)

export type SecurityProfilesSearchSummaryList = Static<
  typeof SecurityProfilesSearchSummaryListSchema
>

export const SearchSecurityProfilesResponseSchema = Type.Object(
  {
    SecurityProfiles: Type.Optional(
      Type.Intersect([
        SecurityProfilesSearchSummaryListSchema,
        Type.Any({ description: 'Information about the security profiles.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    ApproximateTotalCount: Type.Optional(
      Type.Intersect([
        ApproximateTotalCountSchema,
        Type.Any({
          description: 'The total number of security profiles which matched your search query.',
        }),
      ]),
    ),
  },
  { ref: 'SearchSecurityProfilesResponse' },
)

export type SearchSecurityProfilesResponse = Static<typeof SearchSecurityProfilesResponseSchema>

export const SecurityProfileSearchConditionListSchema = Type.Cyclic(
  {
    SecurityProfileSearchCriteriaSchema: Type.Object(
      {
        OrConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('SecurityProfileSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an OR condition.',
            }),
          ]),
        ),
        AndConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('SecurityProfileSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an AND condition.',
            }),
          ]),
        ),
        StringCondition: Type.Optional(StringConditionSchema),
      },
      {
        description:
          '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
      },
    ),
    SecurityProfileSearchConditionListSchema: Type.Array(
      Type.Ref('SecurityProfileSearchCriteriaSchema'),
    ),
  },
  'SecurityProfileSearchConditionListSchema',
  { ref: 'SecurityProfileSearchConditionList' },
)

export type SecurityProfileSearchConditionList = Static<
  typeof SecurityProfileSearchConditionListSchema
>

export const SecurityProfileSearchCriteriaSchema = Type.Cyclic(
  {
    SecurityProfileSearchConditionListSchema: Type.Array(
      Type.Ref('SecurityProfileSearchCriteriaSchema'),
    ),
    SecurityProfileSearchCriteriaSchema: Type.Object(
      {
        OrConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('SecurityProfileSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an OR condition.',
            }),
          ]),
        ),
        AndConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('SecurityProfileSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an AND condition.',
            }),
          ]),
        ),
        StringCondition: Type.Optional(StringConditionSchema),
      },
      {
        description:
          '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
      },
    ),
  },
  'SecurityProfileSearchCriteriaSchema',
  { ref: 'SecurityProfileSearchCriteria' },
)

export type SecurityProfileSearchCriteria = Static<typeof SecurityProfileSearchCriteriaSchema>

export const UserIdentityInfoLiteSchema = Type.Object(
  {
    FirstName: Type.Optional(
      Type.Intersect([AgentFirstNameSchema, Type.Any({ description: "The user's first name." })]),
    ),
    LastName: Type.Optional(
      Type.Intersect([AgentLastNameSchema, Type.Any({ description: "The user's last name." })]),
    ),
  },
  { ref: 'UserIdentityInfoLite', description: "The user's first name and last name." },
)

export type UserIdentityInfoLite = Static<typeof UserIdentityInfoLiteSchema>

export const UserSearchSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user.' }),
      ]),
    ),
    DirectoryUserId: Type.Optional(
      Type.Intersect([
        DirectoryUserIdSchema,
        Type.Any({ description: 'The directory identifier of the user.' }),
      ]),
    ),
    HierarchyGroupId: Type.Optional(
      Type.Intersect([
        HierarchyGroupIdSchema,
        Type.Any({ description: "The identifier of the user's hierarchy group." }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: "The identifier of the user's summary." }),
      ]),
    ),
    IdentityInfo: Type.Optional(
      Type.Intersect([
        UserIdentityInfoLiteSchema,
        Type.Any({ description: "The user's first name and last name." }),
      ]),
    ),
    PhoneConfig: Type.Optional(UserPhoneConfigSchema),
    RoutingProfileId: Type.Optional(
      Type.Intersect([
        RoutingProfileIdSchema,
        Type.Any({ description: "The identifier of the user's routing profile." }),
      ]),
    ),
    SecurityProfileIds: Type.Optional(
      Type.Intersect([
        SecurityProfileIdsSchema,
        Type.Any({ description: "The identifiers of the user's security profiles." }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([AgentUsernameSchema, Type.Any({ description: 'The name of the user.' })]),
    ),
  },
  { ref: 'UserSearchSummary', description: 'Information about the returned users.' },
)

export type UserSearchSummary = Static<typeof UserSearchSummarySchema>

export const UserSearchSummaryListSchema = Type.Array(UserSearchSummarySchema, {
  ref: 'UserSearchSummaryList',
})

export type UserSearchSummaryList = Static<typeof UserSearchSummaryListSchema>

export const SearchUsersResponseSchema = Type.Object(
  {
    Users: Type.Optional(
      Type.Intersect([
        UserSearchSummaryListSchema,
        Type.Any({ description: 'Information about the users.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
    ApproximateTotalCount: Type.Optional(
      Type.Intersect([
        ApproximateTotalCountSchema,
        Type.Any({ description: 'The total number of users who matched your search query.' }),
      ]),
    ),
  },
  { ref: 'SearchUsersResponse' },
)

export type SearchUsersResponse = Static<typeof SearchUsersResponseSchema>

export const HierarchyGroupMatchTypeSchema = Type.Union(
  [Type.Literal('EXACT'), Type.Literal('WITH_CHILD_GROUPS')],
  { ref: 'HierarchyGroupMatchType' },
)

export type HierarchyGroupMatchType = Static<typeof HierarchyGroupMatchTypeSchema>

export const HierarchyGroupConditionSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value in the hierarchy group condition.' }),
      ]),
    ),
    HierarchyGroupMatchType: Type.Optional(
      Type.Intersect([
        HierarchyGroupMatchTypeSchema,
        Type.Any({ description: 'The type of hierarchy group match.' }),
      ]),
    ),
  },
  {
    ref: 'HierarchyGroupCondition',
    description: 'A leaf node condition which can be used to specify a hierarchy group condition.',
  },
)

export type HierarchyGroupCondition = Static<typeof HierarchyGroupConditionSchema>

export const UserSearchConditionListSchema = Type.Cyclic(
  {
    UserSearchCriteriaSchema: Type.Object(
      {
        OrConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('UserSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an <code>OR</code> condition.',
            }),
          ]),
        ),
        AndConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('UserSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an <code>AND</code> condition. ',
            }),
          ]),
        ),
        StringCondition: Type.Optional(
          Type.Intersect([
            StringConditionSchema,
            Type.Any({
              description: 'A leaf node condition which can be used to specify a string condition.',
            }),
          ]),
        ),
        HierarchyGroupCondition: Type.Optional(
          Type.Intersect([
            HierarchyGroupConditionSchema,
            Type.Any({
              description:
                'A leaf node condition which can be used to specify a hierarchy group condition.',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      },
    ),
    UserSearchConditionListSchema: Type.Array(Type.Ref('UserSearchCriteriaSchema')),
  },
  'UserSearchConditionListSchema',
  { ref: 'UserSearchConditionList' },
)

export type UserSearchConditionList = Static<typeof UserSearchConditionListSchema>

export const UserSearchCriteriaSchema = Type.Cyclic(
  {
    UserSearchConditionListSchema: Type.Array(Type.Ref('UserSearchCriteriaSchema')),
    UserSearchCriteriaSchema: Type.Object(
      {
        OrConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('UserSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an <code>OR</code> condition.',
            }),
          ]),
        ),
        AndConditions: Type.Optional(
          Type.Intersect([
            Type.Ref('UserSearchConditionListSchema'),
            Type.Any({
              description:
                'A list of conditions which would be applied together with an <code>AND</code> condition. ',
            }),
          ]),
        ),
        StringCondition: Type.Optional(
          Type.Intersect([
            StringConditionSchema,
            Type.Any({
              description: 'A leaf node condition which can be used to specify a string condition.',
            }),
          ]),
        ),
        HierarchyGroupCondition: Type.Optional(
          Type.Intersect([
            HierarchyGroupConditionSchema,
            Type.Any({
              description:
                'A leaf node condition which can be used to specify a hierarchy group condition.',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      },
    ),
  },
  'UserSearchCriteriaSchema',
  { ref: 'UserSearchCriteria' },
)

export type UserSearchCriteria = Static<typeof UserSearchCriteriaSchema>

export const VocabularySummarySchema = Type.Object(
  {
    Name: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({ description: 'A unique name of the custom vocabulary.' }),
    ]),
    Id: Type.Intersect([
      VocabularyIdSchema,
      Type.Any({ description: 'The identifier of the custom vocabulary.' }),
    ]),
    Arn: Type.Intersect([
      ARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the custom vocabulary.' }),
    ]),
    LanguageCode: Type.Intersect([
      VocabularyLanguageCodeSchema,
      Type.Any({
        description:
          'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
      }),
    ]),
    State: Type.Intersect([
      VocabularyStateSchema,
      Type.Any({ description: 'The current state of the custom vocabulary.' }),
    ]),
    LastModifiedTime: Type.Intersect([
      VocabularyLastModifiedTimeSchema,
      Type.Any({ description: 'The timestamp when the custom vocabulary was last modified.' }),
    ]),
    FailureReason: Type.Optional(
      Type.Intersect([
        VocabularyFailureReasonSchema,
        Type.Any({ description: 'The reason why the custom vocabulary was not created.' }),
      ]),
    ),
  },
  {
    ref: 'VocabularySummary',
    description: 'Contains summary information about the custom vocabulary.',
  },
)

export type VocabularySummary = Static<typeof VocabularySummarySchema>

export const VocabularySummaryListSchema = Type.Array(VocabularySummarySchema, {
  ref: 'VocabularySummaryList',
})

export type VocabularySummaryList = Static<typeof VocabularySummaryListSchema>

export const SearchVocabulariesResponseSchema = Type.Object(
  {
    VocabularySummaryList: Type.Optional(
      Type.Intersect([
        VocabularySummaryListSchema,
        Type.Any({ description: 'The list of the available custom vocabularies.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        VocabularyNextTokenSchema,
        Type.Any({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'SearchVocabulariesResponse' },
)

export type SearchVocabulariesResponse = Static<typeof SearchVocabulariesResponseSchema>

export const StartChatContactResponseSchema = Type.Object(
  {
    ContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description: 'The identifier of this contact within the Amazon Connect instance. ',
        }),
      ]),
    ),
    ParticipantId: Type.Optional(
      Type.Intersect([
        ParticipantIdSchema,
        Type.Any({
          description:
            'The identifier for a chat participant. The participantId for a chat participant is the same throughout the chat lifecycle.',
        }),
      ]),
    ),
    ParticipantToken: Type.Optional(
      Type.Intersect([
        ParticipantTokenSchema,
        Type.Any({
          description:
            'The token used by the chat participant to call <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a>. The participant token is valid for the lifetime of a chat participant.',
        }),
      ]),
    ),
    ContinuedFromContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description:
            'The contactId from which a persistent chat session is started. This field is populated only for persistent chats.',
        }),
      ]),
    ),
  },
  { ref: 'StartChatContactResponse' },
)

export type StartChatContactResponse = Static<typeof StartChatContactResponseSchema>

export const ChatContentTypeSchema = Type.String({
  ref: 'ChatContentType',
  minLength: 1,
  maxLength: 100,
})

export type ChatContentType = Static<typeof ChatContentTypeSchema>

export const ChatContentSchema = Type.String({ ref: 'ChatContent', minLength: 1, maxLength: 16384 })

export type ChatContent = Static<typeof ChatContentSchema>

export const SupportedMessagingContentTypeSchema = Type.String({
  ref: 'SupportedMessagingContentType',
  minLength: 1,
  maxLength: 100,
})

export type SupportedMessagingContentType = Static<typeof SupportedMessagingContentTypeSchema>

export const RehydrationTypeSchema = Type.Union(
  [Type.Literal('ENTIRE_PAST_SESSION'), Type.Literal('FROM_SEGMENT')],
  { ref: 'RehydrationType' },
)

export type RehydrationType = Static<typeof RehydrationTypeSchema>

export const StartContactRecordingResponseSchema = Type.Object(
  {},
  { ref: 'StartContactRecordingResponse' },
)

export type StartContactRecordingResponse = Static<typeof StartContactRecordingResponseSchema>

export const VoiceRecordingTrackSchema = Type.Union(
  [Type.Literal('FROM_AGENT'), Type.Literal('TO_AGENT'), Type.Literal('ALL')],
  { ref: 'VoiceRecordingTrack' },
)

export type VoiceRecordingTrack = Static<typeof VoiceRecordingTrackSchema>

export const StreamingIdSchema = Type.String({ ref: 'StreamingId', minLength: 1, maxLength: 100 })

export type StreamingId = Static<typeof StreamingIdSchema>

export const StartContactStreamingResponseSchema = Type.Object(
  {
    StreamingId: Type.Intersect([
      StreamingIdSchema,
      Type.Any({ description: 'The identifier of the streaming configuration enabled. ' }),
    ]),
  },
  { ref: 'StartContactStreamingResponse' },
)

export type StartContactStreamingResponse = Static<typeof StartContactStreamingResponseSchema>

export const ChatStreamingEndpointARNSchema = Type.String({
  ref: 'ChatStreamingEndpointARN',
  minLength: 1,
  maxLength: 350,
})

export type ChatStreamingEndpointARN = Static<typeof ChatStreamingEndpointARNSchema>

export const StartOutboundVoiceContactResponseSchema = Type.Object(
  {
    ContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description: 'The identifier of this contact within the Amazon Connect instance.',
        }),
      ]),
    ),
  },
  { ref: 'StartOutboundVoiceContactResponse' },
)

export type StartOutboundVoiceContactResponse = Static<
  typeof StartOutboundVoiceContactResponseSchema
>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DestinationNotAllowedExceptionSchema = Type.Any({
  ref: 'DestinationNotAllowedException',
})

export type DestinationNotAllowedException = Static<typeof DestinationNotAllowedExceptionSchema>

export const OutboundContactNotPermittedExceptionSchema = Type.Any({
  ref: 'OutboundContactNotPermittedException',
})

export type OutboundContactNotPermittedException = Static<
  typeof OutboundContactNotPermittedExceptionSchema
>

export const StartTaskContactResponseSchema = Type.Object(
  {
    ContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description: 'The identifier of this contact within the Amazon Connect instance.',
        }),
      ]),
    ),
  },
  { ref: 'StartTaskContactResponse' },
)

export type StartTaskContactResponse = Static<typeof StartTaskContactResponseSchema>

export const StopContactResponseSchema = Type.Object({}, { ref: 'StopContactResponse' })

export type StopContactResponse = Static<typeof StopContactResponseSchema>

export const ContactNotFoundExceptionSchema = Type.Any({ ref: 'ContactNotFoundException' })

export type ContactNotFoundException = Static<typeof ContactNotFoundExceptionSchema>

export const StopContactRecordingResponseSchema = Type.Object(
  {},
  { ref: 'StopContactRecordingResponse' },
)

export type StopContactRecordingResponse = Static<typeof StopContactRecordingResponseSchema>

export const StopContactStreamingResponseSchema = Type.Object(
  {},
  { ref: 'StopContactStreamingResponse' },
)

export type StopContactStreamingResponse = Static<typeof StopContactStreamingResponseSchema>

export const SuspendContactRecordingResponseSchema = Type.Object(
  {},
  { ref: 'SuspendContactRecordingResponse' },
)

export type SuspendContactRecordingResponse = Static<typeof SuspendContactRecordingResponseSchema>

export const TransferContactResponseSchema = Type.Object(
  {
    ContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description: 'The identifier of the contact in this instance of Amazon Connect. ',
        }),
      ]),
    ),
    ContactArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact.' }),
      ]),
    ),
  },
  { ref: 'TransferContactResponse' },
)

export type TransferContactResponse = Static<typeof TransferContactResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateContactResponseSchema = Type.Object({}, { ref: 'UpdateContactResponse' })

export type UpdateContactResponse = Static<typeof UpdateContactResponseSchema>

export const UpdateContactAttributesResponseSchema = Type.Object(
  {},
  { ref: 'UpdateContactAttributesResponse' },
)

export type UpdateContactAttributesResponse = Static<typeof UpdateContactAttributesResponseSchema>

export const UpdateContactFlowContentResponseSchema = Type.Object(
  {},
  { ref: 'UpdateContactFlowContentResponse' },
)

export type UpdateContactFlowContentResponse = Static<typeof UpdateContactFlowContentResponseSchema>

export const UpdateContactFlowMetadataResponseSchema = Type.Object(
  {},
  { ref: 'UpdateContactFlowMetadataResponse' },
)

export type UpdateContactFlowMetadataResponse = Static<
  typeof UpdateContactFlowMetadataResponseSchema
>

export const UpdateContactFlowModuleContentResponseSchema = Type.Object(
  {},
  { ref: 'UpdateContactFlowModuleContentResponse' },
)

export type UpdateContactFlowModuleContentResponse = Static<
  typeof UpdateContactFlowModuleContentResponseSchema
>

export const UpdateContactFlowModuleMetadataResponseSchema = Type.Object(
  {},
  { ref: 'UpdateContactFlowModuleMetadataResponse' },
)

export type UpdateContactFlowModuleMetadataResponse = Static<
  typeof UpdateContactFlowModuleMetadataResponseSchema
>

export const UpdateContactFlowNameResponseSchema = Type.Object(
  {},
  { ref: 'UpdateContactFlowNameResponse' },
)

export type UpdateContactFlowNameResponse = Static<typeof UpdateContactFlowNameResponseSchema>

export const UpdateContactScheduleResponseSchema = Type.Object(
  {},
  { ref: 'UpdateContactScheduleResponse' },
)

export type UpdateContactScheduleResponse = Static<typeof UpdateContactScheduleResponseSchema>

export const UpdateParticipantRoleConfigResponseSchema = Type.Object(
  {},
  { ref: 'UpdateParticipantRoleConfigResponse' },
)

export type UpdateParticipantRoleConfigResponse = Static<
  typeof UpdateParticipantRoleConfigResponseSchema
>

export const TimerEligibleParticipantRolesSchema = Type.Union(
  [Type.Literal('CUSTOMER'), Type.Literal('AGENT')],
  { ref: 'TimerEligibleParticipantRoles' },
)

export type TimerEligibleParticipantRoles = Static<typeof TimerEligibleParticipantRolesSchema>

export const ParticipantTimerTypeSchema = Type.Union(
  [Type.Literal('IDLE'), Type.Literal('DISCONNECT_NONCUSTOMER')],
  { ref: 'ParticipantTimerType' },
)

export type ParticipantTimerType = Static<typeof ParticipantTimerTypeSchema>

export const ParticipantTimerActionSchema = Type.Literal('Unset', { ref: 'ParticipantTimerAction' })

export type ParticipantTimerAction = Static<typeof ParticipantTimerActionSchema>

export const ParticipantTimerDurationInMinutesSchema = Type.Integer({
  ref: 'ParticipantTimerDurationInMinutes',
  minimum: 2,
  maximum: 480,
})

export type ParticipantTimerDurationInMinutes = Static<
  typeof ParticipantTimerDurationInMinutesSchema
>

export const ParticipantTimerValueSchema = Type.Object(
  {
    ParticipantTimerAction: Type.Optional(
      Type.Intersect([
        ParticipantTimerActionSchema,
        Type.Any({
          description:
            'The timer action. Currently only one value is allowed: <code>Unset</code>. It deletes a timer.',
        }),
      ]),
    ),
    ParticipantTimerDurationInMinutes: Type.Optional(
      Type.Intersect([
        ParticipantTimerDurationInMinutesSchema,
        Type.Any({ description: 'The duration of a timer, in minutes. ' }),
      ]),
    ),
  },
  {
    ref: 'ParticipantTimerValue',
    description:
      '<p>The value of the timer. Either the timer action (<code>Unset</code> to delete the timer), or the duration of the timer in minutes. Only one value can be set.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
  },
)

export type ParticipantTimerValue = Static<typeof ParticipantTimerValueSchema>

export const ParticipantTimerConfigurationSchema = Type.Object(
  {
    ParticipantRole: Type.Intersect([
      TimerEligibleParticipantRolesSchema,
      Type.Any({ description: 'The role of the participant in the chat conversation.' }),
    ]),
    TimerType: Type.Intersect([
      ParticipantTimerTypeSchema,
      Type.Any({
        description:
          'The type of timer. <code>IDLE</code> indicates the timer applies for considering a human chat participant as idle. <code>DISCONNECT_NONCUSTOMER</code> indicates the timer applies to automatically disconnecting a chat participant due to idleness.',
      }),
    ]),
    TimerValue: Type.Intersect([
      ParticipantTimerValueSchema,
      Type.Any({
        description:
          'The value of the timer. Either the timer action (Unset to delete the timer), or the duration of the timer in minutes. Only one value can be set.',
      }),
    ]),
  },
  {
    ref: 'ParticipantTimerConfiguration',
    description:
      '<p>Configuration information for the timer. After the timer configuration is set, it persists for the duration of the chat. It persists across new contacts in the chain, for example, transfer contacts.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
  },
)

export type ParticipantTimerConfiguration = Static<typeof ParticipantTimerConfigurationSchema>

export const ParticipantTimerConfigListSchema = Type.Array(ParticipantTimerConfigurationSchema, {
  ref: 'ParticipantTimerConfigList',
  minItems: 1,
  maxItems: 6,
})

export type ParticipantTimerConfigList = Static<typeof ParticipantTimerConfigListSchema>

export const ChatParticipantRoleConfigSchema = Type.Object(
  {
    ParticipantTimerConfigList: Type.Intersect([
      ParticipantTimerConfigListSchema,
      Type.Any({
        description:
          'A list of participant timers. You can specify any unique combination of role and timer type. Duplicate entries error out the request with a 400.',
      }),
    ]),
  },
  {
    ref: 'ChatParticipantRoleConfig',
    description: 'Configuration information for the chat participant role.',
  },
)

export type ChatParticipantRoleConfig = Static<typeof ChatParticipantRoleConfigSchema>

export const UpdatePhoneNumberResponseSchema = Type.Object(
  {
    PhoneNumberId: Type.Optional(
      Type.Intersect([
        PhoneNumberIdSchema,
        Type.Any({ description: 'A unique identifier for the phone number.' }),
      ]),
    ),
    PhoneNumberArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      ]),
    ),
  },
  { ref: 'UpdatePhoneNumberResponse' },
)

export type UpdatePhoneNumberResponse = Static<typeof UpdatePhoneNumberResponseSchema>

export const UpdateTaskTemplateResponseSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        TaskTemplateIdSchema,
        Type.Any({ description: 'The identifier of the task template resource.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TaskTemplateArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the task template resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        TaskTemplateNameSchema,
        Type.Any({ description: 'The name of the task template.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        TaskTemplateDescriptionSchema,
        Type.Any({ description: 'The description of the task template.' }),
      ]),
    ),
    ContactFlowId: Type.Optional(
      Type.Intersect([
        ContactFlowIdSchema,
        Type.Any({
          description:
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
        }),
      ]),
    ),
    Constraints: Type.Optional(
      Type.Intersect([
        TaskTemplateConstraintsSchema,
        Type.Any({ description: 'Constraints that are applicable to the fields listed.' }),
      ]),
    ),
    Defaults: Type.Optional(
      Type.Intersect([
        TaskTemplateDefaultsSchema,
        Type.Any({
          description:
            'The default values for fields when a task is created by referencing this template.',
        }),
      ]),
    ),
    Fields: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldsSchema,
        Type.Any({ description: 'Fields that are part of the template.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskTemplateStatusSchema,
        Type.Any({
          description:
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'The timestamp when the task template was last modified.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        Timestamp2Schema,
        Type.Any({ description: 'The timestamp when the task template was created.' }),
      ]),
    ),
  },
  { ref: 'UpdateTaskTemplateResponse' },
)

export type UpdateTaskTemplateResponse = Static<typeof UpdateTaskTemplateResponseSchema>

export const UpdateTrafficDistributionResponseSchema = Type.Object(
  {},
  { ref: 'UpdateTrafficDistributionResponse' },
)

export type UpdateTrafficDistributionResponse = Static<
  typeof UpdateTrafficDistributionResponseSchema
>

export const HierarchyLevelUpdateSchema = Type.Object(
  {
    Name: Type.Intersect([
      HierarchyLevelNameSchema,
      Type.Any({
        description: 'The name of the user hierarchy level. Must not be more than 50 characters.',
      }),
    ]),
  },
  {
    ref: 'HierarchyLevelUpdate',
    description: 'Contains information about the hierarchy level to update.',
  },
)

export type HierarchyLevelUpdate = Static<typeof HierarchyLevelUpdateSchema>

export const AgentStatusTypesSchema = Type.Array(AgentStatusTypeSchema, {
  ref: 'AgentStatusTypes',
  maxItems: 3,
})

export type AgentStatusTypes = Static<typeof AgentStatusTypesSchema>

export const AllowedMonitorCapabilitiesSchema = Type.Array(MonitorCapabilitySchema, {
  ref: 'AllowedMonitorCapabilities',
  maxItems: 2,
})

export type AllowedMonitorCapabilities = Static<typeof AllowedMonitorCapabilitiesSchema>

export const AnswerMachineDetectionConfigSchema = Type.Object(
  {
    EnableAnswerMachineDetection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The flag to indicate if answer machine detection analysis needs to be performed for a voice call. If set to <code>true</code>, <code>TrafficType</code> must be set as <code>CAMPAIGN</code>. ',
        }),
      ]),
    ),
    AwaitAnswerMachinePrompt: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Wait for the answering machine prompt.' }),
      ]),
    ),
  },
  {
    ref: 'AnswerMachineDetectionConfig',
    description: 'Configuration of the answering machine detection.',
  },
)

export type AnswerMachineDetectionConfig = Static<typeof AnswerMachineDetectionConfigSchema>

export const AssociateApprovedOriginRequestSchema = Type.Object(
  {
    Origin: Type.Intersect([
      OriginSchema,
      Type.Any({ description: 'The domain to add to your allow list.' }),
    ]),
  },
  { ref: 'AssociateApprovedOriginRequest' },
)

export type AssociateApprovedOriginRequest = Static<typeof AssociateApprovedOriginRequestSchema>

export const AssociateBotRequestSchema = Type.Object(
  {
    LexBot: Type.Optional(LexBotSchema),
    LexV2Bot: Type.Optional(
      Type.Intersect([
        LexV2BotSchema,
        Type.Any({ description: 'The Amazon Lex V2 bot to associate with the instance.' }),
      ]),
    ),
  },
  { ref: 'AssociateBotRequest' },
)

export type AssociateBotRequest = Static<typeof AssociateBotRequestSchema>

export const AssociateDefaultVocabularyRequestSchema = Type.Object(
  {
    VocabularyId: Type.Optional(
      Type.Intersect([
        VocabularyIdSchema,
        Type.Any({
          description:
            'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateDefaultVocabularyRequest' },
)

export type AssociateDefaultVocabularyRequest = Static<
  typeof AssociateDefaultVocabularyRequestSchema
>

export const InstanceStorageResourceTypeSchema = Type.Union(
  [
    Type.Literal('CHAT_TRANSCRIPTS'),
    Type.Literal('CALL_RECORDINGS'),
    Type.Literal('SCHEDULED_REPORTS'),
    Type.Literal('MEDIA_STREAMS'),
    Type.Literal('CONTACT_TRACE_RECORDS'),
    Type.Literal('AGENT_EVENTS'),
    Type.Literal('REAL_TIME_CONTACT_ANALYSIS_SEGMENTS'),
    Type.Literal('ATTACHMENTS'),
    Type.Literal('CONTACT_EVALUATIONS'),
  ],
  { ref: 'InstanceStorageResourceType' },
)

export type InstanceStorageResourceType = Static<typeof InstanceStorageResourceTypeSchema>

export const AssociateInstanceStorageConfigRequestSchema = Type.Object(
  {
    ResourceType: Type.Intersect([
      InstanceStorageResourceTypeSchema,
      Type.Any({ description: 'A valid resource type.' }),
    ]),
    StorageConfig: Type.Intersect([
      InstanceStorageConfigSchema,
      Type.Any({ description: 'A valid storage type.' }),
    ]),
  },
  { ref: 'AssociateInstanceStorageConfigRequest' },
)

export type AssociateInstanceStorageConfigRequest = Static<
  typeof AssociateInstanceStorageConfigRequestSchema
>

export const AssociateLambdaFunctionRequestSchema = Type.Object(
  {
    FunctionArn: Type.Intersect([
      FunctionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
      }),
    ]),
  },
  { ref: 'AssociateLambdaFunctionRequest' },
)

export type AssociateLambdaFunctionRequest = Static<typeof AssociateLambdaFunctionRequestSchema>

export const AssociateLexBotRequestSchema = Type.Object(
  {
    LexBot: Type.Intersect([
      LexBotSchema,
      Type.Any({ description: 'The Amazon Lex bot to associate with the instance.' }),
    ]),
  },
  { ref: 'AssociateLexBotRequest' },
)

export type AssociateLexBotRequest = Static<typeof AssociateLexBotRequestSchema>

export const AssociatePhoneNumberContactFlowRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactFlowId: Type.Intersect([
      ContactFlowIdSchema,
      Type.Any({ description: 'The identifier of the flow.' }),
    ]),
  },
  { ref: 'AssociatePhoneNumberContactFlowRequest' },
)

export type AssociatePhoneNumberContactFlowRequest = Static<
  typeof AssociatePhoneNumberContactFlowRequestSchema
>

export const QuickConnectsListSchema = Type.Array(QuickConnectIdSchema, {
  ref: 'QuickConnectsList',
  minItems: 1,
  maxItems: 50,
})

export type QuickConnectsList = Static<typeof QuickConnectsListSchema>

export const AssociateQueueQuickConnectsRequestSchema = Type.Object(
  {
    QuickConnectIds: Type.Intersect([
      QuickConnectsListSchema,
      Type.Any({ description: 'The quick connects to associate with this queue.' }),
    ]),
  },
  { ref: 'AssociateQueueQuickConnectsRequest' },
)

export type AssociateQueueQuickConnectsRequest = Static<
  typeof AssociateQueueQuickConnectsRequestSchema
>

export const RoutingProfileQueueConfigListSchema = Type.Array(RoutingProfileQueueConfigSchema, {
  ref: 'RoutingProfileQueueConfigList',
  minItems: 1,
  maxItems: 10,
})

export type RoutingProfileQueueConfigList = Static<typeof RoutingProfileQueueConfigListSchema>

export const AssociateRoutingProfileQueuesRequestSchema = Type.Object(
  {
    QueueConfigs: Type.Intersect([
      RoutingProfileQueueConfigListSchema,
      Type.Any({ description: 'The queues to associate with this routing profile.' }),
    ]),
  },
  { ref: 'AssociateRoutingProfileQueuesRequest' },
)

export type AssociateRoutingProfileQueuesRequest = Static<
  typeof AssociateRoutingProfileQueuesRequestSchema
>

export const AssociateSecurityKeyRequestSchema = Type.Object(
  {
    Key: Type.Intersect([
      PEMSchema,
      Type.Any({ description: 'A valid security key in PEM format.' }),
    ]),
  },
  { ref: 'AssociateSecurityKeyRequest' },
)

export type AssociateSecurityKeyRequest = Static<typeof AssociateSecurityKeyRequestSchema>

export const AttributeNameSchema = Type.String({
  ref: 'AttributeName',
  minLength: 1,
  maxLength: 32767,
})

export type AttributeName = Static<typeof AttributeNameSchema>

export const CampaignIdSchema = Type.String({ ref: 'CampaignId', minLength: 1, maxLength: 100 })

export type CampaignId = Static<typeof CampaignIdSchema>

export const ChatDurationInMinutesSchema = Type.Integer({
  ref: 'ChatDurationInMinutes',
  minimum: 60,
  maximum: 10080,
})

export type ChatDurationInMinutes = Static<typeof ChatDurationInMinutesSchema>

export const ChatMessageSchema = Type.Object(
  {
    ContentType: Type.Intersect([
      ChatContentTypeSchema,
      Type.Any({
        description:
          'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
      }),
    ]),
    Content: Type.Intersect([
      ChatContentSchema,
      Type.Any({
        description:
          '<p>The content of the chat message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'ChatMessage', description: 'A chat message.' },
)

export type ChatMessage = Static<typeof ChatMessageSchema>

export const ChatStreamingConfigurationSchema = Type.Object(
  {
    StreamingEndpointArn: Type.Intersect([
      ChatStreamingEndpointARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the standard Amazon SNS topic. The Amazon Resource Name (ARN) of the streaming endpoint that is used to publish real-time message streaming for chat conversations.',
      }),
    ]),
  },
  {
    ref: 'ChatStreamingConfiguration',
    description: 'The streaming configuration, such as the Amazon SNS streaming endpoint.',
  },
)

export type ChatStreamingConfiguration = Static<typeof ChatStreamingConfigurationSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', maxLength: 500 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const ClaimPhoneNumberRequestSchema = Type.Object(
  {
    TargetArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
      }),
    ]),
    PhoneNumber: Type.Intersect([
      PhoneNumberSchema,
      Type.Any({
        description:
          'The phone number you want to claim. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
      }),
    ]),
    PhoneNumberDescription: Type.Optional(
      Type.Intersect([
        PhoneNumberDescriptionSchema,
        Type.Any({ description: 'The description of the phone number.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p> <p>Pattern: <code>^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ClaimPhoneNumberRequest' },
)

export type ClaimPhoneNumberRequest = Static<typeof ClaimPhoneNumberRequestSchema>

export const ContactFlowTypesSchema = Type.Array(ContactFlowTypeSchema, {
  ref: 'ContactFlowTypes',
  maxItems: 10,
})

export type ContactFlowTypes = Static<typeof ContactFlowTypesSchema>

export const CreateAgentStatusRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      AgentStatusNameSchema,
      Type.Any({ description: 'The name of the status.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        AgentStatusDescriptionSchema,
        Type.Any({ description: 'The description of the status.' }),
      ]),
    ),
    State: Type.Intersect([
      AgentStatusStateSchema,
      Type.Any({ description: 'The state of the status.' }),
    ]),
    DisplayOrder: Type.Optional(
      Type.Intersect([
        AgentStatusOrderNumberSchema,
        Type.Any({ description: 'The display order of the status.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAgentStatusRequest' },
)

export type CreateAgentStatusRequest = Static<typeof CreateAgentStatusRequestSchema>

export const CreateContactFlowModuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ContactFlowModuleNameSchema,
      Type.Any({ description: 'The name of the flow module.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ContactFlowModuleDescriptionSchema,
        Type.Any({ description: 'The description of the flow module. ' }),
      ]),
    ),
    Content: Type.Intersect([
      ContactFlowModuleContentSchema,
      Type.Any({ description: 'The content of the flow module.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateContactFlowModuleRequest' },
)

export type CreateContactFlowModuleRequest = Static<typeof CreateContactFlowModuleRequestSchema>

export const CreateContactFlowRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ContactFlowNameSchema,
      Type.Any({ description: 'The name of the flow.' }),
    ]),
    Type: Type.Intersect([
      ContactFlowTypeSchema,
      Type.Any({
        description:
          'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ContactFlowDescriptionSchema,
        Type.Any({ description: 'The description of the flow. ' }),
      ]),
    ),
    Content: Type.Intersect([
      ContactFlowContentSchema,
      Type.Any({ description: 'The content of the flow. ' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateContactFlowRequest' },
)

export type CreateContactFlowRequest = Static<typeof CreateContactFlowRequestSchema>

export const CreateHoursOfOperationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      CommonNameLength127Schema,
      Type.Any({ description: 'The name of the hours of operation.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        HoursOfOperationDescriptionSchema,
        Type.Any({ description: 'The description of the hours of operation.' }),
      ]),
    ),
    TimeZone: Type.Intersect([
      TimeZoneSchema,
      Type.Any({ description: 'The time zone of the hours of operation.' }),
    ]),
    Config: Type.Intersect([
      HoursOfOperationConfigListSchema,
      Type.Any({
        description:
          'Configuration information for the hours of operation: day, start time, and end time.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateHoursOfOperationRequest' },
)

export type CreateHoursOfOperationRequest = Static<typeof CreateHoursOfOperationRequestSchema>

export const DirectoryIdSchema = Type.String({
  ref: 'DirectoryId',
  pattern: '^d-[0-9a-f]{10}$',
  minLength: 12,
  maxLength: 12,
})

export type DirectoryId = Static<typeof DirectoryIdSchema>

export const CreateInstanceRequestSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([ClientTokenSchema, Type.Any({ description: 'The idempotency token.' })]),
    ),
    IdentityManagementType: Type.Intersect([
      DirectoryTypeSchema,
      Type.Any({ description: 'The type of identity management for your Amazon Connect users.' }),
    ]),
    InstanceAlias: Type.Optional(
      Type.Intersect([
        DirectoryAliasSchema,
        Type.Any({ description: 'The name for your instance.' }),
      ]),
    ),
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The identifier for the directory.' }),
      ]),
    ),
    InboundCallsEnabled: Type.Intersect([
      InboundCallsEnabledSchema,
      Type.Any({ description: 'Your contact center handles incoming contacts.' }),
    ]),
    OutboundCallsEnabled: Type.Intersect([
      OutboundCallsEnabledSchema,
      Type.Any({ description: 'Your contact center allows outbound calls.' }),
    ]),
  },
  { ref: 'CreateInstanceRequest' },
)

export type CreateInstanceRequest = Static<typeof CreateInstanceRequestSchema>

export const CreateIntegrationAssociationRequestSchema = Type.Object(
  {
    IntegrationType: Type.Intersect([
      IntegrationTypeSchema,
      Type.Any({ description: 'The type of information to be ingested.' }),
    ]),
    IntegrationArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
      }),
    ]),
    SourceApplicationUrl: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({
          description:
            'The URL for the external application. This field is only required for the EVENT integration type.',
        }),
      ]),
    ),
    SourceApplicationName: Type.Optional(
      Type.Intersect([
        SourceApplicationNameSchema,
        Type.Any({
          description:
            'The name of the external application. This field is only required for the EVENT integration type.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'The type of the data source. This field is only required for the EVENT integration type.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIntegrationAssociationRequest' },
)

export type CreateIntegrationAssociationRequest = Static<
  typeof CreateIntegrationAssociationRequestSchema
>

export const ParticipantDetailsToAddSchema = Type.Object(
  {
    ParticipantRole: Type.Optional(
      Type.Intersect([
        ParticipantRoleSchema,
        Type.Any({ description: 'The role of the participant being added.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({ description: 'The display name of the participant.' }),
      ]),
    ),
  },
  { ref: 'ParticipantDetailsToAdd', description: 'The details to add for the participant.' },
)

export type ParticipantDetailsToAdd = Static<typeof ParticipantDetailsToAddSchema>

export const CreateParticipantRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. ',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({
        description:
          'The identifier of the contact in this instance of Amazon Connect. Only contacts in the CHAT channel are supported.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
    ParticipantDetails: Type.Intersect([
      ParticipantDetailsToAddSchema,
      Type.Any({
        description:
          '<p>Information identifying the participant.</p> <important> <p>The only Valid value for <code>ParticipantRole</code> is <code>CUSTOM_BOT</code>. </p> <p> <code>DisplayName</code> is <b>Required</b>.</p> </important>',
      }),
    ]),
  },
  { ref: 'CreateParticipantRequest' },
)

export type CreateParticipantRequest = Static<typeof CreateParticipantRequestSchema>

export const CreateQueueRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      CommonNameLength127Schema,
      Type.Any({ description: 'The name of the queue.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        QueueDescriptionSchema,
        Type.Any({ description: 'The description of the queue.' }),
      ]),
    ),
    OutboundCallerConfig: Type.Optional(
      Type.Intersect([
        OutboundCallerConfigSchema,
        Type.Any({
          description: 'The outbound caller ID name, number, and outbound whisper flow.',
        }),
      ]),
    ),
    HoursOfOperationId: Type.Intersect([
      HoursOfOperationIdSchema,
      Type.Any({ description: 'The identifier for the hours of operation.' }),
    ]),
    MaxContacts: Type.Optional(
      Type.Intersect([
        QueueMaxContactsSchema,
        Type.Any({
          description:
            'The maximum number of contacts that can be in the queue before it is considered full.',
        }),
      ]),
    ),
    QuickConnectIds: Type.Optional(
      Type.Intersect([
        QuickConnectsListSchema,
        Type.Any({
          description: 'The quick connects available to agents who are working the queue.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateQueueRequest' },
)

export type CreateQueueRequest = Static<typeof CreateQueueRequestSchema>

export const CreateQuickConnectRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      QuickConnectNameSchema,
      Type.Any({ description: 'The name of the quick connect.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        QuickConnectDescriptionSchema,
        Type.Any({ description: 'The description of the quick connect.' }),
      ]),
    ),
    QuickConnectConfig: Type.Intersect([
      QuickConnectConfigSchema,
      Type.Any({ description: 'Configuration settings for the quick connect.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateQuickConnectRequest' },
)

export type CreateQuickConnectRequest = Static<typeof CreateQuickConnectRequestSchema>

export const CreateRoutingProfileRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      RoutingProfileNameSchema,
      Type.Any({
        description: 'The name of the routing profile. Must not be more than 127 characters.',
      }),
    ]),
    Description: Type.Intersect([
      RoutingProfileDescriptionSchema,
      Type.Any({
        description: 'Description of the routing profile. Must not be more than 250 characters.',
      }),
    ]),
    DefaultOutboundQueueId: Type.Intersect([
      QueueIdSchema,
      Type.Any({ description: 'The default outbound queue for the routing profile.' }),
    ]),
    QueueConfigs: Type.Optional(
      Type.Intersect([
        RoutingProfileQueueConfigListSchema,
        Type.Any({
          description:
            '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
        }),
      ]),
    ),
    MediaConcurrencies: Type.Intersect([
      MediaConcurrenciesSchema,
      Type.Any({
        description:
          'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRoutingProfileRequest' },
)

export type CreateRoutingProfileRequest = Static<typeof CreateRoutingProfileRequestSchema>

export const CreateRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      RuleNameSchema,
      Type.Any({ description: 'A unique name for the rule.' }),
    ]),
    TriggerEventSource: Type.Intersect([
      RuleTriggerEventSourceSchema,
      Type.Any({ description: 'The event source to trigger the rule.' }),
    ]),
    Function: Type.Intersect([
      RuleFunctionSchema,
      Type.Any({ description: 'The conditions of the rule.' }),
    ]),
    Actions: Type.Intersect([
      RuleActionsSchema,
      Type.Any({ description: 'A list of actions to be run when the rule is triggered.' }),
    ]),
    PublishStatus: Type.Intersect([
      RulePublishStatusSchema,
      Type.Any({ description: 'The publish status of the rule.' }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRuleRequest' },
)

export type CreateRuleRequest = Static<typeof CreateRuleRequestSchema>

export const CreateSecurityProfileNameSchema = Type.String({
  ref: 'CreateSecurityProfileName',
  pattern: '^[ a-zA-Z0-9_@-]+$',
  minLength: 1,
  maxLength: 127,
})

export type CreateSecurityProfileName = Static<typeof CreateSecurityProfileNameSchema>

export const CreateSecurityProfileRequestSchema = Type.Object(
  {
    SecurityProfileName: Type.Intersect([
      CreateSecurityProfileNameSchema,
      Type.Any({ description: 'The name of the security profile.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        SecurityProfileDescriptionSchema,
        Type.Any({ description: 'The description of the security profile.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionsListSchema,
        Type.Any({
          description:
            'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
    AllowedAccessControlTags: Type.Optional(
      Type.Intersect([
        AllowedAccessControlTagsSchema,
        Type.Any({
          description:
            'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
        }),
      ]),
    ),
    TagRestrictedResources: Type.Optional(
      Type.Intersect([
        TagRestrictedResourceListSchema,
        Type.Any({
          description:
            'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
        }),
      ]),
    ),
  },
  { ref: 'CreateSecurityProfileRequest' },
)

export type CreateSecurityProfileRequest = Static<typeof CreateSecurityProfileRequestSchema>

export const CreateTaskTemplateRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      TaskTemplateNameSchema,
      Type.Any({ description: 'The name of the task template.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        TaskTemplateDescriptionSchema,
        Type.Any({ description: 'The description of the task template.' }),
      ]),
    ),
    ContactFlowId: Type.Optional(
      Type.Intersect([
        ContactFlowIdSchema,
        Type.Any({
          description:
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
        }),
      ]),
    ),
    Constraints: Type.Optional(
      Type.Intersect([
        TaskTemplateConstraintsSchema,
        Type.Any({ description: 'Constraints that are applicable to the fields listed.' }),
      ]),
    ),
    Defaults: Type.Optional(
      Type.Intersect([
        TaskTemplateDefaultsSchema,
        Type.Any({
          description:
            'The default values for fields when a task is created by referencing this template.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskTemplateStatusSchema,
        Type.Any({
          description:
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
        }),
      ]),
    ),
    Fields: Type.Intersect([
      TaskTemplateFieldsSchema,
      Type.Any({ description: 'Fields that are part of the template.' }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTaskTemplateRequest' },
)

export type CreateTaskTemplateRequest = Static<typeof CreateTaskTemplateRequestSchema>

export const InstanceIdOrArnSchema = Type.String({
  ref: 'InstanceIdOrArn',
  pattern:
    '^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 1,
  maxLength: 250,
})

export type InstanceIdOrArn = Static<typeof InstanceIdOrArnSchema>

export const CreateTrafficDistributionGroupRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      Name128Schema,
      Type.Any({ description: 'The name for the traffic distribution group. ' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        Description250Schema,
        Type.Any({ description: 'A description for the traffic distribution group.' }),
      ]),
    ),
    InstanceId: Type.Intersect([
      InstanceIdOrArnSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance that has been replicated. You can find the <code>instanceId</code> in the ARN of the instance.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTrafficDistributionGroupRequest' },
)

export type CreateTrafficDistributionGroupRequest = Static<
  typeof CreateTrafficDistributionGroupRequestSchema
>

export const CreateUseCaseRequestSchema = Type.Object(
  {
    UseCaseType: Type.Intersect([
      UseCaseTypeSchema,
      Type.Any({
        description:
          'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUseCaseRequest' },
)

export type CreateUseCaseRequest = Static<typeof CreateUseCaseRequestSchema>

export const CreateUserHierarchyGroupRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      HierarchyGroupNameSchema,
      Type.Any({
        description: 'The name of the user hierarchy group. Must not be more than 100 characters.',
      }),
    ]),
    ParentGroupId: Type.Optional(
      Type.Intersect([
        HierarchyGroupIdSchema,
        Type.Any({
          description:
            'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserHierarchyGroupRequest' },
)

export type CreateUserHierarchyGroupRequest = Static<typeof CreateUserHierarchyGroupRequestSchema>

export const PasswordSchema = Type.String({
  ref: 'Password',
  pattern: '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d\\S]{8,64}$/',
})

export type Password = Static<typeof PasswordSchema>

export const CreateUserRequestSchema = Type.Object(
  {
    Username: Type.Intersect([
      AgentUsernameSchema,
      Type.Any({
        description:
          'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
      }),
    ]),
    Password: Type.Optional(
      Type.Intersect([
        PasswordSchema,
        Type.Any({
          description:
            'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
        }),
      ]),
    ),
    IdentityInfo: Type.Optional(
      Type.Intersect([
        UserIdentityInfoSchema,
        Type.Any({ description: 'The information about the identity of the user.' }),
      ]),
    ),
    PhoneConfig: Type.Intersect([
      UserPhoneConfigSchema,
      Type.Any({ description: 'The phone settings for the user.' }),
    ]),
    DirectoryUserId: Type.Optional(
      Type.Intersect([
        DirectoryUserIdSchema,
        Type.Any({
          description:
            '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
        }),
      ]),
    ),
    SecurityProfileIds: Type.Intersect([
      SecurityProfileIdsSchema,
      Type.Any({ description: 'The identifier of the security profile for the user.' }),
    ]),
    RoutingProfileId: Type.Intersect([
      RoutingProfileIdSchema,
      Type.Any({ description: 'The identifier of the routing profile for the user.' }),
    ]),
    HierarchyGroupId: Type.Optional(
      Type.Intersect([
        HierarchyGroupIdSchema,
        Type.Any({ description: 'The identifier of the hierarchy group for the user.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserRequest' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const CreateVocabularyRequestSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. If a create request is received more than once with same client token, subsequent requests return the previous response without creating a vocabulary again.',
        }),
      ]),
    ),
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({ description: 'A unique name of the custom vocabulary.' }),
    ]),
    LanguageCode: Type.Intersect([
      VocabularyLanguageCodeSchema,
      Type.Any({
        description:
          'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
      }),
    ]),
    Content: Type.Intersect([
      VocabularyContentSchema,
      Type.Any({
        description:
          'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. The size limit is 50KB. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVocabularyRequest' },
)

export type CreateVocabularyRequest = Static<typeof CreateVocabularyRequestSchema>

export const CurrentMetricSortCriteriaMaxOneSchema = Type.Array(CurrentMetricSortCriteriaSchema, {
  ref: 'CurrentMetricSortCriteriaMaxOne',
  minItems: 0,
  maxItems: 1,
})

export type CurrentMetricSortCriteriaMaxOne = Static<typeof CurrentMetricSortCriteriaMaxOneSchema>

export const CurrentMetricsSchema = Type.Array(CurrentMetricSchema, { ref: 'CurrentMetrics' })

export type CurrentMetrics = Static<typeof CurrentMetricsSchema>

export const DeleteContactFlowModuleRequestSchema = Type.Object(
  {},
  { ref: 'DeleteContactFlowModuleRequest' },
)

export type DeleteContactFlowModuleRequest = Static<typeof DeleteContactFlowModuleRequestSchema>

export const DeleteContactFlowRequestSchema = Type.Object({}, { ref: 'DeleteContactFlowRequest' })

export type DeleteContactFlowRequest = Static<typeof DeleteContactFlowRequestSchema>

export const DeleteHoursOfOperationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteHoursOfOperationRequest' },
)

export type DeleteHoursOfOperationRequest = Static<typeof DeleteHoursOfOperationRequestSchema>

export const DeleteInstanceRequestSchema = Type.Object({}, { ref: 'DeleteInstanceRequest' })

export type DeleteInstanceRequest = Static<typeof DeleteInstanceRequestSchema>

export const DeleteIntegrationAssociationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteIntegrationAssociationRequest' },
)

export type DeleteIntegrationAssociationRequest = Static<
  typeof DeleteIntegrationAssociationRequestSchema
>

export const DeleteQuickConnectRequestSchema = Type.Object({}, { ref: 'DeleteQuickConnectRequest' })

export type DeleteQuickConnectRequest = Static<typeof DeleteQuickConnectRequestSchema>

export const DeleteRuleRequestSchema = Type.Object({}, { ref: 'DeleteRuleRequest' })

export type DeleteRuleRequest = Static<typeof DeleteRuleRequestSchema>

export const DeleteSecurityProfileRequestSchema = Type.Object(
  {},
  { ref: 'DeleteSecurityProfileRequest' },
)

export type DeleteSecurityProfileRequest = Static<typeof DeleteSecurityProfileRequestSchema>

export const DeleteTaskTemplateRequestSchema = Type.Object({}, { ref: 'DeleteTaskTemplateRequest' })

export type DeleteTaskTemplateRequest = Static<typeof DeleteTaskTemplateRequestSchema>

export const TrafficDistributionGroupIdOrArnSchema = Type.String({
  ref: 'TrafficDistributionGroupIdOrArn',
  pattern:
    '^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
})

export type TrafficDistributionGroupIdOrArn = Static<typeof TrafficDistributionGroupIdOrArnSchema>

export const DeleteTrafficDistributionGroupRequestSchema = Type.Object(
  {},
  { ref: 'DeleteTrafficDistributionGroupRequest' },
)

export type DeleteTrafficDistributionGroupRequest = Static<
  typeof DeleteTrafficDistributionGroupRequestSchema
>

export const DeleteUseCaseRequestSchema = Type.Object({}, { ref: 'DeleteUseCaseRequest' })

export type DeleteUseCaseRequest = Static<typeof DeleteUseCaseRequestSchema>

export const DeleteUserHierarchyGroupRequestSchema = Type.Object(
  {},
  { ref: 'DeleteUserHierarchyGroupRequest' },
)

export type DeleteUserHierarchyGroupRequest = Static<typeof DeleteUserHierarchyGroupRequestSchema>

export const DeleteUserRequestSchema = Type.Object({}, { ref: 'DeleteUserRequest' })

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const DeleteVocabularyRequestSchema = Type.Object({}, { ref: 'DeleteVocabularyRequest' })

export type DeleteVocabularyRequest = Static<typeof DeleteVocabularyRequestSchema>

export const DescribeAgentStatusRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAgentStatusRequest' },
)

export type DescribeAgentStatusRequest = Static<typeof DescribeAgentStatusRequestSchema>

export const DescribeContactFlowModuleRequestSchema = Type.Object(
  {},
  { ref: 'DescribeContactFlowModuleRequest' },
)

export type DescribeContactFlowModuleRequest = Static<typeof DescribeContactFlowModuleRequestSchema>

export const DescribeContactFlowRequestSchema = Type.Object(
  {},
  { ref: 'DescribeContactFlowRequest' },
)

export type DescribeContactFlowRequest = Static<typeof DescribeContactFlowRequestSchema>

export const DescribeContactRequestSchema = Type.Object({}, { ref: 'DescribeContactRequest' })

export type DescribeContactRequest = Static<typeof DescribeContactRequestSchema>

export const DescribeHoursOfOperationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeHoursOfOperationRequest' },
)

export type DescribeHoursOfOperationRequest = Static<typeof DescribeHoursOfOperationRequestSchema>

export const DescribeInstanceAttributeRequestSchema = Type.Object(
  {},
  { ref: 'DescribeInstanceAttributeRequest' },
)

export type DescribeInstanceAttributeRequest = Static<typeof DescribeInstanceAttributeRequestSchema>

export const DescribeInstanceRequestSchema = Type.Object({}, { ref: 'DescribeInstanceRequest' })

export type DescribeInstanceRequest = Static<typeof DescribeInstanceRequestSchema>

export const DescribeInstanceStorageConfigRequestSchema = Type.Object(
  {},
  { ref: 'DescribeInstanceStorageConfigRequest' },
)

export type DescribeInstanceStorageConfigRequest = Static<
  typeof DescribeInstanceStorageConfigRequestSchema
>

export const DescribePhoneNumberRequestSchema = Type.Object(
  {},
  { ref: 'DescribePhoneNumberRequest' },
)

export type DescribePhoneNumberRequest = Static<typeof DescribePhoneNumberRequestSchema>

export const DescribeQueueRequestSchema = Type.Object({}, { ref: 'DescribeQueueRequest' })

export type DescribeQueueRequest = Static<typeof DescribeQueueRequestSchema>

export const DescribeQuickConnectRequestSchema = Type.Object(
  {},
  { ref: 'DescribeQuickConnectRequest' },
)

export type DescribeQuickConnectRequest = Static<typeof DescribeQuickConnectRequestSchema>

export const DescribeRoutingProfileRequestSchema = Type.Object(
  {},
  { ref: 'DescribeRoutingProfileRequest' },
)

export type DescribeRoutingProfileRequest = Static<typeof DescribeRoutingProfileRequestSchema>

export const DescribeRuleRequestSchema = Type.Object({}, { ref: 'DescribeRuleRequest' })

export type DescribeRuleRequest = Static<typeof DescribeRuleRequestSchema>

export const DescribeSecurityProfileRequestSchema = Type.Object(
  {},
  { ref: 'DescribeSecurityProfileRequest' },
)

export type DescribeSecurityProfileRequest = Static<typeof DescribeSecurityProfileRequestSchema>

export const DescribeTrafficDistributionGroupRequestSchema = Type.Object(
  {},
  { ref: 'DescribeTrafficDistributionGroupRequest' },
)

export type DescribeTrafficDistributionGroupRequest = Static<
  typeof DescribeTrafficDistributionGroupRequestSchema
>

export const DescribeUserHierarchyGroupRequestSchema = Type.Object(
  {},
  { ref: 'DescribeUserHierarchyGroupRequest' },
)

export type DescribeUserHierarchyGroupRequest = Static<
  typeof DescribeUserHierarchyGroupRequestSchema
>

export const DescribeUserHierarchyStructureRequestSchema = Type.Object(
  {},
  { ref: 'DescribeUserHierarchyStructureRequest' },
)

export type DescribeUserHierarchyStructureRequest = Static<
  typeof DescribeUserHierarchyStructureRequestSchema
>

export const DescribeUserRequestSchema = Type.Object({}, { ref: 'DescribeUserRequest' })

export type DescribeUserRequest = Static<typeof DescribeUserRequestSchema>

export const DescribeVocabularyRequestSchema = Type.Object({}, { ref: 'DescribeVocabularyRequest' })

export type DescribeVocabularyRequest = Static<typeof DescribeVocabularyRequestSchema>

export const DimensionsV2KeySchema = Type.String({ ref: 'DimensionsV2Key' })

export type DimensionsV2Key = Static<typeof DimensionsV2KeySchema>

export const DisassociateApprovedOriginRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateApprovedOriginRequest' },
)

export type DisassociateApprovedOriginRequest = Static<
  typeof DisassociateApprovedOriginRequestSchema
>

export const DisassociateBotRequestSchema = Type.Object(
  {
    LexBot: Type.Optional(LexBotSchema),
    LexV2Bot: Type.Optional(
      Type.Intersect([
        LexV2BotSchema,
        Type.Any({ description: 'The Amazon Lex V2 bot to disassociate from the instance.' }),
      ]),
    ),
  },
  { ref: 'DisassociateBotRequest' },
)

export type DisassociateBotRequest = Static<typeof DisassociateBotRequestSchema>

export const DisassociateInstanceStorageConfigRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateInstanceStorageConfigRequest' },
)

export type DisassociateInstanceStorageConfigRequest = Static<
  typeof DisassociateInstanceStorageConfigRequestSchema
>

export const DisassociateLambdaFunctionRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateLambdaFunctionRequest' },
)

export type DisassociateLambdaFunctionRequest = Static<
  typeof DisassociateLambdaFunctionRequestSchema
>

export const DisassociateLexBotRequestSchema = Type.Object({}, { ref: 'DisassociateLexBotRequest' })

export type DisassociateLexBotRequest = Static<typeof DisassociateLexBotRequestSchema>

export const DisassociatePhoneNumberContactFlowRequestSchema = Type.Object(
  {},
  { ref: 'DisassociatePhoneNumberContactFlowRequest' },
)

export type DisassociatePhoneNumberContactFlowRequest = Static<
  typeof DisassociatePhoneNumberContactFlowRequestSchema
>

export const DisassociateQueueQuickConnectsRequestSchema = Type.Object(
  {
    QuickConnectIds: Type.Intersect([
      QuickConnectsListSchema,
      Type.Any({ description: 'The quick connects to disassociate from the queue.' }),
    ]),
  },
  { ref: 'DisassociateQueueQuickConnectsRequest' },
)

export type DisassociateQueueQuickConnectsRequest = Static<
  typeof DisassociateQueueQuickConnectsRequestSchema
>

export const RoutingProfileQueueReferenceListSchema = Type.Array(
  RoutingProfileQueueReferenceSchema,
  { ref: 'RoutingProfileQueueReferenceList' },
)

export type RoutingProfileQueueReferenceList = Static<typeof RoutingProfileQueueReferenceListSchema>

export const DisassociateRoutingProfileQueuesRequestSchema = Type.Object(
  {
    QueueReferences: Type.Intersect([
      RoutingProfileQueueReferenceListSchema,
      Type.Any({ description: 'The queues to disassociate from this routing profile.' }),
    ]),
  },
  { ref: 'DisassociateRoutingProfileQueuesRequest' },
)

export type DisassociateRoutingProfileQueuesRequest = Static<
  typeof DisassociateRoutingProfileQueuesRequestSchema
>

export const DisassociateSecurityKeyRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateSecurityKeyRequest' },
)

export type DisassociateSecurityKeyRequest = Static<typeof DisassociateSecurityKeyRequestSchema>

export const DismissUserContactRequestSchema = Type.Object(
  {
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({ description: 'The identifier of the contact.' }),
    ]),
  },
  { ref: 'DismissUserContactRequest' },
)

export type DismissUserContactRequest = Static<typeof DismissUserContactRequestSchema>

export const FiltersSchema = Type.Object(
  {
    Queues: Type.Optional(
      Type.Intersect([
        QueuesSchema,
        Type.Any({
          description:
            'The queues to use to filter the metrics. You should specify at least one queue, and can specify up to 100 queues per request. The <code>GetCurrentMetricsData</code> API in particular requires a queue when you include a <code>Filter</code> in your request. ',
        }),
      ]),
    ),
    Channels: Type.Optional(
      Type.Intersect([
        ChannelsSchema,
        Type.Any({ description: 'The channel to use to filter the metrics.' }),
      ]),
    ),
    RoutingProfiles: Type.Optional(
      Type.Intersect([
        RoutingProfilesSchema,
        Type.Any({ description: 'A list of up to 100 routing profile IDs or ARNs.' }),
      ]),
    ),
  },
  { ref: 'Filters', description: 'Contains the filter to apply when retrieving metrics.' },
)

export type Filters = Static<typeof FiltersSchema>

export const FiltersV2ListSchema = Type.Array(FilterV2Schema, {
  ref: 'FiltersV2List',
  minItems: 1,
  maxItems: 5,
})

export type FiltersV2List = Static<typeof FiltersV2ListSchema>

export const GetContactAttributesRequestSchema = Type.Object(
  {},
  { ref: 'GetContactAttributesRequest' },
)

export type GetContactAttributesRequest = Static<typeof GetContactAttributesRequestSchema>

export const GroupingsSchema = Type.Array(GroupingSchema, { ref: 'Groupings', maxItems: 2 })

export type Groupings = Static<typeof GroupingsSchema>

export const MaxResult100Schema = Type.Integer({ ref: 'MaxResult100', minimum: 1, maximum: 100 })

export type MaxResult100 = Static<typeof MaxResult100Schema>

export const GetCurrentMetricDataRequestSchema = Type.Object(
  {
    Filters: Type.Intersect([
      FiltersSchema,
      Type.Any({
        description:
          '<p>The filters to apply to returned metrics. You can filter up to the following limits:</p> <ul> <li> <p>Queues: 100</p> </li> <li> <p>Routing profiles: 100</p> </li> <li> <p>Channels: 3 (VOICE, CHAT, and TASK channels are supported.)</p> </li> </ul> <p>Metric data is retrieved only for the resources associated with the queues or routing profiles, and by any channels included in the filter. (You cannot filter by both queue AND routing profile.) You can include both resource IDs and resource ARNs in the same request. </p> <p>Currently tagging is only supported on the resources that are passed in the filter.</p>',
      }),
    ]),
    Groupings: Type.Optional(
      Type.Intersect([
        GroupingsSchema,
        Type.Any({
          description:
            '<p>The grouping applied to the metrics returned. For example, when grouped by <code>QUEUE</code>, the metrics returned apply to each queue rather than aggregated for all queues. </p> <ul> <li> <p>If you group by <code>CHANNEL</code>, you should include a Channels filter. VOICE, CHAT, and TASK channels are supported.</p> </li> <li> <p>If you group by <code>ROUTING_PROFILE</code>, you must include either a queue or routing profile filter. In addition, a routing profile filter is required for metrics <code>CONTACTS_SCHEDULED</code>, <code>CONTACTS_IN_QUEUE</code>, and <code> OLDEST_CONTACT_AGE</code>.</p> </li> <li> <p>If no <code>Grouping</code> is included in the request, a summary of metrics is returned.</p> </li> </ul>',
        }),
      ]),
    ),
    CurrentMetrics: Type.Intersect([
      CurrentMetricsSchema,
      Type.Any({
        description:
          '<p>The metrics to retrieve. Specify the name and unit for each metric. The following metrics are available. For a description of all the metrics, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <dl> <dt>AGENTS_AFTER_CONTACT_WORK</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#aftercallwork-real-time">ACW</a> </p> </dd> <dt>AGENTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#available-real-time">Available</a> </p> </dd> <dt>AGENTS_ERROR</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#error-real-time">Error</a> </p> </dd> <dt>AGENTS_NON_PRODUCTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#non-productive-time-real-time">NPT (Non-Productive Time)</a> </p> </dd> <dt>AGENTS_ON_CALL</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ON_CONTACT</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ONLINE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#online-real-time">Online</a> </p> </dd> <dt>AGENTS_STAFFED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#staffed-real-time">Staffed</a> </p> </dd> <dt>CONTACTS_IN_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#in-queue-real-time">In queue</a> </p> </dd> <dt>CONTACTS_SCHEDULED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#scheduled-real-time">Scheduled</a> </p> </dd> <dt>OLDEST_CONTACT_AGE</dt> <dd> <p>Unit: SECONDS</p> <p>When you use groupings, Unit says SECONDS and the Value is returned in SECONDS. </p> <p>When you do not use groupings, Unit says SECONDS but the Value is returned in MILLISECONDS. For example, if you get a response like this:</p> <p> <code>{ "Metric": { "Name": "OLDEST_CONTACT_AGE", "Unit": "SECONDS" }, "Value": 24113.0 </code>}</p> <p>The actual OLDEST_CONTACT_AGE is 24 seconds.</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#oldest-real-time">Oldest</a> </p> </dd> <dt>SLOTS_ACTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#active-real-time">Active</a> </p> </dd> <dt>SLOTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#availability-real-time">Availability</a> </p> </dd> </dl>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
    SortCriteria: Type.Optional(
      Type.Intersect([
        CurrentMetricSortCriteriaMaxOneSchema,
        Type.Any({
          description:
            '<p>The way to sort the resulting response based on metrics. You can enter one sort criteria. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.</p> <p>Note the following:</p> <ul> <li> <p>Sorting on <code>SLOTS_ACTIVE</code> and <code>SLOTS_AVAILABLE</code> is not supported.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetCurrentMetricDataRequest' },
)

export type GetCurrentMetricDataRequest = Static<typeof GetCurrentMetricDataRequestSchema>

export const UserDataFiltersSchema = Type.Object(
  {
    Queues: Type.Optional(
      Type.Intersect([
        QueuesSchema,
        Type.Any({ description: 'A list of up to 100 queues or ARNs.' }),
      ]),
    ),
    ContactFilter: Type.Optional(
      Type.Intersect([
        ContactFilterSchema,
        Type.Any({
          description:
            'A filter for the user data based on the contact information that is associated to the user. It contains a list of contact states. ',
        }),
      ]),
    ),
    RoutingProfiles: Type.Optional(
      Type.Intersect([
        RoutingProfilesSchema,
        Type.Any({ description: 'A list of up to 100 routing profile IDs or ARNs.' }),
      ]),
    ),
    Agents: Type.Optional(
      Type.Intersect([
        AgentsMinOneMaxHundredSchema,
        Type.Any({ description: 'A list of up to 100 agent IDs or ARNs.' }),
      ]),
    ),
    UserHierarchyGroups: Type.Optional(
      Type.Intersect([
        UserDataHierarchyGroupsSchema,
        Type.Any({ description: 'A UserHierarchyGroup ID or ARN.' }),
      ]),
    ),
  },
  { ref: 'UserDataFilters', description: 'A filter for the user data.' },
)

export type UserDataFilters = Static<typeof UserDataFiltersSchema>

export const GetCurrentUserDataRequestSchema = Type.Object(
  {
    Filters: Type.Intersect([
      UserDataFiltersSchema,
      Type.Any({
        description:
          '<p>The filters to apply to returned user data. You can filter up to the following limits:</p> <ul> <li> <p>Queues: 100</p> </li> <li> <p>Routing profiles: 100</p> </li> <li> <p>Agents: 100</p> </li> <li> <p>Contact states: 9</p> </li> <li> <p>User hierarchy groups: 1</p> </li> </ul> <p> The user data is retrieved for only the specified values/resources in the filter. A maximum of one filter can be passed from queues, routing profiles, agents, and user hierarchy groups. </p> <p>Currently tagging is only supported on the resources that are passed in the filter.</p>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
  },
  { ref: 'GetCurrentUserDataRequest' },
)

export type GetCurrentUserDataRequest = Static<typeof GetCurrentUserDataRequestSchema>

export const GetFederationTokenRequestSchema = Type.Object({}, { ref: 'GetFederationTokenRequest' })

export type GetFederationTokenRequest = Static<typeof GetFederationTokenRequestSchema>

export const HistoricalMetricsSchema = Type.Array(HistoricalMetricSchema, {
  ref: 'HistoricalMetrics',
})

export type HistoricalMetrics = Static<typeof HistoricalMetricsSchema>

export const GetMetricDataRequestSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      Timestamp2Schema,
      Type.Any({
        description:
          '<p>The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be specified using a multiple of 5 minutes, such as 10:05, 10:10, 10:15.</p> <p>The start time cannot be earlier than 24 hours before the time of the request. Historical metrics are available only for 24 hours.</p>',
      }),
    ]),
    EndTime: Type.Intersect([
      Timestamp2Schema,
      Type.Any({
        description:
          '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be specified using an interval of 5 minutes, such as 11:00, 11:05, 11:10, and must be later than the start time timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
      }),
    ]),
    Filters: Type.Intersect([
      FiltersSchema,
      Type.Any({
        description:
          '<p>The queues, up to 100, or channels, to use to filter the metrics returned. Metric data is retrieved only for the resources associated with the queues or channels included in the filter. You can include both queue IDs and queue ARNs in the same request. VOICE, CHAT, and TASK channels are supported.</p> <note> <p>To filter by <code>Queues</code>, enter the queue ID/ARN, not the name of the queue.</p> </note>',
      }),
    ]),
    Groupings: Type.Optional(
      Type.Intersect([
        GroupingsSchema,
        Type.Any({
          description:
            '<p>The grouping applied to the metrics returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values returned apply to the metrics for each queue rather than aggregated for all queues.</p> <p>If no grouping is specified, a summary of metrics for all queues is returned.</p>',
        }),
      ]),
    ),
    HistoricalMetrics: Type.Intersect([
      HistoricalMetricsSchema,
      Type.Any({
        description:
          '<p>The metrics to retrieve. Specify the name, unit, and statistic for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <note> <p>This API does not support a contacts incoming metric (there\'s no CONTACTS_INCOMING metric missing from the documented list). </p> </note> <dl> <dt>ABANDON_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>API_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CALLBACK_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_AGENT_HUNG_UP_FIRST</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_CONSULTED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_INCOMING</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_OUTBOUND</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_MISSED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>HANDLE_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>OCCUPANCY</dt> <dd> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> </dd> <dt>QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>QUEUED_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: MAX</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> </dl>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
  },
  { ref: 'GetMetricDataRequest' },
)

export type GetMetricDataRequest = Static<typeof GetMetricDataRequestSchema>

export const GroupingsV2Schema = Type.Array(GroupingV2Schema, { ref: 'GroupingsV2', maxItems: 2 })

export type GroupingsV2 = Static<typeof GroupingsV2Schema>

export const MetricsV2Schema = Type.Array(MetricV2Schema, { ref: 'MetricsV2' })

export type MetricsV2 = Static<typeof MetricsV2Schema>

export const GetMetricDataV2RequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource. This includes the <code>instanceId</code> an Amazon Connect instance.',
      }),
    ]),
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be before the end time timestamp. The time range between the start and end time must be less than 24 hours. The start time cannot be earlier than 14 days before the time of the request. Historical metrics are available for 14 days.',
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be later than the start time timestamp. It cannot be later than the current timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
      }),
    ]),
    Filters: Type.Intersect([
      FiltersV2ListSchema,
      Type.Any({
        description:
          '<p>The filters to apply to returned metrics. You can filter on the following resources:</p> <ul> <li> <p>Queues</p> </li> <li> <p>Routing profiles</p> </li> <li> <p>Agents</p> </li> <li> <p>Channels</p> </li> <li> <p>User hierarchy groups</p> </li> </ul> <p>At least one filter must be passed from queues, routing profiles, agents, or user hierarchy groups.</p> <p>To filter by phone number, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-historical-metrics-report.html">Create a historical metrics report</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <p>Note the following limits:</p> <ul> <li> <p> <b>Filter keys</b>: A maximum of 5 filter keys are supported in a single request. Valid filter keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p> </li> <li> <p> <b>Filter values</b>: A maximum of 100 filter values are supported in a single request. For example, a <code>GetMetricDataV2</code> request can filter by 50 queues, 35 agents, and 15 routing profiles for a total of 100 filter values. <code>VOICE</code>, <code>CHAT</code>, and <code>TASK</code> are valid <code>filterValue</code> for the <code>CHANNEL</code> filter key.</p> </li> </ul>',
      }),
    ]),
    Groupings: Type.Optional(
      Type.Intersect([
        GroupingsV2Schema,
        Type.Any({
          description:
            '<p>The grouping applied to the metrics that are returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values that are returned apply to the metrics for each queue. They are not aggregated for all queues.</p> <p>If no grouping is specified, a summary of all metrics is returned.</p> <p>Valid grouping keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p>',
        }),
      ]),
    ),
    Metrics: Type.Intersect([
      MetricsV2Schema,
      Type.Any({
        description:
          '<p>The metrics to retrieve. Specify the name, groupings, and filters for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical metrics definitions</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <dl> <dt>AGENT_ADHERENT_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_NON_RESPONSE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_OCCUPANCY</dt> <dd> <p>Unit: Percentage</p> <p>Valid groupings and filters: Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_SCHEDULE_ADHERENCE</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AGENT_SCHEDULED_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_ABANDON_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AGENT_CONNECTING_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>. For now, this metric only supports the following as <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HANDLE_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>AVG_QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_CREATED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_BY_AGENT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>MAX_QUEUED_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ANSWERED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ABANDONED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_DISCONNECTED </dt> <dd> <p>Valid metric filter key: <code>DISCONNECT_REASON</code> </p> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>SUM_RETRY_CALLBACK_ATTEMPTS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> </dl>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
  },
  { ref: 'GetMetricDataV2Request' },
)

export type GetMetricDataV2Request = Static<typeof GetMetricDataV2RequestSchema>

export const SnapshotVersionSchema = Type.String({ ref: 'SnapshotVersion' })

export type SnapshotVersion = Static<typeof SnapshotVersionSchema>

export const GetTaskTemplateRequestSchema = Type.Object({}, { ref: 'GetTaskTemplateRequest' })

export type GetTaskTemplateRequest = Static<typeof GetTaskTemplateRequestSchema>

export const GetTrafficDistributionRequestSchema = Type.Object(
  {},
  { ref: 'GetTrafficDistributionRequest' },
)

export type GetTrafficDistributionRequest = Static<typeof GetTrafficDistributionRequestSchema>

export const HierarchyStructureUpdateSchema = Type.Object(
  {
    LevelOne: Type.Optional(
      Type.Intersect([
        HierarchyLevelUpdateSchema,
        Type.Any({ description: 'The update for level one.' }),
      ]),
    ),
    LevelTwo: Type.Optional(
      Type.Intersect([
        HierarchyLevelUpdateSchema,
        Type.Any({ description: 'The update for level two.' }),
      ]),
    ),
    LevelThree: Type.Optional(
      Type.Intersect([
        HierarchyLevelUpdateSchema,
        Type.Any({ description: 'The update for level three.' }),
      ]),
    ),
    LevelFour: Type.Optional(
      Type.Intersect([
        HierarchyLevelUpdateSchema,
        Type.Any({ description: 'The update for level four.' }),
      ]),
    ),
    LevelFive: Type.Optional(
      Type.Intersect([
        HierarchyLevelUpdateSchema,
        Type.Any({ description: 'The update for level five.' }),
      ]),
    ),
  },
  {
    ref: 'HierarchyStructureUpdate',
    description: 'Contains information about the level hierarchy to update.',
  },
)

export type HierarchyStructureUpdate = Static<typeof HierarchyStructureUpdateSchema>

export const LexVersionSchema = Type.Union([Type.Literal('V1'), Type.Literal('V2')], {
  ref: 'LexVersion',
})

export type LexVersion = Static<typeof LexVersionSchema>

export const MaxResult1000Schema = Type.Integer({ ref: 'MaxResult1000', minimum: 1, maximum: 1000 })

export type MaxResult1000 = Static<typeof MaxResult1000Schema>

export const ListAgentStatusRequestSchema = Type.Object({}, { ref: 'ListAgentStatusRequest' })

export type ListAgentStatusRequest = Static<typeof ListAgentStatusRequestSchema>

export const MaxResult25Schema = Type.Integer({ ref: 'MaxResult25', minimum: 1, maximum: 25 })

export type MaxResult25 = Static<typeof MaxResult25Schema>

export const ListApprovedOriginsRequestSchema = Type.Object(
  {},
  { ref: 'ListApprovedOriginsRequest' },
)

export type ListApprovedOriginsRequest = Static<typeof ListApprovedOriginsRequestSchema>

export const ListBotsRequestSchema = Type.Object({}, { ref: 'ListBotsRequest' })

export type ListBotsRequest = Static<typeof ListBotsRequestSchema>

export const ListContactFlowModulesRequestSchema = Type.Object(
  {},
  { ref: 'ListContactFlowModulesRequest' },
)

export type ListContactFlowModulesRequest = Static<typeof ListContactFlowModulesRequestSchema>

export const ListContactFlowsRequestSchema = Type.Object({}, { ref: 'ListContactFlowsRequest' })

export type ListContactFlowsRequest = Static<typeof ListContactFlowsRequestSchema>

export const ReferenceTypesSchema = Type.Array(ReferenceTypeSchema, {
  ref: 'ReferenceTypes',
  maxItems: 6,
})

export type ReferenceTypes = Static<typeof ReferenceTypesSchema>

export const ListContactReferencesRequestSchema = Type.Object(
  {},
  { ref: 'ListContactReferencesRequest' },
)

export type ListContactReferencesRequest = Static<typeof ListContactReferencesRequestSchema>

export const ListDefaultVocabulariesRequestSchema = Type.Object(
  {
    LanguageCode: Type.Optional(
      Type.Intersect([
        VocabularyLanguageCodeSchema,
        Type.Any({
          description:
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        VocabularyNextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDefaultVocabulariesRequest' },
)

export type ListDefaultVocabulariesRequest = Static<typeof ListDefaultVocabulariesRequestSchema>

export const ListHoursOfOperationsRequestSchema = Type.Object(
  {},
  { ref: 'ListHoursOfOperationsRequest' },
)

export type ListHoursOfOperationsRequest = Static<typeof ListHoursOfOperationsRequestSchema>

export const MaxResult7Schema = Type.Integer({ ref: 'MaxResult7', minimum: 1, maximum: 7 })

export type MaxResult7 = Static<typeof MaxResult7Schema>

export const ListInstanceAttributesRequestSchema = Type.Object(
  {},
  { ref: 'ListInstanceAttributesRequest' },
)

export type ListInstanceAttributesRequest = Static<typeof ListInstanceAttributesRequestSchema>

export const MaxResult10Schema = Type.Integer({ ref: 'MaxResult10', minimum: 1, maximum: 10 })

export type MaxResult10 = Static<typeof MaxResult10Schema>

export const ListInstanceStorageConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListInstanceStorageConfigsRequest' },
)

export type ListInstanceStorageConfigsRequest = Static<
  typeof ListInstanceStorageConfigsRequestSchema
>

export const ListInstancesRequestSchema = Type.Object({}, { ref: 'ListInstancesRequest' })

export type ListInstancesRequest = Static<typeof ListInstancesRequestSchema>

export const ListIntegrationAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'ListIntegrationAssociationsRequest' },
)

export type ListIntegrationAssociationsRequest = Static<
  typeof ListIntegrationAssociationsRequestSchema
>

export const ListLambdaFunctionsRequestSchema = Type.Object(
  {},
  { ref: 'ListLambdaFunctionsRequest' },
)

export type ListLambdaFunctionsRequest = Static<typeof ListLambdaFunctionsRequestSchema>

export const ListLexBotsRequestSchema = Type.Object({}, { ref: 'ListLexBotsRequest' })

export type ListLexBotsRequest = Static<typeof ListLexBotsRequestSchema>

export const PhoneNumberTypesSchema = Type.Array(PhoneNumberTypeSchema, {
  ref: 'PhoneNumberTypes',
  maxItems: 2,
})

export type PhoneNumberTypes = Static<typeof PhoneNumberTypesSchema>

export const PhoneNumberCountryCodesSchema = Type.Array(PhoneNumberCountryCodeSchema, {
  ref: 'PhoneNumberCountryCodes',
  maxItems: 10,
})

export type PhoneNumberCountryCodes = Static<typeof PhoneNumberCountryCodesSchema>

export const ListPhoneNumbersRequestSchema = Type.Object({}, { ref: 'ListPhoneNumbersRequest' })

export type ListPhoneNumbersRequest = Static<typeof ListPhoneNumbersRequestSchema>

export const PhoneNumberPrefixSchema = Type.String({
  ref: 'PhoneNumberPrefix',
  pattern: '\\\\+?[0-9]{1,11}',
})

export type PhoneNumberPrefix = Static<typeof PhoneNumberPrefixSchema>

export const ListPhoneNumbersV2RequestSchema = Type.Object(
  {
    TargetArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to. If <code>TargetArn</code> input is not provided, this API lists numbers claimed to all the Amazon Connect instances belonging to your account in the same Amazon Web Services Region as the request.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult1000Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        LargeNextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
    PhoneNumberCountryCodes: Type.Optional(
      Type.Intersect([
        PhoneNumberCountryCodesSchema,
        Type.Any({ description: 'The ISO country code.' }),
      ]),
    ),
    PhoneNumberTypes: Type.Optional(
      Type.Intersect([
        PhoneNumberTypesSchema,
        Type.Any({ description: 'The type of phone number.' }),
      ]),
    ),
    PhoneNumberPrefix: Type.Optional(
      Type.Intersect([
        PhoneNumberPrefixSchema,
        Type.Any({
          description:
            'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
        }),
      ]),
    ),
  },
  { ref: 'ListPhoneNumbersV2Request' },
)

export type ListPhoneNumbersV2Request = Static<typeof ListPhoneNumbersV2RequestSchema>

export const ListPromptsRequestSchema = Type.Object({}, { ref: 'ListPromptsRequest' })

export type ListPromptsRequest = Static<typeof ListPromptsRequestSchema>

export const ListQueueQuickConnectsRequestSchema = Type.Object(
  {},
  { ref: 'ListQueueQuickConnectsRequest' },
)

export type ListQueueQuickConnectsRequest = Static<typeof ListQueueQuickConnectsRequestSchema>

export const QueueTypesSchema = Type.Array(QueueTypeSchema, { ref: 'QueueTypes', maxItems: 2 })

export type QueueTypes = Static<typeof QueueTypesSchema>

export const ListQueuesRequestSchema = Type.Object({}, { ref: 'ListQueuesRequest' })

export type ListQueuesRequest = Static<typeof ListQueuesRequestSchema>

export const QuickConnectTypesSchema = Type.Array(QuickConnectTypeSchema, {
  ref: 'QuickConnectTypes',
  maxItems: 3,
})

export type QuickConnectTypes = Static<typeof QuickConnectTypesSchema>

export const ListQuickConnectsRequestSchema = Type.Object({}, { ref: 'ListQuickConnectsRequest' })

export type ListQuickConnectsRequest = Static<typeof ListQuickConnectsRequestSchema>

export const ListRoutingProfileQueuesRequestSchema = Type.Object(
  {},
  { ref: 'ListRoutingProfileQueuesRequest' },
)

export type ListRoutingProfileQueuesRequest = Static<typeof ListRoutingProfileQueuesRequestSchema>

export const ListRoutingProfilesRequestSchema = Type.Object(
  {},
  { ref: 'ListRoutingProfilesRequest' },
)

export type ListRoutingProfilesRequest = Static<typeof ListRoutingProfilesRequestSchema>

export const MaxResult200Schema = Type.Integer({ ref: 'MaxResult200', minimum: 1, maximum: 200 })

export type MaxResult200 = Static<typeof MaxResult200Schema>

export const ListRulesRequestSchema = Type.Object({}, { ref: 'ListRulesRequest' })

export type ListRulesRequest = Static<typeof ListRulesRequestSchema>

export const MaxResult2Schema = Type.Integer({ ref: 'MaxResult2', minimum: 1, maximum: 2 })

export type MaxResult2 = Static<typeof MaxResult2Schema>

export const ListSecurityKeysRequestSchema = Type.Object({}, { ref: 'ListSecurityKeysRequest' })

export type ListSecurityKeysRequest = Static<typeof ListSecurityKeysRequestSchema>

export const ListSecurityProfilePermissionsRequestSchema = Type.Object(
  {},
  { ref: 'ListSecurityProfilePermissionsRequest' },
)

export type ListSecurityProfilePermissionsRequest = Static<
  typeof ListSecurityProfilePermissionsRequestSchema
>

export const ListSecurityProfilesRequestSchema = Type.Object(
  {},
  { ref: 'ListSecurityProfilesRequest' },
)

export type ListSecurityProfilesRequest = Static<typeof ListSecurityProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTaskTemplatesRequestSchema = Type.Object({}, { ref: 'ListTaskTemplatesRequest' })

export type ListTaskTemplatesRequest = Static<typeof ListTaskTemplatesRequestSchema>

export const ListTrafficDistributionGroupsRequestSchema = Type.Object(
  {},
  { ref: 'ListTrafficDistributionGroupsRequest' },
)

export type ListTrafficDistributionGroupsRequest = Static<
  typeof ListTrafficDistributionGroupsRequestSchema
>

export const ListUseCasesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListUseCasesRequest',
    description:
      'Provides summary information about the use cases for the specified integration association.',
  },
)

export type ListUseCasesRequest = Static<typeof ListUseCasesRequestSchema>

export const ListUserHierarchyGroupsRequestSchema = Type.Object(
  {},
  { ref: 'ListUserHierarchyGroupsRequest' },
)

export type ListUserHierarchyGroupsRequest = Static<typeof ListUserHierarchyGroupsRequestSchema>

export const ListUsersRequestSchema = Type.Object({}, { ref: 'ListUsersRequest' })

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const MonitorContactRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({ description: 'The identifier of the contact.' }),
    ]),
    UserId: Type.Intersect([
      AgentResourceIdSchema,
      Type.Any({ description: 'The identifier of the user account.' }),
    ]),
    AllowedMonitorCapabilities: Type.Optional(
      Type.Intersect([
        AllowedMonitorCapabilitiesSchema,
        Type.Any({
          description:
            'Specify which monitoring actions the user is allowed to take. For example, whether the user is allowed to escalate from silent monitoring to barge.',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'MonitorContactRequest' },
)

export type MonitorContactRequest = Static<typeof MonitorContactRequestSchema>

export const ParticipantDetailsSchema = Type.Object(
  {
    DisplayName: Type.Intersect([
      DisplayNameSchema,
      Type.Any({ description: 'Display name of the participant.' }),
    ]),
  },
  { ref: 'ParticipantDetails', description: "The customer's details." },
)

export type ParticipantDetails = Static<typeof ParticipantDetailsSchema>

export const PersistentChatSchema = Type.Object(
  {
    RehydrationType: Type.Optional(
      Type.Intersect([
        RehydrationTypeSchema,
        Type.Any({
          description:
            '<p>The contactId that is used for rehydration depends on the rehydration type. RehydrationType is required for persistent chat. </p> <ul> <li> <p> <code>ENTIRE_PAST_SESSION</code>: Rehydrates a chat from the most recently terminated past chat contact of the specified past ended chat session. To use this type, provide the <code>initialContactId</code> of the past ended chat session in the <code>sourceContactId</code> field. In this type, Amazon Connect determines the most recent chat contact on the specified chat session that has ended, and uses it to start a persistent chat. </p> </li> <li> <p> <code>FROM_SEGMENT</code>: Rehydrates a chat from the past chat contact that is specified in the <code>sourceContactId</code> field. </p> </li> </ul> <p>The actual contactId used for rehydration is provided in the response of this API. </p>',
        }),
      ]),
    ),
    SourceContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description: 'The contactId from which a persistent chat session must be started.',
        }),
      ]),
    ),
  },
  {
    ref: 'PersistentChat',
    description:
      'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
  },
)

export type PersistentChat = Static<typeof PersistentChatSchema>

export const PutUserStatusRequestSchema = Type.Object(
  {
    AgentStatusId: Type.Intersect([
      AgentStatusIdSchema,
      Type.Any({ description: 'The identifier of the agent status.' }),
    ]),
  },
  { ref: 'PutUserStatusRequest' },
)

export type PutUserStatusRequest = Static<typeof PutUserStatusRequestSchema>

export const QueueSearchFilterSchema = Type.Object(
  { TagFilter: Type.Optional(ControlPlaneTagFilterSchema) },
  { ref: 'QueueSearchFilter', description: 'Filters to be applied to search results.' },
)

export type QueueSearchFilter = Static<typeof QueueSearchFilterSchema>

export const ReleasePhoneNumberRequestSchema = Type.Object({}, { ref: 'ReleasePhoneNumberRequest' })

export type ReleasePhoneNumberRequest = Static<typeof ReleasePhoneNumberRequestSchema>

export const ReplicateInstanceRequestSchema = Type.Object(
  {
    ReplicaRegion: Type.Intersect([
      AwsRegionSchema,
      Type.Any({
        description:
          'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
    ReplicaAlias: Type.Intersect([
      DirectoryAliasSchema,
      Type.Any({
        description:
          'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
      }),
    ]),
  },
  { ref: 'ReplicateInstanceRequest' },
)

export type ReplicateInstanceRequest = Static<typeof ReplicateInstanceRequestSchema>

export const ResumeContactRecordingRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({ description: 'The identifier of the contact.' }),
    ]),
    InitialContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({
        description:
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
      }),
    ]),
  },
  { ref: 'ResumeContactRecordingRequest' },
)

export type ResumeContactRecordingRequest = Static<typeof ResumeContactRecordingRequestSchema>

export const RoutingProfileSearchFilterSchema = Type.Object(
  { TagFilter: Type.Optional(ControlPlaneTagFilterSchema) },
  { ref: 'RoutingProfileSearchFilter', description: 'Filters to be applied to search results.' },
)

export type RoutingProfileSearchFilter = Static<typeof RoutingProfileSearchFilterSchema>

export const SearchAvailablePhoneNumbersRequestSchema = Type.Object(
  {
    TargetArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
      }),
    ]),
    PhoneNumberCountryCode: Type.Intersect([
      PhoneNumberCountryCodeSchema,
      Type.Any({ description: 'The ISO country code.' }),
    ]),
    PhoneNumberType: Type.Intersect([
      PhoneNumberTypeSchema,
      Type.Any({ description: 'The type of phone number.' }),
    ]),
    PhoneNumberPrefix: Type.Optional(
      Type.Intersect([
        PhoneNumberPrefixSchema,
        Type.Any({
          description:
            'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult10Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        LargeNextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'SearchAvailablePhoneNumbersRequest' },
)

export type SearchAvailablePhoneNumbersRequest = Static<
  typeof SearchAvailablePhoneNumbersRequestSchema
>

export const SearchQueuesRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
    SearchFilter: Type.Optional(
      Type.Intersect([
        QueueSearchFilterSchema,
        Type.Any({ description: 'Filters to be applied to search results.' }),
      ]),
    ),
    SearchCriteria: Type.Optional(
      Type.Intersect([
        QueueSearchCriteriaSchema,
        Type.Any({
          description:
            '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'SearchQueuesRequest' },
)

export type SearchQueuesRequest = Static<typeof SearchQueuesRequestSchema>

export const SearchRoutingProfilesRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
    SearchFilter: Type.Optional(
      Type.Intersect([
        RoutingProfileSearchFilterSchema,
        Type.Any({ description: 'Filters to be applied to search results.' }),
      ]),
    ),
    SearchCriteria: Type.Optional(
      Type.Intersect([
        RoutingProfileSearchCriteriaSchema,
        Type.Any({
          description:
            '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'SearchRoutingProfilesRequest' },
)

export type SearchRoutingProfilesRequest = Static<typeof SearchRoutingProfilesRequestSchema>

export const SecurityProfilesSearchFilterSchema = Type.Object(
  { TagFilter: Type.Optional(ControlPlaneTagFilterSchema) },
  { ref: 'SecurityProfilesSearchFilter', description: 'Filters to be applied to search results.' },
)

export type SecurityProfilesSearchFilter = Static<typeof SecurityProfilesSearchFilterSchema>

export const SearchSecurityProfilesRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
    SearchCriteria: Type.Optional(
      Type.Intersect([
        SecurityProfileSearchCriteriaSchema,
        Type.Any({
          description:
            '<p>The search criteria to be used to return security profiles. </p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note> <note> <p>The currently supported value for <code>FieldName</code>: <code>name</code> </p> </note>',
        }),
      ]),
    ),
    SearchFilter: Type.Optional(
      Type.Intersect([
        SecurityProfilesSearchFilterSchema,
        Type.Any({ description: 'Filters to be applied to search results.' }),
      ]),
    ),
  },
  { ref: 'SearchSecurityProfilesRequest' },
)

export type SearchSecurityProfilesRequest = Static<typeof SearchSecurityProfilesRequestSchema>

export const UserSearchFilterSchema = Type.Object(
  { TagFilter: Type.Optional(ControlPlaneTagFilterSchema) },
  { ref: 'UserSearchFilter', description: 'Filters to be applied to search results.' },
)

export type UserSearchFilter = Static<typeof UserSearchFilterSchema>

export const SearchUsersRequestSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextToken2500Schema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
    SearchFilter: Type.Optional(
      Type.Intersect([
        UserSearchFilterSchema,
        Type.Any({ description: 'Filters to be applied to search results.' }),
      ]),
    ),
    SearchCriteria: Type.Optional(UserSearchCriteriaSchema),
  },
  { ref: 'SearchUsersRequest' },
)

export type SearchUsersRequest = Static<typeof SearchUsersRequestSchema>

export const SearchVocabulariesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResult100Schema,
        Type.Any({ description: 'The maximum number of results to return per page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        VocabularyNextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({ description: 'The current state of the custom vocabulary.' }),
      ]),
    ),
    NameStartsWith: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({ description: 'The starting pattern of the name of the vocabulary.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        VocabularyLanguageCodeSchema,
        Type.Any({
          description:
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        }),
      ]),
    ),
  },
  { ref: 'SearchVocabulariesRequest' },
)

export type SearchVocabulariesRequest = Static<typeof SearchVocabulariesRequestSchema>

export const SecurityProfilePolicyKeySchema = Type.String({
  ref: 'SecurityProfilePolicyKey',
  minLength: 1,
  maxLength: 128,
})

export type SecurityProfilePolicyKey = Static<typeof SecurityProfilePolicyKeySchema>

export const SupportedMessagingContentTypesSchema = Type.Array(
  SupportedMessagingContentTypeSchema,
  { ref: 'SupportedMessagingContentTypes' },
)

export type SupportedMessagingContentTypes = Static<typeof SupportedMessagingContentTypesSchema>

export const StartChatContactRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactFlowId: Type.Intersect([
      ContactFlowIdSchema,
      Type.Any({
        description:
          '<p>The identifier of the flow for initiating the chat. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
      }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes. They can be accessed in flows just like any other contact attributes. </p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
        }),
      ]),
    ),
    ParticipantDetails: Type.Intersect([
      ParticipantDetailsSchema,
      Type.Any({ description: 'Information identifying the participant.' }),
    ]),
    InitialMessage: Type.Optional(
      Type.Intersect([
        ChatMessageSchema,
        Type.Any({ description: 'The initial message to be sent to the newly created chat.' }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
    ChatDurationInMinutes: Type.Optional(
      Type.Intersect([
        ChatDurationInMinutesSchema,
        Type.Any({
          description:
            'The total duration of the newly started chat session. If not specified, the chat session duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum configurable time is 10,080 minutes (7 days).',
        }),
      ]),
    ),
    SupportedMessagingContentTypes: Type.Optional(
      Type.Intersect([
        SupportedMessagingContentTypesSchema,
        Type.Any({
          description:
            '<p>The supported chat message content types. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, <code>application/vnd.amazonaws.connect.message.interactive</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>. </p> <p>Content types must always contain <code>text/plain</code>. You can then put any other supported type in the list. For example, all the following lists are valid because they contain <code>text/plain</code>: <code>[text/plain, text/markdown, application/json]</code>, <code>[text/markdown, text/plain]</code>, <code>[text/plain, application/json, application/vnd.amazonaws.connect.message.interactive.response]</code>. </p> <note> <p>The type <code>application/vnd.amazonaws.connect.message.interactive</code> is required to use the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/show-view-block.html">Show view</a> flow block.</p> </note>',
        }),
      ]),
    ),
    PersistentChat: Type.Optional(
      Type.Intersect([
        PersistentChatSchema,
        Type.Any({
          description:
            'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
        }),
      ]),
    ),
    RelatedContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier for an Amazon Connect contact. This identifier is related to the chat starting.</p> <note> <p>You cannot provide data for both RelatedContactId and PersistentChat. </p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'StartChatContactRequest' },
)

export type StartChatContactRequest = Static<typeof StartChatContactRequestSchema>

export const VoiceRecordingConfigurationSchema = Type.Object(
  {
    VoiceRecordingTrack: Type.Optional(
      Type.Intersect([
        VoiceRecordingTrackSchema,
        Type.Any({ description: 'Identifies which track is being recorded.' }),
      ]),
    ),
  },
  {
    ref: 'VoiceRecordingConfiguration',
    description: 'Contains information about the recording configuration settings.',
  },
)

export type VoiceRecordingConfiguration = Static<typeof VoiceRecordingConfigurationSchema>

export const StartContactRecordingRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({ description: 'The identifier of the contact.' }),
    ]),
    InitialContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({
        description:
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
      }),
    ]),
    VoiceRecordingConfiguration: Type.Intersect([
      VoiceRecordingConfigurationSchema,
      Type.Any({ description: 'The person being recorded.' }),
    ]),
  },
  { ref: 'StartContactRecordingRequest' },
)

export type StartContactRecordingRequest = Static<typeof StartContactRecordingRequestSchema>

export const StartContactStreamingRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({
        description:
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
      }),
    ]),
    ChatStreamingConfiguration: Type.Intersect([
      ChatStreamingConfigurationSchema,
      Type.Any({
        description: 'The streaming configuration, such as the Amazon SNS streaming endpoint.',
      }),
    ]),
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ]),
  },
  { ref: 'StartContactStreamingRequest' },
)

export type StartContactStreamingRequest = Static<typeof StartContactStreamingRequestSchema>

export const TrafficTypeSchema = Type.Union([Type.Literal('GENERAL'), Type.Literal('CAMPAIGN')], {
  ref: 'TrafficType',
})

export type TrafficType = Static<typeof TrafficTypeSchema>

export const StartOutboundVoiceContactRequestSchema = Type.Object(
  {
    DestinationPhoneNumber: Type.Intersect([
      PhoneNumberSchema,
      Type.Any({ description: 'The phone number of the customer, in E.164 format.' }),
    ]),
    ContactFlowId: Type.Intersect([
      ContactFlowIdSchema,
      Type.Any({
        description:
          '<p>The identifier of the flow for the outbound call. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
      }),
    ]),
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. The token is valid for 7 days after creation. If a contact is already started, the contact ID is returned. ',
        }),
      ]),
    ),
    SourcePhoneNumber: Type.Optional(
      Type.Intersect([
        PhoneNumberSchema,
        Type.Any({
          description:
            'The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.',
        }),
      ]),
    ),
    QueueId: Type.Optional(
      Type.Intersect([
        QueueIdSchema,
        Type.Any({
          description:
            'The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the flow is used. If you do not specify a queue, you must specify a source phone number.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
        }),
      ]),
    ),
    AnswerMachineDetectionConfig: Type.Optional(
      Type.Intersect([
        AnswerMachineDetectionConfigSchema,
        Type.Any({
          description: 'Configuration of the answering machine detection for this outbound call. ',
        }),
      ]),
    ),
    CampaignId: Type.Optional(
      Type.Intersect([
        CampaignIdSchema,
        Type.Any({ description: 'The campaign identifier of the outbound communication.' }),
      ]),
    ),
    TrafficType: Type.Optional(
      Type.Intersect([
        TrafficTypeSchema,
        Type.Any({
          description:
            'Denotes the class of traffic. Calls with different traffic types are handled differently by Amazon Connect. The default value is <code>GENERAL</code>. Use <code>CAMPAIGN</code> if <code>EnableAnswerMachineDetection</code> is set to <code>true</code>. For all other cases, use <code>GENERAL</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'StartOutboundVoiceContactRequest' },
)

export type StartOutboundVoiceContactRequest = Static<typeof StartOutboundVoiceContactRequestSchema>

export const StartTaskContactRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    PreviousContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({ description: 'The identifier of the previous chat, voice, or task contact. ' }),
      ]),
    ),
    ContactFlowId: Type.Optional(
      Type.Intersect([
        ContactFlowIdSchema,
        Type.Any({
          description:
            '<p>The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of a task that is shown to an agent in the Contact Control Panel (CCP).',
      }),
    ]),
    References: Type.Optional(
      Type.Intersect([
        ContactReferencesSchema,
        Type.Any({
          description:
            'A formatted URL that is shown to an agent in the Contact Control Panel (CCP).',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the task that is shown to an agent in the Contact Control Panel (CCP).',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
    ScheduledTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
        }),
      ]),
    ),
    TaskTemplateId: Type.Optional(
      Type.Intersect([
        TaskTemplateIdSchema,
        Type.Any({ description: 'A unique identifier for the task template.' }),
      ]),
    ),
    QuickConnectId: Type.Optional(
      Type.Intersect([
        QuickConnectIdSchema,
        Type.Any({ description: 'The identifier for the quick connect.' }),
      ]),
    ),
    RelatedContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description:
            'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/tasks.html#linked-tasks">related</a> to this contact.',
        }),
      ]),
    ),
  },
  { ref: 'StartTaskContactRequest' },
)

export type StartTaskContactRequest = Static<typeof StartTaskContactRequestSchema>

export const StopContactRecordingRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({ description: 'The identifier of the contact.' }),
    ]),
    InitialContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({
        description:
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
      }),
    ]),
  },
  { ref: 'StopContactRecordingRequest' },
)

export type StopContactRecordingRequest = Static<typeof StopContactRecordingRequestSchema>

export const StopContactRequestSchema = Type.Object(
  {
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({ description: 'The ID of the contact.' }),
    ]),
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
  },
  { ref: 'StopContactRequest' },
)

export type StopContactRequest = Static<typeof StopContactRequestSchema>

export const StopContactStreamingRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({
        description:
          'The identifier of the contact. This is the identifier of the contact that is associated with the first interaction with the contact center.',
      }),
    ]),
    StreamingId: Type.Intersect([
      StreamingIdSchema,
      Type.Any({ description: 'The identifier of the streaming configuration enabled. ' }),
    ]),
  },
  { ref: 'StopContactStreamingRequest' },
)

export type StopContactStreamingRequest = Static<typeof StopContactStreamingRequestSchema>

export const SuspendContactRecordingRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({ description: 'The identifier of the contact.' }),
    ]),
    InitialContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({
        description:
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
      }),
    ]),
  },
  { ref: 'SuspendContactRecordingRequest' },
)

export type SuspendContactRecordingRequest = Static<typeof SuspendContactRecordingRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TransferContactRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({
        description: 'The identifier of the contact in this instance of Amazon Connect. ',
      }),
    ]),
    QueueId: Type.Optional(
      Type.Intersect([QueueIdSchema, Type.Any({ description: 'The identifier for the queue.' })]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        AgentResourceIdSchema,
        Type.Any({ description: 'The identifier for the user.' }),
      ]),
    ),
    ContactFlowId: Type.Intersect([
      ContactFlowIdSchema,
      Type.Any({ description: 'The identifier of the flow.' }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'TransferContactRequest' },
)

export type TransferContactRequest = Static<typeof TransferContactRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAgentStatusDescriptionSchema = Type.String({
  ref: 'UpdateAgentStatusDescription',
  minLength: 0,
  maxLength: 250,
})

export type UpdateAgentStatusDescription = Static<typeof UpdateAgentStatusDescriptionSchema>

export const UpdateAgentStatusRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        AgentStatusNameSchema,
        Type.Any({ description: 'The name of the agent status.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        UpdateAgentStatusDescriptionSchema,
        Type.Any({ description: 'The description of the agent status.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        AgentStatusStateSchema,
        Type.Any({ description: 'The state of the agent status.' }),
      ]),
    ),
    DisplayOrder: Type.Optional(
      Type.Intersect([
        AgentStatusOrderNumberSchema,
        Type.Any({ description: 'The display order of the agent status.' }),
      ]),
    ),
    ResetOrderNumber: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A number indicating the reset order of the agent status.' }),
      ]),
    ),
  },
  { ref: 'UpdateAgentStatusRequest' },
)

export type UpdateAgentStatusRequest = Static<typeof UpdateAgentStatusRequestSchema>

export const UpdateContactAttributesRequestSchema = Type.Object(
  {
    InitialContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({
        description:
          'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
      }),
    ]),
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    Attributes: Type.Intersect([
      AttributesSchema,
      Type.Any({
        description:
          '<p>The Amazon Connect attributes. These attributes can be accessed in flows just like any other contact attributes.</p> <p>You can have up to 32,768 UTF-8 bytes across all attributes for a contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
      }),
    ]),
  },
  { ref: 'UpdateContactAttributesRequest' },
)

export type UpdateContactAttributesRequest = Static<typeof UpdateContactAttributesRequestSchema>

export const UpdateContactFlowContentRequestSchema = Type.Object(
  {
    Content: Type.Intersect([
      ContactFlowContentSchema,
      Type.Any({
        description:
          'The JSON string that represents flow\'s content. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example contact flow in Amazon Connect Flow language</a>. ',
      }),
    ]),
  },
  { ref: 'UpdateContactFlowContentRequest' },
)

export type UpdateContactFlowContentRequest = Static<typeof UpdateContactFlowContentRequestSchema>

export const UpdateContactFlowMetadataRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([ContactFlowNameSchema, Type.Any({ description: 'The name of the flow.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ContactFlowDescriptionSchema,
        Type.Any({ description: 'The description of the flow.' }),
      ]),
    ),
    ContactFlowState: Type.Optional(
      Type.Intersect([ContactFlowStateSchema, Type.Any({ description: 'The state of flow.' })]),
    ),
  },
  { ref: 'UpdateContactFlowMetadataRequest' },
)

export type UpdateContactFlowMetadataRequest = Static<typeof UpdateContactFlowMetadataRequestSchema>

export const UpdateContactFlowModuleContentRequestSchema = Type.Object(
  {
    Content: Type.Intersect([
      ContactFlowModuleContentSchema,
      Type.Any({ description: 'The content of the flow module.' }),
    ]),
  },
  { ref: 'UpdateContactFlowModuleContentRequest' },
)

export type UpdateContactFlowModuleContentRequest = Static<
  typeof UpdateContactFlowModuleContentRequestSchema
>

export const UpdateContactFlowModuleMetadataRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ContactFlowModuleNameSchema,
        Type.Any({ description: 'The name of the flow module.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ContactFlowModuleDescriptionSchema,
        Type.Any({ description: 'The description of the flow module.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ContactFlowModuleStateSchema,
        Type.Any({ description: 'The state of flow module.' }),
      ]),
    ),
  },
  { ref: 'UpdateContactFlowModuleMetadataRequest' },
)

export type UpdateContactFlowModuleMetadataRequest = Static<
  typeof UpdateContactFlowModuleMetadataRequestSchema
>

export const UpdateContactFlowNameRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([ContactFlowNameSchema, Type.Any({ description: 'The name of the flow.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ContactFlowDescriptionSchema,
        Type.Any({ description: 'The description of the flow.' }),
      ]),
    ),
  },
  { ref: 'UpdateContactFlowNameRequest' },
)

export type UpdateContactFlowNameRequest = Static<typeof UpdateContactFlowNameRequestSchema>

export const UpdateContactRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the contact.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the contact.' }),
      ]),
    ),
    References: Type.Optional(
      Type.Intersect([
        ContactReferencesSchema,
        Type.Any({
          description:
            'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
        }),
      ]),
    ),
  },
  { ref: 'UpdateContactRequest' },
)

export type UpdateContactRequest = Static<typeof UpdateContactRequestSchema>

export const UpdateContactScheduleRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({ description: 'The identifier of the contact.' }),
    ]),
    ScheduledTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
      }),
    ]),
  },
  { ref: 'UpdateContactScheduleRequest' },
)

export type UpdateContactScheduleRequest = Static<typeof UpdateContactScheduleRequestSchema>

export const UpdateHoursOfOperationDescriptionSchema = Type.String({
  ref: 'UpdateHoursOfOperationDescription',
  minLength: 0,
  maxLength: 250,
})

export type UpdateHoursOfOperationDescription = Static<
  typeof UpdateHoursOfOperationDescriptionSchema
>

export const UpdateHoursOfOperationRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        CommonNameLength127Schema,
        Type.Any({ description: 'The name of the hours of operation.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        UpdateHoursOfOperationDescriptionSchema,
        Type.Any({ description: 'The description of the hours of operation.' }),
      ]),
    ),
    TimeZone: Type.Optional(
      Type.Intersect([
        TimeZoneSchema,
        Type.Any({ description: 'The time zone of the hours of operation.' }),
      ]),
    ),
    Config: Type.Optional(
      Type.Intersect([
        HoursOfOperationConfigListSchema,
        Type.Any({ description: 'Configuration information of the hours of operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateHoursOfOperationRequest' },
)

export type UpdateHoursOfOperationRequest = Static<typeof UpdateHoursOfOperationRequestSchema>

export const UpdateInstanceAttributeRequestSchema = Type.Object(
  {
    Value: Type.Intersect([
      InstanceAttributeValueSchema,
      Type.Any({ description: 'The value for the attribute. Maximum character limit is 100. ' }),
    ]),
  },
  { ref: 'UpdateInstanceAttributeRequest' },
)

export type UpdateInstanceAttributeRequest = Static<typeof UpdateInstanceAttributeRequestSchema>

export const UpdateInstanceStorageConfigRequestSchema = Type.Object(
  { StorageConfig: InstanceStorageConfigSchema },
  { ref: 'UpdateInstanceStorageConfigRequest' },
)

export type UpdateInstanceStorageConfigRequest = Static<
  typeof UpdateInstanceStorageConfigRequestSchema
>

export const UpdateParticipantRoleConfigChannelInfoSchema = Type.Object(
  {
    Chat: Type.Optional(
      Type.Intersect([
        ChatParticipantRoleConfigSchema,
        Type.Any({ description: 'Configuration information for the chat participant role.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateParticipantRoleConfigChannelInfo',
    description: 'Configuration information for the chat participant role.',
  },
)

export type UpdateParticipantRoleConfigChannelInfo = Static<
  typeof UpdateParticipantRoleConfigChannelInfoSchema
>

export const UpdateParticipantRoleConfigRequestSchema = Type.Object(
  {
    ChannelConfiguration: Type.Intersect([
      UpdateParticipantRoleConfigChannelInfoSchema,
      Type.Any({ description: 'The Amazon Connect channel you want to configure.' }),
    ]),
  },
  { ref: 'UpdateParticipantRoleConfigRequest' },
)

export type UpdateParticipantRoleConfigRequest = Static<
  typeof UpdateParticipantRoleConfigRequestSchema
>

export const UpdatePhoneNumberRequestSchema = Type.Object(
  {
    TargetArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePhoneNumberRequest' },
)

export type UpdatePhoneNumberRequest = Static<typeof UpdatePhoneNumberRequestSchema>

export const UpdateQueueHoursOfOperationRequestSchema = Type.Object(
  {
    HoursOfOperationId: Type.Intersect([
      HoursOfOperationIdSchema,
      Type.Any({ description: 'The identifier for the hours of operation.' }),
    ]),
  },
  { ref: 'UpdateQueueHoursOfOperationRequest' },
)

export type UpdateQueueHoursOfOperationRequest = Static<
  typeof UpdateQueueHoursOfOperationRequestSchema
>

export const UpdateQueueMaxContactsRequestSchema = Type.Object(
  {
    MaxContacts: Type.Optional(
      Type.Intersect([
        QueueMaxContactsSchema,
        Type.Any({
          description:
            'The maximum number of contacts that can be in the queue before it is considered full.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateQueueMaxContactsRequest' },
)

export type UpdateQueueMaxContactsRequest = Static<typeof UpdateQueueMaxContactsRequestSchema>

export const UpdateQueueNameRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        CommonNameLength127Schema,
        Type.Any({ description: 'The name of the queue.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        QueueDescriptionSchema,
        Type.Any({ description: 'The description of the queue.' }),
      ]),
    ),
  },
  { ref: 'UpdateQueueNameRequest' },
)

export type UpdateQueueNameRequest = Static<typeof UpdateQueueNameRequestSchema>

export const UpdateQueueOutboundCallerConfigRequestSchema = Type.Object(
  {
    OutboundCallerConfig: Type.Intersect([
      OutboundCallerConfigSchema,
      Type.Any({ description: 'The outbound caller ID name, number, and outbound whisper flow.' }),
    ]),
  },
  { ref: 'UpdateQueueOutboundCallerConfigRequest' },
)

export type UpdateQueueOutboundCallerConfigRequest = Static<
  typeof UpdateQueueOutboundCallerConfigRequestSchema
>

export const UpdateQueueStatusRequestSchema = Type.Object(
  {
    Status: Type.Intersect([
      QueueStatusSchema,
      Type.Any({ description: 'The status of the queue.' }),
    ]),
  },
  { ref: 'UpdateQueueStatusRequest' },
)

export type UpdateQueueStatusRequest = Static<typeof UpdateQueueStatusRequestSchema>

export const UpdateQuickConnectConfigRequestSchema = Type.Object(
  {
    QuickConnectConfig: Type.Intersect([
      QuickConnectConfigSchema,
      Type.Any({
        description: 'Information about the configuration settings for the quick connect.',
      }),
    ]),
  },
  { ref: 'UpdateQuickConnectConfigRequest' },
)

export type UpdateQuickConnectConfigRequest = Static<typeof UpdateQuickConnectConfigRequestSchema>

export const UpdateQuickConnectDescriptionSchema = Type.String({
  ref: 'UpdateQuickConnectDescription',
  minLength: 0,
  maxLength: 250,
})

export type UpdateQuickConnectDescription = Static<typeof UpdateQuickConnectDescriptionSchema>

export const UpdateQuickConnectNameRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        QuickConnectNameSchema,
        Type.Any({ description: 'The name of the quick connect.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        UpdateQuickConnectDescriptionSchema,
        Type.Any({ description: 'The description of the quick connect.' }),
      ]),
    ),
  },
  { ref: 'UpdateQuickConnectNameRequest' },
)

export type UpdateQuickConnectNameRequest = Static<typeof UpdateQuickConnectNameRequestSchema>

export const UpdateRoutingProfileConcurrencyRequestSchema = Type.Object(
  {
    MediaConcurrencies: Type.Intersect([
      MediaConcurrenciesSchema,
      Type.Any({
        description: 'The channels that agents can handle in the Contact Control Panel (CCP).',
      }),
    ]),
  },
  { ref: 'UpdateRoutingProfileConcurrencyRequest' },
)

export type UpdateRoutingProfileConcurrencyRequest = Static<
  typeof UpdateRoutingProfileConcurrencyRequestSchema
>

export const UpdateRoutingProfileDefaultOutboundQueueRequestSchema = Type.Object(
  {
    DefaultOutboundQueueId: Type.Intersect([
      QueueIdSchema,
      Type.Any({ description: 'The identifier for the default outbound queue.' }),
    ]),
  },
  { ref: 'UpdateRoutingProfileDefaultOutboundQueueRequest' },
)

export type UpdateRoutingProfileDefaultOutboundQueueRequest = Static<
  typeof UpdateRoutingProfileDefaultOutboundQueueRequestSchema
>

export const UpdateRoutingProfileNameRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        RoutingProfileNameSchema,
        Type.Any({
          description: 'The name of the routing profile. Must not be more than 127 characters.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RoutingProfileDescriptionSchema,
        Type.Any({
          description:
            'The description of the routing profile. Must not be more than 250 characters.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRoutingProfileNameRequest' },
)

export type UpdateRoutingProfileNameRequest = Static<typeof UpdateRoutingProfileNameRequestSchema>

export const UpdateRoutingProfileQueuesRequestSchema = Type.Object(
  {
    QueueConfigs: Type.Intersect([
      RoutingProfileQueueConfigListSchema,
      Type.Any({
        description:
          'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
      }),
    ]),
  },
  { ref: 'UpdateRoutingProfileQueuesRequest' },
)

export type UpdateRoutingProfileQueuesRequest = Static<
  typeof UpdateRoutingProfileQueuesRequestSchema
>

export const UpdateRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      RuleNameSchema,
      Type.Any({
        description:
          'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
      }),
    ]),
    Function: Type.Intersect([
      RuleFunctionSchema,
      Type.Any({ description: 'The conditions of the rule.' }),
    ]),
    Actions: Type.Intersect([
      RuleActionsSchema,
      Type.Any({ description: 'A list of actions to be run when the rule is triggered.' }),
    ]),
    PublishStatus: Type.Intersect([
      RulePublishStatusSchema,
      Type.Any({ description: 'The publish status of the rule.' }),
    ]),
  },
  { ref: 'UpdateRuleRequest' },
)

export type UpdateRuleRequest = Static<typeof UpdateRuleRequestSchema>

export const UpdateSecurityProfileRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        SecurityProfileDescriptionSchema,
        Type.Any({ description: 'The description of the security profile.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionsListSchema,
        Type.Any({
          description:
            'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
        }),
      ]),
    ),
    AllowedAccessControlTags: Type.Optional(
      Type.Intersect([
        AllowedAccessControlTagsSchema,
        Type.Any({
          description:
            'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
        }),
      ]),
    ),
    TagRestrictedResources: Type.Optional(
      Type.Intersect([
        TagRestrictedResourceListSchema,
        Type.Any({
          description:
            'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSecurityProfileRequest' },
)

export type UpdateSecurityProfileRequest = Static<typeof UpdateSecurityProfileRequestSchema>

export const UpdateTaskTemplateRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        TaskTemplateNameSchema,
        Type.Any({ description: 'The name of the task template.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        TaskTemplateDescriptionSchema,
        Type.Any({ description: 'The description of the task template.' }),
      ]),
    ),
    ContactFlowId: Type.Optional(
      Type.Intersect([
        ContactFlowIdSchema,
        Type.Any({
          description:
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
        }),
      ]),
    ),
    Constraints: Type.Optional(
      Type.Intersect([
        TaskTemplateConstraintsSchema,
        Type.Any({ description: 'Constraints that are applicable to the fields listed.' }),
      ]),
    ),
    Defaults: Type.Optional(
      Type.Intersect([
        TaskTemplateDefaultsSchema,
        Type.Any({
          description:
            'The default values for fields when a task is created by referencing this template.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskTemplateStatusSchema,
        Type.Any({
          description:
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
        }),
      ]),
    ),
    Fields: Type.Optional(
      Type.Intersect([
        TaskTemplateFieldsSchema,
        Type.Any({ description: 'Fields that are part of the template.' }),
      ]),
    ),
  },
  { ref: 'UpdateTaskTemplateRequest' },
)

export type UpdateTaskTemplateRequest = Static<typeof UpdateTaskTemplateRequestSchema>

export const UpdateTrafficDistributionRequestSchema = Type.Object(
  {
    TelephonyConfig: Type.Optional(
      Type.Intersect([
        TelephonyConfigSchema,
        Type.Any({
          description: 'The distribution of traffic between the instance and its replica(s).',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTrafficDistributionRequest' },
)

export type UpdateTrafficDistributionRequest = Static<typeof UpdateTrafficDistributionRequestSchema>

export const UpdateUserHierarchyGroupNameRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      HierarchyGroupNameSchema,
      Type.Any({
        description: 'The name of the hierarchy group. Must not be more than 100 characters.',
      }),
    ]),
  },
  { ref: 'UpdateUserHierarchyGroupNameRequest' },
)

export type UpdateUserHierarchyGroupNameRequest = Static<
  typeof UpdateUserHierarchyGroupNameRequestSchema
>

export const UpdateUserHierarchyRequestSchema = Type.Object(
  {
    HierarchyGroupId: Type.Optional(
      Type.Intersect([
        HierarchyGroupIdSchema,
        Type.Any({ description: 'The identifier of the hierarchy group.' }),
      ]),
    ),
  },
  { ref: 'UpdateUserHierarchyRequest' },
)

export type UpdateUserHierarchyRequest = Static<typeof UpdateUserHierarchyRequestSchema>

export const UpdateUserHierarchyStructureRequestSchema = Type.Object(
  {
    HierarchyStructure: Type.Intersect([
      HierarchyStructureUpdateSchema,
      Type.Any({ description: 'The hierarchy levels to update.' }),
    ]),
  },
  { ref: 'UpdateUserHierarchyStructureRequest' },
)

export type UpdateUserHierarchyStructureRequest = Static<
  typeof UpdateUserHierarchyStructureRequestSchema
>

export const UpdateUserIdentityInfoRequestSchema = Type.Object(
  {
    IdentityInfo: Type.Intersect([
      UserIdentityInfoSchema,
      Type.Any({ description: 'The identity information for the user.' }),
    ]),
  },
  { ref: 'UpdateUserIdentityInfoRequest' },
)

export type UpdateUserIdentityInfoRequest = Static<typeof UpdateUserIdentityInfoRequestSchema>

export const UpdateUserPhoneConfigRequestSchema = Type.Object(
  {
    PhoneConfig: Type.Intersect([
      UserPhoneConfigSchema,
      Type.Any({ description: 'Information about phone configuration settings for the user.' }),
    ]),
  },
  { ref: 'UpdateUserPhoneConfigRequest' },
)

export type UpdateUserPhoneConfigRequest = Static<typeof UpdateUserPhoneConfigRequestSchema>

export const UpdateUserRoutingProfileRequestSchema = Type.Object(
  {
    RoutingProfileId: Type.Intersect([
      RoutingProfileIdSchema,
      Type.Any({ description: 'The identifier of the routing profile for the user.' }),
    ]),
  },
  { ref: 'UpdateUserRoutingProfileRequest' },
)

export type UpdateUserRoutingProfileRequest = Static<typeof UpdateUserRoutingProfileRequestSchema>

export const UpdateUserSecurityProfilesRequestSchema = Type.Object(
  {
    SecurityProfileIds: Type.Intersect([
      SecurityProfileIdsSchema,
      Type.Any({ description: 'The identifiers of the security profiles for the user.' }),
    ]),
  },
  { ref: 'UpdateUserSecurityProfilesRequest' },
)

export type UpdateUserSecurityProfilesRequest = Static<
  typeof UpdateUserSecurityProfilesRequestSchema
>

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
