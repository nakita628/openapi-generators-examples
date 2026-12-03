import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceConflictExceptionSchema = z.any().meta({ ref: 'ResourceConflictException' })

export type ResourceConflictException = z.infer<typeof ResourceConflictExceptionSchema>

export const InternalServiceExceptionSchema = z.any().meta({ ref: 'InternalServiceException' })

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InvalidParameterExceptionSchema = z.any().meta({ ref: 'InvalidParameterException' })

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const BotNameSchema = z.string().max(50).meta({ ref: 'BotName' })

export type BotName = z.infer<typeof BotNameSchema>

export const LexRegionSchema = z.string().max(60).meta({ ref: 'LexRegion' })

export type LexRegion = z.infer<typeof LexRegionSchema>

export const AliasArnSchema = z.string().min(1).max(100).meta({ ref: 'AliasArn' })

export type AliasArn = z.infer<typeof AliasArnSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AssociateDefaultVocabularyResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateDefaultVocabularyResponse' })

export type AssociateDefaultVocabularyResponse = z.infer<
  typeof AssociateDefaultVocabularyResponseSchema
>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const AssociationIdSchema = z.string().min(1).max(100).meta({ ref: 'AssociationId' })

export type AssociationId = z.infer<typeof AssociationIdSchema>

export const AssociateInstanceStorageConfigResponseSchema = z
  .object({
    AssociationId: z
      .intersection(
        AssociationIdSchema,
        z
          .any()
          .meta({
            description:
              'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateInstanceStorageConfigResponse' })

export type AssociateInstanceStorageConfigResponse = z.infer<
  typeof AssociateInstanceStorageConfigResponseSchema
>

export const StorageTypeSchema = z
  .enum(['S3', 'KINESIS_VIDEO_STREAM', 'KINESIS_STREAM', 'KINESIS_FIREHOSE'])
  .meta({ ref: 'StorageType' })

export type StorageType = z.infer<typeof StorageTypeSchema>

export const BucketNameSchema = z.string().min(1).max(128).meta({ ref: 'BucketName' })

export type BucketName = z.infer<typeof BucketNameSchema>

export const PrefixSchema = z.string().min(1).max(128).meta({ ref: 'Prefix' })

export type Prefix = z.infer<typeof PrefixSchema>

export const EncryptionTypeSchema = z.literal('KMS').meta({ ref: 'EncryptionType' })

export type EncryptionType = z.infer<typeof EncryptionTypeSchema>

export const KeyIdSchema = z.string().min(1).max(128).meta({ ref: 'KeyId' })

export type KeyId = z.infer<typeof KeyIdSchema>

export const EncryptionConfigSchema = z
  .object({
    EncryptionType: z.intersection(
      EncryptionTypeSchema,
      z.any().meta({ description: 'The type of encryption.' }),
    ),
    KeyId: z.intersection(
      KeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The full ARN of the encryption key. </p> <note> <p>Be sure to provide the full ARN of the encryption key, not just the ID.</p> <p>Amazon Connect supports only KMS keys with the default key spec of <a href="https://docs.aws.amazon.com/kms/latest/developerguide/asymmetric-key-specs.html#key-spec-symmetric-default"> <code>SYMMETRIC_DEFAULT</code> </a>. </p> </note>',
        }),
    ),
  })
  .meta({ description: 'The encryption configuration.' })
  .meta({ ref: 'EncryptionConfig' })

export type EncryptionConfig = z.infer<typeof EncryptionConfigSchema>

export const S3ConfigSchema = z
  .object({
    BucketName: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: 'The S3 bucket name.' }),
    ),
    BucketPrefix: z.intersection(
      PrefixSchema,
      z.any().meta({ description: 'The S3 bucket prefix.' }),
    ),
    EncryptionConfig: z
      .intersection(
        EncryptionConfigSchema,
        z.any().meta({ description: 'The Amazon S3 encryption configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the Amazon Simple Storage Service (Amazon S3) storage type.',
  })
  .meta({ ref: 'S3Config' })

export type S3Config = z.infer<typeof S3ConfigSchema>

export const HoursSchema = z.int().min(0).max(87600).meta({ ref: 'Hours' })

export type Hours = z.infer<typeof HoursSchema>

export const KinesisVideoStreamConfigSchema = z
  .object({
    Prefix: z.intersection(
      PrefixSchema,
      z.any().meta({ description: 'The prefix of the video stream.' }),
    ),
    RetentionPeriodHours: z.intersection(
      HoursSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of hours data is retained in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p>',
        }),
    ),
    EncryptionConfig: z.intersection(
      EncryptionConfigSchema,
      z.any().meta({ description: 'The encryption configuration.' }),
    ),
  })
  .meta({ description: 'Configuration information of a Kinesis video stream.' })
  .meta({ ref: 'KinesisVideoStreamConfig' })

export type KinesisVideoStreamConfig = z.infer<typeof KinesisVideoStreamConfigSchema>

export const ARNSchema = z.string().meta({ ref: 'ARN' })

export type ARN = z.infer<typeof ARNSchema>

export const KinesisStreamConfigSchema = z
  .object({
    StreamArn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the data stream.' }),
    ),
  })
  .meta({ description: 'Configuration information of a Kinesis data stream.' })
  .meta({ ref: 'KinesisStreamConfig' })

export type KinesisStreamConfig = z.infer<typeof KinesisStreamConfigSchema>

export const KinesisFirehoseConfigSchema = z
  .object({
    FirehoseArn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the delivery stream.' }),
    ),
  })
  .meta({ description: 'Configuration information of a Kinesis Data Firehose delivery stream.' })
  .meta({ ref: 'KinesisFirehoseConfig' })

export type KinesisFirehoseConfig = z.infer<typeof KinesisFirehoseConfigSchema>

export const QuickConnectIdSchema = z.string().meta({ ref: 'QuickConnectId' })

export type QuickConnectId = z.infer<typeof QuickConnectIdSchema>

export const QueueIdSchema = z.string().meta({ ref: 'QueueId' })

export type QueueId = z.infer<typeof QueueIdSchema>

export const ChannelSchema = z.enum(['VOICE', 'CHAT', 'TASK']).meta({ ref: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const RoutingProfileQueueReferenceSchema = z
  .object({
    QueueId: z.intersection(
      QueueIdSchema,
      z.any().meta({ description: 'The identifier for the queue.' }),
    ),
    Channel: z.intersection(
      ChannelSchema,
      z
        .any()
        .meta({
          description:
            'The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.',
        }),
    ),
  })
  .meta({ description: 'Contains the channel and queue identifier for a routing profile.' })
  .meta({ ref: 'RoutingProfileQueueReference' })

export type RoutingProfileQueueReference = z.infer<typeof RoutingProfileQueueReferenceSchema>

export const PrioritySchema = z.int().min(1).max(99).meta({ ref: 'Priority' })

export type Priority = z.infer<typeof PrioritySchema>

export const DelaySchema = z.int().min(0).max(9999).meta({ ref: 'Delay' })

export type Delay = z.infer<typeof DelaySchema>

export const RoutingProfileQueueConfigSchema = z
  .object({
    QueueReference: z.intersection(
      RoutingProfileQueueReferenceSchema,
      z.any().meta({ description: 'Contains information about a queue resource.' }),
    ),
    Priority: z.intersection(
      PrioritySchema,
      z
        .any()
        .meta({
          description:
            'The order in which contacts are to be handled for the queue. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a>.',
        }),
    ),
    Delay: z.intersection(
      DelaySchema,
      z
        .any()
        .meta({
          description:
            'The delay, in seconds, a contact should be in the queue before they are routed to an available agent. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a> in the <i>Amazon Connect Administrator Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Contains information about the queue and channel for which priority and delay can be set.',
  })
  .meta({ ref: 'RoutingProfileQueueConfig' })

export type RoutingProfileQueueConfig = z.infer<typeof RoutingProfileQueueConfigSchema>

export const AssociateSecurityKeyResponseSchema = z
  .object({
    AssociationId: z
      .intersection(
        AssociationIdSchema,
        z
          .any()
          .meta({
            description:
              'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateSecurityKeyResponse' })

export type AssociateSecurityKeyResponse = z.infer<typeof AssociateSecurityKeyResponseSchema>

export const PhoneNumberIdSchema = z.string().meta({ ref: 'PhoneNumberId' })

export type PhoneNumberId = z.infer<typeof PhoneNumberIdSchema>

export const ClaimPhoneNumberResponseSchema = z
  .object({
    PhoneNumberId: z
      .intersection(
        PhoneNumberIdSchema,
        z.any().meta({ description: 'A unique identifier for the phone number.' }),
      )
      .exactOptional(),
    PhoneNumberArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ClaimPhoneNumberResponse' })

export type ClaimPhoneNumberResponse = z.infer<typeof ClaimPhoneNumberResponseSchema>

export const TagValueSchema = z.string().max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const IdempotencyExceptionSchema = z.any().meta({ ref: 'IdempotencyException' })

export type IdempotencyException = z.infer<typeof IdempotencyExceptionSchema>

export const AgentStatusIdSchema = z.string().meta({ ref: 'AgentStatusId' })

export type AgentStatusId = z.infer<typeof AgentStatusIdSchema>

export const CreateAgentStatusResponseSchema = z
  .object({
    AgentStatusARN: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the agent status.' }),
      )
      .exactOptional(),
    AgentStatusId: z
      .intersection(
        AgentStatusIdSchema,
        z.any().meta({ description: 'The identifier of the agent status.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateAgentStatusResponse' })

export type CreateAgentStatusResponse = z.infer<typeof CreateAgentStatusResponseSchema>

export const DuplicateResourceExceptionSchema = z.any().meta({ ref: 'DuplicateResourceException' })

export type DuplicateResourceException = z.infer<typeof DuplicateResourceExceptionSchema>

export const ContactFlowIdSchema = z.string().max(500).meta({ ref: 'ContactFlowId' })

export type ContactFlowId = z.infer<typeof ContactFlowIdSchema>

export const CreateContactFlowResponseSchema = z
  .object({
    ContactFlowId: z
      .intersection(
        ContactFlowIdSchema,
        z.any().meta({ description: 'The identifier of the flow.' }),
      )
      .exactOptional(),
    ContactFlowArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateContactFlowResponse' })

export type CreateContactFlowResponse = z.infer<typeof CreateContactFlowResponseSchema>

export const InvalidContactFlowExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidContactFlowException' })

export type InvalidContactFlowException = z.infer<typeof InvalidContactFlowExceptionSchema>

export const ContactFlowModuleIdSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ ref: 'ContactFlowModuleId' })

export type ContactFlowModuleId = z.infer<typeof ContactFlowModuleIdSchema>

export const CreateContactFlowModuleResponseSchema = z
  .object({
    Id: z
      .intersection(
        ContactFlowModuleIdSchema,
        z.any().meta({ description: 'The identifier of the flow module.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the flow module.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateContactFlowModuleResponse' })

export type CreateContactFlowModuleResponse = z.infer<typeof CreateContactFlowModuleResponseSchema>

export const InvalidContactFlowModuleExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidContactFlowModuleException' })

export type InvalidContactFlowModuleException = z.infer<
  typeof InvalidContactFlowModuleExceptionSchema
>

export const HoursOfOperationIdSchema = z.string().meta({ ref: 'HoursOfOperationId' })

export type HoursOfOperationId = z.infer<typeof HoursOfOperationIdSchema>

export const CreateHoursOfOperationResponseSchema = z
  .object({
    HoursOfOperationId: z
      .intersection(
        HoursOfOperationIdSchema,
        z.any().meta({ description: 'The identifier for the hours of operation.' }),
      )
      .exactOptional(),
    HoursOfOperationArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the hours of operation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateHoursOfOperationResponse' })

export type CreateHoursOfOperationResponse = z.infer<typeof CreateHoursOfOperationResponseSchema>

export const HoursOfOperationDaysSchema = z
  .enum(['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'])
  .meta({ ref: 'HoursOfOperationDays' })

export type HoursOfOperationDays = z.infer<typeof HoursOfOperationDaysSchema>

export const Hours24FormatSchema = z.int().min(0).max(23).meta({ ref: 'Hours24Format' })

export type Hours24Format = z.infer<typeof Hours24FormatSchema>

export const MinutesLimit60Schema = z.int().min(0).max(59).meta({ ref: 'MinutesLimit60' })

export type MinutesLimit60 = z.infer<typeof MinutesLimit60Schema>

export const HoursOfOperationTimeSliceSchema = z
  .object({
    Hours: z.intersection(Hours24FormatSchema, z.any().meta({ description: 'The hours.' })),
    Minutes: z.intersection(MinutesLimit60Schema, z.any().meta({ description: 'The minutes.' })),
  })
  .meta({ description: 'The start time or end time for an hours of operation.' })
  .meta({ ref: 'HoursOfOperationTimeSlice' })

export type HoursOfOperationTimeSlice = z.infer<typeof HoursOfOperationTimeSliceSchema>

export const HoursOfOperationConfigSchema = z
  .object({
    Day: z.intersection(
      HoursOfOperationDaysSchema,
      z.any().meta({ description: 'The day that the hours of operation applies to.' }),
    ),
    StartTime: z.intersection(
      HoursOfOperationTimeSliceSchema,
      z.any().meta({ description: 'The start time that your contact center opens.' }),
    ),
    EndTime: z.intersection(
      HoursOfOperationTimeSliceSchema,
      z.any().meta({ description: 'The end time that your contact center closes.' }),
    ),
  })
  .meta({ description: 'Contains information about the hours of operation.' })
  .meta({ ref: 'HoursOfOperationConfig' })

export type HoursOfOperationConfig = z.infer<typeof HoursOfOperationConfigSchema>

export const InstanceIdSchema = z.string().min(1).max(100).meta({ ref: 'InstanceId' })

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const CreateInstanceResponseSchema = z
  .object({
    Id: z
      .intersection(
        InstanceIdSchema,
        z.any().meta({ description: 'The identifier for the instance.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateInstanceResponse' })

export type CreateInstanceResponse = z.infer<typeof CreateInstanceResponseSchema>

export const IntegrationAssociationIdSchema = z
  .string()
  .min(1)
  .max(200)
  .meta({ ref: 'IntegrationAssociationId' })

export type IntegrationAssociationId = z.infer<typeof IntegrationAssociationIdSchema>

export const CreateIntegrationAssociationResponseSchema = z
  .object({
    IntegrationAssociationId: z
      .intersection(
        IntegrationAssociationIdSchema,
        z.any().meta({ description: 'The identifier for the integration association.' }),
      )
      .exactOptional(),
    IntegrationAssociationArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the association.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateIntegrationAssociationResponse' })

export type CreateIntegrationAssociationResponse = z.infer<
  typeof CreateIntegrationAssociationResponseSchema
>

export const ParticipantTokenSchema = z.string().min(1).max(1000).meta({ ref: 'ParticipantToken' })

export type ParticipantToken = z.infer<typeof ParticipantTokenSchema>

export const ISO8601DatetimeSchema = z.string().meta({ ref: 'ISO8601Datetime' })

export type ISO8601Datetime = z.infer<typeof ISO8601DatetimeSchema>

export const ParticipantTokenCredentialsSchema = z
  .object({
    ParticipantToken: z
      .intersection(
        ParticipantTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token used by the chat participant to call <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a>. The participant token is valid for the lifetime of a chat participant. ',
          }),
      )
      .exactOptional(),
    Expiry: z
      .intersection(
        ISO8601DatetimeSchema,
        z
          .any()
          .meta({
            description:
              "The expiration of the token. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The credentials used by the participant.' })
  .meta({ ref: 'ParticipantTokenCredentials' })

export type ParticipantTokenCredentials = z.infer<typeof ParticipantTokenCredentialsSchema>

export const ParticipantIdSchema = z.string().min(1).max(256).meta({ ref: 'ParticipantId' })

export type ParticipantId = z.infer<typeof ParticipantIdSchema>

export const CreateParticipantResponseSchema = z
  .object({
    ParticipantCredentials: z
      .intersection(
        ParticipantTokenCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'The token used by the chat participant to call <code>CreateParticipantConnection</code>. The participant token is valid for the lifetime of a chat participant.',
          }),
      )
      .exactOptional(),
    ParticipantId: z
      .intersection(
        ParticipantIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for a chat participant. The participantId for a chat participant is the same throughout the chat lifecycle.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateParticipantResponse' })

export type CreateParticipantResponse = z.infer<typeof CreateParticipantResponseSchema>

export const ParticipantRoleSchema = z
  .enum(['AGENT', 'CUSTOMER', 'SYSTEM', 'CUSTOM_BOT'])
  .meta({ ref: 'ParticipantRole' })

export type ParticipantRole = z.infer<typeof ParticipantRoleSchema>

export const DisplayNameSchema = z.string().min(1).max(256).meta({ ref: 'DisplayName' })

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const CreateQueueResponseSchema = z
  .object({
    QueueArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the queue.' }),
      )
      .exactOptional(),
    QueueId: z
      .intersection(QueueIdSchema, z.any().meta({ description: 'The identifier for the queue.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateQueueResponse' })

export type CreateQueueResponse = z.infer<typeof CreateQueueResponseSchema>

export const OutboundCallerIdNameSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ ref: 'OutboundCallerIdName' })

export type OutboundCallerIdName = z.infer<typeof OutboundCallerIdNameSchema>

export const CreateQuickConnectResponseSchema = z
  .object({
    QuickConnectARN: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the quick connect. ' }),
      )
      .exactOptional(),
    QuickConnectId: z
      .intersection(
        QuickConnectIdSchema,
        z.any().meta({ description: 'The identifier for the quick connect. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateQuickConnectResponse' })

export type CreateQuickConnectResponse = z.infer<typeof CreateQuickConnectResponseSchema>

export const QuickConnectTypeSchema = z
  .enum(['USER', 'QUEUE', 'PHONE_NUMBER'])
  .meta({ ref: 'QuickConnectType' })

export type QuickConnectType = z.infer<typeof QuickConnectTypeSchema>

export const UserIdSchema = z.string().meta({ ref: 'UserId' })

export type UserId = z.infer<typeof UserIdSchema>

export const UserQuickConnectConfigSchema = z
  .object({
    UserId: z.intersection(
      UserIdSchema,
      z.any().meta({ description: 'The identifier of the user.' }),
    ),
    ContactFlowId: z.intersection(
      ContactFlowIdSchema,
      z.any().meta({ description: 'The identifier of the flow.' }),
    ),
  })
  .meta({
    description:
      'Contains information about the quick connect configuration settings for a user. The contact flow must be of type Transfer to Agent.',
  })
  .meta({ ref: 'UserQuickConnectConfig' })

export type UserQuickConnectConfig = z.infer<typeof UserQuickConnectConfigSchema>

export const QueueQuickConnectConfigSchema = z
  .object({
    QueueId: z.intersection(
      QueueIdSchema,
      z.any().meta({ description: 'The identifier for the queue.' }),
    ),
    ContactFlowId: z.intersection(
      ContactFlowIdSchema,
      z.any().meta({ description: 'The identifier of the flow.' }),
    ),
  })
  .meta({
    description:
      'Contains information about a queue for a quick connect. The flow must be of type Transfer to Queue.',
  })
  .meta({ ref: 'QueueQuickConnectConfig' })

export type QueueQuickConnectConfig = z.infer<typeof QueueQuickConnectConfigSchema>

export const PhoneNumberSchema = z
  .string()
  .regex(/\\+[1-9]\\d{1,14}$/)
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const PhoneNumberQuickConnectConfigSchema = z
  .object({
    PhoneNumber: z.intersection(
      PhoneNumberSchema,
      z.any().meta({ description: 'The phone number in E.164 format.' }),
    ),
  })
  .meta({ description: 'Contains information about a phone number for a quick connect.' })
  .meta({ ref: 'PhoneNumberQuickConnectConfig' })

export type PhoneNumberQuickConnectConfig = z.infer<typeof PhoneNumberQuickConnectConfigSchema>

export const RoutingProfileIdSchema = z.string().meta({ ref: 'RoutingProfileId' })

export type RoutingProfileId = z.infer<typeof RoutingProfileIdSchema>

export const CreateRoutingProfileResponseSchema = z
  .object({
    RoutingProfileArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the routing profile.' }),
      )
      .exactOptional(),
    RoutingProfileId: z
      .intersection(
        RoutingProfileIdSchema,
        z.any().meta({ description: 'The identifier of the routing profile.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRoutingProfileResponse' })

export type CreateRoutingProfileResponse = z.infer<typeof CreateRoutingProfileResponseSchema>

export const ConcurrencySchema = z.int().min(1).max(10).meta({ ref: 'Concurrency' })

export type Concurrency = z.infer<typeof ConcurrencySchema>

export const BehaviorTypeSchema = z
  .enum(['ROUTE_CURRENT_CHANNEL_ONLY', 'ROUTE_ANY_CHANNEL'])
  .meta({ ref: 'BehaviorType' })

export type BehaviorType = z.infer<typeof BehaviorTypeSchema>

export const CrossChannelBehaviorSchema = z
  .object({
    BehaviorType: z.intersection(
      BehaviorTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the other channels that can be routed to an agent handling their current channel.',
        }),
    ),
  })
  .meta({
    description:
      'Defines the cross-channel routing behavior that allows an agent working on a contact in one channel to be offered a contact from a different channel.',
  })
  .meta({ ref: 'CrossChannelBehavior' })

export type CrossChannelBehavior = z.infer<typeof CrossChannelBehaviorSchema>

export const MediaConcurrencySchema = z
  .object({
    Channel: z.intersection(
      ChannelSchema,
      z
        .any()
        .meta({
          description: 'The channels that agents can handle in the Contact Control Panel (CCP).',
        }),
    ),
    Concurrency: z.intersection(
      ConcurrencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of contacts an agent can have on a channel simultaneously.</p> <p>Valid Range for <code>VOICE</code>: Minimum value of 1. Maximum value of 1.</p> <p>Valid Range for <code>CHAT</code>: Minimum value of 1. Maximum value of 10.</p> <p>Valid Range for <code>TASK</code>: Minimum value of 1. Maximum value of 10.</p>',
        }),
    ),
    CrossChannelBehavior: z
      .intersection(
        CrossChannelBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'Defines the cross-channel routing behavior for each channel that is enabled for this Routing Profile. For example, this allows you to offer an agent a different contact from another channel when they are currently working with a contact from a Voice channel.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about which channels are supported, and how many contacts an agent can have on a channel simultaneously.',
  })
  .meta({ ref: 'MediaConcurrency' })

export type MediaConcurrency = z.infer<typeof MediaConcurrencySchema>

export const RuleIdSchema = z.string().min(1).max(256).meta({ ref: 'RuleId' })

export type RuleId = z.infer<typeof RuleIdSchema>

export const CreateRuleResponseSchema = z
  .object({
    RuleArn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ),
    RuleId: z.intersection(
      RuleIdSchema,
      z.any().meta({ description: 'A unique identifier for the rule.' }),
    ),
  })
  .meta({ ref: 'CreateRuleResponse' })

export type CreateRuleResponse = z.infer<typeof CreateRuleResponseSchema>

export const EventSourceNameSchema = z
  .enum([
    'OnPostCallAnalysisAvailable',
    'OnRealTimeCallAnalysisAvailable',
    'OnPostChatAnalysisAvailable',
    'OnZendeskTicketCreate',
    'OnZendeskTicketStatusUpdate',
    'OnSalesforceCaseCreate',
  ])
  .meta({ ref: 'EventSourceName' })

export type EventSourceName = z.infer<typeof EventSourceNameSchema>

export const ActionTypeSchema = z
  .enum([
    'CREATE_TASK',
    'ASSIGN_CONTACT_CATEGORY',
    'GENERATE_EVENTBRIDGE_EVENT',
    'SEND_NOTIFICATION',
  ])
  .meta({ ref: 'ActionType' })

export type ActionType = z.infer<typeof ActionTypeSchema>

export const TaskNameExpressionSchema = z
  .string()
  .min(1)
  .max(512)
  .meta({ ref: 'TaskNameExpression' })

export type TaskNameExpression = z.infer<typeof TaskNameExpressionSchema>

export const TaskDescriptionExpressionSchema = z
  .string()
  .min(0)
  .max(4096)
  .meta({ ref: 'TaskDescriptionExpression' })

export type TaskDescriptionExpression = z.infer<typeof TaskDescriptionExpressionSchema>

export const ReferenceValueSchema = z.string().min(0).max(4096).meta({ ref: 'ReferenceValue' })

export type ReferenceValue = z.infer<typeof ReferenceValueSchema>

export const ReferenceTypeSchema = z
  .enum(['URL', 'ATTACHMENT', 'NUMBER', 'STRING', 'DATE', 'EMAIL'])
  .meta({ ref: 'ReferenceType' })

export type ReferenceType = z.infer<typeof ReferenceTypeSchema>

export const ReferenceSchema = z
  .object({
    Value: z.intersection(
      ReferenceValueSchema,
      z
        .any()
        .meta({
          description:
            'A valid value for the reference. For example, for a URL reference, a formatted URL that is displayed to an agent in the Contact Control Panel (CCP).',
        }),
    ),
    Type: z.intersection(
      ReferenceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the reference. <code>DATE</code> must be of type Epoch timestamp. ',
        }),
    ),
  })
  .meta({
    description:
      'Well-formed data on a contact, used by agents to complete a contact request. You can have up to 4,096 UTF-8 bytes across all references for a contact.',
  })
  .meta({ ref: 'Reference' })

export type Reference = z.infer<typeof ReferenceSchema>

export const ContactReferencesSchema = z
  .record(z.string(), ReferenceSchema)
  .meta({ ref: 'ContactReferences' })

export type ContactReferences = z.infer<typeof ContactReferencesSchema>

export const TaskActionDefinitionSchema = z
  .object({
    Name: z.intersection(
      TaskNameExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The name. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
        }),
    ),
    Description: z
      .intersection(
        TaskDescriptionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The description. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
          }),
      )
      .exactOptional(),
    ContactFlowId: z.intersection(
      ContactFlowIdSchema,
      z.any().meta({ description: 'The identifier of the flow.' }),
    ),
    References: z
      .intersection(
        ContactReferencesSchema,
        z
          .any()
          .meta({
            description:
              'Information about the reference when the <code>referenceType</code> is <code>URL</code>. Otherwise, null. (Supports variable injection in the <code>Value</code> field.)',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the task action.' })
  .meta({ ref: 'TaskActionDefinition' })

export type TaskActionDefinition = z.infer<typeof TaskActionDefinitionSchema>

export const EventBridgeActionNameSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'EventBridgeActionName' })

export type EventBridgeActionName = z.infer<typeof EventBridgeActionNameSchema>

export const EventBridgeActionDefinitionSchema = z
  .object({
    Name: z.intersection(EventBridgeActionNameSchema, z.any().meta({ description: 'The name.' })),
  })
  .meta({ description: 'The EventBridge action definition.' })
  .meta({ ref: 'EventBridgeActionDefinition' })

export type EventBridgeActionDefinition = z.infer<typeof EventBridgeActionDefinitionSchema>

export const AssignContactCategoryActionDefinitionSchema = z
  .object({})
  .meta({
    description:
      '<p>This action must be set if <code>TriggerEventSource</code> is one of the following values: <code>OnPostCallAnalysisAvailable</code> | <code>OnRealTimeCallAnalysisAvailable</code> | <code>OnPostChatAnalysisAvailable</code>. Contact is categorized using the rule name.</p> <p> <code>RuleName</code> is used as <code>ContactCategory</code>.</p>',
  })
  .meta({ ref: 'AssignContactCategoryActionDefinition' })

export type AssignContactCategoryActionDefinition = z.infer<
  typeof AssignContactCategoryActionDefinitionSchema
>

export const NotificationDeliveryTypeSchema = z
  .literal('EMAIL')
  .meta({ ref: 'NotificationDeliveryType' })

export type NotificationDeliveryType = z.infer<typeof NotificationDeliveryTypeSchema>

export const SubjectSchema = z.string().min(1).max(200).meta({ ref: 'Subject' })

export type Subject = z.infer<typeof SubjectSchema>

export const ContentSchema = z.string().min(1).max(1024).meta({ ref: 'Content' })

export type Content = z.infer<typeof ContentSchema>

export const NotificationContentTypeSchema = z
  .literal('PLAIN_TEXT')
  .meta({ ref: 'NotificationContentType' })

export type NotificationContentType = z.infer<typeof NotificationContentTypeSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const UserTagMapSchema = z.record(z.string(), StringSchema).meta({ ref: 'UserTagMap' })

export type UserTagMap = z.infer<typeof UserTagMapSchema>

export const UserIdListSchema = z.array(UserIdSchema).meta({ ref: 'UserIdList' })

export type UserIdList = z.infer<typeof UserIdListSchema>

export const NotificationRecipientTypeSchema = z
  .object({
    UserTags: z
      .intersection(
        UserTagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }. Amazon Connect users with the specified tags will be notified.',
          }),
      )
      .exactOptional(),
    UserIds: z
      .intersection(UserIdListSchema, z.any().meta({ description: 'A list of user IDs.' }))
      .exactOptional(),
  })
  .meta({ description: 'The type of notification recipient.' })
  .meta({ ref: 'NotificationRecipientType' })

export type NotificationRecipientType = z.infer<typeof NotificationRecipientTypeSchema>

export const SendNotificationActionDefinitionSchema = z
  .object({
    DeliveryMethod: z.intersection(
      NotificationDeliveryTypeSchema,
      z.any().meta({ description: 'Notification delivery method.' }),
    ),
    Subject: z
      .intersection(
        SubjectSchema,
        z
          .any()
          .meta({
            description:
              'The subject of the email if the delivery method is <code>EMAIL</code>. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
          }),
      )
      .exactOptional(),
    Content: z.intersection(
      ContentSchema,
      z
        .any()
        .meta({
          description:
            'Notification content. Supports variable injection. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html">JSONPath reference</a> in the <i>Amazon Connect Administrators Guide</i>.',
        }),
    ),
    ContentType: z.intersection(
      NotificationContentTypeSchema,
      z.any().meta({ description: 'Content type format.' }),
    ),
    Recipient: z.intersection(
      NotificationRecipientTypeSchema,
      z.any().meta({ description: 'Notification recipient.' }),
    ),
  })
  .meta({ description: 'Information about the send notification action.' })
  .meta({ ref: 'SendNotificationActionDefinition' })

export type SendNotificationActionDefinition = z.infer<
  typeof SendNotificationActionDefinitionSchema
>

export const RuleActionSchema = z
  .object({
    ActionType: z.intersection(
      ActionTypeSchema,
      z.any().meta({ description: 'The type of action that creates a rule.' }),
    ),
    TaskAction: z
      .intersection(
        TaskActionDefinitionSchema,
        z
          .any()
          .meta({
            description:
              'Information about the task action. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
          }),
      )
      .exactOptional(),
    EventBridgeAction: z
      .intersection(
        EventBridgeActionDefinitionSchema,
        z.any().meta({ description: 'Information about the EventBridge action.' }),
      )
      .exactOptional(),
    AssignContactCategoryAction: z
      .intersection(
        AssignContactCategoryActionDefinitionSchema,
        z.any().meta({ description: 'Information about the contact category action.' }),
      )
      .exactOptional(),
    SendNotificationAction: z
      .intersection(
        SendNotificationActionDefinitionSchema,
        z.any().meta({ description: 'Information about the send notification action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the action to be performed when a rule is triggered.' })
  .meta({ ref: 'RuleAction' })

export type RuleAction = z.infer<typeof RuleActionSchema>

export const SecurityProfileIdSchema = z.string().meta({ ref: 'SecurityProfileId' })

export type SecurityProfileId = z.infer<typeof SecurityProfileIdSchema>

export const CreateSecurityProfileResponseSchema = z
  .object({
    SecurityProfileId: z
      .intersection(
        SecurityProfileIdSchema,
        z.any().meta({ description: 'The identifier for the security profle.' }),
      )
      .exactOptional(),
    SecurityProfileArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the security profile.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateSecurityProfileResponse' })

export type CreateSecurityProfileResponse = z.infer<typeof CreateSecurityProfileResponseSchema>

export const SecurityProfilePermissionSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'SecurityProfilePermission' })

export type SecurityProfilePermission = z.infer<typeof SecurityProfilePermissionSchema>

export const SecurityProfilePolicyValueSchema = z
  .string()
  .max(256)
  .meta({ ref: 'SecurityProfilePolicyValue' })

export type SecurityProfilePolicyValue = z.infer<typeof SecurityProfilePolicyValueSchema>

export const TagRestrictedResourceNameSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'TagRestrictedResourceName' })

export type TagRestrictedResourceName = z.infer<typeof TagRestrictedResourceNameSchema>

export const TaskTemplateIdSchema = z.string().min(1).max(500).meta({ ref: 'TaskTemplateId' })

export type TaskTemplateId = z.infer<typeof TaskTemplateIdSchema>

export const TaskTemplateArnSchema = z.string().min(1).max(500).meta({ ref: 'TaskTemplateArn' })

export type TaskTemplateArn = z.infer<typeof TaskTemplateArnSchema>

export const CreateTaskTemplateResponseSchema = z
  .object({
    Id: z.intersection(
      TaskTemplateIdSchema,
      z.any().meta({ description: 'The identifier of the task template resource.' }),
    ),
    Arn: z.intersection(
      TaskTemplateArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) for the task template resource.' }),
    ),
  })
  .meta({ ref: 'CreateTaskTemplateResponse' })

export type CreateTaskTemplateResponse = z.infer<typeof CreateTaskTemplateResponseSchema>

export const TaskTemplateFieldNameSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'TaskTemplateFieldName' })

export type TaskTemplateFieldName = z.infer<typeof TaskTemplateFieldNameSchema>

export const TaskTemplateFieldIdentifierSchema = z
  .object({
    Name: z
      .intersection(
        TaskTemplateFieldNameSchema,
        z.any().meta({ description: 'The name of the task template field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The identifier of the task template field.' })
  .meta({ ref: 'TaskTemplateFieldIdentifier' })

export type TaskTemplateFieldIdentifier = z.infer<typeof TaskTemplateFieldIdentifierSchema>

export const RequiredFieldInfoSchema = z
  .object({
    Id: z
      .intersection(
        TaskTemplateFieldIdentifierSchema,
        z.any().meta({ description: 'The unique identifier for the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a required field.' })
  .meta({ ref: 'RequiredFieldInfo' })

export type RequiredFieldInfo = z.infer<typeof RequiredFieldInfoSchema>

export const RequiredTaskTemplateFieldsSchema = z
  .array(RequiredFieldInfoSchema)
  .meta({ ref: 'RequiredTaskTemplateFields' })

export type RequiredTaskTemplateFields = z.infer<typeof RequiredTaskTemplateFieldsSchema>

export const ReadOnlyFieldInfoSchema = z
  .object({
    Id: z
      .intersection(
        TaskTemplateFieldIdentifierSchema,
        z.any().meta({ description: 'Identifier of the read-only field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Indicates a field that is read-only to an agent.' })
  .meta({ ref: 'ReadOnlyFieldInfo' })

export type ReadOnlyFieldInfo = z.infer<typeof ReadOnlyFieldInfoSchema>

export const ReadOnlyTaskTemplateFieldsSchema = z
  .array(ReadOnlyFieldInfoSchema)
  .meta({ ref: 'ReadOnlyTaskTemplateFields' })

export type ReadOnlyTaskTemplateFields = z.infer<typeof ReadOnlyTaskTemplateFieldsSchema>

export const InvisibleFieldInfoSchema = z
  .object({
    Id: z
      .intersection(
        TaskTemplateFieldIdentifierSchema,
        z.any().meta({ description: 'Identifier of the invisible field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A field that is invisible to an agent.' })
  .meta({ ref: 'InvisibleFieldInfo' })

export type InvisibleFieldInfo = z.infer<typeof InvisibleFieldInfoSchema>

export const InvisibleTaskTemplateFieldsSchema = z
  .array(InvisibleFieldInfoSchema)
  .meta({ ref: 'InvisibleTaskTemplateFields' })

export type InvisibleTaskTemplateFields = z.infer<typeof InvisibleTaskTemplateFieldsSchema>

export const TaskTemplateFieldValueSchema = z
  .string()
  .min(0)
  .max(4096)
  .meta({ ref: 'TaskTemplateFieldValue' })

export type TaskTemplateFieldValue = z.infer<typeof TaskTemplateFieldValueSchema>

export const TaskTemplateDefaultFieldValueSchema = z
  .object({
    Id: z
      .intersection(
        TaskTemplateFieldIdentifierSchema,
        z.any().meta({ description: 'Identifier of a field. ' }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        TaskTemplateFieldValueSchema,
        z.any().meta({ description: 'Default value for the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a default field and its corresponding value.' })
  .meta({ ref: 'TaskTemplateDefaultFieldValue' })

export type TaskTemplateDefaultFieldValue = z.infer<typeof TaskTemplateDefaultFieldValueSchema>

export const TaskTemplateDefaultFieldValueListSchema = z
  .array(TaskTemplateDefaultFieldValueSchema)
  .meta({ ref: 'TaskTemplateDefaultFieldValueList' })

export type TaskTemplateDefaultFieldValueList = z.infer<
  typeof TaskTemplateDefaultFieldValueListSchema
>

export const TaskTemplateFieldDescriptionSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ ref: 'TaskTemplateFieldDescription' })

export type TaskTemplateFieldDescription = z.infer<typeof TaskTemplateFieldDescriptionSchema>

export const TaskTemplateFieldTypeSchema = z
  .enum([
    'NAME',
    'DESCRIPTION',
    'SCHEDULED_TIME',
    'QUICK_CONNECT',
    'URL',
    'NUMBER',
    'TEXT',
    'TEXT_AREA',
    'DATE_TIME',
    'BOOLEAN',
    'SINGLE_SELECT',
    'EMAIL',
  ])
  .meta({ ref: 'TaskTemplateFieldType' })

export type TaskTemplateFieldType = z.infer<typeof TaskTemplateFieldTypeSchema>

export const TaskTemplateSingleSelectOptionSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'TaskTemplateSingleSelectOption' })

export type TaskTemplateSingleSelectOption = z.infer<typeof TaskTemplateSingleSelectOptionSchema>

export const SingleSelectOptionsSchema = z
  .array(TaskTemplateSingleSelectOptionSchema)
  .meta({ ref: 'SingleSelectOptions' })

export type SingleSelectOptions = z.infer<typeof SingleSelectOptionsSchema>

export const TaskTemplateFieldSchema = z
  .object({
    Id: z.intersection(
      TaskTemplateFieldIdentifierSchema,
      z.any().meta({ description: 'The unique identifier for the field.' }),
    ),
    Description: z
      .intersection(
        TaskTemplateFieldDescriptionSchema,
        z.any().meta({ description: 'The description of the field.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TaskTemplateFieldTypeSchema,
        z.any().meta({ description: 'Indicates the type of field.' }),
      )
      .exactOptional(),
    SingleSelectOptions: z
      .intersection(
        SingleSelectOptionsSchema,
        z.any().meta({ description: 'A list of options for a single select field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a single task template field.' })
  .meta({ ref: 'TaskTemplateField' })

export type TaskTemplateField = z.infer<typeof TaskTemplateFieldSchema>

export const PropertyValidationExceptionSchema = z
  .any()
  .meta({ ref: 'PropertyValidationException' })

export type PropertyValidationException = z.infer<typeof PropertyValidationExceptionSchema>

export const TrafficDistributionGroupIdSchema = z
  .string()
  .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .meta({ ref: 'TrafficDistributionGroupId' })

export type TrafficDistributionGroupId = z.infer<typeof TrafficDistributionGroupIdSchema>

export const TrafficDistributionGroupArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
  )
  .meta({ ref: 'TrafficDistributionGroupArn' })

export type TrafficDistributionGroupArn = z.infer<typeof TrafficDistributionGroupArnSchema>

export const CreateTrafficDistributionGroupResponseSchema = z
  .object({
    Id: z
      .intersection(
        TrafficDistributionGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        TrafficDistributionGroupArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTrafficDistributionGroupResponse' })

export type CreateTrafficDistributionGroupResponse = z.infer<
  typeof CreateTrafficDistributionGroupResponseSchema
>

export const ResourceNotReadyExceptionSchema = z.any().meta({ ref: 'ResourceNotReadyException' })

export type ResourceNotReadyException = z.infer<typeof ResourceNotReadyExceptionSchema>

export const UseCaseIdSchema = z.string().min(1).max(200).meta({ ref: 'UseCaseId' })

export type UseCaseId = z.infer<typeof UseCaseIdSchema>

export const CreateUseCaseResponseSchema = z
  .object({
    UseCaseId: z
      .intersection(
        UseCaseIdSchema,
        z.any().meta({ description: 'The identifier of the use case.' }),
      )
      .exactOptional(),
    UseCaseArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the use case.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUseCaseResponse' })

export type CreateUseCaseResponse = z.infer<typeof CreateUseCaseResponseSchema>

export const CreateUserResponseSchema = z
  .object({
    UserId: z
      .intersection(
        UserIdSchema,
        z.any().meta({ description: 'The identifier of the user account.' }),
      )
      .exactOptional(),
    UserArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user account.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUserResponse' })

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const AgentFirstNameSchema = z.string().min(1).max(100).meta({ ref: 'AgentFirstName' })

export type AgentFirstName = z.infer<typeof AgentFirstNameSchema>

export const AgentLastNameSchema = z.string().min(1).max(100).meta({ ref: 'AgentLastName' })

export type AgentLastName = z.infer<typeof AgentLastNameSchema>

export const EmailSchema = z.string().meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const PhoneTypeSchema = z.enum(['SOFT_PHONE', 'DESK_PHONE']).meta({ ref: 'PhoneType' })

export type PhoneType = z.infer<typeof PhoneTypeSchema>

export const AutoAcceptSchema = z.boolean().meta({ ref: 'AutoAccept' })

export type AutoAccept = z.infer<typeof AutoAcceptSchema>

export const AfterContactWorkTimeLimitSchema = z
  .int()
  .min(0)
  .meta({ ref: 'AfterContactWorkTimeLimit' })

export type AfterContactWorkTimeLimit = z.infer<typeof AfterContactWorkTimeLimitSchema>

export const HierarchyGroupIdSchema = z.string().meta({ ref: 'HierarchyGroupId' })

export type HierarchyGroupId = z.infer<typeof HierarchyGroupIdSchema>

export const CreateUserHierarchyGroupResponseSchema = z
  .object({
    HierarchyGroupId: z
      .intersection(
        HierarchyGroupIdSchema,
        z.any().meta({ description: 'The identifier of the hierarchy group.' }),
      )
      .exactOptional(),
    HierarchyGroupArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the hierarchy group. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUserHierarchyGroupResponse' })

export type CreateUserHierarchyGroupResponse = z.infer<
  typeof CreateUserHierarchyGroupResponseSchema
>

export const VocabularyIdSchema = z.string().min(1).max(500).meta({ ref: 'VocabularyId' })

export type VocabularyId = z.infer<typeof VocabularyIdSchema>

export const VocabularyStateSchema = z
  .enum(['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED', 'DELETE_IN_PROGRESS'])
  .meta({ ref: 'VocabularyState' })

export type VocabularyState = z.infer<typeof VocabularyStateSchema>

export const CreateVocabularyResponseSchema = z
  .object({
    VocabularyArn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the custom vocabulary.' }),
    ),
    VocabularyId: z.intersection(
      VocabularyIdSchema,
      z.any().meta({ description: 'The identifier of the custom vocabulary.' }),
    ),
    State: z.intersection(
      VocabularyStateSchema,
      z.any().meta({ description: 'The current state of the custom vocabulary.' }),
    ),
  })
  .meta({ ref: 'CreateVocabularyResponse' })

export type CreateVocabularyResponse = z.infer<typeof CreateVocabularyResponseSchema>

export const DeleteContactFlowResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteContactFlowResponse' })

export type DeleteContactFlowResponse = z.infer<typeof DeleteContactFlowResponseSchema>

export const DeleteContactFlowModuleResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteContactFlowModuleResponse' })

export type DeleteContactFlowModuleResponse = z.infer<typeof DeleteContactFlowModuleResponseSchema>

export const ResourceInUseExceptionSchema = z.any().meta({ ref: 'ResourceInUseException' })

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const DeleteTaskTemplateResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteTaskTemplateResponse' })

export type DeleteTaskTemplateResponse = z.infer<typeof DeleteTaskTemplateResponseSchema>

export const DeleteTrafficDistributionGroupResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteTrafficDistributionGroupResponse' })

export type DeleteTrafficDistributionGroupResponse = z.infer<
  typeof DeleteTrafficDistributionGroupResponseSchema
>

export const DeleteVocabularyResponseSchema = z
  .object({
    VocabularyArn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the custom vocabulary.' }),
    ),
    VocabularyId: z.intersection(
      VocabularyIdSchema,
      z.any().meta({ description: 'The identifier of the custom vocabulary.' }),
    ),
    State: z.intersection(
      VocabularyStateSchema,
      z.any().meta({ description: 'The current state of the custom vocabulary.' }),
    ),
  })
  .meta({ ref: 'DeleteVocabularyResponse' })

export type DeleteVocabularyResponse = z.infer<typeof DeleteVocabularyResponseSchema>

export const AgentStatusNameSchema = z.string().min(1).max(127).meta({ ref: 'AgentStatusName' })

export type AgentStatusName = z.infer<typeof AgentStatusNameSchema>

export const AgentStatusDescriptionSchema = z
  .string()
  .min(1)
  .max(250)
  .meta({ ref: 'AgentStatusDescription' })

export type AgentStatusDescription = z.infer<typeof AgentStatusDescriptionSchema>

export const AgentStatusTypeSchema = z
  .enum(['ROUTABLE', 'CUSTOM', 'OFFLINE'])
  .meta({ ref: 'AgentStatusType' })

export type AgentStatusType = z.infer<typeof AgentStatusTypeSchema>

export const AgentStatusOrderNumberSchema = z
  .int()
  .min(1)
  .max(50)
  .meta({ ref: 'AgentStatusOrderNumber' })

export type AgentStatusOrderNumber = z.infer<typeof AgentStatusOrderNumberSchema>

export const AgentStatusStateSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({ ref: 'AgentStatusState' })

export type AgentStatusState = z.infer<typeof AgentStatusStateSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const AgentStatusSchema = z
  .object({
    AgentStatusARN: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the agent status.' }),
      )
      .exactOptional(),
    AgentStatusId: z
      .intersection(
        AgentStatusIdSchema,
        z.any().meta({ description: 'The identifier of the agent status.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AgentStatusNameSchema,
        z.any().meta({ description: 'The name of the agent status.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        AgentStatusDescriptionSchema,
        z.any().meta({ description: 'The description of the agent status.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        AgentStatusTypeSchema,
        z.any().meta({ description: 'The type of agent status.' }),
      )
      .exactOptional(),
    DisplayOrder: z
      .intersection(
        AgentStatusOrderNumberSchema,
        z.any().meta({ description: 'The display order of the agent status.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        AgentStatusStateSchema,
        z.any().meta({ description: 'The state of the agent status.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an agent status.' })
  .meta({ ref: 'AgentStatus' })

export type AgentStatus = z.infer<typeof AgentStatusSchema>

export const DescribeAgentStatusResponseSchema = z
  .object({
    AgentStatus: z
      .intersection(AgentStatusSchema, z.any().meta({ description: 'The agent status.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAgentStatusResponse' })

export type DescribeAgentStatusResponse = z.infer<typeof DescribeAgentStatusResponseSchema>

export const ContactIdSchema = z.string().min(1).max(256).meta({ ref: 'ContactId' })

export type ContactId = z.infer<typeof ContactIdSchema>

export const ContactInitiationMethodSchema = z
  .enum([
    'INBOUND',
    'OUTBOUND',
    'TRANSFER',
    'QUEUE_TRANSFER',
    'CALLBACK',
    'API',
    'DISCONNECT',
    'MONITOR',
  ])
  .meta({ ref: 'ContactInitiationMethod' })

export type ContactInitiationMethod = z.infer<typeof ContactInitiationMethodSchema>

export const NameSchema = z.string().min(0).max(512).meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const DescriptionSchema = z.string().min(0).max(4096).meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const Timestamp2Schema = z.iso.datetime({ offset: true }).meta({ ref: 'timestamp' })

export type Timestamp2 = z.infer<typeof Timestamp2Schema>

export const QueueInfoSchema = z
  .object({
    Id: z
      .intersection(
        QueueIdSchema,
        z.any().meta({ description: 'The unique identifier for the queue.' }),
      )
      .exactOptional(),
    EnqueueTimestamp: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'The timestamp when the contact was added to the queue.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'If this contact was queued, this contains information about the queue. ' })
  .meta({ ref: 'QueueInfo' })

export type QueueInfo = z.infer<typeof QueueInfoSchema>

export const AgentResourceIdSchema = z.string().min(1).max(256).meta({ ref: 'AgentResourceId' })

export type AgentResourceId = z.infer<typeof AgentResourceIdSchema>

export const AgentInfoSchema = z
  .object({
    Id: z
      .intersection(
        AgentResourceIdSchema,
        z.any().meta({ description: 'The identifier of the agent who accepted the contact.' }),
      )
      .exactOptional(),
    ConnectedToAgentTimestamp: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'The timestamp when the contact was connected to the agent.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the agent who accepted the contact.' })
  .meta({ ref: 'AgentInfo' })

export type AgentInfo = z.infer<typeof AgentInfoSchema>

export const WisdomInfoSchema = z
  .object({
    SessionArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Wisdom session.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about Amazon Connect Wisdom.' })
  .meta({ ref: 'WisdomInfo' })

export type WisdomInfo = z.infer<typeof WisdomInfoSchema>

export const ContactSchema = z
  .object({
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the contact.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        ContactIdSchema,
        z.any().meta({ description: 'The identifier for the contact.' }),
      )
      .exactOptional(),
    InitialContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description:
              'If this contact is related to other contacts, this is the ID of the initial contact.',
          }),
      )
      .exactOptional(),
    PreviousContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description:
              'If this contact is not the first contact, this is the ID of the previous contact.',
          }),
      )
      .exactOptional(),
    InitiationMethod: z
      .intersection(
        ContactInitiationMethodSchema,
        z.any().meta({ description: 'Indicates how the contact was initiated.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the contact.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the contact.' }),
      )
      .exactOptional(),
    Channel: z
      .intersection(
        ChannelSchema,
        z.any().meta({ description: 'How the contact reached your contact center.' }),
      )
      .exactOptional(),
    QueueInfo: z
      .intersection(
        QueueInfoSchema,
        z
          .any()
          .meta({
            description: 'If this contact was queued, this contains information about the queue. ',
          }),
      )
      .exactOptional(),
    AgentInfo: z
      .intersection(
        AgentInfoSchema,
        z.any().meta({ description: 'Information about the agent who accepted the contact.' }),
      )
      .exactOptional(),
    InitiationTimestamp: z
      .intersection(
        Timestamp2Schema,
        z
          .any()
          .meta({
            description:
              'The date and time this contact was initiated, in UTC time. For <code>INBOUND</code>, this is when the contact arrived. For <code>OUTBOUND</code>, this is when the agent began dialing. For <code>CALLBACK</code>, this is when the callback contact was created. For <code>TRANSFER</code> and <code>QUEUE_TRANSFER</code>, this is when the transfer was initiated. For <code>API</code>, this is when the request arrived.',
          }),
      )
      .exactOptional(),
    DisconnectTimestamp: z
      .intersection(
        Timestamp2Schema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the customer endpoint disconnected from Amazon Connect.',
          }),
      )
      .exactOptional(),
    LastUpdateTimestamp: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'The timestamp when contact was last updated.' }),
      )
      .exactOptional(),
    ScheduledTimestamp: z
      .intersection(
        Timestamp2Schema,
        z
          .any()
          .meta({
            description:
              'The timestamp, in Unix epoch time format, at which to start running the inbound flow. ',
          }),
      )
      .exactOptional(),
    RelatedContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description:
              'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html#relatedcontactid">related</a> to this contact.',
          }),
      )
      .exactOptional(),
    WisdomInfo: z
      .intersection(
        WisdomInfoSchema,
        z.any().meta({ description: 'Information about Amazon Connect Wisdom.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a contact.' })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const DescribeContactResponseSchema = z
  .object({
    Contact: z
      .intersection(ContactSchema, z.any().meta({ description: 'Information about the contact.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeContactResponse' })

export type DescribeContactResponse = z.infer<typeof DescribeContactResponseSchema>

export const ContactFlowNameSchema = z.string().min(1).meta({ ref: 'ContactFlowName' })

export type ContactFlowName = z.infer<typeof ContactFlowNameSchema>

export const ContactFlowTypeSchema = z
  .enum([
    'CONTACT_FLOW',
    'CUSTOMER_QUEUE',
    'CUSTOMER_HOLD',
    'CUSTOMER_WHISPER',
    'AGENT_HOLD',
    'AGENT_WHISPER',
    'OUTBOUND_WHISPER',
    'AGENT_TRANSFER',
    'QUEUE_TRANSFER',
  ])
  .meta({ ref: 'ContactFlowType' })

export type ContactFlowType = z.infer<typeof ContactFlowTypeSchema>

export const ContactFlowStateSchema = z
  .enum(['ACTIVE', 'ARCHIVED'])
  .meta({ ref: 'ContactFlowState' })

export type ContactFlowState = z.infer<typeof ContactFlowStateSchema>

export const ContactFlowDescriptionSchema = z.string().meta({ ref: 'ContactFlowDescription' })

export type ContactFlowDescription = z.infer<typeof ContactFlowDescriptionSchema>

export const ContactFlowContentSchema = z.string().meta({ ref: 'ContactFlowContent' })

export type ContactFlowContent = z.infer<typeof ContactFlowContentSchema>

export const ContactFlowSchema = z
  .object({
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        ContactFlowIdSchema,
        z.any().meta({ description: 'The identifier of the flow.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(ContactFlowNameSchema, z.any().meta({ description: 'The name of the flow.' }))
      .exactOptional(),
    Type: z
      .intersection(
        ContactFlowTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(ContactFlowStateSchema, z.any().meta({ description: 'The type of flow.' }))
      .exactOptional(),
    Description: z
      .intersection(
        ContactFlowDescriptionSchema,
        z.any().meta({ description: 'The description of the flow.' }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        ContactFlowContentSchema,
        z.any().meta({ description: 'The content of the flow.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a flow.' })
  .meta({ ref: 'ContactFlow' })

export type ContactFlow = z.infer<typeof ContactFlowSchema>

export const DescribeContactFlowResponseSchema = z
  .object({
    ContactFlow: z
      .intersection(ContactFlowSchema, z.any().meta({ description: 'Information about the flow.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeContactFlowResponse' })

export type DescribeContactFlowResponse = z.infer<typeof DescribeContactFlowResponseSchema>

export const ContactFlowNotPublishedExceptionSchema = z
  .any()
  .meta({ ref: 'ContactFlowNotPublishedException' })

export type ContactFlowNotPublishedException = z.infer<
  typeof ContactFlowNotPublishedExceptionSchema
>

export const ContactFlowModuleNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(127)
  .meta({ ref: 'ContactFlowModuleName' })

export type ContactFlowModuleName = z.infer<typeof ContactFlowModuleNameSchema>

export const ContactFlowModuleContentSchema = z
  .string()
  .min(1)
  .max(256000)
  .meta({ ref: 'ContactFlowModuleContent' })

export type ContactFlowModuleContent = z.infer<typeof ContactFlowModuleContentSchema>

export const ContactFlowModuleDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(0)
  .max(500)
  .meta({ ref: 'ContactFlowModuleDescription' })

export type ContactFlowModuleDescription = z.infer<typeof ContactFlowModuleDescriptionSchema>

export const ContactFlowModuleStateSchema = z
  .enum(['ACTIVE', 'ARCHIVED'])
  .meta({ ref: 'ContactFlowModuleState' })

export type ContactFlowModuleState = z.infer<typeof ContactFlowModuleStateSchema>

export const ContactFlowModuleStatusSchema = z
  .enum(['PUBLISHED', 'SAVED'])
  .meta({ ref: 'ContactFlowModuleStatus' })

export type ContactFlowModuleStatus = z.infer<typeof ContactFlowModuleStatusSchema>

export const ContactFlowModuleSchema = z
  .object({
    Arn: z
      .intersection(ARNSchema, z.any().meta({ description: 'The Amazon Resource Name (ARN).' }))
      .exactOptional(),
    Id: z
      .intersection(
        ContactFlowModuleIdSchema,
        z.any().meta({ description: 'The identifier of the flow module.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ContactFlowModuleNameSchema,
        z.any().meta({ description: 'The name of the flow module.' }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        ContactFlowModuleContentSchema,
        z.any().meta({ description: 'The content of the flow module.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ContactFlowModuleDescriptionSchema,
        z.any().meta({ description: 'The description of the flow module.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ContactFlowModuleStateSchema,
        z.any().meta({ description: 'The type of flow module.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ContactFlowModuleStatusSchema,
        z.any().meta({ description: 'The status of the flow module.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a flow module.' })
  .meta({ ref: 'ContactFlowModule' })

export type ContactFlowModule = z.infer<typeof ContactFlowModuleSchema>

export const DescribeContactFlowModuleResponseSchema = z
  .object({
    ContactFlowModule: z
      .intersection(
        ContactFlowModuleSchema,
        z.any().meta({ description: 'Information about the flow module.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeContactFlowModuleResponse' })

export type DescribeContactFlowModuleResponse = z.infer<
  typeof DescribeContactFlowModuleResponseSchema
>

export const CommonNameLength127Schema = z
  .string()
  .min(1)
  .max(127)
  .meta({ ref: 'CommonNameLength127' })

export type CommonNameLength127 = z.infer<typeof CommonNameLength127Schema>

export const HoursOfOperationDescriptionSchema = z
  .string()
  .min(1)
  .max(250)
  .meta({ ref: 'HoursOfOperationDescription' })

export type HoursOfOperationDescription = z.infer<typeof HoursOfOperationDescriptionSchema>

export const TimeZoneSchema = z.string().meta({ ref: 'TimeZone' })

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const HoursOfOperationConfigListSchema = z
  .array(HoursOfOperationConfigSchema)
  .min(0)
  .max(100)
  .meta({ ref: 'HoursOfOperationConfigList' })

export type HoursOfOperationConfigList = z.infer<typeof HoursOfOperationConfigListSchema>

export const HoursOfOperationSchema = z
  .object({
    HoursOfOperationId: z
      .intersection(
        HoursOfOperationIdSchema,
        z.any().meta({ description: 'The identifier for the hours of operation.' }),
      )
      .exactOptional(),
    HoursOfOperationArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the hours of operation.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        CommonNameLength127Schema,
        z.any().meta({ description: 'The name for the hours of operation.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        HoursOfOperationDescriptionSchema,
        z.any().meta({ description: 'The description for the hours of operation.' }),
      )
      .exactOptional(),
    TimeZone: z
      .intersection(
        TimeZoneSchema,
        z.any().meta({ description: 'The time zone for the hours of operation.' }),
      )
      .exactOptional(),
    Config: z
      .intersection(
        HoursOfOperationConfigListSchema,
        z.any().meta({ description: 'Configuration information for the hours of operation.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about of the hours of operation.' })
  .meta({ ref: 'HoursOfOperation' })

export type HoursOfOperation = z.infer<typeof HoursOfOperationSchema>

export const DescribeHoursOfOperationResponseSchema = z
  .object({
    HoursOfOperation: z
      .intersection(
        HoursOfOperationSchema,
        z.any().meta({ description: 'The hours of operation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeHoursOfOperationResponse' })

export type DescribeHoursOfOperationResponse = z.infer<
  typeof DescribeHoursOfOperationResponseSchema
>

export const DirectoryTypeSchema = z
  .enum(['SAML', 'CONNECT_MANAGED', 'EXISTING_DIRECTORY'])
  .meta({ ref: 'DirectoryType' })

export type DirectoryType = z.infer<typeof DirectoryTypeSchema>

export const DirectoryAliasSchema = z
  .string()
  .regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/)
  .min(1)
  .max(45)
  .meta({ ref: 'DirectoryAlias' })

export type DirectoryAlias = z.infer<typeof DirectoryAliasSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const InstanceStatusSchema = z
  .enum(['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED'])
  .meta({ ref: 'InstanceStatus' })

export type InstanceStatus = z.infer<typeof InstanceStatusSchema>

export const InstanceStatusReasonSchema = z
  .object({
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Relevant details why the instance was not successfully created.' })
  .meta({ ref: 'InstanceStatusReason' })

export type InstanceStatusReason = z.infer<typeof InstanceStatusReasonSchema>

export const InboundCallsEnabledSchema = z.boolean().meta({ ref: 'InboundCallsEnabled' })

export type InboundCallsEnabled = z.infer<typeof InboundCallsEnabledSchema>

export const OutboundCallsEnabledSchema = z.boolean().meta({ ref: 'OutboundCallsEnabled' })

export type OutboundCallsEnabled = z.infer<typeof OutboundCallsEnabledSchema>

export const InstanceSchema = z
  .object({
    Id: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
      )
      .exactOptional(),
    IdentityManagementType: z
      .intersection(
        DirectoryTypeSchema,
        z.any().meta({ description: 'The identity management type.' }),
      )
      .exactOptional(),
    InstanceAlias: z
      .intersection(DirectoryAliasSchema, z.any().meta({ description: 'The alias of instance.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the instance was created.' }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(ARNSchema, z.any().meta({ description: 'The service role of the instance.' }))
      .exactOptional(),
    InstanceStatus: z
      .intersection(
        InstanceStatusSchema,
        z.any().meta({ description: 'The state of the instance.' }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        InstanceStatusReasonSchema,
        z
          .any()
          .meta({
            description: 'Relevant details why the instance was not successfully created. ',
          }),
      )
      .exactOptional(),
    InboundCallsEnabled: z
      .intersection(
        InboundCallsEnabledSchema,
        z.any().meta({ description: 'Whether inbound calls are enabled.' }),
      )
      .exactOptional(),
    OutboundCallsEnabled: z
      .intersection(
        OutboundCallsEnabledSchema,
        z.any().meta({ description: 'Whether outbound calls are enabled.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Amazon Connect instance.' })
  .meta({ ref: 'Instance' })

export type Instance = z.infer<typeof InstanceSchema>

export const DescribeInstanceResponseSchema = z
  .object({
    Instance: z
      .intersection(InstanceSchema, z.any().meta({ description: 'The name of the instance.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeInstanceResponse' })

export type DescribeInstanceResponse = z.infer<typeof DescribeInstanceResponseSchema>

export const InstanceAttributeTypeSchema = z
  .enum([
    'INBOUND_CALLS',
    'OUTBOUND_CALLS',
    'CONTACTFLOW_LOGS',
    'CONTACT_LENS',
    'AUTO_RESOLVE_BEST_VOICES',
    'USE_CUSTOM_TTS_VOICES',
    'EARLY_MEDIA',
    'MULTI_PARTY_CONFERENCE',
    'HIGH_VOLUME_OUTBOUND',
    'ENHANCED_CONTACT_MONITORING',
  ])
  .meta({ ref: 'InstanceAttributeType' })

export type InstanceAttributeType = z.infer<typeof InstanceAttributeTypeSchema>

export const InstanceAttributeValueSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'InstanceAttributeValue' })

export type InstanceAttributeValue = z.infer<typeof InstanceAttributeValueSchema>

export const AttributeSchema = z
  .object({
    AttributeType: z
      .intersection(
        InstanceAttributeTypeSchema,
        z.any().meta({ description: 'The type of attribute.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        InstanceAttributeValueSchema,
        z.any().meta({ description: 'The value of the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A toggle for an individual feature at the instance level.' })
  .meta({ ref: 'Attribute' })

export type Attribute = z.infer<typeof AttributeSchema>

export const DescribeInstanceAttributeResponseSchema = z
  .object({
    Attribute: z
      .intersection(AttributeSchema, z.any().meta({ description: 'The type of attribute.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeInstanceAttributeResponse' })

export type DescribeInstanceAttributeResponse = z.infer<
  typeof DescribeInstanceAttributeResponseSchema
>

export const InstanceStorageConfigSchema = z
  .object({
    AssociationId: z
      .intersection(
        AssociationIdSchema,
        z
          .any()
          .meta({
            description:
              'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
          }),
      )
      .exactOptional(),
    StorageType: z.intersection(
      StorageTypeSchema,
      z.any().meta({ description: 'A valid storage type.' }),
    ),
    S3Config: z
      .intersection(S3ConfigSchema, z.any().meta({ description: 'The S3 bucket configuration.' }))
      .exactOptional(),
    KinesisVideoStreamConfig: z
      .intersection(
        KinesisVideoStreamConfigSchema,
        z.any().meta({ description: 'The configuration of the Kinesis video stream.' }),
      )
      .exactOptional(),
    KinesisStreamConfig: z
      .intersection(
        KinesisStreamConfigSchema,
        z.any().meta({ description: 'The configuration of the Kinesis data stream.' }),
      )
      .exactOptional(),
    KinesisFirehoseConfig: z
      .intersection(
        KinesisFirehoseConfigSchema,
        z.any().meta({ description: 'The configuration of the Kinesis Firehose delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The storage configuration for the instance.' })
  .meta({ ref: 'InstanceStorageConfig' })

export type InstanceStorageConfig = z.infer<typeof InstanceStorageConfigSchema>

export const DescribeInstanceStorageConfigResponseSchema = z
  .object({
    StorageConfig: z
      .intersection(
        InstanceStorageConfigSchema,
        z.any().meta({ description: 'A valid storage type.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeInstanceStorageConfigResponse' })

export type DescribeInstanceStorageConfigResponse = z.infer<
  typeof DescribeInstanceStorageConfigResponseSchema
>

export const PhoneNumberCountryCodeSchema = z
  .enum([
    'AF',
    'AL',
    'DZ',
    'AS',
    'AD',
    'AO',
    'AI',
    'AQ',
    'AG',
    'AR',
    'AM',
    'AW',
    'AU',
    'AT',
    'AZ',
    'BS',
    'BH',
    'BD',
    'BB',
    'BY',
    'BE',
    'BZ',
    'BJ',
    'BM',
    'BT',
    'BO',
    'BA',
    'BW',
    'BR',
    'IO',
    'VG',
    'BN',
    'BG',
    'BF',
    'BI',
    'KH',
    'CM',
    'CA',
    'CV',
    'KY',
    'CF',
    'TD',
    'CL',
    'CN',
    'CX',
    'CC',
    'CO',
    'KM',
    'CK',
    'CR',
    'HR',
    'CU',
    'CW',
    'CY',
    'CZ',
    'CD',
    'DK',
    'DJ',
    'DM',
    'DO',
    'TL',
    'EC',
    'EG',
    'SV',
    'GQ',
    'ER',
    'EE',
    'ET',
    'FK',
    'FO',
    'FJ',
    'FI',
    'FR',
    'PF',
    'GA',
    'GM',
    'GE',
    'DE',
    'GH',
    'GI',
    'GR',
    'GL',
    'GD',
    'GU',
    'GT',
    'GG',
    'GN',
    'GW',
    'GY',
    'HT',
    'HN',
    'HK',
    'HU',
    'IS',
    'IN',
    'ID',
    'IR',
    'IQ',
    'IE',
    'IM',
    'IL',
    'IT',
    'CI',
    'JM',
    'JP',
    'JE',
    'JO',
    'KZ',
    'KE',
    'KI',
    'KW',
    'KG',
    'LA',
    'LV',
    'LB',
    'LS',
    'LR',
    'LY',
    'LI',
    'LT',
    'LU',
    'MO',
    'MK',
    'MG',
    'MW',
    'MY',
    'MV',
    'ML',
    'MT',
    'MH',
    'MR',
    'MU',
    'YT',
    'MX',
    'FM',
    'MD',
    'MC',
    'MN',
    'ME',
    'MS',
    'MA',
    'MZ',
    'MM',
    'NA',
    'NR',
    'NP',
    'NL',
    'AN',
    'NC',
    'NZ',
    'NI',
    'NE',
    'NG',
    'NU',
    'KP',
    'MP',
    'NO',
    'OM',
    'PK',
    'PW',
    'PA',
    'PG',
    'PY',
    'PE',
    'PH',
    'PN',
    'PL',
    'PT',
    'PR',
    'QA',
    'CG',
    'RE',
    'RO',
    'RU',
    'RW',
    'BL',
    'SH',
    'KN',
    'LC',
    'MF',
    'PM',
    'VC',
    'WS',
    'SM',
    'ST',
    'SA',
    'SN',
    'RS',
    'SC',
    'SL',
    'SG',
    'SX',
    'SK',
    'SI',
    'SB',
    'SO',
    'ZA',
    'KR',
    'ES',
    'LK',
    'SD',
    'SR',
    'SJ',
    'SZ',
    'SE',
    'CH',
    'SY',
    'TW',
    'TJ',
    'TZ',
    'TH',
    'TG',
    'TK',
    'TO',
    'TT',
    'TN',
    'TR',
    'TM',
    'TC',
    'TV',
    'VI',
    'UG',
    'UA',
    'AE',
    'GB',
    'US',
    'UY',
    'UZ',
    'VU',
    'VA',
    'VE',
    'VN',
    'WF',
    'EH',
    'YE',
    'ZM',
    'ZW',
  ])
  .meta({ ref: 'PhoneNumberCountryCode' })

export type PhoneNumberCountryCode = z.infer<typeof PhoneNumberCountryCodeSchema>

export const PhoneNumberTypeSchema = z.enum(['TOLL_FREE', 'DID']).meta({ ref: 'PhoneNumberType' })

export type PhoneNumberType = z.infer<typeof PhoneNumberTypeSchema>

export const PhoneNumberDescriptionSchema = z
  .string()
  .regex(/^[\W\S_]*/)
  .min(0)
  .max(500)
  .meta({ ref: 'PhoneNumberDescription' })

export type PhoneNumberDescription = z.infer<typeof PhoneNumberDescriptionSchema>

export const PhoneNumberWorkflowStatusSchema = z
  .enum(['CLAIMED', 'IN_PROGRESS', 'FAILED'])
  .meta({ ref: 'PhoneNumberWorkflowStatus' })

export type PhoneNumberWorkflowStatus = z.infer<typeof PhoneNumberWorkflowStatusSchema>

export const PhoneNumberWorkflowMessageSchema = z
  .string()
  .regex(/^[\W\S_]*/)
  .min(0)
  .max(255)
  .meta({ ref: 'PhoneNumberWorkflowMessage' })

export type PhoneNumberWorkflowMessage = z.infer<typeof PhoneNumberWorkflowMessageSchema>

export const PhoneNumberStatusSchema = z
  .object({
    Status: z
      .intersection(PhoneNumberWorkflowStatusSchema, z.any().meta({ description: 'The status.' }))
      .exactOptional(),
    Message: z
      .intersection(
        PhoneNumberWorkflowMessageSchema,
        z.any().meta({ description: 'The status message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The status of the phone number.</p> <ul> <li> <p> <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation succeeded.</p> </li> <li> <p> <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at a later time to verify if the previous operation has completed.</p> </li> <li> <p> <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you have one day to retry claiming the phone number before the number is released back to the inventory for other customers to claim.</p> </li> </ul>',
  })
  .meta({ ref: 'PhoneNumberStatus' })

export type PhoneNumberStatus = z.infer<typeof PhoneNumberStatusSchema>

export const ClaimedPhoneNumberSummarySchema = z
  .object({
    PhoneNumberId: z
      .intersection(
        PhoneNumberIdSchema,
        z.any().meta({ description: 'A unique identifier for the phone number.' }),
      )
      .exactOptional(),
    PhoneNumberArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        PhoneNumberSchema,
        z
          .any()
          .meta({
            description:
              'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
          }),
      )
      .exactOptional(),
    PhoneNumberCountryCode: z
      .intersection(
        PhoneNumberCountryCodeSchema,
        z.any().meta({ description: 'The ISO country code.' }),
      )
      .exactOptional(),
    PhoneNumberType: z
      .intersection(
        PhoneNumberTypeSchema,
        z.any().meta({ description: 'The type of phone number.' }),
      )
      .exactOptional(),
    PhoneNumberDescription: z
      .intersection(
        PhoneNumberDescriptionSchema,
        z.any().meta({ description: 'The description of the phone number.' }),
      )
      .exactOptional(),
    TargetArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
    PhoneNumberStatus: z
      .intersection(
        PhoneNumberStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the phone number.</p> <ul> <li> <p> <code>CLAIMED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation succeeded.</p> </li> <li> <p> <code>IN_PROGRESS</code> means a <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation is still in progress and has not yet completed. You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> at a later time to verify if the previous operation has completed.</p> </li> <li> <p> <code>FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimedPhoneNumber.html">ClaimedPhoneNumber</a> or <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation has failed. It will include a message indicating the failure reason. A common reason for a failure may be that the <code>TargetArn</code> value you are claiming or updating a phone number to has reached its limit of total claimed numbers. If you received a <code>FAILED</code> status from a <code>ClaimPhoneNumber</code> API call, you have one day to retry claiming the phone number before the number is released back to the inventory for other customers to claim.</p> </li> </ul> <note> <p>You will not be billed for the phone number during the 1-day period if number claiming fails. </p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a phone number that has been claimed to your Amazon Connect instance or traffic distribution group.',
  })
  .meta({ ref: 'ClaimedPhoneNumberSummary' })

export type ClaimedPhoneNumberSummary = z.infer<typeof ClaimedPhoneNumberSummarySchema>

export const DescribePhoneNumberResponseSchema = z
  .object({
    ClaimedPhoneNumberSummary: z
      .intersection(
        ClaimedPhoneNumberSummarySchema,
        z
          .any()
          .meta({
            description:
              "Information about a phone number that's been claimed to your Amazon Connect instance or traffic distribution group.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePhoneNumberResponse' })

export type DescribePhoneNumberResponse = z.infer<typeof DescribePhoneNumberResponseSchema>

export const QueueDescriptionSchema = z.string().min(1).max(250).meta({ ref: 'QueueDescription' })

export type QueueDescription = z.infer<typeof QueueDescriptionSchema>

export const OutboundCallerConfigSchema = z
  .object({
    OutboundCallerIdName: z
      .intersection(
        OutboundCallerIdNameSchema,
        z.any().meta({ description: 'The caller ID name.' }),
      )
      .exactOptional(),
    OutboundCallerIdNumberId: z
      .intersection(PhoneNumberIdSchema, z.any().meta({ description: 'The caller ID number.' }))
      .exactOptional(),
    OutboundFlowId: z
      .intersection(
        ContactFlowIdSchema,
        z
          .any()
          .meta({ description: 'The outbound whisper flow to be used during an outbound call.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' })
  .meta({ ref: 'OutboundCallerConfig' })

export type OutboundCallerConfig = z.infer<typeof OutboundCallerConfigSchema>

export const QueueMaxContactsSchema = z.int().min(0).meta({ ref: 'QueueMaxContacts' })

export type QueueMaxContacts = z.infer<typeof QueueMaxContactsSchema>

export const QueueStatusSchema = z.enum(['ENABLED', 'DISABLED']).meta({ ref: 'QueueStatus' })

export type QueueStatus = z.infer<typeof QueueStatusSchema>

export const QueueSchema = z
  .object({
    Name: z
      .intersection(
        CommonNameLength127Schema,
        z.any().meta({ description: 'The name of the queue.' }),
      )
      .exactOptional(),
    QueueArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the queue.' }),
      )
      .exactOptional(),
    QueueId: z
      .intersection(QueueIdSchema, z.any().meta({ description: 'The identifier for the queue.' }))
      .exactOptional(),
    Description: z
      .intersection(
        QueueDescriptionSchema,
        z.any().meta({ description: 'The description of the queue.' }),
      )
      .exactOptional(),
    OutboundCallerConfig: z
      .intersection(
        OutboundCallerConfigSchema,
        z
          .any()
          .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' }),
      )
      .exactOptional(),
    HoursOfOperationId: z
      .intersection(
        HoursOfOperationIdSchema,
        z.any().meta({ description: 'The identifier for the hours of operation.' }),
      )
      .exactOptional(),
    MaxContacts: z
      .intersection(
        QueueMaxContactsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of contacts that can be in the queue before it is considered full.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(QueueStatusSchema, z.any().meta({ description: 'The status of the queue.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a queue.' })
  .meta({ ref: 'Queue' })

export type Queue = z.infer<typeof QueueSchema>

export const DescribeQueueResponseSchema = z
  .object({
    Queue: z
      .intersection(QueueSchema, z.any().meta({ description: 'The name of the queue.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeQueueResponse' })

export type DescribeQueueResponse = z.infer<typeof DescribeQueueResponseSchema>

export const QuickConnectNameSchema = z.string().min(1).max(127).meta({ ref: 'QuickConnectName' })

export type QuickConnectName = z.infer<typeof QuickConnectNameSchema>

export const QuickConnectDescriptionSchema = z
  .string()
  .min(1)
  .max(250)
  .meta({ ref: 'QuickConnectDescription' })

export type QuickConnectDescription = z.infer<typeof QuickConnectDescriptionSchema>

export const QuickConnectConfigSchema = z
  .object({
    QuickConnectType: z.intersection(
      QuickConnectTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
        }),
    ),
    UserConfig: z
      .intersection(
        UserQuickConnectConfigSchema,
        z
          .any()
          .meta({
            description:
              'The user configuration. This is required only if QuickConnectType is USER.',
          }),
      )
      .exactOptional(),
    QueueConfig: z
      .intersection(
        QueueQuickConnectConfigSchema,
        z
          .any()
          .meta({
            description:
              'The queue configuration. This is required only if QuickConnectType is QUEUE.',
          }),
      )
      .exactOptional(),
    PhoneConfig: z
      .intersection(
        PhoneNumberQuickConnectConfigSchema,
        z
          .any()
          .meta({
            description:
              'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains configuration settings for a quick connect.' })
  .meta({ ref: 'QuickConnectConfig' })

export type QuickConnectConfig = z.infer<typeof QuickConnectConfigSchema>

export const QuickConnectSchema = z
  .object({
    QuickConnectARN: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the quick connect.' }),
      )
      .exactOptional(),
    QuickConnectId: z
      .intersection(
        QuickConnectIdSchema,
        z.any().meta({ description: 'The identifier for the quick connect.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        QuickConnectNameSchema,
        z.any().meta({ description: 'The name of the quick connect.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        QuickConnectDescriptionSchema,
        z.any().meta({ description: 'The description.' }),
      )
      .exactOptional(),
    QuickConnectConfig: z
      .intersection(
        QuickConnectConfigSchema,
        z.any().meta({ description: 'Contains information about the quick connect.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a quick connect.' })
  .meta({ ref: 'QuickConnect' })

export type QuickConnect = z.infer<typeof QuickConnectSchema>

export const DescribeQuickConnectResponseSchema = z
  .object({
    QuickConnect: z
      .intersection(
        QuickConnectSchema,
        z.any().meta({ description: 'Information about the quick connect.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeQuickConnectResponse' })

export type DescribeQuickConnectResponse = z.infer<typeof DescribeQuickConnectResponseSchema>

export const RoutingProfileNameSchema = z
  .string()
  .min(1)
  .max(127)
  .meta({ ref: 'RoutingProfileName' })

export type RoutingProfileName = z.infer<typeof RoutingProfileNameSchema>

export const RoutingProfileDescriptionSchema = z
  .string()
  .min(1)
  .max(250)
  .meta({ ref: 'RoutingProfileDescription' })

export type RoutingProfileDescription = z.infer<typeof RoutingProfileDescriptionSchema>

export const MediaConcurrenciesSchema = z
  .array(MediaConcurrencySchema)
  .meta({ ref: 'MediaConcurrencies' })

export type MediaConcurrencies = z.infer<typeof MediaConcurrenciesSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const RoutingProfileSchema = z
  .object({
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        RoutingProfileNameSchema,
        z.any().meta({ description: 'The name of the routing profile.' }),
      )
      .exactOptional(),
    RoutingProfileArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the routing profile.' }),
      )
      .exactOptional(),
    RoutingProfileId: z
      .intersection(
        RoutingProfileIdSchema,
        z.any().meta({ description: 'The identifier of the routing profile.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        RoutingProfileDescriptionSchema,
        z.any().meta({ description: 'The description of the routing profile.' }),
      )
      .exactOptional(),
    MediaConcurrencies: z
      .intersection(
        MediaConcurrenciesSchema,
        z
          .any()
          .meta({
            description:
              'The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.',
          }),
      )
      .exactOptional(),
    DefaultOutboundQueueId: z
      .intersection(
        QueueIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the default outbound queue for this routing profile.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
    NumberOfAssociatedQueues: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of associated queues in routing profile.' }),
      )
      .exactOptional(),
    NumberOfAssociatedUsers: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of associated users in routing profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a routing profile.' })
  .meta({ ref: 'RoutingProfile' })

export type RoutingProfile = z.infer<typeof RoutingProfileSchema>

export const DescribeRoutingProfileResponseSchema = z
  .object({
    RoutingProfile: z
      .intersection(RoutingProfileSchema, z.any().meta({ description: 'The routing profile.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRoutingProfileResponse' })

export type DescribeRoutingProfileResponse = z.infer<typeof DescribeRoutingProfileResponseSchema>

export const RuleNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z._-]+/)
  .min(1)
  .max(200)
  .meta({ ref: 'RuleName' })

export type RuleName = z.infer<typeof RuleNameSchema>

export const RuleTriggerEventSourceSchema = z
  .object({
    EventSourceName: z.intersection(
      EventSourceNameSchema,
      z.any().meta({ description: 'The name of the event source.' }),
    ),
    IntegrationAssociationId: z
      .intersection(
        IntegrationAssociationIdSchema,
        z.any().meta({ description: 'The identifier for the integration association.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
  })
  .meta({ ref: 'RuleTriggerEventSource' })

export type RuleTriggerEventSource = z.infer<typeof RuleTriggerEventSourceSchema>

export const RuleFunctionSchema = z.string().meta({ ref: 'RuleFunction' })

export type RuleFunction = z.infer<typeof RuleFunctionSchema>

export const RuleActionsSchema = z.array(RuleActionSchema).meta({ ref: 'RuleActions' })

export type RuleActions = z.infer<typeof RuleActionsSchema>

export const RulePublishStatusSchema = z
  .enum(['DRAFT', 'PUBLISHED'])
  .meta({ ref: 'RulePublishStatus' })

export type RulePublishStatus = z.infer<typeof RulePublishStatusSchema>

export const RuleSchema = z
  .object({
    Name: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
    RuleId: z.intersection(
      RuleIdSchema,
      z.any().meta({ description: 'A unique identifier for the rule.' }),
    ),
    RuleArn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ),
    TriggerEventSource: z.intersection(
      RuleTriggerEventSourceSchema,
      z.any().meta({ description: 'The event source to trigger the rule.' }),
    ),
    Function: z.intersection(
      RuleFunctionSchema,
      z.any().meta({ description: 'The conditions of the rule.' }),
    ),
    Actions: z.intersection(
      RuleActionsSchema,
      z.any().meta({ description: 'A list of actions to be run when the rule is triggered.' }),
    ),
    PublishStatus: z.intersection(
      RulePublishStatusSchema,
      z.any().meta({ description: 'The publish status of the rule.' }),
    ),
    CreatedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp for when the rule was created.' }),
    ),
    LastUpdatedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp for the when the rule was last updated.' }),
    ),
    LastUpdatedBy: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the user who last updated the rule.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a rule.' })
  .meta({ ref: 'Rule' })

export type Rule = z.infer<typeof RuleSchema>

export const DescribeRuleResponseSchema = z
  .object({
    Rule: z.intersection(RuleSchema, z.any().meta({ description: 'Information about the rule.' })),
  })
  .meta({ ref: 'DescribeRuleResponse' })

export type DescribeRuleResponse = z.infer<typeof DescribeRuleResponseSchema>

export const SecurityProfileNameSchema = z.string().meta({ ref: 'SecurityProfileName' })

export type SecurityProfileName = z.infer<typeof SecurityProfileNameSchema>

export const SecurityProfileDescriptionSchema = z
  .string()
  .max(250)
  .meta({ ref: 'SecurityProfileDescription' })

export type SecurityProfileDescription = z.infer<typeof SecurityProfileDescriptionSchema>

export const AllowedAccessControlTagsSchema = z
  .record(z.string(), SecurityProfilePolicyValueSchema)
  .meta({ ref: 'AllowedAccessControlTags' })

export type AllowedAccessControlTags = z.infer<typeof AllowedAccessControlTagsSchema>

export const TagRestrictedResourceListSchema = z
  .array(TagRestrictedResourceNameSchema)
  .max(10)
  .meta({ ref: 'TagRestrictedResourceList' })

export type TagRestrictedResourceList = z.infer<typeof TagRestrictedResourceListSchema>

export const SecurityProfileSchema = z
  .object({
    Id: z
      .intersection(
        SecurityProfileIdSchema,
        z.any().meta({ description: 'The identifier for the security profile.' }),
      )
      .exactOptional(),
    OrganizationResourceId: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({ description: 'The organization resource identifier for the security profile.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the secruity profile.' }),
      )
      .exactOptional(),
    SecurityProfileName: z
      .intersection(
        SecurityProfileNameSchema,
        z.any().meta({ description: 'The name for the security profile.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        SecurityProfileDescriptionSchema,
        z.any().meta({ description: 'The description of the security profile.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
    AllowedAccessControlTags: z
      .intersection(
        AllowedAccessControlTagsSchema,
        z
          .any()
          .meta({
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          }),
      )
      .exactOptional(),
    TagRestrictedResources: z
      .intersection(
        TagRestrictedResourceListSchema,
        z
          .any()
          .meta({
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a security profile.' })
  .meta({ ref: 'SecurityProfile' })

export type SecurityProfile = z.infer<typeof SecurityProfileSchema>

export const DescribeSecurityProfileResponseSchema = z
  .object({
    SecurityProfile: z
      .intersection(SecurityProfileSchema, z.any().meta({ description: 'The security profile.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeSecurityProfileResponse' })

export type DescribeSecurityProfileResponse = z.infer<typeof DescribeSecurityProfileResponseSchema>

export const Name128Schema = z
  .string()
  .regex(/(^[\S].*[\S]$)|(^[\S]$)/)
  .min(1)
  .max(128)
  .meta({ ref: 'Name128' })

export type Name128 = z.infer<typeof Name128Schema>

export const Description250Schema = z
  .string()
  .regex(/(^[\S].*[\S]$)|(^[\S]$)/)
  .min(1)
  .max(250)
  .meta({ ref: 'Description250' })

export type Description250 = z.infer<typeof Description250Schema>

export const InstanceArnSchema = z
  .string()
  .regex(
    /arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9-]{1}:[0-9]{1,20}:instance\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
  )
  .meta({ ref: 'InstanceArn' })

export type InstanceArn = z.infer<typeof InstanceArnSchema>

export const TrafficDistributionGroupStatusSchema = z
  .enum([
    'CREATION_IN_PROGRESS',
    'ACTIVE',
    'CREATION_FAILED',
    'PENDING_DELETION',
    'DELETION_FAILED',
    'UPDATE_IN_PROGRESS',
  ])
  .meta({ ref: 'TrafficDistributionGroupStatus' })

export type TrafficDistributionGroupStatus = z.infer<typeof TrafficDistributionGroupStatusSchema>

export const TrafficDistributionGroupSchema = z
  .object({
    Id: z
      .intersection(
        TrafficDistributionGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        TrafficDistributionGroupArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        Name128Schema,
        z.any().meta({ description: 'The name of the traffic distribution group.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        Description250Schema,
        z.any().meta({ description: 'The description of the traffic distribution group.' }),
      )
      .exactOptional(),
    InstanceArn: z
      .intersection(
        InstanceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN).' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TrafficDistributionGroupStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the traffic distribution group.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>ACTIVE</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has succeeded.</p> </li> <li> <p> <code>CREATION_FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>PENDING_DELETION</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>DELETION_FAILED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdateTrafficDistributionGroup.html">UpdateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a traffic distribution group.' })
  .meta({ ref: 'TrafficDistributionGroup' })

export type TrafficDistributionGroup = z.infer<typeof TrafficDistributionGroupSchema>

export const DescribeTrafficDistributionGroupResponseSchema = z
  .object({
    TrafficDistributionGroup: z
      .intersection(
        TrafficDistributionGroupSchema,
        z.any().meta({ description: 'Information about the traffic distribution group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeTrafficDistributionGroupResponse' })

export type DescribeTrafficDistributionGroupResponse = z.infer<
  typeof DescribeTrafficDistributionGroupResponseSchema
>

export const AgentUsernameSchema = z.string().min(1).max(100).meta({ ref: 'AgentUsername' })

export type AgentUsername = z.infer<typeof AgentUsernameSchema>

export const UserIdentityInfoSchema = z
  .object({
    FirstName: z
      .intersection(
        AgentFirstNameSchema,
        z
          .any()
          .meta({
            description:
              'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
          }),
      )
      .exactOptional(),
    LastName: z
      .intersection(
        AgentLastNameSchema,
        z
          .any()
          .meta({
            description:
              'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
          }),
      )
      .exactOptional(),
    Email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
          }),
      )
      .exactOptional(),
    SecondaryEmail: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
          }),
      )
      .exactOptional(),
    Mobile: z
      .intersection(PhoneNumberSchema, z.any().meta({ description: "The user's mobile number." }))
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the identity of a user.' })
  .meta({ ref: 'UserIdentityInfo' })

export type UserIdentityInfo = z.infer<typeof UserIdentityInfoSchema>

export const UserPhoneConfigSchema = z
  .object({
    PhoneType: z.intersection(PhoneTypeSchema, z.any().meta({ description: 'The phone type.' })),
    AutoAccept: z
      .intersection(AutoAcceptSchema, z.any().meta({ description: 'The Auto accept setting.' }))
      .exactOptional(),
    AfterContactWorkTimeLimit: z
      .intersection(
        AfterContactWorkTimeLimitSchema,
        z
          .any()
          .meta({
            description:
              '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
          }),
      )
      .exactOptional(),
    DeskPhoneNumber: z
      .intersection(
        PhoneNumberSchema,
        z.any().meta({ description: "The phone number for the user's desk phone." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the phone configuration settings for a user.' })
  .meta({ ref: 'UserPhoneConfig' })

export type UserPhoneConfig = z.infer<typeof UserPhoneConfigSchema>

export const DirectoryUserIdSchema = z.string().meta({ ref: 'DirectoryUserId' })

export type DirectoryUserId = z.infer<typeof DirectoryUserIdSchema>

export const SecurityProfileIdsSchema = z
  .array(SecurityProfileIdSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'SecurityProfileIds' })

export type SecurityProfileIds = z.infer<typeof SecurityProfileIdsSchema>

export const UserSchema = z
  .object({
    Id: z
      .intersection(
        UserIdSchema,
        z.any().meta({ description: 'The identifier of the user account.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user account.' }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        AgentUsernameSchema,
        z.any().meta({ description: 'The user name assigned to the user account.' }),
      )
      .exactOptional(),
    IdentityInfo: z
      .intersection(
        UserIdentityInfoSchema,
        z.any().meta({ description: 'Information about the user identity.' }),
      )
      .exactOptional(),
    PhoneConfig: z
      .intersection(
        UserPhoneConfigSchema,
        z.any().meta({ description: 'Information about the phone configuration for the user.' }),
      )
      .exactOptional(),
    DirectoryUserId: z
      .intersection(
        DirectoryUserIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the user account in the directory used for identity management.',
          }),
      )
      .exactOptional(),
    SecurityProfileIds: z
      .intersection(
        SecurityProfileIdsSchema,
        z.any().meta({ description: 'The identifiers of the security profiles for the user.' }),
      )
      .exactOptional(),
    RoutingProfileId: z
      .intersection(
        RoutingProfileIdSchema,
        z.any().meta({ description: 'The identifier of the routing profile for the user.' }),
      )
      .exactOptional(),
    HierarchyGroupId: z
      .intersection(
        HierarchyGroupIdSchema,
        z.any().meta({ description: 'The identifier of the hierarchy group for the user.' }),
      )
      .exactOptional(),
    Tags: z.intersection(TagMapSchema, z.any().meta({ description: 'The tags.' })).exactOptional(),
  })
  .meta({
    description: 'Contains information about a user account for an Amazon Connect instance.',
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const DescribeUserResponseSchema = z
  .object({
    User: z
      .intersection(
        UserSchema,
        z
          .any()
          .meta({ description: 'Information about the user account and configuration settings.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUserResponse' })

export type DescribeUserResponse = z.infer<typeof DescribeUserResponseSchema>

export const HierarchyGroupNameSchema = z.string().meta({ ref: 'HierarchyGroupName' })

export type HierarchyGroupName = z.infer<typeof HierarchyGroupNameSchema>

export const HierarchyLevelIdSchema = z.string().meta({ ref: 'HierarchyLevelId' })

export type HierarchyLevelId = z.infer<typeof HierarchyLevelIdSchema>

export const HierarchyGroupSummarySchema = z
  .object({
    Id: z
      .intersection(
        HierarchyGroupIdSchema,
        z.any().meta({ description: 'The identifier of the hierarchy group.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the hierarchy group.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        HierarchyGroupNameSchema,
        z.any().meta({ description: 'The name of the hierarchy group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about a hierarchy group.' })
  .meta({ ref: 'HierarchyGroupSummary' })

export type HierarchyGroupSummary = z.infer<typeof HierarchyGroupSummarySchema>

export const HierarchyPathSchema = z
  .object({
    LevelOne: z
      .intersection(
        HierarchyGroupSummarySchema,
        z.any().meta({ description: 'Information about level one.' }),
      )
      .exactOptional(),
    LevelTwo: z
      .intersection(
        HierarchyGroupSummarySchema,
        z.any().meta({ description: 'Information about level two.' }),
      )
      .exactOptional(),
    LevelThree: z
      .intersection(
        HierarchyGroupSummarySchema,
        z.any().meta({ description: 'Information about level three.' }),
      )
      .exactOptional(),
    LevelFour: z
      .intersection(
        HierarchyGroupSummarySchema,
        z.any().meta({ description: 'Information about level four.' }),
      )
      .exactOptional(),
    LevelFive: z
      .intersection(
        HierarchyGroupSummarySchema,
        z.any().meta({ description: 'Information about level five.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the levels of a hierarchy group.' })
  .meta({ ref: 'HierarchyPath' })

export type HierarchyPath = z.infer<typeof HierarchyPathSchema>

export const HierarchyGroupSchema = z
  .object({
    Id: z
      .intersection(
        HierarchyGroupIdSchema,
        z.any().meta({ description: 'The identifier of the hierarchy group.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the hierarchy group.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        HierarchyGroupNameSchema,
        z.any().meta({ description: 'The name of the hierarchy group.' }),
      )
      .exactOptional(),
    LevelId: z
      .intersection(
        HierarchyLevelIdSchema,
        z.any().meta({ description: 'The identifier of the level in the hierarchy group.' }),
      )
      .exactOptional(),
    HierarchyPath: z
      .intersection(
        HierarchyPathSchema,
        z.any().meta({ description: 'Information about the levels in the hierarchy group.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a hierarchy group.' })
  .meta({ ref: 'HierarchyGroup' })

export type HierarchyGroup = z.infer<typeof HierarchyGroupSchema>

export const DescribeUserHierarchyGroupResponseSchema = z
  .object({
    HierarchyGroup: z
      .intersection(
        HierarchyGroupSchema,
        z.any().meta({ description: 'Information about the hierarchy group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUserHierarchyGroupResponse' })

export type DescribeUserHierarchyGroupResponse = z.infer<
  typeof DescribeUserHierarchyGroupResponseSchema
>

export const HierarchyLevelNameSchema = z.string().meta({ ref: 'HierarchyLevelName' })

export type HierarchyLevelName = z.infer<typeof HierarchyLevelNameSchema>

export const HierarchyLevelSchema = z
  .object({
    Id: z
      .intersection(
        HierarchyLevelIdSchema,
        z.any().meta({ description: 'The identifier of the hierarchy level.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the hierarchy level.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        HierarchyLevelNameSchema,
        z.any().meta({ description: 'The name of the hierarchy level.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a hierarchy level.' })
  .meta({ ref: 'HierarchyLevel' })

export type HierarchyLevel = z.infer<typeof HierarchyLevelSchema>

export const HierarchyStructureSchema = z
  .object({
    LevelOne: z
      .intersection(
        HierarchyLevelSchema,
        z.any().meta({ description: 'Information about level one.' }),
      )
      .exactOptional(),
    LevelTwo: z
      .intersection(
        HierarchyLevelSchema,
        z.any().meta({ description: 'Information about level two.' }),
      )
      .exactOptional(),
    LevelThree: z
      .intersection(
        HierarchyLevelSchema,
        z.any().meta({ description: 'Information about level three.' }),
      )
      .exactOptional(),
    LevelFour: z
      .intersection(
        HierarchyLevelSchema,
        z.any().meta({ description: 'Information about level four.' }),
      )
      .exactOptional(),
    LevelFive: z
      .intersection(
        HierarchyLevelSchema,
        z.any().meta({ description: 'Information about level five.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a hierarchy structure.' })
  .meta({ ref: 'HierarchyStructure' })

export type HierarchyStructure = z.infer<typeof HierarchyStructureSchema>

export const DescribeUserHierarchyStructureResponseSchema = z
  .object({
    HierarchyStructure: z
      .intersection(
        HierarchyStructureSchema,
        z.any().meta({ description: 'Information about the hierarchy structure.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUserHierarchyStructureResponse' })

export type DescribeUserHierarchyStructureResponse = z.infer<
  typeof DescribeUserHierarchyStructureResponseSchema
>

export const VocabularyNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z._-]+/)
  .min(1)
  .max(140)
  .meta({ ref: 'VocabularyName' })

export type VocabularyName = z.infer<typeof VocabularyNameSchema>

export const VocabularyLanguageCodeSchema = z
  .enum([
    'ar-AE',
    'de-CH',
    'de-DE',
    'en-AB',
    'en-AU',
    'en-GB',
    'en-IE',
    'en-IN',
    'en-US',
    'en-WL',
    'es-ES',
    'es-US',
    'fr-CA',
    'fr-FR',
    'hi-IN',
    'it-IT',
    'ja-JP',
    'ko-KR',
    'pt-BR',
    'pt-PT',
    'zh-CN',
    'en-NZ',
    'en-ZA',
  ])
  .meta({ ref: 'VocabularyLanguageCode' })

export type VocabularyLanguageCode = z.infer<typeof VocabularyLanguageCodeSchema>

export const VocabularyLastModifiedTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'VocabularyLastModifiedTime' })

export type VocabularyLastModifiedTime = z.infer<typeof VocabularyLastModifiedTimeSchema>

export const VocabularyFailureReasonSchema = z.string().meta({ ref: 'VocabularyFailureReason' })

export type VocabularyFailureReason = z.infer<typeof VocabularyFailureReasonSchema>

export const VocabularyContentSchema = z
  .string()
  .min(1)
  .max(60000)
  .meta({ ref: 'VocabularyContent' })

export type VocabularyContent = z.infer<typeof VocabularyContentSchema>

export const VocabularySchema = z
  .object({
    Name: z.intersection(
      VocabularyNameSchema,
      z.any().meta({ description: 'A unique name of the custom vocabulary.' }),
    ),
    Id: z.intersection(
      VocabularyIdSchema,
      z.any().meta({ description: 'The identifier of the custom vocabulary.' }),
    ),
    Arn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the custom vocabulary.' }),
    ),
    LanguageCode: z.intersection(
      VocabularyLanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        }),
    ),
    State: z.intersection(
      VocabularyStateSchema,
      z.any().meta({ description: 'The current state of the custom vocabulary.' }),
    ),
    LastModifiedTime: z.intersection(
      VocabularyLastModifiedTimeSchema,
      z.any().meta({ description: 'The timestamp when the custom vocabulary was last modified.' }),
    ),
    FailureReason: z
      .intersection(
        VocabularyFailureReasonSchema,
        z.any().meta({ description: 'The reason why the custom vocabulary was not created.' }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        VocabularyContentSchema,
        z
          .any()
          .meta({
            description:
              'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a custom vocabulary.' })
  .meta({ ref: 'Vocabulary' })

export type Vocabulary = z.infer<typeof VocabularySchema>

export const DescribeVocabularyResponseSchema = z
  .object({
    Vocabulary: z.intersection(
      VocabularySchema,
      z
        .any()
        .meta({
          description:
            'A list of specific words that you want Contact Lens for Amazon Connect to recognize in your audio input. They are generally domain-specific words and phrases, words that Contact Lens is not recognizing, or proper nouns.',
        }),
    ),
  })
  .meta({ ref: 'DescribeVocabularyResponse' })

export type DescribeVocabularyResponse = z.infer<typeof DescribeVocabularyResponseSchema>

export const DismissUserContactResponseSchema = z
  .object({})
  .meta({ ref: 'DismissUserContactResponse' })

export type DismissUserContactResponse = z.infer<typeof DismissUserContactResponseSchema>

export const AttributeValueSchema = z.string().min(0).max(32767).meta({ ref: 'AttributeValue' })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const AttributesSchema = z
  .record(z.string(), AttributeValueSchema)
  .meta({ ref: 'Attributes' })

export type Attributes = z.infer<typeof AttributesSchema>

export const GetContactAttributesResponseSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributesSchema,
        z.any().meta({ description: 'Information about the attributes.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetContactAttributesResponse' })

export type GetContactAttributesResponse = z.infer<typeof GetContactAttributesResponseSchema>

export const NextTokenSchema = z.string().meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const QueueReferenceSchema = z
  .object({
    Id: z
      .intersection(QueueIdSchema, z.any().meta({ description: 'The identifier of the queue.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the queue.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about a queue resource for which metrics are returned.',
  })
  .meta({ ref: 'QueueReference' })

export type QueueReference = z.infer<typeof QueueReferenceSchema>

export const RoutingProfileReferenceSchema = z
  .object({
    Id: z
      .intersection(
        RoutingProfileIdSchema,
        z.any().meta({ description: 'The identifier of the routing profile.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the routing profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the routing profile assigned to the user.' })
  .meta({ ref: 'RoutingProfileReference' })

export type RoutingProfileReference = z.infer<typeof RoutingProfileReferenceSchema>

export const DimensionsSchema = z
  .object({
    Queue: z
      .intersection(
        QueueReferenceSchema,
        z
          .any()
          .meta({ description: 'Information about the queue for which metrics are returned.' }),
      )
      .exactOptional(),
    Channel: z
      .intersection(
        ChannelSchema,
        z.any().meta({ description: 'The channel used for grouping and filters.' }),
      )
      .exactOptional(),
    RoutingProfile: RoutingProfileReferenceSchema.exactOptional(),
  })
  .meta({ description: 'Contains information about the dimensions for a set of metrics.' })
  .meta({ ref: 'Dimensions' })

export type Dimensions = z.infer<typeof DimensionsSchema>

export const CurrentMetricNameSchema = z
  .enum([
    'AGENTS_ONLINE',
    'AGENTS_AVAILABLE',
    'AGENTS_ON_CALL',
    'AGENTS_NON_PRODUCTIVE',
    'AGENTS_AFTER_CONTACT_WORK',
    'AGENTS_ERROR',
    'AGENTS_STAFFED',
    'CONTACTS_IN_QUEUE',
    'OLDEST_CONTACT_AGE',
    'CONTACTS_SCHEDULED',
    'AGENTS_ON_CONTACT',
    'SLOTS_ACTIVE',
    'SLOTS_AVAILABLE',
  ])
  .meta({ description: 'The current metric names.' })
  .meta({ ref: 'CurrentMetricName' })

export type CurrentMetricName = z.infer<typeof CurrentMetricNameSchema>

export const UnitSchema = z.enum(['SECONDS', 'COUNT', 'PERCENT']).meta({ ref: 'Unit' })

export type Unit = z.infer<typeof UnitSchema>

export const CurrentMetricSchema = z
  .object({
    Name: z
      .intersection(
        CurrentMetricNameSchema,
        z.any().meta({ description: 'The name of the metric.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(UnitSchema, z.any().meta({ description: 'The unit for the metric.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a real-time metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
  })
  .meta({ ref: 'CurrentMetric' })

export type CurrentMetric = z.infer<typeof CurrentMetricSchema>

export const ValueSchema = z.number().meta({ ref: 'Value' })

export type Value = z.infer<typeof ValueSchema>

export const CurrentMetricDataSchema = z
  .object({
    Metric: z
      .intersection(
        CurrentMetricSchema,
        z.any().meta({ description: 'Information about the metric.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(ValueSchema, z.any().meta({ description: 'The value of the metric.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the data for a real-time metric.' })
  .meta({ ref: 'CurrentMetricData' })

export type CurrentMetricData = z.infer<typeof CurrentMetricDataSchema>

export const CurrentMetricDataCollectionsSchema = z
  .array(CurrentMetricDataSchema)
  .meta({ ref: 'CurrentMetricDataCollections' })

export type CurrentMetricDataCollections = z.infer<typeof CurrentMetricDataCollectionsSchema>

export const CurrentMetricResultSchema = z
  .object({
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z.any().meta({ description: 'The dimensions for the metrics.' }),
      )
      .exactOptional(),
    Collections: z
      .intersection(
        CurrentMetricDataCollectionsSchema,
        z.any().meta({ description: 'The set of metrics.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a set of real-time metrics.' })
  .meta({ ref: 'CurrentMetricResult' })

export type CurrentMetricResult = z.infer<typeof CurrentMetricResultSchema>

export const CurrentMetricResultsSchema = z
  .array(CurrentMetricResultSchema)
  .meta({ ref: 'CurrentMetricResults' })

export type CurrentMetricResults = z.infer<typeof CurrentMetricResultsSchema>

export const ApproximateTotalCountSchema = z.int().meta({ ref: 'ApproximateTotalCount' })

export type ApproximateTotalCount = z.infer<typeof ApproximateTotalCountSchema>

export const GetCurrentMetricDataResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If there are additional results, this is the token for the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
          }),
      )
      .exactOptional(),
    MetricResults: z
      .intersection(
        CurrentMetricResultsSchema,
        z.any().meta({ description: 'Information about the real-time metrics.' }),
      )
      .exactOptional(),
    DataSnapshotTime: z
      .intersection(
        Timestamp2Schema,
        z
          .any()
          .meta({
            description: 'The time at which the metrics were retrieved and cached for pagination.',
          }),
      )
      .exactOptional(),
    ApproximateTotalCount: z
      .intersection(
        ApproximateTotalCountSchema,
        z
          .any()
          .meta({
            description: 'The total count of the result, regardless of the current page size. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCurrentMetricDataResponse' })

export type GetCurrentMetricDataResponse = z.infer<typeof GetCurrentMetricDataResponseSchema>

export const QueuesSchema = z.array(QueueIdSchema).min(1).max(100).meta({ ref: 'Queues' })

export type Queues = z.infer<typeof QueuesSchema>

export const ChannelsSchema = z.array(ChannelSchema).max(3).meta({ ref: 'Channels' })

export type Channels = z.infer<typeof ChannelsSchema>

export const RoutingProfilesSchema = z
  .array(RoutingProfileIdSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'RoutingProfiles' })

export type RoutingProfiles = z.infer<typeof RoutingProfilesSchema>

export const GroupingSchema = z
  .enum(['QUEUE', 'CHANNEL', 'ROUTING_PROFILE'])
  .meta({ ref: 'Grouping' })

export type Grouping = z.infer<typeof GroupingSchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING']).meta({ ref: 'SortOrder' })

export type SortOrder = z.infer<typeof SortOrderSchema>

export const CurrentMetricSortCriteriaSchema = z
  .object({
    SortByMetric: CurrentMetricNameSchema.exactOptional(),
    SortOrder: z
      .intersection(SortOrderSchema, z.any().meta({ description: 'The way to sort.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The way to sort the resulting response based on metrics. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.',
  })
  .meta({ ref: 'CurrentMetricSortCriteria' })

export type CurrentMetricSortCriteria = z.infer<typeof CurrentMetricSortCriteriaSchema>

export const UserReferenceSchema = z
  .object({
    Id: z
      .intersection(
        UserIdSchema,
        z.any().meta({ description: 'The unique identifier for the user.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the user.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the user.' })
  .meta({ ref: 'UserReference' })

export type UserReference = z.infer<typeof UserReferenceSchema>

export const HierarchyGroupSummaryReferenceSchema = z
  .object({
    Id: z
      .intersection(
        HierarchyGroupIdSchema,
        z.any().meta({ description: 'The unique identifier for the hierarchy group.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the hierarchy group. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the hierarchy group.' })
  .meta({ ref: 'HierarchyGroupSummaryReference' })

export type HierarchyGroupSummaryReference = z.infer<typeof HierarchyGroupSummaryReferenceSchema>

export const HierarchyPathReferenceSchema = z
  .object({
    LevelOne: z
      .intersection(
        HierarchyGroupSummaryReferenceSchema,
        z.any().meta({ description: 'Information about level one.' }),
      )
      .exactOptional(),
    LevelTwo: z
      .intersection(
        HierarchyGroupSummaryReferenceSchema,
        z.any().meta({ description: 'Information about level two.' }),
      )
      .exactOptional(),
    LevelThree: z
      .intersection(
        HierarchyGroupSummaryReferenceSchema,
        z.any().meta({ description: 'Information about level three.' }),
      )
      .exactOptional(),
    LevelFour: z
      .intersection(
        HierarchyGroupSummaryReferenceSchema,
        z.any().meta({ description: 'Information about level four.' }),
      )
      .exactOptional(),
    LevelFive: z
      .intersection(
        HierarchyGroupSummaryReferenceSchema,
        z.any().meta({ description: 'Information about level five.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the levels in the hierarchy group.' })
  .meta({ ref: 'HierarchyPathReference' })

export type HierarchyPathReference = z.infer<typeof HierarchyPathReferenceSchema>

export const AgentStatusReferenceSchema = z
  .object({
    StatusStartTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: "The start timestamp of the agent's status." }),
      )
      .exactOptional(),
    StatusArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: "The Amazon Resource Name (ARN) of the agent's status." }),
      )
      .exactOptional(),
    StatusName: z
      .intersection(
        AgentStatusNameSchema,
        z.any().meta({ description: 'The name of the agent status.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Information about the agent's status." })
  .meta({ ref: 'AgentStatusReference' })

export type AgentStatusReference = z.infer<typeof AgentStatusReferenceSchema>

export const IntegerCountSchema = z.int().min(0).meta({ ref: 'IntegerCount' })

export type IntegerCount = z.infer<typeof IntegerCountSchema>

export const ChannelToCountMapSchema = z
  .record(z.string(), IntegerCountSchema)
  .meta({ ref: 'ChannelToCountMap' })

export type ChannelToCountMap = z.infer<typeof ChannelToCountMapSchema>

export const ContactStateSchema = z
  .enum([
    'INCOMING',
    'PENDING',
    'CONNECTING',
    'CONNECTED',
    'CONNECTED_ONHOLD',
    'MISSED',
    'ERROR',
    'ENDED',
    'REJECTED',
  ])
  .meta({ ref: 'ContactState' })

export type ContactState = z.infer<typeof ContactStateSchema>

export const AgentContactReferenceSchema = z
  .object({
    ContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the contact in this instance of Amazon Connect. ',
          }),
      )
      .exactOptional(),
    Channel: z
      .intersection(ChannelSchema, z.any().meta({ description: 'The channel of the contact.' }))
      .exactOptional(),
    InitiationMethod: z
      .intersection(
        ContactInitiationMethodSchema,
        z.any().meta({ description: 'How the contact was initiated.' }),
      )
      .exactOptional(),
    AgentContactState: z
      .intersection(
        ContactStateSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">state of the contact</a>.',
          }),
      )
      .exactOptional(),
    StateStartTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The epoch timestamp when the contact state started.' }),
      )
      .exactOptional(),
    ConnectedToAgentTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the contact was connected to an agent.' }),
      )
      .exactOptional(),
    Queue: QueueReferenceSchema.exactOptional(),
  })
  .meta({
    description:
      'Information about the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_Contact.html">contact</a> associated to the user.',
  })
  .meta({ ref: 'AgentContactReference' })

export type AgentContactReference = z.infer<typeof AgentContactReferenceSchema>

export const AgentContactReferenceListSchema = z
  .array(AgentContactReferenceSchema)
  .meta({ ref: 'AgentContactReferenceList' })

export type AgentContactReferenceList = z.infer<typeof AgentContactReferenceListSchema>

export const UserDataSchema = z
  .object({
    User: z
      .intersection(
        UserReferenceSchema,
        z
          .any()
          .meta({
            description:
              'Information about the user for the data that is returned. It contains the <code>resourceId</code> and ARN of the user. ',
          }),
      )
      .exactOptional(),
    RoutingProfile: z
      .intersection(
        RoutingProfileReferenceSchema,
        z
          .any()
          .meta({
            description: 'Information about the routing profile that is assigned to the user.',
          }),
      )
      .exactOptional(),
    HierarchyPath: z
      .intersection(
        HierarchyPathReferenceSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the levels of a hierarchy group assigned to a user.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AgentStatusReferenceSchema,
        z
          .any()
          .meta({
            description:
              'The status of the agent that they manually set in their Contact Control Panel (CCP), or that the supervisor manually changes in the real-time metrics report.',
          }),
      )
      .exactOptional(),
    AvailableSlotsByChannel: z
      .intersection(
        ChannelToCountMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of available slots by channel. The key is a channel name. The value is an integer: the available number of slots. ',
          }),
      )
      .exactOptional(),
    MaxSlotsByChannel: z
      .intersection(
        ChannelToCountMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of maximum slots by channel. The key is a channel name. The value is an integer: the maximum number of slots. This is calculated from <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_MediaConcurrency.html">MediaConcurrency</a> of the <code>RoutingProfile</code> assigned to the agent. ',
          }),
      )
      .exactOptional(),
    ActiveSlotsByChannel: z
      .intersection(
        ChannelToCountMapSchema,
        z
          .any()
          .meta({
            description:
              ' A map of active slots by channel. The key is a channel name. The value is an integer: the number of active slots. ',
          }),
      )
      .exactOptional(),
    Contacts: z
      .intersection(
        AgentContactReferenceListSchema,
        z.any().meta({ description: 'A list of contact reference information.' }),
      )
      .exactOptional(),
    NextStatus: z
      .intersection(
        AgentStatusNameSchema,
        z.any().meta({ description: 'The Next status of the agent.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data for a user.' })
  .meta({ ref: 'UserData' })

export type UserData = z.infer<typeof UserDataSchema>

export const UserDataListSchema = z.array(UserDataSchema).meta({ ref: 'UserDataList' })

export type UserDataList = z.infer<typeof UserDataListSchema>

export const GetCurrentUserDataResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    UserDataList: z
      .intersection(
        UserDataListSchema,
        z.any().meta({ description: 'A list of the user data that is returned.' }),
      )
      .exactOptional(),
    ApproximateTotalCount: z
      .intersection(
        ApproximateTotalCountSchema,
        z
          .any()
          .meta({
            description: 'The total count of the result, regardless of the current page size.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCurrentUserDataResponse' })

export type GetCurrentUserDataResponse = z.infer<typeof GetCurrentUserDataResponseSchema>

export const ContactStatesSchema = z.array(ContactStateSchema).max(9).meta({ ref: 'ContactStates' })

export type ContactStates = z.infer<typeof ContactStatesSchema>

export const ContactFilterSchema = z
  .object({
    ContactStates: z
      .intersection(
        ContactStatesSchema,
        z
          .any()
          .meta({
            description:
              'A list of up to 9 <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">contact states</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Filters user data based on the contact information that is associated to the users. It contains a list of <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">contact states</a>.',
  })
  .meta({ ref: 'ContactFilter' })

export type ContactFilter = z.infer<typeof ContactFilterSchema>

export const AgentsMinOneMaxHundredSchema = z
  .array(UserIdSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'AgentsMinOneMaxHundred' })

export type AgentsMinOneMaxHundred = z.infer<typeof AgentsMinOneMaxHundredSchema>

export const UserDataHierarchyGroupsSchema = z
  .array(HierarchyGroupIdSchema)
  .length(1)
  .meta({ ref: 'UserDataHierarchyGroups' })

export type UserDataHierarchyGroups = z.infer<typeof UserDataHierarchyGroupsSchema>

export const SecurityTokenSchema = z.string().meta({ ref: 'SecurityToken' })

export type SecurityToken = z.infer<typeof SecurityTokenSchema>

export const CredentialsSchema = z
  .object({
    AccessToken: z
      .intersection(
        SecurityTokenSchema,
        z
          .any()
          .meta({
            description: 'An access token generated for a federated user to access Amazon Connect.',
          }),
      )
      .exactOptional(),
    AccessTokenExpiration: z
      .intersection(
        Timestamp2Schema,
        z
          .any()
          .meta({
            description:
              'A token generated with an expiration time for the session a user is logged in to Amazon Connect.',
          }),
      )
      .exactOptional(),
    RefreshToken: z
      .intersection(
        SecurityTokenSchema,
        z
          .any()
          .meta({
            description:
              'Renews a token generated for a user to access the Amazon Connect instance.',
          }),
      )
      .exactOptional(),
    RefreshTokenExpiration: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'Renews the expiration timer for a generated token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains credentials to use for federation.' })
  .meta({ ref: 'Credentials' })

export type Credentials = z.infer<typeof CredentialsSchema>

export const UrlSchema = z.string().meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const GetFederationTokenResponseSchema = z
  .object({
    Credentials: z
      .intersection(
        CredentialsSchema,
        z.any().meta({ description: 'The credentials to use for federation.' }),
      )
      .exactOptional(),
    SignInUrl: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: "The URL to sign into the user's instance. " }),
      )
      .exactOptional(),
    UserArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user.' }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        AgentResourceIdSchema,
        z.any().meta({ description: 'The identifier for the user.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetFederationTokenResponse' })

export type GetFederationTokenResponse = z.infer<typeof GetFederationTokenResponseSchema>

export const UserNotFoundExceptionSchema = z.any().meta({ ref: 'UserNotFoundException' })

export type UserNotFoundException = z.infer<typeof UserNotFoundExceptionSchema>

export const HistoricalMetricNameSchema = z
  .enum([
    'CONTACTS_QUEUED',
    'CONTACTS_HANDLED',
    'CONTACTS_ABANDONED',
    'CONTACTS_CONSULTED',
    'CONTACTS_AGENT_HUNG_UP_FIRST',
    'CONTACTS_HANDLED_INCOMING',
    'CONTACTS_HANDLED_OUTBOUND',
    'CONTACTS_HOLD_ABANDONS',
    'CONTACTS_TRANSFERRED_IN',
    'CONTACTS_TRANSFERRED_OUT',
    'CONTACTS_TRANSFERRED_IN_FROM_QUEUE',
    'CONTACTS_TRANSFERRED_OUT_FROM_QUEUE',
    'CONTACTS_MISSED',
    'CALLBACK_CONTACTS_HANDLED',
    'API_CONTACTS_HANDLED',
    'OCCUPANCY',
    'HANDLE_TIME',
    'AFTER_CONTACT_WORK_TIME',
    'QUEUED_TIME',
    'ABANDON_TIME',
    'QUEUE_ANSWER_TIME',
    'HOLD_TIME',
    'INTERACTION_TIME',
    'INTERACTION_AND_HOLD_TIME',
    'SERVICE_LEVEL',
  ])
  .meta({ description: 'The historical metric names.' })
  .meta({ ref: 'HistoricalMetricName' })

export type HistoricalMetricName = z.infer<typeof HistoricalMetricNameSchema>

export const ComparisonSchema = z.literal('LT').meta({ ref: 'Comparison' })

export type Comparison = z.infer<typeof ComparisonSchema>

export const ThresholdValueSchema = z.number().meta({ ref: 'ThresholdValue' })

export type ThresholdValue = z.infer<typeof ThresholdValueSchema>

export const ThresholdSchema = z
  .object({
    Comparison: z
      .intersection(
        ComparisonSchema,
        z
          .any()
          .meta({
            description: 'The type of comparison. Only "less than" (LT) comparisons are supported.',
          }),
      )
      .exactOptional(),
    ThresholdValue: z
      .intersection(
        ThresholdValueSchema,
        z.any().meta({ description: 'The threshold value to compare.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the threshold for service level metrics.' })
  .meta({ ref: 'Threshold' })

export type Threshold = z.infer<typeof ThresholdSchema>

export const StatisticSchema = z.enum(['SUM', 'MAX', 'AVG']).meta({ ref: 'Statistic' })

export type Statistic = z.infer<typeof StatisticSchema>

export const HistoricalMetricSchema = z
  .object({
    Name: z
      .intersection(
        HistoricalMetricNameSchema,
        z.any().meta({ description: 'The name of the metric.' }),
      )
      .exactOptional(),
    Threshold: z
      .intersection(
        ThresholdSchema,
        z
          .any()
          .meta({ description: 'The threshold for the metric, used with service level metrics.' }),
      )
      .exactOptional(),
    Statistic: z
      .intersection(StatisticSchema, z.any().meta({ description: 'The statistic for the metric.' }))
      .exactOptional(),
    Unit: z
      .intersection(UnitSchema, z.any().meta({ description: 'The unit for the metric.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a historical metric. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.',
  })
  .meta({ ref: 'HistoricalMetric' })

export type HistoricalMetric = z.infer<typeof HistoricalMetricSchema>

export const HistoricalMetricDataSchema = z
  .object({
    Metric: z
      .intersection(
        HistoricalMetricSchema,
        z.any().meta({ description: 'Information about the metric.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(ValueSchema, z.any().meta({ description: 'The value of the metric.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the data for a historical metric.' })
  .meta({ ref: 'HistoricalMetricData' })

export type HistoricalMetricData = z.infer<typeof HistoricalMetricDataSchema>

export const HistoricalMetricDataCollectionsSchema = z
  .array(HistoricalMetricDataSchema)
  .meta({ ref: 'HistoricalMetricDataCollections' })

export type HistoricalMetricDataCollections = z.infer<typeof HistoricalMetricDataCollectionsSchema>

export const HistoricalMetricResultSchema = z
  .object({
    Dimensions: z
      .intersection(
        DimensionsSchema,
        z.any().meta({ description: 'The dimension for the metrics.' }),
      )
      .exactOptional(),
    Collections: z
      .intersection(
        HistoricalMetricDataCollectionsSchema,
        z.any().meta({ description: 'The set of metrics.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the historical metrics retrieved.' })
  .meta({ ref: 'HistoricalMetricResult' })

export type HistoricalMetricResult = z.infer<typeof HistoricalMetricResultSchema>

export const HistoricalMetricResultsSchema = z
  .array(HistoricalMetricResultSchema)
  .meta({ ref: 'HistoricalMetricResults' })

export type HistoricalMetricResults = z.infer<typeof HistoricalMetricResultsSchema>

export const GetMetricDataResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If there are additional results, this is the token for the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
          }),
      )
      .exactOptional(),
    MetricResults: z
      .intersection(
        HistoricalMetricResultsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the historical metrics.</p> <p>If no grouping is specified, a summary of metric data is returned.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricDataResponse' })

export type GetMetricDataResponse = z.infer<typeof GetMetricDataResponseSchema>

export const NextToken2500Schema = z.string().min(1).max(2500).meta({ ref: 'NextToken2500' })

export type NextToken2500 = z.infer<typeof NextToken2500Schema>

export const DimensionsV2ValueSchema = z.string().meta({ ref: 'DimensionsV2Value' })

export type DimensionsV2Value = z.infer<typeof DimensionsV2ValueSchema>

export const DimensionsV2MapSchema = z
  .record(z.string(), DimensionsV2ValueSchema)
  .meta({ ref: 'DimensionsV2Map' })

export type DimensionsV2Map = z.infer<typeof DimensionsV2MapSchema>

export const MetricNameV2Schema = z.string().meta({ ref: 'MetricNameV2' })

export type MetricNameV2 = z.infer<typeof MetricNameV2Schema>

export const ResourceArnOrIdSchema = z.string().min(1).max(250).meta({ ref: 'ResourceArnOrId' })

export type ResourceArnOrId = z.infer<typeof ResourceArnOrIdSchema>

export const ThresholdV2Schema = z
  .object({
    Comparison: z
      .intersection(
        ResourceArnOrIdSchema,
        z
          .any()
          .meta({
            description: 'The type of comparison. Only "less than" (LT) comparisons are supported.',
          }),
      )
      .exactOptional(),
    ThresholdValue: z
      .intersection(
        ThresholdValueSchema,
        z.any().meta({ description: 'The threshold value to compare.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the threshold for service level metrics.' })
  .meta({ ref: 'ThresholdV2' })

export type ThresholdV2 = z.infer<typeof ThresholdV2Schema>

export const ThresholdCollectionsSchema = z
  .array(ThresholdV2Schema)
  .max(1)
  .meta({ ref: 'ThresholdCollections' })

export type ThresholdCollections = z.infer<typeof ThresholdCollectionsSchema>

export const MetricFilterValueListSchema = z
  .array(StringSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'MetricFilterValueList' })

export type MetricFilterValueList = z.infer<typeof MetricFilterValueListSchema>

export const MetricFilterV2Schema = z
  .object({
    MetricFilterKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The key to use for filtering data. </p> <p>Valid metric filter keys: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code>. These are the same values as the <code>InitiationMethod</code> and <code>DisconnectReason</code> in the contact record. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/ctr-data-model.html#ctr-ContactTraceRecord">ContactTraceRecord</a> in the <i>Amazon Connect Administrator\'s Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    MetricFilterValues: z
      .intersection(
        MetricFilterValueListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The values to use for filtering data. </p> <p>Valid metric filter values for <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>TRANSFER</code> | <code>QUEUE_TRANSFER</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid metric filter values for <code>DISCONNECT_REASON</code>: <code>CUSTOMER_DISCONNECT</code> | <code>AGENT_DISCONNECT</code> | <code>THIRD_PARTY_DISCONNECT</code> | <code>TELECOM_PROBLEM</code> | <code>BARGED</code> | <code>CONTACT_FLOW_DISCONNECT</code> | <code>OTHER</code> | <code>EXPIRED</code> | <code>API</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the filter used when retrieving metrics. <code>MetricFiltersV2</code> can be used on the following metrics: <code>AVG_AGENT_CONNECTING_TIME</code>, <code>CONTACTS_CREATED</code>, <code>CONTACTS_HANDLED</code>, <code>SUM_CONTACTS_DISCONNECTED</code>.',
  })
  .meta({ ref: 'MetricFilterV2' })

export type MetricFilterV2 = z.infer<typeof MetricFilterV2Schema>

export const MetricFiltersV2ListSchema = z
  .array(MetricFilterV2Schema)
  .max(2)
  .meta({ ref: 'MetricFiltersV2List' })

export type MetricFiltersV2List = z.infer<typeof MetricFiltersV2ListSchema>

export const MetricV2Schema = z
  .object({
    Name: z
      .intersection(MetricNameV2Schema, z.any().meta({ description: 'The name of the metric.' }))
      .exactOptional(),
    Threshold: z
      .intersection(
        ThresholdCollectionsSchema,
        z
          .any()
          .meta({
            description: 'Contains information about the threshold for service level metrics.',
          }),
      )
      .exactOptional(),
    MetricFilters: z
      .intersection(
        MetricFiltersV2ListSchema,
        z.any().meta({ description: 'Contains the filters to be used when returning data.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the metric.' })
  .meta({ ref: 'MetricV2' })

export type MetricV2 = z.infer<typeof MetricV2Schema>

export const MetricDataV2Schema = z
  .object({
    Metric: z
      .intersection(
        MetricV2Schema,
        z
          .any()
          .meta({
            description: 'The metric name, thresholds, and metric filters of the returned metric.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        ValueSchema,
        z
          .any()
          .meta({ description: 'The corresponding value of the metric returned in the response.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the name, thresholds, and metric filters.' })
  .meta({ ref: 'MetricDataV2' })

export type MetricDataV2 = z.infer<typeof MetricDataV2Schema>

export const MetricDataCollectionsV2Schema = z
  .array(MetricDataV2Schema)
  .meta({ ref: 'MetricDataCollectionsV2' })

export type MetricDataCollectionsV2 = z.infer<typeof MetricDataCollectionsV2Schema>

export const MetricResultV2Schema = z
  .object({
    Dimensions: z
      .intersection(
        DimensionsV2MapSchema,
        z.any().meta({ description: 'The dimension for the metrics.' }),
      )
      .exactOptional(),
    Collections: z
      .intersection(
        MetricDataCollectionsV2Schema,
        z.any().meta({ description: 'The set of metrics.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the metric results.' })
  .meta({ ref: 'MetricResultV2' })

export type MetricResultV2 = z.infer<typeof MetricResultV2Schema>

export const MetricResultsV2Schema = z.array(MetricResultV2Schema).meta({ ref: 'MetricResultsV2' })

export type MetricResultsV2 = z.infer<typeof MetricResultsV2Schema>

export const GetMetricDataV2ResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    MetricResults: z
      .intersection(
        MetricResultsV2Schema,
        z
          .any()
          .meta({
            description:
              'Information about the metrics requested in the API request If no grouping is specified, a summary of metric data is returned. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricDataV2Response' })

export type GetMetricDataV2Response = z.infer<typeof GetMetricDataV2ResponseSchema>

export const FilterValueListSchema = z
  .array(ResourceArnOrIdSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'FilterValueList' })

export type FilterValueList = z.infer<typeof FilterValueListSchema>

export const FilterV2Schema = z
  .object({
    FilterKey: z
      .intersection(
        ResourceArnOrIdSchema,
        z
          .any()
          .meta({
            description:
              'The key to use for filtering data. For example, <code>QUEUE</code>, <code>ROUTING_PROFILE, AGENT</code>, <code>CHANNEL</code>, <code>AGENT_HIERARCHY_LEVEL_ONE</code>, <code>AGENT_HIERARCHY_LEVEL_TWO</code>, <code>AGENT_HIERARCHY_LEVEL_THREE</code>, <code>AGENT_HIERARCHY_LEVEL_FOUR</code>, <code>AGENT_HIERARCHY_LEVEL_FIVE</code>. There must be at least 1 key and a maximum 5 keys. ',
          }),
      )
      .exactOptional(),
    FilterValues: z
      .intersection(
        FilterValueListSchema,
        z
          .any()
          .meta({
            description:
              'The identifiers to use for filtering data. For example, if you have a filter key of <code>QUEUE</code>, you would add queue IDs or ARNs in <code>FilterValues</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the filter to apply when retrieving metrics with the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_GetMetricDataV2.html">GetMetricDataV2</a> API.',
  })
  .meta({ ref: 'FilterV2' })

export type FilterV2 = z.infer<typeof FilterV2Schema>

export const GroupingV2Schema = z.string().meta({ ref: 'GroupingV2' })

export type GroupingV2 = z.infer<typeof GroupingV2Schema>

export const TaskTemplateNameSchema = z.string().min(1).max(100).meta({ ref: 'TaskTemplateName' })

export type TaskTemplateName = z.infer<typeof TaskTemplateNameSchema>

export const TaskTemplateDescriptionSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ ref: 'TaskTemplateDescription' })

export type TaskTemplateDescription = z.infer<typeof TaskTemplateDescriptionSchema>

export const TaskTemplateConstraintsSchema = z
  .object({
    RequiredFields: z
      .intersection(
        RequiredTaskTemplateFieldsSchema,
        z.any().meta({ description: 'Lists the fields that are required to be filled by agents.' }),
      )
      .exactOptional(),
    ReadOnlyFields: z
      .intersection(
        ReadOnlyTaskTemplateFieldsSchema,
        z
          .any()
          .meta({
            description: 'Lists the fields that are read-only to agents, and cannot be edited.',
          }),
      )
      .exactOptional(),
    InvisibleFields: z
      .intersection(
        InvisibleTaskTemplateFieldsSchema,
        z.any().meta({ description: 'Lists the fields that are invisible to agents.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes constraints that apply to the template fields.' })
  .meta({ ref: 'TaskTemplateConstraints' })

export type TaskTemplateConstraints = z.infer<typeof TaskTemplateConstraintsSchema>

export const TaskTemplateDefaultsSchema = z
  .object({
    DefaultFieldValues: z
      .intersection(
        TaskTemplateDefaultFieldValueListSchema,
        z.any().meta({ description: 'Default value for the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes default values for fields on a template.' })
  .meta({ ref: 'TaskTemplateDefaults' })

export type TaskTemplateDefaults = z.infer<typeof TaskTemplateDefaultsSchema>

export const TaskTemplateFieldsSchema = z
  .array(TaskTemplateFieldSchema)
  .meta({ ref: 'TaskTemplateFields' })

export type TaskTemplateFields = z.infer<typeof TaskTemplateFieldsSchema>

export const TaskTemplateStatusSchema = z
  .enum(['ACTIVE', 'INACTIVE'])
  .meta({ ref: 'TaskTemplateStatus' })

export type TaskTemplateStatus = z.infer<typeof TaskTemplateStatusSchema>

export const GetTaskTemplateResponseSchema = z
  .object({
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      TaskTemplateIdSchema,
      z.any().meta({ description: 'A unique identifier for the task template.' }),
    ),
    Arn: z.intersection(
      TaskTemplateArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN).' }),
    ),
    Name: z.intersection(
      TaskTemplateNameSchema,
      z.any().meta({ description: 'The name of the task template.' }),
    ),
    Description: z
      .intersection(
        TaskTemplateDescriptionSchema,
        z.any().meta({ description: 'The description of the task template.' }),
      )
      .exactOptional(),
    ContactFlowId: z
      .intersection(
        ContactFlowIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          }),
      )
      .exactOptional(),
    Constraints: z
      .intersection(
        TaskTemplateConstraintsSchema,
        z.any().meta({ description: 'Constraints that are applicable to the fields listed.' }),
      )
      .exactOptional(),
    Defaults: z
      .intersection(
        TaskTemplateDefaultsSchema,
        z
          .any()
          .meta({
            description:
              'The default values for fields when a task is created by referencing this template.',
          }),
      )
      .exactOptional(),
    Fields: z
      .intersection(
        TaskTemplateFieldsSchema,
        z.any().meta({ description: 'Fields that are part of the template.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TaskTemplateStatusSchema,
        z
          .any()
          .meta({
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'The timestamp when the task template was last modified.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'The timestamp when the task template was created.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTaskTemplateResponse' })

export type GetTaskTemplateResponse = z.infer<typeof GetTaskTemplateResponseSchema>

export const AwsRegionSchema = z
  .string()
  .regex(/[a-z]{2}(-[a-z]+){1,2}(-[0-9])?/)
  .min(8)
  .max(31)
  .meta({ ref: 'AwsRegion' })

export type AwsRegion = z.infer<typeof AwsRegionSchema>

export const PercentageSchema = z.int().min(0).max(100).meta({ ref: 'Percentage' })

export type Percentage = z.infer<typeof PercentageSchema>

export const DistributionSchema = z
  .object({
    Region: z.intersection(
      AwsRegionSchema,
      z
        .any()
        .meta({ description: 'The Amazon Web Services Region where the traffic is distributed.' }),
    ),
    Percentage: z.intersection(
      PercentageSchema,
      z
        .any()
        .meta({
          description: 'The percentage of the traffic that is distributed, in increments of 10.',
        }),
    ),
  })
  .meta({ description: 'Information about a traffic distribution.' })
  .meta({ ref: 'Distribution' })

export type Distribution = z.infer<typeof DistributionSchema>

export const DistributionListSchema = z.array(DistributionSchema).meta({ ref: 'DistributionList' })

export type DistributionList = z.infer<typeof DistributionListSchema>

export const TelephonyConfigSchema = z
  .object({
    Distributions: z.intersection(
      DistributionListSchema,
      z.any().meta({ description: 'Information about traffic distributions.' }),
    ),
  })
  .meta({ description: 'The distribution of traffic between the instance and its replicas.' })
  .meta({ ref: 'TelephonyConfig' })

export type TelephonyConfig = z.infer<typeof TelephonyConfigSchema>

export const GetTrafficDistributionResponseSchema = z
  .object({
    TelephonyConfig: z
      .intersection(
        TelephonyConfigSchema,
        z
          .any()
          .meta({
            description: 'The distribution of traffic between the instance and its replicas.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        TrafficDistributionGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        TrafficDistributionGroupArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTrafficDistributionResponse' })

export type GetTrafficDistributionResponse = z.infer<typeof GetTrafficDistributionResponseSchema>

export const AgentStatusSummarySchema = z
  .object({
    Id: z
      .intersection(
        AgentStatusIdSchema,
        z.any().meta({ description: 'The identifier for an agent status.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the agent status.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AgentStatusNameSchema,
        z.any().meta({ description: 'The name of the agent status.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        AgentStatusTypeSchema,
        z.any().meta({ description: 'The type of the agent status.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information for an agent status.' })
  .meta({ ref: 'AgentStatusSummary' })

export type AgentStatusSummary = z.infer<typeof AgentStatusSummarySchema>

export const AgentStatusSummaryListSchema = z
  .array(AgentStatusSummarySchema)
  .meta({ ref: 'AgentStatusSummaryList' })

export type AgentStatusSummaryList = z.infer<typeof AgentStatusSummaryListSchema>

export const ListAgentStatusResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    AgentStatusSummaryList: z
      .intersection(
        AgentStatusSummaryListSchema,
        z.any().meta({ description: 'A summary of agent statuses.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAgentStatusResponse' })

export type ListAgentStatusResponse = z.infer<typeof ListAgentStatusResponseSchema>

export const OriginSchema = z.string().max(267).meta({ ref: 'Origin' })

export type Origin = z.infer<typeof OriginSchema>

export const OriginsListSchema = z.array(OriginSchema).meta({ ref: 'OriginsList' })

export type OriginsList = z.infer<typeof OriginsListSchema>

export const ListApprovedOriginsResponseSchema = z
  .object({
    Origins: z
      .intersection(OriginsListSchema, z.any().meta({ description: 'The approved origins.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListApprovedOriginsResponse' })

export type ListApprovedOriginsResponse = z.infer<typeof ListApprovedOriginsResponseSchema>

export const LexBotSchema = z
  .object({
    Name: z.intersection(
      BotNameSchema,
      z.any().meta({ description: 'The name of the Amazon Lex bot.' }),
    ),
    LexRegion: z.intersection(
      LexRegionSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Web Services Region where the Amazon Lex bot was created.',
        }),
    ),
  })
  .meta({ description: 'Configuration information of an Amazon Lex bot.' })
  .meta({ ref: 'LexBot' })

export type LexBot = z.infer<typeof LexBotSchema>

export const LexV2BotSchema = z
  .object({
    AliasArn: z
      .intersection(
        AliasArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information of an Amazon Lex V2 bot.' })
  .meta({ ref: 'LexV2Bot' })

export type LexV2Bot = z.infer<typeof LexV2BotSchema>

export const LexBotConfigSchema = z
  .object({
    LexBot: LexBotSchema.exactOptional(),
    LexV2Bot: z
      .intersection(
        LexV2BotSchema,
        z.any().meta({ description: 'Configuration information of an Amazon Lex V2 bot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information of an Amazon Lex or Amazon Lex V2 bot.' })
  .meta({ ref: 'LexBotConfig' })

export type LexBotConfig = z.infer<typeof LexBotConfigSchema>

export const LexBotConfigListSchema = z.array(LexBotConfigSchema).meta({ ref: 'LexBotConfigList' })

export type LexBotConfigList = z.infer<typeof LexBotConfigListSchema>

export const ListBotsResponseSchema = z
  .object({
    LexBots: z
      .intersection(
        LexBotConfigListSchema,
        z
          .any()
          .meta({
            description:
              'The names and Amazon Web Services Regions of the Amazon Lex or Amazon Lex V2 bots associated with the specified instance.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListBotsResponse' })

export type ListBotsResponse = z.infer<typeof ListBotsResponseSchema>

export const ContactFlowModuleSummarySchema = z
  .object({
    Id: z
      .intersection(
        ContactFlowModuleIdSchema,
        z.any().meta({ description: 'The identifier of the flow module.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the flow module.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ContactFlowModuleNameSchema,
        z.any().meta({ description: 'The name of the flow module.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ContactFlowModuleStateSchema,
        z.any().meta({ description: 'The type of flow module.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about a flow.' })
  .meta({ ref: 'ContactFlowModuleSummary' })

export type ContactFlowModuleSummary = z.infer<typeof ContactFlowModuleSummarySchema>

export const ContactFlowModulesSummaryListSchema = z
  .array(ContactFlowModuleSummarySchema)
  .meta({ ref: 'ContactFlowModulesSummaryList' })

export type ContactFlowModulesSummaryList = z.infer<typeof ContactFlowModulesSummaryListSchema>

export const ListContactFlowModulesResponseSchema = z
  .object({
    ContactFlowModulesSummaryList: z
      .intersection(
        ContactFlowModulesSummaryListSchema,
        z.any().meta({ description: 'Information about the flow module.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListContactFlowModulesResponse' })

export type ListContactFlowModulesResponse = z.infer<typeof ListContactFlowModulesResponseSchema>

export const ContactFlowSummarySchema = z
  .object({
    Id: z
      .intersection(
        ContactFlowIdSchema,
        z.any().meta({ description: 'The identifier of the flow.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the flow.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(ContactFlowNameSchema, z.any().meta({ description: 'The name of the flow.' }))
      .exactOptional(),
    ContactFlowType: z
      .intersection(ContactFlowTypeSchema, z.any().meta({ description: 'The type of flow.' }))
      .exactOptional(),
    ContactFlowState: z
      .intersection(ContactFlowStateSchema, z.any().meta({ description: 'The type of flow.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains summary information about a flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
  })
  .meta({ ref: 'ContactFlowSummary' })

export type ContactFlowSummary = z.infer<typeof ContactFlowSummarySchema>

export const ContactFlowSummaryListSchema = z
  .array(ContactFlowSummarySchema)
  .meta({ ref: 'ContactFlowSummaryList' })

export type ContactFlowSummaryList = z.infer<typeof ContactFlowSummaryListSchema>

export const ListContactFlowsResponseSchema = z
  .object({
    ContactFlowSummaryList: z
      .intersection(
        ContactFlowSummaryListSchema,
        z.any().meta({ description: 'Information about the flows.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListContactFlowsResponse' })

export type ListContactFlowsResponse = z.infer<typeof ListContactFlowsResponseSchema>

export const ReferenceKeySchema = z.string().min(1).max(4096).meta({ ref: 'ReferenceKey' })

export type ReferenceKey = z.infer<typeof ReferenceKeySchema>

export const UrlReferenceSchema = z
  .object({
    Name: z
      .intersection(
        ReferenceKeySchema,
        z.any().meta({ description: 'Identifier of the URL reference.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(ReferenceValueSchema, z.any().meta({ description: 'A valid URL.' }))
      .exactOptional(),
  })
  .meta({ description: 'The URL reference.' })
  .meta({ ref: 'UrlReference' })

export type UrlReference = z.infer<typeof UrlReferenceSchema>

export const ReferenceStatusSchema = z
  .enum(['APPROVED', 'REJECTED'])
  .meta({ ref: 'ReferenceStatus' })

export type ReferenceStatus = z.infer<typeof ReferenceStatusSchema>

export const AttachmentReferenceSchema = z
  .object({
    Name: z
      .intersection(
        ReferenceKeySchema,
        z.any().meta({ description: 'Identifier of the attachment reference.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        ReferenceValueSchema,
        z.any().meta({ description: 'The location path of the attachment reference.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ReferenceStatusSchema,
        z.any().meta({ description: 'Status of the attachment reference type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a reference when the <code>referenceType</code> is <code>ATTACHMENT</code>. Otherwise, null.',
  })
  .meta({ ref: 'AttachmentReference' })

export type AttachmentReference = z.infer<typeof AttachmentReferenceSchema>

export const StringReferenceSchema = z
  .object({
    Name: z
      .intersection(
        ReferenceKeySchema,
        z.any().meta({ description: 'Identifier of the string reference.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(ReferenceValueSchema, z.any().meta({ description: 'A valid string.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a reference when the <code>referenceType</code> is <code>STRING</code>. Otherwise, null.',
  })
  .meta({ ref: 'StringReference' })

export type StringReference = z.infer<typeof StringReferenceSchema>

export const NumberReferenceSchema = z
  .object({
    Name: z
      .intersection(
        ReferenceKeySchema,
        z.any().meta({ description: 'Identifier of the number reference.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(ReferenceValueSchema, z.any().meta({ description: 'A valid number.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a reference when the <code>referenceType</code> is <code>NUMBER</code>. Otherwise, null.',
  })
  .meta({ ref: 'NumberReference' })

export type NumberReference = z.infer<typeof NumberReferenceSchema>

export const DateReferenceSchema = z
  .object({
    Name: z
      .intersection(
        ReferenceKeySchema,
        z.any().meta({ description: 'Identifier of the date reference.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(ReferenceValueSchema, z.any().meta({ description: 'A valid date.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a reference when the <code>referenceType</code> is <code>DATE</code>. Otherwise, null.',
  })
  .meta({ ref: 'DateReference' })

export type DateReference = z.infer<typeof DateReferenceSchema>

export const EmailReferenceSchema = z
  .object({
    Name: z
      .intersection(
        ReferenceKeySchema,
        z.any().meta({ description: 'Identifier of the email reference.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(ReferenceValueSchema, z.any().meta({ description: 'A valid email address.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a reference when the <code>referenceType</code> is <code>EMAIL</code>. Otherwise, null.',
  })
  .meta({ ref: 'EmailReference' })

export type EmailReference = z.infer<typeof EmailReferenceSchema>

export const ReferenceSummarySchema = z
  .object({
    Url: z
      .intersection(
        UrlReferenceSchema,
        z
          .any()
          .meta({
            description:
              'Information about the reference when the <code>referenceType</code> is <code>URL</code>. Otherwise, null.',
          }),
      )
      .exactOptional(),
    Attachment: z
      .intersection(
        AttachmentReferenceSchema,
        z
          .any()
          .meta({
            description:
              'Information about the reference when the <code>referenceType</code> is <code>ATTACHMENT</code>. Otherwise, null.',
          }),
      )
      .exactOptional(),
    String: z
      .intersection(
        StringReferenceSchema,
        z
          .any()
          .meta({
            description:
              'Information about a reference when the <code>referenceType</code> is <code>STRING</code>. Otherwise, null.',
          }),
      )
      .exactOptional(),
    Number: z
      .intersection(
        NumberReferenceSchema,
        z
          .any()
          .meta({
            description:
              'Information about a reference when the <code>referenceType</code> is <code>NUMBER</code>. Otherwise, null.',
          }),
      )
      .exactOptional(),
    Date: z
      .intersection(
        DateReferenceSchema,
        z
          .any()
          .meta({
            description:
              'Information about a reference when the <code>referenceType</code> is <code>DATE</code>. Otherwise, null.',
          }),
      )
      .exactOptional(),
    Email: z
      .intersection(
        EmailReferenceSchema,
        z
          .any()
          .meta({
            description:
              'Information about a reference when the <code>referenceType</code> is <code>EMAIL</code>. Otherwise, null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains summary information about a reference. <code>ReferenceSummary</code> contains only one non null field between the URL and attachment based on the reference type.',
  })
  .meta({ ref: 'ReferenceSummary' })

export type ReferenceSummary = z.infer<typeof ReferenceSummarySchema>

export const ReferenceSummaryListSchema = z
  .array(ReferenceSummarySchema)
  .meta({ ref: 'ReferenceSummaryList' })

export type ReferenceSummaryList = z.infer<typeof ReferenceSummaryListSchema>

export const ListContactReferencesResponseSchema = z
  .object({
    ReferenceSummaryList: z
      .intersection(
        ReferenceSummaryListSchema,
        z.any().meta({ description: 'Information about the flows.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If there are additional results, this is the token for the next set of results.</p> <important> <p>This is always returned as null in the response.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListContactReferencesResponse' })

export type ListContactReferencesResponse = z.infer<typeof ListContactReferencesResponseSchema>

export const DefaultVocabularySchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    LanguageCode: z.intersection(
      VocabularyLanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        }),
    ),
    VocabularyId: z.intersection(
      VocabularyIdSchema,
      z.any().meta({ description: 'The identifier of the custom vocabulary.' }),
    ),
    VocabularyName: z.intersection(
      VocabularyNameSchema,
      z.any().meta({ description: 'A unique name of the custom vocabulary.' }),
    ),
  })
  .meta({ description: 'Contains information about a default vocabulary.' })
  .meta({ ref: 'DefaultVocabulary' })

export type DefaultVocabulary = z.infer<typeof DefaultVocabularySchema>

export const DefaultVocabularyListSchema = z
  .array(DefaultVocabularySchema)
  .meta({ ref: 'DefaultVocabularyList' })

export type DefaultVocabularyList = z.infer<typeof DefaultVocabularyListSchema>

export const VocabularyNextTokenSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(131070)
  .meta({ ref: 'VocabularyNextToken' })

export type VocabularyNextToken = z.infer<typeof VocabularyNextTokenSchema>

export const ListDefaultVocabulariesResponseSchema = z
  .object({
    DefaultVocabularyList: z.intersection(
      DefaultVocabularyListSchema,
      z.any().meta({ description: 'A list of default vocabularies.' }),
    ),
    NextToken: z
      .intersection(
        VocabularyNextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDefaultVocabulariesResponse' })

export type ListDefaultVocabulariesResponse = z.infer<typeof ListDefaultVocabulariesResponseSchema>

export const HoursOfOperationNameSchema = z.string().meta({ ref: 'HoursOfOperationName' })

export type HoursOfOperationName = z.infer<typeof HoursOfOperationNameSchema>

export const HoursOfOperationSummarySchema = z
  .object({
    Id: z
      .intersection(
        HoursOfOperationIdSchema,
        z.any().meta({ description: 'The identifier of the hours of operation.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the hours of operation.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        HoursOfOperationNameSchema,
        z.any().meta({ description: 'The name of the hours of operation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains summary information about hours of operation for a contact center.',
  })
  .meta({ ref: 'HoursOfOperationSummary' })

export type HoursOfOperationSummary = z.infer<typeof HoursOfOperationSummarySchema>

export const HoursOfOperationSummaryListSchema = z
  .array(HoursOfOperationSummarySchema)
  .meta({ ref: 'HoursOfOperationSummaryList' })

export type HoursOfOperationSummaryList = z.infer<typeof HoursOfOperationSummaryListSchema>

export const ListHoursOfOperationsResponseSchema = z
  .object({
    HoursOfOperationSummaryList: z
      .intersection(
        HoursOfOperationSummaryListSchema,
        z.any().meta({ description: 'Information about the hours of operation.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListHoursOfOperationsResponse' })

export type ListHoursOfOperationsResponse = z.infer<typeof ListHoursOfOperationsResponseSchema>

export const AttributesListSchema = z.array(AttributeSchema).meta({ ref: 'AttributesList' })

export type AttributesList = z.infer<typeof AttributesListSchema>

export const ListInstanceAttributesResponseSchema = z
  .object({
    Attributes: z
      .intersection(AttributesListSchema, z.any().meta({ description: 'The attribute types.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInstanceAttributesResponse' })

export type ListInstanceAttributesResponse = z.infer<typeof ListInstanceAttributesResponseSchema>

export const InstanceStorageConfigsSchema = z
  .array(InstanceStorageConfigSchema)
  .meta({ ref: 'InstanceStorageConfigs' })

export type InstanceStorageConfigs = z.infer<typeof InstanceStorageConfigsSchema>

export const ListInstanceStorageConfigsResponseSchema = z
  .object({
    StorageConfigs: z
      .intersection(
        InstanceStorageConfigsSchema,
        z.any().meta({ description: 'A valid storage type.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInstanceStorageConfigsResponse' })

export type ListInstanceStorageConfigsResponse = z.infer<
  typeof ListInstanceStorageConfigsResponseSchema
>

export const InstanceSummarySchema = z
  .object({
    Id: z
      .intersection(
        InstanceIdSchema,
        z.any().meta({ description: 'The identifier of the instance.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the instance.' }),
      )
      .exactOptional(),
    IdentityManagementType: z
      .intersection(
        DirectoryTypeSchema,
        z.any().meta({ description: 'The identity management type of the instance.' }),
      )
      .exactOptional(),
    InstanceAlias: z
      .intersection(
        DirectoryAliasSchema,
        z.any().meta({ description: 'The alias of the instance.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the instance was created.' }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(ARNSchema, z.any().meta({ description: 'The service role of the instance.' }))
      .exactOptional(),
    InstanceStatus: z
      .intersection(
        InstanceStatusSchema,
        z.any().meta({ description: 'The state of the instance.' }),
      )
      .exactOptional(),
    InboundCallsEnabled: z
      .intersection(
        InboundCallsEnabledSchema,
        z.any().meta({ description: 'Whether inbound calls are enabled.' }),
      )
      .exactOptional(),
    OutboundCallsEnabled: z
      .intersection(
        OutboundCallsEnabledSchema,
        z.any().meta({ description: 'Whether outbound calls are enabled.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the instance.' })
  .meta({ ref: 'InstanceSummary' })

export type InstanceSummary = z.infer<typeof InstanceSummarySchema>

export const InstanceSummaryListSchema = z
  .array(InstanceSummarySchema)
  .meta({ ref: 'InstanceSummaryList' })

export type InstanceSummaryList = z.infer<typeof InstanceSummaryListSchema>

export const ListInstancesResponseSchema = z
  .object({
    InstanceSummaryList: z
      .intersection(
        InstanceSummaryListSchema,
        z.any().meta({ description: 'Information about the instances.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInstancesResponse' })

export type ListInstancesResponse = z.infer<typeof ListInstancesResponseSchema>

export const IntegrationTypeSchema = z
  .enum([
    'EVENT',
    'VOICE_ID',
    'PINPOINT_APP',
    'WISDOM_ASSISTANT',
    'WISDOM_KNOWLEDGE_BASE',
    'CASES_DOMAIN',
  ])
  .meta({ ref: 'IntegrationType' })

export type IntegrationType = z.infer<typeof IntegrationTypeSchema>

export const URISchema = z.string().min(1).max(2000).meta({ ref: 'URI' })

export type URI = z.infer<typeof URISchema>

export const SourceApplicationNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ -]+$/)
  .min(1)
  .max(100)
  .meta({ ref: 'SourceApplicationName' })

export type SourceApplicationName = z.infer<typeof SourceApplicationNameSchema>

export const SourceTypeSchema = z.enum(['SALESFORCE', 'ZENDESK']).meta({ ref: 'SourceType' })

export type SourceType = z.infer<typeof SourceTypeSchema>

export const IntegrationAssociationSummarySchema = z
  .object({
    IntegrationAssociationId: z
      .intersection(
        IntegrationAssociationIdSchema,
        z.any().meta({ description: 'The identifier for the AppIntegration association.' }),
      )
      .exactOptional(),
    IntegrationAssociationArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) for the AppIntegration association.',
          }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
      )
      .exactOptional(),
    IntegrationType: z
      .intersection(IntegrationTypeSchema, z.any().meta({ description: 'The integration type.' }))
      .exactOptional(),
    IntegrationArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the AppIntegration.' }),
      )
      .exactOptional(),
    SourceApplicationUrl: z
      .intersection(
        URISchema,
        z.any().meta({ description: 'The URL for the external application.' }),
      )
      .exactOptional(),
    SourceApplicationName: z
      .intersection(
        SourceApplicationNameSchema,
        z
          .any()
          .meta({ description: 'The user-provided, friendly name for the external application.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(SourceTypeSchema, z.any().meta({ description: 'The name of the source.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about the associated AppIntegrations.' })
  .meta({ ref: 'IntegrationAssociationSummary' })

export type IntegrationAssociationSummary = z.infer<typeof IntegrationAssociationSummarySchema>

export const IntegrationAssociationSummaryListSchema = z
  .array(IntegrationAssociationSummarySchema)
  .meta({ ref: 'IntegrationAssociationSummaryList' })

export type IntegrationAssociationSummaryList = z.infer<
  typeof IntegrationAssociationSummaryListSchema
>

export const ListIntegrationAssociationsResponseSchema = z
  .object({
    IntegrationAssociationSummaryList: z
      .intersection(
        IntegrationAssociationSummaryListSchema,
        z.any().meta({ description: 'The associations.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListIntegrationAssociationsResponse' })

export type ListIntegrationAssociationsResponse = z.infer<
  typeof ListIntegrationAssociationsResponseSchema
>

export const FunctionArnSchema = z.string().min(1).max(140).meta({ ref: 'FunctionArn' })

export type FunctionArn = z.infer<typeof FunctionArnSchema>

export const FunctionArnsListSchema = z.array(FunctionArnSchema).meta({ ref: 'FunctionArnsList' })

export type FunctionArnsList = z.infer<typeof FunctionArnsListSchema>

export const ListLambdaFunctionsResponseSchema = z
  .object({
    LambdaFunctions: z
      .intersection(
        FunctionArnsListSchema,
        z
          .any()
          .meta({ description: 'The Lambdafunction ARNs associated with the specified instance.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLambdaFunctionsResponse' })

export type ListLambdaFunctionsResponse = z.infer<typeof ListLambdaFunctionsResponseSchema>

export const LexBotsListSchema = z.array(LexBotSchema).meta({ ref: 'LexBotsList' })

export type LexBotsList = z.infer<typeof LexBotsListSchema>

export const ListLexBotsResponseSchema = z
  .object({
    LexBots: z
      .intersection(
        LexBotsListSchema,
        z
          .any()
          .meta({
            description:
              'The names and Amazon Web Services Regions of the Amazon Lex bots associated with the specified instance.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLexBotsResponse' })

export type ListLexBotsResponse = z.infer<typeof ListLexBotsResponseSchema>

export const PhoneNumberSummarySchema = z
  .object({
    Id: z
      .intersection(
        PhoneNumberIdSchema,
        z.any().meta({ description: 'The identifier of the phone number.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(PhoneNumberSchema, z.any().meta({ description: 'The phone number.' }))
      .exactOptional(),
    PhoneNumberType: z
      .intersection(
        PhoneNumberTypeSchema,
        z.any().meta({ description: 'The type of phone number.' }),
      )
      .exactOptional(),
    PhoneNumberCountryCode: z
      .intersection(
        PhoneNumberCountryCodeSchema,
        z.any().meta({ description: 'The ISO country code.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about a phone number for a contact center.' })
  .meta({ ref: 'PhoneNumberSummary' })

export type PhoneNumberSummary = z.infer<typeof PhoneNumberSummarySchema>

export const PhoneNumberSummaryListSchema = z
  .array(PhoneNumberSummarySchema)
  .meta({ ref: 'PhoneNumberSummaryList' })

export type PhoneNumberSummaryList = z.infer<typeof PhoneNumberSummaryListSchema>

export const ListPhoneNumbersResponseSchema = z
  .object({
    PhoneNumberSummaryList: z
      .intersection(
        PhoneNumberSummaryListSchema,
        z.any().meta({ description: 'Information about the phone numbers.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPhoneNumbersResponse' })

export type ListPhoneNumbersResponse = z.infer<typeof ListPhoneNumbersResponseSchema>

export const LargeNextTokenSchema = z.string().min(1).max(100000).meta({ ref: 'LargeNextToken' })

export type LargeNextToken = z.infer<typeof LargeNextTokenSchema>

export const ListPhoneNumbersSummarySchema = z
  .object({
    PhoneNumberId: z
      .intersection(
        PhoneNumberIdSchema,
        z.any().meta({ description: 'A unique identifier for the phone number.' }),
      )
      .exactOptional(),
    PhoneNumberArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        PhoneNumberSchema,
        z
          .any()
          .meta({
            description:
              'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
          }),
      )
      .exactOptional(),
    PhoneNumberCountryCode: z
      .intersection(
        PhoneNumberCountryCodeSchema,
        z.any().meta({ description: 'The ISO country code.' }),
      )
      .exactOptional(),
    PhoneNumberType: z
      .intersection(
        PhoneNumberTypeSchema,
        z.any().meta({ description: 'The type of phone number.' }),
      )
      .exactOptional(),
    TargetArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about phone numbers that have been claimed to your Amazon Connect instance or traffic distribution group.',
  })
  .meta({ ref: 'ListPhoneNumbersSummary' })

export type ListPhoneNumbersSummary = z.infer<typeof ListPhoneNumbersSummarySchema>

export const ListPhoneNumbersSummaryListSchema = z
  .array(ListPhoneNumbersSummarySchema)
  .meta({ ref: 'ListPhoneNumbersSummaryList' })

export type ListPhoneNumbersSummaryList = z.infer<typeof ListPhoneNumbersSummaryListSchema>

export const ListPhoneNumbersV2ResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        LargeNextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    ListPhoneNumbersSummaryList: z
      .intersection(
        ListPhoneNumbersSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'Information about phone numbers that have been claimed to your Amazon Connect instances or traffic distribution groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPhoneNumbersV2Response' })

export type ListPhoneNumbersV2Response = z.infer<typeof ListPhoneNumbersV2ResponseSchema>

export const PromptIdSchema = z.string().min(1).max(256).meta({ ref: 'PromptId' })

export type PromptId = z.infer<typeof PromptIdSchema>

export const PromptNameSchema = z.string().min(1).max(256).meta({ ref: 'PromptName' })

export type PromptName = z.infer<typeof PromptNameSchema>

export const PromptSummarySchema = z
  .object({
    Id: z
      .intersection(PromptIdSchema, z.any().meta({ description: 'The identifier of the prompt.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the prompt.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(PromptNameSchema, z.any().meta({ description: 'The name of the prompt.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the prompt.' })
  .meta({ ref: 'PromptSummary' })

export type PromptSummary = z.infer<typeof PromptSummarySchema>

export const PromptSummaryListSchema = z
  .array(PromptSummarySchema)
  .meta({ ref: 'PromptSummaryList' })

export type PromptSummaryList = z.infer<typeof PromptSummaryListSchema>

export const ListPromptsResponseSchema = z
  .object({
    PromptSummaryList: z
      .intersection(
        PromptSummaryListSchema,
        z.any().meta({ description: 'Information about the prompts.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPromptsResponse' })

export type ListPromptsResponse = z.infer<typeof ListPromptsResponseSchema>

export const QuickConnectSummarySchema = z
  .object({
    Id: z
      .intersection(
        QuickConnectIdSchema,
        z.any().meta({ description: 'The identifier for the quick connect.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the quick connect.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        QuickConnectNameSchema,
        z.any().meta({ description: 'The name of the quick connect.' }),
      )
      .exactOptional(),
    QuickConnectType: z
      .intersection(
        QuickConnectTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about a quick connect.' })
  .meta({ ref: 'QuickConnectSummary' })

export type QuickConnectSummary = z.infer<typeof QuickConnectSummarySchema>

export const QuickConnectSummaryListSchema = z
  .array(QuickConnectSummarySchema)
  .meta({ ref: 'QuickConnectSummaryList' })

export type QuickConnectSummaryList = z.infer<typeof QuickConnectSummaryListSchema>

export const ListQueueQuickConnectsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    QuickConnectSummaryList: z
      .intersection(
        QuickConnectSummaryListSchema,
        z.any().meta({ description: 'Information about the quick connects.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListQueueQuickConnectsResponse' })

export type ListQueueQuickConnectsResponse = z.infer<typeof ListQueueQuickConnectsResponseSchema>

export const QueueNameSchema = z.string().min(1).max(256).meta({ ref: 'QueueName' })

export type QueueName = z.infer<typeof QueueNameSchema>

export const QueueTypeSchema = z.enum(['STANDARD', 'AGENT']).meta({ ref: 'QueueType' })

export type QueueType = z.infer<typeof QueueTypeSchema>

export const QueueSummarySchema = z
  .object({
    Id: z
      .intersection(QueueIdSchema, z.any().meta({ description: 'The identifier of the queue.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the queue.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(QueueNameSchema, z.any().meta({ description: 'The name of the queue.' }))
      .exactOptional(),
    QueueType: z
      .intersection(QueueTypeSchema, z.any().meta({ description: 'The type of queue.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about a queue.' })
  .meta({ ref: 'QueueSummary' })

export type QueueSummary = z.infer<typeof QueueSummarySchema>

export const QueueSummaryListSchema = z.array(QueueSummarySchema).meta({ ref: 'QueueSummaryList' })

export type QueueSummaryList = z.infer<typeof QueueSummaryListSchema>

export const ListQueuesResponseSchema = z
  .object({
    QueueSummaryList: z
      .intersection(
        QueueSummaryListSchema,
        z.any().meta({ description: 'Information about the queues.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListQueuesResponse' })

export type ListQueuesResponse = z.infer<typeof ListQueuesResponseSchema>

export const ListQuickConnectsResponseSchema = z
  .object({
    QuickConnectSummaryList: z
      .intersection(
        QuickConnectSummaryListSchema,
        z.any().meta({ description: 'Information about the quick connects.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListQuickConnectsResponse' })

export type ListQuickConnectsResponse = z.infer<typeof ListQuickConnectsResponseSchema>

export const RoutingProfileQueueConfigSummarySchema = z
  .object({
    QueueId: z.intersection(
      QueueIdSchema,
      z.any().meta({ description: 'The identifier for the queue.' }),
    ),
    QueueArn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the queue.' }),
    ),
    QueueName: z.intersection(
      QueueNameSchema,
      z.any().meta({ description: 'The name of the queue.' }),
    ),
    Priority: z.intersection(
      PrioritySchema,
      z
        .any()
        .meta({
          description:
            'The order in which contacts are to be handled for the queue. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a>.',
        }),
    ),
    Delay: z.intersection(
      DelaySchema,
      z
        .any()
        .meta({
          description:
            'The delay, in seconds, that a contact should be in the queue before they are routed to an available agent. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing-profiles-priority.html">Queues: priority and delay</a> in the <i>Amazon Connect Administrator Guide</i>.',
        }),
    ),
    Channel: z.intersection(
      ChannelSchema,
      z.any().meta({ description: 'The channels this queue supports.' }),
    ),
  })
  .meta({ description: 'Contains summary information about a routing profile queue.' })
  .meta({ ref: 'RoutingProfileQueueConfigSummary' })

export type RoutingProfileQueueConfigSummary = z.infer<
  typeof RoutingProfileQueueConfigSummarySchema
>

export const RoutingProfileQueueConfigSummaryListSchema = z
  .array(RoutingProfileQueueConfigSummarySchema)
  .meta({ ref: 'RoutingProfileQueueConfigSummaryList' })

export type RoutingProfileQueueConfigSummaryList = z.infer<
  typeof RoutingProfileQueueConfigSummaryListSchema
>

export const ListRoutingProfileQueuesResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    RoutingProfileQueueConfigSummaryList: z
      .intersection(
        RoutingProfileQueueConfigSummaryListSchema,
        z.any().meta({ description: 'Information about the routing profiles.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRoutingProfileQueuesResponse' })

export type ListRoutingProfileQueuesResponse = z.infer<
  typeof ListRoutingProfileQueuesResponseSchema
>

export const RoutingProfileSummarySchema = z
  .object({
    Id: z
      .intersection(
        RoutingProfileIdSchema,
        z.any().meta({ description: 'The identifier of the routing profile.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the routing profile.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        RoutingProfileNameSchema,
        z.any().meta({ description: 'The name of the routing profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about a routing profile.' })
  .meta({ ref: 'RoutingProfileSummary' })

export type RoutingProfileSummary = z.infer<typeof RoutingProfileSummarySchema>

export const RoutingProfileSummaryListSchema = z
  .array(RoutingProfileSummarySchema)
  .meta({ ref: 'RoutingProfileSummaryList' })

export type RoutingProfileSummaryList = z.infer<typeof RoutingProfileSummaryListSchema>

export const ListRoutingProfilesResponseSchema = z
  .object({
    RoutingProfileSummaryList: z
      .intersection(
        RoutingProfileSummaryListSchema,
        z.any().meta({ description: 'Information about the routing profiles.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRoutingProfilesResponse' })

export type ListRoutingProfilesResponse = z.infer<typeof ListRoutingProfilesResponseSchema>

export const ActionSummarySchema = z
  .object({
    ActionType: z.intersection(ActionTypeSchema, z.any().meta({ description: 'The action type.' })),
  })
  .meta({ description: 'Information about an action.' })
  .meta({ ref: 'ActionSummary' })

export type ActionSummary = z.infer<typeof ActionSummarySchema>

export const ActionSummariesSchema = z.array(ActionSummarySchema).meta({ ref: 'ActionSummaries' })

export type ActionSummaries = z.infer<typeof ActionSummariesSchema>

export const RuleSummarySchema = z
  .object({
    Name: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
    RuleId: z.intersection(
      RuleIdSchema,
      z.any().meta({ description: 'A unique identifier for the rule.' }),
    ),
    RuleArn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ),
    EventSourceName: z.intersection(
      EventSourceNameSchema,
      z.any().meta({ description: 'The name of the event source.' }),
    ),
    PublishStatus: z.intersection(
      RulePublishStatusSchema,
      z.any().meta({ description: 'The publish status of the rule.' }),
    ),
    ActionSummaries: z.intersection(
      ActionSummariesSchema,
      z.any().meta({ description: 'A list of ActionTypes associated with a rule. ' }),
    ),
    CreatedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp for when the rule was created. ' }),
    ),
    LastUpdatedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp for when the rule was last updated.' }),
    ),
  })
  .meta({ description: 'A list of <code>ActionTypes</code> associated with a rule. ' })
  .meta({ ref: 'RuleSummary' })

export type RuleSummary = z.infer<typeof RuleSummarySchema>

export const RuleSummaryListSchema = z.array(RuleSummarySchema).meta({ ref: 'RuleSummaryList' })

export type RuleSummaryList = z.infer<typeof RuleSummaryListSchema>

export const ListRulesResponseSchema = z
  .object({
    RuleSummaryList: z.intersection(
      RuleSummaryListSchema,
      z.any().meta({ description: 'Summary information about a rule.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRulesResponse' })

export type ListRulesResponse = z.infer<typeof ListRulesResponseSchema>

export const PEMSchema = z.string().min(1).max(1024).meta({ ref: 'PEM' })

export type PEM = z.infer<typeof PEMSchema>

export const SecurityKeySchema = z
  .object({
    AssociationId: z
      .intersection(
        AssociationIdSchema,
        z
          .any()
          .meta({
            description:
              'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
          }),
      )
      .exactOptional(),
    Key: z
      .intersection(PEMSchema, z.any().meta({ description: 'The key of the security key.' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'When the security key was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information of the security key.' })
  .meta({ ref: 'SecurityKey' })

export type SecurityKey = z.infer<typeof SecurityKeySchema>

export const SecurityKeysListSchema = z.array(SecurityKeySchema).meta({ ref: 'SecurityKeysList' })

export type SecurityKeysList = z.infer<typeof SecurityKeysListSchema>

export const ListSecurityKeysResponseSchema = z
  .object({
    SecurityKeys: z
      .intersection(SecurityKeysListSchema, z.any().meta({ description: 'The security keys.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSecurityKeysResponse' })

export type ListSecurityKeysResponse = z.infer<typeof ListSecurityKeysResponseSchema>

export const PermissionsListSchema = z
  .array(SecurityProfilePermissionSchema)
  .max(500)
  .meta({ ref: 'PermissionsList' })

export type PermissionsList = z.infer<typeof PermissionsListSchema>

export const ListSecurityProfilePermissionsResponseSchema = z
  .object({
    Permissions: z
      .intersection(
        PermissionsListSchema,
        z
          .any()
          .meta({
            description:
              'The permissions granted to the security profile. For a complete list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSecurityProfilePermissionsResponse' })

export type ListSecurityProfilePermissionsResponse = z.infer<
  typeof ListSecurityProfilePermissionsResponseSchema
>

export const SecurityProfileSummarySchema = z
  .object({
    Id: z
      .intersection(
        SecurityProfileIdSchema,
        z.any().meta({ description: 'The identifier of the security profile.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the security profile.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        SecurityProfileNameSchema,
        z.any().meta({ description: 'The name of the security profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a security profile.' })
  .meta({ ref: 'SecurityProfileSummary' })

export type SecurityProfileSummary = z.infer<typeof SecurityProfileSummarySchema>

export const SecurityProfileSummaryListSchema = z
  .array(SecurityProfileSummarySchema)
  .meta({ ref: 'SecurityProfileSummaryList' })

export type SecurityProfileSummaryList = z.infer<typeof SecurityProfileSummaryListSchema>

export const ListSecurityProfilesResponseSchema = z
  .object({
    SecurityProfileSummaryList: z
      .intersection(
        SecurityProfileSummaryListSchema,
        z.any().meta({ description: 'Information about the security profiles.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSecurityProfilesResponse' })

export type ListSecurityProfilesResponse = z.infer<typeof ListSecurityProfilesResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'Information about the tags.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TaskTemplateMetadataSchema = z
  .object({
    Id: z
      .intersection(
        TaskTemplateIdSchema,
        z.any().meta({ description: 'A unique identifier for the task template.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        TaskTemplateArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the task template.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        TaskTemplateNameSchema,
        z.any().meta({ description: 'The name of the task template.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        TaskTemplateDescriptionSchema,
        z.any().meta({ description: 'The description of the task template.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TaskTemplateStatusSchema,
        z
          .any()
          .meta({
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'The timestamp when the task template was last modified.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'The timestamp when the task template was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about the task template.' })
  .meta({ ref: 'TaskTemplateMetadata' })

export type TaskTemplateMetadata = z.infer<typeof TaskTemplateMetadataSchema>

export const TaskTemplateListSchema = z
  .array(TaskTemplateMetadataSchema)
  .meta({ ref: 'TaskTemplateList' })

export type TaskTemplateList = z.infer<typeof TaskTemplateListSchema>

export const ListTaskTemplatesResponseSchema = z
  .object({
    TaskTemplates: z
      .intersection(
        TaskTemplateListSchema,
        z
          .any()
          .meta({
            description:
              'Provides details about a list of task templates belonging to an instance.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>If there are additional results, this is the token for the next set of results.</p> <important> <p>This is always returned as a null in the response.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTaskTemplatesResponse' })

export type ListTaskTemplatesResponse = z.infer<typeof ListTaskTemplatesResponseSchema>

export const TrafficDistributionGroupSummarySchema = z
  .object({
    Id: z
      .intersection(
        TrafficDistributionGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        TrafficDistributionGroupArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        Name128Schema,
        z.any().meta({ description: 'The name of the traffic distribution group.' }),
      )
      .exactOptional(),
    InstanceArn: z
      .intersection(
        InstanceArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the traffic distribution group.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TrafficDistributionGroupStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the traffic distribution group. </p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>ACTIVE</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has succeeded.</p> </li> <li> <p> <code>CREATION_FAILED</code> indicates that the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_CreateTrafficDistributionGroup.html">CreateTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>PENDING_DELETION</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> <li> <p> <code>DELETION_FAILED</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DeleteTrafficDistributionGroup.html">DeleteTrafficDistributionGroup</a> operation has failed.</p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> means the previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdateTrafficDistributionGroup.html">UpdateTrafficDistributionGroup</a> operation is still in progress and has not yet completed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about traffic distribution groups.' })
  .meta({ ref: 'TrafficDistributionGroupSummary' })

export type TrafficDistributionGroupSummary = z.infer<typeof TrafficDistributionGroupSummarySchema>

export const TrafficDistributionGroupSummaryListSchema = z
  .array(TrafficDistributionGroupSummarySchema)
  .min(0)
  .max(10)
  .meta({ ref: 'TrafficDistributionGroupSummaryList' })

export type TrafficDistributionGroupSummaryList = z.infer<
  typeof TrafficDistributionGroupSummaryListSchema
>

export const ListTrafficDistributionGroupsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    TrafficDistributionGroupSummaryList: z
      .intersection(
        TrafficDistributionGroupSummaryListSchema,
        z.any().meta({ description: 'A list of traffic distribution groups.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTrafficDistributionGroupsResponse' })

export type ListTrafficDistributionGroupsResponse = z.infer<
  typeof ListTrafficDistributionGroupsResponseSchema
>

export const UseCaseTypeSchema = z
  .enum(['RULES_EVALUATION', 'CONNECT_CAMPAIGNS'])
  .meta({ ref: 'UseCaseType' })

export type UseCaseType = z.infer<typeof UseCaseTypeSchema>

export const UseCaseSchema = z
  .object({
    UseCaseId: z
      .intersection(
        UseCaseIdSchema,
        z.any().meta({ description: 'The identifier for the use case.' }),
      )
      .exactOptional(),
    UseCaseArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the use case.' }),
      )
      .exactOptional(),
    UseCaseType: z
      .intersection(
        UseCaseTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the use case.' })
  .meta({ ref: 'UseCase' })

export type UseCase = z.infer<typeof UseCaseSchema>

export const UseCaseSummaryListSchema = z.array(UseCaseSchema).meta({ ref: 'UseCaseSummaryList' })

export type UseCaseSummaryList = z.infer<typeof UseCaseSummaryListSchema>

export const ListUseCasesResponseSchema = z
  .object({
    UseCaseSummaryList: z
      .intersection(UseCaseSummaryListSchema, z.any().meta({ description: 'The use cases.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListUseCasesResponse' })

export type ListUseCasesResponse = z.infer<typeof ListUseCasesResponseSchema>

export const HierarchyGroupSummaryListSchema = z
  .array(HierarchyGroupSummarySchema)
  .meta({ ref: 'HierarchyGroupSummaryList' })

export type HierarchyGroupSummaryList = z.infer<typeof HierarchyGroupSummaryListSchema>

export const ListUserHierarchyGroupsResponseSchema = z
  .object({
    UserHierarchyGroupSummaryList: z
      .intersection(
        HierarchyGroupSummaryListSchema,
        z.any().meta({ description: 'Information about the hierarchy groups.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListUserHierarchyGroupsResponse' })

export type ListUserHierarchyGroupsResponse = z.infer<typeof ListUserHierarchyGroupsResponseSchema>

export const UserSummarySchema = z
  .object({
    Id: z
      .intersection(
        UserIdSchema,
        z.any().meta({ description: 'The identifier of the user account.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user account.' }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        AgentUsernameSchema,
        z.any().meta({ description: 'The Amazon Connect user name of the user account.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about a user.' })
  .meta({ ref: 'UserSummary' })

export type UserSummary = z.infer<typeof UserSummarySchema>

export const UserSummaryListSchema = z.array(UserSummarySchema).meta({ ref: 'UserSummaryList' })

export type UserSummaryList = z.infer<typeof UserSummaryListSchema>

export const ListUsersResponseSchema = z
  .object({
    UserSummaryList: z
      .intersection(
        UserSummaryListSchema,
        z.any().meta({ description: 'Information about the users.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListUsersResponse' })

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const MonitorContactResponseSchema = z
  .object({
    ContactId: z
      .intersection(
        ContactIdSchema,
        z.any().meta({ description: 'The identifier of the contact.' }),
      )
      .exactOptional(),
    ContactArn: z
      .intersection(ARNSchema, z.any().meta({ description: 'The ARN of the contact.' }))
      .exactOptional(),
  })
  .meta({ ref: 'MonitorContactResponse' })

export type MonitorContactResponse = z.infer<typeof MonitorContactResponseSchema>

export const MonitorCapabilitySchema = z
  .enum(['SILENT_MONITOR', 'BARGE'])
  .meta({ ref: 'MonitorCapability' })

export type MonitorCapability = z.infer<typeof MonitorCapabilitySchema>

export const PutUserStatusResponseSchema = z.object({}).meta({ ref: 'PutUserStatusResponse' })

export type PutUserStatusResponse = z.infer<typeof PutUserStatusResponseSchema>

export const ReplicateInstanceResponseSchema = z
  .object({
    Id: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the replicated instance. You can find the <code>instanceId</code> in the ARN of the instance. The replicated instance has the same identifier as the instance it was replicated from.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replicated instance.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ReplicateInstanceResponse' })

export type ReplicateInstanceResponse = z.infer<typeof ReplicateInstanceResponseSchema>

export const ResumeContactRecordingResponseSchema = z
  .object({})
  .meta({ ref: 'ResumeContactRecordingResponse' })

export type ResumeContactRecordingResponse = z.infer<typeof ResumeContactRecordingResponseSchema>

export const AvailableNumberSummarySchema = z
  .object({
    PhoneNumber: z
      .intersection(
        PhoneNumberSchema,
        z
          .any()
          .meta({
            description:
              'The phone number. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
          }),
      )
      .exactOptional(),
    PhoneNumberCountryCode: z
      .intersection(
        PhoneNumberCountryCodeSchema,
        z.any().meta({ description: 'The ISO country code.' }),
      )
      .exactOptional(),
    PhoneNumberType: z
      .intersection(
        PhoneNumberTypeSchema,
        z.any().meta({ description: 'The type of phone number.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about available phone numbers.' })
  .meta({ ref: 'AvailableNumberSummary' })

export type AvailableNumberSummary = z.infer<typeof AvailableNumberSummarySchema>

export const AvailableNumbersListSchema = z
  .array(AvailableNumberSummarySchema)
  .meta({ ref: 'AvailableNumbersList' })

export type AvailableNumbersList = z.infer<typeof AvailableNumbersListSchema>

export const SearchAvailablePhoneNumbersResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        LargeNextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    AvailableNumbersList: z
      .intersection(
        AvailableNumbersListSchema,
        z
          .any()
          .meta({
            description:
              'A list of available phone numbers that you can claim to your Amazon Connect instance or traffic distribution group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchAvailablePhoneNumbersResponse' })

export type SearchAvailablePhoneNumbersResponse = z.infer<
  typeof SearchAvailablePhoneNumbersResponseSchema
>

export const QueueSearchSummaryListSchema = z
  .array(QueueSchema)
  .meta({ ref: 'QueueSearchSummaryList' })

export type QueueSearchSummaryList = z.infer<typeof QueueSearchSummaryListSchema>

export const SearchQueuesResponseSchema = z
  .object({
    Queues: z
      .intersection(
        QueueSearchSummaryListSchema,
        z.any().meta({ description: 'Information about the queues.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    ApproximateTotalCount: z
      .intersection(
        ApproximateTotalCountSchema,
        z
          .any()
          .meta({ description: 'The total number of queues which matched your search query.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchQueuesResponse' })

export type SearchQueuesResponse = z.infer<typeof SearchQueuesResponseSchema>

export const TagConditionSchema = z
  .object({
    TagKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The tag key in the tag condition.' }),
      )
      .exactOptional(),
    TagValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The tag value in the tag condition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A leaf node condition which can be used to specify a tag condition, for example, <code>HAVE BPO = 123</code>. ',
  })
  .meta({ ref: 'TagCondition' })

export type TagCondition = z.infer<typeof TagConditionSchema>

export const TagAndConditionListSchema = z
  .array(TagConditionSchema)
  .meta({ ref: 'TagAndConditionList' })

export type TagAndConditionList = z.infer<typeof TagAndConditionListSchema>

export const TagOrConditionListSchema = z
  .array(TagAndConditionListSchema)
  .meta({ ref: 'TagOrConditionList' })

export type TagOrConditionList = z.infer<typeof TagOrConditionListSchema>

export const ControlPlaneTagFilterSchema = z
  .object({
    OrConditions: z
      .intersection(
        TagOrConditionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an <code>OR</code> condition. ',
          }),
      )
      .exactOptional(),
    AndConditions: z
      .intersection(
        TagAndConditionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an <code>AND</code> condition.',
          }),
      )
      .exactOptional(),
    TagCondition: z
      .intersection(
        TagConditionSchema,
        z
          .any()
          .meta({
            description: 'A leaf node condition which can be used to specify a tag condition. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that can be used to specify Tag conditions inside the <code>SearchFilter</code>. This accepts an <code>OR</code> of <code>AND</code> (List of List) input where: </p> <ul> <li> <p>Top level list specifies conditions that need to be applied with <code>OR</code> operator</p> </li> <li> <p>Inner list specifies conditions that need to be applied with <code>AND</code> operator.</p> </li> </ul>',
  })
  .meta({ ref: 'ControlPlaneTagFilter' })

export type ControlPlaneTagFilter = z.infer<typeof ControlPlaneTagFilterSchema>

export const StringComparisonTypeSchema = z
  .enum(['STARTS_WITH', 'CONTAINS', 'EXACT'])
  .meta({ ref: 'StringComparisonType' })

export type StringComparisonType = z.infer<typeof StringComparisonTypeSchema>

export const StringConditionSchema = z
  .object({
    FieldName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the field in the string condition.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'The value of the string.' }))
      .exactOptional(),
    ComparisonType: z
      .intersection(
        StringComparisonTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of comparison to be made when evaluating the string condition.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A leaf node condition which can be used to specify a string condition. </p> <note> <p>The currently supported value for <code>FieldName</code>: <code>name</code> </p> </note>',
  })
  .meta({ ref: 'StringCondition' })

export type StringCondition = z.infer<typeof StringConditionSchema>

export const SearchableQueueTypeSchema = z.literal('STANDARD').meta({ ref: 'SearchableQueueType' })

export type SearchableQueueType = z.infer<typeof SearchableQueueTypeSchema>

type QueueSearchConditionListType = z.infer<typeof QueueSearchCriteriaSchema>[]

export const QueueSearchConditionListSchema: z.ZodType<QueueSearchConditionListType> = z
  .array(z.lazy(() => QueueSearchCriteriaSchema))
  .meta({ ref: 'QueueSearchConditionList' })

export type QueueSearchConditionList = z.infer<typeof QueueSearchConditionListSchema>

type QueueSearchCriteriaType = {
  OrConditions?: z.infer<typeof QueueSearchConditionListSchema> & { [key: string]: unknown }
  AndConditions?: z.infer<typeof QueueSearchConditionListSchema> & { [key: string]: unknown }
  StringCondition?: z.infer<typeof StringConditionSchema>
  QueueTypeCondition?: z.infer<typeof SearchableQueueTypeSchema> & { [key: string]: unknown }
}

export const QueueSearchCriteriaSchema: z.ZodType<QueueSearchCriteriaType> = z
  .object({
    OrConditions: z
      .intersection(
        z.lazy(() => QueueSearchConditionListSchema),
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an OR condition.',
          }),
      )
      .exactOptional(),
    AndConditions: z
      .intersection(
        z.lazy(() => QueueSearchConditionListSchema),
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an AND condition.',
          }),
      )
      .exactOptional(),
    StringCondition: StringConditionSchema.exactOptional(),
    QueueTypeCondition: z
      .intersection(SearchableQueueTypeSchema, z.any().meta({ description: 'The type of queue.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  })
  .meta({ ref: 'QueueSearchCriteria' })

export type QueueSearchCriteria = z.infer<typeof QueueSearchCriteriaSchema>

export const RoutingProfileListSchema = z
  .array(RoutingProfileSchema)
  .meta({ ref: 'RoutingProfileList' })

export type RoutingProfileList = z.infer<typeof RoutingProfileListSchema>

export const SearchRoutingProfilesResponseSchema = z
  .object({
    RoutingProfiles: z
      .intersection(
        RoutingProfileListSchema,
        z.any().meta({ description: 'Information about the routing profiles.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    ApproximateTotalCount: z
      .intersection(
        ApproximateTotalCountSchema,
        z
          .any()
          .meta({
            description: 'The total number of routing profiles which matched your search query.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchRoutingProfilesResponse' })

export type SearchRoutingProfilesResponse = z.infer<typeof SearchRoutingProfilesResponseSchema>

type RoutingProfileSearchConditionListType = z.infer<typeof RoutingProfileSearchCriteriaSchema>[]

export const RoutingProfileSearchConditionListSchema: z.ZodType<RoutingProfileSearchConditionListType> =
  z
    .array(z.lazy(() => RoutingProfileSearchCriteriaSchema))
    .meta({ ref: 'RoutingProfileSearchConditionList' })

export type RoutingProfileSearchConditionList = z.infer<
  typeof RoutingProfileSearchConditionListSchema
>

type RoutingProfileSearchCriteriaType = {
  OrConditions?: z.infer<typeof RoutingProfileSearchConditionListSchema> & {
    [key: string]: unknown
  }
  AndConditions?: z.infer<typeof RoutingProfileSearchConditionListSchema> & {
    [key: string]: unknown
  }
  StringCondition?: z.infer<typeof StringConditionSchema>
}

export const RoutingProfileSearchCriteriaSchema: z.ZodType<RoutingProfileSearchCriteriaType> = z
  .object({
    OrConditions: z
      .intersection(
        z.lazy(() => RoutingProfileSearchConditionListSchema),
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an OR condition.',
          }),
      )
      .exactOptional(),
    AndConditions: z
      .intersection(
        z.lazy(() => RoutingProfileSearchConditionListSchema),
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an AND condition.',
          }),
      )
      .exactOptional(),
    StringCondition: StringConditionSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  })
  .meta({ ref: 'RoutingProfileSearchCriteria' })

export type RoutingProfileSearchCriteria = z.infer<typeof RoutingProfileSearchCriteriaSchema>

export const SecurityProfileSearchSummarySchema = z
  .object({
    Id: z
      .intersection(
        SecurityProfileIdSchema,
        z.any().meta({ description: 'The identifier of the security profile.' }),
      )
      .exactOptional(),
    OrganizationResourceId: z
      .intersection(
        InstanceIdSchema,
        z.any().meta({ description: 'The organization resource identifier.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the security profile.' }),
      )
      .exactOptional(),
    SecurityProfileName: z
      .intersection(
        SecurityProfileNameSchema,
        z.any().meta({ description: 'The name of the security profile.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        SecurityProfileDescriptionSchema,
        z.any().meta({ description: 'The description of the security profile.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the returned security profiles.' })
  .meta({ ref: 'SecurityProfileSearchSummary' })

export type SecurityProfileSearchSummary = z.infer<typeof SecurityProfileSearchSummarySchema>

export const SecurityProfilesSearchSummaryListSchema = z
  .array(SecurityProfileSearchSummarySchema)
  .meta({ ref: 'SecurityProfilesSearchSummaryList' })

export type SecurityProfilesSearchSummaryList = z.infer<
  typeof SecurityProfilesSearchSummaryListSchema
>

export const SearchSecurityProfilesResponseSchema = z
  .object({
    SecurityProfiles: z
      .intersection(
        SecurityProfilesSearchSummaryListSchema,
        z.any().meta({ description: 'Information about the security profiles.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    ApproximateTotalCount: z
      .intersection(
        ApproximateTotalCountSchema,
        z
          .any()
          .meta({
            description: 'The total number of security profiles which matched your search query.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchSecurityProfilesResponse' })

export type SearchSecurityProfilesResponse = z.infer<typeof SearchSecurityProfilesResponseSchema>

type SecurityProfileSearchConditionListType = z.infer<typeof SecurityProfileSearchCriteriaSchema>[]

export const SecurityProfileSearchConditionListSchema: z.ZodType<SecurityProfileSearchConditionListType> =
  z
    .array(z.lazy(() => SecurityProfileSearchCriteriaSchema))
    .meta({ ref: 'SecurityProfileSearchConditionList' })

export type SecurityProfileSearchConditionList = z.infer<
  typeof SecurityProfileSearchConditionListSchema
>

type SecurityProfileSearchCriteriaType = {
  OrConditions?: z.infer<typeof SecurityProfileSearchConditionListSchema> & {
    [key: string]: unknown
  }
  AndConditions?: z.infer<typeof SecurityProfileSearchConditionListSchema> & {
    [key: string]: unknown
  }
  StringCondition?: z.infer<typeof StringConditionSchema>
}

export const SecurityProfileSearchCriteriaSchema: z.ZodType<SecurityProfileSearchCriteriaType> = z
  .object({
    OrConditions: z
      .intersection(
        z.lazy(() => SecurityProfileSearchConditionListSchema),
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an OR condition.',
          }),
      )
      .exactOptional(),
    AndConditions: z
      .intersection(
        z.lazy(() => SecurityProfileSearchConditionListSchema),
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an AND condition.',
          }),
      )
      .exactOptional(),
    StringCondition: StringConditionSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
  })
  .meta({ ref: 'SecurityProfileSearchCriteria' })

export type SecurityProfileSearchCriteria = z.infer<typeof SecurityProfileSearchCriteriaSchema>

export const UserIdentityInfoLiteSchema = z
  .object({
    FirstName: z
      .intersection(AgentFirstNameSchema, z.any().meta({ description: "The user's first name." }))
      .exactOptional(),
    LastName: z
      .intersection(AgentLastNameSchema, z.any().meta({ description: "The user's last name." }))
      .exactOptional(),
  })
  .meta({ description: "The user's first name and last name." })
  .meta({ ref: 'UserIdentityInfoLite' })

export type UserIdentityInfoLite = z.infer<typeof UserIdentityInfoLiteSchema>

export const UserSearchSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user.' }),
      )
      .exactOptional(),
    DirectoryUserId: z
      .intersection(
        DirectoryUserIdSchema,
        z.any().meta({ description: 'The directory identifier of the user.' }),
      )
      .exactOptional(),
    HierarchyGroupId: z
      .intersection(
        HierarchyGroupIdSchema,
        z.any().meta({ description: "The identifier of the user's hierarchy group." }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        UserIdSchema,
        z.any().meta({ description: "The identifier of the user's summary." }),
      )
      .exactOptional(),
    IdentityInfo: z
      .intersection(
        UserIdentityInfoLiteSchema,
        z.any().meta({ description: "The user's first name and last name." }),
      )
      .exactOptional(),
    PhoneConfig: UserPhoneConfigSchema.exactOptional(),
    RoutingProfileId: z
      .intersection(
        RoutingProfileIdSchema,
        z.any().meta({ description: "The identifier of the user's routing profile." }),
      )
      .exactOptional(),
    SecurityProfileIds: z
      .intersection(
        SecurityProfileIdsSchema,
        z.any().meta({ description: "The identifiers of the user's security profiles." }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(AgentUsernameSchema, z.any().meta({ description: 'The name of the user.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the returned users.' })
  .meta({ ref: 'UserSearchSummary' })

export type UserSearchSummary = z.infer<typeof UserSearchSummarySchema>

export const UserSearchSummaryListSchema = z
  .array(UserSearchSummarySchema)
  .meta({ ref: 'UserSearchSummaryList' })

export type UserSearchSummaryList = z.infer<typeof UserSearchSummaryListSchema>

export const SearchUsersResponseSchema = z
  .object({
    Users: z
      .intersection(
        UserSearchSummaryListSchema,
        z.any().meta({ description: 'Information about the users.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
    ApproximateTotalCount: z
      .intersection(
        ApproximateTotalCountSchema,
        z.any().meta({ description: 'The total number of users who matched your search query.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchUsersResponse' })

export type SearchUsersResponse = z.infer<typeof SearchUsersResponseSchema>

export const HierarchyGroupMatchTypeSchema = z
  .enum(['EXACT', 'WITH_CHILD_GROUPS'])
  .meta({ ref: 'HierarchyGroupMatchType' })

export type HierarchyGroupMatchType = z.infer<typeof HierarchyGroupMatchTypeSchema>

export const HierarchyGroupConditionSchema = z
  .object({
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value in the hierarchy group condition.' }),
      )
      .exactOptional(),
    HierarchyGroupMatchType: z
      .intersection(
        HierarchyGroupMatchTypeSchema,
        z.any().meta({ description: 'The type of hierarchy group match.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A leaf node condition which can be used to specify a hierarchy group condition.',
  })
  .meta({ ref: 'HierarchyGroupCondition' })

export type HierarchyGroupCondition = z.infer<typeof HierarchyGroupConditionSchema>

type UserSearchConditionListType = z.infer<typeof UserSearchCriteriaSchema>[]

export const UserSearchConditionListSchema: z.ZodType<UserSearchConditionListType> = z
  .array(z.lazy(() => UserSearchCriteriaSchema))
  .meta({ ref: 'UserSearchConditionList' })

export type UserSearchConditionList = z.infer<typeof UserSearchConditionListSchema>

type UserSearchCriteriaType = {
  OrConditions?: z.infer<typeof UserSearchConditionListSchema> & { [key: string]: unknown }
  AndConditions?: z.infer<typeof UserSearchConditionListSchema> & { [key: string]: unknown }
  StringCondition?: z.infer<typeof StringConditionSchema> & { [key: string]: unknown }
  HierarchyGroupCondition?: z.infer<typeof HierarchyGroupConditionSchema> & {
    [key: string]: unknown
  }
}

export const UserSearchCriteriaSchema: z.ZodType<UserSearchCriteriaType> = z
  .object({
    OrConditions: z
      .intersection(
        z.lazy(() => UserSearchConditionListSchema),
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an <code>OR</code> condition.',
          }),
      )
      .exactOptional(),
    AndConditions: z
      .intersection(
        z.lazy(() => UserSearchConditionListSchema),
        z
          .any()
          .meta({
            description:
              'A list of conditions which would be applied together with an <code>AND</code> condition. ',
          }),
      )
      .exactOptional(),
    StringCondition: z
      .intersection(
        StringConditionSchema,
        z
          .any()
          .meta({
            description: 'A leaf node condition which can be used to specify a string condition.',
          }),
      )
      .exactOptional(),
    HierarchyGroupCondition: z
      .intersection(
        HierarchyGroupConditionSchema,
        z
          .any()
          .meta({
            description:
              'A leaf node condition which can be used to specify a hierarchy group condition.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
  })
  .meta({ ref: 'UserSearchCriteria' })

export type UserSearchCriteria = z.infer<typeof UserSearchCriteriaSchema>

export const VocabularySummarySchema = z
  .object({
    Name: z.intersection(
      VocabularyNameSchema,
      z.any().meta({ description: 'A unique name of the custom vocabulary.' }),
    ),
    Id: z.intersection(
      VocabularyIdSchema,
      z.any().meta({ description: 'The identifier of the custom vocabulary.' }),
    ),
    Arn: z.intersection(
      ARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the custom vocabulary.' }),
    ),
    LanguageCode: z.intersection(
      VocabularyLanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        }),
    ),
    State: z.intersection(
      VocabularyStateSchema,
      z.any().meta({ description: 'The current state of the custom vocabulary.' }),
    ),
    LastModifiedTime: z.intersection(
      VocabularyLastModifiedTimeSchema,
      z.any().meta({ description: 'The timestamp when the custom vocabulary was last modified.' }),
    ),
    FailureReason: z
      .intersection(
        VocabularyFailureReasonSchema,
        z.any().meta({ description: 'The reason why the custom vocabulary was not created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about the custom vocabulary.' })
  .meta({ ref: 'VocabularySummary' })

export type VocabularySummary = z.infer<typeof VocabularySummarySchema>

export const VocabularySummaryListSchema = z
  .array(VocabularySummarySchema)
  .meta({ ref: 'VocabularySummaryList' })

export type VocabularySummaryList = z.infer<typeof VocabularySummaryListSchema>

export const SearchVocabulariesResponseSchema = z
  .object({
    VocabularySummaryList: z
      .intersection(
        VocabularySummaryListSchema,
        z.any().meta({ description: 'The list of the available custom vocabularies.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        VocabularyNextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the token for the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchVocabulariesResponse' })

export type SearchVocabulariesResponse = z.infer<typeof SearchVocabulariesResponseSchema>

export const StartChatContactResponseSchema = z
  .object({
    ContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of this contact within the Amazon Connect instance. ',
          }),
      )
      .exactOptional(),
    ParticipantId: z
      .intersection(
        ParticipantIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for a chat participant. The participantId for a chat participant is the same throughout the chat lifecycle.',
          }),
      )
      .exactOptional(),
    ParticipantToken: z
      .intersection(
        ParticipantTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token used by the chat participant to call <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a>. The participant token is valid for the lifetime of a chat participant.',
          }),
      )
      .exactOptional(),
    ContinuedFromContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description:
              'The contactId from which a persistent chat session is started. This field is populated only for persistent chats.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartChatContactResponse' })

export type StartChatContactResponse = z.infer<typeof StartChatContactResponseSchema>

export const ChatContentTypeSchema = z.string().min(1).max(100).meta({ ref: 'ChatContentType' })

export type ChatContentType = z.infer<typeof ChatContentTypeSchema>

export const ChatContentSchema = z.string().min(1).max(16384).meta({ ref: 'ChatContent' })

export type ChatContent = z.infer<typeof ChatContentSchema>

export const SupportedMessagingContentTypeSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'SupportedMessagingContentType' })

export type SupportedMessagingContentType = z.infer<typeof SupportedMessagingContentTypeSchema>

export const RehydrationTypeSchema = z
  .enum(['ENTIRE_PAST_SESSION', 'FROM_SEGMENT'])
  .meta({ ref: 'RehydrationType' })

export type RehydrationType = z.infer<typeof RehydrationTypeSchema>

export const StartContactRecordingResponseSchema = z
  .object({})
  .meta({ ref: 'StartContactRecordingResponse' })

export type StartContactRecordingResponse = z.infer<typeof StartContactRecordingResponseSchema>

export const VoiceRecordingTrackSchema = z
  .enum(['FROM_AGENT', 'TO_AGENT', 'ALL'])
  .meta({ ref: 'VoiceRecordingTrack' })

export type VoiceRecordingTrack = z.infer<typeof VoiceRecordingTrackSchema>

export const StreamingIdSchema = z.string().min(1).max(100).meta({ ref: 'StreamingId' })

export type StreamingId = z.infer<typeof StreamingIdSchema>

export const StartContactStreamingResponseSchema = z
  .object({
    StreamingId: z.intersection(
      StreamingIdSchema,
      z.any().meta({ description: 'The identifier of the streaming configuration enabled. ' }),
    ),
  })
  .meta({ ref: 'StartContactStreamingResponse' })

export type StartContactStreamingResponse = z.infer<typeof StartContactStreamingResponseSchema>

export const ChatStreamingEndpointARNSchema = z
  .string()
  .min(1)
  .max(350)
  .meta({ ref: 'ChatStreamingEndpointARN' })

export type ChatStreamingEndpointARN = z.infer<typeof ChatStreamingEndpointARNSchema>

export const StartOutboundVoiceContactResponseSchema = z
  .object({
    ContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of this contact within the Amazon Connect instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartOutboundVoiceContactResponse' })

export type StartOutboundVoiceContactResponse = z.infer<
  typeof StartOutboundVoiceContactResponseSchema
>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const DestinationNotAllowedExceptionSchema = z
  .any()
  .meta({ ref: 'DestinationNotAllowedException' })

export type DestinationNotAllowedException = z.infer<typeof DestinationNotAllowedExceptionSchema>

export const OutboundContactNotPermittedExceptionSchema = z
  .any()
  .meta({ ref: 'OutboundContactNotPermittedException' })

export type OutboundContactNotPermittedException = z.infer<
  typeof OutboundContactNotPermittedExceptionSchema
>

export const StartTaskContactResponseSchema = z
  .object({
    ContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of this contact within the Amazon Connect instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartTaskContactResponse' })

export type StartTaskContactResponse = z.infer<typeof StartTaskContactResponseSchema>

export const StopContactResponseSchema = z.object({}).meta({ ref: 'StopContactResponse' })

export type StopContactResponse = z.infer<typeof StopContactResponseSchema>

export const ContactNotFoundExceptionSchema = z.any().meta({ ref: 'ContactNotFoundException' })

export type ContactNotFoundException = z.infer<typeof ContactNotFoundExceptionSchema>

export const StopContactRecordingResponseSchema = z
  .object({})
  .meta({ ref: 'StopContactRecordingResponse' })

export type StopContactRecordingResponse = z.infer<typeof StopContactRecordingResponseSchema>

export const StopContactStreamingResponseSchema = z
  .object({})
  .meta({ ref: 'StopContactStreamingResponse' })

export type StopContactStreamingResponse = z.infer<typeof StopContactStreamingResponseSchema>

export const SuspendContactRecordingResponseSchema = z
  .object({})
  .meta({ ref: 'SuspendContactRecordingResponse' })

export type SuspendContactRecordingResponse = z.infer<typeof SuspendContactRecordingResponseSchema>

export const TransferContactResponseSchema = z
  .object({
    ContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the contact in this instance of Amazon Connect. ',
          }),
      )
      .exactOptional(),
    ContactArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TransferContactResponse' })

export type TransferContactResponse = z.infer<typeof TransferContactResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateContactResponseSchema = z.object({}).meta({ ref: 'UpdateContactResponse' })

export type UpdateContactResponse = z.infer<typeof UpdateContactResponseSchema>

export const UpdateContactAttributesResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateContactAttributesResponse' })

export type UpdateContactAttributesResponse = z.infer<typeof UpdateContactAttributesResponseSchema>

export const UpdateContactFlowContentResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateContactFlowContentResponse' })

export type UpdateContactFlowContentResponse = z.infer<
  typeof UpdateContactFlowContentResponseSchema
>

export const UpdateContactFlowMetadataResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateContactFlowMetadataResponse' })

export type UpdateContactFlowMetadataResponse = z.infer<
  typeof UpdateContactFlowMetadataResponseSchema
>

export const UpdateContactFlowModuleContentResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateContactFlowModuleContentResponse' })

export type UpdateContactFlowModuleContentResponse = z.infer<
  typeof UpdateContactFlowModuleContentResponseSchema
>

export const UpdateContactFlowModuleMetadataResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateContactFlowModuleMetadataResponse' })

export type UpdateContactFlowModuleMetadataResponse = z.infer<
  typeof UpdateContactFlowModuleMetadataResponseSchema
>

export const UpdateContactFlowNameResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateContactFlowNameResponse' })

export type UpdateContactFlowNameResponse = z.infer<typeof UpdateContactFlowNameResponseSchema>

export const UpdateContactScheduleResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateContactScheduleResponse' })

export type UpdateContactScheduleResponse = z.infer<typeof UpdateContactScheduleResponseSchema>

export const UpdateParticipantRoleConfigResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateParticipantRoleConfigResponse' })

export type UpdateParticipantRoleConfigResponse = z.infer<
  typeof UpdateParticipantRoleConfigResponseSchema
>

export const TimerEligibleParticipantRolesSchema = z
  .enum(['CUSTOMER', 'AGENT'])
  .meta({ ref: 'TimerEligibleParticipantRoles' })

export type TimerEligibleParticipantRoles = z.infer<typeof TimerEligibleParticipantRolesSchema>

export const ParticipantTimerTypeSchema = z
  .enum(['IDLE', 'DISCONNECT_NONCUSTOMER'])
  .meta({ ref: 'ParticipantTimerType' })

export type ParticipantTimerType = z.infer<typeof ParticipantTimerTypeSchema>

export const ParticipantTimerActionSchema = z
  .literal('Unset')
  .meta({ ref: 'ParticipantTimerAction' })

export type ParticipantTimerAction = z.infer<typeof ParticipantTimerActionSchema>

export const ParticipantTimerDurationInMinutesSchema = z
  .int()
  .min(2)
  .max(480)
  .meta({ ref: 'ParticipantTimerDurationInMinutes' })

export type ParticipantTimerDurationInMinutes = z.infer<
  typeof ParticipantTimerDurationInMinutesSchema
>

export const ParticipantTimerValueSchema = z
  .object({
    ParticipantTimerAction: z
      .intersection(
        ParticipantTimerActionSchema,
        z
          .any()
          .meta({
            description:
              'The timer action. Currently only one value is allowed: <code>Unset</code>. It deletes a timer.',
          }),
      )
      .exactOptional(),
    ParticipantTimerDurationInMinutes: z
      .intersection(
        ParticipantTimerDurationInMinutesSchema,
        z.any().meta({ description: 'The duration of a timer, in minutes. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The value of the timer. Either the timer action (<code>Unset</code> to delete the timer), or the duration of the timer in minutes. Only one value can be set.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
  })
  .meta({ ref: 'ParticipantTimerValue' })

export type ParticipantTimerValue = z.infer<typeof ParticipantTimerValueSchema>

export const ParticipantTimerConfigurationSchema = z
  .object({
    ParticipantRole: z.intersection(
      TimerEligibleParticipantRolesSchema,
      z.any().meta({ description: 'The role of the participant in the chat conversation.' }),
    ),
    TimerType: z.intersection(
      ParticipantTimerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of timer. <code>IDLE</code> indicates the timer applies for considering a human chat participant as idle. <code>DISCONNECT_NONCUSTOMER</code> indicates the timer applies to automatically disconnecting a chat participant due to idleness.',
        }),
    ),
    TimerValue: z.intersection(
      ParticipantTimerValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the timer. Either the timer action (Unset to delete the timer), or the duration of the timer in minutes. Only one value can be set.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Configuration information for the timer. After the timer configuration is set, it persists for the duration of the chat. It persists across new contacts in the chain, for example, transfer contacts.</p> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
  })
  .meta({ ref: 'ParticipantTimerConfiguration' })

export type ParticipantTimerConfiguration = z.infer<typeof ParticipantTimerConfigurationSchema>

export const ParticipantTimerConfigListSchema = z
  .array(ParticipantTimerConfigurationSchema)
  .min(1)
  .max(6)
  .meta({ ref: 'ParticipantTimerConfigList' })

export type ParticipantTimerConfigList = z.infer<typeof ParticipantTimerConfigListSchema>

export const ChatParticipantRoleConfigSchema = z
  .object({
    ParticipantTimerConfigList: z.intersection(
      ParticipantTimerConfigListSchema,
      z
        .any()
        .meta({
          description:
            'A list of participant timers. You can specify any unique combination of role and timer type. Duplicate entries error out the request with a 400.',
        }),
    ),
  })
  .meta({ description: 'Configuration information for the chat participant role.' })
  .meta({ ref: 'ChatParticipantRoleConfig' })

export type ChatParticipantRoleConfig = z.infer<typeof ChatParticipantRoleConfigSchema>

export const UpdatePhoneNumberResponseSchema = z
  .object({
    PhoneNumberId: z
      .intersection(
        PhoneNumberIdSchema,
        z.any().meta({ description: 'A unique identifier for the phone number.' }),
      )
      .exactOptional(),
    PhoneNumberArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the phone number.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdatePhoneNumberResponse' })

export type UpdatePhoneNumberResponse = z.infer<typeof UpdatePhoneNumberResponseSchema>

export const UpdateTaskTemplateResponseSchema = z
  .object({
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        TaskTemplateIdSchema,
        z.any().meta({ description: 'The identifier of the task template resource.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        TaskTemplateArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for the task template resource.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        TaskTemplateNameSchema,
        z.any().meta({ description: 'The name of the task template.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        TaskTemplateDescriptionSchema,
        z.any().meta({ description: 'The description of the task template.' }),
      )
      .exactOptional(),
    ContactFlowId: z
      .intersection(
        ContactFlowIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          }),
      )
      .exactOptional(),
    Constraints: z
      .intersection(
        TaskTemplateConstraintsSchema,
        z.any().meta({ description: 'Constraints that are applicable to the fields listed.' }),
      )
      .exactOptional(),
    Defaults: z
      .intersection(
        TaskTemplateDefaultsSchema,
        z
          .any()
          .meta({
            description:
              'The default values for fields when a task is created by referencing this template.',
          }),
      )
      .exactOptional(),
    Fields: z
      .intersection(
        TaskTemplateFieldsSchema,
        z.any().meta({ description: 'Fields that are part of the template.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TaskTemplateStatusSchema,
        z
          .any()
          .meta({
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'The timestamp when the task template was last modified.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        Timestamp2Schema,
        z.any().meta({ description: 'The timestamp when the task template was created.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTaskTemplateResponse' })

export type UpdateTaskTemplateResponse = z.infer<typeof UpdateTaskTemplateResponseSchema>

export const UpdateTrafficDistributionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateTrafficDistributionResponse' })

export type UpdateTrafficDistributionResponse = z.infer<
  typeof UpdateTrafficDistributionResponseSchema
>

export const HierarchyLevelUpdateSchema = z
  .object({
    Name: z.intersection(
      HierarchyLevelNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the user hierarchy level. Must not be more than 50 characters.',
        }),
    ),
  })
  .meta({ description: 'Contains information about the hierarchy level to update.' })
  .meta({ ref: 'HierarchyLevelUpdate' })

export type HierarchyLevelUpdate = z.infer<typeof HierarchyLevelUpdateSchema>

export const AgentStatusTypesSchema = z
  .array(AgentStatusTypeSchema)
  .max(3)
  .meta({ ref: 'AgentStatusTypes' })

export type AgentStatusTypes = z.infer<typeof AgentStatusTypesSchema>

export const AllowedMonitorCapabilitiesSchema = z
  .array(MonitorCapabilitySchema)
  .max(2)
  .meta({ ref: 'AllowedMonitorCapabilities' })

export type AllowedMonitorCapabilities = z.infer<typeof AllowedMonitorCapabilitiesSchema>

export const AnswerMachineDetectionConfigSchema = z
  .object({
    EnableAnswerMachineDetection: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The flag to indicate if answer machine detection analysis needs to be performed for a voice call. If set to <code>true</code>, <code>TrafficType</code> must be set as <code>CAMPAIGN</code>. ',
          }),
      )
      .exactOptional(),
    AwaitAnswerMachinePrompt: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Wait for the answering machine prompt.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration of the answering machine detection.' })
  .meta({ ref: 'AnswerMachineDetectionConfig' })

export type AnswerMachineDetectionConfig = z.infer<typeof AnswerMachineDetectionConfigSchema>

export const AssociateApprovedOriginRequestSchema = z
  .object({
    Origin: z.intersection(
      OriginSchema,
      z.any().meta({ description: 'The domain to add to your allow list.' }),
    ),
  })
  .meta({ ref: 'AssociateApprovedOriginRequest' })

export type AssociateApprovedOriginRequest = z.infer<typeof AssociateApprovedOriginRequestSchema>

export const AssociateBotRequestSchema = z
  .object({
    LexBot: LexBotSchema.exactOptional(),
    LexV2Bot: z
      .intersection(
        LexV2BotSchema,
        z.any().meta({ description: 'The Amazon Lex V2 bot to associate with the instance.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateBotRequest' })

export type AssociateBotRequest = z.infer<typeof AssociateBotRequestSchema>

export const AssociateDefaultVocabularyRequestSchema = z
  .object({
    VocabularyId: z
      .intersection(
        VocabularyIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateDefaultVocabularyRequest' })

export type AssociateDefaultVocabularyRequest = z.infer<
  typeof AssociateDefaultVocabularyRequestSchema
>

export const InstanceStorageResourceTypeSchema = z
  .enum([
    'CHAT_TRANSCRIPTS',
    'CALL_RECORDINGS',
    'SCHEDULED_REPORTS',
    'MEDIA_STREAMS',
    'CONTACT_TRACE_RECORDS',
    'AGENT_EVENTS',
    'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
    'ATTACHMENTS',
    'CONTACT_EVALUATIONS',
  ])
  .meta({ ref: 'InstanceStorageResourceType' })

export type InstanceStorageResourceType = z.infer<typeof InstanceStorageResourceTypeSchema>

export const AssociateInstanceStorageConfigRequestSchema = z
  .object({
    ResourceType: z.intersection(
      InstanceStorageResourceTypeSchema,
      z.any().meta({ description: 'A valid resource type.' }),
    ),
    StorageConfig: z.intersection(
      InstanceStorageConfigSchema,
      z.any().meta({ description: 'A valid storage type.' }),
    ),
  })
  .meta({ ref: 'AssociateInstanceStorageConfigRequest' })

export type AssociateInstanceStorageConfigRequest = z.infer<
  typeof AssociateInstanceStorageConfigRequestSchema
>

export const AssociateLambdaFunctionRequestSchema = z
  .object({
    FunctionArn: z.intersection(
      FunctionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
        }),
    ),
  })
  .meta({ ref: 'AssociateLambdaFunctionRequest' })

export type AssociateLambdaFunctionRequest = z.infer<typeof AssociateLambdaFunctionRequestSchema>

export const AssociateLexBotRequestSchema = z
  .object({
    LexBot: z.intersection(
      LexBotSchema,
      z.any().meta({ description: 'The Amazon Lex bot to associate with the instance.' }),
    ),
  })
  .meta({ ref: 'AssociateLexBotRequest' })

export type AssociateLexBotRequest = z.infer<typeof AssociateLexBotRequestSchema>

export const AssociatePhoneNumberContactFlowRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactFlowId: z.intersection(
      ContactFlowIdSchema,
      z.any().meta({ description: 'The identifier of the flow.' }),
    ),
  })
  .meta({ ref: 'AssociatePhoneNumberContactFlowRequest' })

export type AssociatePhoneNumberContactFlowRequest = z.infer<
  typeof AssociatePhoneNumberContactFlowRequestSchema
>

export const QuickConnectsListSchema = z
  .array(QuickConnectIdSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'QuickConnectsList' })

export type QuickConnectsList = z.infer<typeof QuickConnectsListSchema>

export const AssociateQueueQuickConnectsRequestSchema = z
  .object({
    QuickConnectIds: z.intersection(
      QuickConnectsListSchema,
      z.any().meta({ description: 'The quick connects to associate with this queue.' }),
    ),
  })
  .meta({ ref: 'AssociateQueueQuickConnectsRequest' })

export type AssociateQueueQuickConnectsRequest = z.infer<
  typeof AssociateQueueQuickConnectsRequestSchema
>

export const RoutingProfileQueueConfigListSchema = z
  .array(RoutingProfileQueueConfigSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'RoutingProfileQueueConfigList' })

export type RoutingProfileQueueConfigList = z.infer<typeof RoutingProfileQueueConfigListSchema>

export const AssociateRoutingProfileQueuesRequestSchema = z
  .object({
    QueueConfigs: z.intersection(
      RoutingProfileQueueConfigListSchema,
      z.any().meta({ description: 'The queues to associate with this routing profile.' }),
    ),
  })
  .meta({ ref: 'AssociateRoutingProfileQueuesRequest' })

export type AssociateRoutingProfileQueuesRequest = z.infer<
  typeof AssociateRoutingProfileQueuesRequestSchema
>

export const AssociateSecurityKeyRequestSchema = z
  .object({
    Key: z.intersection(
      PEMSchema,
      z.any().meta({ description: 'A valid security key in PEM format.' }),
    ),
  })
  .meta({ ref: 'AssociateSecurityKeyRequest' })

export type AssociateSecurityKeyRequest = z.infer<typeof AssociateSecurityKeyRequestSchema>

export const AttributeNameSchema = z.string().min(1).max(32767).meta({ ref: 'AttributeName' })

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const CampaignIdSchema = z.string().min(1).max(100).meta({ ref: 'CampaignId' })

export type CampaignId = z.infer<typeof CampaignIdSchema>

export const ChatDurationInMinutesSchema = z
  .int()
  .min(60)
  .max(10080)
  .meta({ ref: 'ChatDurationInMinutes' })

export type ChatDurationInMinutes = z.infer<typeof ChatDurationInMinutesSchema>

export const ChatMessageSchema = z
  .object({
    ContentType: z.intersection(
      ChatContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
        }),
    ),
    Content: z.intersection(
      ChatContentSchema,
      z
        .any()
        .meta({
          description:
            '<p>The content of the chat message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'A chat message.' })
  .meta({ ref: 'ChatMessage' })

export type ChatMessage = z.infer<typeof ChatMessageSchema>

export const ChatStreamingConfigurationSchema = z
  .object({
    StreamingEndpointArn: z.intersection(
      ChatStreamingEndpointARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the standard Amazon SNS topic. The Amazon Resource Name (ARN) of the streaming endpoint that is used to publish real-time message streaming for chat conversations.',
        }),
    ),
  })
  .meta({ description: 'The streaming configuration, such as the Amazon SNS streaming endpoint.' })
  .meta({ ref: 'ChatStreamingConfiguration' })

export type ChatStreamingConfiguration = z.infer<typeof ChatStreamingConfigurationSchema>

export const ClientTokenSchema = z.string().max(500).meta({ ref: 'ClientToken' })

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const ClaimPhoneNumberRequestSchema = z
  .object({
    TargetArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
        }),
    ),
    PhoneNumber: z.intersection(
      PhoneNumberSchema,
      z
        .any()
        .meta({
          description:
            'The phone number you want to claim. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
        }),
    ),
    PhoneNumberDescription: z
      .intersection(
        PhoneNumberDescriptionSchema,
        z.any().meta({ description: 'The description of the phone number.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p> <p>Pattern: <code>^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ClaimPhoneNumberRequest' })

export type ClaimPhoneNumberRequest = z.infer<typeof ClaimPhoneNumberRequestSchema>

export const ContactFlowTypesSchema = z
  .array(ContactFlowTypeSchema)
  .max(10)
  .meta({ ref: 'ContactFlowTypes' })

export type ContactFlowTypes = z.infer<typeof ContactFlowTypesSchema>

export const CreateAgentStatusRequestSchema = z
  .object({
    Name: z.intersection(
      AgentStatusNameSchema,
      z.any().meta({ description: 'The name of the status.' }),
    ),
    Description: z
      .intersection(
        AgentStatusDescriptionSchema,
        z.any().meta({ description: 'The description of the status.' }),
      )
      .exactOptional(),
    State: z.intersection(
      AgentStatusStateSchema,
      z.any().meta({ description: 'The state of the status.' }),
    ),
    DisplayOrder: z
      .intersection(
        AgentStatusOrderNumberSchema,
        z.any().meta({ description: 'The display order of the status.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateAgentStatusRequest' })

export type CreateAgentStatusRequest = z.infer<typeof CreateAgentStatusRequestSchema>

export const CreateContactFlowModuleRequestSchema = z
  .object({
    Name: z.intersection(
      ContactFlowModuleNameSchema,
      z.any().meta({ description: 'The name of the flow module.' }),
    ),
    Description: z
      .intersection(
        ContactFlowModuleDescriptionSchema,
        z.any().meta({ description: 'The description of the flow module. ' }),
      )
      .exactOptional(),
    Content: z.intersection(
      ContactFlowModuleContentSchema,
      z.any().meta({ description: 'The content of the flow module.' }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateContactFlowModuleRequest' })

export type CreateContactFlowModuleRequest = z.infer<typeof CreateContactFlowModuleRequestSchema>

export const CreateContactFlowRequestSchema = z
  .object({
    Name: z.intersection(
      ContactFlowNameSchema,
      z.any().meta({ description: 'The name of the flow.' }),
    ),
    Type: z.intersection(
      ContactFlowTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
        }),
    ),
    Description: z
      .intersection(
        ContactFlowDescriptionSchema,
        z.any().meta({ description: 'The description of the flow. ' }),
      )
      .exactOptional(),
    Content: z.intersection(
      ContactFlowContentSchema,
      z.any().meta({ description: 'The content of the flow. ' }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateContactFlowRequest' })

export type CreateContactFlowRequest = z.infer<typeof CreateContactFlowRequestSchema>

export const CreateHoursOfOperationRequestSchema = z
  .object({
    Name: z.intersection(
      CommonNameLength127Schema,
      z.any().meta({ description: 'The name of the hours of operation.' }),
    ),
    Description: z
      .intersection(
        HoursOfOperationDescriptionSchema,
        z.any().meta({ description: 'The description of the hours of operation.' }),
      )
      .exactOptional(),
    TimeZone: z.intersection(
      TimeZoneSchema,
      z.any().meta({ description: 'The time zone of the hours of operation.' }),
    ),
    Config: z.intersection(
      HoursOfOperationConfigListSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information for the hours of operation: day, start time, and end time.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateHoursOfOperationRequest' })

export type CreateHoursOfOperationRequest = z.infer<typeof CreateHoursOfOperationRequestSchema>

export const DirectoryIdSchema = z
  .string()
  .regex(/^d-[0-9a-f]{10}$/)
  .length(12)
  .meta({ ref: 'DirectoryId' })

export type DirectoryId = z.infer<typeof DirectoryIdSchema>

export const CreateInstanceRequestSchema = z
  .object({
    ClientToken: z
      .intersection(ClientTokenSchema, z.any().meta({ description: 'The idempotency token.' }))
      .exactOptional(),
    IdentityManagementType: z.intersection(
      DirectoryTypeSchema,
      z
        .any()
        .meta({ description: 'The type of identity management for your Amazon Connect users.' }),
    ),
    InstanceAlias: z
      .intersection(
        DirectoryAliasSchema,
        z.any().meta({ description: 'The name for your instance.' }),
      )
      .exactOptional(),
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier for the directory.' }),
      )
      .exactOptional(),
    InboundCallsEnabled: z.intersection(
      InboundCallsEnabledSchema,
      z.any().meta({ description: 'Your contact center handles incoming contacts.' }),
    ),
    OutboundCallsEnabled: z.intersection(
      OutboundCallsEnabledSchema,
      z.any().meta({ description: 'Your contact center allows outbound calls.' }),
    ),
  })
  .meta({ ref: 'CreateInstanceRequest' })

export type CreateInstanceRequest = z.infer<typeof CreateInstanceRequestSchema>

export const CreateIntegrationAssociationRequestSchema = z
  .object({
    IntegrationType: z.intersection(
      IntegrationTypeSchema,
      z.any().meta({ description: 'The type of information to be ingested.' }),
    ),
    IntegrationArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
        }),
    ),
    SourceApplicationUrl: z
      .intersection(
        URISchema,
        z
          .any()
          .meta({
            description:
              'The URL for the external application. This field is only required for the EVENT integration type.',
          }),
      )
      .exactOptional(),
    SourceApplicationName: z
      .intersection(
        SourceApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the external application. This field is only required for the EVENT integration type.',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the data source. This field is only required for the EVENT integration type.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateIntegrationAssociationRequest' })

export type CreateIntegrationAssociationRequest = z.infer<
  typeof CreateIntegrationAssociationRequestSchema
>

export const ParticipantDetailsToAddSchema = z
  .object({
    ParticipantRole: z
      .intersection(
        ParticipantRoleSchema,
        z.any().meta({ description: 'The role of the participant being added.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The display name of the participant.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details to add for the participant.' })
  .meta({ ref: 'ParticipantDetailsToAdd' })

export type ParticipantDetailsToAdd = z.infer<typeof ParticipantDetailsToAddSchema>

export const CreateParticipantRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. ',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the contact in this instance of Amazon Connect. Only contacts in the CHAT channel are supported.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
    ParticipantDetails: z.intersection(
      ParticipantDetailsToAddSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information identifying the participant.</p> <important> <p>The only Valid value for <code>ParticipantRole</code> is <code>CUSTOM_BOT</code>. </p> <p> <code>DisplayName</code> is <b>Required</b>.</p> </important>',
        }),
    ),
  })
  .meta({ ref: 'CreateParticipantRequest' })

export type CreateParticipantRequest = z.infer<typeof CreateParticipantRequestSchema>

export const CreateQueueRequestSchema = z
  .object({
    Name: z.intersection(
      CommonNameLength127Schema,
      z.any().meta({ description: 'The name of the queue.' }),
    ),
    Description: z
      .intersection(
        QueueDescriptionSchema,
        z.any().meta({ description: 'The description of the queue.' }),
      )
      .exactOptional(),
    OutboundCallerConfig: z
      .intersection(
        OutboundCallerConfigSchema,
        z
          .any()
          .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' }),
      )
      .exactOptional(),
    HoursOfOperationId: z.intersection(
      HoursOfOperationIdSchema,
      z.any().meta({ description: 'The identifier for the hours of operation.' }),
    ),
    MaxContacts: z
      .intersection(
        QueueMaxContactsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of contacts that can be in the queue before it is considered full.',
          }),
      )
      .exactOptional(),
    QuickConnectIds: z
      .intersection(
        QuickConnectsListSchema,
        z
          .any()
          .meta({
            description: 'The quick connects available to agents who are working the queue.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateQueueRequest' })

export type CreateQueueRequest = z.infer<typeof CreateQueueRequestSchema>

export const CreateQuickConnectRequestSchema = z
  .object({
    Name: z.intersection(
      QuickConnectNameSchema,
      z.any().meta({ description: 'The name of the quick connect.' }),
    ),
    Description: z
      .intersection(
        QuickConnectDescriptionSchema,
        z.any().meta({ description: 'The description of the quick connect.' }),
      )
      .exactOptional(),
    QuickConnectConfig: z.intersection(
      QuickConnectConfigSchema,
      z.any().meta({ description: 'Configuration settings for the quick connect.' }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateQuickConnectRequest' })

export type CreateQuickConnectRequest = z.infer<typeof CreateQuickConnectRequestSchema>

export const CreateRoutingProfileRequestSchema = z
  .object({
    Name: z.intersection(
      RoutingProfileNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the routing profile. Must not be more than 127 characters.',
        }),
    ),
    Description: z.intersection(
      RoutingProfileDescriptionSchema,
      z
        .any()
        .meta({
          description: 'Description of the routing profile. Must not be more than 250 characters.',
        }),
    ),
    DefaultOutboundQueueId: z.intersection(
      QueueIdSchema,
      z.any().meta({ description: 'The default outbound queue for the routing profile.' }),
    ),
    QueueConfigs: z
      .intersection(
        RoutingProfileQueueConfigListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
          }),
      )
      .exactOptional(),
    MediaConcurrencies: z.intersection(
      MediaConcurrenciesSchema,
      z
        .any()
        .meta({
          description:
            'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRoutingProfileRequest' })

export type CreateRoutingProfileRequest = z.infer<typeof CreateRoutingProfileRequestSchema>

export const CreateRuleRequestSchema = z
  .object({
    Name: z.intersection(
      RuleNameSchema,
      z.any().meta({ description: 'A unique name for the rule.' }),
    ),
    TriggerEventSource: z.intersection(
      RuleTriggerEventSourceSchema,
      z.any().meta({ description: 'The event source to trigger the rule.' }),
    ),
    Function: z.intersection(
      RuleFunctionSchema,
      z.any().meta({ description: 'The conditions of the rule.' }),
    ),
    Actions: z.intersection(
      RuleActionsSchema,
      z.any().meta({ description: 'A list of actions to be run when the rule is triggered.' }),
    ),
    PublishStatus: z.intersection(
      RulePublishStatusSchema,
      z.any().meta({ description: 'The publish status of the rule.' }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRuleRequest' })

export type CreateRuleRequest = z.infer<typeof CreateRuleRequestSchema>

export const CreateSecurityProfileNameSchema = z
  .string()
  .regex(/^[ a-zA-Z0-9_@-]+$/)
  .min(1)
  .max(127)
  .meta({ ref: 'CreateSecurityProfileName' })

export type CreateSecurityProfileName = z.infer<typeof CreateSecurityProfileNameSchema>

export const CreateSecurityProfileRequestSchema = z
  .object({
    SecurityProfileName: z.intersection(
      CreateSecurityProfileNameSchema,
      z.any().meta({ description: 'The name of the security profile.' }),
    ),
    Description: z
      .intersection(
        SecurityProfileDescriptionSchema,
        z.any().meta({ description: 'The description of the security profile.' }),
      )
      .exactOptional(),
    Permissions: z
      .intersection(
        PermissionsListSchema,
        z
          .any()
          .meta({
            description:
              'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
    AllowedAccessControlTags: z
      .intersection(
        AllowedAccessControlTagsSchema,
        z
          .any()
          .meta({
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          }),
      )
      .exactOptional(),
    TagRestrictedResources: z
      .intersection(
        TagRestrictedResourceListSchema,
        z
          .any()
          .meta({
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateSecurityProfileRequest' })

export type CreateSecurityProfileRequest = z.infer<typeof CreateSecurityProfileRequestSchema>

export const CreateTaskTemplateRequestSchema = z
  .object({
    Name: z.intersection(
      TaskTemplateNameSchema,
      z.any().meta({ description: 'The name of the task template.' }),
    ),
    Description: z
      .intersection(
        TaskTemplateDescriptionSchema,
        z.any().meta({ description: 'The description of the task template.' }),
      )
      .exactOptional(),
    ContactFlowId: z
      .intersection(
        ContactFlowIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          }),
      )
      .exactOptional(),
    Constraints: z
      .intersection(
        TaskTemplateConstraintsSchema,
        z.any().meta({ description: 'Constraints that are applicable to the fields listed.' }),
      )
      .exactOptional(),
    Defaults: z
      .intersection(
        TaskTemplateDefaultsSchema,
        z
          .any()
          .meta({
            description:
              'The default values for fields when a task is created by referencing this template.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TaskTemplateStatusSchema,
        z
          .any()
          .meta({
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
          }),
      )
      .exactOptional(),
    Fields: z.intersection(
      TaskTemplateFieldsSchema,
      z.any().meta({ description: 'Fields that are part of the template.' }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTaskTemplateRequest' })

export type CreateTaskTemplateRequest = z.infer<typeof CreateTaskTemplateRequestSchema>

export const InstanceIdOrArnSchema = z
  .string()
  .regex(
    /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
  )
  .min(1)
  .max(250)
  .meta({ ref: 'InstanceIdOrArn' })

export type InstanceIdOrArn = z.infer<typeof InstanceIdOrArnSchema>

export const CreateTrafficDistributionGroupRequestSchema = z
  .object({
    Name: z.intersection(
      Name128Schema,
      z.any().meta({ description: 'The name for the traffic distribution group. ' }),
    ),
    Description: z
      .intersection(
        Description250Schema,
        z.any().meta({ description: 'A description for the traffic distribution group.' }),
      )
      .exactOptional(),
    InstanceId: z.intersection(
      InstanceIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance that has been replicated. You can find the <code>instanceId</code> in the ARN of the instance.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTrafficDistributionGroupRequest' })

export type CreateTrafficDistributionGroupRequest = z.infer<
  typeof CreateTrafficDistributionGroupRequestSchema
>

export const CreateUseCaseRequestSchema = z
  .object({
    UseCaseType: z.intersection(
      UseCaseTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUseCaseRequest' })

export type CreateUseCaseRequest = z.infer<typeof CreateUseCaseRequestSchema>

export const CreateUserHierarchyGroupRequestSchema = z
  .object({
    Name: z.intersection(
      HierarchyGroupNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the user hierarchy group. Must not be more than 100 characters.',
        }),
    ),
    ParentGroupId: z
      .intersection(
        HierarchyGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUserHierarchyGroupRequest' })

export type CreateUserHierarchyGroupRequest = z.infer<typeof CreateUserHierarchyGroupRequestSchema>

export const PasswordSchema = z
  .string()
  .regex(/\/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\S]{8,64}$\//)
  .meta({ ref: 'Password' })

export type Password = z.infer<typeof PasswordSchema>

export const CreateUserRequestSchema = z
  .object({
    Username: z.intersection(
      AgentUsernameSchema,
      z
        .any()
        .meta({
          description:
            'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
        }),
    ),
    Password: z
      .intersection(
        PasswordSchema,
        z
          .any()
          .meta({
            description:
              'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
          }),
      )
      .exactOptional(),
    IdentityInfo: z
      .intersection(
        UserIdentityInfoSchema,
        z.any().meta({ description: 'The information about the identity of the user.' }),
      )
      .exactOptional(),
    PhoneConfig: z.intersection(
      UserPhoneConfigSchema,
      z.any().meta({ description: 'The phone settings for the user.' }),
    ),
    DirectoryUserId: z
      .intersection(
        DirectoryUserIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
          }),
      )
      .exactOptional(),
    SecurityProfileIds: z.intersection(
      SecurityProfileIdsSchema,
      z.any().meta({ description: 'The identifier of the security profile for the user.' }),
    ),
    RoutingProfileId: z.intersection(
      RoutingProfileIdSchema,
      z.any().meta({ description: 'The identifier of the routing profile for the user.' }),
    ),
    HierarchyGroupId: z
      .intersection(
        HierarchyGroupIdSchema,
        z.any().meta({ description: 'The identifier of the hierarchy group for the user.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUserRequest' })

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const CreateVocabularyRequestSchema = z
  .object({
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. If a create request is received more than once with same client token, subsequent requests return the previous response without creating a vocabulary again.',
          }),
      )
      .exactOptional(),
    VocabularyName: z.intersection(
      VocabularyNameSchema,
      z.any().meta({ description: 'A unique name of the custom vocabulary.' }),
    ),
    LanguageCode: z.intersection(
      VocabularyLanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
        }),
    ),
    Content: z.intersection(
      VocabularyContentSchema,
      z
        .any()
        .meta({
          description:
            'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. The size limit is 50KB. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateVocabularyRequest' })

export type CreateVocabularyRequest = z.infer<typeof CreateVocabularyRequestSchema>

export const CurrentMetricSortCriteriaMaxOneSchema = z
  .array(CurrentMetricSortCriteriaSchema)
  .min(0)
  .max(1)
  .meta({ ref: 'CurrentMetricSortCriteriaMaxOne' })

export type CurrentMetricSortCriteriaMaxOne = z.infer<typeof CurrentMetricSortCriteriaMaxOneSchema>

export const CurrentMetricsSchema = z.array(CurrentMetricSchema).meta({ ref: 'CurrentMetrics' })

export type CurrentMetrics = z.infer<typeof CurrentMetricsSchema>

export const DeleteContactFlowModuleRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteContactFlowModuleRequest' })

export type DeleteContactFlowModuleRequest = z.infer<typeof DeleteContactFlowModuleRequestSchema>

export const DeleteContactFlowRequestSchema = z.object({}).meta({ ref: 'DeleteContactFlowRequest' })

export type DeleteContactFlowRequest = z.infer<typeof DeleteContactFlowRequestSchema>

export const DeleteHoursOfOperationRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteHoursOfOperationRequest' })

export type DeleteHoursOfOperationRequest = z.infer<typeof DeleteHoursOfOperationRequestSchema>

export const DeleteInstanceRequestSchema = z.object({}).meta({ ref: 'DeleteInstanceRequest' })

export type DeleteInstanceRequest = z.infer<typeof DeleteInstanceRequestSchema>

export const DeleteIntegrationAssociationRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteIntegrationAssociationRequest' })

export type DeleteIntegrationAssociationRequest = z.infer<
  typeof DeleteIntegrationAssociationRequestSchema
>

export const DeleteQuickConnectRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteQuickConnectRequest' })

export type DeleteQuickConnectRequest = z.infer<typeof DeleteQuickConnectRequestSchema>

export const DeleteRuleRequestSchema = z.object({}).meta({ ref: 'DeleteRuleRequest' })

export type DeleteRuleRequest = z.infer<typeof DeleteRuleRequestSchema>

export const DeleteSecurityProfileRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteSecurityProfileRequest' })

export type DeleteSecurityProfileRequest = z.infer<typeof DeleteSecurityProfileRequestSchema>

export const DeleteTaskTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteTaskTemplateRequest' })

export type DeleteTaskTemplateRequest = z.infer<typeof DeleteTaskTemplateRequestSchema>

export const TrafficDistributionGroupIdOrArnSchema = z
  .string()
  .regex(
    /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
  )
  .meta({ ref: 'TrafficDistributionGroupIdOrArn' })

export type TrafficDistributionGroupIdOrArn = z.infer<typeof TrafficDistributionGroupIdOrArnSchema>

export const DeleteTrafficDistributionGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteTrafficDistributionGroupRequest' })

export type DeleteTrafficDistributionGroupRequest = z.infer<
  typeof DeleteTrafficDistributionGroupRequestSchema
>

export const DeleteUseCaseRequestSchema = z.object({}).meta({ ref: 'DeleteUseCaseRequest' })

export type DeleteUseCaseRequest = z.infer<typeof DeleteUseCaseRequestSchema>

export const DeleteUserHierarchyGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteUserHierarchyGroupRequest' })

export type DeleteUserHierarchyGroupRequest = z.infer<typeof DeleteUserHierarchyGroupRequestSchema>

export const DeleteUserRequestSchema = z.object({}).meta({ ref: 'DeleteUserRequest' })

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const DeleteVocabularyRequestSchema = z.object({}).meta({ ref: 'DeleteVocabularyRequest' })

export type DeleteVocabularyRequest = z.infer<typeof DeleteVocabularyRequestSchema>

export const DescribeAgentStatusRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeAgentStatusRequest' })

export type DescribeAgentStatusRequest = z.infer<typeof DescribeAgentStatusRequestSchema>

export const DescribeContactFlowModuleRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeContactFlowModuleRequest' })

export type DescribeContactFlowModuleRequest = z.infer<
  typeof DescribeContactFlowModuleRequestSchema
>

export const DescribeContactFlowRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeContactFlowRequest' })

export type DescribeContactFlowRequest = z.infer<typeof DescribeContactFlowRequestSchema>

export const DescribeContactRequestSchema = z.object({}).meta({ ref: 'DescribeContactRequest' })

export type DescribeContactRequest = z.infer<typeof DescribeContactRequestSchema>

export const DescribeHoursOfOperationRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeHoursOfOperationRequest' })

export type DescribeHoursOfOperationRequest = z.infer<typeof DescribeHoursOfOperationRequestSchema>

export const DescribeInstanceAttributeRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeInstanceAttributeRequest' })

export type DescribeInstanceAttributeRequest = z.infer<
  typeof DescribeInstanceAttributeRequestSchema
>

export const DescribeInstanceRequestSchema = z.object({}).meta({ ref: 'DescribeInstanceRequest' })

export type DescribeInstanceRequest = z.infer<typeof DescribeInstanceRequestSchema>

export const DescribeInstanceStorageConfigRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeInstanceStorageConfigRequest' })

export type DescribeInstanceStorageConfigRequest = z.infer<
  typeof DescribeInstanceStorageConfigRequestSchema
>

export const DescribePhoneNumberRequestSchema = z
  .object({})
  .meta({ ref: 'DescribePhoneNumberRequest' })

export type DescribePhoneNumberRequest = z.infer<typeof DescribePhoneNumberRequestSchema>

export const DescribeQueueRequestSchema = z.object({}).meta({ ref: 'DescribeQueueRequest' })

export type DescribeQueueRequest = z.infer<typeof DescribeQueueRequestSchema>

export const DescribeQuickConnectRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeQuickConnectRequest' })

export type DescribeQuickConnectRequest = z.infer<typeof DescribeQuickConnectRequestSchema>

export const DescribeRoutingProfileRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeRoutingProfileRequest' })

export type DescribeRoutingProfileRequest = z.infer<typeof DescribeRoutingProfileRequestSchema>

export const DescribeRuleRequestSchema = z.object({}).meta({ ref: 'DescribeRuleRequest' })

export type DescribeRuleRequest = z.infer<typeof DescribeRuleRequestSchema>

export const DescribeSecurityProfileRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeSecurityProfileRequest' })

export type DescribeSecurityProfileRequest = z.infer<typeof DescribeSecurityProfileRequestSchema>

export const DescribeTrafficDistributionGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeTrafficDistributionGroupRequest' })

export type DescribeTrafficDistributionGroupRequest = z.infer<
  typeof DescribeTrafficDistributionGroupRequestSchema
>

export const DescribeUserHierarchyGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeUserHierarchyGroupRequest' })

export type DescribeUserHierarchyGroupRequest = z.infer<
  typeof DescribeUserHierarchyGroupRequestSchema
>

export const DescribeUserHierarchyStructureRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeUserHierarchyStructureRequest' })

export type DescribeUserHierarchyStructureRequest = z.infer<
  typeof DescribeUserHierarchyStructureRequestSchema
>

export const DescribeUserRequestSchema = z.object({}).meta({ ref: 'DescribeUserRequest' })

export type DescribeUserRequest = z.infer<typeof DescribeUserRequestSchema>

export const DescribeVocabularyRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeVocabularyRequest' })

export type DescribeVocabularyRequest = z.infer<typeof DescribeVocabularyRequestSchema>

export const DimensionsV2KeySchema = z.string().meta({ ref: 'DimensionsV2Key' })

export type DimensionsV2Key = z.infer<typeof DimensionsV2KeySchema>

export const DisassociateApprovedOriginRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateApprovedOriginRequest' })

export type DisassociateApprovedOriginRequest = z.infer<
  typeof DisassociateApprovedOriginRequestSchema
>

export const DisassociateBotRequestSchema = z
  .object({
    LexBot: LexBotSchema.exactOptional(),
    LexV2Bot: z
      .intersection(
        LexV2BotSchema,
        z.any().meta({ description: 'The Amazon Lex V2 bot to disassociate from the instance.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisassociateBotRequest' })

export type DisassociateBotRequest = z.infer<typeof DisassociateBotRequestSchema>

export const DisassociateInstanceStorageConfigRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateInstanceStorageConfigRequest' })

export type DisassociateInstanceStorageConfigRequest = z.infer<
  typeof DisassociateInstanceStorageConfigRequestSchema
>

export const DisassociateLambdaFunctionRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateLambdaFunctionRequest' })

export type DisassociateLambdaFunctionRequest = z.infer<
  typeof DisassociateLambdaFunctionRequestSchema
>

export const DisassociateLexBotRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateLexBotRequest' })

export type DisassociateLexBotRequest = z.infer<typeof DisassociateLexBotRequestSchema>

export const DisassociatePhoneNumberContactFlowRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociatePhoneNumberContactFlowRequest' })

export type DisassociatePhoneNumberContactFlowRequest = z.infer<
  typeof DisassociatePhoneNumberContactFlowRequestSchema
>

export const DisassociateQueueQuickConnectsRequestSchema = z
  .object({
    QuickConnectIds: z.intersection(
      QuickConnectsListSchema,
      z.any().meta({ description: 'The quick connects to disassociate from the queue.' }),
    ),
  })
  .meta({ ref: 'DisassociateQueueQuickConnectsRequest' })

export type DisassociateQueueQuickConnectsRequest = z.infer<
  typeof DisassociateQueueQuickConnectsRequestSchema
>

export const RoutingProfileQueueReferenceListSchema = z
  .array(RoutingProfileQueueReferenceSchema)
  .meta({ ref: 'RoutingProfileQueueReferenceList' })

export type RoutingProfileQueueReferenceList = z.infer<
  typeof RoutingProfileQueueReferenceListSchema
>

export const DisassociateRoutingProfileQueuesRequestSchema = z
  .object({
    QueueReferences: z.intersection(
      RoutingProfileQueueReferenceListSchema,
      z.any().meta({ description: 'The queues to disassociate from this routing profile.' }),
    ),
  })
  .meta({ ref: 'DisassociateRoutingProfileQueuesRequest' })

export type DisassociateRoutingProfileQueuesRequest = z.infer<
  typeof DisassociateRoutingProfileQueuesRequestSchema
>

export const DisassociateSecurityKeyRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateSecurityKeyRequest' })

export type DisassociateSecurityKeyRequest = z.infer<typeof DisassociateSecurityKeyRequestSchema>

export const DismissUserContactRequestSchema = z
  .object({
    ContactId: z.intersection(
      ContactIdSchema,
      z.any().meta({ description: 'The identifier of the contact.' }),
    ),
  })
  .meta({ ref: 'DismissUserContactRequest' })

export type DismissUserContactRequest = z.infer<typeof DismissUserContactRequestSchema>

export const FiltersSchema = z
  .object({
    Queues: z
      .intersection(
        QueuesSchema,
        z
          .any()
          .meta({
            description:
              'The queues to use to filter the metrics. You should specify at least one queue, and can specify up to 100 queues per request. The <code>GetCurrentMetricsData</code> API in particular requires a queue when you include a <code>Filter</code> in your request. ',
          }),
      )
      .exactOptional(),
    Channels: z
      .intersection(
        ChannelsSchema,
        z.any().meta({ description: 'The channel to use to filter the metrics.' }),
      )
      .exactOptional(),
    RoutingProfiles: z
      .intersection(
        RoutingProfilesSchema,
        z.any().meta({ description: 'A list of up to 100 routing profile IDs or ARNs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the filter to apply when retrieving metrics.' })
  .meta({ ref: 'Filters' })

export type Filters = z.infer<typeof FiltersSchema>

export const FiltersV2ListSchema = z
  .array(FilterV2Schema)
  .min(1)
  .max(5)
  .meta({ ref: 'FiltersV2List' })

export type FiltersV2List = z.infer<typeof FiltersV2ListSchema>

export const GetContactAttributesRequestSchema = z
  .object({})
  .meta({ ref: 'GetContactAttributesRequest' })

export type GetContactAttributesRequest = z.infer<typeof GetContactAttributesRequestSchema>

export const GroupingsSchema = z.array(GroupingSchema).max(2).meta({ ref: 'Groupings' })

export type Groupings = z.infer<typeof GroupingsSchema>

export const MaxResult100Schema = z.int().min(1).max(100).meta({ ref: 'MaxResult100' })

export type MaxResult100 = z.infer<typeof MaxResult100Schema>

export const GetCurrentMetricDataRequestSchema = z
  .object({
    Filters: z.intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filters to apply to returned metrics. You can filter up to the following limits:</p> <ul> <li> <p>Queues: 100</p> </li> <li> <p>Routing profiles: 100</p> </li> <li> <p>Channels: 3 (VOICE, CHAT, and TASK channels are supported.)</p> </li> </ul> <p>Metric data is retrieved only for the resources associated with the queues or routing profiles, and by any channels included in the filter. (You cannot filter by both queue AND routing profile.) You can include both resource IDs and resource ARNs in the same request. </p> <p>Currently tagging is only supported on the resources that are passed in the filter.</p>',
        }),
    ),
    Groupings: z
      .intersection(
        GroupingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The grouping applied to the metrics returned. For example, when grouped by <code>QUEUE</code>, the metrics returned apply to each queue rather than aggregated for all queues. </p> <ul> <li> <p>If you group by <code>CHANNEL</code>, you should include a Channels filter. VOICE, CHAT, and TASK channels are supported.</p> </li> <li> <p>If you group by <code>ROUTING_PROFILE</code>, you must include either a queue or routing profile filter. In addition, a routing profile filter is required for metrics <code>CONTACTS_SCHEDULED</code>, <code>CONTACTS_IN_QUEUE</code>, and <code> OLDEST_CONTACT_AGE</code>.</p> </li> <li> <p>If no <code>Grouping</code> is included in the request, a summary of metrics is returned.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CurrentMetrics: z.intersection(
      CurrentMetricsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The metrics to retrieve. Specify the name and unit for each metric. The following metrics are available. For a description of all the metrics, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <dl> <dt>AGENTS_AFTER_CONTACT_WORK</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#aftercallwork-real-time">ACW</a> </p> </dd> <dt>AGENTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#available-real-time">Available</a> </p> </dd> <dt>AGENTS_ERROR</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#error-real-time">Error</a> </p> </dd> <dt>AGENTS_NON_PRODUCTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#non-productive-time-real-time">NPT (Non-Productive Time)</a> </p> </dd> <dt>AGENTS_ON_CALL</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ON_CONTACT</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ONLINE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#online-real-time">Online</a> </p> </dd> <dt>AGENTS_STAFFED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#staffed-real-time">Staffed</a> </p> </dd> <dt>CONTACTS_IN_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#in-queue-real-time">In queue</a> </p> </dd> <dt>CONTACTS_SCHEDULED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#scheduled-real-time">Scheduled</a> </p> </dd> <dt>OLDEST_CONTACT_AGE</dt> <dd> <p>Unit: SECONDS</p> <p>When you use groupings, Unit says SECONDS and the Value is returned in SECONDS. </p> <p>When you do not use groupings, Unit says SECONDS but the Value is returned in MILLISECONDS. For example, if you get a response like this:</p> <p> <code>{ "Metric": { "Name": "OLDEST_CONTACT_AGE", "Unit": "SECONDS" }, "Value": 24113.0 </code>}</p> <p>The actual OLDEST_CONTACT_AGE is 24 seconds.</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#oldest-real-time">Oldest</a> </p> </dd> <dt>SLOTS_ACTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#active-real-time">Active</a> </p> </dd> <dt>SLOTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#availability-real-time">Availability</a> </p> </dd> </dl>',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
    SortCriteria: z
      .intersection(
        CurrentMetricSortCriteriaMaxOneSchema,
        z
          .any()
          .meta({
            description:
              '<p>The way to sort the resulting response based on metrics. You can enter one sort criteria. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.</p> <p>Note the following:</p> <ul> <li> <p>Sorting on <code>SLOTS_ACTIVE</code> and <code>SLOTS_AVAILABLE</code> is not supported.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCurrentMetricDataRequest' })

export type GetCurrentMetricDataRequest = z.infer<typeof GetCurrentMetricDataRequestSchema>

export const UserDataFiltersSchema = z
  .object({
    Queues: z
      .intersection(
        QueuesSchema,
        z.any().meta({ description: 'A list of up to 100 queues or ARNs.' }),
      )
      .exactOptional(),
    ContactFilter: z
      .intersection(
        ContactFilterSchema,
        z
          .any()
          .meta({
            description:
              'A filter for the user data based on the contact information that is associated to the user. It contains a list of contact states. ',
          }),
      )
      .exactOptional(),
    RoutingProfiles: z
      .intersection(
        RoutingProfilesSchema,
        z.any().meta({ description: 'A list of up to 100 routing profile IDs or ARNs.' }),
      )
      .exactOptional(),
    Agents: z
      .intersection(
        AgentsMinOneMaxHundredSchema,
        z.any().meta({ description: 'A list of up to 100 agent IDs or ARNs.' }),
      )
      .exactOptional(),
    UserHierarchyGroups: z
      .intersection(
        UserDataHierarchyGroupsSchema,
        z.any().meta({ description: 'A UserHierarchyGroup ID or ARN.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A filter for the user data.' })
  .meta({ ref: 'UserDataFilters' })

export type UserDataFilters = z.infer<typeof UserDataFiltersSchema>

export const GetCurrentUserDataRequestSchema = z
  .object({
    Filters: z.intersection(
      UserDataFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filters to apply to returned user data. You can filter up to the following limits:</p> <ul> <li> <p>Queues: 100</p> </li> <li> <p>Routing profiles: 100</p> </li> <li> <p>Agents: 100</p> </li> <li> <p>Contact states: 9</p> </li> <li> <p>User hierarchy groups: 1</p> </li> </ul> <p> The user data is retrieved for only the specified values/resources in the filter. A maximum of one filter can be passed from queues, routing profiles, agents, and user hierarchy groups. </p> <p>Currently tagging is only supported on the resources that are passed in the filter.</p>',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCurrentUserDataRequest' })

export type GetCurrentUserDataRequest = z.infer<typeof GetCurrentUserDataRequestSchema>

export const GetFederationTokenRequestSchema = z
  .object({})
  .meta({ ref: 'GetFederationTokenRequest' })

export type GetFederationTokenRequest = z.infer<typeof GetFederationTokenRequestSchema>

export const HistoricalMetricsSchema = z
  .array(HistoricalMetricSchema)
  .meta({ ref: 'HistoricalMetrics' })

export type HistoricalMetrics = z.infer<typeof HistoricalMetricsSchema>

export const GetMetricDataRequestSchema = z
  .object({
    StartTime: z.intersection(
      Timestamp2Schema,
      z
        .any()
        .meta({
          description:
            '<p>The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be specified using a multiple of 5 minutes, such as 10:05, 10:10, 10:15.</p> <p>The start time cannot be earlier than 24 hours before the time of the request. Historical metrics are available only for 24 hours.</p>',
        }),
    ),
    EndTime: z.intersection(
      Timestamp2Schema,
      z
        .any()
        .meta({
          description:
            '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be specified using an interval of 5 minutes, such as 11:00, 11:05, 11:10, and must be later than the start time timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
        }),
    ),
    Filters: z.intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The queues, up to 100, or channels, to use to filter the metrics returned. Metric data is retrieved only for the resources associated with the queues or channels included in the filter. You can include both queue IDs and queue ARNs in the same request. VOICE, CHAT, and TASK channels are supported.</p> <note> <p>To filter by <code>Queues</code>, enter the queue ID/ARN, not the name of the queue.</p> </note>',
        }),
    ),
    Groupings: z
      .intersection(
        GroupingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The grouping applied to the metrics returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values returned apply to the metrics for each queue rather than aggregated for all queues.</p> <p>If no grouping is specified, a summary of metrics for all queues is returned.</p>',
          }),
      )
      .exactOptional(),
    HistoricalMetrics: z.intersection(
      HistoricalMetricsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The metrics to retrieve. Specify the name, unit, and statistic for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <note> <p>This API does not support a contacts incoming metric (there\'s no CONTACTS_INCOMING metric missing from the documented list). </p> </note> <dl> <dt>ABANDON_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>API_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CALLBACK_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_AGENT_HUNG_UP_FIRST</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_CONSULTED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_INCOMING</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_OUTBOUND</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_MISSED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>HANDLE_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>OCCUPANCY</dt> <dd> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> </dd> <dt>QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>QUEUED_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: MAX</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> </dl>',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricDataRequest' })

export type GetMetricDataRequest = z.infer<typeof GetMetricDataRequestSchema>

export const GroupingsV2Schema = z.array(GroupingV2Schema).max(2).meta({ ref: 'GroupingsV2' })

export type GroupingsV2 = z.infer<typeof GroupingsV2Schema>

export const MetricsV2Schema = z.array(MetricV2Schema).meta({ ref: 'MetricsV2' })

export type MetricsV2 = z.infer<typeof MetricsV2Schema>

export const GetMetricDataV2RequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource. This includes the <code>instanceId</code> an Amazon Connect instance.',
        }),
    ),
    StartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be before the end time timestamp. The time range between the start and end time must be less than 24 hours. The start time cannot be earlier than 14 days before the time of the request. Historical metrics are available for 14 days.',
        }),
    ),
    EndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be later than the start time timestamp. It cannot be later than the current timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
        }),
    ),
    Filters: z.intersection(
      FiltersV2ListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filters to apply to returned metrics. You can filter on the following resources:</p> <ul> <li> <p>Queues</p> </li> <li> <p>Routing profiles</p> </li> <li> <p>Agents</p> </li> <li> <p>Channels</p> </li> <li> <p>User hierarchy groups</p> </li> </ul> <p>At least one filter must be passed from queues, routing profiles, agents, or user hierarchy groups.</p> <p>To filter by phone number, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-historical-metrics-report.html">Create a historical metrics report</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <p>Note the following limits:</p> <ul> <li> <p> <b>Filter keys</b>: A maximum of 5 filter keys are supported in a single request. Valid filter keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p> </li> <li> <p> <b>Filter values</b>: A maximum of 100 filter values are supported in a single request. For example, a <code>GetMetricDataV2</code> request can filter by 50 queues, 35 agents, and 15 routing profiles for a total of 100 filter values. <code>VOICE</code>, <code>CHAT</code>, and <code>TASK</code> are valid <code>filterValue</code> for the <code>CHANNEL</code> filter key.</p> </li> </ul>',
        }),
    ),
    Groupings: z
      .intersection(
        GroupingsV2Schema,
        z
          .any()
          .meta({
            description:
              '<p>The grouping applied to the metrics that are returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values that are returned apply to the metrics for each queue. They are not aggregated for all queues.</p> <p>If no grouping is specified, a summary of all metrics is returned.</p> <p>Valid grouping keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p>',
          }),
      )
      .exactOptional(),
    Metrics: z.intersection(
      MetricsV2Schema,
      z
        .any()
        .meta({
          description:
            '<p>The metrics to retrieve. Specify the name, groupings, and filters for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical metrics definitions</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <dl> <dt>AGENT_ADHERENT_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_NON_RESPONSE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_OCCUPANCY</dt> <dd> <p>Unit: Percentage</p> <p>Valid groupings and filters: Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_SCHEDULE_ADHERENCE</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AGENT_SCHEDULED_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_ABANDON_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AGENT_CONNECTING_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>. For now, this metric only supports the following as <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HANDLE_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>AVG_QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_CREATED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_BY_AGENT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>MAX_QUEUED_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ANSWERED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ABANDONED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_DISCONNECTED </dt> <dd> <p>Valid metric filter key: <code>DISCONNECT_REASON</code> </p> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>SUM_RETRY_CALLBACK_ATTEMPTS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> </dl>',
        }),
    ),
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMetricDataV2Request' })

export type GetMetricDataV2Request = z.infer<typeof GetMetricDataV2RequestSchema>

export const SnapshotVersionSchema = z.string().meta({ ref: 'SnapshotVersion' })

export type SnapshotVersion = z.infer<typeof SnapshotVersionSchema>

export const GetTaskTemplateRequestSchema = z.object({}).meta({ ref: 'GetTaskTemplateRequest' })

export type GetTaskTemplateRequest = z.infer<typeof GetTaskTemplateRequestSchema>

export const GetTrafficDistributionRequestSchema = z
  .object({})
  .meta({ ref: 'GetTrafficDistributionRequest' })

export type GetTrafficDistributionRequest = z.infer<typeof GetTrafficDistributionRequestSchema>

export const HierarchyStructureUpdateSchema = z
  .object({
    LevelOne: z
      .intersection(
        HierarchyLevelUpdateSchema,
        z.any().meta({ description: 'The update for level one.' }),
      )
      .exactOptional(),
    LevelTwo: z
      .intersection(
        HierarchyLevelUpdateSchema,
        z.any().meta({ description: 'The update for level two.' }),
      )
      .exactOptional(),
    LevelThree: z
      .intersection(
        HierarchyLevelUpdateSchema,
        z.any().meta({ description: 'The update for level three.' }),
      )
      .exactOptional(),
    LevelFour: z
      .intersection(
        HierarchyLevelUpdateSchema,
        z.any().meta({ description: 'The update for level four.' }),
      )
      .exactOptional(),
    LevelFive: z
      .intersection(
        HierarchyLevelUpdateSchema,
        z.any().meta({ description: 'The update for level five.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the level hierarchy to update.' })
  .meta({ ref: 'HierarchyStructureUpdate' })

export type HierarchyStructureUpdate = z.infer<typeof HierarchyStructureUpdateSchema>

export const LexVersionSchema = z.enum(['V1', 'V2']).meta({ ref: 'LexVersion' })

export type LexVersion = z.infer<typeof LexVersionSchema>

export const MaxResult1000Schema = z.int().min(1).max(1000).meta({ ref: 'MaxResult1000' })

export type MaxResult1000 = z.infer<typeof MaxResult1000Schema>

export const ListAgentStatusRequestSchema = z.object({}).meta({ ref: 'ListAgentStatusRequest' })

export type ListAgentStatusRequest = z.infer<typeof ListAgentStatusRequestSchema>

export const MaxResult25Schema = z.int().min(1).max(25).meta({ ref: 'MaxResult25' })

export type MaxResult25 = z.infer<typeof MaxResult25Schema>

export const ListApprovedOriginsRequestSchema = z
  .object({})
  .meta({ ref: 'ListApprovedOriginsRequest' })

export type ListApprovedOriginsRequest = z.infer<typeof ListApprovedOriginsRequestSchema>

export const ListBotsRequestSchema = z.object({}).meta({ ref: 'ListBotsRequest' })

export type ListBotsRequest = z.infer<typeof ListBotsRequestSchema>

export const ListContactFlowModulesRequestSchema = z
  .object({})
  .meta({ ref: 'ListContactFlowModulesRequest' })

export type ListContactFlowModulesRequest = z.infer<typeof ListContactFlowModulesRequestSchema>

export const ListContactFlowsRequestSchema = z.object({}).meta({ ref: 'ListContactFlowsRequest' })

export type ListContactFlowsRequest = z.infer<typeof ListContactFlowsRequestSchema>

export const ReferenceTypesSchema = z
  .array(ReferenceTypeSchema)
  .max(6)
  .meta({ ref: 'ReferenceTypes' })

export type ReferenceTypes = z.infer<typeof ReferenceTypesSchema>

export const ListContactReferencesRequestSchema = z
  .object({})
  .meta({ ref: 'ListContactReferencesRequest' })

export type ListContactReferencesRequest = z.infer<typeof ListContactReferencesRequestSchema>

export const ListDefaultVocabulariesRequestSchema = z
  .object({
    LanguageCode: z
      .intersection(
        VocabularyLanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        VocabularyNextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDefaultVocabulariesRequest' })

export type ListDefaultVocabulariesRequest = z.infer<typeof ListDefaultVocabulariesRequestSchema>

export const ListHoursOfOperationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListHoursOfOperationsRequest' })

export type ListHoursOfOperationsRequest = z.infer<typeof ListHoursOfOperationsRequestSchema>

export const MaxResult7Schema = z.int().min(1).max(7).meta({ ref: 'MaxResult7' })

export type MaxResult7 = z.infer<typeof MaxResult7Schema>

export const ListInstanceAttributesRequestSchema = z
  .object({})
  .meta({ ref: 'ListInstanceAttributesRequest' })

export type ListInstanceAttributesRequest = z.infer<typeof ListInstanceAttributesRequestSchema>

export const MaxResult10Schema = z.int().min(1).max(10).meta({ ref: 'MaxResult10' })

export type MaxResult10 = z.infer<typeof MaxResult10Schema>

export const ListInstanceStorageConfigsRequestSchema = z
  .object({})
  .meta({ ref: 'ListInstanceStorageConfigsRequest' })

export type ListInstanceStorageConfigsRequest = z.infer<
  typeof ListInstanceStorageConfigsRequestSchema
>

export const ListInstancesRequestSchema = z.object({}).meta({ ref: 'ListInstancesRequest' })

export type ListInstancesRequest = z.infer<typeof ListInstancesRequestSchema>

export const ListIntegrationAssociationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListIntegrationAssociationsRequest' })

export type ListIntegrationAssociationsRequest = z.infer<
  typeof ListIntegrationAssociationsRequestSchema
>

export const ListLambdaFunctionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListLambdaFunctionsRequest' })

export type ListLambdaFunctionsRequest = z.infer<typeof ListLambdaFunctionsRequestSchema>

export const ListLexBotsRequestSchema = z.object({}).meta({ ref: 'ListLexBotsRequest' })

export type ListLexBotsRequest = z.infer<typeof ListLexBotsRequestSchema>

export const PhoneNumberTypesSchema = z
  .array(PhoneNumberTypeSchema)
  .max(2)
  .meta({ ref: 'PhoneNumberTypes' })

export type PhoneNumberTypes = z.infer<typeof PhoneNumberTypesSchema>

export const PhoneNumberCountryCodesSchema = z
  .array(PhoneNumberCountryCodeSchema)
  .max(10)
  .meta({ ref: 'PhoneNumberCountryCodes' })

export type PhoneNumberCountryCodes = z.infer<typeof PhoneNumberCountryCodesSchema>

export const ListPhoneNumbersRequestSchema = z.object({}).meta({ ref: 'ListPhoneNumbersRequest' })

export type ListPhoneNumbersRequest = z.infer<typeof ListPhoneNumbersRequestSchema>

export const PhoneNumberPrefixSchema = z
  .string()
  .regex(/\\+?[0-9]{1,11}/)
  .meta({ ref: 'PhoneNumberPrefix' })

export type PhoneNumberPrefix = z.infer<typeof PhoneNumberPrefixSchema>

export const ListPhoneNumbersV2RequestSchema = z
  .object({
    TargetArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to. If <code>TargetArn</code> input is not provided, this API lists numbers claimed to all the Amazon Connect instances belonging to your account in the same Amazon Web Services Region as the request.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult1000Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        LargeNextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    PhoneNumberCountryCodes: z
      .intersection(
        PhoneNumberCountryCodesSchema,
        z.any().meta({ description: 'The ISO country code.' }),
      )
      .exactOptional(),
    PhoneNumberTypes: z
      .intersection(
        PhoneNumberTypesSchema,
        z.any().meta({ description: 'The type of phone number.' }),
      )
      .exactOptional(),
    PhoneNumberPrefix: z
      .intersection(
        PhoneNumberPrefixSchema,
        z
          .any()
          .meta({
            description:
              'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPhoneNumbersV2Request' })

export type ListPhoneNumbersV2Request = z.infer<typeof ListPhoneNumbersV2RequestSchema>

export const ListPromptsRequestSchema = z.object({}).meta({ ref: 'ListPromptsRequest' })

export type ListPromptsRequest = z.infer<typeof ListPromptsRequestSchema>

export const ListQueueQuickConnectsRequestSchema = z
  .object({})
  .meta({ ref: 'ListQueueQuickConnectsRequest' })

export type ListQueueQuickConnectsRequest = z.infer<typeof ListQueueQuickConnectsRequestSchema>

export const QueueTypesSchema = z.array(QueueTypeSchema).max(2).meta({ ref: 'QueueTypes' })

export type QueueTypes = z.infer<typeof QueueTypesSchema>

export const ListQueuesRequestSchema = z.object({}).meta({ ref: 'ListQueuesRequest' })

export type ListQueuesRequest = z.infer<typeof ListQueuesRequestSchema>

export const QuickConnectTypesSchema = z
  .array(QuickConnectTypeSchema)
  .max(3)
  .meta({ ref: 'QuickConnectTypes' })

export type QuickConnectTypes = z.infer<typeof QuickConnectTypesSchema>

export const ListQuickConnectsRequestSchema = z.object({}).meta({ ref: 'ListQuickConnectsRequest' })

export type ListQuickConnectsRequest = z.infer<typeof ListQuickConnectsRequestSchema>

export const ListRoutingProfileQueuesRequestSchema = z
  .object({})
  .meta({ ref: 'ListRoutingProfileQueuesRequest' })

export type ListRoutingProfileQueuesRequest = z.infer<typeof ListRoutingProfileQueuesRequestSchema>

export const ListRoutingProfilesRequestSchema = z
  .object({})
  .meta({ ref: 'ListRoutingProfilesRequest' })

export type ListRoutingProfilesRequest = z.infer<typeof ListRoutingProfilesRequestSchema>

export const MaxResult200Schema = z.int().min(1).max(200).meta({ ref: 'MaxResult200' })

export type MaxResult200 = z.infer<typeof MaxResult200Schema>

export const ListRulesRequestSchema = z.object({}).meta({ ref: 'ListRulesRequest' })

export type ListRulesRequest = z.infer<typeof ListRulesRequestSchema>

export const MaxResult2Schema = z.int().min(1).max(2).meta({ ref: 'MaxResult2' })

export type MaxResult2 = z.infer<typeof MaxResult2Schema>

export const ListSecurityKeysRequestSchema = z.object({}).meta({ ref: 'ListSecurityKeysRequest' })

export type ListSecurityKeysRequest = z.infer<typeof ListSecurityKeysRequestSchema>

export const ListSecurityProfilePermissionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListSecurityProfilePermissionsRequest' })

export type ListSecurityProfilePermissionsRequest = z.infer<
  typeof ListSecurityProfilePermissionsRequestSchema
>

export const ListSecurityProfilesRequestSchema = z
  .object({})
  .meta({ ref: 'ListSecurityProfilesRequest' })

export type ListSecurityProfilesRequest = z.infer<typeof ListSecurityProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTaskTemplatesRequestSchema = z.object({}).meta({ ref: 'ListTaskTemplatesRequest' })

export type ListTaskTemplatesRequest = z.infer<typeof ListTaskTemplatesRequestSchema>

export const ListTrafficDistributionGroupsRequestSchema = z
  .object({})
  .meta({ ref: 'ListTrafficDistributionGroupsRequest' })

export type ListTrafficDistributionGroupsRequest = z.infer<
  typeof ListTrafficDistributionGroupsRequestSchema
>

export const ListUseCasesRequestSchema = z
  .object({})
  .meta({
    description:
      'Provides summary information about the use cases for the specified integration association.',
  })
  .meta({ ref: 'ListUseCasesRequest' })

export type ListUseCasesRequest = z.infer<typeof ListUseCasesRequestSchema>

export const ListUserHierarchyGroupsRequestSchema = z
  .object({})
  .meta({ ref: 'ListUserHierarchyGroupsRequest' })

export type ListUserHierarchyGroupsRequest = z.infer<typeof ListUserHierarchyGroupsRequestSchema>

export const ListUsersRequestSchema = z.object({}).meta({ ref: 'ListUsersRequest' })

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>

export const MonitorContactRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z.any().meta({ description: 'The identifier of the contact.' }),
    ),
    UserId: z.intersection(
      AgentResourceIdSchema,
      z.any().meta({ description: 'The identifier of the user account.' }),
    ),
    AllowedMonitorCapabilities: z
      .intersection(
        AllowedMonitorCapabilitiesSchema,
        z
          .any()
          .meta({
            description:
              'Specify which monitoring actions the user is allowed to take. For example, whether the user is allowed to escalate from silent monitoring to barge.',
          }),
      )
      .exactOptional(),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MonitorContactRequest' })

export type MonitorContactRequest = z.infer<typeof MonitorContactRequestSchema>

export const ParticipantDetailsSchema = z
  .object({
    DisplayName: z.intersection(
      DisplayNameSchema,
      z.any().meta({ description: 'Display name of the participant.' }),
    ),
  })
  .meta({ description: "The customer's details." })
  .meta({ ref: 'ParticipantDetails' })

export type ParticipantDetails = z.infer<typeof ParticipantDetailsSchema>

export const PersistentChatSchema = z
  .object({
    RehydrationType: z
      .intersection(
        RehydrationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The contactId that is used for rehydration depends on the rehydration type. RehydrationType is required for persistent chat. </p> <ul> <li> <p> <code>ENTIRE_PAST_SESSION</code>: Rehydrates a chat from the most recently terminated past chat contact of the specified past ended chat session. To use this type, provide the <code>initialContactId</code> of the past ended chat session in the <code>sourceContactId</code> field. In this type, Amazon Connect determines the most recent chat contact on the specified chat session that has ended, and uses it to start a persistent chat. </p> </li> <li> <p> <code>FROM_SEGMENT</code>: Rehydrates a chat from the past chat contact that is specified in the <code>sourceContactId</code> field. </p> </li> </ul> <p>The actual contactId used for rehydration is provided in the response of this API. </p>',
          }),
      )
      .exactOptional(),
    SourceContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description: 'The contactId from which a persistent chat session must be started.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
  })
  .meta({ ref: 'PersistentChat' })

export type PersistentChat = z.infer<typeof PersistentChatSchema>

export const PutUserStatusRequestSchema = z
  .object({
    AgentStatusId: z.intersection(
      AgentStatusIdSchema,
      z.any().meta({ description: 'The identifier of the agent status.' }),
    ),
  })
  .meta({ ref: 'PutUserStatusRequest' })

export type PutUserStatusRequest = z.infer<typeof PutUserStatusRequestSchema>

export const QueueSearchFilterSchema = z
  .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
  .meta({ description: 'Filters to be applied to search results.' })
  .meta({ ref: 'QueueSearchFilter' })

export type QueueSearchFilter = z.infer<typeof QueueSearchFilterSchema>

export const ReleasePhoneNumberRequestSchema = z
  .object({})
  .meta({ ref: 'ReleasePhoneNumberRequest' })

export type ReleasePhoneNumberRequest = z.infer<typeof ReleasePhoneNumberRequestSchema>

export const ReplicateInstanceRequestSchema = z
  .object({
    ReplicaRegion: z.intersection(
      AwsRegionSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
    ReplicaAlias: z.intersection(
      DirectoryAliasSchema,
      z
        .any()
        .meta({
          description:
            'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
        }),
    ),
  })
  .meta({ ref: 'ReplicateInstanceRequest' })

export type ReplicateInstanceRequest = z.infer<typeof ReplicateInstanceRequestSchema>

export const ResumeContactRecordingRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z.any().meta({ description: 'The identifier of the contact.' }),
    ),
    InitialContactId: z.intersection(
      ContactIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
    ),
  })
  .meta({ ref: 'ResumeContactRecordingRequest' })

export type ResumeContactRecordingRequest = z.infer<typeof ResumeContactRecordingRequestSchema>

export const RoutingProfileSearchFilterSchema = z
  .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
  .meta({ description: 'Filters to be applied to search results.' })
  .meta({ ref: 'RoutingProfileSearchFilter' })

export type RoutingProfileSearchFilter = z.infer<typeof RoutingProfileSearchFilterSchema>

export const SearchAvailablePhoneNumbersRequestSchema = z
  .object({
    TargetArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
        }),
    ),
    PhoneNumberCountryCode: z.intersection(
      PhoneNumberCountryCodeSchema,
      z.any().meta({ description: 'The ISO country code.' }),
    ),
    PhoneNumberType: z.intersection(
      PhoneNumberTypeSchema,
      z.any().meta({ description: 'The type of phone number.' }),
    ),
    PhoneNumberPrefix: z
      .intersection(
        PhoneNumberPrefixSchema,
        z
          .any()
          .meta({
            description:
              'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult10Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        LargeNextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchAvailablePhoneNumbersRequest' })

export type SearchAvailablePhoneNumbersRequest = z.infer<
  typeof SearchAvailablePhoneNumbersRequestSchema
>

export const SearchQueuesRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
    SearchFilter: z
      .intersection(
        QueueSearchFilterSchema,
        z.any().meta({ description: 'Filters to be applied to search results.' }),
      )
      .exactOptional(),
    SearchCriteria: z
      .intersection(
        QueueSearchCriteriaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchQueuesRequest' })

export type SearchQueuesRequest = z.infer<typeof SearchQueuesRequestSchema>

export const SearchRoutingProfilesRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
    SearchFilter: z
      .intersection(
        RoutingProfileSearchFilterSchema,
        z.any().meta({ description: 'Filters to be applied to search results.' }),
      )
      .exactOptional(),
    SearchCriteria: z
      .intersection(
        RoutingProfileSearchCriteriaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchRoutingProfilesRequest' })

export type SearchRoutingProfilesRequest = z.infer<typeof SearchRoutingProfilesRequestSchema>

export const SecurityProfilesSearchFilterSchema = z
  .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
  .meta({ description: 'Filters to be applied to search results.' })
  .meta({ ref: 'SecurityProfilesSearchFilter' })

export type SecurityProfilesSearchFilter = z.infer<typeof SecurityProfilesSearchFilterSchema>

export const SearchSecurityProfilesRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
    SearchCriteria: z
      .intersection(
        SecurityProfileSearchCriteriaSchema,
        z
          .any()
          .meta({
            description:
              '<p>The search criteria to be used to return security profiles. </p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note> <note> <p>The currently supported value for <code>FieldName</code>: <code>name</code> </p> </note>',
          }),
      )
      .exactOptional(),
    SearchFilter: z
      .intersection(
        SecurityProfilesSearchFilterSchema,
        z.any().meta({ description: 'Filters to be applied to search results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchSecurityProfilesRequest' })

export type SearchSecurityProfilesRequest = z.infer<typeof SearchSecurityProfilesRequestSchema>

export const UserSearchFilterSchema = z
  .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
  .meta({ description: 'Filters to be applied to search results.' })
  .meta({ ref: 'UserSearchFilter' })

export type UserSearchFilter = z.infer<typeof UserSearchFilterSchema>

export const SearchUsersRequestSchema = z
  .object({
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextToken2500Schema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
    SearchFilter: z
      .intersection(
        UserSearchFilterSchema,
        z.any().meta({ description: 'Filters to be applied to search results.' }),
      )
      .exactOptional(),
    SearchCriteria: UserSearchCriteriaSchema.exactOptional(),
  })
  .meta({ ref: 'SearchUsersRequest' })

export type SearchUsersRequest = z.infer<typeof SearchUsersRequestSchema>

export const SearchVocabulariesRequestSchema = z
  .object({
    MaxResults: z
      .intersection(
        MaxResult100Schema,
        z.any().meta({ description: 'The maximum number of results to return per page.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        VocabularyNextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        VocabularyStateSchema,
        z.any().meta({ description: 'The current state of the custom vocabulary.' }),
      )
      .exactOptional(),
    NameStartsWith: z
      .intersection(
        VocabularyNameSchema,
        z.any().meta({ description: 'The starting pattern of the name of the vocabulary.' }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        VocabularyLanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchVocabulariesRequest' })

export type SearchVocabulariesRequest = z.infer<typeof SearchVocabulariesRequestSchema>

export const SecurityProfilePolicyKeySchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'SecurityProfilePolicyKey' })

export type SecurityProfilePolicyKey = z.infer<typeof SecurityProfilePolicyKeySchema>

export const SupportedMessagingContentTypesSchema = z
  .array(SupportedMessagingContentTypeSchema)
  .meta({ ref: 'SupportedMessagingContentTypes' })

export type SupportedMessagingContentTypes = z.infer<typeof SupportedMessagingContentTypesSchema>

export const StartChatContactRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactFlowId: z.intersection(
      ContactFlowIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the flow for initiating the chat. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
        }),
    ),
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes. They can be accessed in flows just like any other contact attributes. </p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          }),
      )
      .exactOptional(),
    ParticipantDetails: z.intersection(
      ParticipantDetailsSchema,
      z.any().meta({ description: 'Information identifying the participant.' }),
    ),
    InitialMessage: z
      .intersection(
        ChatMessageSchema,
        z.any().meta({ description: 'The initial message to be sent to the newly created chat.' }),
      )
      .exactOptional(),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
    ChatDurationInMinutes: z
      .intersection(
        ChatDurationInMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The total duration of the newly started chat session. If not specified, the chat session duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum configurable time is 10,080 minutes (7 days).',
          }),
      )
      .exactOptional(),
    SupportedMessagingContentTypes: z
      .intersection(
        SupportedMessagingContentTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The supported chat message content types. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, <code>application/vnd.amazonaws.connect.message.interactive</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>. </p> <p>Content types must always contain <code>text/plain</code>. You can then put any other supported type in the list. For example, all the following lists are valid because they contain <code>text/plain</code>: <code>[text/plain, text/markdown, application/json]</code>, <code>[text/markdown, text/plain]</code>, <code>[text/plain, application/json, application/vnd.amazonaws.connect.message.interactive.response]</code>. </p> <note> <p>The type <code>application/vnd.amazonaws.connect.message.interactive</code> is required to use the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/show-view-block.html">Show view</a> flow block.</p> </note>',
          }),
      )
      .exactOptional(),
    PersistentChat: z
      .intersection(
        PersistentChatSchema,
        z
          .any()
          .meta({
            description:
              'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
          }),
      )
      .exactOptional(),
    RelatedContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for an Amazon Connect contact. This identifier is related to the chat starting.</p> <note> <p>You cannot provide data for both RelatedContactId and PersistentChat. </p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartChatContactRequest' })

export type StartChatContactRequest = z.infer<typeof StartChatContactRequestSchema>

export const VoiceRecordingConfigurationSchema = z
  .object({
    VoiceRecordingTrack: z
      .intersection(
        VoiceRecordingTrackSchema,
        z.any().meta({ description: 'Identifies which track is being recorded.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the recording configuration settings.' })
  .meta({ ref: 'VoiceRecordingConfiguration' })

export type VoiceRecordingConfiguration = z.infer<typeof VoiceRecordingConfigurationSchema>

export const StartContactRecordingRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z.any().meta({ description: 'The identifier of the contact.' }),
    ),
    InitialContactId: z.intersection(
      ContactIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
    ),
    VoiceRecordingConfiguration: z.intersection(
      VoiceRecordingConfigurationSchema,
      z.any().meta({ description: 'The person being recorded.' }),
    ),
  })
  .meta({ ref: 'StartContactRecordingRequest' })

export type StartContactRecordingRequest = z.infer<typeof StartContactRecordingRequestSchema>

export const StartContactStreamingRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
    ),
    ChatStreamingConfiguration: z.intersection(
      ChatStreamingConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The streaming configuration, such as the Amazon SNS streaming endpoint.',
        }),
    ),
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
    ),
  })
  .meta({ ref: 'StartContactStreamingRequest' })

export type StartContactStreamingRequest = z.infer<typeof StartContactStreamingRequestSchema>

export const TrafficTypeSchema = z.enum(['GENERAL', 'CAMPAIGN']).meta({ ref: 'TrafficType' })

export type TrafficType = z.infer<typeof TrafficTypeSchema>

export const StartOutboundVoiceContactRequestSchema = z
  .object({
    DestinationPhoneNumber: z.intersection(
      PhoneNumberSchema,
      z.any().meta({ description: 'The phone number of the customer, in E.164 format.' }),
    ),
    ContactFlowId: z.intersection(
      ContactFlowIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the flow for the outbound call. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
        }),
    ),
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. The token is valid for 7 days after creation. If a contact is already started, the contact ID is returned. ',
          }),
      )
      .exactOptional(),
    SourcePhoneNumber: z
      .intersection(
        PhoneNumberSchema,
        z
          .any()
          .meta({
            description:
              'The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.',
          }),
      )
      .exactOptional(),
    QueueId: z
      .intersection(
        QueueIdSchema,
        z
          .any()
          .meta({
            description:
              'The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the flow is used. If you do not specify a queue, you must specify a source phone number.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          }),
      )
      .exactOptional(),
    AnswerMachineDetectionConfig: z
      .intersection(
        AnswerMachineDetectionConfigSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of the answering machine detection for this outbound call. ',
          }),
      )
      .exactOptional(),
    CampaignId: z
      .intersection(
        CampaignIdSchema,
        z.any().meta({ description: 'The campaign identifier of the outbound communication.' }),
      )
      .exactOptional(),
    TrafficType: z
      .intersection(
        TrafficTypeSchema,
        z
          .any()
          .meta({
            description:
              'Denotes the class of traffic. Calls with different traffic types are handled differently by Amazon Connect. The default value is <code>GENERAL</code>. Use <code>CAMPAIGN</code> if <code>EnableAnswerMachineDetection</code> is set to <code>true</code>. For all other cases, use <code>GENERAL</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartOutboundVoiceContactRequest' })

export type StartOutboundVoiceContactRequest = z.infer<
  typeof StartOutboundVoiceContactRequestSchema
>

export const StartTaskContactRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    PreviousContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({ description: 'The identifier of the previous chat, voice, or task contact. ' }),
      )
      .exactOptional(),
    ContactFlowId: z
      .intersection(
        ContactFlowIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a task that is shown to an agent in the Contact Control Panel (CCP).',
        }),
    ),
    References: z
      .intersection(
        ContactReferencesSchema,
        z
          .any()
          .meta({
            description:
              'A formatted URL that is shown to an agent in the Contact Control Panel (CCP).',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description of the task that is shown to an agent in the Contact Control Panel (CCP).',
          }),
      )
      .exactOptional(),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
    ScheduledTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
          }),
      )
      .exactOptional(),
    TaskTemplateId: z
      .intersection(
        TaskTemplateIdSchema,
        z.any().meta({ description: 'A unique identifier for the task template.' }),
      )
      .exactOptional(),
    QuickConnectId: z
      .intersection(
        QuickConnectIdSchema,
        z.any().meta({ description: 'The identifier for the quick connect.' }),
      )
      .exactOptional(),
    RelatedContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description:
              'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/tasks.html#linked-tasks">related</a> to this contact.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartTaskContactRequest' })

export type StartTaskContactRequest = z.infer<typeof StartTaskContactRequestSchema>

export const StopContactRecordingRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z.any().meta({ description: 'The identifier of the contact.' }),
    ),
    InitialContactId: z.intersection(
      ContactIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
    ),
  })
  .meta({ ref: 'StopContactRecordingRequest' })

export type StopContactRecordingRequest = z.infer<typeof StopContactRecordingRequestSchema>

export const StopContactRequestSchema = z
  .object({
    ContactId: z.intersection(
      ContactIdSchema,
      z.any().meta({ description: 'The ID of the contact.' }),
    ),
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
  })
  .meta({ ref: 'StopContactRequest' })

export type StopContactRequest = z.infer<typeof StopContactRequestSchema>

export const StopContactStreamingRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the contact. This is the identifier of the contact that is associated with the first interaction with the contact center.',
        }),
    ),
    StreamingId: z.intersection(
      StreamingIdSchema,
      z.any().meta({ description: 'The identifier of the streaming configuration enabled. ' }),
    ),
  })
  .meta({ ref: 'StopContactStreamingRequest' })

export type StopContactStreamingRequest = z.infer<typeof StopContactStreamingRequestSchema>

export const SuspendContactRecordingRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z.any().meta({ description: 'The identifier of the contact.' }),
    ),
    InitialContactId: z.intersection(
      ContactIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
    ),
  })
  .meta({ ref: 'SuspendContactRecordingRequest' })

export type SuspendContactRecordingRequest = z.infer<typeof SuspendContactRecordingRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TransferContactRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the contact in this instance of Amazon Connect. ',
        }),
    ),
    QueueId: z
      .intersection(QueueIdSchema, z.any().meta({ description: 'The identifier for the queue.' }))
      .exactOptional(),
    UserId: z
      .intersection(
        AgentResourceIdSchema,
        z.any().meta({ description: 'The identifier for the user.' }),
      )
      .exactOptional(),
    ContactFlowId: z.intersection(
      ContactFlowIdSchema,
      z.any().meta({ description: 'The identifier of the flow.' }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TransferContactRequest' })

export type TransferContactRequest = z.infer<typeof TransferContactRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAgentStatusDescriptionSchema = z
  .string()
  .min(0)
  .max(250)
  .meta({ ref: 'UpdateAgentStatusDescription' })

export type UpdateAgentStatusDescription = z.infer<typeof UpdateAgentStatusDescriptionSchema>

export const UpdateAgentStatusRequestSchema = z
  .object({
    Name: z
      .intersection(
        AgentStatusNameSchema,
        z.any().meta({ description: 'The name of the agent status.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        UpdateAgentStatusDescriptionSchema,
        z.any().meta({ description: 'The description of the agent status.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        AgentStatusStateSchema,
        z.any().meta({ description: 'The state of the agent status.' }),
      )
      .exactOptional(),
    DisplayOrder: z
      .intersection(
        AgentStatusOrderNumberSchema,
        z.any().meta({ description: 'The display order of the agent status.' }),
      )
      .exactOptional(),
    ResetOrderNumber: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'A number indicating the reset order of the agent status.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateAgentStatusRequest' })

export type UpdateAgentStatusRequest = z.infer<typeof UpdateAgentStatusRequestSchema>

export const UpdateContactAttributesRequestSchema = z
  .object({
    InitialContactId: z.intersection(
      ContactIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
    ),
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    Attributes: z.intersection(
      AttributesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Connect attributes. These attributes can be accessed in flows just like any other contact attributes.</p> <p>You can have up to 32,768 UTF-8 bytes across all attributes for a contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
        }),
    ),
  })
  .meta({ ref: 'UpdateContactAttributesRequest' })

export type UpdateContactAttributesRequest = z.infer<typeof UpdateContactAttributesRequestSchema>

export const UpdateContactFlowContentRequestSchema = z
  .object({
    Content: z.intersection(
      ContactFlowContentSchema,
      z
        .any()
        .meta({
          description:
            'The JSON string that represents flow\'s content. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example contact flow in Amazon Connect Flow language</a>. ',
        }),
    ),
  })
  .meta({ ref: 'UpdateContactFlowContentRequest' })

export type UpdateContactFlowContentRequest = z.infer<typeof UpdateContactFlowContentRequestSchema>

export const UpdateContactFlowMetadataRequestSchema = z
  .object({
    Name: z
      .intersection(ContactFlowNameSchema, z.any().meta({ description: 'The name of the flow.' }))
      .exactOptional(),
    Description: z
      .intersection(
        ContactFlowDescriptionSchema,
        z.any().meta({ description: 'The description of the flow.' }),
      )
      .exactOptional(),
    ContactFlowState: z
      .intersection(ContactFlowStateSchema, z.any().meta({ description: 'The state of flow.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateContactFlowMetadataRequest' })

export type UpdateContactFlowMetadataRequest = z.infer<
  typeof UpdateContactFlowMetadataRequestSchema
>

export const UpdateContactFlowModuleContentRequestSchema = z
  .object({
    Content: z.intersection(
      ContactFlowModuleContentSchema,
      z.any().meta({ description: 'The content of the flow module.' }),
    ),
  })
  .meta({ ref: 'UpdateContactFlowModuleContentRequest' })

export type UpdateContactFlowModuleContentRequest = z.infer<
  typeof UpdateContactFlowModuleContentRequestSchema
>

export const UpdateContactFlowModuleMetadataRequestSchema = z
  .object({
    Name: z
      .intersection(
        ContactFlowModuleNameSchema,
        z.any().meta({ description: 'The name of the flow module.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ContactFlowModuleDescriptionSchema,
        z.any().meta({ description: 'The description of the flow module.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ContactFlowModuleStateSchema,
        z.any().meta({ description: 'The state of flow module.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateContactFlowModuleMetadataRequest' })

export type UpdateContactFlowModuleMetadataRequest = z.infer<
  typeof UpdateContactFlowModuleMetadataRequestSchema
>

export const UpdateContactFlowNameRequestSchema = z
  .object({
    Name: z
      .intersection(ContactFlowNameSchema, z.any().meta({ description: 'The name of the flow.' }))
      .exactOptional(),
    Description: z
      .intersection(
        ContactFlowDescriptionSchema,
        z.any().meta({ description: 'The description of the flow.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateContactFlowNameRequest' })

export type UpdateContactFlowNameRequest = z.infer<typeof UpdateContactFlowNameRequestSchema>

export const UpdateContactRequestSchema = z
  .object({
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the contact.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the contact.' }),
      )
      .exactOptional(),
    References: z
      .intersection(
        ContactReferencesSchema,
        z
          .any()
          .meta({
            description:
              'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateContactRequest' })

export type UpdateContactRequest = z.infer<typeof UpdateContactRequestSchema>

export const UpdateContactScheduleRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
    ),
    ContactId: z.intersection(
      ContactIdSchema,
      z.any().meta({ description: 'The identifier of the contact.' }),
    ),
    ScheduledTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
        }),
    ),
  })
  .meta({ ref: 'UpdateContactScheduleRequest' })

export type UpdateContactScheduleRequest = z.infer<typeof UpdateContactScheduleRequestSchema>

export const UpdateHoursOfOperationDescriptionSchema = z
  .string()
  .min(0)
  .max(250)
  .meta({ ref: 'UpdateHoursOfOperationDescription' })

export type UpdateHoursOfOperationDescription = z.infer<
  typeof UpdateHoursOfOperationDescriptionSchema
>

export const UpdateHoursOfOperationRequestSchema = z
  .object({
    Name: z
      .intersection(
        CommonNameLength127Schema,
        z.any().meta({ description: 'The name of the hours of operation.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        UpdateHoursOfOperationDescriptionSchema,
        z.any().meta({ description: 'The description of the hours of operation.' }),
      )
      .exactOptional(),
    TimeZone: z
      .intersection(
        TimeZoneSchema,
        z.any().meta({ description: 'The time zone of the hours of operation.' }),
      )
      .exactOptional(),
    Config: z
      .intersection(
        HoursOfOperationConfigListSchema,
        z.any().meta({ description: 'Configuration information of the hours of operation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateHoursOfOperationRequest' })

export type UpdateHoursOfOperationRequest = z.infer<typeof UpdateHoursOfOperationRequestSchema>

export const UpdateInstanceAttributeRequestSchema = z
  .object({
    Value: z.intersection(
      InstanceAttributeValueSchema,
      z
        .any()
        .meta({ description: 'The value for the attribute. Maximum character limit is 100. ' }),
    ),
  })
  .meta({ ref: 'UpdateInstanceAttributeRequest' })

export type UpdateInstanceAttributeRequest = z.infer<typeof UpdateInstanceAttributeRequestSchema>

export const UpdateInstanceStorageConfigRequestSchema = z
  .object({ StorageConfig: InstanceStorageConfigSchema })
  .meta({ ref: 'UpdateInstanceStorageConfigRequest' })

export type UpdateInstanceStorageConfigRequest = z.infer<
  typeof UpdateInstanceStorageConfigRequestSchema
>

export const UpdateParticipantRoleConfigChannelInfoSchema = z
  .object({
    Chat: z
      .intersection(
        ChatParticipantRoleConfigSchema,
        z.any().meta({ description: 'Configuration information for the chat participant role.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information for the chat participant role.' })
  .meta({ ref: 'UpdateParticipantRoleConfigChannelInfo' })

export type UpdateParticipantRoleConfigChannelInfo = z.infer<
  typeof UpdateParticipantRoleConfigChannelInfoSchema
>

export const UpdateParticipantRoleConfigRequestSchema = z
  .object({
    ChannelConfiguration: z.intersection(
      UpdateParticipantRoleConfigChannelInfoSchema,
      z.any().meta({ description: 'The Amazon Connect channel you want to configure.' }),
    ),
  })
  .meta({ ref: 'UpdateParticipantRoleConfigRequest' })

export type UpdateParticipantRoleConfigRequest = z.infer<
  typeof UpdateParticipantRoleConfigRequestSchema
>

export const UpdatePhoneNumberRequestSchema = z
  .object({
    TargetArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdatePhoneNumberRequest' })

export type UpdatePhoneNumberRequest = z.infer<typeof UpdatePhoneNumberRequestSchema>

export const UpdateQueueHoursOfOperationRequestSchema = z
  .object({
    HoursOfOperationId: z.intersection(
      HoursOfOperationIdSchema,
      z.any().meta({ description: 'The identifier for the hours of operation.' }),
    ),
  })
  .meta({ ref: 'UpdateQueueHoursOfOperationRequest' })

export type UpdateQueueHoursOfOperationRequest = z.infer<
  typeof UpdateQueueHoursOfOperationRequestSchema
>

export const UpdateQueueMaxContactsRequestSchema = z
  .object({
    MaxContacts: z
      .intersection(
        QueueMaxContactsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of contacts that can be in the queue before it is considered full.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateQueueMaxContactsRequest' })

export type UpdateQueueMaxContactsRequest = z.infer<typeof UpdateQueueMaxContactsRequestSchema>

export const UpdateQueueNameRequestSchema = z
  .object({
    Name: z
      .intersection(
        CommonNameLength127Schema,
        z.any().meta({ description: 'The name of the queue.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        QueueDescriptionSchema,
        z.any().meta({ description: 'The description of the queue.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateQueueNameRequest' })

export type UpdateQueueNameRequest = z.infer<typeof UpdateQueueNameRequestSchema>

export const UpdateQueueOutboundCallerConfigRequestSchema = z
  .object({
    OutboundCallerConfig: z.intersection(
      OutboundCallerConfigSchema,
      z
        .any()
        .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' }),
    ),
  })
  .meta({ ref: 'UpdateQueueOutboundCallerConfigRequest' })

export type UpdateQueueOutboundCallerConfigRequest = z.infer<
  typeof UpdateQueueOutboundCallerConfigRequestSchema
>

export const UpdateQueueStatusRequestSchema = z
  .object({
    Status: z.intersection(
      QueueStatusSchema,
      z.any().meta({ description: 'The status of the queue.' }),
    ),
  })
  .meta({ ref: 'UpdateQueueStatusRequest' })

export type UpdateQueueStatusRequest = z.infer<typeof UpdateQueueStatusRequestSchema>

export const UpdateQuickConnectConfigRequestSchema = z
  .object({
    QuickConnectConfig: z.intersection(
      QuickConnectConfigSchema,
      z
        .any()
        .meta({
          description: 'Information about the configuration settings for the quick connect.',
        }),
    ),
  })
  .meta({ ref: 'UpdateQuickConnectConfigRequest' })

export type UpdateQuickConnectConfigRequest = z.infer<typeof UpdateQuickConnectConfigRequestSchema>

export const UpdateQuickConnectDescriptionSchema = z
  .string()
  .min(0)
  .max(250)
  .meta({ ref: 'UpdateQuickConnectDescription' })

export type UpdateQuickConnectDescription = z.infer<typeof UpdateQuickConnectDescriptionSchema>

export const UpdateQuickConnectNameRequestSchema = z
  .object({
    Name: z
      .intersection(
        QuickConnectNameSchema,
        z.any().meta({ description: 'The name of the quick connect.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        UpdateQuickConnectDescriptionSchema,
        z.any().meta({ description: 'The description of the quick connect.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateQuickConnectNameRequest' })

export type UpdateQuickConnectNameRequest = z.infer<typeof UpdateQuickConnectNameRequestSchema>

export const UpdateRoutingProfileConcurrencyRequestSchema = z
  .object({
    MediaConcurrencies: z.intersection(
      MediaConcurrenciesSchema,
      z
        .any()
        .meta({
          description: 'The channels that agents can handle in the Contact Control Panel (CCP).',
        }),
    ),
  })
  .meta({ ref: 'UpdateRoutingProfileConcurrencyRequest' })

export type UpdateRoutingProfileConcurrencyRequest = z.infer<
  typeof UpdateRoutingProfileConcurrencyRequestSchema
>

export const UpdateRoutingProfileDefaultOutboundQueueRequestSchema = z
  .object({
    DefaultOutboundQueueId: z.intersection(
      QueueIdSchema,
      z.any().meta({ description: 'The identifier for the default outbound queue.' }),
    ),
  })
  .meta({ ref: 'UpdateRoutingProfileDefaultOutboundQueueRequest' })

export type UpdateRoutingProfileDefaultOutboundQueueRequest = z.infer<
  typeof UpdateRoutingProfileDefaultOutboundQueueRequestSchema
>

export const UpdateRoutingProfileNameRequestSchema = z
  .object({
    Name: z
      .intersection(
        RoutingProfileNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the routing profile. Must not be more than 127 characters.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        RoutingProfileDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the routing profile. Must not be more than 250 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateRoutingProfileNameRequest' })

export type UpdateRoutingProfileNameRequest = z.infer<typeof UpdateRoutingProfileNameRequestSchema>

export const UpdateRoutingProfileQueuesRequestSchema = z
  .object({
    QueueConfigs: z.intersection(
      RoutingProfileQueueConfigListSchema,
      z
        .any()
        .meta({
          description:
            'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
        }),
    ),
  })
  .meta({ ref: 'UpdateRoutingProfileQueuesRequest' })

export type UpdateRoutingProfileQueuesRequest = z.infer<
  typeof UpdateRoutingProfileQueuesRequestSchema
>

export const UpdateRuleRequestSchema = z
  .object({
    Name: z.intersection(
      RuleNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        }),
    ),
    Function: z.intersection(
      RuleFunctionSchema,
      z.any().meta({ description: 'The conditions of the rule.' }),
    ),
    Actions: z.intersection(
      RuleActionsSchema,
      z.any().meta({ description: 'A list of actions to be run when the rule is triggered.' }),
    ),
    PublishStatus: z.intersection(
      RulePublishStatusSchema,
      z.any().meta({ description: 'The publish status of the rule.' }),
    ),
  })
  .meta({ ref: 'UpdateRuleRequest' })

export type UpdateRuleRequest = z.infer<typeof UpdateRuleRequestSchema>

export const UpdateSecurityProfileRequestSchema = z
  .object({
    Description: z
      .intersection(
        SecurityProfileDescriptionSchema,
        z.any().meta({ description: 'The description of the security profile.' }),
      )
      .exactOptional(),
    Permissions: z
      .intersection(
        PermissionsListSchema,
        z
          .any()
          .meta({
            description:
              'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
          }),
      )
      .exactOptional(),
    AllowedAccessControlTags: z
      .intersection(
        AllowedAccessControlTagsSchema,
        z
          .any()
          .meta({
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          }),
      )
      .exactOptional(),
    TagRestrictedResources: z
      .intersection(
        TagRestrictedResourceListSchema,
        z
          .any()
          .meta({
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSecurityProfileRequest' })

export type UpdateSecurityProfileRequest = z.infer<typeof UpdateSecurityProfileRequestSchema>

export const UpdateTaskTemplateRequestSchema = z
  .object({
    Name: z
      .intersection(
        TaskTemplateNameSchema,
        z.any().meta({ description: 'The name of the task template.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        TaskTemplateDescriptionSchema,
        z.any().meta({ description: 'The description of the task template.' }),
      )
      .exactOptional(),
    ContactFlowId: z
      .intersection(
        ContactFlowIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          }),
      )
      .exactOptional(),
    Constraints: z
      .intersection(
        TaskTemplateConstraintsSchema,
        z.any().meta({ description: 'Constraints that are applicable to the fields listed.' }),
      )
      .exactOptional(),
    Defaults: z
      .intersection(
        TaskTemplateDefaultsSchema,
        z
          .any()
          .meta({
            description:
              'The default values for fields when a task is created by referencing this template.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TaskTemplateStatusSchema,
        z
          .any()
          .meta({
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          }),
      )
      .exactOptional(),
    Fields: z
      .intersection(
        TaskTemplateFieldsSchema,
        z.any().meta({ description: 'Fields that are part of the template.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTaskTemplateRequest' })

export type UpdateTaskTemplateRequest = z.infer<typeof UpdateTaskTemplateRequestSchema>

export const UpdateTrafficDistributionRequestSchema = z
  .object({
    TelephonyConfig: z
      .intersection(
        TelephonyConfigSchema,
        z
          .any()
          .meta({
            description: 'The distribution of traffic between the instance and its replica(s).',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTrafficDistributionRequest' })

export type UpdateTrafficDistributionRequest = z.infer<
  typeof UpdateTrafficDistributionRequestSchema
>

export const UpdateUserHierarchyGroupNameRequestSchema = z
  .object({
    Name: z.intersection(
      HierarchyGroupNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the hierarchy group. Must not be more than 100 characters.',
        }),
    ),
  })
  .meta({ ref: 'UpdateUserHierarchyGroupNameRequest' })

export type UpdateUserHierarchyGroupNameRequest = z.infer<
  typeof UpdateUserHierarchyGroupNameRequestSchema
>

export const UpdateUserHierarchyRequestSchema = z
  .object({
    HierarchyGroupId: z
      .intersection(
        HierarchyGroupIdSchema,
        z.any().meta({ description: 'The identifier of the hierarchy group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateUserHierarchyRequest' })

export type UpdateUserHierarchyRequest = z.infer<typeof UpdateUserHierarchyRequestSchema>

export const UpdateUserHierarchyStructureRequestSchema = z
  .object({
    HierarchyStructure: z.intersection(
      HierarchyStructureUpdateSchema,
      z.any().meta({ description: 'The hierarchy levels to update.' }),
    ),
  })
  .meta({ ref: 'UpdateUserHierarchyStructureRequest' })

export type UpdateUserHierarchyStructureRequest = z.infer<
  typeof UpdateUserHierarchyStructureRequestSchema
>

export const UpdateUserIdentityInfoRequestSchema = z
  .object({
    IdentityInfo: z.intersection(
      UserIdentityInfoSchema,
      z.any().meta({ description: 'The identity information for the user.' }),
    ),
  })
  .meta({ ref: 'UpdateUserIdentityInfoRequest' })

export type UpdateUserIdentityInfoRequest = z.infer<typeof UpdateUserIdentityInfoRequestSchema>

export const UpdateUserPhoneConfigRequestSchema = z
  .object({
    PhoneConfig: z.intersection(
      UserPhoneConfigSchema,
      z.any().meta({ description: 'Information about phone configuration settings for the user.' }),
    ),
  })
  .meta({ ref: 'UpdateUserPhoneConfigRequest' })

export type UpdateUserPhoneConfigRequest = z.infer<typeof UpdateUserPhoneConfigRequestSchema>

export const UpdateUserRoutingProfileRequestSchema = z
  .object({
    RoutingProfileId: z.intersection(
      RoutingProfileIdSchema,
      z.any().meta({ description: 'The identifier of the routing profile for the user.' }),
    ),
  })
  .meta({ ref: 'UpdateUserRoutingProfileRequest' })

export type UpdateUserRoutingProfileRequest = z.infer<typeof UpdateUserRoutingProfileRequestSchema>

export const UpdateUserSecurityProfilesRequestSchema = z
  .object({
    SecurityProfileIds: z.intersection(
      SecurityProfileIdsSchema,
      z.any().meta({ description: 'The identifiers of the security profiles for the user.' }),
    ),
  })
  .meta({ ref: 'UpdateUserSecurityProfilesRequest' })

export type UpdateUserSecurityProfilesRequest = z.infer<
  typeof UpdateUserSecurityProfilesRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
